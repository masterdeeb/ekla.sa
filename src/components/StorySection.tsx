import { motion } from 'motion/react';
import { useState } from 'react';
import { EKLA_LINKS } from '../data/eklaData';
import { EKLA_EASE, Reveal, StaggerGrid, staggerItemVariants } from './MotionPrimitives';

const PILLARS = [
  {
    code: '01',
    title: 'محاصيل القهوة المختارة',
    detail: 'حبوب رواندية للإسبريسو وتقطير V60 كولومبي وبرازيلي بطعم متوازن.',
  },
  {
    code: '02',
    title: 'فرنش توست وحلا يومي',
    detail: 'بريوش محمّص طازجاً بنكهات الفستق، البيكان، الكندر، والزعتر البلجيكي.',
  },
  {
    code: '03',
    title: 'جلسة هادئة أو توصيل سريع',
    detail: 'نفتح من 6 صباحاً للدوامات والصباح الباكر وحتى ما بعد منتصف الليل.',
  },
];

export function StorySection() {
  const [interiorErr, setInteriorErr] = useState(false);

  return (
    <section id="story" className="py-20 lg:py-24 bg-[#F7F1EB] text-[#24151D] overflow-hidden">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Column: Interior Photo + Brand Seal */}
          <Reveal className="lg:col-span-6" yOffset={28}>
            <div className="group relative rounded-3xl overflow-hidden border border-[#E5D7CC] bg-[#EFE7DE] shadow-sm transition-shadow duration-300 hover:shadow-xl">
              <div className="overflow-hidden">
                {interiorErr ? (
                  <div className="aspect-[16/10] flex items-center justify-center bg-[#4D1233] text-[#F7F1EB]">
                    <span className="font-latin text-5xl">ekla</span>
                  </div>
                ) : (
                  <motion.img
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, ease: EKLA_EASE }}
                    src="/src/assets/images/ekla_cafe_interior_1796551636245.jpg"
                    alt="الأجواء الداخلية لمقهى إكلا في الهفوف"
                    referrerPolicy="no-referrer"
                    onError={() => setInteriorErr(true)}
                    className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </div>

              {/* Brand seal bar */}
              <div className="p-5 sm:p-6 bg-[#FFFDF9] border-t border-[#E5D7CC] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/images/ekla-logo.webp"
                    alt="ختم إكلا"
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-[#E5D7CC]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#4D1233] m-0">مقهى إكلا · السلمانية</p>
                    <p className="text-[11px] sm:text-xs text-[#6E5863] m-0">
                      قهوة مختصة · فرنش توست · حلا يومي
                    </p>
                  </div>
                </div>
                <a
                  href={EKLA_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#4D1233] hover:underline whitespace-nowrap shrink-0"
                >
                  <span className="font-latin">@ekla.sa</span> ←
                </a>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="text-xs font-semibold tracking-wider text-[#4D1233] mb-3">
                قصة إكلا · <span className="font-latin">THE EKLA FEELING</span>
              </p>
              <h2 className="text-balance text-3xl sm:text-4xl font-semibold leading-snug text-[#24151D] mb-5">
                مو بس قهوة… هي تفاصيل تصنع لحظتك من الصباح إلى آخر الليل.
              </h2>
              <p className="text-base text-[#6E5863] leading-relaxed mb-8">
                في حي المحمدية بالهفوف، جمعنا بين القهوة المختصة والحلويات المحضّرة بعناية في مكان
                هادئ يناسب قهوتك الصباحية السريعة أو جلستك المسائية مع من تحب. من أول رشفة إسبريسو
                رواندي وحتى آخر قطعة من تشيز كيك البيكان، كل تفصيلة مصممة على مزاجك.
              </p>
            </Reveal>

            <StaggerGrid
              className="divide-y divide-[#E5D7CC] border-y border-[#E5D7CC]"
              stagger={0.1}
            >
              {PILLARS.map((pillar) => (
                <motion.div
                  key={pillar.code}
                  variants={staggerItemVariants}
                  className="py-4 flex items-start gap-4"
                >
                  <span className="tabular-nums font-latin text-sm font-semibold text-[#4D1233] pt-0.5 shrink-0">
                    {pillar.code}.
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#24151D] mb-1">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-[#6E5863] m-0">{pillar.detail}</p>
                  </div>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}

