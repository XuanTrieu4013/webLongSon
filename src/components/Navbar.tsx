'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO, CORE_SERVICES, NAV_LINKS } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';
import { ChevronDownIcon, ChevronRightIcon } from './NavIcons';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

        {/* Desktop Nav with 6-Service Dropdown */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const isSolutions = item.href === '/giai-phap';
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            if (isSolutions) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    className={`relative inline-flex items-center gap-1.5 text-[13.5px] py-1 transition-colors duration-200 ${
                      isActive
                        ? 'text-navy font-semibold'
                        : 'text-inkMuted hover:text-navy font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-tealBrand' : 'text-inkMuted'
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="navbarActiveLine"
                        transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                        className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-navy"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[420px] z-50"
                      >
                        <div className="bg-white border border-borderLine rounded-2xl shadow-lg p-3 space-y-1">
                          <div className="flex items-center justify-between px-3 py-2 border-b border-iceHover mb-1">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-tealBrand">
                              6 Dịch vụ &amp; Giải pháp lõi
                            </span>
                            <Link
                              href="/giai-phap"
                              className="group inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-tealBrand transition-colors"
                            >
                              <span>Xem tổng quan</span>
                              <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                          </div>

                          {CORE_SERVICES.map((svc) => {
                            const itemActive = pathname === `/giai-phap/${svc.id}`;
                            return (
                              <Link
                                key={svc.id}
                                href={`/giai-phap/${svc.id}`}
                                className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                                  itemActive
                                    ? 'bg-ice text-navy'
                                    : 'hover:bg-pageBase text-inkBody'
                                }`}
                              >
                                <span className="font-mono text-xs font-bold bg-ice text-tealBrand px-2 py-0.5 rounded-md mt-0.5 shrink-0">
                                  {svc.num}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-display font-semibold text-[13px] text-navy leading-snug">
                                    {svc.shortLabel}
                                  </p>
                                  <p className="text-[11.5px] text-inkMuted line-clamp-1 mt-0.5">
                                    {svc.summary}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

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

      {/* Mobile Drawer with Expandable 6 Services */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: SMOOTH_EASE }}
            className="lg:hidden bg-white border-b border-borderLine overflow-hidden max-h-[82vh] overflow-y-auto"
          >
            <div className="px-5 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const isSolutions = item.href === '/giai-phap';
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                if (isSolutions) {
                  return (
                    <div key={item.href} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'bg-ice text-navy font-semibold'
                            : 'text-inkMuted hover:bg-pageBase hover:text-navy'
                        }`}
                      >
                        <span>{item.label} (6)</span>
                        <ChevronDownIcon
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileServicesOpen ? 'rotate-180 text-tealBrand' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                            className="overflow-hidden pl-3 space-y-1"
                          >
                            <Link
                              href="/giai-phap"
                              className="group inline-flex items-center gap-1 w-full px-3 py-2 rounded-lg text-xs font-semibold text-tealBrand bg-pageBase"
                            >
                              <span>Tổng quan 6 lĩnh vực</span>
                              <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                            {CORE_SERVICES.map((svc) => (
                              <Link
                                key={svc.id}
                                href={`/giai-phap/${svc.id}`}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-inkBody hover:bg-ice"
                              >
                                <span className="font-mono font-bold text-tealBrand">
                                  {svc.num}
                                </span>
                                <span>{svc.shortLabel}</span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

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
                  className="group inline-flex items-center justify-center gap-1.5 bg-navyBtn text-white text-sm font-semibold py-2.5 rounded-lg"
                >
                  <span>Tư vấn giải pháp</span>
                  <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
