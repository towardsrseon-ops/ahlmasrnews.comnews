import {
  ARTICLE_SECTIONS,
  AhlMasrHeadline,
  MOST_READ_HEADLINES,
} from '../data/articleData';

interface ArticleSidebarProps {
  activeSectionId: string;
  onJumpToSection: (id: string) => void;
  onOpenHeadline: (item: AhlMasrHeadline) => void;
}

export function ArticleSidebar({
  activeSectionId,
  onJumpToSection,
  onOpenHeadline,
}: ArticleSidebarProps) {
  const tocItems = ARTICLE_SECTIONS.filter((s) => Boolean(s.heading));

  return (
    <aside className="space-y-8 no-print" aria-label="القائمة الجانبية">
      {/* Author Quick Profile Box */}
      <section className="bg-[#f9f9f9] border border-[#e5e5e5] p-5">
        <h2 className="ahl-section-title text-[16px] font-bold text-[#2b2d42] mb-4">
          ملف الكاتب والمشروع
        </h2>
        <dl className="divide-y divide-[#e5e5e5] text-[14px]">
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-[#595959] shrink-0">الكاتب</dt>
            <dd className="font-semibold text-[#262626] text-left">
              سجاد حسن شمير الغياض
            </dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-[#595959] shrink-0">الميلاد</dt>
            <dd className="text-[#262626] tabular-nums">24 سبتمبر 1997</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-[#595959] shrink-0">المشروع</dt>
            <dd className="font-semibold text-[#d90429]">«أرصفة الذاكرة»</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-[#595959] shrink-0">عدد الفصول</dt>
            <dd className="text-[#262626] tabular-nums">20 فصلًا مقترحًا</dd>
          </div>
          <div className="pt-2.5 flex justify-between gap-3">
            <dt className="text-[#595959] shrink-0">المجال</dt>
            <dd className="text-[#262626]">الكتابة والأدب</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => onJumpToSection('dossier')}
          className="mt-4 w-full py-2.5 px-4 bg-[#2b2d42] text-white text-[13px] font-medium hover:bg-[#d90429] transition-colors cursor-pointer"
        >
          الانتقال إلى البطاقة التعريفية الكاملة
        </button>
      </section>

      {/* Most Read — authentic Ahl Masr section */}
      <section>
        <h2 className="ahl-section-title text-[16px] font-bold text-[#2b2d42] mb-4">
          الأكثر قراءة الآن
        </h2>
        <div className="divide-y divide-[#e5e5e5]">
          {MOST_READ_HEADLINES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenHeadline(item)}
              className="w-full py-3.5 text-right flex items-start gap-3 group cursor-pointer"
            >
              <span className="font-display font-bold text-[18px] leading-none text-[#d90429] tabular-nums shrink-0 w-6 pt-0.5">
                {item.rank}
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] font-semibold leading-snug text-[#262626] group-hover:text-[#d90429] transition-colors">
                  {item.title}
                </h3>
                <div className="mt-1.5 text-[12px] text-[#595959] flex items-center gap-1.5">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.timeAgo}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Sticky Table of Contents for long-form navigation */}
      <section className="lg:sticky lg:top-24 border-t border-[#e5e5e5] pt-6">
        <h2 className="ahl-section-title text-[15px] font-bold text-[#2b2d42] mb-3">
          محاور المقال
        </h2>
        <nav aria-label="فهرس محاور المقال" className="max-h-[420px] overflow-y-auto pl-1">
          <ol className="space-y-1">
            {tocItems.map((sec, idx) => {
              const isActive = activeSectionId === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(sec.id)}
                    className={`w-full text-right px-2.5 py-2 text-[13px] leading-snug transition-colors flex items-baseline gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#2b2d42] text-white font-medium'
                        : 'text-[#404040] hover:bg-[#f5f5f5] hover:text-[#d90429]'
                    }`}
                  >
                    <span
                      className={`text-[11px] tabular-nums shrink-0 ${
                        isActive ? 'text-white/75' : 'text-[#737373]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{sec.heading}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </section>
    </aside>
  );
}
