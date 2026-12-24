import {
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  Flame,
  Lightbulb,
  RefreshCw,
  Shuffle,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import { countDetectedObjectsInPrompt } from '../game/hebrewParser';
import {
  assembleMultiBlockPrompt,
  MATERIAL_OPTIONS,
  OBJECT_OPTIONS,
  TRAIT_OPTIONS,
} from '../game/levels';
import type {
  AgeMode,
  BlockSlotSelection,
  LevelConfig,
  PromptMaterial,
  PromptObject,
  PromptTrait,
  SandboxAction,
} from '../game/types';
import { MaterialIcon, ObjectIcon, TraitIcon } from './GameIcons';

interface PromptDockProps {
  mode: 'campaign' | 'sandbox';
  ageMode: AgeMode;
  level: LevelConfig;
  collapsed: boolean;
  isSimulating: boolean;
  // Multi-slot block mode state (1 slot on single/sandbox, 2 or 3 slots on combo stages)
  slots: BlockSlotSelection[];
  activeSlotIndex: number;
  onChangeActiveSlot: (idx: number) => void;
  onUpdateSlot: (
    idx: number,
    patch: Partial<{
      object: PromptObject | null;
      material: PromptMaterial | null;
      trait: PromptTrait | null;
    }>,
  ) => void;
  onClearAllSlots: () => void;
  // Advanced mode state
  freeText: string;
  onChangeFreeText: (val: string) => void;
  hintIndex: number;
  onRequestHint: () => void;
  // Sandbox extras
  hasSandboxObject?: boolean;
  sandboxStatusText?: string | null;
  onSandboxAction?: (action: SandboxAction) => void;
  onClearSandbox?: () => void;
  onRandomizeSandbox?: () => void;
  // Actions
  onToggleCollapse: () => void;
  onSubmitPrompt: (promptText: string) => void;
}

export function PromptDock({
  mode,
  ageMode,
  level,
  collapsed,
  isSimulating,
  slots,
  activeSlotIndex,
  onChangeActiveSlot,
  onUpdateSlot,
  onClearAllSlots,
  freeText,
  onChangeFreeText,
  hintIndex,
  onRequestHint,
  hasSandboxObject = false,
  sandboxStatusText = null,
  onSandboxAction,
  onClearSandbox,
  onRandomizeSandbox,
  onToggleCollapse,
  onSubmitPrompt,
}: PromptDockProps) {
  const isSandbox = mode === 'sandbox';
  const stepCount = isSandbox ? 1 : level.steps.length;
  const safeSlotIdx = Math.min(activeSlotIndex, Math.max(0, slots.length - 1));
  const activeSlot: BlockSlotSelection = slots[safeSlotIdx] ?? {
    object: null,
    material: null,
    trait: null,
  };

  const assembled = assembleMultiBlockPrompt(slots.slice(0, stepCount));
  const currentPrompt = ageMode === 'young' ? assembled : freeText.trim();
  const activeHint =
    !isSandbox && hintIndex > 0
      ? level.hints[Math.min(hintIndex - 1, level.hints.length - 1)]
      : null;

  const detectedObjCount =
    ageMode === 'advanced' && !isSandbox && stepCount > 1
      ? countDetectedObjectsInPrompt(freeText).length
      : 0;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSimulating) return;
    if (!currentPrompt) return;
    onSubmitPrompt(currentPrompt);
  };

  return (
    <div
      className="fixed bottom-2 left-1/2 -translate-x-1/2 z-20 w-[98vw] max-w-[1220px] pointer-events-none flex flex-col items-center"
      dir="rtl"
    >
      {/* Interactive Toy Bar in Sandbox mode when an object is on the turntable */}
      {isSandbox && hasSandboxObject && !collapsed && onSandboxAction && (
        <div
          data-testid="sandbox-toy-bar"
          className="pointer-events-auto mb-1.5 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-white/96 border-2 border-[#14213d]/20 shadow-[0_5px_0_rgba(20,33,61,0.14)] px-3 py-1.5"
        >
          {sandboxStatusText && (
            <span className="text-xs font-extrabold text-[#14213d] ml-2">
              {sandboxStatusText}
            </span>
          )}
          <button
            type="button"
            data-testid="sandbox-action-bounce"
            onClick={() => onSandboxAction('bounce')}
            className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#fce7f3] hover:bg-[#fbcfe8] text-[#9d174d] font-bold text-xs px-2.5 py-1.5 border border-[#f472b6] cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>הקפץ</span>
          </button>
          <button
            type="button"
            data-testid="sandbox-action-spin"
            onClick={() => onSandboxAction('spin')}
            className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#fef3c7] hover:bg-[#fde68a] text-[#92400e] font-bold text-xs px-2.5 py-1.5 border border-[#f59e0b] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>סובב</span>
          </button>
          <button
            type="button"
            data-testid="sandbox-action-water"
            onClick={() => onSandboxAction('test_water')}
            className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#e0f2fe] hover:bg-[#bae6fd] text-[#0369a1] font-bold text-xs px-2.5 py-1.5 border border-[#38bdf8] cursor-pointer"
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>בדיקת מים</span>
          </button>
          <button
            type="button"
            data-testid="sandbox-action-fire"
            onClick={() => onSandboxAction('test_fire')}
            className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#ffedd5] hover:bg-[#fed7aa] text-[#9a3412] font-bold text-xs px-2.5 py-1.5 border border-[#fb923c] cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>בדיקת אש</span>
          </button>
          {onClearSandbox && (
            <button
              type="button"
              data-testid="sandbox-clear-btn"
              onClick={onClearSandbox}
              className="toy-btn inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-2.5 py-1.5 border border-slate-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>נקה במה</span>
            </button>
          )}
        </div>
      )}

      {/* Collapsible Dock Toggle Tab */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-expanded={!collapsed}
        aria-label={collapsed ? 'פתח לוח פרומפטים' : 'הסתר לוח פרומפטים'}
        className="pointer-events-auto toy-btn inline-flex items-center gap-1.5 rounded-t-xl bg-white/95 hover:bg-white text-[#14213d] text-xs font-bold px-3.5 py-1 border-2 border-b-0 border-[#14213d]/20 cursor-pointer"
      >
        {collapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        <span>{collapsed ? 'פתח לוח בניית פרומפט' : 'הסתר לוח [H]'}</span>
      </button>

      {/* Unified Bottom Control Surface (solid fill, no backdrop-filter over WebGL!) */}
      {!collapsed && (
        <div className="pointer-events-auto w-full rounded-2xl bg-white/96 border-2 border-[#14213d]/20 shadow-[0_8px_0_rgba(20,33,61,0.18)] p-2 md:p-2.5">
          {ageMode === 'young' ? (
            <div className="flex flex-col gap-1.5">
              {/* Multi-Step Compound Prompt Slot Tabs (on ×2 and ×3 Combo Stages!) */}
              {!isSandbox && stepCount > 1 && (
                <div
                  data-testid="combo-slot-tabs"
                  className="flex flex-wrap items-center gap-1.5 pb-1 border-b border-slate-200"
                  role="tablist"
                  aria-label="חלקי הפרומפט הארוך"
                >
                  <span className="text-xs font-extrabold text-[#5b21b6] ml-1 whitespace-nowrap">
                    פרומפט משולב ({stepCount} חלקים):
                  </span>
                  {level.steps.map((st, idx) => {
                    const isTabActive = idx === safeSlotIdx;
                    const slotData = slots[idx];
                    const hasObj = Boolean(slotData?.object);
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        data-testid={`slot-tab-${idx}`}
                        aria-selected={isTabActive}
                        disabled={isSimulating}
                        onClick={() => onChangeActiveSlot(idx)}
                        className={`toy-btn inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-extrabold border-2 cursor-pointer whitespace-nowrap ${
                          isTabActive
                            ? 'bg-[#6d28d9] text-white border-[#4c1d95] shadow-[0_2px_0_#4c1d95]'
                            : hasObj
                              ? 'bg-[#ecfdf5] text-[#065f46] border-[#10b981]'
                              : 'bg-[#f8fafc] text-[#14213d] border-slate-200 hover:border-[#6d28d9]/50'
                        }`}
                      >
                        {hasObj && <Check className="w-3.5 h-3.5 shrink-0" />}
                        <span>
                          חלק {idx + 1}: {st.label.replace(/^חלק\s*\d+:\s*/, '')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Three concise tactile block rows for the active slot */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
                {/* 1. What to create (16 objects) */}
                <div className="lg:col-span-5 rounded-xl bg-[#f8fafc] border border-slate-200 p-1">
                  <div className="text-[11px] font-extrabold text-[#1e3a8a] mb-0.5 px-1">
                    1. מה ליצור? {!isSandbox && stepCount > 1 ? `(חלק ${safeSlotIdx + 1})` : ''}
                  </div>
                  <div className="flex flex-nowrap lg:flex-wrap gap-1 overflow-x-auto pb-0.5 lg:pb-0">
                    {OBJECT_OPTIONS.map((opt) => {
                      const active = activeSlot.object === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={isSimulating}
                          aria-pressed={active}
                          onClick={() =>
                            onUpdateSlot(safeSlotIdx, { object: active ? null : opt.id })
                          }
                          className={`toy-btn shrink-0 inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-[11px] font-bold border-2 cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#2563eb] text-white border-[#1d4ed8] shadow-[0_2px_0_#1e3a8a]'
                              : 'bg-white text-[#14213d] border-slate-200 hover:border-[#2563eb]/50'
                          }`}
                        >
                          <ObjectIcon type={opt.id} size={14} />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Material (11 materials) */}
                <div className="lg:col-span-3 rounded-xl bg-[#f8fafc] border border-slate-200 p-1">
                  <div className="text-[11px] font-extrabold text-[#9a3412] mb-0.5 px-1">
                    2. מאיזה חומר?
                  </div>
                  <div className="flex flex-nowrap lg:flex-wrap gap-1 overflow-x-auto pb-0.5 lg:pb-0">
                    {MATERIAL_OPTIONS.map((opt) => {
                      const active = activeSlot.material === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={isSimulating}
                          aria-pressed={active}
                          onClick={() =>
                            onUpdateSlot(safeSlotIdx, { material: active ? null : opt.id })
                          }
                          className={`toy-btn shrink-0 inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-[11px] font-bold border-2 cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#ea580c] text-white border-[#c2410c] shadow-[0_2px_0_#9a3412]'
                              : 'bg-white text-[#14213d] border-slate-200 hover:border-[#ea580c]/50'
                          }`}
                        >
                          <MaterialIcon type={opt.id} size={14} />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Trait / Size (15 traits) */}
                <div className="lg:col-span-4 rounded-xl bg-[#f8fafc] border border-slate-200 p-1">
                  <div className="text-[11px] font-extrabold text-[#065f46] mb-0.5 px-1">
                    3. איזו תכונה / גודל?
                  </div>
                  <div className="flex flex-nowrap lg:flex-wrap gap-1 overflow-x-auto pb-0.5 lg:pb-0">
                    {TRAIT_OPTIONS.map((opt) => {
                      const active = activeSlot.trait === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={isSimulating}
                          aria-pressed={active}
                          onClick={() =>
                            onUpdateSlot(safeSlotIdx, { trait: active ? null : opt.id })
                          }
                          className={`toy-btn shrink-0 inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-[11px] font-bold border-2 cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#059669] text-white border-[#047857] shadow-[0_2px_0_#065f46]'
                              : 'bg-white text-[#14213d] border-slate-200 hover:border-[#059669]/50'
                          }`}
                        >
                          <TraitIcon type={opt.id} size={13} />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Assembled Prompt Preview Bar + Run CTA */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
                    הפרומפט שלך:
                  </span>
                  <div
                    data-testid="assembled-prompt"
                    className="font-display font-extrabold text-xs md:text-sm text-[#14213d] truncate"
                  >
                    {assembled ||
                      (stepCount > 1
                        ? `הרכיבו ${stepCount} חלקים בעזרת הלשוניות למעלה...`
                        : 'בחרו בלוקים למעלה כדי להרכיב הוראה...')}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!isSandbox ? (
                    <button
                      type="button"
                      onClick={onRequestHint}
                      disabled={isSimulating}
                      className="toy-btn inline-flex items-center gap-1.5 rounded-xl bg-[#fef3c7] hover:bg-[#fde68a] text-[#92400e] font-bold text-xs md:text-sm px-3 py-1.5 border-2 border-[#f59e0b]/40 cursor-pointer whitespace-nowrap"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>רמז</span>
                    </button>
                  ) : (
                    onRandomizeSandbox && (
                      <button
                        type="button"
                        data-testid="sandbox-random-btn"
                        onClick={onRandomizeSandbox}
                        className="toy-btn inline-flex items-center gap-1.5 rounded-xl bg-[#ede9fe] hover:bg-[#ddd6fe] text-[#5b21b6] font-bold text-xs md:text-sm px-3 py-1.5 border-2 border-[#a78bfa]/50 cursor-pointer whitespace-nowrap"
                      >
                        <Shuffle className="w-4 h-4" />
                        <span>שילוב אקראי!</span>
                      </button>
                    )
                  )}

                  {assembled && (
                    <button
                      type="button"
                      onClick={onClearAllSlots}
                      disabled={isSimulating}
                      aria-label="נקה בחירה"
                      className="toy-btn inline-flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 p-1.5 border-2 border-slate-200 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    data-testid="submit-prompt"
                    disabled={isSimulating || !currentPrompt}
                    onClick={() => handleSubmit()}
                    className="toy-btn inline-flex items-center gap-2 rounded-xl bg-[#10b981] hover:bg-[#059669] disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:border-slate-300 text-white font-display font-extrabold text-sm md:text-base px-4 md:px-5 py-1.5 border-2 border-[#047857] shadow-[0_3px_0_#065f46] cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isSimulating ? 'מדפיס ב-3D...' : 'צור עם AI!'}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Advanced Mode (Grades 4-6): Free Hebrew Prompt Text Input */
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <label htmlFor="free-prompt-input" className="sr-only">
                  כתבו פרומפט חופשי בעברית
                </label>
                <input
                  id="free-prompt-input"
                  data-testid="free-prompt-input"
                  type="text"
                  dir="rtl"
                  value={freeText}
                  disabled={isSimulating}
                  onChange={(e) => onChangeFreeText(e.target.value)}
                  placeholder={
                    isSandbox
                      ? 'כתבו כל המצאה מטורפת! למשל: "רקטה חזקה מברזל" או "מצנח רחב מבד"'
                      : stepCount > 1
                        ? `שלב משולב (${stepCount} מכשולים)! חברו הוראות עם "וגם", למשל: "צור גשר ארוך מברזל וגם סולם גבוה מעץ"`
                        : 'כתבו הוראה מדויקת בעברית, למשל: "צור מצנח רחב מבד" או "מגן אנרגיה זוהר מקריסטל"'
                  }
                  className="flex-1 rounded-xl bg-[#f8fafc] border-2 border-slate-300 focus:border-[#2563eb] focus:outline-none px-4 py-2.5 text-base font-bold text-[#14213d] placeholder:text-slate-400"
                />

                <div className="flex items-center gap-2 shrink-0">
                  {!isSandbox ? (
                    <button
                      type="button"
                      data-testid="hint-btn"
                      onClick={onRequestHint}
                      disabled={isSimulating}
                      className="toy-btn inline-flex items-center gap-1.5 rounded-xl bg-[#fef3c7] hover:bg-[#fde68a] text-[#92400e] font-bold text-sm px-3.5 py-2.5 border-2 border-[#f59e0b]/40 cursor-pointer whitespace-nowrap"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>
                        {hintIndex > 0 ? `עוד רמז (${Math.min(hintIndex, 3)}/3)` : 'רמז'}
                      </span>
                    </button>
                  ) : (
                    onRandomizeSandbox && (
                      <button
                        type="button"
                        data-testid="sandbox-random-btn"
                        onClick={onRandomizeSandbox}
                        className="toy-btn inline-flex items-center gap-1.5 rounded-xl bg-[#ede9fe] hover:bg-[#ddd6fe] text-[#5b21b6] font-bold text-sm px-3.5 py-2.5 border-2 border-[#a78bfa]/50 cursor-pointer whitespace-nowrap"
                      >
                        <Shuffle className="w-4 h-4" />
                        <span>שילוב אקראי!</span>
                      </button>
                    )
                  )}

                  <button
                    type="submit"
                    data-testid="submit-prompt"
                    disabled={isSimulating || !currentPrompt}
                    className="toy-btn inline-flex items-center gap-2 rounded-xl bg-[#10b981] hover:bg-[#059669] disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:border-slate-300 text-white font-display font-extrabold text-base px-5 py-2.5 border-2 border-[#047857] shadow-[0_3px_0_#065f46] cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isSimulating ? 'מדפיס ב-3D...' : 'צור עם AI!'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-medium px-1">
                <div>
                  טיפ: ציינו <strong className="text-[#14213d]">חפץ</strong> (גשר, סולם, משקולת, חומה, פנס, סירה, טרמפולינה, מטרייה, מצנח, מגנט, מגן אנרגיה, רקטה, עוגן, מפרש, אוהל, מעלית),{' '}
                  <strong className="text-[#14213d]">חומר</strong> (עץ, אבן, ברזל, קרח, בד, קריסטל, טיטניום, גומי, זכוכית מחוסמת) ו
                  <strong className="text-[#14213d]">תכונה</strong> (ארוך, גבוה, כבד, קל, רחב, חזק, מגנטי, זוהר, צף, קופצני, עמיד לאש, עמיד לרוח, מבודד, גמיש).
                </div>

                {!isSandbox && stepCount > 1 && (
                  <div
                    data-testid="detected-objects-counter"
                    className={`shrink-0 rounded-lg px-2.5 py-1 font-extrabold tabular-nums border ${
                      detectedObjCount >= stepCount
                        ? 'bg-[#ecfdf5] text-[#065f46] border-[#10b981]'
                        : 'bg-[#ede9fe] text-[#5b21b6] border-[#a78bfa]'
                    }`}
                  >
                    זוהו {Math.min(detectedObjCount, stepCount)} מתוך {stepCount} חפצים בפרומפט הארוך
                  </div>
                )}
              </div>
            </form>
          )}

          {/* Progressive Hint Strip (campaign only) */}
          {activeHint && (
            <div
              data-testid="hint-box"
              className="mt-2 rounded-xl bg-[#fffbeb] border border-[#fcd34d] px-3 py-1.5 text-sm font-bold text-[#92400e] flex items-center gap-2"
            >
              <Lightbulb className="w-4 h-4 shrink-0 text-[#d97706]" />
              <span>{activeHint}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
