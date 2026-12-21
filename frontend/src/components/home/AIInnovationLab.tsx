import Link from 'next/link';
import { DEPLOYMENT_MODELS } from '@/constants/services';
import { ChevronRightIcon } from '@/components/common/NavIcons';

export function AIInnovationLab() {
  return (
    <section className="hero-navy-surface text-white py-16 md:py-20 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amberAccent">
              AI INNOVATION LAB · KIẾN TRÚC TRIỂN KHAI
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mt-1.5 leading-snug">
              Triển khai AI linh hoạt, bảo toàn chủ quyền dữ liệu tổ chức
            </h2>
          </div>
          <Link
            href="/giai-phap-ai"
            className="group inline-flex items-center gap-1.5 bg-amberAccent hover:bg-amberHover text-navy font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors w-fit shrink-0"
          >
            <span>Xem kiến trúc AI</span>
            <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DEPLOYMENT_MODELS.map((model) => (
            <div
              key={model.code}
              className="bg-white/5 border border-white/15 rounded-2xl p-6 space-y-2.5 backdrop-blur-sm"
            >
              <span className="font-mono text-xs font-bold text-amberAccent">
                {model.code}
              </span>
              <h3 className="font-display font-bold text-base text-white">
                {model.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {model.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
