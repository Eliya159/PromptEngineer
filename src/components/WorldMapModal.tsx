import { useState } from 'react';
import { Globe2, KeyRound, Lock, ShieldCheck, Unlock, X } from 'lucide-react';
import { TEACHER_PIN } from '../game/dailySystem';
import { getLevelsByWorld, getWorldForLevel, LEVELS, WORLDS } from '../game/levels';
import { getRankInfo } from '../game/progressionSystem';
import { getStageStars, getWorldStars, isLevelUnlocked } from '../game/storage';
import type { SaveProgress, WorldId } from '../game/types';
import { StarIcon, WorldEmblemIcon } from './GameIcons';

interface WorldMapModalProps {
  progress: SaveProgress;
  currentLevelId: number;
  onSelectLevel: (levelId: number) => void;
  onSetTeacherUnlock: (enabled: boolean) => void;
  onClose: () => void;
}

export function WorldMapModal({
  progress,
  currentLevelId,
  onSelectLevel,
  onSetTeacherUnlock,
  onClose,
}: WorldMapModalProps) {
  const initialWorld = getWorldForLevel(currentLevelId).id;
  const [selectedWorldId, setSelectedWorldId] = useState<WorldId>(initialWorld);
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  const selectedWorld = WORLDS.find((w) => w.id === selectedWorldId) ?? WORLDS[0];
  const worldLevels = getLevelsByWorld(selectedWorldId);
  const totalStageStars = getStageStars(progress);
  const maxStageStars = LEVELS.length;
  const rankInfo = getRankInfo(progress.xp);

  const handleTeacherButtonClick = () => {
    if (progress.teacherUnlockAll) {
      onSetTeacherUnlock(false);
      setShowPinPrompt(false);
      setPinInput('');
      setPinError(null);
    } else {
      setShowPinPrompt((v) => !v);
      setPinInput('');
      setPinError(null);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === TEACHER_PIN) {
      onSetTeacherUnlock(true);
      setShowPinPrompt(false);
      setPinInput('');
      setPinError(null);
    } else {
      setPinError('קוד שגוי — כניסה למורים ומבוגרים בלבד');
    }
  };

  return (
    <div
      data-testid="world-map-modal"
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#0f172a]/58 p-3 md:p-5"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-map-title"
    >
      <div className="w-full max-w-[960px] max-h-[92vh] flex flex-col rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_12px_0_#14213d] overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#eff6ff] border-b-2 border-slate-200">
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-6 h-6 text-[#2563eb]" />
            <div>
              <h2
                id="world-map-title"
                className="font-display font-black text-xl md:text-2xl text-[#14213d] leading-tight"
              >
                מפת 8 העולמות ({LEVELS.length} שלבים)
              </h2>
              <div className="text-xs md:text-sm font-bold text-slate-600 tabular-nums">
                הושגו {totalStageStars} מתוך {maxStageStars} כוכבי שלבים (כוכב אחד לכל שלב)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* PIN-Protected Teacher Unlock Toggle */}
            <button
              type="button"
              data-testid="teacher-unlock-toggle"
              aria-pressed={progress.teacherUnlockAll}
              onClick={handleTeacherButtonClick}
              className={`toy-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs md:text-sm font-extrabold border-2 cursor-pointer whitespace-nowrap ${
                progress.teacherUnlockAll
                  ? 'bg-[#10b981] text-white border-[#047857] shadow-[0_2px_0_#065f46]'
                  : 'bg-white text-[#14213d] border-slate-300 hover:bg-slate-50'
              }`}
            >
              {progress.teacherUnlockAll ? (
                <Unlock className="w-4 h-4" />
              ) : (
                <KeyRound className="w-4 h-4 text-[#2563eb]" />
              )}
              <span>
                {progress.teacherUnlockAll ? 'מצב מורה פעיל (נעל חזרה)' : 'מצב מורה (עם קוד)'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="סגור מפת עולמות"
              className="toy-btn rounded-xl bg-white hover:bg-slate-100 text-[#14213d] p-2 border-2 border-slate-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Architect Rank & XP Progress Bar */}
        <div
          data-testid="worldmap-rank-bar"
          className="px-5 py-2 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-display font-black text-xs shrink-0"
              style={{ backgroundColor: rankInfo.current.accentHex }}
            >
              {rankInfo.current.level}
            </span>
            <div className="flex items-center gap-1.5 text-xs md:text-sm font-extrabold text-[#14213d]">
              <ShieldCheck className="w-4 h-4 text-[#2563eb] shrink-0" />
              <span>דרגת אדריכל: {rankInfo.current.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-1 min-w-[200px] max-w-[360px]">
            <div className="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${rankInfo.progressPct}%`,
                  backgroundColor: rankInfo.current.accentHex,
                }}
              />
            </div>
            <span
              dir="ltr"
              className="text-xs font-black text-slate-700 tabular-nums whitespace-nowrap"
            >
              {rankInfo.next
                ? `${rankInfo.xp} / ${rankInfo.next.minXp} XP`
                : `${rankInfo.xp} XP · MAX`}
            </span>
          </div>
        </div>

        {/* Inline Teacher PIN Gate */}
        {showPinPrompt && !progress.teacherUnlockAll && (
          <form
            data-testid="teacher-pin-dialog"
            onSubmit={handlePinSubmit}
            className="px-5 py-3 bg-[#fffbeb] border-b-2 border-[#fcd34d] flex flex-wrap items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#b45309] shrink-0" />
              <label
                htmlFor="teacher-pin-input"
                className="text-xs md:text-sm font-extrabold text-[#92400e]"
              >
                כניסת מורה לפתיחת כל {LEVELS.length} השלבים — הזינו קוד בן 4 ספרות:
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                id="teacher-pin-input"
                data-testid="teacher-pin-input"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(null);
                }}
                placeholder="••••"
                autoFocus
                className="w-24 text-center tracking-widest rounded-xl bg-white border-2 border-[#f59e0b] px-2.5 py-1.5 text-sm font-black text-[#14213d] focus:outline-none focus:border-[#2563eb]"
              />
              <button
                type="submit"
                data-testid="teacher-pin-submit"
                className="toy-btn rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-display font-extrabold text-xs px-3.5 py-1.5 border border-[#1e3a8a] cursor-pointer"
              >
                אישור
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPinPrompt(false);
                  setPinError(null);
                }}
                className="toy-btn rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs px-3 py-1.5 border border-slate-300 cursor-pointer"
              >
                ביטול
              </button>
            </div>

            {pinError && (
              <div
                data-testid="teacher-pin-error"
                className="w-full text-xs font-extrabold text-rose-700"
              >
                {pinError}
              </div>
            )}
          </form>
        )}

        {/* 8 World Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-[#f8fafc] border-b border-slate-200">
          {WORLDS.map((w) => {
            const active = w.id === selectedWorldId;
            const wStars = getWorldStars(progress, w.id);
            const firstUnlocked = isLevelUnlocked(progress, w.startLevelId);
            return (
              <button
                key={w.id}
                type="button"
                data-testid={`world-tab-${w.id}`}
                aria-pressed={active}
                onClick={() => setSelectedWorldId(w.id)}
                className={`toy-btn text-right rounded-2xl p-2 border-2 cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-white border-[#2563eb] shadow-[0_3px_0_#1d4ed8]'
                    : 'bg-white/85 border-slate-200 hover:border-slate-400'
                }`}
              >
                <WorldEmblemIcon worldId={w.id} size={34} />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-extrabold text-slate-500 leading-tight">
                    עולם {w.id} {!firstUnlocked && '· נעול'}
                  </div>
                  <div className="font-display font-black text-xs md:text-sm text-[#14213d] truncate">
                    {w.title}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#d97706] tabular-nums">
                    <StarIcon filled size={11} />
                    <span>{wStars}/12</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active World Banner + 12 Stages Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#f8fafc] border border-slate-200 px-4 py-2.5">
            <div>
              <div className="font-display font-black text-base md:text-lg text-[#14213d]">
                עולם {selectedWorld.id}: {selectedWorld.title} — {selectedWorld.subtitle}
              </div>
              <div className="text-xs md:text-sm font-medium text-slate-600">
                {selectedWorld.description}
              </div>
            </div>
            <div className="text-xs font-extrabold text-[#1d4ed8] bg-[#dbeafe] rounded-xl px-3 py-1.5 whitespace-nowrap">
              שלבים 1–6 בודדים · 7–11 משולבים (×2) · 12 גמר (×3)
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {worldLevels.map((lvl) => {
              const unlocked = isLevelUnlocked(progress, lvl.id);
              const isCurrent = lvl.id === currentLevelId;
              const cleared = (progress.starsByLevel[lvl.id] ?? 0) > 0;
              const stepCount = lvl.steps.length;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  data-testid={`map-level-${lvl.id}`}
                  disabled={!unlocked}
                  onClick={() => onSelectLevel(lvl.id)}
                  className={`toy-btn relative text-right rounded-2xl p-3 border-2 flex flex-col justify-between min-h-[104px] transition-colors ${
                    isCurrent
                      ? 'bg-[#eff6ff] border-[#2563eb] shadow-[0_4px_0_#1d4ed8] cursor-pointer'
                      : unlocked
                        ? 'bg-white border-slate-200 hover:border-[#2563eb] hover:bg-[#f8fafc] cursor-pointer'
                        : 'bg-slate-100 border-slate-200 opacity-70 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 w-full">
                    <span className="font-display font-black text-base text-[#14213d] tabular-nums">
                      שלב {lvl.stageInWorld}
                    </span>

                    {stepCount > 1 ? (
                      <span
                        className={`rounded-lg px-1.5 py-0.5 text-[11px] font-black tabular-nums ${
                          stepCount === 3
                            ? 'bg-[#fef3c7] text-[#92400e] border border-[#f59e0b]'
                            : 'bg-[#ede9fe] text-[#5b21b6] border border-[#a78bfa]'
                        }`}
                      >
                        {stepCount === 3 ? '×3 גמר' : '×2 משולב'}
                      </span>
                    ) : !unlocked ? (
                      <Lock className="w-4 h-4 text-slate-400" />
                    ) : null}
                  </div>

                  <div className="font-display font-bold text-xs md:text-sm text-[#1e293b] leading-snug my-1.5 line-clamp-2">
                    {lvl.title}
                  </div>

                  <div className="flex items-center justify-between w-full pt-1 border-t border-slate-100">
                    <div className="inline-flex items-center gap-1">
                      <StarIcon filled={cleared} size={15} />
                      <span
                        className={`text-[11px] font-extrabold ${
                          cleared ? 'text-[#d97706]' : 'text-slate-400'
                        }`}
                      >
                        {cleared ? 'הושלם' : '1 ★'}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 tabular-nums">
                      #{lvl.id}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
