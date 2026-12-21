import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { ContactSection } from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Liên hệ',
  description:
    'Liên hệ Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST) tại 556 Trần Khát Chân, Hà Nội — Hotline 0966.27.68.68.',
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="tech-grid-bg py-14 md:py-18 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Liên hệ</span>
          </nav>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.32] md:text-[2.6rem]/[1.34] text-navy max-w-3xl tracking-[-0.015em]">
            Kết nối cùng đội ngũ kỹ sư Long Sơn
          </h1>

          <p className="text-base text-inkMuted leading-[1.7] max-w-2xl">
            Để lại thông tin nhu cầu của bạn, chúng tôi sẽ liên hệ khảo sát và đề xuất
            phương án kỹ thuật phù hợp trong vòng 24 giờ làm việc.
          </p>
        </div>
      </section>

      <ContactSection />
    </PageTransition>
  );
}
