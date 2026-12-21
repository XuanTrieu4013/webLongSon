import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_INFO } from '@/constants/company';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Chính sách bảo mật',
  description:
    'Chính sách bảo mật thông tin khách hàng của Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST).',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">Chính sách bảo mật</span>
          </nav>

          <h1 className="font-display font-bold text-3xl text-navy">
            Chính sách bảo mật thông tin
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-inkBody leading-[1.8]">
            <p>
              <strong>{COMPANY_INFO.fullNameVi}</strong> (MST:{' '}
              <span className="font-mono">{COMPANY_INFO.taxCode}</span>) cam kết bảo vệ tuyệt đối
              thông tin cá nhân và thông tin doanh nghiệp mà khách hàng cung cấp khi truy cập
              website hoặc gửi yêu cầu tư vấn.
            </p>
            <h2 className="font-display font-bold text-lg text-navy pt-2">
              1. Phạm vi thu thập thông tin
            </h2>
            <p>
              Chúng tôi chỉ thu thập các thông tin cần thiết do bạn chủ động cung cấp qua biểu
              mẫu liên hệ như họ tên, đơn vị công tác, email, số điện thoại và nội dung yêu cầu
              tư vấn kỹ thuật.
            </p>
            <h2 className="font-display font-bold text-lg text-navy pt-2">
              2. Mục đích sử dụng
            </h2>
            <p>
              Thông tin được sử dụng duy nhất để liên hệ phản hồi, khảo sát nhu cầu, lập đề
              xuất kỹ thuật và hỗ trợ khách hàng trong quá trình hợp tác. Chúng tôi không mua
              bán hay chia sẻ dữ liệu cho bên thứ ba trái phép.
            </p>
            <h2 className="font-display font-bold text-lg text-navy pt-2">
              3. Liên hệ về quyền riêng tư
            </h2>
            <p>
              Mọi yêu cầu chỉnh sửa hoặc xóa thông tin liên hệ xin gửi về email{' '}
              <a href={COMPANY_INFO.emailHref} className="text-tealBrand font-semibold">
                {COMPANY_INFO.email}
              </a>{' '}
              hoặc hotline <span className="font-mono">{COMPANY_INFO.phone}</span>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
