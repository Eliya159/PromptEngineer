import assert from 'node:assert/strict';
import test from 'node:test';
import { LEVELS } from './levels';
import {
  ARCHITECT_RANKS,
  computeSpeedrunOutcome,
  computeStageXp,
  formatSpeedrunTime,
  getRankInfo,
  SPEEDRUN_PRESETS,
} from './progressionSystem';
import { evaluateMetaStickers } from './shopAndStickers';
import {
  createDefaultSave,
  getSpendableStars,
  getStageStars,
  purchaseOrEquipShopItem,
  recordLevelCompletion,
  recordSpeedrunCompletion,
} from './storage';

test('architect ranks progress monotonically across all 8 levels', () => {
  assert.equal(ARCHITECT_RANKS.length, 8);

  const r0 = getRankInfo(0);
  assert.equal(r0.current.level, 1);
  assert.equal(r0.next?.level, 2);
  assert.equal(r0.progressPct, 0);

  const rNeg = getRankInfo(-50);
  assert.equal(rNeg.current.level, 1);
  assert.equal(rNeg.xp, 0);

  for (const rank of ARCHITECT_RANKS) {
    const info = getRankInfo(rank.minXp);
    assert.equal(info.current.level, rank.level);
  }

  const rMax = getRankInfo(9999);
  assert.equal(rMax.current.level, 8);
  assert.equal(rMax.next, null);
  assert.equal(rMax.progressPct, 100);
});

test('computeStageXp rewards first clears, combos, and precision bonuses accurately', () => {
  assert.equal(computeStageXp(1, false, true), 40);
  assert.equal(computeStageXp(1, true, true), 55);
  assert.equal(computeStageXp(2, true, true), 75);
  assert.equal(computeStageXp(3, true, true), 95);
  assert.equal(computeStageXp(1, false, false), 15);
  assert.equal(computeStageXp(2, true, false), 50);
});

test('speedrun presets reference valid levels and compute Gold/Silver/Bronze medals accurately', () => {
  assert.equal(SPEEDRUN_PRESETS.length, 5);
  assert.ok(SPEEDRUN_PRESETS.some((p) => p.id === 'sprint_storm_nature'));
  const validIds = new Set(LEVELS.map((l) => l.id));

  for (const preset of SPEEDRUN_PRESETS) {
    assert.equal(preset.levelIds.length, 3);
    assert.ok(preset.goldMaxMs < preset.silverMaxMs);
    for (const id of preset.levelIds) {
      assert.ok(validIds.has(id), `Preset ${preset.id} references unknown level ${id}`);
    }
  }

  const p = SPEEDRUN_PRESETS[0];
  assert.deepEqual(computeSpeedrunOutcome(p, p.goldMaxMs - 5000), {
    medal: 'gold',
    coinsAwarded: 3,
    xpAwarded: 90,
  });
  assert.deepEqual(computeSpeedrunOutcome(p, p.goldMaxMs + 1000), {
    medal: 'silver',
    coinsAwarded: 2,
    xpAwarded: 60,
  });
  assert.deepEqual(computeSpeedrunOutcome(p, p.silverMaxMs + 5000), {
    medal: 'bronze',
    coinsAwarded: 1,
    xpAwarded: 40,
  });

  assert.equal(formatSpeedrunTime(0), '00:00.0');
  assert.equal(formatSpeedrunTime(65_420), '01:05.4');
});

test('storage normalizes stage stars strictly to 0/1, equips all 4 shop categories, and unlocks meta stickers', () => {
  // Even if legacy starsByLevel contains 3 stars per stage, getStageStars counts 1 per stage
  let save = createDefaultSave();
  save.starsByLevel = { 1: 3, 2: 2, 3: 1 };
  assert.equal(getStageStars(save), 3);

  // Passing a stage with stars > 1 still records strictly 1 star
  save = recordLevelCompletion(save, 4, 3, 'צור פנס זוהר מקריסטל', 84, 55);
  assert.equal(save.starsByLevel[4], 1);
  assert.equal(save.xp, 55);

  // Grant enough stars to buy across all 4 shop categories (hat, color, pet, trail)
  save = { ...save, bonusStarsEarned: 35 };

  const buyHat = purchaseOrEquipShopItem(save, 'hat_cyber_visor');
  assert.equal(buyHat.purchased, true);
  assert.equal(buyHat.next.equippedHat, 'cyber_visor');

  const buyColor = purchaseOrEquipShopItem(buyHat.next, 'color_ocean');
  assert.equal(buyColor.purchased, true);
  assert.equal(buyColor.next.equippedColor, 'ocean');

  const buyPet = purchaseOrEquipShopItem(buyColor.next, 'pet_mini_drone');
  assert.equal(buyPet.purchased, true);
  assert.equal(buyPet.next.equippedPet, 'mini_drone');

  const buyTrail = purchaseOrEquipShopItem(buyPet.next, 'trail_gold_stars');
  assert.equal(buyTrail.purchased, true);
  assert.equal(buyTrail.next.equippedTrail, 'gold_stars');

  // Re-equipping owned item is free
  const starsBeforeReequip = getSpendableStars(buyTrail.next);
  const reequip = purchaseOrEquipShopItem(buyTrail.next, 'pet_none');
  assert.equal(reequip.purchased, false);
  assert.equal(reequip.next.equippedPet, 'none');
  assert.equal(getSpendableStars(reequip.next), starsBeforeReequip);

  // Record a Gold speedrun and enough XP for rank 4 -> unlocks pet_friend, speedrun_racer, speedrun_gold, rank_master
  let metaSave = recordSpeedrunCompletion(buyTrail.next, {
    presetId: SPEEDRUN_PRESETS[0].id,
    presetTitle: SPEEDRUN_PRESETS[0].title,
    levelIds: [...SPEEDRUN_PRESETS[0].levelIds],
    totalMs: 31_200,
    medal: 'gold',
    coinsAwarded: 3,
    xpAwarded: 90,
    isNewBest: true,
    previousBestMs: null,
  });
  metaSave = { ...metaSave, xp: 500 };

  assert.equal(metaSave.speedrunBestMs, 31_200);
  assert.equal(metaSave.speedrunMedals.gold, 1);

  const metaStickers = evaluateMetaStickers(metaSave).map((s) => s.id);
  assert.ok(metaStickers.includes('pet_friend'));
  assert.ok(metaStickers.includes('speedrun_racer'));
  assert.ok(metaStickers.includes('speedrun_gold'));
  assert.ok(metaStickers.includes('rank_master'));
});
