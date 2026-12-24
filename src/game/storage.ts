import { createFreshDailyState, ensureDailyFresh } from './dailySystem';
import { getLevelsByWorld, LEVELS } from './levels';
import { SHOP_ITEMS } from './shopAndStickers';
import type {
  AchievementDef,
  AgeMode,
  DailyPatentChallengeDef,
  PromptMaterial,
  PromptObject,
  PromptTrait,
  PromptyColorId,
  PromptyHatId,
  PromptyPetId,
  PromptyTrailId,
  SaveProgress,
  SpeedrunSummary,
  StickerDef,
  WorldId,
} from './types';

const STORAGE_KEY = 'prompt_architect_3d_progress_v1';

export function createDefaultSave(): SaveProgress {
  return {
    highestUnlockedLevel: 1,
    starsByLevel: {},
    bestPromptsByLevel: {},
    ageMode: 'young',
    muted: false,
    musicMuted: false,
    teacherUnlockAll: false,
    unlockedStickers: [],
    unlockedCards: [],
    funnyExperimentCount: 0,
    bonusStarsEarned: 0,
    starsSpent: 0,
    ownedItems: ['hat_none', 'color_classic', 'pet_none', 'trail_none'],
    equippedHat: 'none',
    equippedColor: 'classic',
    equippedPet: 'none',
    equippedTrail: 'none',
    xp: 0,
    speedrunBestMs: null,
    speedrunMedals: { gold: 0, silver: 0, bronze: 0 },
    totalPatentsSolved: 0,
    currentWinStreak: 0,
    bestWinStreak: 0,
    usedObjects: [],
    usedMaterials: [],
    usedTraits: [],
    perfectPrecisionCount: 0,
    unlockedAchievements: [],
    tutorialCompleted: false,
    daily: createFreshDailyState(),
  };
}

export const DEFAULT_SAVE: SaveProgress = createDefaultSave();

function normalizeStarsByLevel(raw: unknown): Record<number, number> {
  const out: Record<number, number> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const id = Number(k);
    if (!Number.isInteger(id) || id < 1) continue;
    const val = typeof v === 'number' && Number.isFinite(v) ? v : 0;
    if (val > 0) {
      // Strictly 1 star max per stage!
      out[id] = 1;
    }
  }
  return out;
}

