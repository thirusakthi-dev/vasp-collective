'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { TextLink } from '@/shared/components/ui/TextLink';
import { worksArchiveContent } from '@/features/works/data/works';

/**
 * WorksClosing — Section 08: Archive closing.
 *
 * Restrained closing with heading, description, and link to Studio page.
 * Uses the same editorial grid and border treatment as the rest of the page.
 */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.42, ease: cubicBezier(0.16, 1, 0.3, 1) },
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

export function WorksClosing() {
  const reducedMotion = useReducedMotion();
  const { heading, description, linkLabel, linkHref } =
    worksArchiveContent.closing;

  return (
    <motion.section
      className="bg-[var(--vasp-black)] text-[var(--vasp-white)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-12 items-center px-8 md:px-12 py-12 md:py-16">
        <div className="col-span-12 md:col-span-8 border-r border-[var(--vasp-border-outline)] md:border-r flex flex-col gap-6 min-w-0">
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
            ARCHIVE NOTE
          </span>
          <motion.h2
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-white)]"
          >
            {heading}
          </motion.h2>
          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] text-[var(--vasp-muted-grey)] text-pretty min-w-0 max-w-full"
          >
            {description}
          </motion.p>
        </div>

        <div className="col-span-12 md:col-span-4 px-8 md:px-12 flex flex-col gap-6 items-start md:items-end justify-center min-w-0">
          <TextLink
            href={linkHref}
            className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] hover:text-[var(--vasp-silver)] whitespace-nowrap shrink-0"
          >
            {linkLabel}
          </TextLink>
        </div>
      </div>
    </motion.section>
  );
}
