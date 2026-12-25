import { ALL_SECTIONS_DIRECTORY, ARTICLE_META } from '../data/articleData';
import { AhlMasrLogo } from './AhlMasrLogo';

interface FooterProps {
  onSelectDirectoryItem: (label: string, href: string) => void;
}

export function Footer({ onSelectDirectoryItem }: FooterProps) {
  return (
    <footer className="mt-12 bg-[#2b2d42] text-white no-print">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/15 pb-6 mb-6">
          <AhlMasrLogo inverted />
          <div className="text-[13px] text-white/80 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>صحافة كل يوم أحدث الأخبار لحظة بلحظة</span>
            <span aria-hidden="true">·</span>
            <span>مشرف التحرير: {ARTICLE_META.editorSupervisor}</span>
          </div>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2 mb-8">
          {ALL_SECTIONS_DIRECTORY.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (item.href === '#article-top') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    onSelectDirectoryItem(item.label, item.href);
                  }
                }}
                className={`block px-3 py-2 text-[13px] transition-colors text-center ${
                  item.active
                    ? 'bg-[#d90429] text-white font-semibold'
                    : 'bg-[#202234] text-white/90 hover:bg-[#d90429] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/15 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-white/70">
          <span>جميع الحقوق محفوظة © 2026 بوابة أهل مصر الإخبارية</span>
          <span>نسخة عرض تحريرية للمنشور الثقافي</span>
        </div>
      </div>
    </footer>
  );
}
