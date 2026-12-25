import { useCallback, useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Maximize2,
  Printer,
  Share2,
  X,
  ArrowUp,
  BookOpen,
  Copy,
  ImageOff,
} from 'lucide-react';
import {
  ARTICLE_META,
  ARTICLE_OPENING,
  ARTICLE_SECTIONS,
  AhlMasrHeadline,
  DOSSIER_FIELDS,
  NOVEL_CHAPTERS,
  RELATED_NEWS,
} from './data/articleData';
import { Header } from './components/Header';
import { ArticleSidebar } from './components/ArticleSidebar';
import { Footer } from './components/Footer';

const BOOKMARK_STORAGE_KEY = 'ahlmasr_saved_arsifat_al_thakira';

type PreviewNotice = {
  title: string;
  category: string;
  url: string;
};

export default function App() {
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [focusReading, setFocusReading] = useState(false);
  const [bookmarked, setBookmarked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(BOOKMARK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('word-as-window');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);
  const [previewNotice, setPreviewNotice] = useState<PreviewNotice | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setReadingProgress(pct);
      setShowBackTop(scrollTop > 520);

      let currentId = 'word-as-window';
      for (const sec of ARTICLE_SECTIONS) {
        if (!sec.heading) continue;
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            currentId = sec.id;
          }
        }
      }
      setActiveSectionId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!lightboxOpen && !previewNotice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setPreviewNotice(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, previewNotice]);

  const handleToggleBookmark = () => {
    const next = !bookmarked;
    setBookmarked(next);
    try {
      localStorage.setItem(BOOKMARK_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage quota errors
    }
    showToast(next ? 'تم حفظ المقال في قائمة القراءة' : 'تمت إزالة المقال من المحفوظات');
  };

  const handleCopyText = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
      return true;
    } catch {
      showToast('تعذر النسخ التلقائي، يمكنك تحديد الرابط ونسخه يدويًا');
      return false;
    }
  };

  const handleShare = () => {
    void handleCopyText(ARTICLE_META.canonicalPath, 'تم نسخ رابط المقال للمشاركة');
  };

  const handleJumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSectionId(sectionId);
    }
  };

  const handleOpenHeadline = (item: AhlMasrHeadline) => {
    setCopiedUrl(false);
    setPreviewNotice({
      title: item.title,
      category: item.category,
      url: item.path,
    });
  };

  const handleSelectDirectoryItem = (label: string, href: string) => {
    setCopiedUrl(false);
    setPreviewNotice({
      title: `قسم ${label} — بوابة أهل مصر الإخبارية`,
      category: label,
      url: href,
    });
  };

  const proseSizeClass =
    fontScale === 'xlarge'
      ? 'text-[20px] leading-[2.0]'
      : fontScale === 'large'
        ? 'text-[18.5px] leading-[1.98]'
        : 'text-[17px] leading-[1.92]';

  return (
    <div id="article-top" className="min-h-screen bg-[#f5f5f5] text-[#262626]">
      <Header
        readingProgress={readingProgress}
        onJumpToSection={handleJumpToSection}
        onSelectDirectoryItem={handleSelectDirectoryItem}
      />

      {/* Main Centered Ahl Masr Editorial Container */}
      <main className="max-w-[1240px] mx-auto my-0 sm:my-6 bg-white shadow-[0_5px_5px_0_rgba(130,130,130,0.12)] print-full">
        <div className="px-4 sm:px-8 lg:px-10 py-6 sm:py-8">
          {/* Breadcrumb Trail — clean unboxed text */}
          <nav
            aria-label="مسار التصفح"
            className="flex flex-wrap items-center gap-2 text-[13px] text-[#595959] mb-4 no-print"
          >
            <button
              type="button"
              onClick={() =>
                handleSelectDirectoryItem('الرئيسية', 'https://ahlmasrnews.com/')
              }
              className="hover:text-[#d90429] transition-colors cursor-pointer"
            >
              الرئيسية
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#2b2d42] font-semibold">
              {ARTICLE_META.category}
            </span>
            <span aria-hidden="true">/</span>
            <span>{ARTICLE_META.subCategory}</span>
          </nav>

          {/* Article Header Block */}
          <div className="border-b border-[#e5e5e5] pb-6 mb-8">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-block w-8 h-[3px] bg-[#d90429]" aria-hidden="true" />
              <span className="font-display text-[13px] font-bold text-[#d90429]">
                {ARTICLE_META.category} وأدب
              </span>
            </div>

            <h1 className="font-display font-bold text-[#1f2130] text-[clamp(1.6rem,3vw,2.45rem)] leading-[1.45] max-w-5xl">
              {ARTICLE_META.headline}
            </h1>

            <p className="mt-3.5 text-[18px] sm:text-[19px] font-medium text-[#404040] leading-[1.7] max-w-4xl">
              {ARTICLE_META.deck}
            </p>

            {/* Unboxed Metadata + Functional Reading Controls */}
            <div className="mt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-4 border-t border-[#f0f0f0]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#595959]">
                <span>
                  كتب:{' '}
                  <strong className="font-semibold text-[#2b2d42]">
                    {ARTICLE_META.authorLine}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>إشراف التحرير: {ARTICLE_META.editorSupervisor}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{ARTICLE_META.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{ARTICLE_META.timeLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{ARTICLE_META.readTime}</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 no-print">
                <div
                  className="inline-flex items-center border border-[#e5e5e5] bg-[#fafafa]"
                  role="group"
                  aria-label="حجم الخط"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setFontScale((prev) =>
                        prev === 'xlarge' ? 'large' : 'normal'
                      )
                    }
                    disabled={fontScale === 'normal'}
                    title="تصغير الخط"
                    className="px-2.5 h-9 text-[12px] font-bold text-[#2b2d42] hover:bg-[#e5e5e5] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    أ-
                  </button>
                  <span className="w-px h-5 bg-[#e5e5e5]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() =>
                      setFontScale((prev) =>
                        prev === 'normal' ? 'large' : 'xlarge'
                      )
                    }
                    disabled={fontScale === 'xlarge'}
                    title="تكبير الخط"
                    className="px-2.5 h-9 text-[14px] font-bold text-[#2b2d42] hover:bg-[#e5e5e5] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    أ+
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setFocusReading((v) => !v)}
                  className={`px-3 h-9 border text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    focusReading
                      ? 'bg-[#2b2d42] border-[#2b2d42] text-white'
                      : 'border-[#e5e5e5] bg-[#fafafa] text-[#2b2d42] hover:border-[#2b2d42]'
                  }`}
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{focusReading ? 'إظهار القائمة' : 'وضع القراءة'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  className={`px-3 h-9 border text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    bookmarked
                      ? 'bg-[#d90429] border-[#d90429] text-white'
                      : 'border-[#e5e5e5] bg-[#fafafa] text-[#2b2d42] hover:border-[#d90429] hover:text-[#d90429]'
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4 shrink-0"
                    fill={bookmarked ? 'currentColor' : 'none'}
                  />
                  <span>{bookmarked ? 'محفوظ' : 'حفظ'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="px-3 h-9 border border-[#e5e5e5] bg-[#fafafa] text-[#2b2d42] text-[13px] font-medium inline-flex items-center gap-1.5 hover:border-[#2b2d42] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Share2 className="w-4 h-4 shrink-0" />
                  <span>مشاركة</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  title="طباعة أو حفظ PDF"
                  className="px-3 h-9 border border-[#e5e5e5] bg-[#fafafa] text-[#2b2d42] text-[13px] font-medium inline-flex items-center gap-1.5 hover:border-[#2b2d42] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">طباعة</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Editorial Layout matching Ahl Masr Grid */}
          <div
            className={`grid gap-10 ${
              focusReading
                ? 'grid-cols-1 max-w-3xl mx-auto'
                : 'grid-cols-1 lg:grid-cols-12 items-start'
            }`}
          >
            {/* Main Article Column */}
            <article className={focusReading ? 'w-full' : 'lg:col-span-8 min-w-0'}>
              {/* Attached Hero Photograph */}
              <figure className="mb-8 border border-[#e5e5e5] bg-[#f5f5f5]">
                <div className="relative bg-[#1f2130] flex items-center justify-center overflow-hidden">
                  {imageError ? (
                    <div className="w-full py-20 px-6 flex flex-col items-center justify-center text-white/80 gap-3 text-center">
                      <ImageOff className="w-10 h-10 opacity-70" />
                      <p className="text-[14px]">
                        تعذر تحميل الصورة المرفقة — الكاتب سجاد حسن شمير الغياض
                      </p>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="تكبير الصورة"
                        className="w-full flex items-center justify-center cursor-zoom-in group relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90429]"
                      >
                        <img
                          src={ARTICLE_META.heroImage}
                          alt={ARTICLE_META.heroAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setImageError(true)}
                          className="w-full max-w-[600px] max-h-[640px] object-contain mx-auto block"
                        />
                        <span className="absolute bottom-3 left-3 px-3 py-1.5 bg-[#2b2d42]/90 text-white text-[12px] font-medium inline-flex items-center gap-1.5 opacity-95 group-hover:bg-[#d90429] transition-colors no-print">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>عرض كامل</span>
                        </span>
                      </button>
                    </>
                  )}
                </div>
                <figcaption className="px-4 py-3 text-[13px] text-[#595959] border-t border-[#e5e5e5] bg-[#fafafa] flex flex-wrap items-center justify-between gap-2">
                  <span>{ARTICLE_META.heroCaption}</span>
                  <span className="text-[12px] text-[#2b2d42] font-semibold">
                    صورة خاصة
                  </span>
                </figcaption>
              </figure>

              {/* Opening Lead Paragraphs */}
              <div className={`space-y-5 text-[#262626] mb-10 ${proseSizeClass}`}>
                {ARTICLE_OPENING.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0 ? 'font-medium text-[#1f2130]' : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* All Article Sections */}
              <div className="space-y-10">
                {ARTICLE_SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    {section.heading && (
                      <h2 className="ahl-section-title font-display font-bold text-[21px] sm:text-[23px] leading-[1.45] text-[#2b2d42] mb-5">
                        {section.heading}
                      </h2>
                    )}

                    {/* Chapters Special Layout */}
                    {section.type === 'chapters' ? (
                      <div className="space-y-5">
                        <p className={`text-[#262626] ${proseSizeClass}`}>
                          {section.paragraphs[0]}
                        </p>

                        <ol className="grid grid-cols-1 sm:grid-cols-2 border border-[#e5e5e5] bg-[#fafafa]">
                          {NOVEL_CHAPTERS.map((chapter, idx) => (
                            <li
                              key={idx}
                              className="px-4 py-3 border-b border-[#e5e5e5] sm:odd:border-l flex items-baseline gap-3 text-[15px] text-[#262626] hover:bg-white transition-colors"
                            >
                              <span className="font-display font-bold text-[13px] text-[#d90429] tabular-nums w-6 shrink-0">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="leading-snug">{chapter}</span>
                            </li>
                          ))}
                        </ol>

                        <p className={`text-[#262626] ${proseSizeClass}`}>
                          {section.paragraphs[1]}
                        </p>
                      </div>
                    ) : section.type === 'dossier' ? (
                      /* Writer & Project Reference Card (Definition List) */
                      <div className="border border-[#e5e5e5] bg-[#f9f9f9] p-5 sm:p-6">
                        <dl className="divide-y divide-[#e5e5e5]">
                          {DOSSIER_FIELDS.map((field) => (
                            <div
                              key={field.label}
                              className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                            >
                              <dt className="sm:col-span-4 font-display font-semibold text-[14px] text-[#2b2d42]">
                                {field.label}
                              </dt>
                              <dd
                                dir={field.dir || 'rtl'}
                                className={`sm:col-span-8 text-[15px] text-[#262626] leading-relaxed ${
                                  field.dir === 'ltr'
                                    ? 'text-right font-medium'
                                    : ''
                                }`}
                              >
                                {field.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ) : (
                      /* Standard Prose Section */
                      <div className={`space-y-4.5 text-[#262626] ${proseSizeClass}`}>
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Editorial Pull Quote (centered top/bottom hairline dividers) */}
              <blockquote className="my-12 py-8 px-4 sm:px-8 border-y border-[#d4d4d4] text-center">
                <p className="font-display font-semibold text-[20px] sm:text-[22px] leading-[1.7] text-[#2b2d42] max-w-2xl mx-auto">
                  «{ARTICLE_META.pullQuote}»
                </p>
                <footer className="mt-4 text-[13px] text-[#595959]">
                  من تصور المشروع الروائي «أرصفة الذاكرة» · {ARTICLE_META.category} وأدب
                </footer>
              </blockquote>

              {/* Tags — clean unboxed text separated by typographic dots */}
              <div className="pt-4 pb-6 border-b border-[#e5e5e5] flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[13px] text-[#595959]">
                <span className="font-display font-bold text-[#2b2d42]">
                  الكلمات الدلالية:
                </span>
                {ARTICLE_META.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        showToast(`تم تحديد الكلمة الدلالية: ${tag}`)
                      }
                      className="text-[#2b2d42] hover:text-[#d90429] transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                    {idx < ARTICLE_META.tags.length - 1 && (
                      <span aria-hidden="true" className="text-[#bdbdbd]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {/* Bottom Share Bar */}
              <div className="py-5 flex flex-wrap items-center justify-between gap-4 no-print">
                <span className="text-[13px] text-[#595959]">
                  أعجبك المقال؟ شاركه مع المهتمين بالأدب والرواية العربية.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="px-4 py-2 bg-[#2b2d42] text-white text-[13px] font-medium inline-flex items-center gap-2 hover:bg-[#d90429] transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>نسخ رابط الخبر</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    className={`px-4 py-2 border text-[13px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      bookmarked
                        ? 'bg-[#d90429] border-[#d90429] text-white'
                        : 'border-[#e5e5e5] bg-white text-[#2b2d42] hover:border-[#2b2d42]'
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={bookmarked ? 'currentColor' : 'none'}
                    />
                    <span>{bookmarked ? 'تم الحفظ' : 'حفظ للقراءة'}</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Right Sidebar (hidden when Focus Reading mode is active) */}
            {!focusReading && (
              <div className="lg:col-span-4 min-w-0">
                <ArticleSidebar
                  activeSectionId={activeSectionId}
                  onJumpToSection={handleJumpToSection}
                  onOpenHeadline={handleOpenHeadline}
                />
              </div>
            )}
          </div>

          {/* Related News Strip — authentic Ahl Masr editorial grid */}
          <section
            className="mt-12 pt-8 border-t border-[#e5e5e5] no-print"
            aria-label="اقرأ أيضًا"
          >
            <h2 className="ahl-section-title text-[19px] font-bold text-[#2b2d42] mb-6">
              اقرأ أيضًا على بوابة أهل مصر
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {RELATED_NEWS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenHeadline(item)}
                  className="text-right bg-[#f9f9f9] border border-[#e5e5e5] p-4 hover:bg-[#2b2d42] hover:text-white hover:border-[#2b2d42] transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
                >
                  <div>
                    <span className="block text-[12px] font-semibold text-[#d90429] group-hover:text-[#ffccd5] mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-[14px] font-semibold leading-relaxed text-[#262626] group-hover:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-[12px] text-[#595959] group-hover:text-white/75 tabular-nums">
                    {item.timeAgo}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer onSelectDirectoryItem={handleSelectDirectoryItem} />

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة إلى أعلى المقال"
          className="fixed bottom-5 left-5 z-30 w-11 h-11 bg-[#2b2d42] text-white flex items-center justify-center shadow-md hover:bg-[#d90429] transition-colors cursor-pointer no-print"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Photo Lightbox Modal */}
      {lightboxOpen && !imageError && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex flex-col items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="معاينة الصورة المرفقة"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="إغلاق معاينة الصورة"
            className="absolute top-4 left-4 w-11 h-11 bg-[#2b2d42] text-white flex items-center justify-center hover:bg-[#d90429] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={ARTICLE_META.heroImage}
            alt={ARTICLE_META.heroAlt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[82vh] object-contain"
          />
          <p
            onClick={(e) => e.stopPropagation()}
            className="mt-4 text-center text-[14px] text-white/85 max-w-2xl"
          >
            {ARTICLE_META.heroCaption}
          </p>
        </div>
      )}

      {/* External Headline / Directory Preview Modal */}
      {previewNotice && (
        <div
          className="fixed inset-0 z-50 bg-[#2b2d42]/75 flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="معلومات الرابط"
          onClick={() => setPreviewNotice(null)}
        >
          <div
            className="bg-white max-w-lg w-full border border-[#e5e5e5] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e5e5e5] pb-3 mb-4">
              <span className="font-display text-[13px] font-bold text-[#d90429]">
                {previewNotice.category} · بوابة أهل مصر
              </span>
              <button
                type="button"
                onClick={() => setPreviewNotice(null)}
                aria-label="إغلاق"
                className="text-[#595959] hover:text-[#262626] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="font-display font-bold text-[17px] leading-snug text-[#2b2d42] mb-3">
              {previewNotice.title}
            </h3>
            <p className="text-[14px] text-[#595959] leading-relaxed mb-4">
              هذا العنوان مقتبس من الصفحة الرئيسية لبوابة أهل مصر كجزء من سياق
              العرض الصحفي. يمكنك نسخ الرابط أدناه لفتحه خارجيًا.
            </p>
            <div
              dir="ltr"
              className="bg-[#f5f5f5] border border-[#e5e5e5] px-3 py-2 text-[12px] text-[#404040] break-all mb-5"
            >
              {previewNotice.url}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={async () => {
                  const ok = await handleCopyText(
                    previewNotice.url,
                    'تم نسخ الرابط بنجاح'
                  );
                  if (ok) setCopiedUrl(true);
                }}
                className="px-4 py-2 bg-[#2b2d42] text-white text-[13px] font-medium inline-flex items-center gap-2 hover:bg-[#d90429] transition-colors cursor-pointer"
              >
                {copiedUrl ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedUrl ? 'تم النسخ' : 'نسخ الرابط'}</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewNotice(null)}
                className="px-4 py-2 border border-[#e5e5e5] text-[#262626] text-[13px] font-medium hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#2b2d42] text-white px-4 py-3 text-[13px] font-medium shadow-lg border-b-2 border-[#d90429] no-print"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
