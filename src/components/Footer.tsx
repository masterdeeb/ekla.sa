import { EKLA_LINKS } from '../data/eklaData';
import { Reveal } from './MotionPrimitives';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#38091F] text-[#F7F1EB] border-t border-white/10 py-12">
      <Reveal className="max-w-[1560px] mx-auto px-5 sm:px-8 lg:px-12" yOffset={16}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <p className="font-latin text-3xl leading-none text-[#FFFDF9] m-0">ekla</p>
            <p className="text-xs text-[#F7F1EB]/75 mt-2 mb-0">
              إكلا — قهوة مختصة وحلا في حي المحمدية، الهفوف
            </p>
          </div>

          <nav className="flex flex-wrap gap-6 text-xs text-[#F7F1EB]/80" aria-label="روابط التذييل">
            <a href="#story" className="hover:text-[#BCD8EC] transition-colors">
              عن إكلا
            </a>
            <a href="#featured" className="hover:text-[#BCD8EC] transition-colors">
              اختياراتنا
            </a>
            <a href="#menu" className="hover:text-[#BCD8EC] transition-colors">
              المنيو
            </a>
            <a href="#gatherings" className="hover:text-[#BCD8EC] transition-colors">
              علب الجمعات
            </a>
            <a href="#visit" className="hover:text-[#BCD8EC] transition-colors">
              الموقع وساعات العمل
            </a>
            <a
              href={EKLA_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#BCD8EC] transition-colors"
            >
              إنستقرام <span className="font-latin">@ekla.sa</span>
            </a>
            <a
              href={EKLA_LINKS.hungerstation}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#BCD8EC] transition-colors"
            >
              هنقرستيشن
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#F7F1EB]/60">
          <span>© {year} EKLA | إكلا. حي المحمدية، الهفوف.</span>
          <span className="font-latin tracking-wider">COFFEE · DESSERT · AL-AHSA</span>
        </div>
      </Reveal>
    </footer>
  );
}

