import { Award, Boxes, Gift, Globe2, HelpCircle, Music, ShieldCheck, ShoppingBag, Timer, Trophy } from 'lucide-react';
import { GLOBAL_ACHIEVEMENTS } from '../game/achievements';
import { SPECIAL_CARDS } from '../game/dailySystem';
import { LEVELS } from '../game/levels';
import { getRankInfo } from '../game/progressionSystem';
import { STICKERS } from '../game/shopAndStickers';
import type { AgeMode } from '../game/types';
import { StarIcon, TitleEmblemSvg } from './GameIcons';

interface TitleScreenProps {
  ageMode: AgeMode;
  totalXp: number;
  stageStars: number;
  maxStageStars: number;
  spendableStars: number;
  unlockedStickersCount: number;
  unlockedCardsCount: number;
  unlockedAchievementsCount: number;
  dailyBadgeCount: number;
  musicEnabled: boolean;
  onSelectMode: (mode: AgeMode) => void;
  onToggleMusic: () => void;
  onStart: () => void;
  onOpenWorldMap: () => void;
  onOpenSpeedrun: () => void;
  onOpenDaily: () => void;
  onOpenSandbox: () => void;
  onOpenShop: () => void;
  onOpenStickers: () => void;
  onOpenAchievements: () => void;
  onOpenTutorial: () => void;
}

