'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, HERO_SLIDES } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';

export function HeroShowcase() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="tech-grid-bg border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-ice border border-iceBorder px-3.5 py-1.5 rounded-full text-xs font-semibold text-navy">
            <span className="w-2 h-2 rounded-full bg-amberAccent" />
            <span>
              {COMPANY_INFO.shortName} · Thành lập từ {COMPANY_INFO.foundedYear}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.18] tracking-[-0.02em] text-navy uppercase">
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
              className="inline-flex items-center gap-2 bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors active:scale-[0.99]"
            >
              <span>Khám phá 6 lĩnh vực</span>
              <span>→</span>
            </Link>
            <Link
              href="/lien-he"
              className="inline-flex items-center gap-2 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              <span>Liên hệ với chúng tôi</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Framed 3-Slide Architectural Card (No glossy 3D clipart) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
          className="lg:col-span-6"
        >
          <div className="bg-white border border-borderLine rounded-2xl p-3 shadow-sm">
            <div className="hero-navy-surface rounded-xl p-6 sm:p-8 text-white relative overflow-hidden">
              {/* Top Controls */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/10 text-white/90">
                  {current.counter}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Slide trước"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-xs flex items-center justify-center"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Slide tiếp theo"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-xs flex items-center justify-center"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Slide Content */}
              <div className="min-h-[210px] sm:min-h-[220px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.counter}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                    className="space-y-4"
                  >
                    <p className="font-mono text-xs font-semibold tracking-wider text-amberAccent uppercase">
                      {current.tag}
                    </p>
                    <h2 className="font-display font-bold text-2xl sm:text-[1.65rem] leading-snug text-white">
                      {current.title}
                    </h2>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {current.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {current.highlights.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] bg-white/10 border border-white/15 px-2.5 py-1 rounded-md text-white/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Caption & Dots */}
              <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-white/75 font-medium">{current.caption}</span>
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.counter}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Chuyển đến slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === slideIdx ? 'w-6 bg-amberAccent' : 'w-2 bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
