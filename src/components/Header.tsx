import { useMemo, useState } from 'react';
import { Menu, Search, X, ArrowUpLeft } from 'lucide-react';
import {
  ALL_SECTIONS_DIRECTORY,
  ARTICLE_SECTIONS,
  HEADER_NAV_ITEMS,
  NOVEL_CHAPTERS,
} from '../data/articleData';
import { AhlMasrLogo } from './AhlMasrLogo';

interface HeaderProps {
  readingProgress: number;
  onJumpToSection: (sectionId: string) => void;
  onSelectDirectoryItem: (label: string, href: string) => void;
}

export function Header({
  readingProgress,
  onJumpToSection,
  onSelectDirectoryItem,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    const results: { id: string; title: string; snippet: string }[] = [];

    for (const sec of ARTICLE_SECTIONS) {
      const headingMatch = sec.heading?.includes(trimmed);
      const matchedParagraph = sec.paragraphs.find((p) => p.includes(trimmed));
      if (headingMatch || matchedParagraph) {
        results.push({
          id: sec.id,
          title: sec.heading || 'مقدمة المقال',
          snippet: matchedParagraph
            ? matchedParagraph.slice(0, 120) + (matchedParagraph.length > 120 ? '...' : '')
            : 'تطابق في عنوان المحور داخل التقرير',
        });
      }
    }

    NOVEL_CHAPTERS.forEach((chapter, idx) => {
      if (chapter.includes(trimmed)) {
        results.push({
          id: 'chapters',
          title: `الفصل ${idx + 1}: ${chapter}`,
          snippet: 'ضمن هيكل فصول رواية «أرصفة الذاكرة» المقترح',
        });
      }
    });

    return results.slice(0, 8);
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#e5e5e5] shadow-[0_2px_6px_rgba(43,45,66,0.08)] no-print">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="فتح قائمة الأقسام"
              className="w-10 h-10 bg-[#2b2d42] text-white flex items-center justify-center hover:bg-[#202234] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90429]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a
              href="#article-top"
              className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90429]"
              title="أهل مصر"
            >
              <AhlMasrLogo compact />
            </a>
          </div>

          <nav
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#2b2d42] overflow-x-auto"
            aria-label="أقسام بوابة أهل مصر"
          >
            {HEADER_NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (item.href === '#article-top') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    e.preventDefault();
                    onSelectDirectoryItem(item.label, item.href);
                  }
                }}
                className={`relative h-16 inline-flex items-center whitespace-nowrap shrink-0 transition-colors hover:text-[#d90429] ${
                  item.active
                    ? 'text-[#d90429] font-semibold after:absolute after:bottom-0 after:inset-x-0 after:h-[4px] after:bg-[#d90429]'
                    : 'text-[#2b2d42]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="البحث داخل المقال"
            className="px-4 h-10 bg-[#2b2d42] text-white text-[13px] font-medium inline-flex items-center gap-2 hover:bg-[#d90429] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90429]"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">بحث في المقال</span>
          </button>
        </div>

        {/* Reading depth progress track */}
        <div className="w-full h-[3px] bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-[#d90429] transition-[width] duration-150 ease-out"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </header>

      {/* Slide-out Ahl Masr Full Sections Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2b2d42]/95 text-white overflow-y-auto no-print"
          role="dialog"
          aria-modal="true"
          aria-label="أقسام موقع أهل مصر"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-6">
              <AhlMasrLogo inverted />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="w-10 h-10 border border-white/30 flex items-center justify-center hover:bg-[#d90429] hover:border-[#d90429] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
              {ALL_SECTIONS_DIRECTORY.map((sec) => (
                <a
                  key={sec.label}
                  href={sec.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    if (sec.href === '#article-top') {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      onSelectDirectoryItem(sec.label, sec.href);
                    }
                  }}
                  className={`px-4 py-3 text-[14px] transition-colors flex items-center justify-between ${
                    sec.active
                      ? 'bg-[#d90429] text-white font-semibold'
                      : 'bg-[#202234] text-white/90 hover:bg-[#d90429] hover:text-white'
                  }`}
                >
                  <span className="truncate">{sec.label}</span>
                  <ArrowUpLeft className="w-4 h-4 shrink-0 opacity-70" />
                </a>
              ))}
            </div>

            <div className="border-t border-white/15 pt-5 flex flex-wrap items-center justify-between gap-4 text-[13px] text-white/75">
              <span>مشرف التحرير: داليا عماد</span>
              <span>بوابة أهل مصر الإخبارية — صحافة كل يوم</span>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen In-Article Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2b2d42]/95 text-white overflow-y-auto no-print"
          role="dialog"
          aria-modal="true"
          aria-label="البحث داخل المقال"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
            <div className="flex items-center justify-between mb-8">
              <span className="font-display text-[18px] font-bold">
                البحث داخل تقرير «أرصفة الذاكرة»
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery('');
                }}
                aria-label="إغلاق البحث"
                className="w-10 h-10 border border-white/30 flex items-center justify-center hover:bg-[#d90429] hover:border-[#d90429] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-0 mb-8"
            >
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن كلمة، محور، أو عنوان فصل..."
                className="flex-1 bg-white text-[#262626] px-4 py-3 text-[16px] placeholder:text-[#737373] focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#d90429] text-white font-display font-semibold text-[15px] hover:bg-[#b80322] transition-colors cursor-pointer shrink-0"
              >
                بحث
              </button>
            </form>

            {query.trim() === '' ? (
              <div>
                <p className="text-[13px] text-white/70 mb-4">
                  كلمات مقترحة داخل التقرير:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['الرسائل القديمة', 'الطفولة', 'المكان', 'الدرامية', '1997', 'الفصول'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-3.5 py-2 bg-[#202234] text-white/90 text-[13px] hover:bg-[#d90429] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <p className="text-white/80 text-[15px] border-t border-white/15 pt-6">
                لم يتم العثور على نتائج مطابقة لعبارة «{query}» داخل المقال.
              </p>
            ) : (
              <div className="divide-y divide-white/15 border-t border-white/15">
                {searchResults.map((res, idx) => (
                  <button
                    key={`${res.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                      onJumpToSection(res.id);
                    }}
                    className="w-full text-right py-4 hover:bg-white/5 px-3 transition-colors cursor-pointer block"
                  >
                    <div className="font-display font-semibold text-[15px] text-white mb-1">
                      {res.title}
                    </div>
                    <p className="text-[13px] text-white/75 leading-relaxed">
                      {res.snippet}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
