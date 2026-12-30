'use client';

import { useState } from 'react';
import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { DatumOverlaySVG } from '@/features/studio/components/StudioVisual';
import { ImageFrame } from '@/shared/components/ui/ImageFrame';
import { distinctionContent } from '@/features/studio/data/studio';

const labelStyle =
  'font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.3px] tabular-nums';

const headingStyle =
  'font-[Red_Hat_Display,sans-serif] text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.1] tracking-tight font-semibold uppercase';

const bodyMdStyle =
  'font-[Commissioner,sans-serif] text-[14px] sm:text-[15px] leading-[22px] sm:leading-[24px] tracking-[0.15px] text-pretty';

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: cubicBezier(0.16, 1, 0.3, 1) },
  },
};

export function OurDistinction() {
  const reducedMotion = useReducedMotion();
  const [datumVisible, setDatumVisible] = useState(false);

  return (
    <motion.section
      className="bg-[var(--vasp-black)] text-[var(--vasp-white)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Section header */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border-b border-[var(--vasp-border-outline)]">
        <div className="md:col-span-3 px-5 sm:px-6 md:px-8 py-6 md:py-12 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)] flex flex-row md:flex-col justify-between gap-4">
          <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
            {distinctionContent.sectionLabel}
          </span>
          <span className={`${labelStyle} text-[var(--vasp-silver)]`}>
            {distinctionContent.subtitle}
          </span>
        </div>

        <div className="md:col-span-9 px-5 sm:px-6 md:px-8 py-7 md:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 md:gap-10 min-w-0">
          <h2
            className={`${headingStyle} text-[var(--vasp-white)] max-w-[680px]`}
          >
            {distinctionContent.heading}
          </h2>

          <button
            type="button"
            aria-pressed={datumVisible}
            onClick={() => setDatumVisible((prev) => !prev)}
            className="w-full sm:w-auto px-5 py-3 sm:px-6 sm:py-3 bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border border-[var(--vasp-muted-grey)] font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] uppercase tracking-[1.2px] shrink-0 transition-colors duration-200 hover:border-[var(--vasp-white)]"
          >
            {datumVisible ? 'HIDE DATUM LINES' : 'SHOW DATUM LINES'}
          </button>
        </div>
      </div>

      {/* Differentiators and image */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-b md:border-b-0 md:border-r border-[var(--vasp-border-outline)]">
          {distinctionContent.differentiators.map((diff, i) => (
            <article
              key={diff.num}
              className={`p-5 sm:p-6 md:p-7 min-w-0 flex flex-col justify-between gap-8 md:gap-10 border-b border-[var(--vasp-border-outline)] ${
                i % 2 === 0
                  ? 'sm:border-r sm:border-[var(--vasp-border-outline)]'
                  : ''
              }`}
            >
              <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1px] text-[var(--vasp-silver)] tabular-nums">
                {diff.num} {diff.label}
              </span>

              <div className="flex flex-col gap-3 md:gap-4">
                <h3 className={`${headingStyle} text-[var(--vasp-white)]`}>
                  {diff.title}
                </h3>
                <p
                  className={`${bodyMdStyle} text-[var(--vasp-muted-grey)] min-w-0 max-w-full break-words`}
                >
                  {diff.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="md:col-span-5 relative bg-[var(--vasp-near-black)] min-w-0 overflow-hidden">
          <div className="relative h-[340px] sm:h-[420px] md:h-full md:min-h-[480px]">
            <ImageFrame
              src={distinctionContent.imageSrc}
              alt={distinctionContent.imageAlt}
              caption={distinctionContent.imageCaption}
              captionLabel={distinctionContent.imageCaptionLabel}
              height="100%"
              className="h-full w-full border-[var(--vasp-border-outline)]"
            />

            <div
              className={`absolute inset-0 ${
                datumVisible ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none bg-[var(--vasp-black)]/[0.65] p-5 sm:p-8 flex items-center justify-center`}
            >
              <DatumOverlaySVG isVisible={datumVisible} />
            </div>

            <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 max-w-[calc(100%-2.5rem)] bg-[var(--vasp-black)]/[0.9] border border-[var(--vasp-border-outline)] px-4 py-3">
              <span className={`${labelStyle} text-[var(--vasp-white)]`}>
                {distinctionContent.imageCaptionLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
