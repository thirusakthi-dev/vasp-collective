'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { methodologyContent } from '@/features/studio/data/studio';

/**
 * Methodology — Section 07: Methodology (Approach).
 *
 * Five-stage horizontal sequence (grid-cols-5 on desktop):
 * Observe → Question → Explore → Compose → Experience.
 */

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] tabular-nums';
const headingStyle =
  'font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase';
const bodyMdStyle =
  'font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] text-pretty';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: cubicBezier(0.16, 1, 0.3, 1) },
  },
};

export function Methodology() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-12 items-center border-b border-[var(--vasp-border-outline)]">
        <div className="col-span-12 md:col-span-3 px-8 py-10 md:py-16 border-b md:border-b-0 border-r border-[var(--vasp-border-outline)] md:border-r">
          <span
            className={`${labelStyle} text-[var(--vasp-silver)] tabular-nums`}
          >
            {methodologyContent.sectionLabel}
          </span>
        </div>
        <div className="col-span-12 md:col-span-6 px-8 py-10 md:py-16 border-b md:border-b-0 border-r border-[var(--vasp-border-outline)] md:border-r">
          <h2 className={`${headingStyle} text-[var(--vasp-white)]`}>
            {methodologyContent.heading}
          </h2>
        </div>
        <div className="col-span-12 md:col-span-3 px-8 py-10 md:py-16 text-right">
          <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
            {methodologyContent.rightLabel}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 divide-x divide-[var(--vasp-border-outline)]">
        {methodologyContent.stages.map((stage) => (
          <div
            key={stage.num}
            className="p-4 md:p-8 flex flex-col justify-between gap-16 min-w-0"
          >
            <div className="flex flex-col gap-6 border-b border-[var(--vasp-border-outline)] pb-8">
              <span
                className={`${labelStyle} text-[var(--vasp-silver)] tabular-nums`}
              >
                {stage.num}
              </span>
              <h3 className={`${headingStyle} text-[var(--vasp-white)]`}>
                {stage.title}
              </h3>
            </div>
            <p
              className={`${bodyMdStyle} text-[var(--vasp-muted-grey)] min-w-0 max-w-full`}
            >
              {stage.description}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
