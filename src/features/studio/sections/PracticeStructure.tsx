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

const practiceColors = [
  {
    text: '#8B5CF6',
    border: '#DDD6FE',
    background: '#F5F3FF',
  },
  {
    text: '#3B82F6',
    border: '#BFDBFE',
    background: '#EFF6FF',
  },
  {
    text: '#D97706',
    border: '#FDE68A',
    background: '#FFFBEB',
  },
  {
    text: '#DB2777',
    border: '#FBCFE8',
    background: '#FDF2F8',
  },
];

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
      className="min-w-0 bg-[#FAFAF9] text-[#171717] border-b border-[#D6D3D1]"
      initial={reducedMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#D6D3D1]">
        <div className="min-w-0 md:col-span-3 px-5 py-6 sm:px-6 md:px-8 md:py-12 border-b md:border-b-0 md:border-r border-[#D6D3D1]">
          <span className={`${labelStyle} `}>
            {practiceAreasContent.sectionLabel}
          </span>
        </div>

        <div className="min-w-0 md:col-span-6 px-5 py-6 sm:px-6 md:px-8 md:py-12 border-b md:border-b-0 md:border-r border-[#D6D3D1]">
          <h2 className={`${headingStyle} text-[#171717]`}>
            {practiceAreasContent.heading}
          </h2>
        </div>

        <div className="min-w-0 md:col-span-3 px-5 py-6 sm:px-6 md:px-8 md:py-12 text-left md:text-right">
          <span className={`${labelStyle} text-[#78716C] break-words`}>
            {practiceAreasContent.rightLabel}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-w-0">
        {/* Disciplinary Matrix */}
        <div className="min-w-0 md:col-span-4 p-5 sm:p-6 md:p-8 border-b md:border-b-0 md:border-r border-[#D6D3D1] flex flex-col justify-between gap-8 md:gap-10">
          <div className="flex flex-col gap-4 sm:gap-6 min-w-0">
            <span className={`${labelStyle} `}>
              {practiceAreasContent.disciplinaryMatrixTitle}
            </span>

            <p
              className={`${bodyMdStyle} text-[#57534E] min-w-0 max-w-full break-words`}
            >
              {practiceAreasContent.disciplinaryMatrixDescription}
            </p>
          </div>

          {/* Architectural Drawing */}
          <div className="w-full min-w-0 flex justify-center items-center">
            <div className="w-full max-w-[320px] overflow-hidden border border-[#D6D3D1] bg-[#F5F5F4] transition-colors duration-300 hover:border-[#8B5CF6]">
              <SectionDrawingSVG className="block w-full h-auto" />
            </div>
          </div>

          <span
            className={`${labelStyle} text-[#78716C] border-t border-[#D6D3D1] pt-4 block`}
          >
            FIG. ST-03 // PRACTICE STRUCTURE
          </span>
        </div>

        {/* Practice Areas */}
        <div className="min-w-0 md:col-span-8 divide-y divide-[#D6D3D1]">
          {practiceAreasContent.practices.map((practice, index) => {
            const color = practiceColors[index % practiceColors.length];

            return (
              <motion.div
                key={practice.num}
                initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : index * 0.08,
                }}
                style={
                  {
                    '--practice-color': color.text,
                    '--practice-border': color.border,
                    '--practice-background': color.background,
                  } as React.CSSProperties
                }
                className="group grid grid-cols-1 md:grid-cols-12 items-start md:items-center px-5 py-6 sm:px-6 md:p-8 gap-4 md:gap-5 min-w-0 transition-colors duration-300 hover:bg-[var(--practice-background)]"
              >
                {/* Number */}
                <div className="min-w-0 md:col-span-2">
                  <span className="font-[Red_Hat_Mono,monospace] text-[48px] sm:text-[60px] md:text-[68px] leading-none text-[#A8A29E] group-hover:text-[var(--practice-color)] tabular-nums font-light transition-colors duration-300">
                    {practice.num}
                  </span>
                </div>

                {/* Title and Subtitle */}
                <div className="min-w-0 md:col-span-4">
                  <h3 className="font-[Red_Hat_Display,sans-serif] text-[22px] sm:text-[24px] leading-[1.15] tracking-tight font-semibold uppercase text-[#171717] group-hover:text-[var(--practice-color)] break-words transition-colors duration-300">
                    {practice.title}
                  </h3>

                  <span
                    className={`${labelStyle} text-[#78716C] block break-words mt-2 group-hover:text-[var(--practice-color)] transition-colors duration-300`}
                  >
                    {practice.subtitle}
                  </span>
                </div>

                {/* Description */}
                <div className="min-w-0 max-w-full md:col-span-6">
                  <p className="font-[Commissioner,sans-serif] text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] tracking-normal text-[#57534E] text-pretty break-words">
                    {practice.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