export function loadProgress(): SaveProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createDefaultSave();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultSave();
    }
    const parsed = JSON.parse(raw) as Partial<SaveProgress>;
    const ownedSet = new Set<string>([
      'hat_none',
      'color_classic',
      'pet_none',
      'trail_none',
      ...(Array.isArray(parsed.ownedItems) ? parsed.ownedItems : []),
    ]);
    const medals = parsed.speedrunMedals;
    return {
      highestUnlockedLevel:
        typeof parsed.highestUnlockedLevel === 'number'
          ? Math.max(1, Math.min(LEVELS.length, Math.floor(parsed.highestUnlockedLevel)))
          : 1,
      starsByLevel: normalizeStarsByLevel(parsed.starsByLevel),
      bestPromptsByLevel:
        parsed.bestPromptsByLevel && typeof parsed.bestPromptsByLevel === 'object'
          ? { ...parsed.bestPromptsByLevel }
          : {},
      ageMode: parsed.ageMode === 'advanced' ? 'advanced' : 'young',
      muted: Boolean(parsed.muted),
      musicMuted: Boolean(parsed.musicMuted),
      teacherUnlockAll: Boolean(parsed.teacherUnlockAll),
      unlockedStickers: Array.isArray(parsed.unlockedStickers)
        ? Array.from(new Set(parsed.unlockedStickers))
        : [],
      unlockedCards: Array.isArray(parsed.unlockedCards)
        ? Array.from(new Set(parsed.unlockedCards))
        : [],
      funnyExperimentCount:
        typeof parsed.funnyExperimentCount === 'number'
          ? Math.max(0, Math.floor(parsed.funnyExperimentCount))
          : 0,
      bonusStarsEarned:
        typeof parsed.bonusStarsEarned === 'number'
          ? Math.max(0, Math.floor(parsed.bonusStarsEarned))
          : 0,
      starsSpent:
        typeof parsed.starsSpent === 'number' ? Math.max(0, Math.floor(parsed.starsSpent)) : 0,
      ownedItems: Array.from(ownedSet),
      equippedHat: (parsed.equippedHat as PromptyHatId) || 'none',
      equippedColor: (parsed.equippedColor as PromptyColorId) || 'classic',
      equippedPet: (parsed.equippedPet as PromptyPetId) || 'none',
      equippedTrail: (parsed.equippedTrail as PromptyTrailId) || 'none',
      xp: typeof parsed.xp === 'number' ? Math.max(0, Math.floor(parsed.xp)) : 0,
      speedrunBestMs:
        typeof parsed.speedrunBestMs === 'number' && parsed.speedrunBestMs > 0
          ? Math.floor(parsed.speedrunBestMs)
          : null,
      speedrunMedals: {
        gold: typeof medals?.gold === 'number' ? Math.max(0, Math.floor(medals.gold)) : 0,
        silver: typeof medals?.silver === 'number' ? Math.max(0, Math.floor(medals.silver)) : 0,
        bronze: typeof medals?.bronze === 'number' ? Math.max(0, Math.floor(medals.bronze)) : 0,
      },
      totalPatentsSolved:
        typeof parsed.totalPatentsSolved === 'number' && Number.isFinite(parsed.totalPatentsSolved)
          ? Math.max(0, Math.floor(parsed.totalPatentsSolved))
          : 0,
      currentWinStreak:
        typeof parsed.currentWinStreak === 'number' && Number.isFinite(parsed.currentWinStreak)
          ? Math.max(0, Math.floor(parsed.currentWinStreak))
          : 0,
      bestWinStreak:
        typeof parsed.bestWinStreak === 'number' && Number.isFinite(parsed.bestWinStreak)
          ? Math.max(0, Math.floor(parsed.bestWinStreak))
          : 0,
      usedObjects: Array.isArray(parsed.usedObjects)
        ? (Array.from(new Set(parsed.usedObjects)) as PromptObject[])
        : [],
      usedMaterials: Array.isArray(parsed.usedMaterials)
        ? (Array.from(new Set(parsed.usedMaterials)) as PromptMaterial[])
        : [],
      usedTraits: Array.isArray(parsed.usedTraits)
        ? (Array.from(new Set(parsed.usedTraits)) as PromptTrait[])
        : [],
      perfectPrecisionCount:
        typeof parsed.perfectPrecisionCount === 'number' && Number.isFinite(parsed.perfectPrecisionCount)
          ? Math.max(0, Math.floor(parsed.perfectPrecisionCount))
          : 0,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? Array.from(new Set(parsed.unlockedAchievements))
        : [],
      tutorialCompleted: Boolean(parsed.tutorialCompleted),
      daily: createFreshDailyState(undefined, parsed.daily),
    };
  } catch {
    return createDefaultSave();
  }
}

export function saveProgress(progress: SaveProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted iframe environments
  }
}

export function getStageStars(progress: SaveProgress): number {
  return Object.values(progress.starsByLevel).reduce(
    (sum, s) => sum + (Number.isFinite(s) && s > 0 ? 1 : 0),
    0,
  );
}

export function getWorldStars(progress: SaveProgress, worldId: WorldId): number {
  const lvls = getLevelsByWorld(worldId);
  return lvls.reduce((sum, l) => sum + ((progress.starsByLevel[l.id] ?? 0) > 0 ? 1 : 0), 0);
}

export function getTotalStars(progress: SaveProgress): number {
  return getStageStars(progress) + progress.bonusStarsEarned;
}

export function getSpendableStars(progress: SaveProgress): number {
  return Math.max(0, getTotalStars(progress) - progress.starsSpent);
}

export function isLevelUnlocked(progress: SaveProgress, levelId: number): boolean {
  if (progress.teacherUnlockAll) return true;
  return levelId <= progress.highestUnlockedLevel;
}

