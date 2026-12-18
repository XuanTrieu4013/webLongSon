import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { CORE_SERVICES, DEPLOYMENT_MODELS } from '@/data/content';

export const metadata: Metadata = {
  title: 'Lĩnh vực & Giải pháp',
  description:
    '6 lĩnh vực trọng tâm của LONGSON INVEST: Phần mềm & AI, Máy chủ & Mạng doanh nghiệp, Chuyển đổi số, Camera IP/AI, Giao thông thông minh ITS và An toàn bảo mật hệ thống.',
};

export default function SolutionsPage() {
  return (
    <PageTransition>
      {/* Breadcrumb & Hero + Quick Jump Anchors */}
      <section className="tech-grid-bg py-16 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Lĩnh vực &amp; Giải pháp</span>
          </nav>

          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.75rem] text-navy leading-[1.16] max-w-3xl tracking-[-0.02em]">
            6 Lĩnh vực Trọng tâm &amp; Giải pháp Công nghệ Cốt lõi
          </h1>

          <p className="text-base text-inkMuted leading-[1.7] max-w-2xl">
            Mỗi giải pháp được thiết kế theo kiến trúc mô-đun để doanh nghiệp và tổ chức
            dễ dàng triển khai từng hạng mục hoặc tích hợp tổng thể thành một hệ thống
            vận hành thống nhất.
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CORE_SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="bg-ice hover:bg-iceHover border border-iceBorder text-navy text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
              >
                {svc.num} · {svc.shortLabel}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Detailed Solution Cards */}
      <section className="bg-white py-16 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          {CORE_SERVICES.map((svc) => (
            <article
              key={svc.id}
              id={svc.id}
              className="scroll-mt-24 border border-borderLine rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold bg-navyBtn text-white px-2.5 py-1 rounded-md">
                    {svc.num}
                  </span>
                  <span className="font-mono text-xs font-semibold text-tealBrand">
                    {svc.code}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-navy leading-snug">
                  {svc.title}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed">{svc.summary}</p>
              </div>

              <div className="lg:col-span-7 space-y-4 lg:border-l lg:border-iceHover lg:pl-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-tealBrand">
                  Hạng mục triển khai chính
                </p>
                <ul className="space-y-2.5 text-sm text-inkBody">
                  {svc.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-tealBrand font-bold mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-iceHover flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-ice text-navy text-xs font-medium px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/lien-he"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
                  >
                    <span>Nhận tư vấn mục này</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Deployment Models */}
      <section className="bg-ice py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              MÔ HÌNH TRIỂN KHAI HẠ TẦNG
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mt-1">
              Linh hoạt theo yêu cầu bảo mật của tổ chức
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DEPLOYMENT_MODELS.map((model) => (
              <div
                key={model.code}
                className="bg-white border border-borderLine rounded-2xl p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-bold text-tealBrand">
                  {model.code}
                </span>
                <h3 className="font-display font-bold text-lg text-navy">
                  {model.title}
                </h3>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
