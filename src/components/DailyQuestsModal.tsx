import { useEffect, useRef, useState } from 'react';
import { Check, Flame, FlaskConical, Gift, Sparkles, Trophy, X } from 'lucide-react';
import {
  DAILY_ACHIEVEMENTS,
  getDailyMissionsForDate,
  getTodayKey,
  WHEEL_SLICES,
  type WheelSpinOutcome,
} from '../game/dailySystem';
import { soundEngine } from '../game/soundEngine';
import type { SaveProgress } from '../game/types';
import { SpecialCardArt, StarIcon } from './GameIcons';

interface DailyQuestsModalProps {
  progress: SaveProgress;
  patentsCompletedToday?: number;
  onClaimMission: (missionId: string) => void;
  onSpinWheel: () => WheelSpinOutcome | null;
  onOpenCardAlbum: () => void;
  onOpenShop: () => void;
  onOpenSandboxPatents?: () => void;
  onClose: () => void;
}

const SLICE_COUNT = WHEEL_SLICES.length;
const SLICE_DEG = 360 / SLICE_COUNT;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function DailyQuestsModal({
  progress,
  patentsCompletedToday = 0,
  onClaimMission,
  onSpinWheel,
  onOpenCardAlbum,
  onOpenShop,
  onOpenSandboxPatents,
  onClose,
}: DailyQuestsModalProps) {
  const todayKey = getTodayKey();
  const missions = getDailyMissionsForDate(todayKey);
  const daily = progress.daily;

  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [lastOutcome, setLastOutcome] = useState<WheelSpinOutcome | null>(null);
  const spinTimeoutRef = useRef<number | null>(null);
  const tickIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) window.clearTimeout(spinTimeoutRef.current);
      if (tickIntervalRef.current) window.clearInterval(tickIntervalRef.current);
    };
  }, []);

  const handleSpinClick = () => {
    if (spinning || daily.spinsAvailable <= 0) return;
    const outcome = onSpinWheel();
    if (!outcome) return;

    setSpinning(true);
    setLastOutcome(null);

    // Align target slice center directly beneath the top (0 deg) pointer!
    const sliceCenterAngle = outcome.sliceIndex * SLICE_DEG + SLICE_DEG / 2;
    const desiredMod = (360 - sliceCenterAngle) % 360;
    const currentMod = ((wheelAngle % 360) + 360) % 360;
    let delta = desiredMod - currentMod;
    if (delta < 0) delta += 360;
    const nextAngle = wheelAngle + 360 * 5 + delta;
    setWheelAngle(nextAngle);

    // Play rhythmic wooden peg clicks while spinning
    let ticks = 0;
    tickIntervalRef.current = window.setInterval(() => {
      ticks += 1;
      soundEngine.playWheelTick();
      if (ticks >= 14 && tickIntervalRef.current) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
    }, 155);

    spinTimeoutRef.current = window.setTimeout(() => {
      if (tickIntervalRef.current) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
      setSpinning(false);
      setLastOutcome(outcome);
      soundEngine.playJackpot();
    }, 2400);
  };

  return (
    <div
      data-testid="daily-quests-modal"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/58 p-3 md:p-5"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-quests-title"
    >
      <div className="w-full max-w-[960px] max-h-[92vh] flex flex-col rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_12px_0_#14213d] overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#fef3c7] border-b-2 border-[#14213d]/15">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#f59e0b] text-[#14213d] border-2 border-[#14213d] flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="daily-quests-title"
                className="font-display font-black text-xl md:text-2xl text-[#14213d] leading-tight"
              >
                משימות יומיות וגלגל המזל!
              </h2>
              <div className="text-xs md:text-sm font-bold text-[#92400e] flex flex-wrap items-center gap-2 mt-0.5">
                <span className="inline-flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#ea580c]" />
                  <span>רצף יומי: {daily.streakDays} ימים</span>
                </span>
                <span>·</span>
                <span>השלימו משימות היום כדי לסובב את הגלגל ולזכות במטבעות ובקלפים מיוחדים!</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון משימות יומיות"
            data-testid="close-daily-btn"
            className="toy-btn w-10 h-10 rounded-xl bg-white hover:bg-slate-100 text-[#14213d] border-2 border-[#14213d]/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main 2-Column Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#f8fafc]">
          {/* Right Column (RTL Start): 3 Daily Missions + 4 Daily Achievements */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <section>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-black text-base text-[#14213d]">
                  משימות היום ({daily.claimedMissionIds.length}/3 הושלמו)
                </h3>
                <span className="text-xs font-extrabold text-[#7c3aed] bg-[#f3e8ff] border border-[#d8b4fe] rounded-lg px-2 py-0.5">
                  3/3 משימות = +1 סיבוב בונוס!
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {missions.map((m) => {
                  const val = Math.min(m.target, daily.counters[m.kind] ?? 0);
                  const pct = Math.round((val / m.target) * 100);
                  const completed = val >= m.target;
                  const claimed = daily.claimedMissionIds.includes(m.id);

                  return (
                    <div
                      key={m.id}
                      data-testid={`daily-mission-${m.id}`}
                      className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-3 ${
                        claimed
                          ? 'bg-[#ecfdf5] border-[#10b981]/50'
                          : completed
                            ? 'bg-[#fffbeb] border-[#f59e0b]'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-sm md:text-base text-[#14213d]">
                            {m.title}
                          </span>
                          <span className="text-[11px] font-extrabold text-[#b45309] bg-[#fef3c7] rounded-md px-1.5 py-0.5 tabular-nums whitespace-nowrap">
                            +{m.coinReward} מטבעות · +{m.spinReward} סיבוב
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-600 mt-0.5">{m.description}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                claimed || completed ? 'bg-[#10b981]' : 'bg-[#2563eb]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs font-black text-[#14213d] tabular-nums">
                            {val}/{m.target}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {claimed ? (
                          <span className="inline-flex items-center gap-1 rounded-xl bg-[#10b981] text-white font-display font-extrabold text-xs px-3 py-2">
                            <Check className="w-3.5 h-3.5" />
                            <span>נאסף</span>
                          </span>
                        ) : completed ? (
                          <button
                            type="button"
                            data-testid={`claim-mission-${m.id}`}
                            onClick={() => onClaimMission(m.id)}
                            className="toy-btn rounded-xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14213d] font-display font-black text-xs md:text-sm px-3.5 py-2 border-2 border-[#14213d] shadow-[0_3px_0_#14213d] cursor-pointer whitespace-nowrap"
                          >
                            אסוף פרס!
                          </button>
                        ) : (
                          <span className="inline-flex rounded-xl bg-slate-100 text-slate-500 font-bold text-xs px-3 py-2 border border-slate-200">
                            בתהליך
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Daily Achievements */}
            <section>
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-[#d97706]" />
                <h3 className="font-display font-black text-base text-[#14213d]">
                  הישגים יומיים ({daily.dailyAchievementsUnlocked.length}/{DAILY_ACHIEVEMENTS.length})
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DAILY_ACHIEVEMENTS.map((ach) => {
                  const unlocked = daily.dailyAchievementsUnlocked.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      data-testid={`daily-ach-${ach.id}`}
                      className={`rounded-xl border-2 p-2.5 flex items-center gap-2.5 ${
                        unlocked
                          ? 'bg-white border-[#f59e0b] shadow-[0_2px_0_rgba(245,158,11,0.25)]'
                          : 'bg-slate-100/80 border-slate-200 opacity-75'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          unlocked ? 'bg-[#fef3c7] text-[#d97706]' : 'bg-slate-200 text-slate-400'
                        }`}
                      >
                        {unlocked ? <Check className="w-4 h-4" /> : <Trophy className="w-4 h-4" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display font-extrabold text-xs text-[#14213d] truncate">
                            {ach.title}
                          </span>
                          <span className="text-[10px] font-black text-[#b45309] tabular-nums shrink-0">
                            +{ach.bonusCoins} ★
                          </span>
                        </div>
                        <p className="text-[11px] font-medium text-slate-600 leading-tight mt-0.5">
                          {ach.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Daily Sandbox Patent Bonus Shortcut */}
            {onOpenSandboxPatents && (
              <div className="rounded-2xl bg-[#f3e8ff] border-2 border-[#a855f7] p-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#7c3aed] text-white flex items-center justify-center shrink-0">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-black text-sm text-[#4c1d95]">
                      בונוס יומי: אתגרי פטנט בארגז החול ({patentsCompletedToday}/3)
                    </div>
                    <div className="text-[11px] font-bold text-[#6b21a8]">
                      פתרו 3 חידות הנדסה קשות וזכו בעד +12★ ו-4 מדבקות נדירות!
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  data-testid="daily-open-patents-btn"
                  onClick={onOpenSandboxPatents}
                  className="toy-btn shrink-0 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-display font-extrabold text-xs px-3 py-2 border-2 border-[#4c1d95] cursor-pointer whitespace-nowrap"
                >
                  לאתגרי הפטנט
                </button>
              </div>
            )}
          </div>

          {/* Left Column (RTL End): Interactive Fortune Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-between rounded-2xl bg-white border-2 border-[#14213d]/18 p-4 shadow-[0_4px_0_rgba(20,33,61,0.08)]">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#ede9fe] text-[#5b21b6] border border-[#c4b5fd] px-3 py-1 text-xs font-black tabular-nums">
                <Sparkles className="w-3.5 h-3.5" />
                <span data-testid="wheel-spins-count">
                  סיבובים זמינים: {daily.spinsAvailable}
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-[#14213d] mt-1.5">
                גלגל המזל של פרומפטי
              </h3>
              <p className="text-xs font-medium text-slate-600">
                הגרילו מטבעות לקניות בחנות או קלף מיוחד לאלבום!
              </p>
            </div>

            {/* Wheel SVG + Golden Top Pointer */}
            <div className="relative my-3 flex items-center justify-center">
              {/* Top Pointer Arrow */}
              <div
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 28 28">
                  <polygon
                    points="14,26 4,4 24,4"
                    fill="#facc15"
                    stroke="#14213d"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div
                className="w-[242px] h-[242px] rounded-full shadow-[0_6px_0_rgba(20,33,61,0.18)]"
                style={{
                  transform: `rotate(${wheelAngle}deg)`,
                  transition: spinning ? 'transform 2.35s cubic-bezier(0.14, 0.85, 0.18, 1)' : 'none',
                }}
              >
                <svg
                  viewBox="0 0 240 240"
                  className="w-full h-full"
                  style={{ direction: 'ltr' }}
                  role="img"
                  aria-label="גלגל המזל עם פרסי מטבעות וקלפים מיוחדים"
                >
                  <circle cx="120" cy="120" r="116" fill="#14213d" />
                  {WHEEL_SLICES.map((slice, idx) => {
                    const start = idx * SLICE_DEG;
                    const end = start + SLICE_DEG;
                    const mid = start + SLICE_DEG / 2;
                    const outerPt = polarToCartesian(120, 120, 82, mid);
                    const innerPt = polarToCartesian(120, 120, 64, mid);
                    const topLine =
                      slice.kind === 'card'
                        ? '★ קלף'
                        : slice.id === 'coins_5'
                          ? 'קופה!'
                          : `+${slice.amount}`;
                    const bottomLine =
                      slice.kind === 'card'
                        ? slice.id === 'card_2'
                          ? 'נדיר!'
                          : 'מיוחד!'
                        : slice.id === 'coins_5'
                          ? '+5'
                          : 'מטבעות';
                    return (
                      <g key={slice.id}>
                        <path
                          d={buildSlicePath(120, 120, 110, start, end)}
                          fill={slice.colorHex}
                          stroke="#ffffff"
                          strokeWidth="2.4"
                        />
                        <text
                          x={outerPt.x}
                          y={outerPt.y}
                          fill={slice.textColorHex}
                          fontSize={slice.kind === 'card' ? '11.5' : '13.5'}
                          fontWeight="900"
                          fontFamily="Rubik, Heebo, sans-serif"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          direction="rtl"
                          unicodeBidi="plaintext"
                          transform={`rotate(${mid}, ${outerPt.x}, ${outerPt.y})`}
                        >
                          {topLine}
                        </text>
                        <text
                          x={innerPt.x}
                          y={innerPt.y}
                          fill={slice.textColorHex}
                          fontSize="9.5"
                          fontWeight="800"
                          fontFamily="Rubik, Heebo, sans-serif"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          direction="rtl"
                          unicodeBidi="plaintext"
                          transform={`rotate(${mid}, ${innerPt.x}, ${innerPt.y})`}
                        >
                          {bottomLine}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="120" cy="120" r="22" fill="#ffffff" stroke="#14213d" strokeWidth="4" />
                  <circle cx="120" cy="120" r="9" fill="#f59e0b" />
                </svg>
              </div>
            </div>

            {/* Spin Button or Outcome Celebration */}
            {lastOutcome ? (
              <div
                data-testid="wheel-result-banner"
                className="w-full rounded-2xl bg-[#fffbeb] border-2 border-[#f59e0b] p-3 text-center"
              >
                {lastOutcome.cardWon ? (
                  <div className="flex flex-col items-center gap-1.5">
                    <SpecialCardArt cardId={lastOutcome.cardWon.id} unlocked size={58} />
                    <div className="font-display font-black text-sm text-[#7c3aed]">
                      זכיתם בקלף מיוחד: {lastOutcome.cardWon.title}!
                    </div>
                    <p className="text-[11px] font-medium text-slate-600">
                      {lastOutcome.cardWon.description}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        data-testid="wheel-open-cards-btn"
                        onClick={onOpenCardAlbum}
                        className="toy-btn rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-display font-extrabold text-xs px-3 py-1.5 cursor-pointer"
                      >
                        צפה באלבום הקלפים
                      </button>
                      {daily.spinsAvailable > 0 && (
                        <button
                          type="button"
                          onClick={handleSpinClick}
                          className="toy-btn rounded-xl bg-[#f59e0b] text-[#14213d] font-display font-black text-xs px-3 py-1.5 border border-[#14213d] cursor-pointer"
                        >
                          סובב שוב!
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5 font-display font-black text-base text-[#14213d] tabular-nums">
                      <StarIcon filled size={20} />
                      <span>זכיתם ב-+{lastOutcome.coinsWon} מטבעות לחנות!</span>
                    </div>
                    {lastOutcome.convertedDuplicateToCoins && (
                      <div className="text-[11px] font-bold text-[#7c3aed]">
                        כבר אספתם את כל הקלפים — הפרס הומר לבונוס מטבעות!
                      </div>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={onOpenShop}
                        className="toy-btn rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-display font-extrabold text-xs px-3 py-1.5 cursor-pointer"
                      >
                        לחנות פרומפטי
                      </button>
                      {daily.spinsAvailable > 0 && (
                        <button
                          type="button"
                          onClick={handleSpinClick}
                          className="toy-btn rounded-xl bg-[#f59e0b] text-[#14213d] font-display font-black text-xs px-3 py-1.5 border border-[#14213d] cursor-pointer"
                        >
                          סובב שוב!
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                data-testid="spin-wheel-btn"
                disabled={spinning || daily.spinsAvailable <= 0}
                onClick={handleSpinClick}
                className="toy-btn w-full rounded-2xl bg-[#f59e0b] hover:bg-[#fbbf24] disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-300 disabled:shadow-none text-[#14213d] font-display font-black text-base py-3 border-2 border-[#14213d] shadow-[0_4px_0_#14213d] cursor-pointer"
              >
                {spinning
                  ? 'מסובב את הגלגל...'
                  : daily.spinsAvailable > 0
                    ? `סובב את גלגל המזל! (${daily.spinsAvailable})`
                    : 'השלימו ואספו משימה יומית כדי לסובב!'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
