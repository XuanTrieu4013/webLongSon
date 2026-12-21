'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, HERO_SLIDES } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';
import { ChevronLeftIcon, ChevronRightIcon } from './NavIcons';

export function HeroShowcase() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="tech-grid-bg border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          className="lg:col-span-6 space-y-6"
        >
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
              href="/giai-phap"
              className="group inline-flex items-center gap-2 bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.97]"
            >
              <span>Khám phá 6 lĩnh vực</span>
              <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-2 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-6 py-3.5 rounded-xl transition-all active:scale-[0.97]"
            >
              <span>Liên hệ với chúng tôi</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Framed 6-Slide Photorealistic Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: SMOOTH_EASE }}
          className="lg:col-span-6"
        >
          <div className="bg-white border border-borderLine rounded-2xl p-3 shadow-sm">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-navy">
              {/* Smooth Crossfading Photorealistic Image */}
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: SMOOTH_EASE }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Strong Bottom Gradient Scrim for Guaranteed Crisp Legibility on Both Bright & Dark Photos */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(2, 24, 54, 0.96) 0%, rgba(2, 24, 54, 0.84) 38%, rgba(2, 24, 54, 0.32) 68%, rgba(2, 24, 54, 0.16) 100%)',
                }}
              />

              {/* Top Controls Overlay — Rounded-Square Light Surface Buttons (Image 2 Style) */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-lg bg-[#021836]/75 backdrop-blur-md text-white border border-white/15">
                  {current.counter}
                </span>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    onClick={prevSlide}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                    aria-label="Lĩnh vực trước"
                    className="group w-9 h-9 rounded-lg bg-[#EAEFF4]/95 hover:bg-white text-navy shadow-sm flex items-center justify-center transition-colors"
                  >
                    <ChevronLeftIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={nextSlide}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                    aria-label="Lĩnh vực tiếp theo"
                    className="group w-9 h-9 rounded-lg bg-[#EAEFF4]/95 hover:bg-white text-navy shadow-sm flex items-center justify-center transition-colors"
                  >
                    <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </motion.button>
                </div>
              </div>

              {/* Bottom Caption & Progress Dots */}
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
                    href={`/giai-phap/${current.id}`}
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-amberAccent transition-colors"
                  >
                    <span>Xem chi tiết</span>
                    <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                  <div className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Xem lĩnh vực ${idx + 1}: ${s.title}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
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
        </motion.div>
      </div>
    </section>
  );
}
