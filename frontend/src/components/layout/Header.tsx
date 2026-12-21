'use client';

import { useState, useEffect, useRef } from 'react';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COMPANY_INFO, NAV_LINKS } from '@/constants/company';
import { SERVICE_NAV_ITEMS } from '@/constants/nav';
import { ChevronDownIcon, ChevronRightIcon } from '@/components/common/NavIcons';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SearchBar } from './SearchBar';

const MobileMenu = nextDynamic(
  () => import('./MobileMenu').then((mod) => mod.MobileMenu),
  { ssr: false }
);

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen((prev) => (prev ? false : prev));
    setDropdownOpen((prev) => (prev ? false : prev));
  }, [pathname]);

  useEffect(() => {
    if (!dropdownOpen && !mobileOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen, mobileOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" prefetch className="flex items-center focus:outline-none group shrink-0">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const isServices = item.href === '/dich-vu';
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            if (isServices) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href="/dich-vu"
                    prefetch
                    onClick={() => setDropdownOpen(false)}
                    className={`relative text-[13.5px] py-1 transition-colors duration-150 whitespace-nowrap ${
                      isActive
                        ? 'text-navy font-semibold'
                        : 'text-inkMuted hover:text-navy font-medium'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-navy" />
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-label="Mở danh sách 6 dịch vụ"
                    className="p-1 text-inkMuted hover:text-navy transition-colors"
                  >
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        dropdownOpen ? 'rotate-180 text-tealBrand' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[420px] z-50"
                    >
                      <div className="bg-white border border-borderLine rounded-2xl shadow-lg p-3 space-y-1">
                        <div className="flex items-center justify-between px-3 py-2 border-b border-iceHover mb-1">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-tealBrand">
                            6 Dịch vụ &amp; Giải pháp lõi
                          </span>
                          <Link
                            href="/dich-vu"
                            prefetch
                            onClick={() => setDropdownOpen(false)}
                            className="group inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-tealBrand transition-colors"
                          >
                            <span>Xem tổng quan</span>
                            <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                          </Link>
                        </div>

                        {SERVICE_NAV_ITEMS.map((svc) => {
                          const itemActive = pathname === `/dich-vu/${svc.id}`;
                          return (
                            <Link
                              key={svc.id}
                              role="menuitem"
                              href={`/dich-vu/${svc.id}`}
                              prefetch
                              onClick={() => setDropdownOpen(false)}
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
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                className={`relative text-[13.5px] py-1 transition-colors duration-150 whitespace-nowrap ${
                  isActive
                    ? 'text-navy font-semibold'
                    : 'text-inkMuted hover:text-navy font-medium'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-navy" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <SearchBar />
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden sm:inline-flex items-center font-mono text-xs font-medium text-tealBrand bg-ice hover:bg-iceHover border border-iceBorder px-3 py-2 rounded-lg transition-colors"
          >
            {COMPANY_INFO.phone}
          </a>
          <Link
            href="/lien-he"
            prefetch
            className="hidden sm:inline-flex items-center bg-navyBtn hover:bg-navy text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors active:scale-[0.99]"
          >
            Tư vấn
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

      {mobileOpen && (
        <MobileMenu
          open={mobileOpen}
          pathname={pathname}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}
