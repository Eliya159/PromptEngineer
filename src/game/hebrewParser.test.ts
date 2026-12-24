import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluatePromptForLevel } from './evaluator';
import {
  countDetectedObjectsInPrompt,
  generateStemCandidates,
  parseHebrewPrompt,
  splitHebrewClauses,
} from './hebrewParser';
import { assembleBlockPrompt, assembleMultiBlockPrompt, LEVELS, WORLDS } from './levels';
import { evaluateNewStickersForAttempt, SHOP_ITEMS, STICKERS } from './shopAndStickers';
import {
  applyStickerUnlocks,
  createDefaultSave,
  getSpendableStars,
  isLevelUnlocked,
  purchaseOrEquipShopItem,
  recordLevelCompletion,
  updateTeacherUnlockAll,
} from './storage';
import type { SaveProgress } from './types';

test('strips Hebrew single and double prefixes accurately', () => {
  assert.ok(generateStemCandidates('מברזל').includes('ברזל'));
  assert.ok(generateStemCandidates('והגשר').includes('גשר'));
  assert.ok(generateStemCandidates('בסולם').includes('סולם'));
  assert.ok(generateStemCandidates('מהקריסטל').includes('קריסטל'));
  assert.ok(generateStemCandidates('מבד').includes('בד'));
});

test('splits long compound Hebrew prompts with conjunctions, commas, and attached vav', () => {
  const c1 = splitHebrewClauses('צור גשר ארוך מברזל וגם סולם גבוה מעץ');
  assert.equal(c1.length, 2);

  const c2 = splitHebrewClauses('גשר ארוך מברזל וסולם גבוה מעץ');
  assert.equal(c2.length, 2);

  const c3 = splitHebrewClauses('צור גשר ארוך מברזל, משקולת כבדה מאבן וגם סולם גבוה מעץ');
  assert.equal(c3.length, 3);

  const detected = countDetectedObjectsInPrompt('צור מגן אנרגיה זוהר מקריסטל וגם רקטה חזקה מברזל');
  assert.deepEqual(detected, ['shield', 'rocket']);
});

test('handles new objects, materials, traits, and Hebrew typos', () => {
  const p1 = parseHebrewPrompt('תבנה לי מצנח רחב מבד');
  assert.equal(p1.object, 'parachute');
  assert.equal(p1.material, 'fabric');
  assert.equal(p1.trait, 'wide');

  const p2 = parseHebrewPrompt('מגן אנרגיה זוהר מקריסטל');
  assert.equal(p2.object, 'shield');
  assert.equal(p2.material, 'crystal');
  assert.equal(p2.trait, 'glowing');

  const p3 = parseHebrewPrompt('רקתה חזקה מברזל'); // typo in רקטה
  assert.equal(p3.object, 'rocket');
});

test('all 96 levels across 8 worlds pass with 1 star and perfect precision on sampleGoodPrompt', () => {
  assert.equal(WORLDS.length, 8);
  assert.equal(LEVELS.length, 96);
  assert.equal(STICKERS.length, 35);
  assert.equal(SHOP_ITEMS.length, 34);

  for (const item of SHOP_ITEMS) {
    assert.ok(
      item.cost === 0 || (item.cost >= 2 && item.cost <= 15),
      `Shop item ${item.id} has unexpected cost ${item.cost}`,
    );
  }

  for (const lvl of LEVELS) {
    const res = evaluatePromptForLevel(lvl.id, lvl.sampleGoodPrompt, 1);
    assert.equal(
      res.passed,
      true,
      `Level ${lvl.id} (${lvl.title}) failed its own sampleGoodPrompt: "${lvl.sampleGoodPrompt}" -> ${res.aiReaction}`,
    );
    assert.equal(res.stars, 1, `Level ${lvl.id} should award strictly 1 star on pass`);
    assert.equal(
      res.isPerfectPrecision,
      true,
      `Level ${lvl.id} should achieve perfect precision on exact sampleGoodPrompt`,
    );
    assert.equal(res.stepResults.length, lvl.steps.length);
  }
});

