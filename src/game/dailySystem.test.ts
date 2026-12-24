import test from 'node:test';
import assert from 'node:assert/strict';
import {
  claimDailyMission,
  createFreshDailyState,
  getDailyMissionsForDate,
  recordDailyGameplayEvent,
  resolveFortuneWheelSpin,
  SPECIAL_CARDS,
  TEACHER_PIN,
  WHEEL_SLICES,
} from './dailySystem';
import { evaluatePromptForLevel } from './evaluator';
import { createDefaultSave, getSpendableStars } from './storage';

test('daily missions progress, claim rewards, grant wheel spins, and unlock daily achievements', () => {
  const dateKey = '2026-12-24';
  const missions = getDailyMissionsForDate(dateKey);
  assert.equal(missions.length, 3);

  let save = createDefaultSave();
  save.daily = createFreshDailyState(dateKey);
  const startCoins = getSpendableStars(save);

  // Completing Stage 1 with 1 star + perfect precision advances complete_stages and three_star_stages
  const evalRes = evaluatePromptForLevel(1, 'צור גשר ארוך מברזל', 1);
  assert.equal(evalRes.passed, true);
  assert.equal(evalRes.stars, 1);
  assert.equal(evalRes.isPerfectPrecision, true);

  save = recordDailyGameplayEvent(save, { type: 'campaign_attempt', result: evalRes }, dateKey);
  assert.equal(save.daily.counters.complete_stages, 1);
  assert.equal(save.daily.counters.three_star_stages, 1);

  // Claim Mission 1 -> grants coins + 30 XP + 1 Fortune Wheel spin + first-mission daily achievement
  const claim1 = claimDailyMission(save, missions[0].id, dateKey);
  assert.equal(claim1.claimed, true);
  assert.equal(claim1.spinsAwarded, 1);
  assert.ok(claim1.coinsAwarded >= missions[0].coinReward);
  assert.equal(claim1.next.xp, 30);
  assert.equal(claim1.next.daily.spinsAvailable, 1);
  assert.ok(claim1.next.daily.dailyAchievementsUnlocked.includes('daily_first_mission'));
  assert.ok(getSpendableStars(claim1.next) > startCoins);

  // Duplicate claim is safely rejected
  const dup = claimDailyMission(claim1.next, missions[0].id, dateKey);
  assert.equal(dup.claimed, false);
});

test('fortune wheel awards rebalanced shop coins (1-5) or special cards and converts duplicates cleanly', () => {
  const dateKey = '2026-12-24';
  const coinSlices = WHEEL_SLICES.filter((s) => s.kind === 'coins');
  assert.ok(coinSlices.every((s) => s.amount >= 1 && s.amount <= 5));
  assert.ok(WHEEL_SLICES.some((s) => s.id === 'coins_5' && s.amount === 5));

  let save = createDefaultSave();
  save.daily = {
    ...createFreshDailyState(dateKey),
    spinsAvailable: 3,
  };

  // Land on a coins slice (index 0: +2 coins)
  const coinIdx = WHEEL_SLICES.findIndex((s) => s.kind === 'coins');
  const coinSpin = resolveFortuneWheelSpin(save, coinIdx, dateKey);
  assert.ok(coinSpin);
  assert.equal(coinSpin.cardWon, null);
  assert.ok(coinSpin.coinsWon >= WHEEL_SLICES[coinIdx].amount);
  assert.equal(coinSpin.next.daily.spinsAvailable, 2);
  assert.ok(coinSpin.next.daily.dailyAchievementsUnlocked.includes('daily_wheel_spinner'));

  // Land on a special card slice
  const cardIdx = WHEEL_SLICES.findIndex((s) => s.kind === 'card');
  const cardSpin = resolveFortuneWheelSpin(coinSpin.next, cardIdx, dateKey);
  assert.ok(cardSpin);
  assert.ok(cardSpin.cardWon);
  assert.equal(cardSpin.next.unlockedCards.length, 1);
  assert.ok(cardSpin.next.daily.dailyAchievementsUnlocked.includes('daily_card_collector'));

  // When all 8 cards are already owned, landing on card slice converts to +4 bonus coins
  const allCardsSave = {
    ...cardSpin.next,
    unlockedCards: SPECIAL_CARDS.map((c) => c.id),
  };
  const dupCardSpin = resolveFortuneWheelSpin(allCardsSave, cardIdx, dateKey);
  assert.ok(dupCardSpin);
  assert.equal(dupCardSpin.cardWon, null);
  assert.equal(dupCardSpin.convertedDuplicateToCoins, true);
  assert.ok(dupCardSpin.coinsWon >= 4);
});

test('teacher PIN constant is defined as 2023', () => {
  assert.equal(TEACHER_PIN, '2023');
  assert.match(TEACHER_PIN, /^\d{4}$/);
});
