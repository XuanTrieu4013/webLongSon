'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { INDUSTRY_CASES } from '@/data/content';
import { EDITORIAL_EASE } from '@/lib/motion';

const CATEGORIES = ['Tất cả', 'Sản xuất', 'Tài chính', 'Logistics', 'Hành chính & Y tế'];

export default function CasesPage() {
  const [selected, setSelected] = useState('Tất cả');

  const filtered =
    selected === 'Tất cả'
      ? INDUSTRY_CASES
      : INDUSTRY_CASES.filter((c) => c.category === selected);

  return (
    <PageTransition>
      <section className="pt-36 pb-16 editorial-grid-bg border-b border-hairline">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-terracotta mb-5">
            LONG SƠN · DỰ ÁN TIÊU BIỂU
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.75rem] leading-[1.08] tracking-[-0.025em] text-ink max-w-[820px]">
            Bằng chứng thực tế từ những{' '}
            <span className="italic text-inkMuted">hệ thống đang vận hành mỗi ngày.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-[1.75] text-inkMuted max-w-[620px] font-light">
            Mỗi dự án dưới đây phản ánh cách Long Sơn kết hợp chuẩn hóa dữ liệu, số hóa quy
            trình và trí tuệ nhân tạo để tạo ra kết quả định lượng rõ ràng.
          </p>

          {/* Animated Filter Bar */}
          <div className="mt-12 flex flex-wrap border border-hairline bg-paper w-fit">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`relative px-5 py-3 text-xs sm:text-sm font-medium border-r last:border-r-0 border-hairline transition-colors ${
                    active ? 'text-paper' : 'text-inkMuted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="caseFilterPill"
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 bg-ink"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-paper">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <motion.div layout className="space-y-12">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className="border border-hairline bg-paper hover:border-ink/40 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-8 p-8 sm:p-10">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
                        <span className="font-mono text-xs text-terracotta tracking-[0.14em]">
                          {item.sectorCode} · {item.category.toUpperCase()}
                        </span>
                        <span className="font-mono text-xs text-inkSubtle">
                          {item.clientType} · {item.year}
                        </span>
                      </div>

                      <h2 className="mt-6 font-serif text-2xl sm:text-3xl leading-[1.2] text-ink">
                        {item.headline}
                      </h2>

                      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-inkSubtle mb-2">
                            THÁCH THỨC
                          </p>
                          <p className="text-sm leading-[1.7] text-inkMuted">{item.challenge}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-inkSubtle mb-2">
                            GIẢI PHÁP LONG SƠN
                          </p>
                          <p className="text-sm leading-[1.7] text-ink">{item.architecture}</p>
                        </div>
                      </div>

                      <div className="mt-8 pt-5 border-t border-hairline flex flex-wrap items-center gap-2">
                        {item.pipelineNodes.map((node, i) => (
                          <div key={node} className="flex items-center gap-2">
                            <span className="font-mono text-[11px] px-2.5 py-1 bg-paperAlt border border-hairline text-ink">
                              0{i + 1} · {node}
                            </span>
                            {i < item.pipelineNodes.length - 1 && (
                              <span className="font-mono text-xs text-inkSubtle">→</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4 bg-obsidian text-paper p-8 sm:p-10 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/50 pb-4 border-b border-hairlineDark">
                          KẾT QUẢ ĐẠT ĐƯỢC
                        </p>
                        <div className="divide-y divide-hairlineDark mt-2">
                          {item.metrics.map((m) => (
                            <div key={m.label} className="py-5">
                              <p className="font-serif text-4xl text-paper">
                                {m.prefix ?? ''}
                                {m.value}
                                {m.suffix}
                              </p>
                              <p className="mt-1 text-xs text-paper/70">{m.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Link
                        href="/lien-he"
                        className="mt-6 inline-flex items-center justify-between pt-4 border-t border-hairlineDark font-mono text-xs text-paper hover:text-terracotta transition-colors"
                      >
                        <span>Trao đổi bài toán tương tự</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
