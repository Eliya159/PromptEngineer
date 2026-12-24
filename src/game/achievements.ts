import { MATERIAL_OPTIONS, OBJECT_OPTIONS, TRAIT_OPTIONS } from './levels';
import type {
  AchievementCategory,
  AchievementDef,
  AchievementProgress,
  AchievementTier,
  SaveProgress,
} from './types';

export const TOTAL_OBJECTS_COUNT = OBJECT_OPTIONS.length; // 16
export const TOTAL_MATERIALS_COUNT = MATERIAL_OPTIONS.length; // 11
export const TOTAL_TRAITS_COUNT = TRAIT_OPTIONS.length; // 15

export const ACHIEVEMENT_TIER_META: Record<
  AchievementTier,
  { label: string; badgeCls: string; cardCls: string }
> = {
  bronze: {
    label: 'ארד',
    badgeCls: 'bg-[#ffedd5] text-[#9a3412] border-[#fdba74]',
    cardCls: 'border-[#fb923c]/70 bg-[#fff7ed]',
  },
  silver: {
    label: 'כסף',
    badgeCls: 'bg-[#f1f5f9] text-[#334155] border-[#94a3b8]',
    cardCls: 'border-[#64748b]/60 bg-[#f8fafc]',
  },
  gold: {
    label: 'זהב',
    badgeCls: 'bg-[#fef3c7] text-[#92400e] border-[#f59e0b]',
    cardCls: 'border-[#f59e0b] bg-[#fffbeb]',
  },
  legend: {
    label: 'אגדי ★',
    badgeCls: 'bg-[#f3e8ff] text-[#6b21a8] border-[#a855f7]',
    cardCls: 'border-[#a855f7] bg-[#faf5ff]',
  },
};

export const ACHIEVEMENT_CATEGORY_LABELS: Record<'all' | AchievementCategory, string> = {
  all: 'הכול',
  streaks: 'רצפים ודיוק',
  catalog: 'קטלוג בנייה',
  mastery: 'הישגי שלבים',
  collector: 'אתגרים ואיסוף',
};

export const GLOBAL_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_first_step',
    title: 'צעד ראשון במעבדה',
    description: 'השלימו את השלב הראשון שלכם בהצלחה!',
    tier: 'bronze',
    category: 'mastery',
    target: 1,
    rewardStars: 1,
    rewardXp: 25,
    accentColor: '#ea580c',
  },
  {
    id: 'ach_streak_5',
    title: 'רצף לוהט (5×)',
    description: 'השלימו 5 שלבים ברצף בלי להיכשל אפילו פעם אחת!',
    tier: 'silver',
    category: 'streaks',
    target: 5,
    rewardStars: 2,
    rewardXp: 50,
    accentColor: '#f97316',
  },
  {
    id: 'ach_streak_10',
    title: 'בלתי ניתן לעצירה (10×)',
    description: 'השלימו 10 שלבים ברצף בלי כישלון אחד — שליטה מוחלטת!',
    tier: 'gold',
    category: 'streaks',
    target: 10,
    rewardStars: 5,
    rewardXp: 120,
    accentColor: '#d97706',
  },
  {
    id: 'ach_precision_15',
    title: 'חדות לייזר',
    description: 'הגישו 15 פרומפטים מדויקים במלואם (חפץ + חומר + תכונה)!',
    tier: 'silver',
    category: 'streaks',
    target: 15,
    rewardStars: 3,
    rewardXp: 75,
    accentColor: '#0284c7',
  },
  {
    id: 'ach_all_materials',
    title: 'מומחה כל החומרים',
    description: 'השתמשו בכל 11 החומרים במעבדה לפחות פעם אחת!',
    tier: 'gold',
    category: 'catalog',
    target: TOTAL_MATERIALS_COUNT,
    rewardStars: 4,
    rewardXp: 100,
    accentColor: '#0891b2',
  },
  {
    id: 'ach_all_traits',
    title: 'אלוף כל התכונות',
    description: 'נסו ובנו עם כל 15 התכונות לפחות פעם אחת!',
    tier: 'gold',
    category: 'catalog',
    target: TOTAL_TRAITS_COUNT,
    rewardStars: 4,
    rewardXp: 100,
    accentColor: '#7c3aed',
  },
  {
    id: 'ach_all_objects',
    title: 'קטלוג הממציא השלם',
    description: 'בנו את כל 16 החפצים השונים בשלבים או בארגז החול!',
    tier: 'legend',
    category: 'catalog',
    target: TOTAL_OBJECTS_COUNT,
    rewardStars: 5,
    rewardXp: 120,
    accentColor: '#db2777',
  },
  {
    id: 'ach_world_half',
    title: 'חצי דרך לפסגה',
    description: 'כבשו 48 שלבים (מחצית מכל 8 העולמות)!',
    tier: 'silver',
    category: 'mastery',
    target: 48,
    rewardStars: 4,
    rewardXp: 90,
    accentColor: '#2563eb',
  },
  {
    id: 'ach_all_96',
    title: 'אגדת 96 השלבים',
    description: 'הישג שיא! השלימו את כל 96 השלבים בכל 8 העולמות!',
    tier: 'legend',
    category: 'mastery',
    target: 96,
    rewardStars: 10,
    rewardXp: 250,
    accentColor: '#a855f7',
  },
  {
    id: 'ach_patent_pro',
    title: 'גאון הפטנטים',
    description: 'פצחו 3 אתגרי פטנט יומיים מיוחדים בארגז החול!',
    tier: 'gold',
    category: 'collector',
    target: 3,
    rewardStars: 4,
    rewardXp: 100,
    accentColor: '#9333ea',
  },
  {
    id: 'ach_speed_trio',
    title: 'אלוף המהירות',
    description: 'אספו 3 מדליות באתגרי המהירות (ארד, כסף או זהב)!',
    tier: 'silver',
    category: 'collector',
    target: 3,
    rewardStars: 3,
    rewardXp: 75,
    accentColor: '#ea580c',
  },
  {
    id: 'ach_collector_15',
    title: 'אספן-על',
    description: 'אספו 15 מדבקות או קלפים מיוחדים באלבום!',
    tier: 'gold',
    category: 'collector',
    target: 15,
    rewardStars: 4,
    rewardXp: 100,
    accentColor: '#10b981',
  },
];

