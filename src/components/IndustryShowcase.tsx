'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { INDUSTRY_CASES } from '@/data/content';
import { EDITORIAL_EASE, revealUp } from '@/lib/motion';
import { AnimatedCounter } from './AnimatedCounter';

export function IndustryShowcase() {
  const [activeId, setActiveId] = useState(INDUSTRY_CASES[0].id);
  const current = INDUSTRY_CASES.find((c) => c.id === activeId) ?? INDUSTRY_CASES[0];

  return (
    <section id="nganh-nghe" className="py-24 md:py-32 bg-paper">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle">
              ỨNG DỤNG THỰC TẾ THEO NGÀNH
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.12] tracking-[-0.02em] text-ink max-w-[600px]">
              Hiệu quả đo lường bằng{' '}
              <span className="italic text-inkMuted">con số vận hành thực tế.</span>
            </h2>
            <Link
              href="/du-an"
              className="font-mono text-xs uppercase tracking-[0.14em] text-ink border-b border-ink pb-1 hover:text-terracotta hover:border-terracotta transition-colors shrink-0 w-fit"
            >
              Tất cả dự án ↗
            </Link>
          </div>
        </motion.div>

        {/* Sharp Rectangular Tab Bar with Framer Motion layoutId */}
        <div className="flex flex-wrap border-y border-hairline">
          {INDUSTRY_CASES.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`relative px-6 py-4 text-sm transition-colors duration-300 border-r border-hairline ${
                  isActive ? 'text-paper' : 'text-inkMuted hover:text-ink hover:bg-paperAlt/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="industryTabBg"
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 bg-ink"
                  />
                )}
                <span className="relative z-10 font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Case Study Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left Architectural Narrative */}
            <div className="lg:col-span-7 border border-hairline bg-paperAlt/40 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-hairline">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                    {current.sectorCode} · {current.year}
                  </span>
                  <span className="font-mono text-[11px] text-inkSubtle">
                    {current.clientType}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-2xl sm:text-3xl leading-[1.2] text-ink">
                  {current.headline}
                </h3>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-inkSubtle mb-2">
                      BÀI TOÁN DOANH NGHIỆP
                    </p>
                    <p className="text-sm leading-[1.7] text-inkMuted">{current.challenge}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-inkSubtle mb-2">
                      KIẾN TRÚC LONG SƠN
                    </p>
                    <p className="text-sm leading-[1.7] text-ink">{current.architecture}</p>
                  </div>
                </div>
              </div>

              {/* Pipeline Flow Strip — Zero Icons */}
              <div className="mt-10 pt-6 border-t border-hairline">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-inkSubtle mb-3">
                  LUỒNG DỮ LIỆU TRIỂN KHAI
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {current.pipelineNodes.map((node, idx) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="font-mono text-[11px] px-3 py-1.5 bg-paper border border-hairline text-ink">
                        0{idx + 1} · {node}
                      </span>
                      {idx < current.pipelineNodes.length - 1 && (
                        <span className="font-mono text-xs text-inkSubtle">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Quantifiable Impact Column */}
            <div className="lg:col-span-5 bg-obsidian text-paper p-8 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-5 border-b border-hairlineDark">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/55">
                  CHỈ SỐ TÁC ĐỘNG ĐO LƯỜNG
                </span>
                <span className="font-mono text-[11px] text-terracotta">VERIFIED</span>
              </div>

              <div className="divide-y divide-hairlineDark my-4">
                {current.metrics.map((m) => (
                  <div key={m.label} className="py-6 first:pt-4 last:pb-4">
                    <p className="font-serif text-4xl sm:text-5xl text-paper tracking-tight">
                      <AnimatedCounter
                        key={`${current.id}-${m.label}`}
                        value={m.value}
                        prefix={m.prefix}
                        suffix={m.suffix}
                      />
                    </p>
                    <p className="mt-2 text-sm text-paper/70">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-hairlineDark flex items-center justify-between">
                <span className="font-mono text-[11px] text-paper/45">
                  TRIỂN KHAI THỰC TẾ TẠI VIỆT NAM
                </span>
                <Link
                  href="/lien-he"
                  className="font-mono text-xs text-paper hover:text-terracotta transition-colors"
                >
                  Tư vấn bài toán tương tự →
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
