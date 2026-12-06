import { ArrowDown, ArrowUpLeft, Coffee } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EKLA_LINKS, EKLA_METRICS } from '../data/eklaData';
import { EKLA_EASE } from './MotionPrimitives';

const DRIP_HEIGHTS = [36, 62, 44, 88, 50, 32, 74, 56, 98, 42, 64, 34, 82, 52, 68, 38, 92, 48];
const DRIP_WEIGHTS = [1, 1.4, 0.8, 1.2, 1, 0.7, 1.5, 1, 1.3, 0.9, 1.1, 0.8, 1.4, 1, 1.2, 0.8, 1.5, 1];

export function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-[#4D1233] text-[#F7F1EB] overflow-hidden min-h-[calc(100svh-64px)] flex flex-col justify-between pt-16 sm:pt-20"
    >
      {/* Signature Ekla ice-blue drip motif with continuous liquid motion */}
      <div
        className="absolute inset-x-0 top-0 h-44 flex items-start pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 top-0 h-5 bg-[#BCD8EC]" />
        {DRIP_HEIGHTS.map((height, idx) => {
          const duration = 2.8 + (idx % 5) * 0.48;
          const delay = -(idx * 0.39);
          const hasDroplet = height >= 72;

          return (
            <div
              key={idx}
              className="relative flex flex-col items-center mx-[1px]"
              style={{ flex: DRIP_WEIGHTS[idx] }}
            >
              <i
                className="ekla-drip-bar block w-full rounded-b-full"
                style={{
                  height: `${height + 16}px`,
                  background: 'linear-gradient(to bottom, #BCD8EC, #E9F3FA)',
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                }}
              />
              {hasDroplet && (
                <span
                  className="ekla-droplet block w-2.5 h-3.5 rounded-full -mt-1.5"
                  style={{
                    background: 'linear-gradient(to bottom, #D7EAF7, #F2F9FD)',
                    animationDuration: `${3.4 + (idx % 3) * 0.8}s`,
                    animationDelay: `${-(idx * 0.65)}s`,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Vertically centered main hero grid occupying full initial viewport */}
      <div className="relative z-10 flex-1 flex items-center w-full py-10 lg:py-12">
        <div className="w-full max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EKLA_EASE }}
                className="text-xs sm:text-sm font-medium tracking-wider text-[#BCD8EC] mb-4"
              >
                حي المحمدية (السلمانية) · الهفوف · يومياً من الصباح حتى بعد منتصف الليل
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EKLA_EASE }}
                className="text-balance text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold leading-[1.2] tracking-tight text-[#FFFDF9] mb-6"
              >
                لحظتك في الهفوف
                <span className="block text-[#BCD8EC] mt-1.5">تستاهل إكلا.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EKLA_EASE }}
                className="text-base sm:text-lg xl:text-xl text-[#F7F1EB]/85 max-w-2xl leading-relaxed mb-9"
              >
                قهوة مختصة تُحضّر من محاصيل رواندا وكولومبيا والبرازيل، مع فرنش توست مكرمل طازج
                وتشيز كيك البيكان وعلب الجمعات.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EKLA_EASE }}
                className="flex flex-wrap items-center gap-4"
              >
                <motion.a
                  href="#menu"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#BCD8EC] text-[#38091F] text-sm sm:text-base font-bold hover:bg-[#D4E9F6] transition-colors whitespace-nowrap"
                >
                  <span>تصفّح المنيو وحضّر طلبك</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href={EKLA_LINKS.hungerstation}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#F7F1EB]/40 text-[#F7F1EB] text-sm sm:text-base font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <span>اطلب عبر هنقرستيشن</span>
                  <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.a>
              </motion.div>

              {/* Adjacent Proof Strip */}
              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34, ease: EKLA_EASE }}
                className="mt-12 pt-8 border-t border-white/15 w-full grid grid-cols-1 sm:grid-cols-3 gap-8"
              >
                {EKLA_METRICS.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-1.5">
                    <dt className="text-xs sm:text-sm text-[#F7F1EB]/75">{metric.label}</dt>
                    <dd className="tabular-nums text-2xl sm:text-3xl font-bold text-[#BCD8EC] m-0">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Arched Visual Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EKLA_EASE }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[440px] xl:max-w-[490px]">
                <div className="group relative h-[430px] sm:h-[480px] xl:h-[540px] overflow-hidden rounded-t-[245px] rounded-b-2xl border border-white/20 bg-[#38091F] shadow-2xl">
                  {heroImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-b from-[#6A2646] to-[#38091F]">
                      <Coffee className="w-12 h-12 text-[#BCD8EC]" />
                      <span className="font-latin text-5xl text-[#F7F1EB]">ekla</span>
                      <p className="text-sm text-[#F7F1EB]/80">قهوة وحلا في حي المحمدية</p>
                    </div>
                  ) : (
                    <img
                      src="/images/ekla-hero-cup.jpg"
                      alt="كوب لاتيه إكلا بتصميم المقهى المميز"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#240916]/90 via-[#240916]/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-7 right-7 left-7 text-right">
                    <p className="font-latin text-xs tracking-widest text-[#BCD8EC] mb-1">
                      YOUR DAILY RITUAL
                    </p>
                    <p className="text-lg sm:text-xl font-semibold text-[#FFFDF9] m-0">
                      رشفة تغيّر المزاج في قلب الهفوف
                    </p>
                  </div>
                </div>

                {/* Editorial corner seal with gentle continuous float */}
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-12, -8, -12] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-[#BCD8EC] text-[#38091F] border-[6px] border-[#4D1233] items-center justify-center text-center shadow-xl"
                  aria-hidden="true"
                >
                  <span className="font-latin text-[11px] font-bold leading-snug tracking-wider">
                    BREWED{' '}
                    <br />
                    DAILY IN{' '}
                    <br />
                    AL-HOFUF
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ticker bar sits flush at the bottom of the hero viewport with zero dark gap underneath */}
      <div className="bg-[#BCD8EC] text-[#38091F] border-t border-[#38091F]/10 overflow-hidden shrink-0">
        <div className="ekla-marquee-track py-3 text-xs sm:text-sm font-bold tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 whitespace-nowrap">
              <span>إسبريسو رواندا</span>
              <span aria-hidden="true">·</span>
              <span>فرنش توست بالفستق والبيكان</span>
              <span aria-hidden="true">·</span>
              <span>V60 كولومبي وبرازيلي</span>
              <span aria-hidden="true">·</span>
              <span>تشيز كيك بيكان</span>
              <span aria-hidden="true">·</span>
              <span>ماتشا بحليب جوز الهند</span>
              <span aria-hidden="true">·</span>
              <span>علب الجمعات والمناسبات</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

