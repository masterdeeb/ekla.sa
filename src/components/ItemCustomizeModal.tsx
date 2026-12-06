import { Minus, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { MenuItem } from '../data/eklaData';
import type { CartSelection } from '../utils/cafeLogic';
import { EKLA_EASE } from './MotionPrimitives';

interface ItemCustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirmAdd: (
    item: MenuItem,
    quantity: number,
    selections: CartSelection[],
    note: string,
  ) => void;
}

export function ItemCustomizeModal({
  item,
  onClose,
  onConfirmAdd,
}: ItemCustomizeModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedMap, setSelectedMap] = useState<Record<string, CartSelection>>({});
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    setQuantity(1);
    setNote('');
    const defaults: Record<string, CartSelection> = {};
    item.options?.forEach((group) => {
      if (group.choices[0]) {
        defaults[group.groupLabel] = {
          groupLabel: group.groupLabel,
          choiceId: group.choices[0].id,
          choiceLabel: group.choices[0].label,
          priceDelta: group.choices[0].priceDelta,
        };
      }
    });
    setSelectedMap(defaults);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const selections = Object.values(selectedMap);
  const addonsTotal = selections.reduce((sum, s) => sum + s.priceDelta, 0);
  const totalUnit = (item?.price ?? 0) + addonsTotal;
  const lineTotal = totalUnit * quantity;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="customize-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#240916]/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-5"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="customize-modal-title"
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EKLA_EASE }}
            className="w-full sm:max-w-lg bg-[#FFFDF9] text-[#24151D] rounded-t-3xl sm:rounded-3xl border border-[#E5D7CC] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-[#E5D7CC] flex items-start justify-between gap-4 bg-[#F7F1EB]">
              <div>
                <p className="text-xs font-medium text-[#4D1233] mb-1">تخصيص الصنف</p>
                <h3 id="customize-modal-title" className="text-lg font-bold text-[#24151D] m-0">
                  {item.name}
                </h3>
                <p className="text-xs text-[#6E5863] mt-1 mb-0">{item.description}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق نافذة التخصيص"
                className="w-9 h-9 rounded-full border border-[#E5D7CC] bg-[#FFFDF9] inline-flex items-center justify-center text-[#24151D] hover:bg-[#EFE7DE] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {item.options?.map((group) => (
                <div key={group.groupLabel}>
                  <p className="text-xs font-bold text-[#4D1233] mb-2.5">{group.groupLabel}</p>
                  <div className="space-y-2">
                    {group.choices.map((choice) => {
                      const selected = selectedMap[group.groupLabel]?.choiceId === choice.id;
                      return (
                        <motion.button
                          key={choice.id}
                          type="button"
                          whileTap={{ scale: 0.99 }}
                          onClick={() =>
                            setSelectedMap((prev) => ({
                              ...prev,
                              [group.groupLabel]: {
                                groupLabel: group.groupLabel,
                                choiceId: choice.id,
                                choiceLabel: choice.label,
                                priceDelta: choice.priceDelta,
                              },
                            }))
                          }
                          className={`w-full px-4 py-3 rounded-xl border text-right text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#4D1233] border-[#4D1233] text-[#F7F1EB] font-semibold'
                              : 'bg-[#F7F1EB] border-[#E5D7CC] text-[#24151D] hover:border-[#4D1233]/40'
                          }`}
                        >
                          <span>{choice.label}</span>
                          <span
                            className={`tabular-nums text-xs ${
                              selected ? 'text-[#BCD8EC]' : 'text-[#6E5863]'
                            }`}
                          >
                            {choice.priceDelta > 0 ? `+${choice.priceDelta} ر.س` : 'مشمول'}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div>
                <label htmlFor="item-note-input" className="block text-xs font-bold text-[#4D1233] mb-2">
                  ملاحظات التحضير (اختياري)
                </label>
                <input
                  id="item-note-input"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="مثال: سكر أقل، بدون ثلج كثير، الصوص جانبي..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F7F1EB] border border-[#E5D7CC] text-sm text-[#24151D] placeholder:text-[#6E5863]/70 focus:outline-none focus:border-[#4D1233]"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 sm:p-6 border-t border-[#E5D7CC] bg-[#F7F1EB] flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 bg-[#FFFDF9] border border-[#E5D7CC] rounded-full p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="إنقاص الكمية"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#4D1233] hover:bg-[#EFE7DE] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="tabular-nums text-sm font-bold w-6 text-center">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="زيادة الكمية"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#4D1233] hover:bg-[#EFE7DE] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  onConfirmAdd(item, quantity, selections, note);
                  onClose();
                }}
                className="flex-1 py-3 px-5 rounded-full bg-[#4D1233] text-[#F7F1EB] text-sm font-bold hover:bg-[#6A2646] transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>إضافة للسلة</span>
                <span className="tabular-nums text-[#BCD8EC]">{lineTotal} ر.س</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

