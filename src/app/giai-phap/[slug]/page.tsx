import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageTransition } from '@/components/PageTransition';
import { ChevronRightIcon } from '@/components/NavIcons';
import { COMPANY_INFO, CORE_SERVICES } from '@/data/content';

export function generateStaticParams() {
  return CORE_SERVICES.map((svc) => ({ slug: svc.id }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = CORE_SERVICES.find((s) => s.id === params.slug);
  if (!service) return { title: 'Dịch vụ' };
  return {
    title: service.shortLabel,
    description: service.summary,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = CORE_SERVICES.find((s) => s.id === params.slug);
  if (!service) notFound();

  const otherServices = CORE_SERVICES.filter((s) => s.id !== service.id);

  return (
    <PageTransition>
      {/* 1. Breadcrumb & Hero with Nano Banana Visual */}
      <section className="tech-grid-bg py-14 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <Link href="/giai-phap" className="hover:text-navy">
              Lĩnh vực &amp; Giải pháp
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">{service.shortLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2.5 bg-ice border border-iceBorder px-3.5 py-1.5 rounded-full">
                <span className="font-mono text-xs font-bold text-navy">{service.num}</span>
                <span className="font-mono text-xs font-semibold text-tealBrand">
                  {service.code}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.34] text-navy tracking-[-0.015em]">
                {service.title}
              </h1>

              <p className="text-base text-inkMuted leading-[1.72]">{service.overview}</p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/lien-he"
                  className="group inline-flex items-center gap-1.5 bg-amberAccent hover:bg-amberHover text-navy font-bold text-sm px-6 py-3.5 rounded-xl transition-all active:scale-[0.97]"
                >
                  <span>Nhận tư vấn dịch vụ này</span>
                  <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors font-mono"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-borderLine rounded-2xl p-3 shadow-sm">
                <div className="overflow-hidden rounded-xl aspect-[16/10] bg-navy">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scope & 3 Core Benefits (Ice-Blue #ECF4FF) */}
      <section className="bg-ice py-16 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Scope Bullets */}
          <div className="bg-white border border-borderLine rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
                PHẠM VI TRIỂN KHAI
              </p>
              <h2 className="font-display font-bold text-2xl text-navy mt-1">
                Hạng mục triển khai chính
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.bullets.map((bullet, idx) => (
                <div
                  key={bullet}
                  className="bg-pageBase border border-iceBorder rounded-xl p-4 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-tealBrand bg-white border border-iceBorder px-2 py-0.5 rounded-md shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-inkBody leading-relaxed">{bullet}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Benefits */}
          <div className="space-y-6">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
                GIÁ TRỊ MANG LẠI
              </p>
              <h2 className="font-display font-bold text-2xl text-navy mt-1">
                Lợi ích trực tiếp cho đơn vị vận hành
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.benefits.map((b, idx) => (
                <div
                  key={b.title}
                  className="bg-white border border-borderLine rounded-2xl p-6 space-y-2.5"
                >
                  <span className="font-mono text-xs font-bold text-tealBrand">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-base text-navy">
                    {b.title}
                  </h3>
                  <p className="text-sm text-inkMuted leading-relaxed">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tech Stack + Switch to 5 Other Services (White) */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Tech Tags */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-iceHover">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
                CÔNG NGHỆ &amp; HỆ THỐNG LIÊN QUAN
              </p>
              <h2 className="font-display font-bold text-xl text-navy mt-1">
                Nền tảng ứng dụng trong giải pháp
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-ice border border-iceBorder text-navy text-xs font-semibold px-3.5 py-2 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Other 5 Services */}
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display font-bold text-xl text-navy">
                Khám phá 5 dịch vụ khác của LONGSON INVEST
              </h2>
              <Link
                href="/giai-phap"
                className="group inline-flex items-center gap-1 text-xs font-semibold text-tealBrand hover:text-navy"
              >
                <span>Tất cả 6 dịch vụ</span>
                <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  href={`/giai-phap/${other.id}`}
                  className="border border-borderLine hover:border-tealBrand rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors group"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-xs font-bold text-tealBrand">
                      {other.num}
                    </span>
                    <p className="font-display font-bold text-sm text-navy group-hover:text-tealBrand transition-colors leading-snug">
                      {other.shortLabel}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-tealBrand">
                    <span>Xem</span>
                    <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
