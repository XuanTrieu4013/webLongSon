import Link from 'next/link';
import { COMPANY_INFO, NAV_LINKS } from '@/constants/company';
import { SERVICE_NAV_ITEMS } from '@/constants/nav';
import { BrandLogo } from '@/components/common/BrandLogo';

export function Footer() {
  return (
    <footer className="bg-ice border-t border-borderLine text-inkBody">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-borderLine">
          {/* Brand & Address */}
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center group">
              <BrandLogo />
            </Link>
            <div className="space-y-1.5">
              <p className="font-semibold text-sm text-navy leading-snug">
                {COMPANY_INFO.fullNameVi}
              </p>
              <p className="text-xs sm:text-sm text-inkMuted leading-relaxed">
                MST:{' '}
                <span className="font-mono font-medium text-inkBody">
                  {COMPANY_INFO.taxCode}
                </span>
              </p>
              <p className="text-xs sm:text-sm text-inkMuted leading-relaxed max-w-md">
                Trụ sở chính: {COMPANY_INFO.address}
              </p>
            </div>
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
            <ul className="space-y-2 text-sm text-inkMuted">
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
              {SERVICE_NAV_ITEMS.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/dich-vu/${svc.id}`}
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

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-inkMuted">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.shortName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/chinh-sach-bao-mat" className="hover:text-navy transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="/dieu-khoan" className="hover:text-navy transition-colors">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
