'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { worksArchiveContent } from '@/features/works/data/works';

/**
 * WorksIntroduction — Section 03: Archive header / editorial introduction.
 *
 * Desktop:
 * - Horizontal grid composition (7/5 split).
 *
 * Mobile:
 * - Stacked vertical layout.
 * - Responsive heading and spacing.
 */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: cubicBezier(0.16, 1, 0.3, 1),
    },
  },
};

const textVariants = {
  hidden: { x: -14, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: cubicBezier(0.16, 1, 0.3, 1),
      delay: 0.05,
    },
  },
};

export function WorksIntroduction() {
  const reducedMotion = useReducedMotion();
  const { introduction } = worksArchiveContent;

  return (
    <motion.section
      className="w-full min-w-0 bg-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Editorial Heading + Description */}
      <motion.div
        variants={textVariants}
        initial="hidden"
        whileInView={reducedMotion ? {} : 'visible'}
        viewport={{ once: true }}
        className="grid grid-cols-12 items-end px-5 sm:px-8 md:px-12 py-10 sm:py-12 md:py-16 gap-8 md:gap-12 min-w-0"
      >
        {/* Heading */}
        <div className="col-span-12 min-w-0 md:col-span-7">
          <h1 className="max-w-full break-words font-[Red_Hat_Display,sans-serif] text-[clamp(36px,9vw,64px)] md:text-[88px] leading-[1] md:leading-[84px] tracking-[-1.6px] md:tracking-[-2.6px] font-bold uppercase text-[var(--vasp-white)]">
            {introduction.heading}
          </h1>
        </div>

        {/* Description */}
        <div className="col-span-12 min-w-0 md:col-span-5 flex flex-col gap-3 border-l border-[var(--vasp-border-outline)] pl-5 sm:pl-6 md:pl-16">
          <p className="font-[Commissioner,sans-serif] text-[15px] sm:text-[16px] md:text-[18px] leading-[1.65] md:leading-[28px] tracking-[0px] text-[var(--vasp-muted-grey)] text-pretty min-w-0 max-w-full">
            {introduction.description}
          </p>

          <span className="font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] break-words">
            {introduction.archiveNote}
          </span>
        </div>
      </motion.div>
    </motion.section>
  );
}
