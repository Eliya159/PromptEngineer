export type AgeMode = 'young' | 'advanced';

export type WorldId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type GameScreen =
  | 'title'
  | 'playing'
  | 'sandbox'
  | 'speedrun'
  | 'speedrun_result'
  | 'paused'
  | 'victory'
  | 'campaign_complete';

export type PromptObject =
  | 'bridge'
  | 'ladder'
  | 'weight'
  | 'wall'
  | 'lantern'
  | 'boat'
  | 'trampoline'
  | 'umbrella'
  | 'parachute'
  | 'magnet'
  | 'shield'
  | 'rocket'
  | 'anchor'
  | 'sail'
  | 'tent'
  | 'elevator';

export type PromptMaterial =
  | 'jelly'
  | 'paper'
  | 'wood'
  | 'stone'
  | 'iron'
  | 'ice'
  | 'fabric'
  | 'crystal'
  | 'titanium'
  | 'rubber'
  | 'tempered_glass';

export type PromptTrait =
  | 'short'
  | 'long'
  | 'tall'
  | 'heavy'
  | 'light'
  | 'glowing'
  | 'strong'
  | 'floating'
  | 'bouncy'
  | 'fireproof'
  | 'wide'
  | 'magnetic'
  | 'windproof'
  | 'insulated'
  | 'flexible';

export type PromptyHatId =
  | 'none'
  | 'crown'
  | 'chef'
  | 'astronaut'
  | 'sunglasses'
  | 'bunny'
  | 'wizard'
  | 'pirate'
  | 'headphones'
  | 'snorkel'
  | 'leaf_crown'
  | 'cyber_visor'
  | 'jetpack';

export type PromptyColorId =
  | 'classic'
  | 'fire'
  | 'galaxy'
  | 'turbo'
  | 'royal'
  | 'ocean'
  | 'jungle'
  | 'cyber_pink'
  | 'titanium'
  | 'rainbow';

export type PromptyPetId =
  | 'none'
  | 'mini_drone'
  | 'robo_fish'
  | 'firefly_bot'
  | 'cyber_cat'
  | 'cosmic_star';

export type PromptyTrailId =
  | 'none'
  | 'gold_stars'
  | 'rainbow'
  | 'fire_sparks'
  | 'cyber_cyan';

export type ShopItemKind = 'hat' | 'color' | 'pet' | 'trail';

export interface ShopItem {
  id: string;
  kind: ShopItemKind;
  value: PromptyHatId | PromptyColorId | PromptyPetId | PromptyTrailId;
  label: string;
  description: string;
  cost: number;
  swatchHex: string;
}

export interface StickerDef {
  id: string;
  title: string;
  category: 'funny' | 'mastery' | 'rare';
  description: string;
  hint: string;
  bonusStars: number;
  accentColor: string;
}

export interface BlockOption<T extends string> {
  id: T;
  label: string;
  accentColor: string;
  bgTint: string;
  shortHint: string;
}

export interface BlockSlotSelection {
  object: PromptObject | null;
  material: PromptMaterial | null;
  trait: PromptTrait | null;
}

export interface ParsedPrompt {
  rawText: string;
  object: PromptObject;
  material: PromptMaterial;
  trait: PromptTrait;
  allTraits: PromptTrait[];
  specifiedObject: boolean;
  specifiedMaterial: boolean;
  specifiedTrait: boolean;
  guessedSummary: string[];
  specificityScore: number; // 0..3
}

export type DynamicHazardKind = 'wind_gust' | 'lava_river' | 'water_river';

export type OutcomeKind =
  | 'success'
  | 'fail_wrong_object'
  | 'fail_missing_step'
  | 'fail_too_short'
  | 'fail_jelly_bounce'
  | 'fail_paper_collapse'
  | 'fail_ice_slip'
  | 'fail_ice_melt'
  | 'fail_too_light'
  | 'fail_shatter'
  | 'fail_no_light'
  | 'fail_weak_wall'
  | 'fail_sink'
  | 'fail_no_bounce'
  | 'fail_burn'
  | 'fail_wind_flip'
  | 'fail_heavy_parachute'
  | 'fail_no_magnet'
  | 'fail_shield_break'
  | 'fail_no_flight'
  | 'fail_blown_away'
  | 'fail_lava_melt'
  | 'fail_swept_by_current';

