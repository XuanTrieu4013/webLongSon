import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRightIcon } from '@/components/common/NavIcons';
import { FEATURED_PROJECTS } from '@/constants/projects';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.id }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = FEATURED_PROJECTS.find((p) => p.id === params.slug);
  if (!project) return { title: 'Dự án' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = FEATURED_PROJECTS.find((p) => p.id === params.slug);
  if (!project) notFound();

  return (
    <>
      <section className="tech-grid-bg py-14 md:py-20 border-b border-borderLine">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-5">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <Link href="/du-an" className="hover:text-navy">
              Dự án
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">{project.category}</span>
          </nav>

          <span className="inline-block bg-ice border border-iceBorder text-tealBrand text-xs font-semibold px-3 py-1 rounded-full">
            {project.category}
          </span>

          <h1 className="font-display font-bold text-3xl/[1.32] sm:text-4xl/[1.34] text-navy">
            {project.title}
          </h1>

          <p className="text-base text-inkMuted leading-relaxed">{project.summary}</p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-ice border border-iceBorder rounded-2xl p-6 space-y-1.5">
              <p className="font-mono text-xs font-semibold uppercase text-tealBrand">
                KẾT QUẢ ĐẠT ĐƯỢC
              </p>
              <p className="font-display font-bold text-lg text-navy">{project.outcome}</p>
            </div>
            <div className="bg-pageBase border border-borderLine rounded-2xl p-6 space-y-1.5">
              <p className="font-mono text-xs font-semibold uppercase text-tealBrand">
                LĨNH VỰC KHÁCH HÀNG
              </p>
              <p className="font-display font-bold text-lg text-navy">
                {project.clientSector || 'Doanh nghiệp & Tổ chức'}
              </p>
            </div>
          </div>

          {project.scope && project.scope.length > 0 && (
            <div className="border border-borderLine rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display font-bold text-xl text-navy">
                Phạm vi &amp; hạng mục triển khai
              </h2>
              <ul className="space-y-2.5 text-sm text-inkBody">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-tealBrand font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-iceHover">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-ice text-navy text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/lien-he"
              className="group inline-flex items-center gap-1.5 bg-navyBtn hover:bg-navy text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <span>Trao đổi bài toán tương tự</span>
              <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
