import Link from 'next/link';
import { COMPANY_INFO, CORE_SERVICES, NAV_LINKS } from '@/data/content';

export function Footer() {
  return (
    <footer className="bg-ice border-t border-borderLine text-inkBody">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-borderLine">
          {/* Brand & Address */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-navyBtn text-white flex items-center justify-center font-display font-bold text-xs">
                LS
              </span>
              <span className="font-display font-bold text-base text-navy tracking-wide">
                {COMPANY_INFO.shortName}
              </span>
            </div>
            <p className="font-semibold text-sm text-navy leading-snug">
              {COMPANY_INFO.fullNameVi}
            </p>
            <p className="text-xs sm:text-sm text-inkMuted leading-relaxed max-w-md">
              Trụ sở chính: {COMPANY_INFO.address}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs font-medium text-tealBrand">
              <a href={COMPANY_INFO.phoneHref} className="hover:underline">
                {COMPANY_INFO.phone}
              </a>
              <span className="text-borderLine">·</span>
              <a href={COMPANY_INFO.emailHref} className="hover:underline">
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-navy">
              Liên kết nhanh
            </p>
            <ul className="space-y-2.5 text-sm text-inkMuted">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-navy transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 6 Core Pillars */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-navy">
              6 Lĩnh vực trọng tâm
            </p>
            <ul className="space-y-2 text-sm text-inkMuted">
              {CORE_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/giai-phap#${svc.id}`}
                    className="hover:text-navy transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="font-mono text-xs text-tealBrand font-semibold">
                      {svc.num}
                    </span>
                    <span>{svc.shortLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-inkMuted">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.shortName}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Hạ tầng số · Trí tuệ Nhân tạo · AI Camera · ITS · Bảo mật
          </p>
        </div>
      </div>
    </footer>
  );
}
