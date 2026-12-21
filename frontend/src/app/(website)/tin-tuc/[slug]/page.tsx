import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NEWS_ARTICLES } from '@/constants/news';
import { formatDateVi } from '@/utils/cn';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = NEWS_ARTICLES.find((a) => a.slug === params.slug);
  if (!article) return { title: 'Tin tức' };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default function NewsDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = NEWS_ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();

  return (
    <>
      <article className="bg-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <nav className="font-mono text-xs text-inkMuted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy">
              Trang chủ
            </Link>{' '}
            /{' '}
            <Link href="/tin-tuc" className="hover:text-navy">
              Tin tức
            </Link>{' '}
            /{' '}
            <span className="text-tealBrand font-semibold">{article.category}</span>
          </nav>

          <div className="flex items-center gap-3 text-xs">
            <span className="bg-ice text-tealBrand font-semibold px-3 py-1 rounded-full">
              {article.category}
            </span>
            <time className="font-mono text-inkMuted">{formatDateVi(article.date)}</time>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-navy leading-snug">
            {article.title}
          </h1>

          <p className="text-base font-medium text-inkMuted leading-relaxed border-l-2 border-tealBrand pl-4">
            {article.summary}
          </p>

          <div className="space-y-4 text-sm sm:text-base text-inkBody leading-[1.8] pt-2">
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-6 border-t border-iceHover">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="bg-ice text-navy text-xs font-medium px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
