'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ROADMAP_PHASES } from '@/data/content';
import { EDITORIAL_EASE, revealUp } from '@/lib/motion';

export function RoadmapTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="lo-trinh" className="py-24 md:py-32 bg-paperAlt/50 border-y border-hairline">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle">
              LỘ TRÌNH TRIỂN KHAI · 01 — 04
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.12] tracking-[-0.02em] text-ink">
              Từ khảo sát hiện trạng tới hệ thống{' '}
              <span className="italic text-inkMuted">vận hành thực tế trong 12 tuần.</span>
            </h2>
          </div>
        </motion.div>

        {/* Scroll-Linked Horizontal/Vertical Progress Timeline */}
        <div ref={containerRef} className="relative">
          {/* Desktop Horizontal Track */}
          <div className="hidden lg:block relative h-[2px] bg-hairline mb-12">
            <motion.div
              style={{ scaleX: lineScale }}
              className="absolute inset-0 bg-ink origin-left"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ROADMAP_PHASES.map((phase, idx) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                className="bg-paper border border-hairline p-7 flex flex-col justify-between hover:border-ink/40 transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-hairline">
                    <span className="font-mono text-sm font-medium text-terracotta">
                      /{phase.step}
                    </span>
                    <span className="font-mono text-[11px] text-inkSubtle uppercase tracking-wider">
                      {phase.duration}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl leading-snug text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.7] text-inkMuted">
                    {phase.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-hairline">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-inkSubtle mb-1">
                    BÀN GIAO CHÍNH
                  </span>
                  <span className="text-xs font-medium text-ink">{phase.deliverable}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
