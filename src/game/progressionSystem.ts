import type { RankDef, RankProgressInfo, SpeedrunMedal } from './types';

export const ARCHITECT_RANKS: RankDef[] = [
  {
    level: 1,
    title: 'מתלמד פרומפטים',
    minXp: 0,
    accentHex: '#64748b',
    bgTintHex: '#f1f5f9',
  },
  {
    level: 2,
    title: 'חוקר AI צעיר',
    minXp: 100,
    accentHex: '#0284c7',
    bgTintHex: '#e0f2fe',
  },
  {
    level: 3,
    title: 'בונה חכם',
    minXp: 260,
    accentHex: '#059669',
    bgTintHex: '#d1fae5',
  },
  {
    level: 4,
    title: 'מהנדס שילובים',
    minXp: 480,
    accentHex: '#2563eb',
    bgTintHex: '#dbeafe',
  },
  {
    level: 5,
    title: 'מאסטר עולמות',
    minXp: 780,
    accentHex: '#7c3aed',
    bgTintHex: '#ede9fe',
  },
  {
    level: 6,
    title: 'אדריכל סייבר',
    minXp: 1180,
    accentHex: '#db2777',
    bgTintHex: '#fce7f3',
  },
  {
    level: 7,
    title: 'גאון הנדסת AI',
    minXp: 1700,
    accentHex: '#ea580c',
    bgTintHex: '#ffedd5',
  },
  {
    level: 8,
    title: 'מהנדס-על אגדי',
    minXp: 2400,
    accentHex: '#d97706',
    bgTintHex: '#fef3c7',
  },
];

export function getRankInfo(rawXp: number): RankProgressInfo {
  const xp = Math.max(0, Math.floor(Number.isFinite(rawXp) ? rawXp : 0));
  let idx = 0;
  for (let i = 0; i < ARCHITECT_RANKS.length; i++) {
    if (xp >= ARCHITECT_RANKS[i].minXp) {
      idx = i;
    } else {
      break;
    }
  }
  const current = ARCHITECT_RANKS[idx];
  const next = ARCHITECT_RANKS[idx + 1] ?? null;
  if (!next) {
    return {
      current,
      next: null,
      xp,
      xpIntoLevel: xp - current.minXp,
      xpForNextLevel: 0,
      progressPct: 100,
    };
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const into = Math.max(0, xp - current.minXp);
  return {
    current,
    next,
    xp,
    xpIntoLevel: into,
    xpForNextLevel: span,
    progressPct: Math.min(100, Math.round((into / span) * 100)),
  };
}

export function computeStageXp(
  stepCount: number,
  isPerfectPrecision: boolean,
  isFirstClear: boolean,
): number {
  const base = isFirstClear ? 40 : 15;
  const comboBonus = Math.max(0, stepCount - 1) * 20;
  const precisionBonus = isPerfectPrecision ? 15 : 0;
  return base + comboBonus + precisionBonus;
}

export interface SpeedrunPreset {
  id: string;
  title: string;
  subtitle: string;
  levelIds: [number, number, number];
  goldMaxMs: number;
  silverMaxMs: number;
}

export const SPEEDRUN_PRESETS: SpeedrunPreset[] = [
  {
    id: 'sprint_classic',
    title: 'ספרינט היסודות והקרח',
    subtitle: '3 שלבים קצביים: גשר · סולם · מצנח',
    levelIds: [1, 2, 13],
    goldMaxMs: 42_000,
    silverMaxMs: 75_000,
  },
  {
    id: 'sprint_elements',
    title: 'ספרינט לבה וחלל',
    subtitle: '3 שלבים לוהטים: טרמפולינה · מגן אנרגיה · רקטה',
    levelIds: [25, 27, 37],
    goldMaxMs: 45_000,
    silverMaxMs: 80_000,
  },
  {
    id: 'sprint_new_worlds',
    title: 'ספרינט העולמות החדשים',
    subtitle: '3 שלבים: מעמקים · ג׳ונגל · עיר הסייבר',
    levelIds: [49, 61, 73],
    goldMaxMs: 45_000,
    silverMaxMs: 80_000,
  },
  {
    id: 'sprint_combo',
    title: 'ספרינט אלופי השילובים (×2)',
    subtitle: '3 שלבים משולבים למאסטרים של פרומפטים ארוכים!',
    levelIds: [7, 55, 79],
    goldMaxMs: 75_000,
    silverMaxMs: 120_000,
  },
  {
    id: 'sprint_storm_nature',
    title: 'ספרינט הסופות והטבע',
    subtitle: '3 שלבים מעולם 8: עוגן · מפרש · מעלית לבה',
    levelIds: [85, 86, 88],
    goldMaxMs: 48_000,
    silverMaxMs: 85_000,
  },
];

export function computeSpeedrunOutcome(
  preset: SpeedrunPreset,
  totalMs: number,
): { medal: SpeedrunMedal; coinsAwarded: number; xpAwarded: number } {
  const safeMs = Math.max(1000, Math.round(totalMs));
  if (safeMs <= preset.goldMaxMs) {
    return { medal: 'gold', coinsAwarded: 3, xpAwarded: 90 };
  }
  if (safeMs <= preset.silverMaxMs) {
    return { medal: 'silver', coinsAwarded: 2, xpAwarded: 60 };
  }
  return { medal: 'bronze', coinsAwarded: 1, xpAwarded: 40 };
}

export function formatSpeedrunTime(ms: number): string {
  const safe = Math.max(0, Math.floor(ms));
  const mins = Math.floor(safe / 60000);
  const secs = Math.floor((safe % 60000) / 1000);
  const tenths = Math.floor((safe % 1000) / 100);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export const SPEEDRUN_MEDAL_LABELS: Record<
  SpeedrunMedal,
  { title: string; colorHex: string; bgHex: string }
> = {
  gold: { title: 'מדליית זהב!', colorHex: '#b45309', bgHex: '#fef3c7' },
  silver: { title: 'מדליית כסף!', colorHex: '#475569', bgHex: '#f1f5f9' },
  bronze: { title: 'מדליית ארד!', colorHex: '#9a3412', bgHex: '#ffedd5' },
};
