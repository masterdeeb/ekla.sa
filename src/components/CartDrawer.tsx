import { ArrowUpLeft, Check, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EKLA_LINKS } from '../data/eklaData';
import {
  calculateCartTotals,
  formatPickupOrderText,
  getCartLineUnitPrice,
  type CartItem,
} from '../utils/cafeLogic';
import { EKLA_EASE } from './MotionPrimitives';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  const { totalCount, subtotal } = calculateCartTotals(items);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleCopySummary = async () => {
    const summary = formatPickupOrderText(items, customerNote);
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cart-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 bg-[#240916]/65 backdrop-blur-xs flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.34, ease: EKLA_EASE }}
            className="w-full max-w-md bg-[#FFFDF9] text-[#24151D] h-full shadow-2xl border-r border-[#E5D7CC] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 bg-[#4D1233] text-[#F7F1EB] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#BCD8EC]" aria-hidden="true" />
                <div>
                  <h2 id="cart-drawer-title" className="text-base font-bold m-0">
                    سلة طلبك في إكلا
                  </h2>
                  <p className="text-xs text-[#F7F1EB]/75 m-0 tabular-nums">
                    {totalCount > 0 ? `${totalCount} أصناف مختارة` : 'اختر من المنيو لتجهيز طلبك'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق سلة الطلب"
                className="w-9 h-9 rounded-full border border-white/20 inline-flex items-center justify-center text-[#F7F1EB] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto p-5 sm:p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#EFE7DE] text-[#4D1233] inline-flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="text-base font-bold text-[#24151D] mb-1.5">السلة فارغة حالياً</p>
                  <p className="text-xs text-[#6E5863] max-w-xs mb-6 leading-relaxed">
                    أضف قهوتك أو الفرنش توست المفضل من القائمة لحساب الإجمالي ونسخ ملخص الطلب أو
                    التوجه لهنقرستيشن.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs font-bold hover:bg-[#6A2646]"
                  >
                    استعراض المنيو
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((entry) => {
                      const unit = getCartLineUnitPrice(entry);
                      const lineTotal = unit * entry.quantity;
                      const activeMods = entry.selections.filter(
                        (s) =>
                          s.priceDelta > 0 ||
                          (!s.choiceId.endsWith('-standard') &&
                            !s.choiceId.endsWith('-regular') &&
                            !s.choiceId.endsWith('-none')),
                      );

                      return (
                        <motion.div
                          key={entry.cartKey}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.22, ease: EKLA_EASE }}
                          className="rounded-2xl bg-[#F7F1EB] border border-[#E5D7CC] p-4"
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <h3 className="text-sm font-bold text-[#24151D] m-0">
                                {entry.item.name}
                              </h3>
                              {activeMods.length > 0 && (
                                <p className="text-[11px] text-[#4D1233] mt-1 mb-0">
                                  {activeMods.map((m) => m.choiceLabel).join(' · ')}
                                </p>
                              )}
                              {entry.note && (
                                <p className="text-[11px] text-[#6E5863] mt-0.5 mb-0">
                                  ملاحظة: {entry.note}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(entry.cartKey)}
                              aria-label={`حذف ${entry.item.name} من السلة`}
                              className="text-[#6E5863] hover:text-[#4D1233] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-[#E5D7CC]">
                            <div className="inline-flex items-center gap-1.5 bg-[#FFFDF9] border border-[#E5D7CC] rounded-full p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(entry.cartKey, -1)}
                                aria-label={`تقليل كمية ${entry.item.name}`}
                                className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#4D1233] hover:bg-[#EFE7DE] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="tabular-nums text-xs font-bold w-5 text-center">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(entry.cartKey, 1)}
                                aria-label={`زيادة كمية ${entry.item.name}`}
                                className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#4D1233] hover:bg-[#EFE7DE] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="tabular-nums text-sm font-bold text-[#4D1233]">
                              {lineTotal} ر.س
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  <div className="pt-2">
                    <label
                      htmlFor="cart-general-note"
                      className="block text-xs font-bold text-[#4D1233] mb-1.5"
                    >
                      ملاحظة عامة للطلب أو وقت الاستلام
                    </label>
                    <input
                      id="cart-general-note"
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="مثال: استلام من الفرع خلال 15 دقيقة"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1EB] border border-[#E5D7CC] text-xs text-[#24151D] focus:outline-none focus:border-[#4D1233]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs text-[#6E5863] hover:text-[#4D1233] underline cursor-pointer"
                  >
                    إفراغ السلة
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 sm:p-6 border-t border-[#E5D7CC] bg-[#F7F1EB] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E5863] font-medium">الإجمالي التقديري</span>
                  <span
                    className="tabular-nums text-xl font-bold text-[#4D1233]"
                    data-testid="cart-subtotal"
                  >
                    {subtotal} ر.س
                  </span>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopySummary}
                  className="w-full py-3 px-4 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs sm:text-sm font-bold hover:bg-[#6A2646] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#BCD8EC]" aria-hidden="true" />
                      <span>تم نسخ تفاصيل الطلب بنجاح</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>نسخ تفاصيل الطلب للاتصال أو الحفظ</span>
                    </>
                  )}
                </motion.button>

                <motion.a
                  href={EKLA_LINKS.hungerstation}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 px-4 rounded-full bg-[#BCD8EC] text-[#38091F] text-xs sm:text-sm font-bold hover:bg-[#D4E9F6] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>التوصيل المباشر عبر هنقرستيشن</span>
                  <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

