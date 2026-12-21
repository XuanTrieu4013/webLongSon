'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_INFO } from '@/constants/company';
import { HERO_SLIDES } from '@/constants/nav';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/common/NavIcons';

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [allMounted, setAllMounted] = useState(false);

  useEffect(() => {
    const handleVisibilityChange = () => setIsTabVisible(!document.hidden);
    handleVisibilityChange();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Pre-mount remaining light WebP slides after idle so slide/dot switches are 0ms crossfades
  useEffect(() => {
    let cancelled = false;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const trigger = () => {
      if (!cancelled) setAllMounted(true);
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(trigger, { timeout: 1200 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(trigger, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (isPaused || !isTabVisible) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, isTabVisible]);

  const current = HERO_SLIDES[slideIdx];
  const nextIdx = (slideIdx + 1) % HERO_SLIDES.length;
  const prevIdx = (slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;

  const prevSlide = useCallback(
    () => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length),
    []
  );
  const nextSlide = useCallback(
    () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length),
    []
  );

  return (
    <section className="tech-grid-bg border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 bg-ice border border-iceBorder px-3.5 py-1.5 rounded-full text-xs font-semibold text-navy">
            <span className="w-2 h-2 rounded-full bg-amberAccent" />
            <span>
              {COMPANY_INFO.shortName} · Thành lập từ {COMPANY_INFO.foundedYear}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl/[1.35] sm:text-4xl/[1.35] lg:text-[2.6rem]/[1.38] tracking-[-0.01em] text-navy uppercase">
            Hạ tầng số &amp; Trí tuệ Nhân tạo kiến tạo vận hành bền vững
          </h1>

          <p className="text-[15.5px] sm:text-[17px] leading-[1.68] text-inkMuted max-w-xl">
            Cung cấp giải pháp tổng thể từ phần mềm, trí tuệ nhân tạo (AI), hạ tầng máy
            chủ – mạng doanh nghiệp đến AI Camera, giao thông thông minh (ITS) và an toàn
            bảo mật hệ thống.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/dich-vu"
              prefetch
              className="group inline-flex items-center gap-2 bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.97]"
            >
              <span>Khám phá 6 dịch vụ</span>
              <ChevronRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/lien-he"
              prefetch
              className="inline-flex items-center gap-2 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.97]"
            >
              <span>Liên hệ với chúng tôi</span>
            </Link>
          </div>
        </div>

        <div
          className="lg:col-span-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="bg-white border border-borderLine rounded-2xl p-3 shadow-sm">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-navy">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIdx;
                const shouldMount =
                  allMounted || isActive || idx === nextIdx || idx === prevIdx;
                if (!shouldMount) return null;
                return (
                  <Image
                    key={slide.id}
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 || isActive ? 'eager' : 'lazy'}
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    aria-hidden={!isActive}
                    className={`object-cover transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(2, 24, 54, 0.96) 0%, rgba(2, 24, 54, 0.84) 38%, rgba(2, 24, 54, 0.32) 68%, rgba(2, 24, 54, 0.16) 100%)',
                }}
              />

              <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-lg bg-[#021836]/75 backdrop-blur-md text-white border border-white/15">
                  {current.counter}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Lĩnh vực trước"
                    className="group w-9 h-9 rounded-lg bg-[#EAEFF4]/95 hover:bg-white text-navy shadow-sm flex items-center justify-center transition-transform active:scale-95"
                  >
                    <ChevronLeftIcon className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Lĩnh vực tiếp theo"
                    className="group w-9 h-9 rounded-lg bg-[#EAEFF4]/95 hover:bg-white text-navy shadow-sm flex items-center justify-center transition-transform active:scale-95"
                  >
                    <ChevronRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 text-white">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-amberAccent uppercase">
                  {current.tag}
                </p>
                <h2 className="font-display font-bold text-lg sm:text-xl leading-snug text-white mt-1">
                  {current.title}
                </h2>
                <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed mt-1 line-clamp-2">
                  {current.description}
                </p>

                <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                  <Link
                    href={`/dich-vu/${current.id}`}
                    prefetch
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-amberAccent transition-colors"
                  >
                    <span>Xem chi tiết</span>
                    <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                  <div className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Xem lĩnh vực ${idx + 1}: ${s.title}`}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          idx === slideIdx
                            ? 'w-6 bg-amberAccent'
                            : 'w-1.5 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
