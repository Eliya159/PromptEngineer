import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MATERIAL_OPTIONS,
  OBJECT_OPTIONS,
  TRAIT_OPTIONS,
  assembleBlockPrompt,
} from './levels';
import { parseHebrewPrompt } from './hebrewParser';
import {
  evaluatePatentBlueprint,
  getDailyPatentsForDate,
  getPatentCompletionCountToday,
  SANDBOX_ACTION_LABELS,
  SANDBOX_PATENT_POOL,
} from './sandboxPatents';
import { evaluatePatentStickers, STICKERS } from './shopAndStickers';
import {
  applyStickerUnlocks,
  createDefaultSave,
  recordPatentCompletion,
} from './storage';

test('SANDBOX_PATENT_POOL has 10 valid challenges with real objects, materials, traits, and tests', () => {
  assert.equal(SANDBOX_PATENT_POOL.length, 10);
  const validObjects = new Set(OBJECT_OPTIONS.map((o) => o.id));
  const validMaterials = new Set(MATERIAL_OPTIONS.map((m) => m.id));
  const validTraits = new Set(TRAIT_OPTIONS.map((t) => t.id));
  const ids = new Set<string>();

  for (const pat of SANDBOX_PATENT_POOL) {
    assert.ok(!ids.has(pat.id), `duplicate patent id: ${pat.id}`);
    ids.add(pat.id);
    assert.ok(validObjects.has(pat.requiredObject), `invalid object: ${pat.requiredObject}`);
    assert.ok(validMaterials.has(pat.requiredMaterial), `invalid material: ${pat.requiredMaterial}`);
    assert.ok(validTraits.has(pat.requiredTrait), `invalid trait: ${pat.requiredTrait}`);
    if (pat.requiredTest) {
      assert.ok(pat.requiredTest in SANDBOX_ACTION_LABELS);
    }
    assert.ok(pat.rewardStars >= 3 && pat.rewardStars <= 5);
    assert.ok(pat.rewardXp >= 60);
    assert.equal(pat.hints.length, 2);

    // Every patent must parse cleanly from its assembled Hebrew block prompt!
    const prompt = assembleBlockPrompt(pat.requiredObject, pat.requiredMaterial, pat.requiredTrait);
    const parsed = parseHebrewPrompt(prompt, 0);
    const ev = evaluatePatentBlueprint(pat, parsed);
    assert.equal(ev.blueprintMatched, true, `patent ${pat.id} failed round-trip parse for "${prompt}"`);
    assert.equal(ev.matchedCount, 3);
  }
});

test('getDailyPatentsForDate is deterministic and returns 1 hard, 1 expert, 1 master challenge', () => {
  const dayA1 = getDailyPatentsForDate('2026-12-24');
  const dayA2 = getDailyPatentsForDate('2026-12-24');
  assert.equal(dayA1.length, 3);
  assert.deepEqual(
    dayA1.map((p) => p.id),
    dayA2.map((p) => p.id),
  );
  assert.equal(dayA1[0].difficulty, 'hard');
  assert.equal(dayA1[1].difficulty, 'expert');
  assert.equal(dayA1[2].difficulty, 'master');
});

test('evaluatePatentBlueprint grades exact 3/3 match vs partial 2/3, 1/3, and 0/3 feedback', () => {
  const pat = SANDBOX_PATENT_POOL.find((p) => p.id === 'pat_magma_elevator')!;

  const p0 = parseHebrewPrompt(assembleBlockPrompt('boat', 'wood', 'light'), 0);
  const ev0 = evaluatePatentBlueprint(pat, p0);
  assert.equal(ev0.matchedCount, 0);
  assert.equal(ev0.blueprintMatched, false);

  const p1 = parseHebrewPrompt(assembleBlockPrompt('elevator', 'wood', 'light'), 0);
  const ev1 = evaluatePatentBlueprint(pat, p1);
  assert.equal(ev1.matchedCount, 1);
  assert.equal(ev1.blueprintMatched, false);

  const p2 = parseHebrewPrompt(assembleBlockPrompt('elevator', 'titanium', 'light'), 0);
  const ev2 = evaluatePatentBlueprint(pat, p2);
  assert.equal(ev2.matchedCount, 2);
  assert.equal(ev2.blueprintMatched, false);

  const p3 = parseHebrewPrompt(assembleBlockPrompt('elevator', 'titanium', 'insulated'), 0);
  const ev3 = evaluatePatentBlueprint(pat, p3);
  assert.equal(ev3.matchedCount, 3);
  assert.equal(ev3.blueprintMatched, true);
});

test('recordPatentCompletion is idempotent per day and unlocks all 4 rare patent stickers', () => {
  const dayKey = '2026-12-24';
  const [hardPat, expertPat, masterPat] = getDailyPatentsForDate(dayKey);
  const rareStickerIds = STICKERS.filter((s) => s.category === 'rare').map((s) => s.id);
  assert.deepEqual(rareStickerIds.sort(), [
    'patent_alchemist',
    'patent_grandmaster',
    'patent_spark',
    'patent_tester',
  ]);

  let save = createDefaultSave();
  save = { ...save, daily: { ...save.daily, dateKey: dayKey } };

  // 1st patent (hard)
  const r1 = recordPatentCompletion(save, hardPat, dayKey);
  assert.equal(r1.isFirstTimeToday, true);
  assert.equal(r1.next.bonusStarsEarned, hardPat.rewardStars);
  assert.equal(r1.next.xp, hardPat.rewardXp);
  assert.equal(r1.next.totalPatentsSolved, 1);
  assert.equal(getPatentCompletionCountToday(r1.next, dayKey), 1);

  // Re-completing same patent on same day must NOT double-pay
  const r1Dup = recordPatentCompletion(r1.next, hardPat, dayKey);
  assert.equal(r1Dup.isFirstTimeToday, false);
  assert.equal(r1Dup.next.bonusStarsEarned, hardPat.rewardStars);
  assert.equal(r1Dup.next.totalPatentsSolved, 1);

  const s1 = evaluatePatentStickers(r1.next, hardPat, 1);
  assert.ok(s1.some((s) => s.id === 'patent_spark'));
  save = applyStickerUnlocks(r1.next, s1, false);

  // 2nd patent (expert)
  const r2 = recordPatentCompletion(save, expertPat, dayKey);
  assert.equal(r2.isFirstTimeToday, true);
  assert.equal(r2.next.totalPatentsSolved, 2);
  const s2 = evaluatePatentStickers(r2.next, expertPat, 2);
  assert.ok(s2.some((s) => s.id === 'patent_alchemist'));
  save = applyStickerUnlocks(r2.next, s2, false);

  // 3rd patent (master) -> completes 3/3 and grants patent_tester & patent_grandmaster
  const r3 = recordPatentCompletion(save, masterPat, dayKey);
  assert.equal(r3.isFirstTimeToday, true);
  assert.equal(r3.next.totalPatentsSolved, 3);
  assert.equal(getPatentCompletionCountToday(r3.next, dayKey), 3);
  const s3 = evaluatePatentStickers(r3.next, masterPat, 3);
  save = applyStickerUnlocks(r3.next, s3, false);

  for (const id of rareStickerIds) {
    assert.ok(save.unlockedStickers.includes(id), `expected rare sticker unlocked: ${id}`);
  }
});
