import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Flag,
  Hammer,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { parseHebrewPrompt } from '../game/hebrewParser';
import type { AgeMode, BlockSlotSelection } from '../game/types';

export type TutorialStep = 0 | 1 | 2 | 3;

const VALID_STAGE1_MATERIALS = new Set(['wood', 'stone', 'iron', 'crystal', 'titanium']);
const VALID_STAGE1_TRAITS = new Set(['long', 'strong', 'wide', 'windproof']);

interface StageOneTutorialProps {
  step: TutorialStep;
  ageMode: AgeMode;
  slot: BlockSlotSelection;
  freeText: string;
  onStepChange: (step: TutorialStep) => void;
  onFillSamplePrompt: (text: string) => void;
  onFinish: () => void;
  onSkip: () => void;
}

export function StageOneTutorial({
  step,
  ageMode,
  slot,
  freeText,
  onStepChange,
  onFillSamplePrompt,
  onFinish,
  onSkip,
}: StageOneTutorialProps) {
  const parsed = ageMode === 'advanced' ? parseHebrewPrompt(freeText) : null;

  const objectOk =
    ageMode === 'young'
      ? slot.object === 'bridge'
      : Boolean(parsed && parsed.specifiedObject && parsed.object === 'bridge');

  const materialOk =
    ageMode === 'young'
      ? Boolean(slot.material && VALID_STAGE1_MATERIALS.has(slot.material))
      : Boolean(
          parsed && parsed.specifiedMaterial && VALID_STAGE1_MATERIALS.has(parsed.material),
        );

  const traitOk =
    ageMode === 'young'
      ? Boolean(slot.trait && VALID_STAGE1_TRAITS.has(slot.trait))
      : Boolean(
          parsed &&
            parsed.specifiedTrait &&
            (parsed.allTraits.some((t) => VALID_STAGE1_TRAITS.has(t)) ||
              VALID_STAGE1_TRAITS.has(parsed.trait)),
        );

  const allReady = objectOk && materialOk && traitOk;

  const stepMeta: Array<{ badge: string; title: string }> = [
    { badge: 'מטרת המשחק', title: 'ברוכים הבאים! איך עוזרים לפרומפטי?' },
    { badge: 'חלק 1 מתוך 3', title: 'מה בונים כדי לעבור מעל התהום?' },
    { badge: 'חלק 2 מתוך 3', title: 'הסוד לפרומפט מושלם: חומר ותכונה' },
    { badge: 'חלק 3 מתוך 3', title: 'שולחים ל-AI וצופים בקסם!' },
  ];

  const activeMeta = stepMeta[step];

  return (
    <div
      dir="rtl"
      data-testid="stage1-tutorial-card"
      role="region"
      aria-label="הדרכה לשלב הראשון"
      className="fixed top-[66px] left-1/2 -translate-x-1/2 z-30 w-[560px] max-w-[94vw] pointer-events-auto"
    >
      <div className="rounded-2xl bg-white border-[3px] border-[#2563eb] shadow-[0_7px_0_rgba(30,58,138,0.24)] px-4 py-3 text-slate-800">
        {/* Top bar: step indicator + progress dots + skip/close */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#eff6ff] border border-[#93c5fd] text-[#1d4ed8] px-2 py-0.5 text-[11px] font-black shrink-0">
              {step === 0 && <Compass className="w-3.5 h-3.5" />}
              {step === 1 && <Hammer className="w-3.5 h-3.5" />}
              {step === 2 && <Sparkles className="w-3.5 h-3.5" />}
              {step === 3 && <Flag className="w-3.5 h-3.5" />}
              <span>{activeMeta.badge}</span>
            </span>
            <h2 className="text-sm sm:text-[15px] font-black text-slate-900 truncate">
              {activeMeta.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              data-testid="stage1-tutorial-step-counter"
              className="text-[11px] font-extrabold text-slate-500 tabular-nums"
            >
              {step + 1}/4
            </span>
            <button
              type="button"
              data-testid="stage1-tutorial-close-btn"
              onClick={onSkip}
              aria-label="סגור הדרכה"
              className="w-6 h-6 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-700 inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step progress bar */}
        <div className="grid grid-cols-4 gap-1.5 mb-2">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onStepChange(idx as TutorialStep)}
              aria-label={`עבור לשלב הדרכה ${idx + 1}`}
              className={`h-1.5 rounded-full cursor-pointer transition-colors ${
                idx < step
                  ? 'bg-emerald-500'
                  : idx === step
                    ? 'bg-[#2563eb]'
                    : 'bg-slate-200 hover:bg-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Step Body */}
        {step === 0 && (
          <div className="space-y-2">
            <p className="text-xs sm:text-[13px] font-bold text-slate-700 leading-relaxed">
              פרומפטי הרובוט רוצה להגיע אל <strong className="text-amber-600">הכוכב הזהוב עם הדגל</strong> באי שממול.
              אתם נותנים לו הוראות (פרומפטים) למטה, וה-AI מדפיס עבורו פתרון תלת-ממדי!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-[#f8fafc] border border-slate-200 px-3 py-1.5 text-[11px] font-black text-slate-700">
              <span className="rounded-lg bg-sky-100 text-sky-900 px-2 py-0.5 border border-sky-300">
                1. מבינים את המכשול
              </span>
              <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
              <span className="rounded-lg bg-indigo-100 text-indigo-900 px-2 py-0.5 border border-indigo-300">
                2. בונים הוראה מדויקת
              </span>
              <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
              <span className="rounded-lg bg-amber-100 text-amber-900 px-2 py-0.5 border border-amber-300">
                3. הרובוט מגיע לכוכב!
              </span>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-2">
            <p className="text-xs sm:text-[13px] font-bold text-slate-700 leading-relaxed">
              {ageMode === 'young' ? (
                <>
                  בין שני האיים יש תהום רחבה! בסרגל למטה, בחרו בשורה{' '}
                  <strong className="text-[#1d4ed8]">1. מה ליצור?</strong> את הכפתור{' '}
                  <strong className="text-[#1d4ed8]">״גשר״</strong>.
                </>
              ) : (
                <>
                  בין שני האיים יש תהום רחבה! כתבו בתיבה למטה איזה חפץ יעזור לפרומפטי לעבור —
                  למשל <strong className="text-[#1d4ed8]">״גשר״</strong>.
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ChecklistPill
                label="חפץ: גשר"
                done={objectOk}
                testId="tutorial-check-object"
              />
              <span className="text-[11px] font-bold text-slate-500">
                בלי חפץ מתאים ה-AI עלול לנחש משהו מצחיק!
              </span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2">
            <p className="text-xs sm:text-[13px] font-bold text-slate-700 leading-relaxed">
              {ageMode === 'young' ? (
                <>
                  רק ״גשר״ זה לא מספיק — הוא עלול להיות מנייר או קצר מדי! הוסיפו{' '}
                  <strong className="text-emerald-700">חומר חזק</strong> (עץ, אבן, ברזל או טיטניום) ו
                  <strong className="text-emerald-700">תכונה</strong> (ארוך, חזק או רחב).
                </>
              ) : (
                <>
                  כדי ש-AI לא יבנה גשר מנייר או מג׳לי, הוסיפו גם{' '}
                  <strong className="text-emerald-700">חומר חזק</strong> וגם{' '}
                  <strong className="text-emerald-700">תכונה</strong> — למשל:{' '}
                  <strong className="text-[#1d4ed8]">״בנה גשר ארוך מעץ״</strong>.
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <ChecklistPill label="1. חפץ (גשר)" done={objectOk} testId="tutorial-check-object" />
              <ChecklistPill
                label="2. חומר חזק"
                done={materialOk}
                testId="tutorial-check-material"
              />
              <ChecklistPill
                label="3. תכונה (ארוך/חזק)"
                done={traitOk}
                testId="tutorial-check-trait"
              />
              {ageMode === 'advanced' && (
                <button
                  type="button"
                  data-testid="stage1-tutorial-fill-btn"
                  onClick={() => onFillSamplePrompt('בנה גשר ארוך מעץ')}
                  className="ms-auto rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-900 px-2.5 py-0.5 text-[11px] font-black cursor-pointer transition-colors"
                >
                  מלא דוגמה
                </button>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-2">
            <p className="text-xs sm:text-[13px] font-bold text-slate-700 leading-relaxed">
              {allReady ? (
                <>
                  מעולה! ההוראה שלכם מוכנה ומדויקת! לחצו עכשיו למטה על הכפתור הירוק{' '}
                  <strong className="text-emerald-700">״צור עם AI!״</strong> וצפו בפרומפטי חוצה אל הכוכב!
                </>
              ) : (
                <>
                  עכשיו לחצו למטה על הכפתור הירוק{' '}
                  <strong className="text-emerald-700">״צור עם AI!״</strong> כדי לראות מה ה-AI בונה.
                  טיפ: כדאי למלא את כל 3 החלקים כדי שהגשר יהיה יציב!
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <ChecklistPill label="חפץ" done={objectOk} testId="tutorial-check-object" />
              <ChecklistPill label="חומר" done={materialOk} testId="tutorial-check-material" />
              <ChecklistPill label="תכונה" done={traitOk} testId="tutorial-check-trait" />
              <span className="ms-auto inline-flex items-center gap-1 text-[11px] font-black text-emerald-700">
                <Play className="w-3.5 h-3.5 fill-emerald-600" />
                <span>לחצו ״צור עם AI!״ למטה</span>
              </span>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {step > 0 && (
              <button
                type="button"
                data-testid="stage1-tutorial-prev-btn"
                onClick={() => onStepChange((step - 1) as TutorialStep)}
                className="inline-flex items-center gap-1 rounded-xl border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 px-2.5 py-1 text-xs font-black cursor-pointer transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>הקודם</span>
              </button>
            )}
            <button
              type="button"
              data-testid="stage1-tutorial-skip-btn"
              onClick={onSkip}
              className="text-[11px] font-extrabold text-slate-500 hover:text-slate-800 px-1.5 py-1 cursor-pointer transition-colors"
            >
              דלג על ההדרכה
            </button>
          </div>

          {step < 3 ? (
            <button
              type="button"
              data-testid="stage1-tutorial-next-btn"
              onClick={() => onStepChange((step + 1) as TutorialStep)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] border-b-[3px] border-[#1e3a8a] active:border-b-0 active:translate-y-[2px] text-white px-3.5 py-1 text-xs font-black cursor-pointer transition-all"
            >
              <span>{step === 0 ? 'בואו נתחיל!' : 'הבא'}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              data-testid="stage1-tutorial-done-btn"
              onClick={onFinish}
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 hover:bg-emerald-600 border-b-[3px] border-emerald-700 active:border-b-0 active:translate-y-[2px] text-white px-3.5 py-1 text-xs font-black cursor-pointer transition-all"
            >
              <Check className="w-3.5 h-3.5" />
              <span>הבנתי!</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ChecklistPill({
  label,
  done,
  testId,
}: {
  label: string;
  done: boolean;
  testId?: string;
}) {
  return (
    <span
      data-testid={testId}
      data-done={done ? 'true' : 'false'}
      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-black transition-colors ${
        done
          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
          : 'bg-slate-50 border-slate-300 text-slate-600'
      }`}
    >
      {done ? (
        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
      ) : (
        <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-400 shrink-0" />
      )}
      <span>{label}</span>
    </span>
  );
}
