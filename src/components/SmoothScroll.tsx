import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';

interface SmoothScrollProps {
  children: ReactNode;
  isModalOpen?: boolean;
}

export function SmoothScroll({ children, isModalOpen = false }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const el = document.querySelector(href) as HTMLElement | null;
      if (!el) return;

      e.preventDefault();
      lenis.scrollTo(el, {
        offset: href === '#top' ? 0 : -64,
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    };

    document.addEventListener('click', handleAnchorClick);

    const handleMotionChange = (ev: MediaQueryListEvent) => {
      if (ev.matches) {
        window.cancelAnimationFrame(rafId);
        lenis.destroy();
        lenisRef.current = null;
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isModalOpen]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-[2.5px] z-50 bg-[#BCD8EC] pointer-events-none origin-right"
        style={{ scaleX: smoothProgress }}
      />
      {children}
    </>
  );
}
