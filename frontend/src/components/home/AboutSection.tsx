import Link from 'next/link';
import { ABOUT_PILLARS } from '@/constants/about';
import { ChevronRightIcon } from '@/components/common/NavIcons';

export function AboutSection() {
  return (
    <section className="bg-ice py-16 md:py-24 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              GIỚI THIỆU VỀ LONGSON INVEST
            </p>
            <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] md:text-[2.15rem]/[1.3] text-navy mt-1.5 tracking-[-0.015em]">
              Kết hợp năng lực Công nghệ lõi &amp; Triển khai Hạ tầng thực tế
            </h2>
            <p className="text-sm sm:text-base text-inkMuted mt-3 leading-relaxed">
              Đồng hành cùng doanh nghiệp và tổ chức từ khâu tư vấn kiến trúc, cung cấp
              thiết bị, thi công hạ tầng mạng – camera đến phát triển phần mềm và trí tuệ
              nhân tạo.
            </p>
          </div>
          <Link
            href="/gioi-thieu"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-tealBrand hover:text-navy transition-colors shrink-0"
          >
            <span>Tìm hiểu về Long Sơn</span>
            <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ABOUT_PILLARS.map((item) => (
            <div
              key={item.code}
              className="bg-white border border-borderLine rounded-2xl p-6 space-y-2.5"
            >
              <span className="font-mono text-xs font-bold text-tealBrand">
                {item.code}
              </span>
              <h3 className="font-display font-bold text-base text-navy">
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
  );
}