test('compound stages support reversed clause order and partial-success feedback', () => {
  // Level 7: bridge + ladder (reversed order!)
  const reversed = evaluatePromptForLevel(7, 'צור סולם גבוה מעץ וגם גשר ארוך מברזל', 1);
  assert.equal(reversed.passed, true);
  assert.equal(reversed.stars, 1);
  assert.equal(reversed.isPerfectPrecision, true);

  // Partial success: bridge passes, ladder missing!
  const missingLadder = evaluatePromptForLevel(7, 'צור גשר ארוך מברזל', 1);
  assert.equal(missingLadder.passed, false);
  assert.equal(missingLadder.stars, 0);
  assert.equal(missingLadder.stepResults[0].passed, true);
  assert.equal(missingLadder.stepResults[1].passed, false);
  assert.equal(missingLadder.stepResults[1].missing, true);
  assert.equal(missingLadder.failedStepIndex, 1);

  // Partial success: bridge passes, ladder made of jelly fails!
  const jellyLadder = evaluatePromptForLevel(7, "צור גשר ארוך מברזל וגם סולם גבוה מג'לי", 1);
  assert.equal(jellyLadder.passed, false);
  assert.equal(jellyLadder.stepResults[0].passed, true);
  assert.equal(jellyLadder.stepResults[1].outcome, 'fail_jelly_bounce');
  assert.equal(jellyLadder.failedStepIndex, 1);

  // Environmental failures on World 2-7 objects
  assert.equal(evaluatePromptForLevel(13, 'מצנח רחב מברזל', 1).outcome, 'fail_heavy_parachute');
  assert.equal(evaluatePromptForLevel(14, 'מגנט מגנטי מעץ', 1).outcome, 'fail_no_magnet');
  assert.equal(evaluatePromptForLevel(27, 'מגן אנרגיה חזק מעץ', 1).outcome, 'fail_shield_break');
  assert.equal(evaluatePromptForLevel(37, 'רקטה חזקה מעץ', 1).outcome, 'fail_burn');
});

test('new combo/world stickers, 1-star economy, and teacherUnlockAll work properly across 96 levels', () => {
  let state: SaveProgress = createDefaultSave();

  assert.equal(isLevelUnlocked(state, 96), false);
  const teacherState = updateTeacherUnlockAll(state, true);
  assert.equal(isLevelUnlocked(teacherState, 96), true);

  // Win Stage 7 (combo x2) -> 1 stage star + perfect_3star (+1) + combo_architect (+1) = 3 stars
  const comboWin = evaluatePromptForLevel(7, 'צור גשר ארוך מברזל וגם סולם גבוה מעץ', 1);
  const unlockedCombo = evaluateNewStickersForAttempt(state, comboWin, 'young');
  assert.ok(unlockedCombo.some((s) => s.id === 'combo_architect'));
  assert.ok(unlockedCombo.some((s) => s.id === 'perfect_3star'));
  state = recordLevelCompletion(state, 7, 1, 'צור גשר ארוך מברזל וגם סולם גבוה מעץ', 84, 75);
  state = applyStickerUnlocks(state, unlockedCombo, false);
  assert.equal(getSpendableStars(state), 3);

  // Win Stage 60 (Ocean finale), Stage 72 (Jungle finale), Stage 84 (Cyber finale)
  const oceanWin = evaluatePromptForLevel(60, LEVELS[59].sampleGoodPrompt, 1);
  assert.ok(evaluateNewStickersForAttempt(state, oceanWin, 'young').some((s) => s.id === 'ocean_diver'));

  const jungleWin = evaluatePromptForLevel(72, LEVELS[71].sampleGoodPrompt, 1);
  assert.ok(evaluateNewStickersForAttempt(state, jungleWin, 'young').some((s) => s.id === 'jungle_explorer'));

  const cyberWin = evaluatePromptForLevel(84, LEVELS[83].sampleGoodPrompt, 1);
  const unlockedCyber = evaluateNewStickersForAttempt(state, cyberWin, 'advanced');
  assert.ok(unlockedCyber.some((s) => s.id === 'triple_master'));
  assert.ok(unlockedCyber.some((s) => s.id === 'cyber_legend'));
  assert.ok(unlockedCyber.some((s) => s.id === 'free_writer'));

  // Buy Chef Hat (3 stars)
  const buy = purchaseOrEquipShopItem(state, 'hat_chef');
  assert.equal(buy.purchased, true);
  assert.equal(getSpendableStars(buy.next), 0);
});

