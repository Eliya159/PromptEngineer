import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  Boxes,
  Compass,
  Droplets,
  Flame,
  FlaskConical,
  Gift,
  Globe2,
  HelpCircle,
  Music,
  Pause,
  RotateCcw,
  ShoppingBag,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { AchievementsModal, AchievementUnlockToast } from './components/AchievementsModal';
import { DailyQuestsModal } from './components/DailyQuestsModal';
import {
  FeedbackBanner,
  PauseModal,
  SpeedrunResultModal,
  SpeedrunSetupModal,
  VictoryModal,
} from './components/GameModals';
import { StarIcon } from './components/GameIcons';
import { PromptDock } from './components/PromptDock';
import { SandboxPatentPanel } from './components/SandboxPatentPanel';
import { ShopDrawer } from './components/ShopDrawer';
import { StageOneTutorial, type TutorialStep } from './components/StageOneTutorial';
import { StickerAlbumModal, StickerUnlockToast } from './components/StickerAlbumModal';
import { TitleScreen } from './components/TitleScreen';
import { WorldMapModal } from './components/WorldMapModal';
import {
  evaluateNewGlobalAchievements,
  GLOBAL_ACHIEVEMENTS,
} from './game/achievements';
import {
  claimDailyMission,
  getClaimableDailyCount,
  getTodayKey,
  recordDailyGameplayEvent,
  resolveFortuneWheelSpin,
  SPECIAL_CARDS,
  type WheelSpinOutcome,
} from './game/dailySystem';
import { evaluatePromptForLevel } from './game/evaluator';
import { parseHebrewPrompt } from './game/hebrewParser';
import {
  assembleBlockPrompt,
  getLevelsByWorld,
  getWorldForLevel,
  LEVELS,
  MATERIAL_OPTIONS,
  OBJECT_OPTIONS,
  TRAIT_OPTIONS,
} from './game/levels';
import {
  computeSpeedrunOutcome,
  computeStageXp,
  formatSpeedrunTime,
  type SpeedrunPreset,
} from './game/progressionSystem';
import {
  evaluatePatentBlueprint,
  getDailyPatentsForDate,
  getPatentCompletionCountToday,
} from './game/sandboxPatents';
import { PromptArchitectScene, type SceneMode } from './game/scene3d';
import {
  evaluateMetaStickers,
  evaluateNewStickersForAttempt,
  evaluatePatentStickers,
  STICKERS,
} from './game/shopAndStickers';
import { soundEngine } from './game/soundEngine';
import {
  applyGlobalAchievementUnlocks,
  applyStickerUnlocks,
  getSpendableStars,
  getStageStars,
  isLevelUnlocked,
  loadProgress,
  purchaseOrEquipShopItem,
  recordCatalogUsage,
  recordLevelCompletion,
  recordPatentCompletion,
  recordSpeedrunCompletion,
  recordStreakOutcome,
  saveProgress,
  updateAgeMode,
  updateMusicMuted,
  updateMuted,
  updateTeacherUnlockAll,
  updateTutorialCompleted,
} from './game/storage';
import type {
  AchievementDef,
  AgeMode,
  BlockSlotSelection,
  DailyPatentChallengeDef,
  EvaluationResult,
  GameScreen,
  PatentEvaluationResult,
  PromptMaterial,
  PromptObject,
  PromptTrait,
  RunStatsSnapshot,
  SandboxAction,
  SaveProgress,
  SpeedrunSummary,
  StickerDef,
} from './game/types';

const MATERIAL_NAMES: Record<PromptMaterial, string> = {
  jelly: "ג'לי",
  paper: 'נייר',
  wood: 'עץ',
  stone: 'אבן',
  iron: 'ברזל',
  ice: 'קרח',
  fabric: 'בד',
  crystal: 'קריסטל',
  titanium: 'טיטניום',
  rubber: 'גומי',
  tempered_glass: 'זכוכית מחוסמת',
};

const OBJECT_NAMES: Record<PromptObject, string> = {
  bridge: 'גשר',
  ladder: 'סולם',
  weight: 'משקולת',
  wall: 'חומה',
  lantern: 'פנס',
  boat: 'סירה',
  trampoline: 'טרמפולינה',
  umbrella: 'מטרייה',
  parachute: 'מצנח',
  magnet: 'מגנט',
  shield: 'מגן אנרגיה',
  rocket: 'רקטה',
  anchor: 'עוגן',
  sail: 'מפרש',
  tent: 'אוהל',
  elevator: 'מעלית',
};

const TRAIT_NAMES: Record<PromptTrait, string> = {
  short: 'קצר',
  long: 'ארוך',
  tall: 'גבוה',
  heavy: 'כבד',
  light: 'קל',
  glowing: 'זוהר',
  strong: 'חזק',
  floating: 'צף',
  bouncy: 'קופצני',
  fireproof: 'עמיד לאש',
  wide: 'רחב',
  magnetic: 'מגנטי',
  windproof: 'עמיד לרוח',
  insulated: 'מבודד',
  flexible: 'גמיש',
};

function createEmptySlots(count: number): BlockSlotSelection[] {
  return Array.from({ length: Math.max(1, count) }, () => ({
    object: null,
    material: null,
    trait: null,
  }));
}

