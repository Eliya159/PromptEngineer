import { useState } from 'react';
import { Award, Layers, Sparkles, X } from 'lucide-react';
import { SPECIAL_CARDS } from '../game/dailySystem';
import { STICKERS } from '../game/shopAndStickers';
import type { CardRarity, StickerDef } from '../game/types';
import { SpecialCardArt, StarIcon, StickerBadgeIcon } from './GameIcons';

interface StickerAlbumModalProps {
  unlockedIds: string[];
  unlockedCardIds: string[];
  bonusStarsEarned: number;
  initialTab?: 'stickers' | 'cards';
  onClose: () => void;
}

const RARITY_LABELS: Record<CardRarity, { label: string; cls: string }> = {
  rare: { label: 'נדיר', cls: 'bg-[#dbeafe] text-[#1d4ed8] border-[#93c5fd]' },
  epic: { label: 'אפי', cls: 'bg-[#fce7f3] text-[#be185d] border-[#f9a8d4]' },
  legendary: { label: 'אגדי ★', cls: 'bg-[#fef3c7] text-[#92400e] border-[#f59e0b]' },
};

export function StickerAlbumModal({
  unlockedIds,
  unlockedCardIds,
  bonusStarsEarned,
  initialTab = 'stickers',
  onClose,
}: StickerAlbumModalProps) {
  const [activeTab, setActiveTab] = useState<'stickers' | 'cards'>(initialTab);
  const unlockedSet = new Set(unlockedIds);
  const unlockedCardSet = new Set(unlockedCardIds);
  const rareStickers = STICKERS.filter((s) => s.category === 'rare');
  const funnyStickers = STICKERS.filter((s) => s.category === 'funny');
  const masteryStickers = STICKERS.filter((s) => s.category === 'mastery');

  const renderGrid = (list: StickerDef[], isRare = false) => (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 ${
        isRare ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
      } gap-2.5`}
    >
      {list.map((st) => {
        const unlocked = unlockedSet.has(st.id);
        return (
          <div
            key={st.id}
            data-testid={`sticker-card-${st.id}`}
            className={`rounded-2xl border-2 p-3 flex items-center gap-3 ${
              unlocked
                ? isRare
                  ? 'bg-[#faf5ff] border-[#a855f7] shadow-[0_3px_0_rgba(126,34,206,0.2)]'
                  : 'bg-white border-[#14213d]/18 shadow-[0_3px_0_rgba(20,33,61,0.08)]'
                : isRare
                  ? 'bg-[#f5f3ff]/70 border-[#d8b4fe]'
                  : 'bg-[#f8fafc] border-slate-200'
            }`}
          >
            <div className="shrink-0">
              <StickerBadgeIcon stickerId={st.id} unlocked={unlocked} size={52} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <div
                  className={`font-display font-extrabold text-sm leading-tight truncate ${
                    unlocked ? 'text-[#14213d]' : 'text-slate-500'
                  }`}
                >
                  {unlocked ? st.title : 'מדבקה מסתורית'}
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  {isRare && (
                    <span className="rounded-md bg-[#a855f7] text-white px-1.5 py-0.5 text-[10px] font-black whitespace-nowrap">
                      נדיר ★
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-0.5 rounded-lg px-1.5 py-0.5 text-[11px] font-black tabular-nums ${
                      unlocked
                        ? 'bg-[#fef3c7] text-[#92400e]'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    +{st.bonusStars} ★
                  </span>
                </div>
              </div>

              <p className="text-xs font-medium text-slate-600 mt-1 leading-snug">
                {unlocked ? st.description : `רמז: ${st.hint}`}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f172a]/58 p-3 md:p-6"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sticker-album-title"
      data-testid="sticker-album-modal"
    >
      <div className="w-full max-w-[880px] max-h-[90vh] flex flex-col rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_12px_0_#14213d] overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#fef3c7] border-b-2 border-[#14213d]/15">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#f59e0b] text-[#14213d] border-2 border-[#14213d] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="sticker-album-title"
                className="font-display font-black text-xl md:text-2xl text-[#14213d] leading-tight"
              >
                אלבום המדבקות והקלפים
              </h2>
              <div className="text-xs md:text-sm font-bold text-[#92400e] flex flex-wrap items-center gap-2 mt-0.5">
                <span className="tabular-nums">
                  {unlockedIds.length}/{STICKERS.length} מדבקות
                </span>
                <span>·</span>
                <span className="tabular-nums">
                  {unlockedCardIds.length}/{SPECIAL_CARDS.length} קלפים מיוחדים
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <StarIcon filled size={14} />
                  <span>{bonusStarsEarned} מטבעות בונוס</span>
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגור אלבום מדבקות וקלפים"
            data-testid="close-stickers-btn"
            className="toy-btn shrink-0 w-10 h-10 rounded-xl bg-white hover:bg-slate-100 text-[#14213d] border-2 border-[#14213d]/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Album Category Switcher Tabs */}
        <div
          className="px-5 py-2.5 bg-white border-b border-slate-200 flex items-center gap-2"
          role="tablist"
          aria-label="קטגוריות אלבום"
        >
          <button
            type="button"
            role="tab"
            data-testid="album-tab-stickers"
            aria-selected={activeTab === 'stickers'}
            onClick={() => setActiveTab('stickers')}
            className={`toy-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-display font-extrabold text-sm border-2 cursor-pointer tabular-nums ${
              activeTab === 'stickers'
                ? 'bg-[#2563eb] text-white border-[#1d4ed8] shadow-[0_3px_0_#1e3a8a]'
                : 'bg-[#f8fafc] text-[#14213d] border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>מדבקות ({unlockedIds.length}/{STICKERS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            data-testid="album-tab-cards"
            aria-selected={activeTab === 'cards'}
            onClick={() => setActiveTab('cards')}
            className={`toy-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-display font-extrabold text-sm border-2 cursor-pointer tabular-nums ${
              activeTab === 'cards'
                ? 'bg-[#7c3aed] text-white border-[#5b21b6] shadow-[0_3px_0_#4c1d95]'
                : 'bg-[#f8fafc] text-[#14213d] border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>קלפים מיוחדים ({unlockedCardIds.length}/{SPECIAL_CARDS.length})</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-5 flex flex-col gap-5 bg-[#f8fafc]">
          {activeTab === 'stickers' ? (
            <>
              <section data-testid="rare-stickers-section">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-display font-black text-base text-[#7e22ce] inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#a855f7]" />
                    <span>מדבקות נדירות — אתגרי פטנט יומיים בארגז החול</span>
                  </h3>
                  <span className="text-xs font-bold text-[#7e22ce] tabular-nums">
                    {rareStickers.filter((s) => unlockedSet.has(s.id)).length}/{rareStickers.length}
                  </span>
                </div>
                {renderGrid(rareStickers, true)}
              </section>

              <section>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-display font-black text-base text-[#be185d]">
                    מדבקות ניסויים מצחיקים (גלו כשלונות קומיים!)
                  </h3>
                  <span className="text-xs font-bold text-slate-500 tabular-nums">
                    {funnyStickers.filter((s) => unlockedSet.has(s.id)).length}/{funnyStickers.length}
                  </span>
                </div>
                {renderGrid(funnyStickers)}
              </section>

              <section>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-display font-black text-base text-[#1d4ed8]">
                    מדבקות הישגי אדריכלות
                  </h3>
                  <span className="text-xs font-bold text-slate-500 tabular-nums">
                    {masteryStickers.filter((s) => unlockedSet.has(s.id)).length}/{masteryStickers.length}
                  </span>
                </div>
                {renderGrid(masteryStickers)}
              </section>
            </>
          ) : (
            <section>
              <div className="mb-3 rounded-2xl bg-[#f3e8ff] border border-[#d8b4fe] px-4 py-2.5 text-xs md:text-sm font-bold text-[#5b21b6]">
                את 8 הקלפים המיוחדים משיגים אך ורק דרך גלגל המזל בסיום המשימות היומיות!
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SPECIAL_CARDS.map((card) => {
                  const unlocked = unlockedCardSet.has(card.id);
                  const rar = RARITY_LABELS[card.rarity];

                  return (
                    <div
                      key={card.id}
                      data-testid={`special-card-${card.id}`}
                      className={`rounded-2xl border-2 p-3 flex flex-col items-center text-center transition-all ${
                        unlocked
                          ? 'bg-white border-[#14213d] shadow-[0_5px_0_rgba(20,33,61,0.16)]'
                          : 'bg-slate-100 border-slate-200 opacity-80'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between mb-2">
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[10px] font-black border ${
                            unlocked ? rar.cls : 'bg-slate-200 text-slate-500 border-slate-300'
                          }`}
                        >
                          {rar.label}
                        </span>
                        <span className="text-[10px] font-extrabold text-slate-500">
                          {unlocked ? card.powerLabel : 'נעול'}
                        </span>
                      </div>

                      <SpecialCardArt cardId={card.id} unlocked={unlocked} size={74} />

                      <div className="font-display font-black text-sm text-[#14213d] mt-2">
                        {unlocked ? card.title : 'קלף מסתורי'}
                      </div>
                      <p className="text-[11px] font-medium text-slate-600 mt-1 leading-snug">
                        {unlocked
                          ? card.description
                          : 'השלימו משימות יומיות וסובבו את גלגל המזל כדי לחשוף קלף זה!'}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export function StickerUnlockToast({
  stickers,
  onOpenAlbum,
  onDismiss,
}: {
  stickers: StickerDef[];
  onOpenAlbum: () => void;
  onDismiss: () => void;
}) {
  if (stickers.length === 0) return null;
  const first = stickers[0];
  const totalBonus = stickers.reduce((acc, s) => acc + s.bonusStars, 0);

  return (
    <div
      dir="rtl"
      data-testid="sticker-unlock-toast"
      className="fixed top-[72px] left-3 z-40 w-[288px] max-w-[88vw] rounded-2xl bg-[#fffbeb] border-2 border-[#f59e0b] shadow-[0_6px_0_rgba(180,83,9,0.28)] p-2.5 flex items-center gap-2.5 pointer-events-auto"
    >
      <div className="shrink-0">
        <StickerBadgeIcon stickerId={first.id} unlocked size={46} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#b45309]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {stickers.length > 1
              ? `נפתחו ${stickers.length} מדבקות חדשות!`
              : 'מדבקה חדשה באלבום!'}
          </span>
        </div>
        <div className="font-display font-black text-sm text-[#14213d] truncate">
          {first.title}
        </div>
        <div className="text-xs font-bold text-[#059669] tabular-nums">
          +{totalBonus} מטבעות לחנות ★
        </div>
      </div>

      <div className="flex flex-col gap-1 shrink-0">
        <button
          type="button"
          onClick={onOpenAlbum}
          className="toy-btn rounded-lg bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14213d] font-display font-extrabold text-xs px-2.5 py-1 border border-[#14213d] cursor-pointer whitespace-nowrap"
        >
          לאלבום
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="סגור התראת מדבקה"
          className="text-[11px] font-bold text-slate-500 hover:text-slate-700 cursor-pointer"
        >
          סגור
        </button>
      </div>
    </div>
  );
}
