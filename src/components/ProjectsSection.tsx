'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';
import { ChevronRightIcon } from './NavIcons';

interface ProjectsSectionProps {
  bgVariant?: 'white' | 'ice';
  showViewAllButton?: boolean;
  hideHeader?: boolean;
}

export function ProjectsSection({
  bgVariant = 'white',
  showViewAllButton = false,
  hideHeader = false,
}: ProjectsSectionProps) {
  const [selected, setSelected] = useState<string>('Tất cả');

  const filtered =
    selected === 'Tất cả'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selected);

  return (
    <section
      className={`${
        bgVariant === 'ice' ? 'bg-ice' : 'bg-white'
      } py-16 md:py-24 border-b border-borderLine`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          {!hideHeader ? (
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
                DỰ ÁN TIÊU BIỂU
              </p>
              <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] md:text-[2.15rem]/[1.3] text-navy mt-1.5 tracking-[-0.015em]">
                Các bài toán &amp; mô hình triển khai thực tế
              </h2>
            </div>
          ) : (
            <div />
          )}

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? 'text-white border-navyBtn'
                      : 'bg-white text-inkMuted border-borderLine hover:border-tealBrand hover:text-navy'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectsFilterPill"
                      transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                      className="absolute inset-0 bg-navyBtn rounded-full"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Text-First Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => (
              <motion.article
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                className="bg-white border border-borderLine hover:border-tealBrand rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-ice text-tealBrand text-xs font-semibold px-2.5 py-1 rounded-md">
                      {proj.category}
                    </span>
                    <span className="font-mono text-[11px] text-inkMuted">
                      LONGSON
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-navy leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-inkMuted leading-relaxed">{proj.summary}</p>

                  <p className="text-xs font-semibold text-navy bg-pageBase border border-iceBorder px-3 py-2 rounded-lg">
                    {proj.outcome}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-iceHover">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-ice text-navy text-[11.5px] font-medium px-2.5 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/lien-he"
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
                  >
                    <span>Trao đổi bài toán tương tự</span>
                    <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {showViewAllButton && (
          <div className="mt-10 text-center">
            <Link
              href="/du-an"
              className="group inline-flex items-center gap-1.5 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-6 py-3 rounded-xl transition-all active:scale-[0.97]"
            >
              <span>Xem tất cả dự án tiêu biểu</span>
              <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
