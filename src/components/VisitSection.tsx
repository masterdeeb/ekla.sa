import { ArrowUpLeft, Clock, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { EKLA_LINKS, WEEKLY_SCHEDULE } from '../data/eklaData';
import { getRiyadhOpenStatus } from '../utils/cafeLogic';
import { Reveal } from './MotionPrimitives';

export function VisitSection() {
  const riyadhStatus = getRiyadhOpenStatus(new Date());

  return (
    <section id="visit" className="py-20 lg:py-24 bg-[#4D1233] text-[#F7F1EB] border-t border-white/10">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#BCD8EC] mb-2">
              زورنا في السلمانية · <span className="font-latin">VISIT EKLA</span>
            </p>
            <h2 className="text-balance text-3xl sm:text-4xl font-semibold text-[#FFFDF9]">
              ننتظرك في إكلا بالهفوف
            </h2>
          </div>

          <div className="text-sm text-[#BCD8EC] font-medium flex items-center gap-2">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {riyadhStatus.statusLabel} · {riyadhStatus.detailLabel}
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Info + Working Hours */}
          <Reveal className="lg:col-span-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 hover:border-[#BCD8EC]/35 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#BCD8EC]/15 text-[#BCD8EC] inline-flex items-center justify-center mb-3">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-[#FFFDF9] mb-1.5">الموقع</h3>
                <p className="text-xs text-[#F7F1EB]/80 leading-relaxed m-0">
                  {EKLA_LINKS.addressLine1}
                  <br />
                  {EKLA_LINKS.addressLine2}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 flex flex-col justify-between hover:border-[#BCD8EC]/35 transition-colors">
                <div>
                  <div className="w-9 h-9 rounded-full bg-[#BCD8EC]/15 text-[#BCD8EC] inline-flex items-center justify-center mb-3">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-[#FFFDF9] mb-1.5">تواصل واستفسار</h3>
                </div>
                <a
                  href={EKLA_LINKS.phoneHref}
                  dir="ltr"
                  className="tabular-nums text-sm font-bold text-[#BCD8EC] hover:underline inline-block text-right"
                >
                  {EKLA_LINKS.phoneDisplay}
                </a>
              </div>
            </div>

            {/* 7-Day Schedule with Today Highlight */}
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6 flex-1">
              <h3 className="text-sm font-bold text-[#BCD8EC] mb-4">ساعات العمل الأسبوعية</h3>
              <table className="w-full border-collapse text-xs sm:text-sm" aria-label="ساعات عمل إكلا">
                <tbody>
                  {WEEKLY_SCHEDULE.map((day) => {
                    const isToday = day.dayIndex === riyadhStatus.todayIndex;
                    return (
                      <tr
                        key={day.dayIndex}
                        className={`border-b border-white/10 last:border-b-0 ${
                          isToday ? 'text-[#FFFDF9] font-bold' : 'text-[#F7F1EB]/75'
                        }`}
                      >
                        <td className="py-2.5">
                          <span>{day.dayName}</span>
                          {isToday && (
                            <span className="text-xs text-[#BCD8EC] font-medium mr-2">· اليوم</span>
                          )}
                        </td>
                        <td className="py-2.5 text-left tabular-nums" dir="ltr">
                          {day.displayHours}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.a
                href={EKLA_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#BCD8EC] text-[#38091F] text-xs font-bold hover:bg-[#D4E9F6] transition-colors whitespace-nowrap"
              >
                <span>افتح الاتجاهات في خرائط Google</span>
                <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={EKLA_LINKS.phoneHref}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-[#F7F1EB] text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>اتصل بالمقهى</span>
              </motion.a>
            </div>
          </Reveal>

          {/* Interactive Google Map Card */}
          <Reveal
            delay={0.12}
            className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-white/20 bg-[#F7F1EB] min-h-[380px] lg:min-h-[490px]"
          >
            {/* Clean architectural map fallback visible while tiles load or if embed is blocked */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#EFE7DE] text-[#4D1233]"
              aria-hidden="true"
            >
              <div className="w-14 h-14 rounded-full bg-[#4D1233] text-[#BCD8EC] inline-flex items-center justify-center mb-3 shadow-md">
                <MapPin className="w-6 h-6" />
              </div>
              <p className="text-base font-bold m-0">مقهى إكلا · حي المحمدية (السلمانية)</p>
              <p className="text-xs text-[#6E5863] mt-1 mb-0">الهفوف 36421 · الأحساء</p>
              <p className="tabular-nums font-latin text-[11px] text-[#6E5863] mt-2">
                25.375976° N, 49.5589089° E
              </p>
            </div>

            <iframe
              title="خريطة موقع مقهى إكلا في حي المحمدية بالهفوف"
              referrerPolicy="no-referrer-when-downgrade"
              src={EKLA_LINKS.googleMapsEmbed}
              className="relative z-10 w-full h-full min-h-[380px] lg:min-h-[490px] border-0"
            />

            <motion.a
              href={EKLA_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="absolute z-20 bottom-4 right-4 left-4 rounded-2xl bg-[#FFFDF9]/95 text-[#24151D] p-4 border border-[#E5D7CC] shadow-lg flex items-center justify-between gap-3 hover:bg-[#FFFDF9] transition-colors"
            >
              <div>
                <p className="text-sm font-bold text-[#4D1233] m-0">
                  Ekla (alSalmaniyah) · إكلا السلمانية
                </p>
                <p className="text-xs text-[#6E5863] m-0">
                  اضغط لبدء الملاحة المباشرة عبر خرائط Google
                </p>
              </div>
              <ArrowUpLeft className="w-5 h-5 text-[#4D1233] shrink-0" aria-hidden="true" />
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

