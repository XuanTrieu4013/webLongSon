import Link from 'next/link';
import { AI_CAPABILITIES } from '@/constants/services';
import { ChevronRightIcon } from '@/components/common/NavIcons';

export function AISolutionsSection() {
  return (
    <section className="bg-ice py-16 md:py-24 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              GIẢI PHÁP TRÍ TUỆ NHÂN TẠO
            </p>
            <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] md:text-[2.15rem]/[1.3] text-navy mt-1.5 tracking-[-0.015em]">
              Ứng dụng AI thực chiến từ dữ liệu đến thị giác máy tính
            </h2>
          </div>
          <Link
            href="/giai-phap-ai"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-tealBrand hover:text-navy transition-colors shrink-0"
          >
            <span>Khám phá hệ sinh thái AI</span>
            <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {AI_CAPABILITIES.map((cap) => (
            <div
              key={cap.code}
              className="bg-white border border-borderLine rounded-2xl p-6 space-y-3"
            >
              <span className="font-mono text-xs font-bold text-tealBrand">
                {cap.code}
              </span>
              <h3 className="font-display font-bold text-lg text-navy">{cap.title}</h3>
              <p className="text-sm text-inkMuted leading-relaxed">{cap.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-ice text-navy text-xs font-medium px-2.5 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
