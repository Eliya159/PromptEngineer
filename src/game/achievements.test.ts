import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluateNewGlobalAchievements,
  getAllAchievementsProgress,
  GLOBAL_ACHIEVEMENTS,
  TOTAL_MATERIALS_COUNT,
  TOTAL_OBJECTS_COUNT,
  TOTAL_TRAITS_COUNT,
} from './achievements';
import { MATERIAL_OPTIONS, OBJECT_OPTIONS, TRAIT_OPTIONS } from './levels';
import {
  applyGlobalAchievementUnlocks,
  createDefaultSave,
  recordCatalogUsage,
  recordStreakOutcome,
  updateTutorialCompleted,
} from './storage';

test('GLOBAL_ACHIEVEMENTS has 12 unique badges covering streaks, catalog, mastery, and collector', () => {
  assert.equal(GLOBAL_ACHIEVEMENTS.length, 12);
  const ids = new Set(GLOBAL_ACHIEVEMENTS.map((a) => a.id));
  assert.equal(ids.size, 12);
  assert.equal(TOTAL_OBJECTS_COUNT, 16);
  assert.equal(TOTAL_MATERIALS_COUNT, 11);
  assert.equal(TOTAL_TRAITS_COUNT, 15);
});

test('win streak tracks 5 and 10 in a row and resets current streak on failure without losing best', () => {
  let save = createDefaultSave();
  for (let i = 0; i < 5; i++) {
    save = recordStreakOutcome(save, true, true);
  }
  assert.equal(save.currentWinStreak, 5);
  assert.equal(save.bestWinStreak, 5);
  assert.equal(save.perfectPrecisionCount, 5);

  const unlocked5 = evaluateNewGlobalAchievements(save);
  assert.ok(unlocked5.some((a) => a.id === 'ach_streak_5'));
  save = applyGlobalAchievementUnlocks(save, unlocked5);

  // Failing resets currentWinStreak to 0 but preserves bestWinStreak = 5
  save = recordStreakOutcome(save, false, false);
  assert.equal(save.currentWinStreak, 0);
  assert.equal(save.bestWinStreak, 5);

  // Now reach 10 straight wins!
  for (let i = 0; i < 10; i++) {
    save = recordStreakOutcome(save, true, true);
  }
  assert.equal(save.currentWinStreak, 10);
  assert.equal(save.bestWinStreak, 10);
  assert.equal(save.perfectPrecisionCount, 15);

  const unlocked10 = evaluateNewGlobalAchievements(save);
  assert.ok(unlocked10.some((a) => a.id === 'ach_streak_10'));
  assert.ok(unlocked10.some((a) => a.id === 'ach_precision_15'));

  const starsBefore = save.bonusStarsEarned;
  const xpBefore = save.xp;
  save = applyGlobalAchievementUnlocks(save, unlocked10);
  assert.ok(save.bonusStarsEarned > starsBefore);
  assert.ok(save.xp > xpBefore);

  // Re-evaluating must be idempotent
  assert.equal(evaluateNewGlobalAchievements(save).length, 0);
});

test('catalog achievements unlock when all 16 objects, 11 materials, and 15 traits are used', () => {
  let save = createDefaultSave();
  save = recordCatalogUsage(save, {
    objects: OBJECT_OPTIONS.map((o) => o.id),
    materials: MATERIAL_OPTIONS.map((m) => m.id),
    traits: TRAIT_OPTIONS.map((t) => t.id),
  });

  const unlocked = evaluateNewGlobalAchievements(save).map((a) => a.id);
  assert.ok(unlocked.includes('ach_all_objects'));
  assert.ok(unlocked.includes('ach_all_materials'));
  assert.ok(unlocked.includes('ach_all_traits'));

  save = applyGlobalAchievementUnlocks(save, evaluateNewGlobalAchievements(save));
  const items = getAllAchievementsProgress(save);
  for (const id of ['ach_all_objects', 'ach_all_materials', 'ach_all_traits']) {
    const it = items.find((x) => x.def.id === id);
    assert.equal(it?.unlocked, true);
    assert.equal(it?.pct, 100);
  }
});

test('tutorialCompleted defaults to false and toggles cleanly via updateTutorialCompleted', () => {
  const initial = createDefaultSave();
  assert.equal(initial.tutorialCompleted, false);
  const completed = updateTutorialCompleted(initial, true);
  assert.equal(completed.tutorialCompleted, true);
  const reopened = updateTutorialCompleted(completed, false);
  assert.equal(reopened.tutorialCompleted, false);
});
