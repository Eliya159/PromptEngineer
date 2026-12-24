import {
  Check,
  ChevronRight,
  FlaskConical,
  Lightbulb,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  PATENT_DIFFICULTY_META,
  SANDBOX_ACTION_LABELS,
} from '../game/sandboxPatents';
import type {
  DailyPatentChallengeDef,
  PatentEvaluationResult,
} from '../game/types';

interface SandboxPatentPanelProps {
  dailyPatents: DailyPatentChallengeDef[];
  completedIds: string[];
  panelOpen: boolean;
  activePatent: DailyPatentChallengeDef | null;
  patentEval: PatentEvaluationResult | null;
  patentHintLevel: number;
  patentJustSolved: boolean;
  onClosePanel: () => void;
  onOpenPanel: () => void;
  onSelectPatent: (id: string) => void;
  onClearActivePatent: () => void;
  onRevealHint: () => void;
  onNextPatent: () => void;
}

export function SandboxPatentPanel({
  dailyPatents,
  completedIds,
  panelOpen,
  activePatent,
  patentEval,
  patentHintLevel,
  patentJustSolved,
  onClosePanel,
  onOpenPanel,
  onSelectPatent,
  onClearActivePatent,
  onRevealHint,
  onNextPatent,
}: SandboxPatentPanelProps) {
  const completedSet = new Set(completedIds);
  const completedCount = dailyPatents.filter((p) => completedSet.has(p.id)).length;

  // Selector Drawer listing today's 3 escalating patents
  if (panelOpen) {
    return (
      <div
        dir="rtl"
        data-testid="patent-selector-drawer"
        className="fixed top-[66px] right-3 z-20 w-[330px] max-w-[92vw] max-h-[calc(100vh-220px)] flex flex-col rounded-2xl bg-white border-2 border-[#7c3aed] shadow-[0_6px_0_rgba(91,33,182,0.22)] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#f3e8ff] border-b-2 border-[#d8b4fe]">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#7c3aed] text-white flex items-center justify-center shrink-0">
              <FlaskConical className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-black text-sm text-[#4c1d95] leading-tight truncate">
                אתגרי פטנט יומיים ({completedCount}/3)
              </div>
              <div className="text-[11px] font-bold text-[#6b21a8]">
                דיוק 3/3 = כוכבים ומדבקות נדירות!
              </div>
            </div>
          </div>

          <button
            type="button"
            data-testid="close-patent-drawer-btn"
            onClick={onClosePanel}
            aria-label="סגור רשימת אתגרי פטנט"
            className="toy-btn w-7 h-7 rounded-lg bg-white hover:bg-slate-100 text-[#4c1d95] border border-[#c4b5fd] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2.5 flex flex-col gap-2 overflow-y-auto bg-[#faf5ff]">
          {dailyPatents.map((pat) => {
            const meta = PATENT_DIFFICULTY_META[pat.difficulty];
            const isDone = completedSet.has(pat.id);
            const isSelected = activePatent?.id === pat.id;

            return (
              <div
                key={pat.id}
                data-testid={`patent-item-${pat.id}`}
                className={`rounded-xl border-2 p-2.5 flex flex-col gap-1.5 ${
                  isDone
                    ? 'bg-[#ecfdf5] border-[#10b981]/60'
                    : isSelected
                      ? 'bg-white border-[#7c3aed] shadow-[0_2px_0_rgba(124,58,237,0.2)]'
                      : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`rounded-md border px-1.5 py-0.5 text-[10px] font-black whitespace-nowrap ${meta.badgeCls}`}
                  >
                    {meta.label}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-black tabular-nums">
                    <span className="rounded-md bg-[#fef3c7] text-[#92400e] px-1.5 py-0.5">
                      +{pat.rewardStars} ★
                    </span>
                    <span className="rounded-md bg-[#ede9fe] text-[#5b21b6] px-1.5 py-0.5">
                      +{pat.rewardXp} XP
                    </span>
                  </div>
                </div>

                <div className="font-display font-extrabold text-sm text-[#14213d] flex items-center gap-1.5">
                  {isDone && <Check className="w-4 h-4 text-[#059669] shrink-0" />}
                  <span className="truncate">{pat.title}</span>
                </div>

                <p className="text-[11px] font-medium text-slate-600 leading-snug line-clamp-2">
                  {pat.riddle}
                </p>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[10px] font-bold text-slate-500">
                    {pat.requiredTest
                      ? `כולל בדיקה: ${SANDBOX_ACTION_LABELS[pat.requiredTest]}`
                      : 'בנייה מדויקת 3/3'}
                  </span>
                  <button
                    type="button"
                    data-testid={`select-patent-${pat.id}`}
                    onClick={() => onSelectPatent(pat.id)}
                    className={`toy-btn rounded-lg font-display font-extrabold text-xs px-2.5 py-1 border cursor-pointer whitespace-nowrap ${
                      isDone
                        ? 'bg-white text-[#065f46] border-[#10b981]'
                        : 'bg-[#7c3aed] hover:bg-[#6d28d9] text-white border-[#4c1d95]'
                    }`}
                  >
                    {isDone ? 'נסו שוב' : isSelected ? 'ממשיכים' : 'בחר אתגר'}
                  </button>
                </div>
              </div>
            );
          })}

          {completedCount === 3 && (
            <div className="rounded-xl bg-[#fffbeb] border-2 border-[#f59e0b] p-2.5 flex items-center gap-2 text-xs font-black text-[#92400e]">
              <Trophy className="w-5 h-5 text-[#d97706] shrink-0" />
              <span>אלופים! השלמתם את כל 3 הפטנטים היום וזכיתם במדבקת הגאון האגדי!</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!activePatent) return null;

  const meta = PATENT_DIFFICULTY_META[activePatent.difficulty];
  const isCompletedToday = completedSet.has(activePatent.id);
  const blueprintOk = Boolean(patentEval?.blueprintMatched);
  const testOk = isCompletedToday || patentJustSolved;
  const maxHints = activePatent.hints.length;
  const hasMorePatents = dailyPatents.some((p) => !completedSet.has(p.id) && p.id !== activePatent.id);

  return (
    <div
      dir="rtl"
      data-testid="active-patent-card"
      className={`fixed top-[66px] right-3 z-20 w-[308px] max-w-[92vw] rounded-2xl bg-white border-2 ${meta.borderCls} shadow-[0_6px_0_rgba(20,33,61,0.18)] overflow-hidden`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#faf5ff] border-b border-slate-200">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={onOpenPanel}
            aria-label="חזרה לרשימת הפטנטים"
            title="חזרה לרשימת הפטנטים"
            className="toy-btn w-6 h-6 rounded-md bg-white hover:bg-slate-100 text-[#4c1d95] border border-[#c4b5fd] flex items-center justify-center cursor-pointer shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <span
            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-black whitespace-nowrap shrink-0 ${meta.badgeCls}`}
          >
            {meta.label}
          </span>
          <span className="font-display font-black text-xs text-[#14213d] truncate">
            {activePatent.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onClearActivePatent}
          aria-label="סגור כרטיס אתגר"
          className="toy-btn w-6 h-6 rounded-md bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-[11px] font-black tabular-nums">
          <span className="inline-flex items-center gap-1 text-[#6b21a8]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>פרס פטנט יומי:</span>
          </span>
          <div className="flex items-center gap-1">
            <span className="rounded-md bg-[#fef3c7] text-[#92400e] px-1.5 py-0.5">
              +{activePatent.rewardStars} ★
            </span>
            <span className="rounded-md bg-[#ede9fe] text-[#5b21b6] px-1.5 py-0.5">
              +{activePatent.rewardXp} XP
            </span>
          </div>
        </div>

        <p className="text-xs font-medium text-slate-700 leading-relaxed">
          {activePatent.riddle}
        </p>

        {/* Live Checklist */}
        <div className="rounded-xl bg-[#f8fafc] border border-slate-200 p-2 flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <span
              className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                blueprintOk || isCompletedToday
                  ? 'bg-[#10b981] text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {blueprintOk || isCompletedToday ? <Check className="w-3 h-3" /> : '1'}
            </span>
            <span className={blueprintOk || isCompletedToday ? 'text-[#065f46]' : 'text-[#14213d]'}>
              בניית הפטנט: {isCompletedToday && !patentEval ? '3' : (patentEval?.matchedCount ?? 0)}/3 מדויקים
            </span>
          </div>

          {activePatent.requiredTest && (
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                  testOk
                    ? 'bg-[#10b981] text-white'
                    : blueprintOk
                      ? 'bg-[#f59e0b] text-[#14213d]'
                      : 'bg-slate-200 text-slate-600'
                }`}
              >
                {testOk ? <Check className="w-3 h-3" /> : '2'}
              </span>
              <span className={testOk ? 'text-[#065f46]' : 'text-[#14213d]'}>
                הריצו בדיקה: {SANDBOX_ACTION_LABELS[activePatent.requiredTest]}
              </span>
            </div>
          )}
        </div>

        {/* Dynamic Feedback */}
        {patentEval && !patentJustSolved && (
          <div
            data-testid="patent-feedback-text"
            className={`rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold border ${
              patentEval.blueprintMatched
                ? 'bg-[#fffbeb] text-[#92400e] border-[#f59e0b]'
                : 'bg-[#fef2f2] text-[#991b1b] border-[#fca5a5]'
            }`}
          >
            {patentEval.feedbackText}
          </div>
        )}

        {/* Progressive Hints */}
        {patentHintLevel > 0 && !patentJustSolved && (
          <div className="rounded-xl bg-[#fffbeb] border border-[#fcd34d] px-2.5 py-1.5 flex flex-col gap-1">
            {activePatent.hints.slice(0, patentHintLevel).map((h, idx) => (
              <div key={idx} className="text-[11px] font-bold text-[#78350f]">
                רמז {idx + 1}: {h}
              </div>
            ))}
          </div>
        )}

        {/* Celebratory Banner on Solve */}
        {patentJustSolved ? (
          <div
            data-testid="patent-solved-banner"
            className="rounded-xl bg-[#ecfdf5] border-2 border-[#10b981] p-2.5 flex flex-col gap-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5 font-display font-black text-xs text-[#065f46]">
              <span className="inline-flex items-center gap-1">
                <Trophy className="w-4 h-4 text-[#059669] shrink-0" />
                <span>פטנט אושר!</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] tabular-nums">
                <span className="rounded-md bg-[#fef3c7] text-[#92400e] px-1.5 py-0.5">
                  +{activePatent.rewardStars} ★
                </span>
                <span className="rounded-md bg-[#ede9fe] text-[#5b21b6] px-1.5 py-0.5">
                  +{activePatent.rewardXp} XP
                </span>
              </span>
            </div>
            <button
              type="button"
              data-testid="next-patent-btn"
              onClick={hasMorePatents ? onNextPatent : onOpenPanel}
              className="toy-btn w-full rounded-xl bg-[#10b981] hover:bg-[#059669] text-white font-display font-black text-xs py-1.5 cursor-pointer"
            >
              {hasMorePatents ? 'לפטנט הבא' : 'חזרה לרשימת הפטנטים'}
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <button
              type="button"
              data-testid="patent-hint-btn"
              disabled={patentHintLevel >= maxHints}
              onClick={onRevealHint}
              className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#fef3c7] hover:bg-[#fde68a] disabled:opacity-50 text-[#92400e] border border-[#f59e0b] font-display font-extrabold text-xs px-2.5 py-1 cursor-pointer tabular-nums"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>
                רמז ({patentHintLevel}/{maxHints})
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenPanel}
              className="text-[11px] font-bold text-[#6b21a8] hover:underline cursor-pointer"
            >
              החלף פטנט
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
