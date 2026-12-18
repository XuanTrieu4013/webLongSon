import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'LONGSON INVEST — Hạ tầng số, Trí tuệ Nhân tạo & Giải pháp Công nghệ',
    template: '%s | LONGSON INVEST',
  },
  description:
    'Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST) cung cấp giải pháp phần mềm & AI, máy chủ – mạng doanh nghiệp, chuyển đổi số, camera IP/AI, giao thông thông minh (ITS) và an toàn bảo mật hệ thống.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-pageBase text-inkBody antialiased selection:bg-navyBtn selection:text-white min-h-screen flex flex-col">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
