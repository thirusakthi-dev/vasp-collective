'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { ImageFrame } from '@/shared/components/ui/ImageFrame';
import {
  studioIdentificationContent,
  studioOverviewContent,
} from '@/features/studio/data/studio';

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.3px]';

const bodyStyle =
  'font-[Commissioner,sans-serif] text-[15px] sm:text-[16px] lg:text-[17px] leading-[25px] sm:leading-[27px] text-pretty';

const variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: cubicBezier(0.16, 1, 0.3, 1),
    },
  },
};

const textVariants = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: cubicBezier(0.16, 1, 0.3, 1),
      delay: 0.08,
    },
  },
};

export function StudioIntroduction() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="studio-identification"
      className="bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={variants}
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Editorial introduction */}
        <div className="md:col-span-7 p-5 sm:p-7 md:p-8 lg:p-12 flex flex-col justify-between gap-12 md:gap-16 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)] min-w-0">
          <motion.div
            variants={textVariants}
            className="flex flex-col gap-8 md:gap-10"
          >
            <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
              THE STUDIO
            </span>

            <h2 className="font-[Red_Hat_Display,sans-serif] text-[34px] sm:text-[42px] lg:text-[52px] leading-[1.05] tracking-tight font-semibold uppercase max-w-[700px]">
              AN INDEPENDENT APPROACH TO ARCHITECTURE AND SPACE.
            </h2>

            <p
              className={`${bodyStyle} text-[var(--vasp-muted-grey)] max-w-[620px]`}
            >
              {studioIdentificationContent.description}
            </p>

            <div className="flex flex-col gap-5 max-w-[620px]">
              {studioOverviewContent.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`${bodyStyle} text-[var(--vasp-muted-grey)]`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Practice information */}
          <div className="grid grid-cols-2 gap-6 border-t border-[var(--vasp-border-outline)] pt-6">
            <div className="flex flex-col gap-2 min-w-0">
              <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
                PRACTICE
              </span>
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-wide text-[var(--vasp-white)] break-words">
                {studioIdentificationContent.practice}
              </span>
            </div>

            <div className="flex flex-col gap-2 min-w-0">
              <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
                FOUNDER
              </span>
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-wide text-[var(--vasp-white)] break-words">
                {studioIdentificationContent.founder}
              </span>
            </div>
          </div>
        </div>

        {/* Architectural image */}
        <div className="md:col-span-5 p-5 sm:p-7 md:p-8 lg:p-10 flex flex-col gap-5 min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--vasp-border-outline)] pb-4">
            <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
              {studioIdentificationContent.imageCaptionLabel}
            </span>
            <span className={`${labelStyle} text-[var(--vasp-muted-grey)]`}>
              01 / 01
            </span>
          </div>

          <ImageFrame
            src={studioIdentificationContent.imageSrc}
            alt={studioIdentificationContent.imageAlt}
            caption={studioIdentificationContent.imageCaption}
            captionLabel={studioIdentificationContent.imageCaptionLabel}
            height="clamp(280px, 42vw, 480px)"
            className="border-[var(--vasp-border-outline)]"
          />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[var(--vasp-border-outline)] pt-5">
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
