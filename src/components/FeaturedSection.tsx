import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { FEATURED_IDS, MENU_ITEMS, type MenuItem } from '../data/eklaData';
import { EKLA_EASE, Reveal, StaggerGrid, staggerItemVariants } from './MotionPrimitives';

interface FeaturedSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

export function FeaturedSection({ onSelectItem }: FeaturedSectionProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const featuredItems = FEATURED_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter(
    (item): item is MenuItem => Boolean(item),
  );

  return (
    <section id="featured" className="py-20 lg:py-24 bg-[#EFE7DE] border-y border-[#E5D7CC]">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#4D1233] mb-2">
              اختيارات الزوّار · <span className="font-latin">SIGNATURE PICKS</span>
            </p>
            <h2 className="text-balance text-3xl sm:text-4xl font-semibold text-[#24151D]">
              نكهات تستحق التجربة الأولى
            </h2>
          </div>
          <p className="text-sm text-[#6E5863] max-w-md m-0">
            أكثر الأصناف طلباً وتقييماً في إكلا، بتصوير حقيقي من تقديمات المقهى.
          </p>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
          {featuredItems.map((item) => {
            const hasBrokenImg = !item.image || brokenImages[item.id];
            return (
              <motion.article
                key={item.id}
                variants={staggerItemVariants}
                whileHover={{ y: -5, transition: { duration: 0.25, ease: EKLA_EASE } }}
                className="group bg-[#FFFDF9] rounded-2xl border border-[#E5D7CC] overflow-hidden flex flex-col shadow-xs hover:shadow-xl transition-shadow duration-300"
              >
                <div className="aspect-[4/3] bg-[#E5D7CC] overflow-hidden relative">
                  {hasBrokenImg ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#4D1233] to-[#38091F] text-[#F7F1EB]">
                      <span className="font-latin text-2xl mb-1">ekla</span>
                      <span className="text-xs text-[#BCD8EC]">{item.name}</span>
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenImages((prev) => ({ ...prev, [item.id]: true }))}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  {/* Unboxed quiet metadata line (Zero-pill discipline) */}
                  <div className="flex items-center gap-2 text-xs text-[#6E5863] mb-2">
                    <span>{item.category === 'coffee' ? 'قهوة ومشروبات' : 'حلا إكلا'}</span>
                    {item.highlightNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#4D1233] font-medium">{item.highlightNote}</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-[#24151D] mb-1.5">{item.name}</h3>
                  <p className="text-xs sm:text-sm text-[#6E5863] leading-relaxed mb-5 flex-1">
                    {item.description}
                  </p>

                  <div className="pt-3.5 border-t border-[#E5D7CC] flex items-center justify-between gap-3">
                    <span className="tabular-nums text-lg font-bold text-[#4D1233]">
                      {item.price} <span className="text-xs font-medium">ر.س</span>
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onSelectItem(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs font-semibold hover:bg-[#6A2646] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>أضف للطلب</span>
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

