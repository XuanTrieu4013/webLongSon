'use client';

import { useState } from 'react';
import Link from 'next/link';
import { COMPANY_INFO, NAV_LINKS } from '@/constants/company';
import { SERVICE_NAV_ITEMS } from '@/constants/nav';
import { ChevronDownIcon, ChevronRightIcon } from '@/components/common/NavIcons';

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  const [servicesOpen, setServicesOpen] = useState(false);

  if (!open) return null;

  return (
    <div className="lg:hidden bg-white border-b border-borderLine max-h-[82vh] overflow-y-auto">
      <div className="px-5 py-5 flex flex-col gap-1.5">
        {NAV_LINKS.map((item) => {
          const isServices = item.href === '/dich-vu';
          const isActive =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

          if (isServices) {
            return (
              <div key={item.href} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-ice text-navy font-semibold'
                      : 'text-inkMuted hover:bg-pageBase hover:text-navy'
                  }`}
                >
                  <span>{item.label} (6)</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform duration-150 ${
                      servicesOpen ? 'rotate-180 text-tealBrand' : ''
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="pl-3 space-y-1">
                    <Link
                      href="/dich-vu"
                      prefetch
                      onClick={onClose}
                      className="group inline-flex items-center gap-1 w-full px-3 py-2 rounded-lg text-xs font-semibold text-tealBrand bg-pageBase"
                    >
                      <span>Tổng quan 6 dịch vụ</span>
                      <ChevronRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                    {SERVICE_NAV_ITEMS.map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/dich-vu/${svc.id}`}
                        prefetch
                        onClick={onClose}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-inkBody hover:bg-ice"
                      >
                        <span className="font-mono font-bold text-tealBrand">
                          {svc.num}
                        </span>
                        <span>{svc.shortLabel}</span>
                      </Link>
                    ))}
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
              onClick={onClose}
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
            prefetch
            onClick={onClose}
            className="group inline-flex items-center justify-center gap-1.5 bg-navyBtn text-white text-sm font-semibold py-2.5 rounded-lg"
          >
            <span>Tư vấn giải pháp</span>
            <ChevronRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
