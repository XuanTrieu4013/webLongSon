import type { Metadata } from 'next';
import Link from 'next/link';
import { AISolutionsSection } from '@/components/home/AISolutionsSection';
import { AIInnovationLab } from '@/components/home/AIInnovationLab';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Giải pháp AI',
  description:
    'Hệ sinh thái giải pháp Trí tuệ Nhân tạo (AI) của LONGSON INVEST: Enterprise RAG, OCR tiếng Việt, AI Camera / ANPR và Giao thông Thông minh ITS.',
};

export default function AISolutionsPage() {
  return (
    <>
      <section className="tech-grid-bg py-14 md:py-18 border-b border-borderLine">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Giải pháp AI</span>
          </nav>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.32] md:text-[2.6rem]/[1.34] text-navy max-w-3xl tracking-[-0.015em]">
            Hệ sinh thái Trí tuệ Nhân tạo (AI) cho Doanh nghiệp &amp; Đô thị
          </h1>

          <p className="text-base text-inkMuted leading-[1.7] max-w-2xl">
            Kết hợp năng lực phát triển mô hình ngôn ngữ (LLM / RAG), OCR tiếng Việt và thị
            giác máy tính (AI Camera, ITS) triển khai an toàn trên hạ tầng nội bộ.
          </p>
        </div>
      </section>

      <AISolutionsSection />
      <AIInnovationLab />
    </>
  );
}
