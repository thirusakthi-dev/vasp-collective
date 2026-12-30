'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { locationContent } from '@/features/studio/data/studio';

/**
 * StudioLocation — Section 10: Studio Location.
 *
 * Section label + coordinates, city description, and Instagram label
 * + handle link in a three-column layout.
 */

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] tabular-nums';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: cubicBezier(0.16, 1, 0.3, 1) },
  },
};

export function StudioLocation() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-12 items-center">
        <div className="col-span-12 md:col-span-3 px-8 py-10 md:py-20 border-r border-[var(--vasp-border-outline)] md:border-r flex flex-col gap-4 min-w-0">
          <span
            className={`${labelStyle} text-[var(--vasp-silver)] tabular-nums`}
          >
            {locationContent.sectionLabel}
          </span>
          <span
            className={`${labelStyle} text-[var(--vasp-white)] tabular-nums`}
          >
            {locationContent.coordinates}
          </span>
        </div>
        <div className="col-span-12 md:col-span-5 px-8 py-10 md:py-20 border-r border-[var(--vasp-border-outline)] md:border-r flex flex-col gap-4 min-w-0">
          <span className={`${labelStyle} text-[var(--vasp-muted-grey)]`}>
            {locationContent.description}
          </span>
        </div>
        <div className="col-span-12 md:col-span-4 px-8 py-10 md:py-20 flex items-center justify-between min-w-0">
          <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
            {locationContent.instagramLabel}
          </span>
          <a
            href={`https://www.instagram.com/${locationContent.instagramHandle.replace('@', '')}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-[Red_Hat_Mono,monospace] text-[14px] uppercase tracking-[1px] text-[var(--vasp-silver)] hover:text-[var(--vasp-white)] underline underline-offset-4"
          >
            {locationContent.instagramHandle}
          </a>
        </div>
      </div>
    </motion.section>
  );
}
