import Link from 'next/link';
import { NEWS_ARTICLES } from '@/constants/news';
import { formatDateVi } from '@/utils/cn';
import { ChevronRightIcon } from '@/components/common/NavIcons';

export function NewsSection() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              TIN TỨC &amp; GÓC NHÌN KỸ THUẬT
            </p>
            <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] text-navy mt-1.5 tracking-[-0.015em]">
              Cập nhật công nghệ &amp; giải pháp triển khai
            </h2>
          </div>
          <Link
            href="/tin-tuc"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-tealBrand hover:text-navy transition-colors shrink-0"
          >
            <span>Xem tất cả bài viết</span>
            <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {NEWS_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-pageBase border border-borderLine hover:border-tealBrand rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="bg-ice text-tealBrand font-semibold px-2.5 py-1 rounded-md">
                    {article.category}
                  </span>
                  <time className="font-mono text-inkMuted">
                    {formatDateVi(article.date)}
                  </time>
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-navy leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-inkMuted leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-iceBorder">
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className="group inline-flex items-center gap-1 text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
                >
                  <span>Đọc chi tiết</span>
                  <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