export function recordLevelCompletion(
  prev: SaveProgress,
  levelId: number,
  stars: number,
  promptText: string,
  totalLevels = LEVELS.length,
  xpEarned = 0,
): SaveProgress {
  const earned = stars > 0 ? 1 : 0;
  const prevStars = (prev.starsByLevel[levelId] ?? 0) > 0 ? 1 : 0;
  const nextStars = Math.max(prevStars, earned);
  const nextUnlocked = Math.min(totalLevels, Math.max(prev.highestUnlockedLevel, levelId + 1));
  const next: SaveProgress = {
    ...prev,
    highestUnlockedLevel: nextUnlocked,
    xp: prev.xp + Math.max(0, Math.floor(xpEarned)),
    starsByLevel: {
      ...prev.starsByLevel,
      [levelId]: nextStars,
    },
    bestPromptsByLevel: {
      ...prev.bestPromptsByLevel,
      [levelId]:
        earned >= prevStars ? promptText : (prev.bestPromptsByLevel[levelId] ?? promptText),
    },
  };
  saveProgress(next);
  return next;
}

export function recordSpeedrunCompletion(
  prev: SaveProgress,
  summary: SpeedrunSummary,
): SaveProgress {
  const nextMedals = {
    ...prev.speedrunMedals,
    [summary.medal]: prev.speedrunMedals[summary.medal] + 1,
  };
  const nextBest =
    prev.speedrunBestMs === null
      ? summary.totalMs
      : Math.min(prev.speedrunBestMs, summary.totalMs);
  const next: SaveProgress = {
    ...prev,
    xp: prev.xp + summary.xpAwarded,
    bonusStarsEarned: prev.bonusStarsEarned + summary.coinsAwarded,
    speedrunBestMs: nextBest,
    speedrunMedals: nextMedals,
  };
  saveProgress(next);
  return next;
}

export function recordPatentCompletion(
  prev: SaveProgress,
  patent: DailyPatentChallengeDef,
  todayKey?: string,
): { next: SaveProgress; isFirstTimeToday: boolean } {
  const fresh = ensureDailyFresh(prev, todayKey);
  if (fresh.daily.dailyPatentsCompleted.includes(patent.id)) {
    return { next: fresh, isFirstTimeToday: false };
  }
  const next: SaveProgress = {
    ...fresh,
    bonusStarsEarned: fresh.bonusStarsEarned + patent.rewardStars,
    xp: fresh.xp + patent.rewardXp,
    totalPatentsSolved: (fresh.totalPatentsSolved ?? 0) + 1,
    daily: {
      ...fresh.daily,
      dailyPatentsCompleted: [...fresh.daily.dailyPatentsCompleted, patent.id],
    },
  };
  saveProgress(next);
  return { next, isFirstTimeToday: true };
}

export function recordCatalogUsage(
  prev: SaveProgress,
  items: {
    objects?: PromptObject[];
    materials?: PromptMaterial[];
    traits?: PromptTrait[];
  },
): SaveProgress {
  const objSet = new Set(prev.usedObjects ?? []);
  const matSet = new Set(prev.usedMaterials ?? []);
  const traitSet = new Set(prev.usedTraits ?? []);
  let changed = false;

  for (const o of items.objects ?? []) {
    if (!objSet.has(o)) {
      objSet.add(o);
      changed = true;
    }
  }
  for (const m of items.materials ?? []) {
    if (!matSet.has(m)) {
      matSet.add(m);
      changed = true;
    }
  }
  for (const t of items.traits ?? []) {
    if (!traitSet.has(t)) {
      traitSet.add(t);
      changed = true;
    }
  }

  if (!changed) return prev;
  const next: SaveProgress = {
    ...prev,
    usedObjects: Array.from(objSet),
    usedMaterials: Array.from(matSet),
    usedTraits: Array.from(traitSet),
  };
  saveProgress(next);
  return next;
}

export function recordStreakOutcome(
  prev: SaveProgress,
  passed: boolean,
  isPerfectPrecision: boolean,
): SaveProgress {
  const nextStreak = passed ? (prev.currentWinStreak ?? 0) + 1 : 0;
  const nextBest = Math.max(prev.bestWinStreak ?? 0, nextStreak);
  const nextPrecision = (prev.perfectPrecisionCount ?? 0) + (passed && isPerfectPrecision ? 1 : 0);
  const next: SaveProgress = {
    ...prev,
    currentWinStreak: nextStreak,
    bestWinStreak: nextBest,
    perfectPrecisionCount: nextPrecision,
  };
  saveProgress(next);
  return next;
}

