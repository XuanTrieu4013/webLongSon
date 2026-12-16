'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EDITORIAL_PILLARS, type EditorialPillar } from '@/data/content';
import { EDITORIAL_EASE, revealUp } from '@/lib/motion';

function ArchitecturalEngraving({ type }: { type: EditorialPillar['artType'] }) {
  if (type === 'concentric') {
    return (
      <svg viewBox="0 0 320 320" className="w-full h-full max-w-[290px]" aria-hidden="true">
        {[130, 102, 74, 46, 18].map((r, i) => (
          <motion.circle
            key={r}
            cx="160"
            cy="160"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.28 + i * 0.12}
            strokeWidth="1"
            strokeDasharray={i % 2 === 1 ? '4 6' : undefined}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.0, delay: i * 0.08, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: '160px 160px' }}
          />
        ))}
        <line x1="20" y1="160" x2="300" y2="160" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="160" y1="20" x2="160" y2="300" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        <motion.circle
          cx="234"
          cy="160"
          r="4"
          fill="currentColor"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '160px 160px' }}
        />
      </svg>
    );
  }

  if (type === 'strata') {
    return (
      <svg viewBox="0 0 320 320" className="w-full h-full max-w-[290px]" aria-hidden="true">
        {[0, 1, 2, 3].map((layer) => {
          const yOffset = 68 + layer * 44;
          return (
            <motion.polygon
              key={layer}
              points={`160,${yOffset} 280,${yOffset + 34} 160,${yOffset + 68} 40,${yOffset + 34}`}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.35 + layer * 0.15}
              strokeWidth="1"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: layer * 0.1, ease: EDITORIAL_EASE }}
            />
          );
        })}
        <line x1="160" y1="40" x2="160" y2="286" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 5" />
      </svg>
    );
  }

  if (type === 'compass') {
    return (
      <svg viewBox="0 0 320 320" className="w-full h-full max-w-[290px]" aria-hidden="true">
        <rect x="44" y="44" width="232" height="232" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        <motion.rect
          x="78"
          y="78"
          width="164"
          height="164"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
          initial={{ rotate: 0, opacity: 0 }}
          animate={{ rotate: 45, opacity: 1 }}
          transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: '160px 160px' }}
        />
        <circle cx="160" cy="160" r="116" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="2 6" />
        <line x1="44" y1="160" x2="276" y2="160" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="160" y1="44" x2="160" y2="276" stroke="currentColor" strokeOpacity="0.3" />
        <circle cx="160" cy="160" r="6" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 320" className="w-full h-full max-w-[290px]" aria-hidden="true">
      {[60, 110, 160, 210, 260].map((pos, i) => (
        <g key={pos}>
          <motion.line
            x1={pos}
            y1="40"
            x2={pos}
            y2="280"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.85, delay: i * 0.06, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: `${pos}px 160px` }}
          />
          <motion.line
            x1="40"
            y1={pos}
            x2="280"
            y2={pos}
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.85, delay: i * 0.06 + 0.15, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: `160px ${pos}px` }}
          />
        </g>
      ))}
      <motion.path
        d="M 60 260 L 110 210 L 160 160 L 210 110 L 260 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="300"
        initial={{ strokeDashoffset: 300, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
      />
      {[
        [60, 260],
        [160, 160],
        [260, 60],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="currentColor" />
      ))}
    </svg>
  );
}

const PILLAR_BG_MAP: Record<string, string> = {
  sovereignty: 'bg-[#C86D4D]',
  foundation: 'bg-[#3B5266]',
  integration: 'bg-[#4C6454]',
  velocity: 'bg-[#1B1A18]',
};

export function EditorialCarousel() {
  const [index, setIndex] = useState(0);
  const current = EDITORIAL_PILLARS[index];
  const stageBg = PILLAR_BG_MAP[current.id] ?? current.accentBg;

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + EDITORIAL_PILLARS.length) % EDITORIAL_PILLARS.length);
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % EDITORIAL_PILLARS.length);

  return (
    <section id="triet-ly" className="py-24 md:py-32 bg-paperAlt/55 border-y border-hairline">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Top Row: Title + Paginated Controls */}
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-inkSubtle mb-3">
              TRIẾT LÝ KIẾN TRÚC · LONG SƠN
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.6rem] leading-[1.12] tracking-[-0.02em] text-ink max-w-[680px]">
              Bốn nguyên tắc bất biến trong mọi hệ thống chúng tôi xây dựng.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-sm tracking-[0.14em] text-ink mr-2">
              {current.counter}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Nguyên tắc trước"
              className="w-11 h-11 border border-ink/25 hover:border-ink hover:bg-ink hover:text-paper transition-colors duration-300 flex items-center justify-center font-mono text-sm"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Nguyên tắc tiếp theo"
              className="w-11 h-11 border border-ink/25 hover:border-ink hover:bg-ink hover:text-paper transition-colors duration-300 flex items-center justify-center font-mono text-sm"
            >
              →
            </button>
          </div>
        </motion.div>

        {/* Earth-Tone Flat Editorial Stage (Anthropic-inspired) */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className={`${stageBg} text-paper grid grid-cols-1 lg:grid-cols-12 min-h-[420px]`}
            >
              {/* Left Text */}
              <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 flex flex-col justify-between">
                <div>
                  <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-paper/75 pb-3 border-b border-paper/25">
                    {current.tag}
                  </span>
                  <h3 className="mt-7 font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-paper">
                    {current.title}
                  </h3>
                  <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-paper/85 max-w-[540px] font-light">
                    {current.description}
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-paper/20 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-paper/65">
                    {current.meta}
                  </span>
                  <span className="font-mono text-xs text-paper/80">{current.counter}</span>
                </div>
              </div>

              {/* Right Bespoke Fine-Line Architectural Engraving */}
              <div className="lg:col-span-5 p-8 sm:p-12 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-paper/15 text-paper">
                <ArchitecturalEngraving type={current.artType} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Pillar Quick Selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-x border-b border-hairline bg-paper">
          {EDITORIAL_PILLARS.map((pillar, idx) => {
            const active = idx === index;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`text-left p-5 border-r last:border-r-0 border-hairline transition-colors duration-300 relative ${
                  active ? 'bg-paperAlt/80 text-ink' : 'text-inkMuted hover:bg-paperAlt/35'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pillarActiveTop"
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="absolute top-0 left-0 right-0 h-[2px] bg-ink"
                  />
                )}
                <span className="block font-mono text-[11px] text-inkSubtle mb-1.5">
                  {pillar.counter}
                </span>
                <span className="block text-xs sm:text-[13px] font-medium leading-snug">
                  {pillar.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
