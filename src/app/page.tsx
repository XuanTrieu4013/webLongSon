import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { HeroInteractive } from '@/components/HeroInteractive';
import { TrustStrip } from '@/components/TrustStrip';
import { SolutionsIndex } from '@/components/SolutionsIndex';
import { EditorialCarousel } from '@/components/EditorialCarousel';
import { IndustryShowcase } from '@/components/IndustryShowcase';
import { RoadmapTimeline } from '@/components/RoadmapTimeline';
import { INFRA_SPECS } from '@/data/content';

export default function HomePage() {
  return (
    <PageTransition>
      <HeroInteractive />
      <TrustStrip />
      <SolutionsIndex />
      <EditorialCarousel />
      <IndustryShowcase />
      <RoadmapTimeline />

      {/* Technical Infrastructure Spec Sheet */}
      <section className="py-24 md:py-32 bg-paper">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-ink">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle">
                CHUẨN HẠ TẦNG & BẢO MẬT
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-ink">
                Được thiết kế cho yêu cầu bảo mật khắt khe của{' '}
                <span className="italic text-inkMuted">doanh nghiệp và tổ chức lớn.</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-hairline">
            {INFRA_SPECS.map((spec, idx) => (
              <div
                key={spec.code}
                className={`py-10 ${
                  idx % 2 === 0 ? 'md:pr-12 md:border-r md:border-hairline' : 'md:pl-12'
                } ${idx < 2 ? 'border-b border-hairline' : ''}`}
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-inkSubtle">
                  {spec.code}
                </span>
                <p className="mt-3 text-sm text-inkMuted">{spec.label}</p>
                <p className="mt-2 font-serif text-2xl sm:text-3xl text-ink">{spec.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-inkMuted max-w-[460px]">
                  {spec.note}
                </p>
              </div>
            ))}
          </div>

          {/* Architectural Split CTA Band */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 border border-ink">
            <div className="p-10 sm:p-14 bg-paper flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                  TRAO ĐỔI TRỰC TIẾP VỚI KIẾN TRÚC SƯ
                </span>
                <h3 className="mt-5 font-serif text-3xl sm:text-4xl leading-[1.15] text-ink">
                  Đặt lịch khảo sát & tư vấn lộ trình chuyển đổi số.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-inkMuted max-w-[420px]">
                  Nhận đánh giá sơ bộ về dữ liệu, mức độ sẵn sàng ứng dụng AI và phương án
                  triển khai phù hợp với ngân sách doanh nghiệp.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  href="/lien-he"
                  className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 text-sm font-medium hover:bg-obsidianSoft transition-colors group"
                >
                  <span>Đặt lịch tư vấn ngay</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>

            <div className="p-10 sm:p-14 bg-paperAlt border-t md:border-t-0 md:border-l border-ink flex flex-col justify-between dot-grid-subtle">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                  HỒ SƠ NĂNG LỰC LONG SƠN
                </span>
                <h3 className="mt-5 font-serif text-3xl sm:text-4xl leading-[1.15] text-ink">
                  Tìm hiểu sâu hơn về đội ngũ và các dự án đã triển khai.
                </h3>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/du-an"
                  className="inline-flex items-center gap-2.5 bg-paper text-ink border border-ink px-6 py-3.5 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
                >
                  <span>Xem Dự án tiêu biểu</span>
                  <span>↗</span>
                </Link>
                <Link
                  href="/ve-long-son"
                  className="inline-flex items-center gap-2.5 bg-transparent text-ink border border-ink/30 hover:border-ink px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  <span>Về Long Sơn</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
