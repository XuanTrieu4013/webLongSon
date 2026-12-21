'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { BrandLogo } from '@/components/common/BrandLogo';

const ADMIN_NAV = [
  { label: 'Tổng quan', href: '/admin' },
  { label: 'Dịch vụ', href: '/admin/services' },
  { label: 'Dự án', href: '/admin/projects' },
  { label: 'Tin tức', href: '/admin/news' },
  { label: 'Yêu cầu liên hệ', href: '/admin/contacts' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  // Do not wrap the standalone login page with admin chrome
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/auth', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
    } finally {
      router.replace('/admin/login');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex bg-pageBase text-inkBody">
      <aside className="w-64 bg-navy text-white hidden md:flex flex-col justify-between p-6">
        <div className="space-y-8">
          <Link href="/admin" className="inline-flex items-center group">
            <BrandLogo variant="light" size="sm" subtitle="ADMIN CONSOLE" />
          </Link>

          <nav className="space-y-1.5" aria-label="Điều hướng quản trị">
            {ADMIN_NAV.map((item) => {
              const active =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={`block px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? 'bg-white/15 text-white font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors disabled:opacity-60"
          >
            {loggingOut ? 'Đang đăng xuất...' : 'Đăng xuất phiên quản trị'}
          </button>
          <Link
            href="/"
            className="block px-3.5 text-xs font-mono text-amberAccent hover:underline"
          >
            ← Quay về Website công khai
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-borderLine px-6 flex items-center justify-between gap-4">
          <p className="font-display font-bold text-sm text-navy truncate">
            Bảng điều khiển quản trị LONGSON INVEST
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="text-xs font-semibold text-tealBrand hover:text-navy transition-colors"
            >
              Xem Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="md:hidden text-xs font-semibold text-red-700 hover:underline"
            >
              Đăng xuất
            </button>
          </div>
        </header>
        <nav
          className="md:hidden bg-white border-b border-borderLine px-4 py-2 flex items-center gap-1.5 overflow-x-auto"
          aria-label="Điều hướng quản trị di động"
        >
          {ADMIN_NAV.map((item) => {
            const active =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-navyBtn text-white font-semibold'
                    : 'text-inkMuted hover:bg-ice hover:text-navy font-medium'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
