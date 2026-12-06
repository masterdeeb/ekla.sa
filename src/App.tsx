import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { FeaturedSection } from './components/FeaturedSection';
import { Footer } from './components/Footer';
import { GatheringPlannerSection } from './components/GatheringPlannerSection';
import { HeroSection } from './components/HeroSection';
import { InstagramReviewsSection } from './components/InstagramReviewsSection';
import { ItemCustomizeModal } from './components/ItemCustomizeModal';
import { MenuSection } from './components/MenuSection';
import { EKLA_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SmoothScroll } from './components/SmoothScroll';
import { StorySection } from './components/StorySection';
import { VisitSection } from './components/VisitSection';
import { MENU_ITEMS, type MenuItem } from './data/eklaData';
import {
  buildCartKey,
  calculateCartTotals,
  type CartItem,
  type CartSelection,
} from './utils/cafeLogic';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const addToCart = useCallback(
    (item: MenuItem, quantity: number, selections: CartSelection[], note?: string) => {
      const cartKey = buildCartKey(item.id, selections, note);
      setCart((prev) => {
        const existing = prev.find((entry) => entry.cartKey === cartKey);
        if (existing) {
          return prev.map((entry) =>
            entry.cartKey === cartKey
              ? { ...entry, quantity: entry.quantity + quantity }
              : entry,
          );
        }
        return [...prev, { cartKey, item, quantity, selections, note }];
      });
      showToast(`تمت إضافة "${item.name}" إلى سلة الطلب`);
    },
    [showToast],
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      addToCart(item, 1, [], '');
    },
    [addToCart],
  );

  const handleSelectItem = useCallback(
    (item: MenuItem) => {
      if (item.options && item.options.length > 0) {
        setCustomizingItem(item);
      } else {
        addToCart(item, 1, [], '');
      }
    },
    [addToCart],
  );

  const handleAddGatheringPack = useCallback(
    (packItems: Array<{ id: string; quantity: number }>) => {
      setCart((prev) => {
        let next = [...prev];
        packItems.forEach(({ id, quantity }) => {
          const item = MENU_ITEMS.find((m) => m.id === id);
          if (!item) return;
          const cartKey = buildCartKey(item.id, [], '');
          const existing = next.find((entry) => entry.cartKey === cartKey);
          if (existing) {
            next = next.map((entry) =>
              entry.cartKey === cartKey
                ? { ...entry, quantity: entry.quantity + quantity }
                : entry,
            );
          } else {
            next.push({ cartKey, item, quantity, selections: [], note: '' });
          }
        });
        return next;
      });
      setCartOpen(true);
    },
    [],
  );

  const handleUpdateQty = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const { totalCount } = calculateCartTotals(cart);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll isModalOpen={cartOpen || Boolean(customizingItem)}>
        <div className="min-h-screen flex flex-col bg-[#F7F1EB] text-[#24151D]">
          <Navbar cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

          <main className="flex-1">
            <HeroSection />
            <StorySection />
            <FeaturedSection onSelectItem={handleSelectItem} />
            <MenuSection onSelectItem={handleSelectItem} onQuickAdd={handleQuickAdd} />
            <GatheringPlannerSection onAddPack={handleAddGatheringPack} />
            <InstagramReviewsSection />
            <VisitSection />
          </main>

          <Footer />

          <ItemCustomizeModal
            item={customizingItem}
            onClose={() => setCustomizingItem(null)}
            onConfirmAdd={addToCart}
          />

          <CartDrawer
            open={cartOpen}
            items={cart}
            onClose={() => setCartOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />

          <AnimatePresence>
            {toastMessage && (
              <motion.div
                key="ekla-toast"
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EKLA_EASE }}
                className="fixed bottom-5 left-5 z-40 px-5 py-3 rounded-2xl bg-[#38091F] text-[#F7F1EB] border border-[#BCD8EC]/35 shadow-xl flex items-center gap-3 text-xs sm:text-sm"
              >
                <span>{toastMessage}</span>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="text-[#BCD8EC] font-bold hover:underline cursor-pointer whitespace-nowrap"
                >
                  عرض السلة
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

