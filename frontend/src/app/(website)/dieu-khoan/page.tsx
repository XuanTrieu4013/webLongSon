import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_INFO } from '@/constants/company';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Điều khoản sử dụng',
  description:
    'Điều khoản sử dụng website chính thức của Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST).',
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Điều khoản sử dụng</span>
          </nav>

          <h1 className="font-display font-bold text-3xl text-navy">
            Điều khoản sử dụng
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-inkBody leading-[1.8]">
            <p>
              Khi truy cập và sử dụng thông tin trên website của{' '}
              <strong>{COMPANY_INFO.fullNameVi}</strong> ({COMPANY_INFO.shortName}, MST:{' '}
              <span className="font-mono">{COMPANY_INFO.taxCode}</span>), người dùng đồng ý tuân
              thủ các điều khoản sử dụng dưới đây.
            </p>
            <h2 className="font-display font-bold text-lg text-navy pt-2">
              1. Quyền sở hữu trí tuệ
            </h2>
            <p>
              Toàn bộ nội dung, tài liệu mô tả giải pháp, hình ảnh và thương hiệu hiển thị
              trên website thuộc quyền sở hữu của LONGSON INVEST hoặc các đối tác được cấp
              phép hợp pháp.
            </p>
            <h2 className="font-display font-bold text-lg text-navy pt-2">
              2. Thông tin dịch vụ &amp; báo giá
            </h2>
            <p>
              Các thông số và mô hình giải pháp trên website mang tính chất giới thiệu tổng
              quan. Phương án kỹ thuật và báo giá chính thức sẽ được xác nhận bằng văn bản
              sau khi khảo sát thực tế.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
