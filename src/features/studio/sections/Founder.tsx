'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { PortraitPlaceholder } from '@/features/studio/components/StudioVisual';
import { founderContent } from '@/features/studio/data/studio';

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.3px] tabular-nums';

const headingStyle =
  'font-[Red_Hat_Display,sans-serif] text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] lg:text-[36px] lg:leading-[42px] tracking-tight font-semibold uppercase';

const bodyStyle =
  'font-[Commissioner,sans-serif] text-[15px] sm:text-[16px] leading-[24px] sm:leading-[27px] tracking-normal text-pretty';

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

export function Founder() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="bg-[var(--vasp-white)] text-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]"
      initial={reducedMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--vasp-border-outline)]">
        <div className="md:col-span-3 px-5 py-6 sm:px-6 md:px-8 md:py-10 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)]">
          <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
            {founderContent.sectionLabel}
          </span>
        </div>

        <div className="md:col-span-6 px-5 py-6 sm:px-6 md:px-8 md:py-10 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)]">
          <h2 className={`${headingStyle} text-[var(--vasp-black)]`}>
            {founderContent.heading}
          </h2>
        </div>

        <div className="md:col-span-3 px-5 py-6 sm:px-6 md:px-8 md:py-10 text-left md:text-right">
          <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
            {founderContent.rightLabel}
          </span>
        </div>
      </div>

      {/* Founder Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Portrait */}
        <div className="md:col-span-5 p-5 sm:p-6 md:p-8 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)] flex flex-col gap-5 min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--vasp-border-outline)] pb-4">
            <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
              {founderContent.portraitCaptionLabel}
            </span>
            <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
              {founderContent.portraitCaption}
            </span>
          </div>

          <div className="min-h-[300px] sm:min-h-[360px] border border-[var(--vasp-border-outline)] bg-[var(--vasp-white)] p-5 sm:p-7 flex flex-col items-center justify-center gap-6">
            <div className="w-full flex justify-center items-center">
              <div className="w-full max-w-[220px] flex justify-center items-center">
                <PortraitPlaceholder />
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-[1px] text-[var(--vasp-black)]">
                AUTHENTIC PORTRAIT PENDING
              </span>
              <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
                RESERVED FOR VERIFIED FOUNDER PHOTOGRAPH
              </span>
            </div>
          </div>
        </div>

        {/* Founder Information */}
        <div className="md:col-span-7 p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col justify-between gap-10 md:gap-12 min-w-0">
          <div className="flex flex-col gap-7 md:gap-9 min-w-0">
            {/* Name and Role */}
            <div className="flex flex-col gap-3">
              <h3 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[1.05] sm:text-[42px] lg:text-[48px] tracking-tight font-semibold uppercase text-[var(--vasp-black)] break-words">
                {founderContent.name}
              </h3>

              <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
                {founderContent.role}
              </span>
            </div>

            {/* Biography */}
            <div className="border-t border-[var(--vasp-border-outline)] pt-6 md:pt-8 flex flex-col gap-5 md:gap-6">
              {founderContent.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`${bodyStyle} text-[var(--vasp-graphite)] min-w-0 max-w-full break-words`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Founder Details */}
          <div className="flex flex-wrap border-t border-[var(--vasp-border-outline)]">
            {founderContent.profileGrid.map(({ label, value }) => (
              <div
                key={label}
                className="flex-1 basis-[140px] min-w-0 py-5 pr-4 flex flex-col gap-2"
              >
                <span className={`${labelStyle} text-[var(--vasp-graphite)]`}>
                  {label}
                </span>

                <span className="font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-[0.8px] text-[var(--vasp-black)] break-words">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
