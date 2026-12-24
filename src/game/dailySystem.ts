import type {
  DailyAchievementDef,
  DailyMissionDef,
  DailyMissionKind,
  DailyProgressState,
  EvaluationResult,
  SaveProgress,
  SpecialCardDef,
  WheelSliceDef,
} from './types';

export const TEACHER_PIN = '2023';

export const SPECIAL_CARDS: SpecialCardDef[] = [
  {
    id: 'card_golden_prompty',
    title: 'פרומפטי הזהב',
    rarity: 'legendary',
    description: 'הגרסה הנוצצת של פרומפטי עם מעבד AI מוזהב וניצוצות אינסופיים.',
    powerLabel: 'דיוק +100%',
    accentHex: '#d97706',
    bgTintHex: '#fef3c7',
  },
  {
    id: 'card_rainbow_bridge',
    title: 'אדריכל הקשת',
    rarity: 'rare',
    description: 'גשר קריסטל מרהיב שמחבר בין כל האיים המרחפים בקלות.',
    powerLabel: 'אורך מרבי',
    accentHex: '#2563eb',
    bgTintHex: '#dbeafe',
  },
  {
    id: 'card_frost_dragon',
    title: 'שומר הקרחון',
    rarity: 'epic',
    description: 'שולט ברוחות ממלכת הקרח ומרחף במצנח בד מעל ענני השלג.',
    powerLabel: 'דאייה קפואה',
    accentHex: '#0284c7',
    bgTintHex: '#e0f2fe',
  },
  {
    id: 'card_lava_phoenix',
    title: 'עוף הלבה',
    rarity: 'epic',
    description: 'מזנק מעל נהרות לבה רותחים וחוסם מטאורים בחסינות אש מלאה.',
    powerLabel: 'חסינות אש',
    accentHex: '#ea580c',
    bgTintHex: '#ffedd5',
  },
  {
    id: 'card_cosmic_rocket',
    title: 'קפטן הגלקסיה',
    rarity: 'legendary',
    description: 'מפקד תחנת החלל שממריא ברקטה קוסמית אל מעבר לכוכבים.',
    powerLabel: 'שיגור על-קולי',
    accentHex: '#4f46e5',
    bgTintHex: '#e0e7ff',
  },
  {
    id: 'card_jelly_king',
    title: 'מלך הג׳לי הקופץ',
    rarity: 'rare',
    description: 'הופך כל ניסוי מצחיק ומקפיץ לתגלית מדעית משעשעת במיוחד.',
    powerLabel: 'קפיצה ×3',
    accentHex: '#db2777',
    bgTintHex: '#fce7f3',
  },
  {
    id: 'card_magnet_wizard',
    title: 'קוסם המגנטים',
    rarity: 'rare',
    description: 'מושך גשרי מתכת מהשמיים בהוראה מדויקת אחת בלבד.',
    powerLabel: 'משיכה מגנטית',
    accentHex: '#dc2626',
    bgTintHex: '#fee2e2',
  },
  {
    id: 'card_prompt_crown',
    title: 'כתר מהנדס-העל',
    rarity: 'legendary',
    description: 'אות הכבוד הנדיר ביותר לאמני פרומפטים ארוכים ומשולבים.',
    powerLabel: 'שילוב ×3',
    accentHex: '#9333ea',
    bgTintHex: '#f3e8ff',
  },
];

export const WHEEL_SLICES: WheelSliceDef[] = [
  {
    id: 'coins_2',
    label: '+2 מטבעות',
    kind: 'coins',
    amount: 2,
    colorHex: '#f59e0b',
    textColorHex: '#14213d',
  },
  {
    id: 'card_1',
    label: 'קלף מיוחד!',
    kind: 'card',
    amount: 1,
    colorHex: '#8b5cf6',
    textColorHex: '#ffffff',
  },
  {
    id: 'coins_3',
    label: '+3 מטבעות',
    kind: 'coins',
    amount: 3,
    colorHex: '#10b981',
    textColorHex: '#ffffff',
  },
  {
    id: 'coins_1',
    label: '+1 מטבע',
    kind: 'coins',
    amount: 1,
    colorHex: '#38bdf8',
    textColorHex: '#14213d',
  },
  {
    id: 'card_2',
    label: 'קלף נדיר!',
    kind: 'card',
    amount: 1,
    colorHex: '#ec4899',
    textColorHex: '#ffffff',
  },
  {
    id: 'coins_4',
    label: '+4 מטבעות',
    kind: 'coins',
    amount: 4,
    colorHex: '#f97316',
    textColorHex: '#ffffff',
  },
  {
    id: 'coins_2b',
    label: '+2 מטבעות',
    kind: 'coins',
    amount: 2,
    colorHex: '#2563eb',
    textColorHex: '#ffffff',
  },
  {
    id: 'coins_5',
    label: 'קופה! +5',
    kind: 'coins',
    amount: 5,
    colorHex: '#facc15',
    textColorHex: '#14213d',
  },
];