export type StepHazard =
  | 'gap'
  | 'cliff'
  | 'button'
  | 'boulder'
  | 'dark'
  | 'water'
  | 'lava'
  | 'meteors'
  | 'wind_drop'
  | 'magnet_gate'
  | 'laser'
  | 'space_launch'
  | 'wind_storm'
  | 'lava_lift'
  | 'river_current';

export interface LevelStepSpec {
  label: string;
  requiredObject: PromptObject;
  validMaterials: PromptMaterial[];
  validTraits: PromptTrait[];
  hazard: StepHazard;
  dynamicHazards?: DynamicHazardKind[];
}

export interface StepEvaluationResult {
  stepIndex: number;
  stepLabel: string;
  requiredObject: PromptObject;
  passed: boolean;
  missing: boolean;
  outcome: OutcomeKind;
  parsed: ParsedPrompt;
  understoodTitle: string;
  reaction: string;
  tip: string;
}

export interface EvaluationResult {
  levelId: number;
  passed: boolean;
  outcome: OutcomeKind;
  stars: number; // 0 if failed, 1 if passed (1 star per stage!)
  isPerfectPrecision: boolean; // true if full specificity (object + material + trait)
  aiUnderstoodTitle: string;
  aiReaction: string;
  educationalTip: string;
  parsed: ParsedPrompt;
  // Multi-step compound prompt breakdown (present on all levels, length 1..3)
  stepResults: StepEvaluationResult[];
  failedStepIndex: number; // -1 if all passed
}

export type WorldAmbientEffect =
  | 'clouds'
  | 'snow'
  | 'embers'
  | 'stars'
  | 'bubbles'
  | 'leaves'
  | 'cyber'
  | 'storm';

export interface WorldConfig {
  id: WorldId;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  skyTop: number;
  skyBottom: number;
  islandTopHex: number;
  islandBottomHex: number;
  ambientEffect: WorldAmbientEffect;
  startLevelId: number;
  endLevelId: number;
  featuredObjects: PromptObject[];
}

export interface LevelConfig {
  id: number;
  worldId: WorldId;
  stageInWorld: number; // 1..12
  title: string;
  subtitle: string;
  goalText: string;
  steps: LevelStepSpec[];
  // Shorthand mirrors steps[0] for single-step helpers
  requiredObject: PromptObject;
  validMaterials: PromptMaterial[];
  validTraits: PromptTrait[];
  hints: [string, string, string];
  lessonTitle: string;
  lessonBody: string;
  sampleGoodPrompt: string;
  themeSkyTop: number;
  themeSkyBottom: number;
  isDarkCave?: boolean;
  isVolcano?: boolean;
  isStorm?: boolean;
  isIce?: boolean;
  isSpace?: boolean;
  isOcean?: boolean;
  isJungle?: boolean;
  isCyber?: boolean;
  isNatureStorm?: boolean;
}

export type CardRarity = 'rare' | 'epic' | 'legendary';

export interface SpecialCardDef {
  id: string;
  title: string;
  rarity: CardRarity;
  description: string;
  powerLabel: string;
  accentHex: string;
  bgTintHex: string;
}

export type DailyMissionKind =
  | 'complete_stages'
  | 'three_star_stages'
  | 'prompts_submitted'
  | 'sandbox_builds'
  | 'combo_or_advanced';

export interface DailyMissionDef {
  id: string;
  kind: DailyMissionKind;
  title: string;
  description: string;
  target: number;
  coinReward: number;
  spinReward: number;
}

export interface DailyAchievementDef {
  id: string;
  title: string;
  description: string;
  bonusCoins: number;
}

export interface WheelSliceDef {
  id: string;
  label: string;
  kind: 'coins' | 'card';
  amount: number;
  colorHex: string;
  textColorHex: string;
}

