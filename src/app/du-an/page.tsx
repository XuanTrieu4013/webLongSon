import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { ProjectsSection } from '@/components/ProjectsSection';

export const metadata: Metadata = {
  title: 'Dự án tiêu biểu',
  description:
    'Các bài toán và mô hình triển khai thực tế của LONGSON INVEST trong lĩnh vực AI, Hạ tầng mạng, AI Camera, Giao thông thông minh ITS và An toàn bảo mật.',
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <section className="tech-grid-bg py-16 md:py-20 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Dự án tiêu biểu</span>
          </nav>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.32] md:text-[2.6rem]/[1.34] text-navy max-w-3xl tracking-[-0.015em]">
            Các bài toán &amp; mô hình triển khai thực tế
          </h1>

          <p className="text-base text-inkMuted leading-[1.7] max-w-2xl">
            Lọc nhanh theo từng nhóm giải pháp để xem cách LONGSON INVEST thiết kế kiến
            trúc, cung cấp hạ tầng và bàn giao hệ thống vận hành ổn định.
          </p>
        </div>
      </section>

      <ProjectsSection bgVariant="ice" hideHeader />
    </PageTransition>
  );
}
