import { useState } from 'react';
import { Check, Lock, Sparkles, X } from 'lucide-react';
import { SHOP_ITEMS } from '../game/shopAndStickers';
import type {
  PromptyColorId,
  PromptyHatId,
  PromptyPetId,
  PromptyTrailId,
  SaveProgress,
  ShopItem,
  ShopItemKind,
} from '../game/types';
import { HatPreviewIcon, PetPreviewIcon, StarIcon, TrailPreviewIcon } from './GameIcons';

interface ShopDrawerProps {
  progress: SaveProgress;
  spendableStars: number;
  onSelectItem: (itemId: string) => void;
  onClose: () => void;
}

const SHOP_TABS: { id: ShopItemKind; label: string }[] = [
  { id: 'hat', label: 'כובעים ואביזרים' },
  { id: 'color', label: 'צבעי שריון' },
  { id: 'pet', label: 'חיות מחמד 3D' },
  { id: 'trail', label: 'שובלים צבעוניים' },
];

export function ShopDrawer({
  progress,
  spendableStars,
  onSelectItem,
  onClose,
}: ShopDrawerProps) {
  const [activeTab, setActiveTab] = useState<ShopItemKind>('hat');

  const items = SHOP_ITEMS.filter((it) => it.kind === activeTab);

  const isEquipped = (item: ShopItem) => {
    if (item.kind === 'hat') return progress.equippedHat === (item.value as PromptyHatId);
    if (item.kind === 'color') return progress.equippedColor === (item.value as PromptyColorId);
    if (item.kind === 'pet') return progress.equippedPet === (item.value as PromptyPetId);
    return progress.equippedTrail === (item.value as PromptyTrailId);
  };

  return (
    <aside
      dir="rtl"
      role="dialog"
      aria-modal="false"
      aria-label="חנות פרומפטי"
      data-testid="shop-drawer"
      className="fixed top-3 right-3 bottom-3 w-[382px] max-w-[92vw] z-30 flex flex-col rounded-3xl bg-white border-2 border-[#14213d] shadow-[0_10px_0_rgba(20,33,61,0.22)] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-4 py-3.5 bg-[#eff6ff] border-b-2 border-[#14213d]/10">
        <div>
          <h2 className="font-display font-black text-xl text-[#14213d] leading-tight">
            חנות פרומפטי 3D
          </h2>
          <p className="text-xs font-bold text-slate-600 mt-0.5">
            אביזרים, צבעים, חיות מחמד מרחפות ושובלים בשידור חי!
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="סגור חנות"
          data-testid="close-shop-btn"
          className="toy-btn shrink-0 w-9 h-9 rounded-xl bg-white hover:bg-slate-100 text-[#14213d] border-2 border-[#14213d]/15 flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Spendable Stars Strip + 4 Category Tabs */}
      <div className="px-4 pt-3 pb-2.5 flex flex-col gap-2.5 border-b border-slate-200 bg-white">
        <div className="flex items-center justify-between rounded-2xl bg-[#fffbeb] border-2 border-[#f59e0b]/40 px-3.5 py-2">
          <span className="text-xs font-extrabold text-[#92400e]">
            כוכבים ומטבעות זמינים לקנייה:
          </span>
          <div className="inline-flex items-center gap-1.5">
            <StarIcon filled size={18} />
            <span
              data-testid="shop-stars-balance"
              className="font-display font-black text-lg text-[#14213d] tabular-nums"
            >
              {spendableStars}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5" role="tablist" aria-label="קטגוריות חנות">
          {SHOP_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-testid={`shop-tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`toy-btn rounded-xl py-2 px-2.5 font-display font-extrabold text-xs md:text-sm border-2 cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#2563eb] text-white border-[#1d4ed8] shadow-[0_3px_0_#1e3a8a]'
                  : 'bg-[#f8fafc] text-[#14213d] border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Catalog */}
      <div className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-2.5">
        {items.map((item) => {
          const owned = progress.ownedItems.includes(item.id);
          const equipped = isEquipped(item);
          const canAfford = spendableStars >= item.cost;

          return (
            <div
              key={item.id}
              data-testid={`shop-item-${item.id}`}
              className={`rounded-2xl border-2 p-3 flex items-center gap-3 transition-colors ${
                equipped
                  ? 'bg-[#ecfdf5] border-[#10b981]'
                  : owned
                    ? 'bg-[#f8fafc] border-slate-200'
                    : 'bg-white border-slate-200'
              }`}
            >
              {/* Visual Preview Badge */}
              <div className="shrink-0 w-12 h-12 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center">
                {item.kind === 'hat' ? (
                  <HatPreviewIcon hatId={item.value as PromptyHatId} size={36} />
                ) : item.kind === 'pet' ? (
                  <PetPreviewIcon petId={item.value as PromptyPetId} size={36} />
                ) : item.kind === 'trail' ? (
                  <TrailPreviewIcon trailId={item.value as PromptyTrailId} size={36} />
                ) : (
                  <span
                    className="w-8 h-8 rounded-full border-2 border-[#14213d]/25 shadow-inner"
                    style={{ backgroundColor: item.swatchHex }}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Copy */}
              <div className="min-w-0 flex-1">
                <div className="font-display font-extrabold text-sm text-[#14213d] leading-tight">
                  {item.label}
                </div>
                <div className="text-xs font-medium text-slate-600 leading-snug mt-0.5">
                  {item.description}
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0">
                {equipped ? (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#10b981] text-white font-display font-extrabold text-xs px-2.5 py-2 whitespace-nowrap">
                    <Check className="w-3.5 h-3.5" />
                    <span>פעיל</span>
                  </span>
                ) : owned ? (
                  <button
                    type="button"
                    onClick={() => onSelectItem(item.id)}
                    className="toy-btn rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-display font-extrabold text-xs px-3 py-2 border-2 border-[#1e3a8a] shadow-[0_2px_0_#1e3a8a] cursor-pointer whitespace-nowrap"
                  >
                    הפעל!
                  </button>
                ) : canAfford ? (
                  <button
                    type="button"
                    onClick={() => onSelectItem(item.id)}
                    className="toy-btn inline-flex items-center gap-1 rounded-xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14213d] font-display font-black text-xs px-3 py-2 border-2 border-[#14213d] shadow-[0_2px_0_#14213d] cursor-pointer whitespace-nowrap tabular-nums"
                  >
                    <span>{item.cost}</span>
                    <StarIcon filled size={13} />
                    <span>קנה</span>
                  </button>
                ) : (
                  <div className="inline-flex flex-col items-center rounded-xl bg-slate-100 text-slate-500 px-2.5 py-1.5 border border-slate-200 text-center">
                    <div className="inline-flex items-center gap-1 font-display font-extrabold text-xs tabular-nums">
                      <Lock className="w-3 h-3" />
                      <span>{item.cost} ★</span>
                    </div>
                    <span className="text-[10px] font-bold">
                      עוד {item.cost - spendableStars}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Tip */}
      <div className="px-4 py-2.5 bg-[#f8fafc] border-t border-slate-200 flex items-center gap-2 text-xs font-bold text-slate-600">
        <Sparkles className="w-4 h-4 shrink-0 text-[#f59e0b]" />
        <span>כל שלב שווה כוכב אחד — צברו עוד מאתגרי מהירות, מדבקות וגלגל המזל!</span>
      </div>
    </aside>
  );
}
