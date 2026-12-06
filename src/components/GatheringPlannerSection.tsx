import { Check, Coffee, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  getRecommendedGatheringPack,
  type GuestTier,
} from '../utils/cafeLogic';
import { EKLA_EASE, Reveal } from './MotionPrimitives';

interface GatheringPlannerSectionProps {
  onAddPack: (items: Array<{ id: string; quantity: number }>) => void;
}

const TIERS: Array<{ id: GuestTier; label: string; sub: string }> = [
  { id: 'small', label: '4 – 6 ضيوف', sub: 'جلسة عائلية أو أصدقاء' },
  { id: 'medium', label: '7 – 12 ضيفاً', sub: 'اجتماع عمل أو جمعة مسائية' },
  { id: 'large', label: '13 – 20 ضيفاً', sub: 'مناسبة خاصة في المنزل' },
  { id: 'event', label: '20+ ضيفاً', sub: 'ضيافة متكاملة للمناسبات' },
];

export function GatheringPlannerSection({ onAddPack }: GatheringPlannerSectionProps) {
  const [selectedTier, setSelectedTier] = useState<GuestTier>('medium');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const pack = getRecommendedGatheringPack(selectedTier);

  const handleAddPack = () => {
    onAddPack(pack.itemIdsToAdd);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section id="gatherings" className="py-20 lg:py-24 bg-[#F7F1EB] border-t border-[#E5D7CC]">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Interactive Planner Controls */}
          <Reveal className="lg:col-span-7 bg-[#FFFDF9] rounded-3xl border border-[#E5D7CC] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#4D1233] mb-2">
                علب الجمعات والمناسبات · <span className="font-latin">GATHERING PLANNER</span>
              </p>
              <h2 className="text-balance text-2xl sm:text-3xl font-semibold text-[#24151D] mb-3">
                خطّط ضيافة جمعتك حسب عدد الضيوف
              </h2>
              <p className="text-sm text-[#6E5863] mb-7 max-w-xl">
                اختر عدد ضيوفك لنقترح عليك التشكيلة المثالية من علب الفرنش توست (15 أو 25 قطعة)
                مع قهوة الجمعات الساخنة، وأضفها مباشرة إلى سلة طلبك.
              </p>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7"
                role="radiogroup"
                aria-label="عدد الضيوف المتوقع"
              >
                {TIERS.map((tier) => {
                  const active = selectedTier === tier.id;
                  return (
                    <motion.button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedTier(tier.id)}
                      className={`text-right p-4 rounded-2xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#4D1233] border-[#4D1233] text-[#F7F1EB] shadow-md'
                          : 'bg-[#F7F1EB] border-[#E5D7CC] text-[#24151D] hover:border-[#4D1233]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-bold tabular-nums">{tier.label}</span>
                        <Users
                          className={`w-4 h-4 ${active ? 'text-[#BCD8EC]' : 'text-[#4D1233]'}`}
                          aria-hidden="true"
                        />
                      </div>
                      <span
                        className={`text-xs block ${active ? 'text-[#F7F1EB]/80' : 'text-[#6E5863]'}`}
                      >
                        {tier.sub}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Recommendation Result Strip */}
            <div className="rounded-2xl bg-[#EFE7DE] border border-[#E5D7CC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTier}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EKLA_EASE }}
                  className="flex-1"
                >
                  <p className="text-xs font-semibold text-[#4D1233] mb-1">
                    التشكيلة المقترحة لـ {pack.guestRangeLabel}
                  </p>
                  <p className="text-sm font-bold text-[#24151D] mb-1">{pack.summaryText}</p>
                  <p className="text-xs text-[#6E5863] tabular-nums m-0">
                    إجمالي {pack.totalToastPieces} قطعة فرنش توست · {pack.coffeeBoxes} حافظة قهوة
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <div className="text-left">
                  <span className="block text-[11px] text-[#6E5863]">الإجمالي</span>
                  <motion.span
                    key={pack.totalPrice}
                    initial={{ scale: 0.92, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="tabular-nums text-xl font-bold text-[#4D1233] inline-block"
                  >
                    {pack.totalPrice} ر.س
                  </motion.span>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleAddPack}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs font-bold hover:bg-[#6A2646] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#BCD8EC]" aria-hidden="true" />
                      <span>تمت الإضافة</span>
                    </>
                  ) : (
                    <span>أضف التشكيلة للسلة</span>
                  )}
                </motion.button>
              </div>
            </div>
          </Reveal>

          {/* Showcase Image + Box Details */}
          <Reveal
            delay={0.12}
            className="lg:col-span-5 bg-[#4D1233] text-[#F7F1EB] rounded-3xl overflow-hidden border border-[#4D1233] flex flex-col group"
          >
            <div className="aspect-[4/3] bg-[#38091F] overflow-hidden relative">
              <img
                src="/src/assets/images/ekla_gathering_boxes_1796552526652.jpg"
                alt="علب فرنش توست إكلا للجمعات مع حافظة قهوة"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#4D1233] to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#BCD8EC] mb-2">
                  <Coffee className="w-4 h-4" aria-hidden="true" />
                  <span>تُحضّر عند الطلب لضمان القرمشة والدفء</span>
                </div>
                <h3 className="text-xl font-semibold text-[#FFFDF9] mb-2">
                  علب إكلا للجمعات
                </h3>
                <p className="text-sm text-[#F7F1EB]/80 leading-relaxed mb-6">
                  تصل مع تشكيلة الصوصات الخاصة (الفستق، البيكان، الكراميل المملح، والشوكولاتة
                  البلجيكية) جاهزة للتقديم الفوري.
                </p>
              </div>

              <dl className="divide-y divide-white/15 border-t border-white/15 text-xs">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#F7F1EB]/80">علبة فرنش توست صغيرة (15 قطعة)</dt>
                  <dd className="tabular-nums font-bold text-[#BCD8EC]">90 ر.س</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#F7F1EB]/80">علبة فرنش توست كبيرة (25 قطعة)</dt>
                  <dd className="tabular-nums font-bold text-[#BCD8EC]">140 ر.س</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#F7F1EB]/80">حافظة قهوة الجمعات</dt>
                  <dd className="tabular-nums font-bold text-[#BCD8EC]">60 ر.س</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

