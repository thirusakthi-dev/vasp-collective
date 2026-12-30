'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { SectionDrawingSVG } from '@/features/studio/components/StudioVisual';
import { practiceAreasContent } from '@/features/studio/data/studio';

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.3px] tabular-nums';

const headingStyle =
  'font-[Red_Hat_Display,sans-serif] text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] lg:text-[36px] lg:leading-[42px] tracking-tight font-semibold uppercase';

const bodyMdStyle =
  'font-[Commissioner,sans-serif] text-[14px] sm:text-[15px] leading-[22px] sm:leading-[24px] tracking-[0.15px] text-pretty';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: cubicBezier(0.16, 1, 0.3, 1),
    },
  },
};

export function PracticeStructure() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="min-w-0 bg-[var(--vasp-white)] text-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]"
      initial={reducedMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--vasp-border-outline)]">
        <div className="min-w-0 md:col-span-3 px-5 py-6 sm:px-6 md:px-8 md:py-12 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)]">
          <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
            {practiceAreasContent.sectionLabel}
          </span>
        </div>

        <div className="min-w-0 md:col-span-6 px-5 py-6 sm:px-6 md:px-8 md:py-12 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)]">
          <h2 className={`${headingStyle} text-[var(--vasp-black)]`}>
            {practiceAreasContent.heading}
          </h2>
        </div>

        <div className="min-w-0 md:col-span-3 px-5 py-6 sm:px-6 md:px-8 md:py-12 text-left md:text-right">
          <span
            className={`${labelStyle} text-[var(--vasp-graphite)] break-words`}
          >
            {practiceAreasContent.rightLabel}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-w-0">
        {/* Disciplinary Matrix */}
        <div className="min-w-0 md:col-span-4 p-5 sm:p-6 md:p-8 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)] flex flex-col justify-between gap-8 md:gap-10">
          <div className="flex flex-col gap-4 sm:gap-6 min-w-0">
            <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
              {practiceAreasContent.disciplinaryMatrixTitle}
            </span>

            <p
              className={`${bodyMdStyle} text-[var(--vasp-graphite)] min-w-0 max-w-full break-words`}
            >
              {practiceAreasContent.disciplinaryMatrixDescription}
            </p>
          </div>

          {/* Larger SVG Drawing */}
          <div className="w-full min-w-0 flex justify-center items-center">
            <SectionDrawingSVG className="block w-full max-w-[320px] h-auto border border-[var(--vasp-border-outline)] bg-[var(--vasp-white)]" />
          </div>

          <span
            className={`${labelStyle} text-[var(--vasp-graphite)] border-t border-[var(--vasp-border-outline)] pt-4 block`}
          >
            FIG. ST-03 // PRACTICE STRUCTURE
          </span>
        </div>

        {/* Practice Areas */}
        <div className="min-w-0 md:col-span-8 divide-y divide-[var(--vasp-border-outline)]">
          {practiceAreasContent.practices.map((practice) => (
            <div
              key={practice.num}
              className="grid grid-cols-1 md:grid-cols-12 items-start md:items-center px-5 py-6 sm:px-6 md:p-8 gap-4 md:gap-5 min-w-0"
            >
              {/* Number */}
              <div className="min-w-0 md:col-span-2">
                <span className="font-[Red_Hat_Mono,monospace] text-[48px] sm:text-[60px] md:text-[68px] leading-none text-[var(--vasp-black)] tabular-nums font-light">
                  {practice.num}
                </span>
              </div>

              {/* Title and Subtitle */}
              <div className="min-w-0 md:col-span-4">
                <h3 className="font-[Red_Hat_Display,sans-serif] text-[22px] sm:text-[24px] leading-[1.15] tracking-tight font-semibold uppercase text-[var(--vasp-black)] break-words">
                  {practice.title}
                </h3>

                <span
                  className={`${labelStyle} text-[var(--vasp-graphite)] block break-words mt-2`}
                >
                  {practice.subtitle}
                </span>
              </div>

              {/* Description */}
              <div className="min-w-0 max-w-full md:col-span-6">
                <p className="font-[Commissioner,sans-serif] text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] tracking-normal text-[var(--vasp-graphite)] text-pretty break-words">
                  {practice.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
