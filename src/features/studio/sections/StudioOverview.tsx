'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { ImageFrame } from '@/shared/components/ui/ImageFrame';
import { studioOverviewContent } from '@/features/studio/data/studio';

/**
 * StudioOverview — Section 04: Studio Overview.
 *
 * Architectural image on the left (desktop), heading, body paragraphs,
 * and disciplinary focus/value on the right (desktop).
 */

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] tabular-nums';
const headingStyle =
  'font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase';
const bodyLgStyle =
  'font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] text-pretty';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: cubicBezier(0.16, 1, 0.3, 1) },
  },
};

const textVariants = {
  hidden: { x: -14, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: cubicBezier(0.16, 1, 0.3, 1),
      delay: 0.05,
    },
  },
};

export function StudioOverview() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="col-span-12 md:col-span-7 border-r border-[var(--vasp-border-outline)] relative overflow-hidden min-h-[480px] md:min-h-[480px]">
          <ImageFrame
            src={studioOverviewContent.imageSrc}
            alt={studioOverviewContent.imageAlt}
            caption={studioOverviewContent.imageCaptionLabel}
            height={studioOverviewContent.imageHeight}
            className="border-[var(--vasp-border-outline)]"
            loading="eager"
          />
        </div>

        <div className="col-span-12 md:col-span-5 px-8 py-10 md:py-24 flex flex-col justify-between gap-24 min-w-0">
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="flex flex-col gap-20"
          >
            <span
              className={`${labelStyle} text-[var(--vasp-silver)] tabular-nums`}
            >
              {studioOverviewContent.sectionLabel}
            </span>
            <h2 className={`${headingStyle} text-[var(--vasp-white)]`}>
              {studioOverviewContent.heading}
            </h2>
            {studioOverviewContent.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`${bodyLgStyle} text-[var(--vasp-muted-grey)] min-w-0 max-w-full`}
              >
                {p}
              </p>
            ))}
          </motion.div>

          <div className="border-t border-[var(--vasp-border-outline)] pt-8 flex items-center justify-between">
            <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
              {studioOverviewContent.disciplinaryFocus}
            </span>
            <span className={`${labelStyle} text-[var(--vasp-white)]`}>
              {studioOverviewContent.disciplinaryValue}
            </span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
