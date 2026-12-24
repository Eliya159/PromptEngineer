import {
  Boxes,
  CheckCircle2,
  Flame,
  Globe2,
  Medal,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Timer,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { WORLDS } from '../game/levels';
import {
  formatSpeedrunTime,
  getRankInfo,
  SPEEDRUN_MEDAL_LABELS,
  SPEEDRUN_PRESETS,
  type SpeedrunPreset,
} from '../game/progressionSystem';
import type {
  EvaluationResult,
  RunStatsSnapshot,
  SaveProgress,
  SpeedrunSummary,
} from '../game/types';
import { StarIcon } from './GameIcons';

export function FeedbackBanner({
  result,
  onDismiss,
}: {
  result: EvaluationResult;
  onDismiss: () => void;
}) {
  const isCombo = result.stepResults.length > 1;

  return (
    <div
      data-testid="ai-feedback-banner"
      dir="rtl"
      className="fixed top-[112px] xl:top-[66px] left-1/2 -translate-x-1/2 z-20 w-[94vw] max-w-[700px] pointer-events-auto rounded-2xl bg-white border-2 border-[#f97316] shadow-[0_6px_0_rgba(234,88,12,0.22)] p-3.5 md:p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-extrabold text-[#c2410c]">
            מה ה-AI הבין: {result.aiUnderstoodTitle}
          </div>
          <div className="font-display font-extrabold text-base md:text-lg text-[#14213d] mt-0.5 leading-snug">
            {result.aiReaction}
          </div>
          <div className="text-sm font-medium text-slate-700 mt-1 leading-snug">
            {result.educationalTip}
          </div>

          {isCombo && (
            <div
              data-testid="step-results-checklist"
              className="mt-2.5 flex flex-wrap gap-1.5 pt-2 border-t border-orange-100"
            >
              {result.stepResults.map((sr) => (
                <div
                  key={sr.stepIndex}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-extrabold border ${
                    sr.passed
                      ? 'bg-[#ecfdf5] text-[#065f46] border-[#10b981]'
                      : 'bg-[#fff7ed] text-[#c2410c] border-[#fb923c]'
                  }`}
                >
                  {sr.passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-[#ea580c] shrink-0" />
                  )}
                  <span>
                    חלק {sr.stepIndex + 1} ({sr.stepLabel}):{' '}
                    {sr.passed ? 'עבר!' : sr.missing ? 'חסר בפרומפט' : 'נכשל'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="סגור הודעת משוב"
          className="toy-btn shrink-0 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function PauseModal({
  onResume,
  onRestart,
  onOpenWorldMap,
  onOpenSandbox,
  onTitle,
}: {
  onResume: () => void;
  onRestart: () => void;
  onOpenWorldMap: () => void;
  onOpenSandbox: () => void;
  onTitle: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#0f172a]/55 p-4"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
    >
      <div className="w-full max-w-[380px] rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_10px_0_#14213d] p-6 text-center">
        <h2 id="pause-title" className="font-display font-black text-2xl text-[#14213d]">
          המשחק מושהה
        </h2>
        <p className="text-sm font-medium text-slate-600 mt-1 mb-5">
          פרומפטי מחכה לכם באי!
        </p>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="toy-btn w-full rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-display font-extrabold text-lg py-3 border-2 border-[#1e3a8a] shadow-[0_4px_0_#1e3a8a] cursor-pointer"
          >
            המשך לשחק
          </button>
          <button
            type="button"
            onClick={onOpenWorldMap}
            className="toy-btn w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1d4ed8] font-bold text-base py-2.5 border-2 border-[#93c5fd] cursor-pointer"
          >
            <Globe2 className="w-4 h-4" />
            <span>מפת 8 העולמות</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="toy-btn w-full rounded-xl bg-[#f1f5f9] hover:bg-slate-200 text-[#14213d] font-bold text-base py-2.5 border-2 border-slate-300 cursor-pointer"
          >
            אפס שלב נוכחי
          </button>
          <button
            type="button"
            onClick={onOpenSandbox}
            className="toy-btn w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#ecfdf5] hover:bg-[#d1fae5] text-[#065f46] font-bold text-base py-2.5 border-2 border-[#10b981]/40 cursor-pointer"
          >
            <Boxes className="w-4 h-4" />
            <span>עבור לארגז חול חופשי</span>
          </button>
          <button
            type="button"
            onClick={onTitle}
            className="toy-btn w-full rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-base py-2.5 border-2 border-slate-200 cursor-pointer"
          >
            חזרה למסך הפתיחה
          </button>
        </div>
      </div>
    </div>
  );
}

export function VictoryModal({
  stats,
  totalXp,
  stageStars,
  maxStageStars,
  spendableStars,
  onNextLevel,
  onOpenWorldMap,
  onOpenShop,
  onReplay,
  onTitle,
}: {
  stats: RunStatsSnapshot;
  totalXp: number;
  stageStars: number;
  maxStageStars: number;
  spendableStars: number;
  onNextLevel: () => void;
  onOpenWorldMap: () => void;
  onOpenShop: () => void;
  onReplay: () => void;
  onTitle: () => void;
}) {
  const world = WORLDS.find((w) => w.id === stats.worldId) ?? WORLDS[0];
  const rankInfo = getRankInfo(totalXp);

  return (
    <div
      data-testid="victory-modal"
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#0f172a]/55 p-4"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div className="w-full max-w-[500px] rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_10px_0_#14213d] p-5 md:p-6 text-center">
        {/* 1 Golden Star + Precision & XP Rewards */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#fffbeb] border-2 border-[#f59e0b] px-3.5 py-1.5">
            <StarIcon filled size={30} />
            <span className="font-display font-black text-lg text-[#92400e]">
              +1 כוכב!
            </span>
          </div>

          {stats.isPerfectPrecision && (
            <span
              data-testid="victory-perfect-badge"
              className="inline-flex items-center gap-1 rounded-xl bg-[#ecfdf5] border-2 border-[#10b981] text-[#047857] font-display font-black text-xs px-2.5 py-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>דיוק 100%!</span>
            </span>
          )}

          <span
            data-testid="victory-xp-badge"
            className="inline-flex items-center gap-1 rounded-xl bg-[#f3e8ff] border-2 border-[#a855f7] text-[#6d28d9] font-display font-black text-xs px-2.5 py-1.5 tabular-nums"
          >
            <span>+{stats.xpEarned} XP</span>
          </span>
        </div>

        <h2 id="victory-title" className="font-display font-black text-2xl md:text-3xl text-[#14213d]">
          {stats.isFinalLevel
            ? 'אדריכלי על של כל 8 העולמות!'
            : stats.isWorldFinale
              ? `עולם ${stats.worldId} הושלם בניצחון!`
              : `כל הכבוד! שלב ${stats.stageInWorld}/12 הושלם`}
        </h2>
        <div className="text-sm font-bold text-[#2563eb] mt-1">
          {world.title} · {stats.levelTitle}
          {stats.stepCount > 1 ? ` (פרומפט משולב ×${stats.stepCount})` : ''}
        </div>

        {/* 3 Mastery Stat Tiles */}
        <div className="grid grid-cols-3 gap-2 my-3.5">
          <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-2">
            <div className="text-xs font-bold text-slate-500">ניסיונות</div>
            <div className="font-display font-black text-xl text-[#14213d] tabular-nums">
              {stats.attempts}
            </div>
          </div>
          <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-2">
            <div className="text-xs font-bold text-slate-500">דיוק פרומפט</div>
            <div className="font-display font-black text-xl text-[#059669] tabular-nums">
              {stats.specificityScore}/3
            </div>
          </div>
          <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-2">
            <div className="text-xs font-bold text-slate-500">כוכבי שלבים</div>
            <div className="font-display font-black text-xl text-[#d97706] tabular-nums">
              {stageStars}/{maxStageStars}
            </div>
          </div>
        </div>

        {/* Architect Rank & XP Bar */}
        <div
          data-testid="victory-rank-bar"
          className="rounded-2xl bg-[#f8fafc] border border-slate-200 px-3.5 py-2.5 mb-3.5 text-right"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#14213d]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2563eb]" />
              <span>
                דרגה {rankInfo.current.level}: {rankInfo.current.title}
              </span>
            </span>
            <span dir="ltr" className="text-slate-600 tabular-nums">
              {rankInfo.next ? `${rankInfo.xp} / ${rankInfo.next.minXp} XP` : `${rankInfo.xp} XP`}
            </span>
          </div>
          <div className="mt-1.5 h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${rankInfo.progressPct}%`,
                backgroundColor: rankInfo.current.accentHex,
              }}
            />
          </div>
        </div>

        {/* Educational Prompt Engineering Takeaway */}
        <div className="rounded-2xl bg-[#eff6ff] border border-[#bfdbfe] p-3 text-right mb-4">
          <div className="text-xs font-extrabold text-[#1d4ed8]">
            מה למדנו על הנדסת פרומפטים · {stats.lessonTitle}
          </div>
          <p className="text-sm font-medium text-[#1e293b] mt-1 leading-relaxed">
            {stats.lessonBody}
          </p>
          <div className="text-xs font-bold text-slate-600 mt-1.5 break-words">
            הפרומפט המנצח: <span className="text-[#14213d]">"{stats.promptUsed}"</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2">
          {!stats.isFinalLevel ? (
            <button
              type="button"
              data-start="true"
              onClick={onNextLevel}
              className="toy-btn w-full sm:flex-1 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white font-display font-black text-lg py-3 border-2 border-[#047857] shadow-[0_4px_0_#065f46] cursor-pointer"
            >
              {stats.isWorldFinale ? 'לעולם הבא!' : 'לשלב הבא!'}
            </button>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={onOpenWorldMap}
              className="toy-btn w-full sm:flex-1 rounded-xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14213d] font-display font-black text-lg py-3 border-2 border-[#14213d] shadow-[0_4px_0_#14213d] cursor-pointer"
            >
              מפת 8 העולמות
            </button>
          )}

          <button
            type="button"
            onClick={onOpenShop}
            className="toy-btn w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#fffbeb] hover:bg-[#fef3c7] text-[#92400e] font-display font-extrabold text-sm px-3.5 py-3 border-2 border-[#f59e0b] cursor-pointer whitespace-nowrap tabular-nums"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>חנות ({spendableStars}★)</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            aria-label="שחק שוב"
            className="toy-btn w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f1f5f9] hover:bg-slate-200 text-[#14213d] font-bold text-sm px-3.5 py-3 border-2 border-slate-300 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>שוב</span>
          </button>
        </div>

        {stats.isFinalLevel && (
          <button
            type="button"
            onClick={onTitle}
            className="mt-2.5 text-xs font-bold text-slate-500 hover:text-[#14213d] underline cursor-pointer"
          >
            חזרה למסך הפתיחה
          </button>
        )}
      </div>
    </div>
  );
}

export function SpeedrunSetupModal({
  progress,
  onStartPreset,
  onClose,
}: {
  progress: SaveProgress;
  onStartPreset: (preset: SpeedrunPreset) => void;
  onClose: () => void;
}) {
  return (
    <div
      data-testid="speedrun-setup-modal"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/58 p-3 md:p-5"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="speedrun-setup-title"
    >
      <div className="w-full max-w-[740px] max-h-[90vh] flex flex-col rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_12px_0_#14213d] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-[#fff7ed] border-b-2 border-[#fdba74]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#f97316] text-white border-2 border-[#14213d] flex items-center justify-center shrink-0">
              <Timer className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="speedrun-setup-title"
                className="font-display font-black text-xl md:text-2xl text-[#14213d] leading-tight"
              >
                אתגר מהירות! (3 שלבים ברצף)
              </h2>
              <p className="text-xs md:text-sm font-bold text-[#9a3412]">
                פתרו 3 שלבים רצופים נגד השעון וזכו במדליות, כוכבים ו-XP!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון אתגר מהירות"
            data-testid="close-speedrun-setup-btn"
            className="toy-btn w-10 h-10 rounded-xl bg-white hover:bg-slate-100 text-[#14213d] border-2 border-slate-300 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Personal Record & Medal Tally */}
        <div className="px-5 py-2.5 bg-[#f8fafc] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#14213d]">
          <div className="inline-flex items-center gap-3 tabular-nums">
            <span className="inline-flex items-center gap-1 text-[#b45309]">
              <Medal className="w-4 h-4 text-[#eab308]" />
              זהב: {progress.speedrunMedals.gold}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <Medal className="w-4 h-4 text-slate-400" />
              כסף: {progress.speedrunMedals.silver}
            </span>
            <span className="inline-flex items-center gap-1 text-[#9a3412]">
              <Medal className="w-4 h-4 text-[#ea580c]" />
              ארד: {progress.speedrunMedals.bronze}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[#1d4ed8] tabular-nums">
            <Trophy className="w-4 h-4" />
            <span>
              שיא אישי:{' '}
              {progress.speedrunBestMs !== null
                ? formatSpeedrunTime(progress.speedrunBestMs)
                : 'עדיין לא נקבע'}
            </span>
          </div>
        </div>

        {/* 5 Speedrun Presets */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white">
          {SPEEDRUN_PRESETS.map((preset) => (
            <div
              key={preset.id}
              data-testid={`speedrun-preset-${preset.id}`}
              className="rounded-2xl border-2 border-slate-200 hover:border-[#f97316] bg-[#f8fafc] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-black text-base text-[#14213d]">
                    {preset.title}
                  </h3>
                  <span className="rounded-lg bg-[#ffedd5] text-[#c2410c] font-black text-[11px] px-2 py-0.5 tabular-nums">
                    3 שלבים
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-600 mt-1">{preset.subtitle}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold tabular-nums">
                  <span className="rounded-md bg-[#fef9c3] text-[#854d0e] px-2 py-0.5">
                    זהב ≤ {Math.round(preset.goldMaxMs / 1000)} שנ׳ (+3★)
                  </span>
                  <span className="rounded-md bg-slate-200 text-slate-700 px-2 py-0.5">
                    כסף ≤ {Math.round(preset.silverMaxMs / 1000)} שנ׳ (+2★)
                  </span>
                </div>
              </div>

              <button
                type="button"
                data-testid={`start-speedrun-${preset.id}`}
                onClick={() => onStartPreset(preset)}
                className="toy-btn w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-display font-black text-sm py-2.5 border-2 border-[#14213d] shadow-[0_3px_0_#14213d] cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                <span>הזנק למרוץ!</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SpeedrunResultModal({
  summary,
  totalXp,
  onPlayAgain,
  onChooseAnother,
  onExit,
}: {
  summary: SpeedrunSummary;
  totalXp: number;
  onPlayAgain: () => void;
  onChooseAnother: () => void;
  onExit: () => void;
}) {
  const rankInfo = getRankInfo(totalXp);
  const medalBg =
    summary.medal === 'gold'
      ? 'bg-[#fef9c3] border-[#eab308] text-[#854d0e]'
      : summary.medal === 'silver'
        ? 'bg-slate-100 border-slate-400 text-slate-700'
        : 'bg-[#ffedd5] border-[#ea580c] text-[#9a3412]';

  return (
    <div
      data-testid="speedrun-result-modal"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/58 p-4"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="speedrun-result-title"
    >
      <div className="w-full max-w-[460px] rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_10px_0_#14213d] p-6 text-center">
        <div className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2 mb-3 ${medalBg}`}>
          <Medal className="w-6 h-6" />
          <span className="font-display font-black text-lg">
            {SPEEDRUN_MEDAL_LABELS[summary.medal].title}
          </span>
        </div>

        <h2
          id="speedrun-result-title"
          className="font-display font-black text-2xl md:text-3xl text-[#14213d]"
        >
          סיימתם את אתגר המהירות!
        </h2>
        <div className="text-sm font-bold text-slate-600 mt-0.5">{summary.presetTitle}</div>

        {summary.isNewBest && (
          <div className="mt-2 inline-flex items-center gap-1 rounded-xl bg-[#ecfdf5] border border-[#10b981] text-[#047857] text-xs font-black px-3 py-1">
            <Trophy className="w-3.5 h-3.5" />
            <span>שיא אישי חדש!</span>
          </div>
        )}

        <div className="grid grid-cols-3 gap-2 my-4">
          <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-2.5">
            <div className="text-xs font-bold text-slate-500">זמן סיום</div>
            <div className="font-display font-black text-xl text-[#14213d] tabular-nums">
              {formatSpeedrunTime(summary.totalMs)}
            </div>
          </div>
          <div className="rounded-xl bg-[#fffbeb] border border-[#fde68a] p-2.5">
            <div className="text-xs font-bold text-[#92400e]">בונוס חנות</div>
            <div className="font-display font-black text-xl text-[#d97706] tabular-nums">
              +{summary.coinsAwarded} ★
            </div>
          </div>
          <div className="rounded-xl bg-[#f3e8ff] border border-[#d8b4fe] p-2.5">
            <div className="text-xs font-bold text-[#6d28d9]">נקודות XP</div>
            <div className="font-display font-black text-xl text-[#7c3aed] tabular-nums">
              +{summary.xpAwarded}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 px-3.5 py-2 mb-4 text-right">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#14213d]">
            <span>
              דרגה {rankInfo.current.level}: {rankInfo.current.title}
            </span>
            <span dir="ltr" className="tabular-nums text-slate-600">
              {rankInfo.next ? `${rankInfo.xp} / ${rankInfo.next.minXp} XP` : `${rankInfo.xp} XP`}
            </span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${rankInfo.progressPct}%`,
                backgroundColor: rankInfo.current.accentHex,
              }}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="toy-btn flex-1 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-display font-black text-base py-2.5 border-2 border-[#14213d] shadow-[0_3px_0_#14213d] cursor-pointer"
          >
            רוץ שוב!
          </button>
          <button
            type="button"
            onClick={onChooseAnother}
            className="toy-btn rounded-xl bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1d4ed8] font-display font-extrabold text-sm px-3.5 py-2.5 border-2 border-[#93c5fd] cursor-pointer"
          >
            מסלול אחר
          </button>
          <button
            type="button"
            onClick={onExit}
            className="toy-btn rounded-xl bg-slate-100 hover:bg-slate-200 text-[#14213d] font-bold text-sm px-3.5 py-2.5 border-2 border-slate-300 cursor-pointer"
          >
            חזרה למשחק
          </button>
        </div>
      </div>
    </div>
  );
}
