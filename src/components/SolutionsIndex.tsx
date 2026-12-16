'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SOLUTIONS } from '@/data/content';
import { EDITORIAL_EASE, revealUp } from '@/lib/motion';

export function SolutionsIndex() {
  const [activeIndex, setActiveIndex] = useState<string>(SOLUTIONS[0].index);

  return (
    <section id="giai-phap" className="py-24 md:py-32 bg-paper">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-ink"
        >
          <div className="lg:col-span-4 flex flex-col justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle">
              HỆ THỐNG GIẢI PHÁP · INDEX
            </p>
            <Link
              href="/giai-phap"
              className="hidden lg:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink hover:text-terracotta transition-colors mt-6 w-fit"
            >
              <span>Xem trang Giải pháp chi tiết</span>
              <span>↗</span>
            </Link>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-ink">
              Bốn trụ cột công nghệ tạo nên{' '}
              <span className="italic text-inkMuted">năng lực vận hành số toàn diện.</span>
            </h2>
          </div>
        </motion.div>

        {/* Swiss Index Directory — Zero Generic Icons */}
        <div className="divide-y divide-hairline border-b border-hairline">
          {SOLUTIONS.map((item) => {
            const isOpen = activeIndex === item.index;
            return (
              <div key={item.index} className="group">
                <button
                  type="button"
                  onClick={() => setActiveIndex(item.index)}
                  className="w-full text-left py-8 md:py-10 grid grid-cols-12 gap-4 items-baseline transition-colors duration-300 hover:bg-paperAlt/55 px-2 -mx-2"
                  aria-expanded={isOpen}
                >
                  <div className="col-span-10 md:col-span-5 pr-4">
                    <span className="block font-mono text-[11px] tracking-[0.15em] text-inkSubtle mb-2">
                      {item.code}
                    </span>
                    <h3
                      className={`font-serif text-2xl sm:text-3xl md:text-[2rem] leading-tight transition-colors duration-300 ${
                        isOpen ? 'text-ink' : 'text-ink/75 group-hover:text-ink'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <div className="hidden md:block md:col-span-5 pr-6">
                    <p className="text-sm leading-relaxed text-inkMuted">{item.summary}</p>
                  </div>

                  <div className="col-span-2 md:col-span-2 flex items-center justify-end gap-3">
                    <span
                      className={`font-mono text-sm sm:text-base tracking-wider transition-colors ${
                        isOpen ? 'text-terracotta font-medium' : 'text-inkSubtle'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`font-mono text-sm transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-ink' : 'text-inkSubtle'
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-paperAlt/50 px-6 sm:px-8 mb-6 border border-hairline">
                        <div className="lg:col-span-5 py-6">
                          <p className="text-[15px] leading-[1.75] text-ink/90">
                            {item.details}
                          </p>
                          <div className="mt-6 flex flex-wrap items-center gap-6">
                            <Link
                              href={`/giai-phap#${item.id}`}
                              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink border-b border-ink pb-1 hover:text-terracotta hover:border-terracotta transition-colors"
                            >
                              <span>Chi tiết kiến trúc</span>
                              <span>↗</span>
                            </Link>
                            <Link
                              href="/lien-he"
                              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-inkMuted hover:text-ink transition-colors"
                            >
                              <span>Yêu cầu demo</span>
                              <span>→</span>
                            </Link>
                          </div>
                        </div>

                        <div className="lg:col-span-4 py-6 lg:border-l lg:border-hairline lg:pl-8">
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSubtle mb-4">
                            HẠNG MỤC TRIỂN KHAI
                          </p>
                          <ul className="space-y-3">
                            {item.capabilities.map((cap, idx) => (
                              <li
                                key={cap}
                                className="flex items-start gap-3 text-sm text-inkMuted leading-snug"
                              >
                                <span className="font-mono text-[11px] text-inkSubtle mt-0.5">
                                  0{idx + 1}
                                </span>
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-3 py-6 lg:border-l lg:border-hairline lg:pl-8 flex flex-col justify-between">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSubtle">
                            HIỆU QUẢ ĐO LƯỜNG
                          </span>
                          <div className="mt-4">
                            <p className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">
                              {item.metricValue}
                            </p>
                            <p className="mt-2 text-xs text-inkMuted leading-relaxed">
                              {item.metricLabel}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