export function applyGlobalAchievementUnlocks(
  prev: SaveProgress,
  newAchievements: AchievementDef[],
): SaveProgress {
  if (newAchievements.length === 0) return prev;
  const unlockedSet = new Set(prev.unlockedAchievements ?? []);
  let addedStars = 0;
  let addedXp = 0;
  for (const ach of newAchievements) {
    if (!unlockedSet.has(ach.id)) {
      unlockedSet.add(ach.id);
      addedStars += ach.rewardStars;
      addedXp += ach.rewardXp;
    }
  }
  const next: SaveProgress = {
    ...prev,
    unlockedAchievements: Array.from(unlockedSet),
    bonusStarsEarned: prev.bonusStarsEarned + addedStars,
    xp: prev.xp + addedXp,
  };
  saveProgress(next);
  return next;
}

export function applyStickerUnlocks(
  prev: SaveProgress,
  newStickers: StickerDef[],
  incrementFunny = false,
): SaveProgress {
  if (newStickers.length === 0 && !incrementFunny) return prev;
  const unlockedSet = new Set(prev.unlockedStickers);
  let addedBonus = 0;
  for (const st of newStickers) {
    if (!unlockedSet.has(st.id)) {
      unlockedSet.add(st.id);
      addedBonus += st.bonusStars;
    }
  }
  const next: SaveProgress = {
    ...prev,
    unlockedStickers: Array.from(unlockedSet),
    bonusStarsEarned: prev.bonusStarsEarned + addedBonus,
    funnyExperimentCount: prev.funnyExperimentCount + (incrementFunny ? 1 : 0),
  };
  saveProgress(next);
  return next;
}

export function purchaseOrEquipShopItem(
  prev: SaveProgress,
  itemId: string,
): { next: SaveProgress; purchased: boolean; error?: string } {
  const item = SHOP_ITEMS.find((it) => it.id === itemId);
  if (!item) return { next: prev, purchased: false, error: 'פריט לא נמצא' };

  const applyEquip = (base: SaveProgress): SaveProgress => ({
    ...base,
    equippedHat: item.kind === 'hat' ? (item.value as PromptyHatId) : base.equippedHat,
    equippedColor: item.kind === 'color' ? (item.value as PromptyColorId) : base.equippedColor,
    equippedPet: item.kind === 'pet' ? (item.value as PromptyPetId) : base.equippedPet,
    equippedTrail: item.kind === 'trail' ? (item.value as PromptyTrailId) : base.equippedTrail,
  });

  const owned = prev.ownedItems.includes(item.id);
  if (owned) {
    const next = applyEquip(prev);
    saveProgress(next);
    return { next, purchased: false };
  }

  const spendable = getSpendableStars(prev);
  if (spendable < item.cost) {
    return { next: prev, purchased: false, error: 'אין מספיק כוכבים פנויים עדיין' };
  }

  const next = applyEquip({
    ...prev,
    starsSpent: prev.starsSpent + item.cost,
    ownedItems: [...prev.ownedItems, item.id],
  });
  saveProgress(next);
  return { next, purchased: true };
}

export function updateAgeMode(prev: SaveProgress, ageMode: AgeMode): SaveProgress {
  const next: SaveProgress = { ...prev, ageMode };
  saveProgress(next);
  return next;
}

export function updateMuted(prev: SaveProgress, muted: boolean): SaveProgress {
  const next: SaveProgress = { ...prev, muted };
  saveProgress(next);
  return next;
}

export function updateMusicMuted(prev: SaveProgress, musicMuted: boolean): SaveProgress {
  const next: SaveProgress = { ...prev, musicMuted };
  saveProgress(next);
  return next;
}

export function updateTeacherUnlockAll(prev: SaveProgress, enabled: boolean): SaveProgress {
  const next: SaveProgress = { ...prev, teacherUnlockAll: enabled };
  saveProgress(next);
  return next;
}

export function updateTutorialCompleted(prev: SaveProgress, completed: boolean): SaveProgress {
  const next: SaveProgress = { ...prev, tutorialCompleted: completed };
  saveProgress(next);
  return next;
}