test('multi-block prompt assembler handles feminine agreement and conjunctions', () => {
  assert.equal(assembleBlockPrompt('rocket', 'iron', 'strong'), 'צור רקטה חזקה מברזל');
  assert.equal(assembleBlockPrompt('parachute', 'fabric', 'wide'), 'צור מצנח רחב מבד');
  assert.equal(
    assembleMultiBlockPrompt([
      { object: 'bridge', material: 'iron', trait: 'long' },
      { object: 'ladder', material: 'wood', trait: 'tall' },
    ]),
    'צור גשר ארוך מברזל וגם סולם גבוה מעץ',
  );
  assert.equal(
    assembleMultiBlockPrompt([
      { object: 'shield', material: 'crystal', trait: 'glowing' },
      { object: 'magnet', material: 'iron', trait: 'magnetic' },
      { object: 'rocket', material: 'iron', trait: 'strong' },
    ]),
    'צור מגן אנרגיה זוהר מקריסטל, מגנט מגנטי מברזל וגם רקטה חזקה מברזל',
  );
  assert.equal(assembleBlockPrompt('elevator', 'titanium', 'insulated'), 'צור מעלית מבודדת מטיטניום');
});

test('disambiguates new World 8 objects, materials, traits, dynamic hazards, and stickers', () => {
  const pAnchor = parseHebrewPrompt('צור עוגן עמיד לרוח מטיטניום');
  assert.equal(pAnchor.object, 'anchor');
  assert.equal(pAnchor.material, 'titanium');
  assert.equal(pAnchor.trait, 'windproof');

  const pSail = parseHebrewPrompt('צור מפרש גמיש מגומי');
  assert.equal(pSail.object, 'sail');
  assert.equal(pSail.material, 'rubber');
  assert.equal(pSail.trait, 'flexible');

  const pTent = parseHebrewPrompt('צור אוהל מבודד מזכוכית מחוסמת');
  assert.equal(pTent.object, 'tent');
  assert.equal(pTent.material, 'tempered_glass');
  assert.equal(pTent.trait, 'insulated');

  // Dynamic environmental hazard failures in World 8
  assert.equal(evaluatePromptForLevel(85, 'צור עוגן קל מנייר', 1).outcome, 'fail_blown_away');
  assert.equal(evaluatePromptForLevel(88, 'צור מעלית חזקה מקרח', 1).outcome, 'fail_lava_melt');
  assert.equal(evaluatePromptForLevel(86, 'צור מפרש חזק מנייר', 1).outcome, 'fail_swept_by_current');

  // World 8 stickers
  const state = createDefaultSave();
  const w8AnchorWin = evaluatePromptForLevel(85, LEVELS[84].sampleGoodPrompt, 1);
  assert.ok(evaluateNewStickersForAttempt(state, w8AnchorWin, 'young').some((s) => s.id === 'wind_tamer'));

  const w8LiftWin = evaluatePromptForLevel(88, LEVELS[87].sampleGoodPrompt, 1);
  assert.ok(evaluateNewStickersForAttempt(state, w8LiftWin, 'young').some((s) => s.id === 'lift_engineer'));

  const w8FinaleWin = evaluatePromptForLevel(96, LEVELS[95].sampleGoodPrompt, 1);
  const w8Stickers = evaluateNewStickersForAttempt(state, w8FinaleWin, 'young');
  assert.ok(w8Stickers.some((s) => s.id === 'storm_master'));
  assert.ok(w8Stickers.some((s) => s.id === 'triple_master'));
});

