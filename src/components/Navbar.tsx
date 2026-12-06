import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { EKLA_EASE } from './MotionPrimitives';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#story', label: 'عن إكلا' },
  { href: '#featured', label: 'اختياراتنا' },
  { href: '#menu', label: 'المنيو' },
  { href: '#gatherings', label: 'الجمعات' },
  { href: '#visit', label: 'زورنا' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#4D1233]/95 backdrop-blur-md text-[#F7F1EB] border-b border-white/10">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean single Fraunces serif wordmark */}
        <motion.a
          href="#top"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="font-latin text-[2rem] leading-none tracking-tight text-[#FFFDF9] hover:text-[#BCD8EC] transition-colors whitespace-nowrap shrink-0"
          aria-label="إكلا — الرئيسية"
        >
          ekla
        </motion.a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#F7F1EB]/85"
          aria-label="التنقل الرئيسي"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-[#BCD8EC] transition-colors group"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#BCD8EC] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            onClick={onOpenCart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#BCD8EC] text-[#38091F] text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#D2E7F5] transition-colors cursor-pointer"
            aria-label={cartCount > 0 ? `فتح سلة الطلب، ${cartCount} أصناف` : 'فتح سلة الطلب'}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>سلة الطلب</span>
            <AnimatePresence mode="popLayout">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="tabular-nums font-bold text-xs bg-[#4D1233] text-[#F7F1EB] rounded-full min-w-[20px] h-5 px-1.5 inline-flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-full border border-white/20 inline-flex items-center justify-center text-[#F7F1EB] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EKLA_EASE }}
            className="md:hidden bg-[#38091F] border-t border-white/10 px-5 py-3 flex flex-col gap-1"
            aria-label="قائمة الجوال"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-2 text-sm font-medium text-[#F7F1EB]/90 border-b border-white/10 last:border-b-0 hover:text-[#BCD8EC]"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

