import { ArrowUpLeft, Instagram, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { EKLA_LINKS, INSTAGRAM_GALLERY, VISITOR_REVIEWS } from '../data/eklaData';
import { EKLA_EASE, Reveal, StaggerGrid, staggerItemVariants } from './MotionPrimitives';

export function InstagramReviewsSection() {
  return (
    <section id="reviews" className="py-20 lg:py-24 bg-[#38091F] text-[#F7F1EB]">
      <div className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Google Maps Reviews */}
        <div className="mb-20">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BCD8EC] mb-2">
                تقييمات الزوّار · <span className="font-latin">4.7 / 5 GOOGLE MAPS</span>
              </p>
              <h2 className="text-balance text-3xl sm:text-4xl font-semibold text-[#FFFDF9]">
                ماذا يقول زوّار إكلا في الهفوف
              </h2>
            </div>
            <a
              href={EKLA_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#BCD8EC] hover:underline whitespace-nowrap shrink-0"
            >
              <span>شاهد جميع التقييمات (296+) على خرائط Google</span>
              <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.09}>
            {VISITOR_REVIEWS.map((rev) => (
              <motion.figure
                key={rev.id}
                variants={staggerItemVariants}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: EKLA_EASE } }}
                className="m-0 rounded-2xl bg-[#4D1233]/75 border border-white/15 p-6 flex flex-col justify-between gap-6 hover:border-[#BCD8EC]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 text-xs text-[#BCD8EC]">
                    <span className="inline-flex items-center gap-1 tabular-nums font-semibold">
                      <Star className="w-3.5 h-3.5 fill-[#BCD8EC] text-[#BCD8EC]" aria-hidden="true" />
                      {rev.rating}
                    </span>
                    <span className="text-[#F7F1EB]/75">{rev.favoriteItem}</span>
                  </div>
                  <blockquote className="m-0 text-base leading-relaxed text-[#FFFDF9]">
                    «{rev.quote}»
                  </blockquote>
                </div>

                <figcaption className="pt-4 border-t border-white/10 text-xs text-[#F7F1EB]/70">
                  {rev.author}
                </figcaption>
              </motion.figure>
            ))}
          </StaggerGrid>
        </div>

        {/* Instagram Feed Inspired Grid */}
        <div>
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BCD8EC] mb-2">
                من صفحة إنستقرام · <span className="font-latin">@ekla.sa</span>
              </p>
              <h2 className="text-balance text-2xl sm:text-3xl font-semibold text-[#FFFDF9]">
                لقطات يومية من عالم إكلا
              </h2>
            </div>

            <motion.a
              href={EKLA_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#BCD8EC]/50 text-[#BCD8EC] text-xs font-semibold hover:bg-[#BCD8EC] hover:text-[#38091F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>تابع <span className="font-latin">@ekla.sa</span></span>
            </motion.a>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.07}>
            {INSTAGRAM_GALLERY.map((post) => (
              <motion.a
                key={post.id}
                variants={staggerItemVariants}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: EKLA_EASE } }}
                href={EKLA_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#4D1233] aspect-[4/3] block"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#240715]/90 via-[#240715]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 right-4 left-4 text-right transition-transform duration-300 group-hover:-translate-y-1">
                  <p className="text-sm font-bold text-[#FFFDF9] mb-0.5">{post.title}</p>
                  <p className="text-xs text-[#F7F1EB]/80 m-0 line-clamp-2">{post.caption}</p>
                </div>
              </motion.a>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}

