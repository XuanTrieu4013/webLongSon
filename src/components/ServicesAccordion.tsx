'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CORE_SERVICES } from '@/data/content';
import { SMOOTH_EASE } from '@/lib/motion';
import { ChevronDownIcon, ChevronRightIcon } from './NavIcons';

export function ServicesAccordion() {
  const [openId, setOpenId] = useState<string>(CORE_SERVICES[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-3">
      {CORE_SERVICES.map((svc) => {
        const isOpen = openId === svc.id;
        return (
          <div
            key={svc.id}
            id={svc.id}
            className={`scroll-mt-24 border rounded-2xl transition-colors duration-200 overflow-hidden ${
              isOpen
                ? 'border-tealBrand bg-white shadow-sm'
                : 'border-borderLine bg-white hover:border-tealBrand/60'
            }`}
          >
            {/* Accordion Trigger Row */}
            <button
              type="button"
              onClick={() => toggle(svc.id)}
              aria-expanded={isOpen}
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

              <motion.span
                whileTap={{ scale: 0.94 }}
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? 'bg-navyBtn text-white shadow-sm'
                    : 'bg-[#EAEFF4] text-navy hover:bg-ice'
                }`}
              >
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-250 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </motion.span>
            </button>

            {/* Smooth Collapsible Body */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-7 pb-7 pt-2 border-t border-iceHover grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left: Nano Banana Image */}
                    <div className="lg:col-span-5 space-y-3">
                      <div className="overflow-hidden rounded-xl border border-iceBorder aspect-[16/10] bg-navy">
                        <img
                          src={svc.image}
                          alt={svc.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-sm text-inkMuted leading-relaxed">{svc.summary}</p>
                    </div>

                    {/* Right: Bullets, Tags & Actions */}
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
                          href={`/giai-phap/${svc.id}`}
                          className="group inline-flex items-center gap-1.5 bg-navyBtn hover:bg-navy text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all active:scale-[0.97]"
                        >
                          <span>Xem chi tiết dịch vụ</span>
                          <ChevronRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                        <Link
                          href="/lien-he"
                          className="inline-flex items-center gap-2 bg-white hover:bg-ice text-tealBrand border border-tealBrand text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all active:scale-[0.97]"
                        >
                          <span>Nhận tư vấn</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