function getClearedStagesCount(progress: SaveProgress): number {
  return Object.values(progress.starsByLevel).filter((s) => Number.isFinite(s) && s > 0).length;
}

export function getAchievementMetric(progress: SaveProgress, id: string): number {
  switch (id) {
    case 'ach_first_step':
    case 'ach_world_half':
    case 'ach_all_96':
      return getClearedStagesCount(progress);
    case 'ach_streak_5':
    case 'ach_streak_10':
      return Math.max(progress.bestWinStreak ?? 0, progress.currentWinStreak ?? 0);
    case 'ach_precision_15':
      return progress.perfectPrecisionCount ?? 0;
    case 'ach_all_materials':
      return new Set(progress.usedMaterials ?? []).size;
    case 'ach_all_traits':
      return new Set(progress.usedTraits ?? []).size;
    case 'ach_all_objects':
      return new Set(progress.usedObjects ?? []).size;
    case 'ach_patent_pro':
      return progress.totalPatentsSolved ?? 0;
    case 'ach_speed_trio':
      return (
        (progress.speedrunMedals?.gold ?? 0) +
        (progress.speedrunMedals?.silver ?? 0) +
        (progress.speedrunMedals?.bronze ?? 0)
      );
    case 'ach_collector_15':
      return (progress.unlockedStickers?.length ?? 0) + (progress.unlockedCards?.length ?? 0);
    default:
      return 0;
  }
}

export function getAllAchievementsProgress(progress: SaveProgress): AchievementProgress[] {
  const unlockedSet = new Set(progress.unlockedAchievements ?? []);
  return GLOBAL_ACHIEVEMENTS.map((def) => {
    const raw = getAchievementMetric(progress, def.id);
    const current = Math.min(def.target, Math.max(0, raw));
    const unlocked = unlockedSet.has(def.id) || current >= def.target;
    const pct = Math.min(100, Math.round((current / def.target) * 100));
    return {
      def,
      current: unlocked ? def.target : current,
      target: def.target,
      pct: unlocked ? 100 : pct,
      unlocked,
    };
  });
}

export function evaluateNewGlobalAchievements(progress: SaveProgress): AchievementDef[] {
  const unlockedSet = new Set(progress.unlockedAchievements ?? []);
  const newlyUnlocked: AchievementDef[] = [];

  for (const def of GLOBAL_ACHIEVEMENTS) {
    if (unlockedSet.has(def.id)) continue;
    const val = getAchievementMetric(progress, def.id);
    if (val >= def.target) {
      unlockedSet.add(def.id);
      newlyUnlocked.push(def);
    }
  }

  return newlyUnlocked;
}
