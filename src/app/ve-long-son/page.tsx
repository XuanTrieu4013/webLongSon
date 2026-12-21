import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { ChevronRightIcon } from '@/components/NavIcons';
import { ABOUT_PILLARS, ABOUT_PRINCIPLES, COMPANY_INFO } from '@/data/content';

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description:
    'Giới thiệu về Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST) — tầm nhìn, sứ mệnh và nguyên tắc triển khai công nghệ.',
};

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Breadcrumb & Hero */}
      <section className="tech-grid-bg py-16 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Giới thiệu</span>
          </nav>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.32] md:text-[2.6rem]/[1.34] text-navy max-w-3xl tracking-[-0.015em]">
            Đối tác công nghệ đồng hành xây dựng hạ tầng số và trí tuệ nhân tạo bền vững.
          </h1>

          <p className="text-base sm:text-[17px] text-inkMuted leading-[1.7] max-w-2xl">
            {COMPANY_INFO.fullNameVi} ({COMPANY_INFO.shortName}) hoạt động từ năm{' '}
            {COMPANY_INFO.foundedYear} tại Hà Nội, tập trung cung cấp giải pháp đồng bộ
            giữa hạ tầng thiết bị CNTT, hệ thống an ninh – giao thông thông minh và phần
            mềm AI cho doanh nghiệp và tổ chức.
          </p>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="bg-ice py-16 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              ĐỊNH HƯỚNG PHÁT TRIỂN
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mt-1">
              Tầm nhìn · Sứ mệnh · Giá trị cốt lõi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ABOUT_PILLARS.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-borderLine rounded-2xl p-6 sm:p-7 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-tealBrand">
                  {item.code}
                </span>
                <h3 className="font-display font-bold text-lg text-navy">
                  {item.title}
                </h3>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Engineering Principles */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              NĂNG LỰC &amp; CAM KẾT
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mt-1">
              4 Nguyên tắc triển khai của đội ngũ kỹ sư Long Sơn
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ABOUT_PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="border border-borderLine rounded-2xl p-6 flex items-start gap-4"
              >
                <span className="font-mono text-sm font-bold bg-ice text-tealBrand px-2.5 py-1 rounded-md shrink-0">
                  {item.num}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-base text-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-inkMuted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="bg-ice border border-iceBorder rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-navy">
                Cần tư vấn giải pháp công nghệ hoặc hạ tầng cho đơn vị của bạn?
              </h3>
              <p className="text-sm text-inkMuted mt-1">
                Liên hệ trực tiếp {COMPANY_INFO.phone} hoặc gửi yêu cầu để nhận phản hồi trong 24 giờ.
              </p>
            </div>
            <Link
              href="/lien-he"
              className="group inline-flex items-center justify-center gap-1.5 bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.97] shrink-0"
            >
              <span>Liên hệ ngay</span>
              <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
