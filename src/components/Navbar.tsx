'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '@/data/content';
import { EDITORIAL_EASE } from '@/lib/motion';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-paper/92 backdrop-blur-md border-b border-hairline'
          : 'bg-paper/40 backdrop-blur-[2px] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-[74px] flex items-center justify-between">
        {/* Wordmark — pure typography, zero icons */}
        <Link href="/" className="group flex items-baseline gap-3 focus:outline-none">
          <span className="font-sans font-semibold tracking-[0.16em] text-[14px] uppercase text-ink">
            LONG SƠN
          </span>
          <span className="hidden sm:inline-block font-mono text-[10.5px] text-inkSubtle tracking-[0.14em]">
            AI · SỐ HÓA
          </span>
        </Link>

        {/* Desktop Nav with Animated Active Indicator */}
        <nav className="hidden lg:flex items-center gap-9" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13.5px] py-1.5 transition-colors duration-300 ${
                  isActive ? 'text-ink font-medium' : 'text-inkMuted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-ink"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/lien-he"
            className="hidden sm:inline-flex items-center gap-2.5 bg-ink text-paper px-5 py-2.5 text-[13px] font-medium tracking-wide hover:bg-obsidianSoft transition-colors duration-300 group"
          >
            <span>Đặt lịch tư vấn</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink border border-hairline px-3.5 py-2 hover:border-ink transition-colors"
            aria-expanded={mobileOpen}
            aria-label="Mở trình đơn điều hướng"
          >
            {mobileOpen ? 'ĐÓNG' : 'MENU'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-paper border-b border-hairline overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-baseline justify-between py-2.5 border-b border-hairline/70 text-base ${
                      isActive ? 'text-ink font-medium' : 'text-inkMuted'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-inkSubtle">/0.{idx + 1}</span>
                  </Link>
                );
              })}
              <Link
                href="/lien-he"
                className="mt-3 inline-flex items-center justify-between bg-ink text-paper px-5 py-3.5 text-sm font-medium"
              >
                <span>Đặt lịch tư vấn kiến trúc</span>
                <span>→</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
