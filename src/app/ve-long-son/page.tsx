'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { ABOUT_VALUES } from '@/data/content';
import { EDITORIAL_EASE, revealUp } from '@/lib/motion';

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Editorial Mission Hero */}
      <section className="pt-36 pb-20 editorial-grid-bg border-b border-hairline">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-5">
            VỀ CÔNG TY CÔNG NGHỆ LONG SƠN
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.85rem] leading-[1.08] tracking-[-0.025em] text-ink max-w-[900px]">
            Chúng tôi tin công nghệ bền vững nhất là công nghệ{' '}
            <span className="italic text-inkMuted">giải quyết trọn vẹn bài toán thật.</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg leading-[1.8] text-inkMuted max-w-[680px] font-light">
            Long Sơn được thành lập bởi đội ngũ kiến trúc sư hệ thống, kỹ sư dữ liệu và
            chuyên gia trí tuệ nhân tạo với mục tiêu thu hẹp khoảng cách giữa công nghệ AI
            tiên tiến và thực tiễn vận hành của doanh nghiệp Việt Nam.
          </p>
        </div>
      </section>

      {/* Earth-Tone Editorial Statement Block */}
      <section className="py-20 bg-paper">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline">
            <div className="lg:col-span-7 bg-slateBlock text-paper p-10 sm:p-14 flex flex-col justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/65">
                SỨ MỆNH · LONG SƠN
              </span>
              <blockquote className="mt-8 font-serif text-2xl sm:text-3xl md:text-[2.15rem] leading-[1.28] text-paper">
                “Mọi doanh nghiệp đều xứng đáng sở hữu một hạ tầng dữ liệu sạch và hệ thống
                trí tuệ nhân tạo minh bạch, an toàn, phục vụ trực tiếp cho hiệu quả kinh
                doanh thay vì chỉ là những bản trình diễn ngắn hạn.”
              </blockquote>
              <p className="mt-10 font-mono text-xs text-paper/70 tracking-wider">
                BAN LÃNH ĐẠO KỸ THUẬT · LONG SƠN
              </p>
            </div>

            <div className="lg:col-span-5 bg-paperAlt p-10 sm:p-14 flex flex-col justify-between">
              <div className="space-y-8">
                <div className="pb-6 border-b border-hairline">
                  <p className="font-serif text-4xl sm:text-5xl text-ink">40+</p>
                  <p className="mt-2 text-sm text-inkMuted">
                    Kỹ sư AI, Kiến trúc sư Dữ liệu & Chuyên gia Chuyển đổi số chuyên trách
                  </p>
                </div>
                <div className="pb-6 border-b border-hairline">
                  <p className="font-serif text-4xl sm:text-5xl text-ink">100%</p>
                  <p className="mt-2 text-sm text-inkMuted">
                    Dự án bàn giao kèm tài liệu kiến trúc, mã nguồn chuẩn hóa và đào tạo làm chủ
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl text-ink">2 Trung tâm</p>
                  <p className="mt-2 text-sm text-inkMuted">
                    Đội ngũ triển khai trực tiếp tại Hà Nội và TP. Hồ Chí Minh
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Numbered Core Values */}
      <section className="py-20 md:py-28 bg-paperAlt/50 border-t border-hairline">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <motion.div
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="pb-12 border-b border-ink"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle mb-3">
              GIÁ TRỊ CỐT LÕI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Cách đội ngũ Long Sơn làm việc với khách hàng.
            </h2>
          </motion.div>

          <div className="divide-y divide-hairline border-b border-hairline">
            {ABOUT_VALUES.map((val, idx) => (
              <motion.div
                key={val.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
              >
                <div className="md:col-span-2 font-mono text-sm text-terracotta">
                  {val.index}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl text-ink">{val.title}</h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-[15px] leading-[1.75] text-inkMuted">{val.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif text-2xl sm:text-3xl text-ink">
              Sẵn sàng trao đổi về bài toán công nghệ của doanh nghiệp bạn?
            </p>
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 text-sm font-medium hover:bg-obsidianSoft transition-colors w-fit shrink-0"
            >
              <span>Kết nối với Long Sơn</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