export const DAILY_ACHIEVEMENTS: DailyAchievementDef[] = [
  {
    id: 'daily_first_mission',
    title: 'צעד ראשון היום',
    description: 'השלימו ואספו משימה יומית אחת',
    bonusCoins: 1,
  },
  {
    id: 'daily_hat_trick',
    title: 'אלוף היום (3/3)',
    description: 'השלימו את כל 3 המשימות של היום',
    bonusCoins: 2,
  },
  {
    id: 'daily_wheel_spinner',
    title: 'מזל של אדריכלים',
    description: 'סובבו את גלגל המזל לפחות פעם אחת היום',
    bonusCoins: 1,
  },
  {
    id: 'daily_card_collector',
    title: 'אספן קלפים מיוחדים',
    description: 'השיגו קלף מיוחד באלבום הקלפים',
    bonusCoins: 1,
  },
];

export function getTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(date: Date = new Date()): string {
  const prev = new Date(date.getTime());
  prev.setDate(prev.getDate() - 1);
  return getTodayKey(prev);
}

function hashDateKey(dateKey: string): number {
  let h = 0;
  for (let i = 0; i < dateKey.length; i++) {
    h = (h * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getDailyMissionsForDate(dateKey: string): DailyMissionDef[] {
  const h = hashDateKey(dateKey);
  const middleOptions: DailyMissionDef[] = [
    {
      id: 'm_3star',
      kind: 'three_star_stages',
      title: 'דיוק של אלופים',
      description: 'השלימו שלב אחד בדיוק 100% (חפץ, חומר ותכונה מדויקים)',
      target: 1,
      coinReward: 1,
      spinReward: 1,
    },
    {
      id: 'm_prompts',
      kind: 'prompts_submitted',
      title: 'ניסויים במעבדת AI',
      description: 'שלחו 3 פרומפטים לפרומפטי (הצלחה או ניסוי מצחיק)',
      target: 3,
      coinReward: 1,
      spinReward: 1,
    },
    {
      id: 'm_sandbox',
      kind: 'sandbox_builds',
      title: 'ממציא חופשי',
      description: 'בנו יצירה אחת בארגז החול החופשי',
      target: 1,
      coinReward: 1,
      spinReward: 1,
    },
  ];

  const slot1: DailyMissionDef = {
    id: 'm_stage',
    kind: 'complete_stages',
    title: 'מנצחים שלב היום',
    description: 'עברו שלב אחד בכל עולם שתבחרו',
    target: 1,
    coinReward: 1,
    spinReward: 1,
  };
  const slot2 = middleOptions[h % middleOptions.length];
  const slot3: DailyMissionDef = {
    id: 'm_combo_adv',
    kind: 'combo_or_advanced',
    title: 'אתגר הפרומפט הארוך',
    description: 'פתרו שלב משולב (×2/×3) או כתבו פרומפט במצב מתקדמים',
    target: 1,
    coinReward: 2,
    spinReward: 1,
  };

  return [slot1, slot2, slot3];
}

export function createFreshDailyState(
  dateKey: string = getTodayKey(),
  prev?: Partial<DailyProgressState> | null,
): DailyProgressState {
  const emptyCounters: Record<DailyMissionKind, number> = {
    complete_stages: 0,
    three_star_stages: 0,
    prompts_submitted: 0,
    sandbox_builds: 0,
    combo_or_advanced: 0,
  };

  if (prev && prev.dateKey === dateKey) {
    return {
      dateKey,
      streakDays: typeof prev.streakDays === 'number' ? Math.max(0, Math.floor(prev.streakDays)) : 0,
      lastCompletedDateKey:
        typeof prev.lastCompletedDateKey === 'string' ? prev.lastCompletedDateKey : null,
      counters: {
        ...emptyCounters,
        ...(prev.counters && typeof prev.counters === 'object' ? prev.counters : {}),
      },
      claimedMissionIds: Array.isArray(prev.claimedMissionIds)
        ? Array.from(new Set(prev.claimedMissionIds))
        : [],
      grandBonusClaimed: Boolean(prev.grandBonusClaimed),
      spinsAvailable:
        typeof prev.spinsAvailable === 'number' ? Math.max(0, Math.floor(prev.spinsAvailable)) : 0,
      spinsUsedToday:
        typeof prev.spinsUsedToday === 'number' ? Math.max(0, Math.floor(prev.spinsUsedToday)) : 0,
      dailyAchievementsUnlocked: Array.isArray(prev.dailyAchievementsUnlocked)
        ? Array.from(new Set(prev.dailyAchievementsUnlocked))
        : [],
      dailyPatentsCompleted: Array.isArray(prev.dailyPatentsCompleted)
        ? Array.from(new Set(prev.dailyPatentsCompleted))
        : [],
    };
  }

  // New day! Preserve streak if yesterday was completed, otherwise reset streak to 0
  const yesterday = getYesterdayKey();
  const keepStreak =
    prev && prev.lastCompletedDateKey === yesterday
      ? Math.max(0, Math.floor(prev.streakDays ?? 0))
      : 0;
  // Carry over any unused wheel spins so rewards are never lost overnight!
  const carrySpins =
    prev && typeof prev.spinsAvailable === 'number'
      ? Math.max(0, Math.floor(prev.spinsAvailable))
      : 0;

  return {
    dateKey,
    streakDays: keepStreak,
    lastCompletedDateKey:
      prev && typeof prev.lastCompletedDateKey === 'string' ? prev.lastCompletedDateKey : null,
    counters: emptyCounters,
    claimedMissionIds: [],
    grandBonusClaimed: false,
    spinsAvailable: carrySpins,
    spinsUsedToday: 0,
    dailyAchievementsUnlocked: [],
    dailyPatentsCompleted: [],
  };
}

export function ensureDailyFresh(
  progress: SaveProgress,
  todayKey: string = getTodayKey(),
): SaveProgress {
  if (progress.daily && progress.daily.dateKey === todayKey) return progress;
  return {
    ...progress,
    daily: createFreshDailyState(todayKey, progress.daily),
  };
}

export function recordDailyGameplayEvent(
  prev: SaveProgress,
  event:
    | { type: 'campaign_attempt'; result: EvaluationResult }
    | { type: 'sandbox_build' },
  todayKey: string = getTodayKey(),
): SaveProgress {
  const fresh = ensureDailyFresh(prev, todayKey);
  const c = { ...fresh.daily.counters };

  if (event.type === 'sandbox_build') {
    c.sandbox_builds += 1;
    c.prompts_submitted += 1;
  } else {
    c.prompts_submitted += 1;
    if (event.result.passed) {
      c.complete_stages += 1;
      if (event.result.isPerfectPrecision) {
        c.three_star_stages += 1;
      }
      if (event.result.stepResults.length >= 2 || fresh.ageMode === 'advanced') {
        c.combo_or_advanced += 1;
      }
    }
  }

  return {
    ...fresh,
    daily: {
      ...fresh.daily,
      counters: c,
    },
  };
}

export function getClaimableDailyCount(
  progress: SaveProgress,
  todayKey: string = getTodayKey(),
): number {
  const daily = createFreshDailyState(todayKey, progress.daily);
  const missions = getDailyMissionsForDate(todayKey);
  let count = 0;
  for (const m of missions) {
    const val = daily.counters[m.kind] ?? 0;
    if (val >= m.target && !daily.claimedMissionIds.includes(m.id)) {
      count += 1;
    }
  }
  return count + daily.spinsAvailable;
}

function grantDailyAchievements(
  daily: DailyProgressState,
  unlockedCardsCount: number,
): { nextDaily: DailyProgressState; addedAchievementCoins: number } {
  const unlocked = new Set(daily.dailyAchievementsUnlocked);
  let added = 0;

  const unlock = (id: string) => {
    if (unlocked.has(id)) return;
    const def = DAILY_ACHIEVEMENTS.find((a) => a.id === id);
    if (def) {
      unlocked.add(id);
      added += def.bonusCoins;
    }
  };

  if (daily.claimedMissionIds.length >= 1) unlock('daily_first_mission');
  if (daily.claimedMissionIds.length >= 3) unlock('daily_hat_trick');
  if (daily.spinsUsedToday >= 1) unlock('daily_wheel_spinner');
  if (unlockedCardsCount >= 1) unlock('daily_card_collector');

  return {
    nextDaily: {
      ...daily,
      dailyAchievementsUnlocked: Array.from(unlocked),
    },
    addedAchievementCoins: added,
  };
}

export function claimDailyMission(
  prev: SaveProgress,
  missionId: string,
  todayKey: string = getTodayKey(),
): {
  next: SaveProgress;
  claimed: boolean;
  coinsAwarded: number;
  spinsAwarded: number;
  grandBonusTriggered: boolean;
} {
  const fresh = ensureDailyFresh(prev, todayKey);
  const missions = getDailyMissionsForDate(todayKey);
  const mission = missions.find((m) => m.id === missionId);
  if (!mission) {
    return { next: fresh, claimed: false, coinsAwarded: 0, spinsAwarded: 0, grandBonusTriggered: false };
  }
  const currentVal = fresh.daily.counters[mission.kind] ?? 0;
  if (currentVal < mission.target || fresh.daily.claimedMissionIds.includes(mission.id)) {
    return { next: fresh, claimed: false, coinsAwarded: 0, spinsAwarded: 0, grandBonusTriggered: false };
  }

  const nextClaimed = [...fresh.daily.claimedMissionIds, mission.id];
  let totalCoins = mission.coinReward;
  let totalSpins = mission.spinReward;
  let grandTriggered = false;
  let nextStreak = fresh.daily.streakDays;
  let nextLastDone = fresh.daily.lastCompletedDateKey;

  if (nextClaimed.length >= missions.length && !fresh.daily.grandBonusClaimed) {
    grandTriggered = true;
    totalSpins += 1;
    totalCoins += 1;
    if (fresh.daily.lastCompletedDateKey !== todayKey) {
      nextStreak = fresh.daily.streakDays + 1;
      nextLastDone = todayKey;
    }
  }

  const updatedDailyBase: DailyProgressState = {
    ...fresh.daily,
    claimedMissionIds: nextClaimed,
    grandBonusClaimed: fresh.daily.grandBonusClaimed || grandTriggered,
    spinsAvailable: fresh.daily.spinsAvailable + totalSpins,
    streakDays: nextStreak,
    lastCompletedDateKey: nextLastDone,
  };

  const { nextDaily, addedAchievementCoins } = grantDailyAchievements(
    updatedDailyBase,
    fresh.unlockedCards.length,
  );
  totalCoins += addedAchievementCoins;

  const next: SaveProgress = {
    ...fresh,
    xp: fresh.xp + 30 + (grandTriggered ? 40 : 0),
    bonusStarsEarned: fresh.bonusStarsEarned + totalCoins,
    daily: nextDaily,
  };

  return {
    next,
    claimed: true,
    coinsAwarded: totalCoins,
    spinsAwarded: totalSpins,
    grandBonusTriggered: grandTriggered,
  };
}

export interface WheelSpinOutcome {
  next: SaveProgress;
  sliceIndex: number;
  slice: WheelSliceDef;
  coinsWon: number;
  cardWon: SpecialCardDef | null;
  convertedDuplicateToCoins: boolean;
}

export function resolveFortuneWheelSpin(
  prev: SaveProgress,
  forcedSliceIndex?: number,
  todayKey: string = getTodayKey(),
): WheelSpinOutcome | null {
  const fresh = ensureDailyFresh(prev, todayKey);
  if (fresh.daily.spinsAvailable <= 0) return null;

  const sliceIndex =
    typeof forcedSliceIndex === 'number'
      ? ((forcedSliceIndex % WHEEL_SLICES.length) + WHEEL_SLICES.length) % WHEEL_SLICES.length
      : Math.floor(Math.random() * WHEEL_SLICES.length);
  const slice = WHEEL_SLICES[sliceIndex];

  let coinsWon = 0;
  let cardWon: SpecialCardDef | null = null;
  let convertedDuplicateToCoins = false;
  const nextCards = [...fresh.unlockedCards];

  if (slice.kind === 'coins') {
    coinsWon = slice.amount;
  } else {
    // Pick an uncollected special card! If all 8 are collected, award +8 bonus coins!
    const missing = SPECIAL_CARDS.filter((c) => !nextCards.includes(c.id));
    if (missing.length > 0) {
      cardWon = missing[Math.floor(Math.random() * missing.length)];
      nextCards.push(cardWon.id);
    } else {
      coinsWon = 4;
      convertedDuplicateToCoins = true;
    }
  }

  const baseDaily: DailyProgressState = {
    ...fresh.daily,
    spinsAvailable: Math.max(0, fresh.daily.spinsAvailable - 1),
    spinsUsedToday: fresh.daily.spinsUsedToday + 1,
  };
  const { nextDaily, addedAchievementCoins } = grantDailyAchievements(baseDaily, nextCards.length);
  coinsWon += addedAchievementCoins;

  const next: SaveProgress = {
    ...fresh,
    unlockedCards: nextCards,
    bonusStarsEarned: fresh.bonusStarsEarned + coinsWon,
    daily: nextDaily,
  };

  return {
    next,
    sliceIndex,
    slice,
    coinsWon,
    cardWon,
    convertedDuplicateToCoins,
  };
}
