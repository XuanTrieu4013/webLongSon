'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, NAV_LINKS } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 focus:outline-none group">
          <span className="w-8 h-8 rounded-lg bg-navyBtn text-white flex items-center justify-center font-display font-bold text-xs tracking-wider transition-transform duration-200 group-hover:scale-[1.03]">
            LS
          </span>
          <div>
            <span className="block font-display font-bold text-sm tracking-wide text-navy leading-none">
              {COMPANY_INFO.shortName}
            </span>
            <span className="hidden sm:block text-[11px] text-inkMuted leading-none mt-1">
              Công nghệ · Hạ tầng · AI
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13.5px] py-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-navy font-semibold'
                    : 'text-inkMuted hover:text-navy font-medium'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbarActiveLine"
                    transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-navy"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Hotline + CTA + Mobile Button */}
        <div className="flex items-center gap-2.5">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden sm:inline-flex items-center font-mono text-xs font-medium text-tealBrand bg-ice hover:bg-iceHover border border-iceBorder px-3 py-2 rounded-lg transition-colors"
          >
            {COMPANY_INFO.phone}
          </a>
          <Link
            href="/lien-he"
            className="hidden sm:inline-flex items-center bg-navyBtn hover:bg-navy text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors active:scale-[0.99]"
          >
            Tư vấn giải pháp
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden font-mono text-xs font-semibold uppercase tracking-wider text-navy border border-borderLine px-3 py-2 rounded-lg hover:border-navy transition-colors"
            aria-expanded={mobileOpen}
            aria-label="Mở trình đơn điều hướng"
          >
            {mobileOpen ? 'Đóng' : 'Menu'}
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
            transition={{ duration: 0.3, ease: SMOOTH_EASE }}
            className="lg:hidden bg-white border-b border-borderLine overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-2">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive
                        ? 'bg-ice text-navy font-semibold'
                        : 'text-inkMuted hover:bg-pageBase hover:text-navy'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-iceHover flex flex-col gap-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-center font-mono text-xs font-semibold text-tealBrand bg-ice border border-iceBorder py-2.5 rounded-lg"
                >
                  Hotline: {COMPANY_INFO.phone}
                </a>
                <Link
                  href="/lien-he"
                  className="text-center bg-navyBtn text-white text-sm font-semibold py-2.5 rounded-lg"
                >
                  Tư vấn giải pháp →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
