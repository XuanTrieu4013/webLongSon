import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Inter, JetBrains_Mono } from 'next/font/google';
import { COMPANY_INFO } from '@/constants/company';
import { safeJsonLd } from '@/lib/security';
import './globals.css';

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700', '800'],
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://longson.vn';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: COMPANY_INFO.fullNameVi,
    template: `%s | ${COMPANY_INFO.fullNameVi}`,
  },
  description:
    'Công ty TNHH Đầu tư Hạ tầng và Thương mại Long Sơn (LONGSON INVEST) cung cấp giải pháp phần mềm & AI, máy chủ – mạng doanh nghiệp, chuyển đổi số, camera IP/AI, giao thông thông minh (ITS) và an toàn bảo mật hệ thống.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: siteUrl,
    siteName: COMPANY_INFO.shortName,
    title: COMPANY_INFO.fullNameVi,
    description:
      'Giải pháp phần mềm & AI, hạ tầng máy chủ – mạng doanh nghiệp, chuyển đổi số, AI Camera, giao thông thông minh (ITS) và an toàn bảo mật.',
  },
  twitter: {
    card: 'summary_large_image',
    title: COMPANY_INFO.fullNameVi,
    description:
      'Hạ tầng số, Trí tuệ Nhân tạo (AI), AI Camera, Giao thông Thông minh ITS và An toàn Bảo mật.',
  },
  icons: {
    icon: [
      { url: '/images/logo/longson-logo.png', type: 'image/png', sizes: '120x120' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: '/images/logo/apple-touch-icon.png',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY_INFO.fullNameVi,
  alternateName: COMPANY_INFO.shortName,
  taxID: COMPANY_INFO.taxCode,
  url: siteUrl,
  logo: `${siteUrl}/images/logo/longson-logo.png`,
  foundingDate: COMPANY_INFO.foundedYear,
  email: COMPANY_INFO.email,
  telephone: COMPANY_INFO.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '556 Trần Khát Chân, quận Hai Bà Trưng',
    addressLocality: 'Hà Nội',
    addressCountry: 'VN',
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
