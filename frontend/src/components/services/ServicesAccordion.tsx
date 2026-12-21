'use client';

import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDownIcon, ChevronRightIcon } from '@/components/common/NavIcons';

export interface ServiceAccordionItem {
  id: string;
  num: string;
  code: string;
  title: string;
  summary: string;
  image: string;
  bullets: string[];
  tags: string[];
}

interface ServicesAccordionProps {
  items: ServiceAccordionItem[];
}

export function ServicesAccordion({ items }: ServicesAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');
  const [visitedIds, setVisitedIds] = useState<Record<string, true>>(() =>
    items[0] ? { [items[0].id]: true } : {}
  );
  const preloadedRef = useRef<Set<string>>(new Set());

  const preloadImage = useCallback((src: string) => {
    if (typeof window === 'undefined' || preloadedRef.current.has(src)) return;
    preloadedRef.current.add(src);
    const img = new window.Image();
    img.decoding = 'async';
    img.src = src;
  }, []);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
    setVisitedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <div className="space-y-3">
      {items.map((svc, idx) => {
        const isOpen = openId === svc.id;
        const isMounted = isOpen || Boolean(visitedIds[svc.id]);

        return (
          <div
            key={svc.id}
            id={svc.id}
            className={`scroll-mt-24 border rounded-2xl transition-colors duration-150 overflow-hidden ${
              isOpen
                ? 'border-tealBrand bg-white shadow-sm'
                : 'border-borderLine bg-white hover:border-tealBrand/60'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(svc.id)}
              onMouseEnter={() => preloadImage(svc.image)}
              onFocus={() => preloadImage(svc.image)}
              aria-expanded={isOpen}
              aria-controls={`service-panel-${svc.id}`}
              className="w-full text-left px-5 sm:px-7 py-5 flex items-center justify-between gap-4 transition-colors hover:bg-pageBase/60"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md shrink-0 transition-colors ${
                    isOpen ? 'bg-navyBtn text-white' : 'bg-ice text-tealBrand'
                  }`}
                >
                  {svc.num}
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-semibold text-tealBrand uppercase tracking-wider">
                    {svc.code}
                  </span>
                  <h2 className="font-display font-bold text-base sm:text-xl text-navy leading-snug mt-0.5">
                    {svc.title}
                  </h2>
                </div>
              </div>

              <span
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                  isOpen
                    ? 'bg-navyBtn text-white shadow-sm'
                    : 'bg-[#EAEFF4] text-navy hover:bg-ice'
                }`}
              >
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            {isMounted && (
              <div
                id={`service-panel-${svc.id}`}
                hidden={!isOpen}
                className={
                  isOpen
                    ? 'px-5 sm:px-7 pb-7 pt-2 border-t border-iceHover grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start'
                    : 'hidden'
                }
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="relative overflow-hidden rounded-xl border border-iceBorder aspect-[16/10] bg-navy">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      priority={idx === 0}
                      decoding="async"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-sm text-inkMuted leading-relaxed">{svc.summary}</p>
                </div>

                <div className="lg:col-span-7 space-y-5 lg:border-l lg:border-iceHover lg:pl-7">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-tealBrand mb-3">
                      Hạng mục triển khai chính
                    </p>
                    <ul className="space-y-2.5 text-sm text-inkBody">
                      {svc.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="text-tealBrand font-bold mt-0.5">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-ice text-navy text-xs font-medium px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-iceHover flex flex-wrap items-center gap-3">
                    <Link
                      href={`/dich-vu/${svc.id}`}
                      prefetch
                      className="group inline-flex items-center gap-1.5 bg-navyBtn hover:bg-navy text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all active:scale-[0.97]"
                    >
                      <span>Xem chi tiết dịch vụ</span>
                      <ChevronRightIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/lien-he"
                      prefetch
                      className="inline-flex items-center gap-2 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all active:scale-[0.97]"
                    >
                      <span>Nhận tư vấn</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