export interface DailyProgressState {
  dateKey: string; // YYYY-MM-DD
  streakDays: number;
  lastCompletedDateKey: string | null;
  counters: Record<DailyMissionKind, number>;
  claimedMissionIds: string[];
  grandBonusClaimed: boolean;
  spinsAvailable: number;
  spinsUsedToday: number;
  dailyAchievementsUnlocked: string[];
  dailyPatentsCompleted: string[];
}

export type SpeedrunMedal = 'gold' | 'silver' | 'bronze';

export interface RankDef {
  level: number;
  title: string;
  minXp: number;
  accentHex: string;
  bgTintHex: string;
}

export interface RankProgressInfo {
  current: RankDef;
  next: RankDef | null;
  xp: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  progressPct: number;
}

export interface SpeedrunSummary {
  presetId: string;
  presetTitle: string;
  levelIds: number[];
  totalMs: number;
  medal: SpeedrunMedal;
  coinsAwarded: number;
  xpAwarded: number;
  isNewBest: boolean;
  previousBestMs: number | null;
}

export interface SaveProgress {
  highestUnlockedLevel: number; // 1..96
  starsByLevel: Record<number, number>; // 0 | 1 per stage
  bestPromptsByLevel: Record<number, string>;
  ageMode: AgeMode;
  muted: boolean;
  musicMuted: boolean;
  teacherUnlockAll: boolean;
  // Economy, shop (hats, colors, pets, trails), stickers & special collectible cards
  unlockedStickers: string[];
  unlockedCards: string[];
  funnyExperimentCount: number;
  bonusStarsEarned: number;
  starsSpent: number;
  ownedItems: string[];
  equippedHat: PromptyHatId;
  equippedColor: PromptyColorId;
  equippedPet: PromptyPetId;
  equippedTrail: PromptyTrailId;
  // Architect Rank XP & Speedrun Challenge records
  xp: number;
  speedrunBestMs: number | null;
  speedrunMedals: {
    gold: number;
    silver: number;
    bronze: number;
  };
  // Daily missions, achievements & fortune wheel state
  daily: DailyProgressState;
  // Lifetime daily sandbox patent bonus challenges solved
  totalPatentsSolved: number;
  // Global Achievements tracking
  currentWinStreak: number;
  bestWinStreak: number;
  usedObjects: PromptObject[];
  usedMaterials: PromptMaterial[];
  usedTraits: PromptTrait[];
  perfectPrecisionCount: number;
  unlockedAchievements: string[];
  tutorialCompleted: boolean;
}

export interface RunStatsSnapshot {
  levelId: number;
  worldId: WorldId;
  stageInWorld: number;
  levelTitle: string;
  stars: number; // 1 star per stage
  isPerfectPrecision: boolean;
  xpEarned: number;
  attempts: number;
  promptUsed: string;
  specificityScore: number;
  stepCount: number;
  lessonTitle: string;
  lessonBody: string;
  isWorldFinale: boolean;
  isFinalLevel: boolean;
}

export type SandboxAction = 'bounce' | 'spin' | 'test_water' | 'test_fire';

export type PatentDifficulty = 'hard' | 'expert' | 'master';

export interface DailyPatentChallengeDef {
  id: string;
  title: string;
  difficulty: PatentDifficulty;
  riddle: string;
  requiredObject: PromptObject;
  requiredMaterial: PromptMaterial;
  requiredTrait: PromptTrait;
  requiredTest?: SandboxAction;
  rewardStars: number;
  rewardXp: number;
  hints: [string, string];
}

export interface PatentEvaluationResult {
  patentId: string;
  objectOk: boolean;
  materialOk: boolean;
  traitOk: boolean;
  matchedCount: number; // 0..3
  blueprintMatched: boolean;
  feedbackText: string;
}

export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'legend';
export type AchievementCategory = 'streaks' | 'catalog' | 'mastery' | 'collector';

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  tier: AchievementTier;
  category: AchievementCategory;
  target: number;
  rewardStars: number;
  rewardXp: number;
  accentColor: string;
}

export interface AchievementProgress {
  def: AchievementDef;
  current: number;
  target: number;
  pct: number;
  unlocked: boolean;
}

