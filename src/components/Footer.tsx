import Link from 'next/link';
import { NAV_LINKS } from '@/data/content';

export function Footer() {
  return (
    <footer className="bg-obsidian text-paper pt-20 pb-10 border-t border-hairlineDark">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Top 4-column directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-hairlineDark">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/50">
              LONG SƠN · AI & SỐ HÓA DOANH NGHIỆP
            </p>
            <h2 className="mt-4 font-serif text-2xl sm:text-3xl leading-[1.2] text-paper max-w-[400px]">
              Xây dựng hạ tầng công nghệ vững chắc cho doanh nghiệp Việt Nam bước vào kỷ nguyên AI.
            </h2>
            <div className="mt-8">
              <Link
                href="/lien-he"
                className="inline-flex items-center gap-3 bg-paper text-obsidian px-6 py-3 text-xs font-mono uppercase tracking-[0.14em] hover:bg-paperAlt transition-colors group"
              >
                <span>Bắt đầu trao đổi</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 mb-5">
              ĐIỀU HƯỚNG
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-paper/75 hover:text-paper transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 mb-5">
              TRỤ CỘT
            </p>
            <ul className="space-y-3 text-sm text-paper/75">
              <li>
                <Link href="/giai-phap#ai-ung-dung" className="hover:text-paper transition-colors">
                  Trí tuệ nhân tạo
                </Link>
              </li>
              <li>
                <Link href="/giai-phap#so-hoa" className="hover:text-paper transition-colors">
                  Số hóa & ERP/CRM
                </Link>
              </li>
              <li>
                <Link href="/giai-phap#du-lieu" className="hover:text-paper transition-colors">
                  Nền tảng Dữ liệu
                </Link>
              </li>
              <li>
                <Link href="/giai-phap#ha-tang" className="hover:text-paper transition-colors">
                  Hạ tầng & Bảo mật
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45 mb-5">
              LIÊN HỆ
            </p>
            <div className="space-y-3 text-sm text-paper/75">
              <p>contact@longson.vn</p>
              <p>024 3999 8868 · 028 3888 6699</p>
              <p className="text-paper/55 text-xs leading-relaxed pt-2">
                Văn phòng Hà Nội: Quận Cầu Giấy, Hà Nội
                <br />
                Văn phòng TP.HCM: Quận 1, TP. Hồ Chí Minh
              </p>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Brand Lockup */}
        <div className="pt-12 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="font-serif text-[3.5rem] sm:text-[5.5rem] lg:text-[7.5rem] leading-[0.88] tracking-[-0.03em] text-paper/95 select-none">
            Long Sơn.
          </p>
          <div className="font-mono text-[11px] text-paper/45 space-y-1 sm:text-right">
            <p>© {new Date().getFullYear()} CÔNG TY CÔNG NGHỆ LONG SƠN</p>
            <p>ALL RIGHTS RESERVED · ENTERPRISE AI & DIGITAL TRANSFORMATION</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
