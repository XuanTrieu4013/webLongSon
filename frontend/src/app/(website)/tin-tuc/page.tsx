import type { Metadata } from 'next';
import Link from 'next/link';
import { NEWS_ARTICLES } from '@/constants/news';
import { formatDateVi } from '@/utils/cn';
import { ChevronRightIcon } from '@/components/common/NavIcons';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Tin tức & Kiến thức',
  description:
    'Tin tức công nghệ, góc nhìn kỹ thuật về Trí tuệ Nhân tạo (AI), AI Camera, Giao thông thông minh ITS và An toàn bảo mật từ đội ngũ LONGSON INVEST.',
};

export default function NewsPage() {
  return (
    <>
      <section className="tech-grid-bg py-14 md:py-18 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Tin tức</span>
          </nav>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.32] md:text-[2.6rem]/[1.34] text-navy max-w-3xl tracking-[-0.015em]">
            Tin tức &amp; Góc nhìn Kỹ thuật
          </h1>

          <p className="text-base text-inkMuted leading-[1.7] max-w-2xl">
            Chia sẻ kinh nghiệm triển khai hạ tầng số, ứng dụng AI On-Premise, hệ thống
            giám sát thông minh và phòng thủ an ninh mạng cho doanh nghiệp Việt Nam.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <h2 className="font-display font-bold text-lg text-navy leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed">{article.summary}</p>
              </div>

              <div className="pt-3 border-t border-iceBorder">
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className="group inline-flex items-center gap-1 text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
                >
                  <span>Đọc bài viết</span>
                  <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
