'use client';

import { useState, useEffect, useMemo, useRef, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from '@/constants/projects';
import { ChevronRightIcon } from '@/components/common/NavIcons';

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
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Read initial ?danh-muc=... once without triggering Next.js RSC round-trips
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get('danh-muc');
    if (paramCat && (PROJECT_CATEGORIES as readonly string[]).includes(paramCat)) {
      setSelected(paramCat);
    }
  }, []);

  const handleSelectCategory = (category: string) => {
    if (category === selected) return;
    setSelected(category);
    const url = new URL(window.location.href);
    if (category === 'Tất cả') {
      url.searchParams.delete('danh-muc');
    } else {
      url.searchParams.set('danh-muc', category);
    }
    window.history.replaceState(null, '', url.pathname + url.search);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = PROJECT_CATEGORIES.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % total;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = total - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextCat = PROJECT_CATEGORIES[nextIdx];
    handleSelectCategory(nextCat);
    tabRefs.current[nextIdx]?.focus();
  };

  const filtered = useMemo(
    () =>
      selected === 'Tất cả'
        ? FEATURED_PROJECTS
        : FEATURED_PROJECTS.filter((p) => p.category === selected),
    [selected]
  );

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

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Lọc dự án theo lĩnh vực"
          >
            {PROJECT_CATEGORIES.map((cat, idx) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => handleSelectCategory(cat)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors duration-150 ${
                    active
                      ? 'bg-navyBtn text-white border-navyBtn'
                      : 'bg-white text-inkMuted border-borderLine hover:border-tealBrand hover:text-navy'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="bg-white border border-borderLine hover:border-tealBrand rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors duration-150"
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
                  href={`/du-an/${proj.id}`}
                  prefetch
                  className="group inline-flex items-center gap-1 text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
                >
                  <span>Xem chi tiết dự án</span>
                  <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {showViewAllButton && (
          <div className="mt-10 text-center">
            <Link
              href="/du-an"
              prefetch
              className="group inline-flex items-center gap-1.5 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-6 py-3 rounded-xl transition-all active:scale-[0.97]"
            >
              <span>Xem tất cả dự án tiêu biểu</span>
              <ChevronRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
