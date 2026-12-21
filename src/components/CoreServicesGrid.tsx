'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CORE_SERVICES } from '@/data/content';
import { fadeUp, staggerGrid } from '@/lib/motion';
import { ChevronRightIcon } from './NavIcons';

export function CoreServicesGrid() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
              LĨNH VỰC TRỌNG TÂM
            </p>
            <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] md:text-[2.15rem]/[1.3] text-navy mt-1.5 tracking-[-0.015em]">
              6 Giải pháp Công nghệ &amp; Hạ tầng Cốt lõi
            </h2>
          </div>
          <Link
            href="/giai-phap"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-tealBrand border border-tealBrand hover:bg-ice px-4 py-2.5 rounded-xl transition-all active:scale-[0.97] w-fit shrink-0"
          >
            <span>Xem tổng quan giải pháp</span>
            <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {CORE_SERVICES.map((svc) => (
            <motion.article
              key={svc.id}
              variants={fadeUp}
              className="bg-white border border-borderLine hover:border-tealBrand rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors duration-200 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block font-mono text-xs font-bold bg-ice text-navy px-2.5 py-1 rounded-md">
                    {svc.num}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-inkMuted">
                    {svc.code}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-navy leading-snug">
                  {svc.title}
                </h3>

                <p className="text-sm text-inkMuted leading-relaxed">{svc.summary}</p>

                <ul className="space-y-1.5 pt-1 text-[13px] text-inkMuted">
                  {svc.bullets.slice(0, 2).map((b) => (
                    <li key={b} className="flex items-start gap-2 leading-snug">
                      <span className="text-tealBrand font-bold mt-0.5">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-iceHover">
                <Link
                  href={`/giai-phap/${svc.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-tealBrand group-hover:text-navy transition-colors"
                >
                  <span>Tìm hiểu thêm</span>
                  <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