export function TitleScreen({
  ageMode,
  totalXp,
  stageStars,
  maxStageStars,
  spendableStars,
  unlockedStickersCount,
  unlockedCardsCount,
  unlockedAchievementsCount,
  dailyBadgeCount,
  musicEnabled,
  onSelectMode,
  onToggleMusic,
  onStart,
  onOpenWorldMap,
  onOpenSpeedrun,
  onOpenDaily,
  onOpenSandbox,
  onOpenShop,
  onOpenStickers,
  onOpenAchievements,
  onOpenTutorial,
}: TitleScreenProps) {
  const rankInfo = getRankInfo(totalXp);

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col justify-between p-5 md:p-8 pointer-events-none"
      dir="rtl"
    >
      {/* Top quiet progress readout (Rank + Stars) + music toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div
            data-testid="title-rank-pill"
            className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-3 py-1.5 border-2 border-[#14213d]/15 shadow-[0_3px_0_rgba(20,33,61,0.14)]"
          >
            <span
              className="w-6 h-6 rounded-lg flex items-center justify-center text-white font-display font-black text-xs shrink-0"
              style={{ backgroundColor: rankInfo.current.accentHex }}
            >
              {rankInfo.current.level}
            </span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#2563eb] shrink-0" />
            <span className="font-display font-extrabold text-xs md:text-sm text-[#14213d]">
              {rankInfo.current.title}
            </span>
            <span dir="ltr" className="text-xs font-bold text-slate-500 tabular-nums">
              {rankInfo.xp} XP
            </span>
          </div>

          {stageStars > 0 && (
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 border-2 border-[#14213d]/15 shadow-[0_3px_0_rgba(20,33,61,0.14)]">
              <StarIcon filled size={16} />
              <span className="font-display font-bold text-xs md:text-sm text-[#14213d] tabular-nums">
                {stageStars} / {maxStageStars} כוכבים
              </span>
            </div>
          )}

          <button
            type="button"
            data-testid="title-achievements-btn"
            onClick={onOpenAchievements}
            className="toy-btn inline-flex items-center gap-1.5 rounded-xl bg-[#f3e8ff] hover:bg-[#e9d5ff] text-[#5b21b6] px-3 py-1.5 border-2 border-[#a855f7] shadow-[0_3px_0_rgba(107,33,168,0.18)] cursor-pointer whitespace-nowrap tabular-nums"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span className="font-display font-extrabold text-xs md:text-sm">
              הישגים ({unlockedAchievementsCount}/{GLOBAL_ACHIEVEMENTS.length})
            </span>
          </button>

          <button
            type="button"
            data-testid="title-tutorial-btn"
            onClick={onOpenTutorial}
            className="toy-btn inline-flex items-center gap-1.5 rounded-xl bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1d4ed8] px-3 py-1.5 border-2 border-[#2563eb] shadow-[0_3px_0_rgba(30,58,138,0.18)] cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span className="font-display font-extrabold text-xs md:text-sm">
              הדרכה
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={musicEnabled}
          aria-label={musicEnabled ? 'השתק נעימת רקע' : 'הפעל נעימת רקע'}
          className={`pointer-events-auto toy-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold border-2 shadow-[0_3px_0_rgba(20,33,61,0.14)] cursor-pointer ${
            musicEnabled
              ? 'bg-[#eff6ff] text-[#1d4ed8] border-[#93c5fd]'
              : 'bg-white/95 text-slate-500 border-slate-300'
          }`}
        >
          <Music className="w-4 h-4" />
          <span>{musicEnabled ? 'מוזיקה פעילה' : 'מוזיקה מושתקת'}</span>
        </button>
      </div>

      {/* Main Title Anchor positioned in the calm upper-center sky negative space above the 3D islands */}
      <div className="flex flex-col items-center self-center text-center max-w-[640px] w-full -mt-4 pointer-events-auto">
        <TitleEmblemSvg />

        <p className="mt-1 mb-3 text-sm md:text-base font-bold text-[#14213d] bg-white/95 rounded-2xl px-4 py-2 border-2 border-[#14213d]/15 shadow-[0_4px_0_rgba(20,33,61,0.12)] leading-snug">
          8 עולמות · {LEVELS.length} שלבים · סופות רוח, נהרות לבה, זרמי מים ואתגרי מהירות!
        </p>

        {/* Age Mode Selector */}
        <div
          className="w-full rounded-2xl bg-white/95 p-2 border-2 border-[#14213d]/15 shadow-[0_4px_0_rgba(20,33,61,0.12)] mb-3"
          role="group"
          aria-label="בחירת מצב גיל"
        >
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelectMode('young')}
              aria-pressed={ageMode === 'young'}
              className={`toy-btn rounded-xl px-3 py-2 text-right border-2 cursor-pointer ${
                ageMode === 'young'
                  ? 'bg-[#2563eb] text-white border-[#1d4ed8] shadow-[0_3px_0_#1e3a8a]'
                  : 'bg-[#f8fafc] text-[#14213d] border-transparent hover:bg-[#eff6ff]'
              }`}
            >
              <div className="font-display font-extrabold text-sm md:text-base whitespace-nowrap">
                צעירים (א׳–ג׳)
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  ageMode === 'young' ? 'text-blue-100' : 'text-slate-600'
                }`}
              >
                בנייה בבלוקים צבעוניים
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectMode('advanced')}
              aria-pressed={ageMode === 'advanced'}
              className={`toy-btn rounded-xl px-3 py-2 text-right border-2 cursor-pointer ${
                ageMode === 'advanced'
                  ? 'bg-[#2563eb] text-white border-[#1d4ed8] shadow-[0_3px_0_#1e3a8a]'
                  : 'bg-[#f8fafc] text-[#14213d] border-transparent hover:bg-[#eff6ff]'
              }`}
            >
              <div className="font-display font-extrabold text-sm md:text-base whitespace-nowrap">
                מתקדמים (ד׳–ו׳)
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  ageMode === 'advanced' ? 'text-blue-100' : 'text-slate-600'
                }`}
              >
                כתיבת פרומפט חופשי
              </div>
            </button>
          </div>
        </div>

        {/* Single Primary Start CTA */}
        <button
          type="button"
          data-start="true"
          onClick={onStart}
          className="toy-btn w-full rounded-2xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14213d] font-display font-black text-xl md:text-2xl py-3.5 px-8 border-2 border-[#14213d] shadow-[0_6px_0_#14213d] cursor-pointer focus-visible:outline-4 focus-visible:outline-[#2563eb]"
        >
          התחל לשחק!
        </button>

        {/* Secondary Quick-Access Bar (Clean 3x2 grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full mt-3">
          <button
            type="button"
            data-testid="title-worldmap-btn"
            onClick={onOpenWorldMap}
            className="toy-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/95 hover:bg-[#eff6ff] text-[#1e40af] font-display font-extrabold text-xs md:text-sm py-2.5 px-2.5 border-2 border-[#14213d]/18 shadow-[0_3px_0_rgba(20,33,61,0.14)] cursor-pointer whitespace-nowrap"
          >
            <Globe2 className="w-4 h-4 shrink-0" />
            <span>8 עולמות ({LEVELS.length})</span>
          </button>

          <button
            type="button"
            data-testid="title-speedrun-btn"
            onClick={onOpenSpeedrun}
            className="toy-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#fff7ed] hover:bg-[#ffedd5] text-[#c2410c] font-display font-extrabold text-xs md:text-sm py-2.5 px-2.5 border-2 border-[#fb923c] shadow-[0_3px_0_rgba(194,65,12,0.16)] cursor-pointer whitespace-nowrap"
          >
            <Timer className="w-4 h-4 shrink-0" />
            <span>אתגר מהירות</span>
          </button>

          <button
            type="button"
            data-testid="title-daily-btn"
            onClick={onOpenDaily}
            className="toy-btn relative inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#fffbeb] hover:bg-[#fef3c7] text-[#92400e] font-display font-extrabold text-xs md:text-sm py-2.5 px-2.5 border-2 border-[#f59e0b]/60 shadow-[0_3px_0_rgba(180,83,9,0.16)] cursor-pointer whitespace-nowrap"
          >
            <Gift className="w-4 h-4 shrink-0" />
            <span>משימות וגלגל</span>
            {dailyBadgeCount > 0 && (
              <span className="rounded-md bg-[#ef4444] text-white text-[10px] font-black px-1 tabular-nums">
                {dailyBadgeCount}
              </span>
            )}
          </button>

          <button
            type="button"
            data-testid="title-sandbox-btn"
            onClick={onOpenSandbox}
            className="toy-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/95 hover:bg-[#ecfdf5] text-[#065f46] font-display font-extrabold text-xs md:text-sm py-2.5 px-2.5 border-2 border-[#14213d]/18 shadow-[0_3px_0_rgba(20,33,61,0.14)] cursor-pointer whitespace-nowrap"
          >
            <Boxes className="w-4 h-4 shrink-0" />
            <span>ארגז חול</span>
          </button>

          <button
            type="button"
            data-testid="title-shop-btn"
            onClick={onOpenShop}
            className="toy-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/95 hover:bg-[#eff6ff] text-[#1d4ed8] font-display font-extrabold text-xs md:text-sm py-2.5 px-2.5 border-2 border-[#14213d]/18 shadow-[0_3px_0_rgba(20,33,61,0.14)] cursor-pointer whitespace-nowrap tabular-nums"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>חנות ({spendableStars}★)</span>
          </button>

          <button
            type="button"
            data-testid="title-stickers-btn"
            onClick={onOpenStickers}
            className="toy-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/95 hover:bg-[#f3e8ff] text-[#6d28d9] font-display font-extrabold text-xs md:text-sm py-2.5 px-2.5 border-2 border-[#14213d]/18 shadow-[0_3px_0_rgba(20,33,61,0.14)] cursor-pointer whitespace-nowrap tabular-nums"
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>
              אלבום ({unlockedStickersCount + unlockedCardsCount}/{STICKERS.length + SPECIAL_CARDS.length})
            </span>
          </button>
        </div>
      </div>

      {/* Flat, single-line borderless control hint in bottom safe margin */}
      <div className="text-center text-xs md:text-sm font-bold text-[#14213d] bg-white/85 self-center rounded-lg px-4 py-1.5">
        Enter להתחלה · גרירה לסיבוב מצלמה · B מוזיקה · M השתקה · Esc השהייה
      </div>
    </div>
  );
}
