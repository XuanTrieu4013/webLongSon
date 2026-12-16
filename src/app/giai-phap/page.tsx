'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { SOLUTIONS, INFRA_SPECS } from '@/data/content';
import { EDITORIAL_EASE, revealUp } from '@/lib/motion';

const DEPLOYMENT_MODELS = [
  {
    code: 'MODEL · A',
    name: 'On-Premise (Tại hạ tầng nội bộ)',
    bestFor: 'Ngân hàng, Tập đoàn sản xuất, Cơ quan nhà nước có dữ liệu tuyệt mật',
    control: 'Toàn quyền vật lý & mạng nội bộ (Air-gapped)',
    timeline: '8 – 12 tuần',
  },
  {
    code: 'MODEL · B',
    name: 'Private Cloud (Đám mây riêng biệt)',
    bestFor: 'Doanh nghiệp đa chi nhánh cần mở rộng nhanh & truy cập phân tán',
    control: 'Cụm máy chủ biệt lập, mã hóa riêng theo từng doanh nghiệp',
    timeline: '6 – 10 tuần',
  },
  {
    code: 'MODEL · C',
    name: 'Hybrid Architecture (Kết hợp)',
    bestFor: 'Doanh nghiệp giữ dữ liệu lõi tại chỗ và mở rộng ứng dụng biên trên Cloud',
    control: 'Phân tách dữ liệu nhạy cảm & lớp xử lý linh hoạt',
    timeline: '8 – 14 tuần',
  },
];

export default function SolutionsPage() {
  return (
    <PageTransition>
      {/* Editorial Page Header */}
      <section className="pt-36 pb-20 editorial-grid-bg border-b border-hairline">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-5">
            LONG SƠN · HỆ THỐNG GIẢI PHÁP (/0.1 — /0.4)
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.75rem] leading-[1.08] tracking-[-0.025em] text-ink max-w-[860px]">
            Thiết kế giải pháp công nghệ theo{' '}
            <span className="italic text-inkMuted">bài toán lõi của từng doanh nghiệp.</span>
          </h1>
          <p className="mt-7 text-base sm:text-lg leading-[1.75] text-inkMuted max-w-[660px] font-light">
            Từ số hóa quy trình nền tảng đến triển khai các mô hình Trí tuệ Nhân tạo chuyên
            biệt, mọi hạng mục tại Long Sơn đều hướng tới khả năng tích hợp thực tế, đo
            lường hiệu quả và làm chủ dài hạn.
          </p>
        </div>
      </section>

      {/* Detailed 4 Pillars */}
      <section className="py-20 md:py-28 bg-paper">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 space-y-20">
          {SOLUTIONS.map((sol) => (
            <motion.article
              key={sol.id}
              id={sol.id}
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="scroll-mt-28 border-t border-ink pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-sm text-terracotta font-medium">
                    {sol.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inkSubtle">
                    {sol.code}
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-ink">
                  {sol.title}
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.75] text-inkMuted">
                  {sol.details}
                </p>

                <div className="mt-8 p-6 bg-paperAlt border border-hairline inline-block min-w-[260px]">
                  <p className="font-serif text-4xl text-ink">{sol.metricValue}</p>
                  <p className="mt-1.5 text-xs text-inkMuted">{sol.metricLabel}</p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-8 lg:border-l lg:border-hairline">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-inkSubtle pb-3 border-b border-hairline mb-5">
                    NĂNG LỰC TRIỂN KHAI
                  </p>
                  <ul className="space-y-4">
                    {sol.capabilities.map((cap, idx) => (
                      <li key={cap} className="flex items-start gap-3 text-sm text-ink leading-relaxed">
                        <span className="font-mono text-[11px] text-terracotta mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-inkSubtle pb-3 border-b border-hairline mb-5">
                    SẢN PHẨM BÀN GIAO
                  </p>
                  <ul className="space-y-4">
                    {sol.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-3 text-sm text-inkMuted leading-relaxed">
                        <span className="font-mono text-xs text-ink mt-0.5">—</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-hairline">
                    <Link
                      href="/lien-he"
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink hover:text-terracotta transition-colors"
                    >
                      <span>Đặt lịch demo {sol.code}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Deployment Architecture Comparison Table */}
      <section className="py-24 bg-paperAlt/60 border-t border-hairline">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="pb-12 border-b border-ink">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle mb-3">
              MÔ HÌNH TRIỂN KHAI HẠ TẦNG
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Linh hoạt theo chuẩn bảo mật của tổ chức.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-x border-b border-hairline bg-paper">
            {DEPLOYMENT_MODELS.map((model, idx) => (
              <motion.div
                key={model.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                className="p-8 border-b md:border-b-0 md:border-r last:border-r-0 border-hairline flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] text-terracotta tracking-[0.14em]">
                    {model.code}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-ink">{model.name}</h3>
                  <div className="mt-6 space-y-4 text-sm">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-inkSubtle">
                        PHÙ HỢP VỚI
                      </p>
                      <p className="mt-1 text-inkMuted leading-relaxed">{model.bestFor}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-inkSubtle">
                        KIỂM SOÁT DỮ LIỆU
                      </p>
                      <p className="mt-1 text-ink leading-relaxed">{model.control}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-hairline flex items-center justify-between font-mono text-xs">
                  <span className="text-inkSubtle">THỜI GIAN DỰ KIẾN</span>
                  <span className="text-ink font-medium">{model.timeline}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Security Specs Summary */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INFRA_SPECS.map((spec) => (
              <div key={spec.code} className="bg-paper border border-hairline p-6">
                <span className="font-mono text-[10.5px] text-inkSubtle">{spec.code}</span>
                <p className="mt-2 font-medium text-sm text-ink">{spec.value}</p>
                <p className="mt-2 text-xs text-inkMuted leading-relaxed">{spec.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
