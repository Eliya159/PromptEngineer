import { useState } from 'react';
import { Check, Flame, Sparkles, Trophy, X } from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  ACHIEVEMENT_TIER_META,
  getAllAchievementsProgress,
  TOTAL_MATERIALS_COUNT,
  TOTAL_OBJECTS_COUNT,
  TOTAL_TRAITS_COUNT,
} from '../game/achievements';
import type { AchievementCategory, AchievementDef, SaveProgress } from '../game/types';
import { AchievementBadgeIcon } from './GameIcons';

interface AchievementsModalProps {
  progress: SaveProgress;
  onClose: () => void;
}

const FILTER_TABS: Array<'all' | AchievementCategory> = [
  'all',
  'streaks',
  'catalog',
  'mastery',
  'collector',
];

export function AchievementsModal({ progress, onClose }: AchievementsModalProps) {
  const [filter, setFilter] = useState<'all' | AchievementCategory>('all');
  const allItems = getAllAchievementsProgress(progress);
  const unlockedCount = allItems.filter((it) => it.unlocked).length;
  const visible =
    filter === 'all' ? allItems : allItems.filter((it) => it.def.category === filter);

  const usedObjCount = new Set(progress.usedObjects ?? []).size;
  const usedMatCount = new Set(progress.usedMaterials ?? []).size;
  const usedTraitCount = new Set(progress.usedTraits ?? []).size;

  const catalogMeters = [
    {
      label: 'חפצים שונים',
      value: usedObjCount,
      max: TOTAL_OBJECTS_COUNT,
      barCls: 'bg-[#db2777]',
    },
    {
      label: 'חומרים שונים',
      value: usedMatCount,
      max: TOTAL_MATERIALS_COUNT,
      barCls: 'bg-[#0891b2]',
    },
    {
      label: 'תכונות שונות',
      value: usedTraitCount,
      max: TOTAL_TRAITS_COUNT,
      barCls: 'bg-[#7c3aed]',
    },
  ];

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievements-modal-title"
      data-testid="achievements-modal"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/58 p-3 md:p-6"
    >
      <div className="w-full max-w-[920px] max-h-[90vh] flex flex-col rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_12px_0_#14213d] overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#ede9fe] border-b-2 border-[#14213d]/15">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#7c3aed] text-white border-2 border-[#14213d] flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="achievements-modal-title"
                className="font-display font-black text-xl md:text-2xl text-[#14213d] leading-tight"
              >
                הישגים גלובליים ותגי כבוד
              </h2>
              <div className="text-xs md:text-sm font-bold text-[#5b21b6] flex flex-wrap items-center gap-2 mt-0.5 tabular-nums">
                <span>
                  {unlockedCount}/{allItems.length} תגים פתוחים
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-[#c2410c]">
                  <Flame className="w-3.5 h-3.5 shrink-0" />
                  <span>רצף נוכחי: {progress.currentWinStreak ?? 0}</span>
                </span>
                <span>·</span>
                <span>שיא רצף: {progress.bestWinStreak ?? 0}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון הישגים"
            data-testid="close-achievements-btn"
            className="toy-btn shrink-0 w-10 h-10 rounded-xl bg-white hover:bg-slate-100 text-[#14213d] border-2 border-[#14213d]/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live 3-Meter Catalog Summary Bar */}
        <div className="px-5 py-3 bg-[#f8fafc] border-b border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {catalogMeters.map((m) => {
            const pct = Math.min(100, Math.round((m.value / m.max) * 100));
            return (
              <div
                key={m.label}
                className="rounded-xl bg-white border border-slate-200 px-3 py-2 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between text-xs font-extrabold text-[#14213d] tabular-nums">
                  <span>{m.label}</span>
                  <span>
                    {m.value}/{m.max}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${m.barCls}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Filter Tabs */}
        <div
          className="px-5 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="סינון הישגים"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                data-testid={`ach-filter-${tab}`}
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`toy-btn rounded-xl px-3 py-1.5 font-display font-extrabold text-xs border-2 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#7c3aed] text-white border-[#4c1d95]'
                    : 'bg-[#f8fafc] text-[#14213d] border-slate-200 hover:bg-slate-100'
                }`}
              >
                {ACHIEVEMENT_CATEGORY_LABELS[tab]}
              </button>
            );
          })}
        </div>

        {/* Achievements Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5 bg-[#f8fafc]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visible.map(({ def, current, target, pct, unlocked }) => {
              const tierMeta = ACHIEVEMENT_TIER_META[def.tier];
              return (
                <div
                  key={def.id}
                  data-testid={`ach-card-${def.id}`}
                  className={`rounded-2xl border-2 p-3 flex items-center gap-3 ${
                    unlocked
                      ? `${tierMeta.cardCls} shadow-[0_3px_0_rgba(20,33,61,0.1)]`
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="shrink-0 relative">
                    <AchievementBadgeIcon
                      achievementId={def.id}
                      tier={def.tier}
                      unlocked={unlocked}
                      size={56}
                    />
                    {unlocked && (
                      <span className="absolute -bottom-1 -left-1 w-5 h-5 rounded-full bg-[#10b981] text-white border-2 border-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-display font-black text-sm text-[#14213d]">
                        {def.title}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-black tabular-nums shrink-0">
                        <span className={`rounded-md border px-1.5 py-0.5 ${tierMeta.badgeCls}`}>
                          {tierMeta.label}
                        </span>
                        <span className="rounded-md bg-[#fef3c7] text-[#92400e] px-1.5 py-0.5">
                          +{def.rewardStars} ★
                        </span>
                        <span className="rounded-md bg-[#ede9fe] text-[#5b21b6] px-1.5 py-0.5">
                          +{def.rewardXp} XP
                        </span>
                      </div>
                    </div>

                    <p className="text-xs font-medium text-slate-600 leading-snug">
                      {def.description}
                    </p>

                    <div className="flex items-center gap-2 pt-0.5">
                      <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            unlocked ? 'bg-[#10b981]' : 'bg-[#7c3aed]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-black text-[#14213d] tabular-nums">
                        {current}/{target}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AchievementUnlockToast({
  achievements,
  offsetBelowStickerToast,
  onOpenModal,
  onDismiss,
}: {
  achievements: AchievementDef[];
  offsetBelowStickerToast: boolean;
  onOpenModal: () => void;
  onDismiss: () => void;
}) {
  if (achievements.length === 0) return null;
  const first = achievements[0];
  const totalStars = achievements.reduce((acc, a) => acc + a.rewardStars, 0);
  const totalXp = achievements.reduce((acc, a) => acc + a.rewardXp, 0);

  return (
    <div
      dir="rtl"
      data-testid="achievement-unlock-toast"
      className={`fixed left-3 z-40 w-[300px] max-w-[90vw] rounded-2xl bg-[#f5f3ff] border-2 border-[#7c3aed] shadow-[0_6px_0_rgba(91,33,182,0.28)] p-2.5 flex items-center gap-2.5 pointer-events-auto ${
        offsetBelowStickerToast ? 'top-[156px]' : 'top-[72px]'
      }`}
    >
      <div className="shrink-0">
        <AchievementBadgeIcon achievementId={first.id} tier={first.tier} unlocked size={46} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#6b21a8]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {achievements.length > 1
              ? `נפתחו ${achievements.length} הישגים גלובליים!`
              : 'הישג גלובלי חדש!'}
          </span>
        </div>
        <div className="font-display font-black text-sm text-[#14213d] truncate">
          {first.title}
        </div>
        <div className="text-[11px] font-bold text-[#059669] tabular-nums">
          +{totalStars} ★ · +{totalXp} XP
        </div>
      </div>

      <div className="flex flex-col gap-1 shrink-0">
        <button
          type="button"
          onClick={onOpenModal}
          className="toy-btn rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-display font-extrabold text-xs px-2.5 py-1 border border-[#4c1d95] cursor-pointer whitespace-nowrap"
        >
          להישגים
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="סגור התראת הישג"
          className="text-[11px] font-bold text-slate-500 hover:text-slate-700 cursor-pointer"
        >
          סגור
        </button>
      </div>
    </div>
  );
}
