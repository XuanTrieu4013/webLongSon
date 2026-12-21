'use client';

import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/data/content';
import { fadeUp, staggerGrid } from '@/lib/motion';

export function ProcessSteps() {
  return (
    <section className="bg-ice py-16 md:py-24 border-b border-borderLine">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-tealBrand">
            QUY TRÌNH TRIỂN KHAI
          </p>
          <h2 className="font-display font-bold text-2xl/[1.3] sm:text-3xl/[1.3] md:text-[2.15rem]/[1.3] text-navy mt-1.5 tracking-[-0.015em]">
            5 bước chuẩn hóa từ khảo sát tới vận hành
          </h2>
        </div>

        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {PROCESS_STEPS.map((step) => (
            <motion.div
              key={step.num}
              variants={fadeUp}
              className="bg-white border border-borderLine rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-3">
                <span
                  className={`inline-block font-mono text-xs font-bold px-3 py-1 rounded-full ${
                    step.isFinal
                      ? 'bg-amberAccent text-navy'
                      : 'bg-navyBtn text-white'
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-[15px] text-navy leading-snug">
                  {step.title}
                </h3>
                <p className="text-[13px] text-inkMuted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
