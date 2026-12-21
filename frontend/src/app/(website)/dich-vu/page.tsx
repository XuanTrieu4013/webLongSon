import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ServicesAccordion,
  type ServiceAccordionItem,
} from '@/components/services/ServicesAccordion';
import { CORE_SERVICES, DEPLOYMENT_MODELS } from '@/constants/services';

export const dynamic = 'force-static';

const ACCORDION_ITEMS: ServiceAccordionItem[] = CORE_SERVICES.map(
  ({ id, num, code, title, summary, image, bullets, tags }) => ({
    id,
    num,
    code,
    title,
    summary,
    image,
    bullets,
    tags,
  })
);

export const metadata: Metadata = {
  title: 'Dịch vụ & Giải pháp',
  description:
    '6 lĩnh vực trọng tâm của LONGSON INVEST: Phần mềm & AI, Máy chủ & Mạng doanh nghiệp, Chuyển đổi số, Camera IP/AI, Giao thông thông minh ITS và An toàn bảo mật hệ thống.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="tech-grid-bg py-14 md:py-18 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Dịch vụ</span>
          </nav>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.32] md:text-[2.6rem]/[1.34] text-navy max-w-3xl tracking-[-0.015em]">
            6 Dịch vụ &amp; Giải pháp Công nghệ Cốt lõi
          </h1>

          <p className="text-base text-inkMuted leading-[1.7] max-w-2xl">
            Chọn từng dịch vụ bên dưới để xem nhanh hạng mục triển khai hoặc mở trang chi
            tiết đầy đủ cho từng lĩnh vực của LONGSON INVEST.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ServicesAccordion items={ACCORDION_ITEMS} />
        </div>
      </section>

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
    </>
  );
}