export default function App() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<PromptArchitectScene | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [progress, setProgress] = useState<SaveProgress>(() => loadProgress());
  const [screen, setScreen] = useState<GameScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('sandbox') === '1') return 'sandbox';
      if (params.get('autostart') === '1') return 'playing';
    }
    return 'title';
  });

  const [currentLevelId, setCurrentLevelId] = useState<number>(() => {
    const saved = loadProgress();
    if (typeof window !== 'undefined') {
      const rawLvl = Number(new URLSearchParams(window.location.search).get('level'));
      if (Number.isInteger(rawLvl) && rawLvl >= 1 && rawLvl <= LEVELS.length) {
        return rawLvl;
      }
    }
    return Math.min(LEVELS.length, Math.max(1, saved.highestUnlockedLevel));
  });

  const [attempts, setAttempts] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // Overlays: World Map, 3D Shop Drawer, Daily Quests & Wheel, Speedrun Setup, Sticker/Cards Album & Unlock Toast
  const [worldMapOpen, setWorldMapOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [dailyOpen, setDailyOpen] = useState(false);
  const [speedrunSetupOpen, setSpeedrunSetupOpen] = useState(false);
  const [stickersOpen, setStickersOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [albumInitialTab, setAlbumInitialTab] = useState<'stickers' | 'cards'>('stickers');
  const [toastStickers, setToastStickers] = useState<StickerDef[]>([]);
  const [toastAchievements, setToastAchievements] = useState<AchievementDef[]>([]);
  const [tutorialOpen, setTutorialOpen] = useState<boolean>(() => !progress.tutorialCompleted);
  const [tutorialStep, setTutorialStep] = useState<TutorialStep>(0);
  const [webglError, setWebglError] = useState<string | null>(null);
  const achToastTimerRef = useRef<number | null>(null);
  const progressRef = useRef<SaveProgress>(progress);
  progressRef.current = progress;

  // Speedrun Challenge state (3 consecutive stages against live timer)
  const [activeSpeedrun, setActiveSpeedrun] = useState<{
    preset: SpeedrunPreset;
    stepIndex: number;
    startMs: number;
  } | null>(null);
  const [speedrunElapsedMs, setSpeedrunElapsedMs] = useState(0);
  const [speedrunSummary, setSpeedrunSummary] = useState<SpeedrunSummary | null>(null);

  // Sandbox state
  const [hasSandboxObject, setHasSandboxObject] = useState(false);
  const [sandboxStatusText, setSandboxStatusText] = useState<string | null>(null);
  const [patentPanelOpen, setPatentPanelOpen] = useState(false);
  const [activePatentId, setActivePatentId] = useState<string | null>(null);
  const [patentEval, setPatentEval] = useState<PatentEvaluationResult | null>(null);
  const [patentHintLevel, setPatentHintLevel] = useState(0);
  const [patentJustSolved, setPatentJustSolved] = useState(false);

  // Young mode multi-slot blocks (1..3 slots depending on level steps)
  const [slots, setSlots] = useState<BlockSlotSelection[]>(() => {
    const initLvl = LEVELS.find((l) => l.id === currentLevelId) ?? LEVELS[0];
    return createEmptySlots(initLvl.steps.length);
  });
  const [activeSlotIndex, setActiveSlotIndex] = useState(0);

  // Advanced mode input + progressive hint counter
  const [freeText, setFreeText] = useState('');
  const [hintIndex, setHintIndex] = useState(0);

  // Feedback & victory snapshot
  const [feedback, setFeedback] = useState<EvaluationResult | null>(null);
  const [victoryStats, setVictoryStats] = useState<RunStatsSnapshot | null>(null);

  const currentLevel = LEVELS.find((l) => l.id === currentLevelId) ?? LEVELS[0];
  const currentWorld = getWorldForLevel(currentLevel.id);
  const currentWorldLevels = getLevelsByWorld(currentWorld.id);

  const stageStars = getStageStars(progress);
  const maxStageStars = LEVELS.length;
  const spendableStars = getSpendableStars(progress);
  const dailyBadgeCount = getClaimableDailyCount(progress);
  const todayKey = getTodayKey();
  const dailyPatents = getDailyPatentsForDate(todayKey);
  const activePatent = dailyPatents.find((p) => p.id === activePatentId) ?? null;
  const patentsCompletedToday = getPatentCompletionCountToday(progress, todayKey);
  const musicEnabled = !progress.muted && !progress.musicMuted;

  const showStickerToast = useCallback((unlocked: StickerDef[]) => {
    if (unlocked.length === 0) return;
    soundEngine.playStickerUnlock();
    setToastStickers(unlocked);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastStickers([]);
      toastTimerRef.current = null;
    }, 6800);
  }, []);

  const showAchievementToast = useCallback((unlocked: AchievementDef[]) => {
    if (unlocked.length === 0) return;
    soundEngine.playJackpot();
    setToastAchievements(unlocked);
    if (achToastTimerRef.current) window.clearTimeout(achToastTimerRef.current);
    achToastTimerRef.current = window.setTimeout(() => {
      setToastAchievements([]);
      achToastTimerRef.current = null;
    }, 7400);
  }, []);

  const unlockAchievementsIfReady = useCallback(
    (base: SaveProgress): SaveProgress => {
      const newly = evaluateNewGlobalAchievements(base);
      if (newly.length === 0) return base;
      const next = applyGlobalAchievementUnlocks(base, newly);
      showAchievementToast(newly);
      return next;
    },
    [showAchievementToast],
  );

  useEffect(() => {
    soundEngine.setMuted(progress.muted);
  }, [progress.muted]);

  useEffect(() => {
    soundEngine.setMusicMuted(progress.musicMuted);
  }, [progress.musicMuted]);

  // Start light festive background music seamlessly on the first user gesture
  useEffect(() => {
    const unlockMusic = () => {
      soundEngine.startMusicIfAllowed();
    };
    window.addEventListener('pointerdown', unlockMusic, { passive: true });
    window.addEventListener('keydown', unlockMusic, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockMusic);
      window.removeEventListener('keydown', unlockMusic);
      soundEngine.stopMusicLoop();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const bodyState =
      screen === 'victory' || screen === 'campaign_complete' ? 'gameover' : screen;
    document.body.dataset.state = bodyState;
  }, [screen]);

  // Mount Three.js WebGLRenderer once in isolated container
  useEffect(() => {
    const el = canvasMountRef.current;
    if (!el) return;
    let engine: PromptArchitectScene | null = null;
    try {
      engine = new PromptArchitectScene(el);
      sceneRef.current = engine;
      setWebglError(null);
      engine.setCosmetics(
        progress.equippedHat,
        progress.equippedColor,
        progress.equippedPet,
        progress.equippedTrail,
      );

      const params =
        typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      if (params?.get('sandbox') === '1') {
        engine.setMode('sandbox');
        engine.loadSandbox();
      } else if (params?.get('autostart') === '1') {
        engine.setMode('playing');
        engine.loadLevel(currentLevelId);
      } else {
        engine.setMode('title');
        engine.loadLevel(currentLevelId);
      }
    } catch (err) {
      console.error('Failed to initialize 3D scene:', err);
      setWebglError(err instanceof Error ? err.message : 'שגיאה באתחול תלת-ממד (WebGL)');
    }

    return () => {
      engine?.dispose();
      sceneRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneRef.current?.setCosmetics(
      progress.equippedHat,
      progress.equippedColor,
      progress.equippedPet,
      progress.equippedTrail,
    );
  }, [
    progress.equippedHat,
    progress.equippedColor,
    progress.equippedPet,
    progress.equippedTrail,
  ]);

  // Live Speedrun Timer ticker (12Hz UI display, cleanly decoupled from WebGL RAF)
  useEffect(() => {
    if (screen !== 'speedrun' || !activeSpeedrun) return;
    const id = window.setInterval(() => {
      setSpeedrunElapsedMs(Math.max(0, performance.now() - activeSpeedrun.startMs));
    }, 80);
    return () => window.clearInterval(id);
  }, [screen, activeSpeedrun]);

  useEffect(() => {
    const engine = sceneRef.current;
    if (!engine) return;
    let targetMode: SceneMode;
    if (shopOpen) targetMode = 'shop';
    else if (screen === 'title') targetMode = 'title';
    else if (screen === 'paused') targetMode = 'paused';
    else if (screen === 'sandbox') targetMode = 'sandbox';
    else targetMode = 'playing';
    engine.setMode(targetMode);
  }, [screen, shopOpen]);

  const resetInputsForLevel = useCallback((stepCount: number) => {
    setSlots(createEmptySlots(stepCount));
    setActiveSlotIndex(0);
    setFreeText('');
    setHintIndex(0);
    setFeedback(null);
    setIsSimulating(false);
    setDockCollapsed(false);
  }, []);

  const switchLevel = useCallback(
    (levelId: number) => {
      const targetLvl = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
      soundEngine.playClick(1.05);
      setWorldMapOpen(false);
      setShopOpen(false);
      setDailyOpen(false);
      setSpeedrunSetupOpen(false);
      setStickersOpen(false);
      setActiveSpeedrun(null);
      setSpeedrunSummary(null);
      setCurrentLevelId(targetLvl.id);
      setAttempts(0);
      setVictoryStats(null);
      setHasSandboxObject(false);
      setSandboxStatusText(null);
      if (targetLvl.id === 1 && !progressRef.current.tutorialCompleted) {
        setTutorialStep(0);
        setTutorialOpen(true);
      }
      resetInputsForLevel(targetLvl.steps.length);
      sceneRef.current?.loadLevel(targetLvl.id);
      setScreen('playing');
    },
    [resetInputsForLevel],
  );

  const handleStartSpeedrunPreset = useCallback(
    (preset: SpeedrunPreset) => {
      const firstId = preset.levelIds[0];
      const targetLvl = LEVELS.find((l) => l.id === firstId) ?? LEVELS[0];
      soundEngine.playClick(1.25);
      setWorldMapOpen(false);
      setShopOpen(false);
      setDailyOpen(false);
      setSpeedrunSetupOpen(false);
      setStickersOpen(false);
      setVictoryStats(null);
      setSpeedrunSummary(null);
      setHasSandboxObject(false);
      setSandboxStatusText(null);
      setCurrentLevelId(targetLvl.id);
      setAttempts(0);
      resetInputsForLevel(targetLvl.steps.length);
      setActiveSpeedrun({ preset, stepIndex: 0, startMs: performance.now() });
      setSpeedrunElapsedMs(0);
      setScreen('speedrun');
      sceneRef.current?.setMode('playing');
      sceneRef.current?.loadLevel(targetLvl.id);
    },
    [resetInputsForLevel],
  );

  const handleStartGame = useCallback(() => {
    soundEngine.playClick(1.2);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setWorldMapOpen(false);
    setShopOpen(false);
    setDailyOpen(false);
    setSpeedrunSetupOpen(false);
    setStickersOpen(false);
    setActiveSpeedrun(null);
    setSpeedrunSummary(null);
    document.body.dataset.state = 'playing';
    setScreen('playing');
    setVictoryStats(null);
    setFeedback(null);
    setHasSandboxObject(false);
    setSandboxStatusText(null);
    setSlots(createEmptySlots(currentLevel.steps.length));
    setActiveSlotIndex(0);
    if (currentLevelId === 1 && !progressRef.current.tutorialCompleted) {
      setTutorialStep(0);
      setTutorialOpen(true);
    }
    sceneRef.current?.setMode('playing');
    sceneRef.current?.loadLevel(currentLevelId);
  }, [currentLevel.steps.length, currentLevelId]);

  const handleEnterSandbox = useCallback((openPatents = false) => {
    soundEngine.playClick(1.18);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setWorldMapOpen(false);
    setShopOpen(false);
    setDailyOpen(false);
    setSpeedrunSetupOpen(false);
    setStickersOpen(false);
    setActiveSpeedrun(null);
    setSpeedrunSummary(null);
    setVictoryStats(null);
    setFeedback(null);
    resetInputsForLevel(1);
    setHasSandboxObject(false);
    setSandboxStatusText(null);
    setPatentPanelOpen(openPatents === true);
    setPatentEval(null);
    setPatentHintLevel(0);
    setPatentJustSolved(false);
    setScreen('sandbox');
    sceneRef.current?.loadSandbox();
    sceneRef.current?.setMode('sandbox');
  }, [resetInputsForLevel]);

  const handleModeChange = useCallback((nextMode: AgeMode) => {
    soundEngine.playClick(1.1);
    setProgress((prev) => updateAgeMode(prev, nextMode));
  }, []);

  const handleSetTeacherUnlock = useCallback((enabled: boolean) => {
    soundEngine.playClick(enabled ? 1.25 : 0.95);
    setProgress((prev) => updateTeacherUnlockAll(prev, enabled));
  }, []);

  const handleToggleMute = useCallback(() => {
    setProgress((prev) => {
      const next = updateMuted(prev, !prev.muted);
      soundEngine.setMuted(next.muted);
      if (!next.muted) {
        soundEngine.playClick(1.15);
        soundEngine.startMusicIfAllowed();
      }
      return next;
    });
  }, []);

  const handleToggleMusic = useCallback(() => {
    setProgress((prev) => {
      const next = updateMusicMuted(prev, !prev.musicMuted);
      soundEngine.setMusicMuted(next.musicMuted);
      if (!next.musicMuted) {
        soundEngine.startMusicIfAllowed();
      } else {
        soundEngine.playClick(0.95);
      }
      return next;
    });
  }, []);

  const handleClaimDailyMission = useCallback((missionId: string) => {
    setProgress((prev) => {
      const res = claimDailyMission(prev, missionId);
      if (!res.claimed) return prev;
      saveProgress(res.next);
      soundEngine.playCoinBuy();
      return res.next;
    });
  }, []);

  const handleSpinWheel = useCallback((): WheelSpinOutcome | null => {
    const outcome = resolveFortuneWheelSpin(progressRef.current);
    if (!outcome) return null;
    const withAch = unlockAchievementsIfReady(outcome.next);
    progressRef.current = withAch;
    saveProgress(withAch);
    setProgress(withAch);
    return outcome;
  }, [unlockAchievementsIfReady]);

  const handleRestartLevel = useCallback(() => {
    soundEngine.playClick(0.95);
    setShopOpen(false);
    setWorldMapOpen(false);
    setDailyOpen(false);
    setAttempts(0);
    setVictoryStats(null);
    if (screen === 'sandbox') {
      resetInputsForLevel(1);
      setHasSandboxObject(false);
      setSandboxStatusText(null);
      sceneRef.current?.loadSandbox();
      sceneRef.current?.resetCamera();
    } else {
      resetInputsForLevel(currentLevel.steps.length);
      setScreen('playing');
      sceneRef.current?.loadLevel(currentLevelId);
      sceneRef.current?.resetCamera();
    }
  }, [currentLevel.steps.length, currentLevelId, resetInputsForLevel, screen]);

  const handleSelectShopItem = useCallback(
    (itemId: string) => {
      setProgress((prev) => {
        const { next, purchased, error } = purchaseOrEquipShopItem(prev, itemId);
        if (error) {
          soundEngine.playClick(0.75);
          return prev;
        }
        let updated = next;
        if (purchased) {
          soundEngine.playCoinBuy();
          const metaStickers = evaluateMetaStickers(updated);
          if (metaStickers.length > 0) {
            updated = applyStickerUnlocks(updated, metaStickers, false);
            saveProgress(updated);
            showStickerToast(metaStickers);
          }
        } else {
          soundEngine.playClick(1.25);
        }
        return updated;
      });
    },
    [showStickerToast],
  );

  const handleUpdateSlot = useCallback(
    (
      idx: number,
      patch: Partial<{
        object: PromptObject | null;
        material: PromptMaterial | null;
        trait: PromptTrait | null;
      }>,
    ) => {
      soundEngine.playClick(patch.trait !== undefined ? 1.2 : patch.material !== undefined ? 1.1 : 1.0);
      setSlots((prev) => {
        const next = prev.map((s) => ({ ...s }));
        if (!next[idx]) {
          next[idx] = { object: null, material: null, trait: null };
        }
        next[idx] = { ...next[idx], ...patch };
        return next;
      });
    },
    [],
  );

  const handleClearAllSlots = useCallback(() => {
    soundEngine.playClick(0.85);
    const count = screen === 'sandbox' ? 1 : currentLevel.steps.length;
    setSlots(createEmptySlots(count));
    setActiveSlotIndex(0);
  }, [currentLevel.steps.length, screen]);

  const completeActivePatent = useCallback(
    (patent: DailyPatentChallengeDef) => {
      sceneRef.current?.celebrateSandboxPatent();
      setPatentJustSolved(true);

      setProgress((prev) => {
        const key = getTodayKey();
        const { next, isFirstTimeToday } = recordPatentCompletion(prev, patent, key);
        let updated = next;
        const doneCount = getPatentCompletionCountToday(updated, key);
        const unlocked = evaluatePatentStickers(updated, patent, doneCount);
        if (unlocked.length > 0) {
          updated = applyStickerUnlocks(updated, unlocked, false);
          showStickerToast(unlocked);
        }
        updated = unlockAchievementsIfReady(updated);
        if (isFirstTimeToday) {
          saveProgress(updated);
        }
        return updated;
      });
    },
    [showStickerToast, unlockAchievementsIfReady],
  );

  const spawnInSandbox = useCallback(
    (promptText: string) => {
      const parsed = parseHebrewPrompt(promptText, 0);
      sceneRef.current?.spawnSandboxObject(parsed);
      setHasSandboxObject(true);
      setSandboxStatusText(
        `פרומפטי בנה: ${OBJECT_NAMES[parsed.object]} ${TRAIT_NAMES[parsed.trait]} מ${MATERIAL_NAMES[parsed.material]}!`,
      );

      setProgress((prev) => {
        let updated = recordDailyGameplayEvent(prev, { type: 'sandbox_build' });
        updated = recordCatalogUsage(updated, {
          objects: [parsed.object],
          materials: [parsed.material],
          traits: parsed.allTraits.length > 0 ? parsed.allTraits : [parsed.trait],
        });
        if (!updated.unlockedStickers.includes('sandbox_inventor')) {
          const st = STICKERS.find((s) => s.id === 'sandbox_inventor');
          if (st) {
            showStickerToast([st]);
            updated = applyStickerUnlocks(updated, [st], false);
          }
        }
        updated = unlockAchievementsIfReady(updated);
        saveProgress(updated);
        return updated;
      });

      if (activePatent) {
        const ev = evaluatePatentBlueprint(activePatent, parsed);
        setPatentEval(ev);
        if (ev.blueprintMatched && !activePatent.requiredTest) {
          completeActivePatent(activePatent);
        } else {
          setPatentJustSolved(false);
        }
      }
    },
    [activePatent, completeActivePatent, showStickerToast, unlockAchievementsIfReady],
  );

  const handleRandomizeSandbox = useCallback(() => {
    soundEngine.playClick(1.28);
    const randObj = OBJECT_OPTIONS[Math.floor(Math.random() * OBJECT_OPTIONS.length)].id;
    const randMat = MATERIAL_OPTIONS[Math.floor(Math.random() * MATERIAL_OPTIONS.length)].id;
    const randTrait = TRAIT_OPTIONS[Math.floor(Math.random() * TRAIT_OPTIONS.length)].id;
    setSlots([{ object: randObj, material: randMat, trait: randTrait }]);
    setActiveSlotIndex(0);
    const assembled = assembleBlockPrompt(randObj, randMat, randTrait);
    setFreeText(assembled);
    spawnInSandbox(assembled);
  }, [spawnInSandbox]);

  const handleSandboxAction = useCallback(
    (action: SandboxAction) => {
      sceneRef.current?.triggerSandboxAction(action);
      if (
        activePatent &&
        patentEval?.blueprintMatched &&
        activePatent.requiredTest === action &&
        !patentJustSolved
      ) {
        completeActivePatent(activePatent);
      }
    },
    [activePatent, completeActivePatent, patentEval, patentJustSolved],
  );

  const handleClearSandbox = useCallback(() => {
    sceneRef.current?.clearSandboxObject();
    setHasSandboxObject(false);
    setSandboxStatusText(null);
    setPatentEval(null);
    setPatentJustSolved(false);
  }, []);

  const handleSelectPatent = useCallback((id: string) => {
    soundEngine.playClick(1.2);
    setActivePatentId(id);
    setPatentPanelOpen(false);
    setPatentEval(null);
    setPatentHintLevel(0);
    setPatentJustSolved(false);
  }, []);

  const handleNextPatent = useCallback(() => {
    const key = getTodayKey();
    const list = getDailyPatentsForDate(key);
    const doneSet = new Set(progressRef.current.daily.dailyPatentsCompleted);
    const nextPat = list.find((p) => !doneSet.has(p.id) && p.id !== activePatentId);
    if (nextPat) {
      handleSelectPatent(nextPat.id);
    } else {
      setPatentPanelOpen(true);
    }
  }, [activePatentId, handleSelectPatent]);

  const handleSubmitPrompt = useCallback(
    (promptText: string) => {
      if (screen === 'sandbox') {
        soundEngine.playClick(1.22);
        spawnInSandbox(promptText);
        return;
      }

      if (isSimulating) return;
      soundEngine.playClick(1.25);
      const nextAttempt = attempts + 1;
      setAttempts(nextAttempt);
      setFeedback(null);
      if (screen === 'playing' && currentLevelId === 1 && tutorialOpen) {
        setTutorialOpen(false);
        setProgress((prev) => updateTutorialCompleted(prev, true));
      }
      setIsSimulating(true);

      const evaluation = evaluatePromptForLevel(currentLevelId, promptText, nextAttempt);

      const engine = sceneRef.current;
      if (engine) {
        engine.runSimulation(evaluation, (res) => {
          setIsSimulating(false);

          // Speedrun Challenge flow: advance across 3 consecutive preset stages!
          if (screen === 'speedrun' && activeSpeedrun) {
            if (!res.passed) {
              setFeedback(res);
              return;
            }
            const nextIdx = activeSpeedrun.stepIndex + 1;
            if (nextIdx < activeSpeedrun.preset.levelIds.length) {
              const nextLvlId = activeSpeedrun.preset.levelIds[nextIdx];
              const nextLvl = LEVELS.find((l) => l.id === nextLvlId) ?? LEVELS[0];
              setActiveSpeedrun({ ...activeSpeedrun, stepIndex: nextIdx });
              setCurrentLevelId(nextLvl.id);
              setAttempts(0);
              resetInputsForLevel(nextLvl.steps.length);
              sceneRef.current?.loadLevel(nextLvl.id);
              return;
            }
            // Speedrun Finished!
            const elapsedMs = Math.max(1000, Math.round(performance.now() - activeSpeedrun.startMs));
            setSpeedrunElapsedMs(elapsedMs);
            const prevBest = progressRef.current.speedrunBestMs;
            const outcome = computeSpeedrunOutcome(activeSpeedrun.preset, elapsedMs);
            const summary: SpeedrunSummary = {
              presetId: activeSpeedrun.preset.id,
              presetTitle: activeSpeedrun.preset.title,
              levelIds: [...activeSpeedrun.preset.levelIds],
              totalMs: elapsedMs,
              medal: outcome.medal,
              coinsAwarded: outcome.coinsAwarded,
              xpAwarded: outcome.xpAwarded,
              isNewBest: prevBest === null || elapsedMs < prevBest,
              previousBestMs: prevBest,
            };
            setProgress((prev) => {
              let updated = recordSpeedrunCompletion(prev, summary);
              const metaStickers = evaluateMetaStickers(updated);
              if (metaStickers.length > 0) {
                updated = applyStickerUnlocks(updated, metaStickers, false);
                showStickerToast(metaStickers);
              }
              updated = unlockAchievementsIfReady(updated);
              saveProgress(updated);
              return updated;
            });
            setSpeedrunSummary(summary);
            setScreen('speedrun_result');
            soundEngine.playJackpot();
            return;
          }

          // Standard Campaign flow (1 Star Per Stage + XP + Precision + Stickers + Achievements)
          const lvl = LEVELS.find((l) => l.id === res.levelId) ?? LEVELS[0];
          const wasFirstClear = !(progressRef.current.starsByLevel[res.levelId] > 0);
          const xpEarned = res.passed
            ? computeStageXp(lvl.steps.length, res.isPerfectPrecision, wasFirstClear)
            : 0;

          setProgress((prev) => {
            const unlockedNow = evaluateNewStickersForAttempt(prev, res, prev.ageMode);
            let updated = prev;
            const objs: PromptObject[] = [];
            const mats: PromptMaterial[] = [];
            const traits: PromptTrait[] = [];
            for (const sr of res.stepResults) {
              if (!sr.missing) {
                if (sr.parsed.specifiedObject) objs.push(sr.parsed.object);
                if (sr.parsed.specifiedMaterial) mats.push(sr.parsed.material);
                if (sr.parsed.specifiedTrait) {
                  traits.push(...(sr.parsed.allTraits.length > 0 ? sr.parsed.allTraits : [sr.parsed.trait]));
                }
              }
            }
            updated = recordCatalogUsage(updated, { objects: objs, materials: mats, traits });
            updated = recordStreakOutcome(updated, res.passed, res.isPerfectPrecision);

            if (res.passed) {
              updated = recordLevelCompletion(
                updated,
                res.levelId,
                res.stars,
                promptText,
                LEVELS.length,
                xpEarned,
              );
            }
            updated = applyStickerUnlocks(updated, unlockedNow, !res.passed);
            updated = recordDailyGameplayEvent(updated, { type: 'campaign_attempt', result: res });
            const metaStickers = evaluateMetaStickers(updated);
            if (metaStickers.length > 0) {
              updated = applyStickerUnlocks(updated, metaStickers, false);
            }
            updated = unlockAchievementsIfReady(updated);
            saveProgress(updated);
            const allNew = [...unlockedNow, ...metaStickers];
            if (allNew.length > 0) {
              showStickerToast(allNew);
            }
            return updated;
          });

          if (res.passed) {
            const isFinal = res.levelId === LEVELS.length;
            const isWorldFinale = lvl.stageInWorld === 12;
            setVictoryStats({
              levelId: res.levelId,
              worldId: lvl.worldId,
              stageInWorld: lvl.stageInWorld,
              levelTitle: lvl.title,
              stars: res.stars,
              isPerfectPrecision: res.isPerfectPrecision,
              xpEarned,
              attempts: nextAttempt,
              promptUsed: promptText,
              specificityScore: res.parsed.specificityScore,
              stepCount: lvl.steps.length,
              lessonTitle: lvl.lessonTitle,
              lessonBody: lvl.lessonBody,
              isWorldFinale,
              isFinalLevel: isFinal,
            });
            setScreen(isFinal ? 'campaign_complete' : 'victory');
          } else {
            setFeedback(res);
          }
        });
      }
    },
    [
      activeSpeedrun,
      attempts,
      currentLevelId,
      isSimulating,
      resetInputsForLevel,
      screen,
      showStickerToast,
      spawnInSandbox,
      tutorialOpen,
      unlockAchievementsIfReady,
    ],
  );

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if (e.key === 'Escape') {
        e.preventDefault();
        if (speedrunSetupOpen) {
          setSpeedrunSetupOpen(false);
          return;
        }
        if (dailyOpen) {
          setDailyOpen(false);
          return;
        }
        if (worldMapOpen) {
          setWorldMapOpen(false);
          return;
        }
        if (achievementsOpen) {
          setAchievementsOpen(false);
          return;
        }
        if (stickersOpen) {
          setStickersOpen(false);
          return;
        }
        if (shopOpen) {
          setShopOpen(false);
          return;
        }
        if (screen === 'playing' || screen === 'sandbox') setScreen('paused');
        else if (screen === 'paused') setScreen('playing');
        return;
      }

      if (
        screen === 'title' &&
        !shopOpen &&
        !stickersOpen &&
        !worldMapOpen &&
        !dailyOpen &&
        !speedrunSetupOpen
      ) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleStartGame();
        }
        return;
      }

      if (isTyping) return;

      const lower = e.key.toLowerCase();
      if (lower === 'p') {
        if (screen === 'playing' || screen === 'sandbox') setScreen('paused');
        else if (screen === 'paused') setScreen('playing');
      } else if (lower === 'm') {
        handleToggleMute();
      } else if (lower === 'b') {
        handleToggleMusic();
      } else if (lower === 'r' && (screen === 'playing' || screen === 'sandbox')) {
        handleRestartLevel();
      } else if (lower === 'h' && (screen === 'playing' || screen === 'sandbox')) {
        setDockCollapsed((c) => !c);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    dailyOpen,
    handleRestartLevel,
    handleStartGame,
    handleToggleMusic,
    handleToggleMute,
    screen,
    shopOpen,
    speedrunSetupOpen,
    stickersOpen,
    worldMapOpen,
  ]);

  return (
    <div className="relative w-full h-full overflow-hidden" dir="rtl">
      {/* Isolated WebGL 3D Viewport Container */}
      <div
        ref={canvasMountRef}
        data-testid="three-canvas-mount"
        className="fixed inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {webglError && (
        <div
          dir="rtl"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-[92vw] rounded-2xl bg-[#fef2f2] border-2 border-[#ef4444] shadow-[0_6px_0_rgba(185,28,28,0.25)] px-4 py-3 text-center"
        >
          <div className="font-display font-black text-sm text-[#991b1b]">
            לא ניתן להפעיל את גרפיקת התלת-ממד (WebGL) בדפדפן זה
          </div>
          <div className="text-xs font-medium text-[#7f1d1d] mt-1">
            הפעילו האצת חומרה בהגדרות הדפדפן או נסו דפדפן עדכני יותר ({webglError})
          </div>
        </div>
      )}

      {/* Title Screen Overlay */}
      {screen === 'title' && !shopOpen && (
        <TitleScreen
          ageMode={progress.ageMode}
          totalXp={progress.xp}
          stageStars={stageStars}
          maxStageStars={maxStageStars}
          spendableStars={spendableStars}
          unlockedStickersCount={progress.unlockedStickers.length}
          unlockedCardsCount={progress.unlockedCards.length}
          unlockedAchievementsCount={(progress.unlockedAchievements ?? []).length}
          dailyBadgeCount={dailyBadgeCount}
          musicEnabled={musicEnabled}
          onSelectMode={handleModeChange}
          onToggleMusic={handleToggleMusic}
          onStart={handleStartGame}
          onOpenWorldMap={() => {
            soundEngine.playClick(1.15);
            setWorldMapOpen(true);
          }}
          onOpenSpeedrun={() => {
            soundEngine.playClick(1.18);
            setSpeedrunSetupOpen(true);
          }}
          onOpenDaily={() => {
            soundEngine.playClick(1.15);
            setDailyOpen(true);
          }}
          onOpenSandbox={() => handleEnterSandbox(false)}
          onOpenShop={() => {
            soundEngine.playClick(1.15);
            setShopOpen(true);
          }}
          onOpenStickers={() => {
            soundEngine.playClick(1.15);
            setAlbumInitialTab('stickers');
            setStickersOpen(true);
          }}
          onOpenAchievements={() => {
            soundEngine.playClick(1.18);
            setAchievementsOpen(true);
          }}
          onOpenTutorial={() => {
            soundEngine.playClick(1.15);
            switchLevel(1);
            setFeedback(null);
            setTutorialStep(0);
            setTutorialOpen(true);
          }}
        />
      )}

      {/* Playing & Sandbox Top HUD Overlay */}
      {screen !== 'title' && !shopOpen && (
        <div className="fixed inset-0 z-10 pointer-events-none">
          <div
            data-testid="top-hud"
            className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-2 px-3 py-2"
          >
            {/* Right cluster (RTL start): Active World button + Current World's 12 Stages + Goal */}
            {screen === 'sandbox' ? (
              <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-2xl bg-white/95 border-2 border-[#10b981]/40 shadow-[0_4px_0_rgba(20,33,61,0.12)] px-3 py-1.5">
                <div className="inline-flex items-center gap-1.5 text-[#065f46]">
                  <Boxes className="w-5 h-5" />
                  <span className="font-display font-black text-sm md:text-base">
                    ארגז חול חופשי
                  </span>
                </div>
                <div className="hidden sm:block h-5 w-px bg-slate-200" aria-hidden="true" />
                <span className="hidden sm:inline text-xs font-bold text-slate-600">
                  16 חפצים × 11 חומרים × 15 תכונות — בנו כל המצאה!
                </span>
                <button
                  type="button"
                  data-testid="sandbox-patents-btn"
                  onClick={() => {
                    soundEngine.playClick(1.2);
                    setPatentPanelOpen((o) => !o);
                  }}
                  className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-display font-extrabold text-xs px-2.5 py-1.5 border border-[#4c1d95] cursor-pointer whitespace-nowrap tabular-nums"
                >
                  <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                  <span>אתגרי פטנט יומיים ({patentsCompletedToday}/3)</span>
                </button>
                <button
                  type="button"
                  data-testid="back-to-campaign-btn"
                  onClick={() => switchLevel(currentLevelId)}
                  className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-display font-extrabold text-xs px-2.5 py-1.5 border border-[#1e3a8a] cursor-pointer whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>חזרה לשלבים</span>
                </button>
              </div>
            ) : screen === 'speedrun' && activeSpeedrun ? (
              <div className="pointer-events-auto flex flex-wrap xl:flex-nowrap items-center gap-2 rounded-2xl bg-[#fff7ed] border-2 border-[#f97316] shadow-[0_4px_0_rgba(194,65,12,0.18)] px-3 py-1.5">
                <div className="inline-flex items-center gap-1.5 text-[#c2410c]">
                  <Timer className="w-4 h-4 shrink-0" />
                  <span className="font-display font-black text-xs md:text-sm whitespace-nowrap">
                    {activeSpeedrun.preset.title}
                  </span>
                </div>
                <span className="rounded-lg bg-[#f97316] text-white font-display font-black text-xs px-2 py-0.5 tabular-nums whitespace-nowrap">
                  שלב {activeSpeedrun.stepIndex + 1}/3
                </span>
                <span
                  data-testid="speedrun-timer"
                  className="rounded-xl bg-[#14213d] text-[#facc15] font-display font-black text-sm px-2.5 py-0.5 tabular-nums whitespace-nowrap"
                >
                  {formatSpeedrunTime(speedrunElapsedMs)}
                </span>
                <span className="hidden md:inline text-xs font-bold text-[#14213d] truncate max-w-[180px]">
                  {currentLevel.title}
                </span>
                <button
                  type="button"
                  data-testid="exit-speedrun-btn"
                  onClick={() => switchLevel(1)}
                  className="toy-btn rounded-xl bg-white hover:bg-slate-100 text-[#14213d] font-bold text-xs px-2.5 py-1 border border-slate-300 cursor-pointer whitespace-nowrap"
                >
                  יציאה
                </button>
              </div>
            ) : (
              <div className="pointer-events-auto flex flex-wrap xl:flex-nowrap items-center gap-1.5 rounded-2xl bg-white/95 border-2 border-[#14213d]/15 shadow-[0_4px_0_rgba(20,33,61,0.12)] px-2 py-1 max-w-full min-w-0">
                {/* Active World Map Button */}
                <button
                  type="button"
                  data-testid="hud-worldmap-btn"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    soundEngine.playClick(1.15);
                    setWorldMapOpen(true);
                  }}
                  aria-label="פתח מפת 8 העולמות"
                  className="toy-btn shrink-0 inline-flex items-center gap-1 rounded-xl bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1e40af] font-display font-extrabold text-xs px-2 py-1 border-2 border-[#93c5fd] cursor-pointer whitespace-nowrap"
                >
                  <Globe2 className="w-3.5 h-3.5 shrink-0" />
                  <span>עולם {currentWorld.id}: {currentWorld.title}</span>
                </button>

                {/* Current World's 12 Stages (1..12) */}
                <div
                  className="flex items-center gap-0.5 overflow-x-auto max-w-[78vw] sm:max-w-none shrink-0"
                  role="group"
                  aria-label="בחירת שלב בעולם הנוכחי"
                >
                  {currentWorldLevels.map((lvl) => {
                    const unlocked = isLevelUnlocked(progress, lvl.id);
                    const active = lvl.id === currentLevelId;
                    const earned = progress.starsByLevel[lvl.id] ?? 0;
                    const isCombo = lvl.steps.length > 1;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        disabled={!unlocked || isSimulating}
                        onClick={(e) => {
                          e.currentTarget.blur();
                          switchLevel(lvl.id);
                        }}
                        aria-label={`שלב ${lvl.stageInWorld}: ${lvl.title}`}
                        aria-current={active ? 'step' : undefined}
                        className={`toy-btn shrink-0 h-7 min-w-6 px-1 rounded-lg font-display font-extrabold text-[11px] tabular-nums border-2 cursor-pointer flex items-center justify-center gap-0.5 ${
                          active
                            ? 'bg-[#2563eb] text-white border-[#1d4ed8]'
                            : unlocked
                              ? isCombo
                                ? 'bg-[#f5f3ff] text-[#5b21b6] border-[#c4b5fd] hover:bg-[#ede9fe]'
                                : 'bg-[#f8fafc] text-[#14213d] border-slate-200 hover:bg-[#eff6ff]'
                              : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                        }`}
                      >
                        <span>{lvl.stageInWorld}</span>
                        {earned > 0 && <StarIcon filled size={9} />}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden xl:block h-5 w-px bg-slate-200 shrink-0" aria-hidden="true" />

                <div className="min-w-0 max-w-[165px] 2xl:max-w-[215px]">
                  <div className="flex items-center gap-1">
                    <span className="font-display font-extrabold text-xs text-[#14213d] leading-tight truncate">
                      {currentLevel.title}
                    </span>
                    {currentLevel.steps.length > 1 && (
                      <span className="shrink-0 rounded-md bg-[#ede9fe] text-[#5b21b6] border border-[#c4b5fd] px-1 py-0.5 text-[10px] font-black tabular-nums">
                        ×{currentLevel.steps.length}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] font-medium text-slate-600 leading-tight truncate">
                    {currentLevel.goalText}
                  </div>
                </div>
              </div>
            )}

            {/* Left cluster (RTL end): Mode Switcher + Daily/Wheel + Shop + Album + Sandbox + Utility Buttons */}
            <div className="pointer-events-auto flex flex-wrap xl:flex-nowrap items-center gap-1 shrink-0">
              <div
                className="flex items-center gap-0.5 rounded-2xl bg-white/95 p-0.5 border-2 border-[#14213d]/15 shadow-[0_4px_0_rgba(20,33,61,0.12)]"
                role="group"
                aria-label="החלפת מצב משחק"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleModeChange('young');
                  }}
                  aria-pressed={progress.ageMode === 'young'}
                  className={`toy-btn rounded-xl px-2 py-1 text-xs font-extrabold cursor-pointer whitespace-nowrap ${
                    progress.ageMode === 'young'
                      ? 'bg-[#2563eb] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  צעירים א׳–ג׳
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleModeChange('advanced');
                  }}
                  aria-pressed={progress.ageMode === 'advanced'}
                  className={`toy-btn rounded-xl px-2 py-1 text-xs font-extrabold cursor-pointer whitespace-nowrap ${
                    progress.ageMode === 'advanced'
                      ? 'bg-[#2563eb] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  מתקדמים ד׳–ו׳
                </button>
              </div>

              <button
                type="button"
                data-testid="hud-daily-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  soundEngine.playClick(1.15);
                  setDailyOpen(true);
                }}
                aria-label="משימות יומיות וגלגל המזל"
                title="משימות יומיות וגלגל המזל"
                className="toy-btn relative inline-flex items-center gap-1 rounded-xl bg-[#fef3c7] hover:bg-[#fde68a] text-[#92400e] px-2 py-1.5 border-2 border-[#f59e0b]/70 shadow-[0_3px_0_rgba(180,83,9,0.16)] cursor-pointer whitespace-nowrap tabular-nums"
              >
                <Gift className="w-4 h-4 shrink-0" />
                <span className="hidden 2xl:inline font-display font-extrabold text-xs">משימות</span>
                {dailyBadgeCount > 0 && (
                  <span
                    data-testid="hud-daily-badge"
                    className="rounded-md bg-[#ef4444] text-white font-display font-black text-[10px] px-1 py-0.5 leading-none"
                  >
                    {dailyBadgeCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                data-testid="hud-shop-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  soundEngine.playClick(1.15);
                  setShopOpen(true);
                }}
                aria-label="פתח חנות פרומפטי"
                className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#fffbeb] hover:bg-[#fef3c7] text-[#92400e] px-2 py-1.5 border-2 border-[#f59e0b]/60 shadow-[0_3px_0_rgba(180,83,9,0.16)] cursor-pointer whitespace-nowrap tabular-nums"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="hidden 2xl:inline font-display font-extrabold text-xs">חנות</span>
                <span
                  data-testid="stars-readout"
                  className="inline-flex items-center gap-0.5 font-display font-black text-xs text-[#14213d]"
                >
                  {spendableStars}
                  <StarIcon filled size={12} />
                </span>
              </button>

              <button
                type="button"
                data-testid="hud-stickers-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  soundEngine.playClick(1.15);
                  setAlbumInitialTab('stickers');
                  setStickersOpen(true);
                }}
                aria-label="פתח אלבום מדבקות וקלפים"
                title="אלבום מדבקות וקלפים"
                className="toy-btn inline-flex items-center gap-1 rounded-xl bg-white/95 hover:bg-[#eff6ff] text-[#14213d] px-2 py-1.5 border-2 border-[#14213d]/15 shadow-[0_3px_0_rgba(20,33,61,0.12)] cursor-pointer whitespace-nowrap tabular-nums"
              >
                <Award className="w-4 h-4 text-[#d97706] shrink-0" />
                <span className="font-display font-extrabold text-xs">
                  {progress.unlockedStickers.length + progress.unlockedCards.length}/
                  {STICKERS.length + SPECIAL_CARDS.length}
                </span>
              </button>

              <button
                type="button"
                data-testid="hud-achievements-btn"
                onClick={(e) => {
                  e.currentTarget.blur();
                  soundEngine.playClick(1.18);
                  setAchievementsOpen(true);
                }}
                aria-label="פתח הישגים גלובליים"
                title="הישגים גלובליים ותגי כבוד"
                className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#f3e8ff] hover:bg-[#e9d5ff] text-[#5b21b6] px-2 py-1.5 border-2 border-[#a855f7] shadow-[0_3px_0_rgba(107,33,168,0.16)] cursor-pointer whitespace-nowrap tabular-nums"
              >
                <Trophy className="w-4 h-4 shrink-0" />
                <span className="font-display font-extrabold text-xs">
                  {(progress.unlockedAchievements ?? []).length}/{GLOBAL_ACHIEVEMENTS.length}
                </span>
              </button>

              {screen !== 'speedrun' && (
                <button
                  type="button"
                  data-testid="hud-speedrun-btn"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    soundEngine.playClick(1.18);
                    setSpeedrunSetupOpen(true);
                  }}
                  aria-label="פתח אתגר מהירות"
                  title="אתגר מהירות (טיימר ומדליות)"
                  className="toy-btn w-8 h-8 rounded-xl bg-[#fff7ed] hover:bg-[#ffedd5] text-[#c2410c] border-2 border-[#fb923c] shadow-[0_3px_0_rgba(194,65,12,0.14)] flex items-center justify-center cursor-pointer"
                >
                  <Timer className="w-4 h-4" />
                </button>
              )}

              {screen !== 'sandbox' && (
                <button
                  type="button"
                  data-testid="hud-sandbox-btn"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleEnterSandbox();
                  }}
                  aria-label="עבור לארגז חול חופשי"
                  title="ארגז חול חופשי"
                  className="toy-btn w-8 h-8 rounded-xl bg-[#ecfdf5] hover:bg-[#d1fae5] text-[#065f46] border-2 border-[#10b981]/40 shadow-[0_3px_0_rgba(6,95,70,0.14)] flex items-center justify-center cursor-pointer"
                >
                  <Boxes className="w-4 h-4" />
                </button>
              )}

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  tabIndex={-1}
                  data-testid="music-toggle-btn"
                  aria-pressed={musicEnabled}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleToggleMusic();
                  }}
                  aria-label={musicEnabled ? 'השתק נעימת רקע' : 'הפעל נעימת רקע'}
                  title={musicEnabled ? 'השתק נעימת רקע [B]' : 'הפעל נעימת רקע [B]'}
                  className={`toy-btn relative w-8 h-8 rounded-xl border-2 shadow-[0_3px_0_rgba(20,33,61,0.12)] flex items-center justify-center cursor-pointer ${
                    musicEnabled
                      ? 'bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1d4ed8] border-[#60a5fa]'
                      : 'bg-white/95 hover:bg-white text-slate-400 border-[#14213d]/15'
                  }`}
                >
                  <Music className="w-4 h-4" />
                  {!musicEnabled && (
                    <span
                      className="pointer-events-none absolute w-5 h-0.5 bg-rose-500 rotate-45 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleToggleMute();
                  }}
                  aria-label={progress.muted ? 'הפעל צליל' : 'השתק צליל'}
                  title={progress.muted ? 'הפעל צליל [M]' : 'השתק צליל [M]'}
                  className="toy-btn w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-[#14213d] border-2 border-[#14213d]/15 shadow-[0_3px_0_rgba(20,33,61,0.12)] flex items-center justify-center cursor-pointer"
                >
                  {progress.muted ? (
                    <VolumeX className="w-4 h-4 text-rose-600" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleRestartLevel();
                  }}
                  aria-label="אפס שלב"
                  title="אפס שלב [R]"
                  className="toy-btn w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-[#14213d] border-2 border-[#14213d]/15 shadow-[0_3px_0_rgba(20,33,61,0.12)] flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    setScreen('paused');
                  }}
                  aria-label="השהה משחק"
                  title="השהה משחק [Esc]"
                  className="toy-btn w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-[#14213d] border-2 border-[#14213d]/15 shadow-[0_3px_0_rgba(20,33,61,0.12)] flex items-center justify-center cursor-pointer"
                >
                  <Pause className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Live Environmental Hazard Forecast Strip + Tutorial Button (natural flow below Top HUD, never overlaps!) */}
          {(screen === 'playing' || screen === 'speedrun') && (() => {
            const activeHazards = new Set(
              currentLevel.steps.flatMap((st) => st.dynamicHazards ?? []),
            );
            const showTutorialBtn =
              screen === 'playing' &&
              !(currentLevelId === 1 && tutorialOpen) &&
              !shopOpen &&
              !worldMapOpen &&
              !dailyOpen &&
              !stickersOpen &&
              !achievementsOpen &&
              !speedrunSetupOpen;
            if (activeHazards.size === 0 && !showTutorialBtn) return null;
            return (
              <div
                data-testid="hazard-forecast-bar"
                className="flex flex-wrap items-center gap-1.5 px-3 pt-0.5 pointer-events-none"
              >
                {showTutorialBtn && (
                  <button
                    type="button"
                    data-testid="hud-tutorial-btn"
                    onClick={(e) => {
                      e.currentTarget.blur();
                      soundEngine.playClick(1.12);
                      if (currentLevelId !== 1) {
                        switchLevel(1);
                      }
                      setFeedback(null);
                      setTutorialStep(0);
                      setTutorialOpen(true);
                    }}
                    className="pointer-events-auto toy-btn inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#eff6ff] border-2 border-[#2563eb] text-[#1d4ed8] px-3 py-1 text-xs font-black shadow-[0_3px_0_rgba(30,58,138,0.2)] cursor-pointer transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>הדרכה</span>
                  </button>
                )}
                {activeHazards.has('wind_gust') && (
                  <div className="inline-flex items-center gap-1 rounded-xl bg-sky-50/95 text-sky-900 border-2 border-sky-400 px-2.5 py-0.5 text-xs font-extrabold shadow-[0_2px_0_rgba(14,116,144,0.2)]">
                    <Wind className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>רוח חזקה</span>
                  </div>
                )}
                {activeHazards.has('lava_river') && (
                  <div className="inline-flex items-center gap-1 rounded-xl bg-orange-50/95 text-orange-900 border-2 border-orange-500 px-2.5 py-0.5 text-xs font-extrabold shadow-[0_2px_0_rgba(194,65,12,0.22)]">
                    <Flame className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>נהר לבה</span>
                  </div>
                )}
                {activeHazards.has('water_river') && (
                  <div className="inline-flex items-center gap-1 rounded-xl bg-cyan-50/95 text-cyan-900 border-2 border-cyan-500 px-2.5 py-0.5 text-xs font-extrabold shadow-[0_2px_0_rgba(8,145,178,0.22)]">
                    <Droplets className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                    <span>זרם מים</span>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* AI Hilarious Failure & Educational Tip Banner (with step-by-step breakdown on combos!) */}
      {(screen === 'playing' || screen === 'speedrun') &&
        !shopOpen &&
        !worldMapOpen &&
        !dailyOpen &&
        !speedrunSetupOpen &&
        feedback &&
        !feedback.passed && (
          <FeedbackBanner result={feedback} onDismiss={() => setFeedback(null)} />
        )}

      {/* Stage 1 Interactive Onboarding Tutorial */}
      {screen === 'playing' &&
        currentLevelId === 1 &&
        tutorialOpen &&
        !isSimulating &&
        !feedback &&
        !shopOpen &&
        !worldMapOpen &&
        !dailyOpen &&
        !stickersOpen &&
        !achievementsOpen &&
        !speedrunSetupOpen && (
          <StageOneTutorial
            step={tutorialStep}
            ageMode={progress.ageMode}
            slot={slots[0] ?? { object: null, material: null, trait: null }}
            freeText={freeText}
            onStepChange={(nextStep) => {
              soundEngine.playClick(1.1);
              setTutorialStep(nextStep);
            }}
            onFillSamplePrompt={(sample) => {
              soundEngine.playClick(1.2);
              setFreeText(sample);
            }}
            onFinish={() => {
              soundEngine.playClick(1.25);
              setTutorialOpen(false);
              setProgress((prev) => updateTutorialCompleted(prev, true));
            }}
            onSkip={() => {
              soundEngine.playClick(0.95);
              setTutorialOpen(false);
              setProgress((prev) => updateTutorialCompleted(prev, true));
            }}
          />
        )}

      {/* Daily Sandbox Patent Challenges Drawer & Active Challenge Card */}
      {screen === 'sandbox' &&
        !shopOpen &&
        !worldMapOpen &&
        !dailyOpen &&
        !stickersOpen &&
        !speedrunSetupOpen && (
          <SandboxPatentPanel
            dailyPatents={dailyPatents}
            completedIds={
              progress.daily.dateKey === todayKey ? progress.daily.dailyPatentsCompleted : []
            }
            panelOpen={patentPanelOpen}
            activePatent={activePatent}
            patentEval={patentEval}
            patentHintLevel={patentHintLevel}
            patentJustSolved={patentJustSolved}
            onClosePanel={() => setPatentPanelOpen(false)}
            onOpenPanel={() => setPatentPanelOpen(true)}
            onSelectPatent={handleSelectPatent}
            onClearActivePatent={() => {
              setActivePatentId(null);
              setPatentEval(null);
              setPatentJustSolved(false);
            }}
            onRevealHint={() => {
              soundEngine.playClick(1.25);
              setPatentHintLevel((n) => Math.min(2, n + 1));
            }}
            onNextPatent={handleNextPatent}
          />
        )}

      {/* Unified Collapsible Bottom Prompt Dock (Campaign Single/Combo, Speedrun & Sandbox) */}
      {(screen === 'playing' || screen === 'sandbox' || screen === 'speedrun') &&
        !shopOpen &&
        !worldMapOpen &&
        !dailyOpen &&
        !speedrunSetupOpen && (
        <PromptDock
          mode={screen === 'sandbox' ? 'sandbox' : 'campaign'}
          ageMode={progress.ageMode}
          level={currentLevel}
          collapsed={dockCollapsed}
          isSimulating={isSimulating}
          slots={slots}
          activeSlotIndex={activeSlotIndex}
          onChangeActiveSlot={(idx) => {
            soundEngine.playClick(1.12);
            setActiveSlotIndex(idx);
          }}
          onUpdateSlot={handleUpdateSlot}
          onClearAllSlots={handleClearAllSlots}
          freeText={freeText}
          onChangeFreeText={setFreeText}
          hintIndex={hintIndex}
          onRequestHint={() => {
            soundEngine.playClick(1.3);
            setHintIndex((i) => Math.min(3, i + 1));
          }}
          hasSandboxObject={hasSandboxObject}
          sandboxStatusText={sandboxStatusText}
          onSandboxAction={handleSandboxAction}
          onClearSandbox={handleClearSandbox}
          onRandomizeSandbox={handleRandomizeSandbox}
          onToggleCollapse={() => {
            soundEngine.playClick(0.9);
            setDockCollapsed((c) => !c);
          }}
          onSubmitPrompt={handleSubmitPrompt}
        />
      )}

      {/* 8-World / 96-Stage World Map Modal */}
      {worldMapOpen && (
        <WorldMapModal
          progress={progress}
          currentLevelId={currentLevelId}
          onSelectLevel={switchLevel}
          onSetTeacherUnlock={handleSetTeacherUnlock}
          onClose={() => {
            soundEngine.playClick(0.95);
            setWorldMapOpen(false);
          }}
        />
      )}

      {/* Daily Missions, Daily Achievements & Fortune Wheel Modal */}
      {dailyOpen && (
        <DailyQuestsModal
          progress={progress}
          patentsCompletedToday={patentsCompletedToday}
          onClaimMission={handleClaimDailyMission}
          onSpinWheel={handleSpinWheel}
          onOpenCardAlbum={() => {
            soundEngine.playClick(1.15);
            setDailyOpen(false);
            setAlbumInitialTab('cards');
            setStickersOpen(true);
          }}
          onOpenShop={() => {
            soundEngine.playClick(1.15);
            setDailyOpen(false);
            setShopOpen(true);
          }}
          onOpenSandboxPatents={() => {
            handleEnterSandbox(true);
          }}
          onClose={() => {
            soundEngine.playClick(0.95);
            setDailyOpen(false);
          }}
        />
      )}

      {/* 3D Live Prompty Customization Shop Drawer */}
      {shopOpen && (
        <ShopDrawer
          progress={progress}
          spendableStars={spendableStars}
          onSelectItem={handleSelectShopItem}
          onClose={() => {
            soundEngine.playClick(0.95);
            setShopOpen(false);
          }}
        />
      )}

      {/* Collectible Sticker & Special Cards Album Modal */}
      {stickersOpen && (
        <StickerAlbumModal
          unlockedIds={progress.unlockedStickers}
          unlockedCardIds={progress.unlockedCards}
          bonusStarsEarned={progress.bonusStarsEarned}
          initialTab={albumInitialTab}
          onClose={() => {
            soundEngine.playClick(0.95);
            setStickersOpen(false);
          }}
        />
      )}

      {/* Non-Blocking Sticker Unlock Celebration Toast */}
      {toastStickers.length > 0 && !stickersOpen && (
        <StickerUnlockToast
          stickers={toastStickers}
          onOpenAlbum={() => {
            soundEngine.playClick(1.1);
            setToastStickers([]);
            setAlbumInitialTab('stickers');
            setStickersOpen(true);
          }}
          onDismiss={() => setToastStickers([])}
        />
      )}

      {/* Global Achievements Modal */}
      {achievementsOpen && (
        <AchievementsModal
          progress={progress}
          onClose={() => {
            soundEngine.playClick(0.95);
            setAchievementsOpen(false);
          }}
        />
      )}

      {/* Non-Blocking Global Achievement Unlock Toast */}
      {toastAchievements.length > 0 && !achievementsOpen && (
        <AchievementUnlockToast
          achievements={toastAchievements}
          offsetBelowStickerToast={toastStickers.length > 0 && !stickersOpen}
          onOpenModal={() => {
            soundEngine.playClick(1.1);
            setToastAchievements([]);
            setAchievementsOpen(true);
          }}
          onDismiss={() => setToastAchievements([])}
        />
      )}

      {/* Pause Modal */}
      {screen === 'paused' && !shopOpen && !worldMapOpen && !dailyOpen && (
        <PauseModal
          onResume={() => {
            soundEngine.playClick(1.1);
            setScreen('playing');
          }}
          onOpenWorldMap={() => {
            soundEngine.playClick(1.15);
            setWorldMapOpen(true);
          }}
          onRestart={handleRestartLevel}
          onOpenSandbox={() => handleEnterSandbox(false)}
          onTitle={() => {
            soundEngine.playClick(0.9);
            setFeedback(null);
            setVictoryStats(null);
            setScreen('title');
          }}
        />
      )}

      {/* Speedrun Challenge Setup Modal */}
      {speedrunSetupOpen && (
        <SpeedrunSetupModal
          progress={progress}
          onStartPreset={handleStartSpeedrunPreset}
          onClose={() => {
            soundEngine.playClick(0.95);
            setSpeedrunSetupOpen(false);
          }}
        />
      )}

      {/* Speedrun Challenge Result Modal */}
      {screen === 'speedrun_result' && speedrunSummary && activeSpeedrun && (
        <SpeedrunResultModal
          summary={speedrunSummary}
          totalXp={progress.xp}
          onPlayAgain={() => handleStartSpeedrunPreset(activeSpeedrun.preset)}
          onChooseAnother={() => {
            setScreen('playing');
            setSpeedrunSetupOpen(true);
          }}
          onExit={() => switchLevel(currentLevelId)}
        />
      )}

      {/* Stage Clear / World Finale / Campaign Victory Modal */}
      {(screen === 'victory' || screen === 'campaign_complete') &&
        victoryStats &&
        !shopOpen &&
        !worldMapOpen &&
        !dailyOpen &&
        !speedrunSetupOpen && (
          <VictoryModal
            stats={victoryStats}
            totalXp={progress.xp}
            stageStars={stageStars}
            maxStageStars={maxStageStars}
            spendableStars={spendableStars}
            onNextLevel={() => switchLevel(Math.min(LEVELS.length, currentLevelId + 1))}
            onOpenWorldMap={() => {
              soundEngine.playClick(1.15);
              setWorldMapOpen(true);
            }}
            onOpenShop={() => {
              soundEngine.playClick(1.15);
              setShopOpen(true);
            }}
            onReplay={handleRestartLevel}
            onTitle={() => {
              soundEngine.playClick(0.95);
              setVictoryStats(null);
              setScreen('title');
            }}
          />
        )}
    </div>
  );
}
