'use client';

import { motion } from 'framer-motion';
import { SMOOTH_EASE } from '@/lib/motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
    >
      {children}
    </motion.div>
  );
}
