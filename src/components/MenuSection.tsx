import { ArrowUpLeft, Plus, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  EKLA_LINKS,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
  type ServingTemp,
} from '../data/eklaData';
import { filterMenuItems } from '../utils/cafeLogic';
import { EKLA_EASE, Reveal } from './MotionPrimitives';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

const CATEGORY_TABS: Array<{ id: 'all' | MenuCategory; label: string }> = [
  { id: 'all', label: 'كل الأصناف' },
  { id: 'coffee', label: 'القهوة والمشروبات' },
  { id: 'dessert', label: 'الفرنش توست والحلا' },
  { id: 'boxes', label: 'العلب والجمعات' },
];

const TEMP_FILTERS: Array<{ id: 'all' | ServingTemp; label: string }> = [
  { id: 'all', label: 'الكل' },
  { id: 'hot', label: 'ساخن' },
  { id: 'iced', label: 'بارد' },
  { id: 'sweet', label: 'حلا' },
  { id: 'share', label: 'للمشاركة' },
];

export function MenuSection({ onSelectItem, onQuickAdd }: MenuSectionProps) {
  const [category, setCategory] = useState<'all' | MenuCategory>('all');
  const [temp, setTemp] = useState<'all' | ServingTemp>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, { category, temp, searchQuery }),
    [category, temp, searchQuery],
  );

  const isUnfilteredAll = category === 'all' && temp === 'all' && !searchQuery.trim();
  const visibleItems =
    isUnfilteredAll && !showAll ? filteredItems.slice(0, 12) : filteredItems;
  const hasMoreToExpand = isUnfilteredAll && !showAll && filteredItems.length > 12;

  const resetFilters = () => {
    setCategory('all');
    setTemp('all');
    setSearchQuery('');
  };

  return (
    <section id="menu" className="py-20 lg:py-24 bg-[#FFFDF9]">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Search */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#4D1233] mb-2">
              منيو إيكلا الكامل · <span className="font-latin">34 ITEMS</span>
            </p>
            <h2 className="text-balance text-3xl sm:text-4xl font-semibold text-[#24151D]">
              اختر ما يناسب مزاجك اليوم
            </h2>
          </div>

          <div className="w-full lg:w-96 relative">
            <label htmlFor="ekla-menu-search" className="sr-only">
              ابحث في منيو إكلا
            </label>
            <Search
              className="w-4 h-4 text-[#6E5863] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="ekla-menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن فرنش توست، ماتشا، V60..."
              className="w-full pr-11 pl-10 py-3 rounded-full bg-[#F7F1EB] border border-[#E5D7CC] text-sm text-[#24151D] placeholder:text-[#6E5863]/70 focus:outline-none focus:border-[#4D1233] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-[#6E5863] hover:text-[#24151D] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Interactive Category Tabs + Temp Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5D7CC]">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="أقسام المنيو">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#F7F1EB]'
                      : 'bg-[#F7F1EB] text-[#6E5863] border border-[#E5D7CC] hover:text-[#24151D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ekla-menu-category-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#4D1233]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F7F1EB] border border-[#E5D7CC] self-start"
            role="group"
            aria-label="تصفية حسب النوع"
          >
            {TEMP_FILTERS.map((f) => {
              const active = temp === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTemp(f.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#4D1233] font-semibold' : 'text-[#6E5863] hover:text-[#24151D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ekla-menu-temp-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#FFFDF9] shadow-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-xs text-[#6E5863] mb-5 tabular-nums" data-testid="menu-count">
          {hasMoreToExpand
            ? `عرض 12 من أصل ${MENU_ITEMS.length} صنفاً`
            : `عرض ${filteredItems.length} من أصل ${MENU_ITEMS.length} صنفاً`}
        </p>

        {/* Menu Grid with Product Thumbnails */}
        {visibleItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EKLA_EASE }}
            className="py-14 px-6 text-center rounded-2xl bg-[#F7F1EB] border border-[#E5D7CC]"
          >
            <p className="text-base font-semibold text-[#24151D] mb-2">
              لم نجد صنفاً يطابق بحثك الحالي
            </p>
            <p className="text-sm text-[#6E5863] mb-5">
              جرّب البحث بكلمة أخرى أو أعد ضبط التصفية لعرض جميع الأصناف.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs font-semibold hover:bg-[#6A2646] cursor-pointer"
            >
              عرض كل الأصناف
            </button>
          </motion.div>
        ) : (
          <>
            <motion.div
              key={`${category}-${temp}-${showAll ? 'all' : 'short'}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EKLA_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5"
              data-testid="menu-grid"
            >
              {visibleItems.map((item, idx) => {
                const hasOptions = Boolean(item.options && item.options.length > 0);
                const imgBroken = brokenImages[item.id];
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min((idx % 6) * 0.04, 0.2),
                      ease: EKLA_EASE,
                    }}
                    whileHover={{ y: -3 }}
                    className="group bg-[#F7F1EB] rounded-2xl border border-[#E5D7CC] p-4 flex items-stretch gap-4 hover:border-[#4D1233]/40 hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Product Thumbnail (Hungerstation style) */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#EFE7DE] border border-[#E5D7CC] shrink-0 self-center">
                      {imgBroken ? (
                        <div className="w-full h-full flex items-center justify-center bg-[#4D1233] text-[#F7F1EB]">
                          <span className="font-latin text-lg">ekla</span>
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                        />
                      )}
                    </div>

                    {/* Product Info & Action */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="text-sm sm:text-base font-bold text-[#24151D] leading-snug m-0">
                            {item.name}
                          </h3>
                          <span className="tabular-nums shrink-0 text-sm font-bold text-[#4D1233]">
                            {item.price} ر.س
                          </span>
                        </div>

                        {item.highlightNote && (
                          <p className="text-[11px] font-medium text-[#4D1233] mb-1 mt-0">
                            {item.highlightNote}
                          </p>
                        )}

                        <p className="text-xs text-[#6E5863] leading-relaxed m-0 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#E5D7CC]/80 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#6E5863]">
                          {item.temp === 'hot'
                            ? 'يُقدّم ساخناً'
                            : item.temp === 'iced'
                              ? 'يُقدّم بارداً'
                              : item.temp === 'share'
                                ? 'للمشاركة'
                                : 'حلا طازج'}
                        </span>

                        {hasOptions ? (
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => onSelectItem(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs font-semibold hover:bg-[#6A2646] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>تخصيص وإضافة</span>
                          </motion.button>
                        ) : (
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => onQuickAdd(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#4D1233] text-[#F7F1EB] text-xs font-semibold hover:bg-[#6A2646] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>أضف للسلة</span>
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>

            {isUnfilteredAll && (
              <div className="mt-7 flex justify-center">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-7 py-3 rounded-full border border-[#4D1233] text-[#4D1233] text-xs sm:text-sm font-bold hover:bg-[#4D1233] hover:text-[#F7F1EB] transition-colors cursor-pointer"
                >
                  {showAll
                    ? 'عرض الأبرز فقط (12 صنفاً)'
                    : `عرض جميع الأصناف (${MENU_ITEMS.length} صنفاً)`}
                </motion.button>
              </div>
            )}
          </>
        )}

        {/* Hungerstation Direct Link Footer Strip */}
        <Reveal delay={0.08}>
          <div className="mt-8 p-5 rounded-2xl bg-[#EFE7DE] border border-[#E5D7CC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#6E5863] m-0">
              الأسعار مطابقة لقائمة إيكلا في هنقرستيشن (13 إلى 140 ر.س). يمكنك تجهيز طلبك هنا للاستلام
              أو الطلب مباشرة عبر التطبيق.
            </p>
            <motion.a
              href={EKLA_LINKS.hungerstation}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#BCD8EC] text-[#38091F] text-xs font-bold hover:bg-[#D4E9F6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>اطلب من هنقرستيشن</span>
              <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

