'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Building } from 'lucide-react';
import { ImageFallback } from '@/features/home/components/ImageFallback';
import { homeProjects, type HomeProject } from '@/features/home/data/home';
import { worksContent } from '@/content/home/works';
import { TextLink } from '@/shared/components/ui/TextLink';

const [study01, study02, study03] = homeProjects;

const COLORS = {
  background: '#FAFAF9',
  surface: '#F5F5F4',
  text: '#171717',
  secondary: '#57534E',
  muted: '#A8A29E',
  border: '#D6D3D1',
  accent: '#0F766E',
  accentBright: '#14B8A6',
};

export function WorksSection() {
  const reducedMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
      },
    },
  };

  const cardVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.1,
      },
    },
  };

  const barVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.1,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.15,
      },
    },
  };

  const studyHref = (id: string) => `/works/${id}`;

  const renderImage = (study: HomeProject) => (
    <div className="relative h-[260px] sm:h-[300px] lg:h-[320px] overflow-hidden bg-[#E7E5E4]">
      <ImageFallback
        src={study.image}
        alt={study.imageAlt}
        height="320px"
        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        fallback={
          <Building className="text-[32px] text-[#8B5CF6]" aria-hidden="true" />
        }
        label="STUDY VISUAL"
        subLabel="Visual documentation pending"
        accentColor="#8B5CF6"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-25" />

      <div className="pointer-events-none absolute bottom-3 right-3 bg-black/55 px-2 py-1 font-[Red_Hat_Mono,monospace] text-[9px] tracking-[1px] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        VASP / STUDY
      </div>
    </div>
  );

  const openStudyLink = (href: string) => (
    <TextLink
      href={href}
      icon={ArrowRight}
      className="inline-flex shrink-0 items-center whitespace-nowrap text-[11px] text-[#0F766E] transition-colors duration-300 hover:text-[#14B8A6]"
    >
      OPEN STUDY
    </TextLink>
  );

  const viewAllWorksLink = () => (
    <Link
      href="/works"
      className="group inline-flex items-center gap-3 border border-[#0F766E] bg-[#0F766E] px-6 py-4 font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1px] text-white whitespace-nowrap transition-all duration-300 hover:border-[#14B8A6] hover:bg-[#14B8A6]"
    >
      VIEW ALL WORKS
      <ArrowRight
        className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );

  const entryMeta = (study: HomeProject) => (
    <div className="flex items-center justify-between gap-2 border-b border-[#D6D3D1] pb-2">
      <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.3px] text-[#0F766E] tabular-nums">
        {study.index}
      </span>

      <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.2px] text-[#78716C] text-right">
        {study.classification}
      </span>
    </div>
  );

  return (
    <motion.section
      id="works"
      className="w-full min-w-0 overflow-x-clip bg-[#FAFAF9] text-[#171717] border-b border-[#D6D3D1]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Header */}
      <motion.div
        key="works-header"
        variants={headerVariants}
        initial="hidden"
        whileInView={reducedMotion ? {} : 'visible'}
        viewport={{ once: true }}
        className="grid grid-cols-12 items-center border-b border-[#D6D3D1]"
      >
        <div className="col-span-12 md:col-span-3 px-5 md:px-6 py-4 border-b md:border-b-0 md:border-r border-[#D6D3D1]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.3px] text-[#0F766E] tabular-nums">
            {worksContent.sectionLabel}
          </span>
        </div>

        <div className="col-span-12 md:col-span-6 px-5 md:px-6 py-4 md:border-r border-[#D6D3D1] flex flex-col gap-1">
          <motion.h2
            variants={headerVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="font-[Red_Hat_Display,sans-serif] text-[28px] md:text-[32px] leading-[34px] md:leading-[38px] tracking-[-0.5px] font-semibold uppercase text-[#171717]"
          >
            {worksContent.heading}
          </motion.h2>

          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="font-[Commissioner,sans-serif] text-[14px] leading-[22px] tracking-[0.15px] font-normal text-[#57534E]"
          >
            {worksContent.description}
          </motion.p>
        </div>

        <div className="hidden md:block md:col-span-3 px-6 py-4 text-right">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.6px] text-[#78716C]">
            {worksContent.studiesLabel}
          </span>
        </div>
      </motion.div>

      {/* Entry 001 */}
      <motion.div
        key="work-001"
        variants={cardVariants}
        initial="hidden"
        whileInView={reducedMotion ? {} : 'visible'}
        viewport={{ once: true }}
        className="work-entry grid grid-cols-12 border-b border-[#D6D3D1] group"
      >
        <div className="col-span-12 md:col-span-8 p-4 md:p-5 md:border-r border-[#D6D3D1]">
          <Link
            href={studyHref(study01.id)}
            className="group block overflow-hidden border border-[#D6D3D1] transition-colors duration-300 hover:border-[#14B8A6]"
          >
            {renderImage(study01)}
          </Link>
        </div>

        <div className="col-span-12 md:col-span-4 p-4 md:p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            {entryMeta(study01)}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="min-w-0 flex-1">
                <h3 className="font-[Red_Hat_Display,sans-serif] text-[28px] leading-[34px] tracking-[-0.5px] font-semibold uppercase text-[#171717]">
                  {study01.title}
                </h3>

                {study01.description && (
                  <p className="font-[Commissioner,sans-serif] text-[14px] leading-[22px] tracking-[0.15px] font-normal text-[#57534E] text-pretty mt-1">
                    {study01.description}
                  </p>
                )}
              </div>

              {openStudyLink(studyHref(study01.id))}
            </div>
          </div>

          <div className="border-t border-[#D6D3D1] pt-3 flex items-end justify-between">
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#78716C]">
              {study01.footerLabel || 'PLACEHOLDER STUDY'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Entries 002 + 003 */}
      <div className="grid grid-cols-12 border-b border-[#D6D3D1]">
        {/* Entry 002 */}
        <motion.div
          key="work-002"
          variants={cardVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="work-entry col-span-12 md:col-span-5 p-4 md:p-5 md:border-r border-[#D6D3D1] flex flex-col justify-between gap-4 group"
        >
          {entryMeta(study02)}

          <Link
            href={studyHref(study02.id)}
            className="group block overflow-hidden border border-[#D6D3D1] transition-colors duration-300 hover:border-[#14B8A6]"
          >
            {renderImage(study02)}
          </Link>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-[Red_Hat_Display,sans-serif] text-[22px] leading-[28px] tracking-[-0.2px] font-medium uppercase text-[#171717]">
                {study02.title}
              </h3>

              {study02.subtitle && (
                <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#78716C] block mt-1">
                  {study02.subtitle}
                </span>
              )}
            </div>

            {openStudyLink(studyHref(study02.id))}
          </div>
        </motion.div>

        {/* Entry 003 */}
        <motion.div
          key="work-003"
          variants={cardVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="work-entry col-span-12 md:col-span-7 p-4 md:p-5 flex flex-col justify-between gap-4 group"
        >
          {entryMeta(study03)}

          <Link
            href={studyHref(study03.id)}
            className="group block overflow-hidden border border-[#D6D3D1] transition-colors duration-300 hover:border-[#14B8A6]"
          >
            {renderImage(study03)}
          </Link>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-[Red_Hat_Display,sans-serif] text-[22px] leading-[28px] tracking-[-0.2px] font-medium uppercase text-[#171717]">
                {study03.title}
              </h3>

              {study03.subtitle && (
                <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#78716C] block mt-1">
                  {study03.subtitle}
                </span>
              )}
            </div>

            {openStudyLink(studyHref(study03.id))}
          </div>
        </motion.div>
      </div>

      {/* View All Works */}
      <motion.div
        key="works-bar"
        variants={barVariants}
        initial="hidden"
        whileInView={reducedMotion ? {} : 'visible'}
        viewport={{ once: true }}
        className="grid grid-cols-12 items-center"
      >
        <div className="col-span-12 sm:col-span-8 px-5 md:px-6 py-4 border-b sm:border-b-0 sm:border-r border-[#D6D3D1]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#78716C]">
            {worksContent.footerLabel}
          </span>
        </div>

        <div className="col-span-12 sm:col-span-4 px-5 md:px-6 py-4 flex justify-end">
          {viewAllWorksLink()}
        </div>
      </motion.div>
    </motion.section>
  );
}
