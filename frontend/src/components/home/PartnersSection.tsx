import Image from 'next/image';
import { FEATURED_CLIENTS } from '@/constants/clients';

export function PartnersSection() {
  return (
    <section className="bg-ice py-16 md:py-20 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
            KHÁCH HÀNG TIÊU BIỂU
          </p>
          <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] text-navy tracking-[-0.015em]">
            Đơn vị &amp; tổ chức tin tưởng đồng hành
          </h2>
          <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
            Đồng hành triển khai hạ tầng số, hệ thống thông tin và giải pháp công nghệ cùng
            các cơ quan, địa phương và tổ chức trên toàn quốc.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {FEATURED_CLIENTS.map((client) => (
            <div
              key={client.id}
              className="bg-white border border-iceBorder hover:border-tealBrand rounded-2xl p-5 flex flex-col items-center justify-between gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
              <p className="text-xs sm:text-[13px] font-semibold text-navy text-center leading-snug">
                {client.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
