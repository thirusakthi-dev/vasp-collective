'use client';

import { motion, cubicBezier } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Building } from 'lucide-react';
import { ImageFallback } from '@/features/home/components/ImageFallback';
import { homeProjects, type HomeProject } from '@/features/home/data/home';
import { worksContent } from '@/content/home/works';
import { TextLink } from '@/shared/components/ui/TextLink';

const [study01, study02, study03] = homeProjects;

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
    <div className="h-[260px] sm:h-[300px] lg:h-[320px] overflow-hidden">
      <ImageFallback
        src={study.image}
        alt={study.imageAlt}
        height="320px"
        className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
        fallback={
          <Building className="text-[32px] text-[#303030]" aria-hidden="true" />
        }
      />
    </div>
  );

  const openStudyLink = (href: string) => (
    <TextLink
      href={href}
      icon={ArrowRight}
      className="inline-flex shrink-0 items-center whitespace-nowrap text-[11px]"
    >
      OPEN STUDY
    </TextLink>
  );

  const viewAllWorksLink = () => (
    <Link
      href="/works"
      className="inline-flex items-center gap-3 px-6 py-4 bg-[#000000] text-[#FFFFFF] border border-[#000000] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1px] whitespace-nowrap transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[#303030]"
    >
      VIEW ALL WORKS
      <ArrowRight className="text-[12px]" aria-hidden="true" />
    </Link>
  );

  return (
    <motion.section
      id="works"
      className="bg-[#FFFFFF] text-[#000000] border-b border-[#303030]"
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
        className="grid grid-cols-12 items-center border-b border-[#303030]"
      >
        <div className="col-span-12 md:col-span-3 px-5 md:px-6 py-4 border-b md:border-b-0 md:border-r border-[#303030]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.3px] text-[#303030] tabular-nums">
            {worksContent.sectionLabel}
          </span>
        </div>

        <div className="col-span-12 md:col-span-6 px-5 md:px-6 py-4 md:border-r border-[#303030] flex flex-col gap-1">
          <motion.h2
            variants={headerVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="font-[Red_Hat_Display,sans-serif] text-[28px] md:text-[32px] leading-[34px] md:leading-[38px] tracking-[-0.5px] font-semibold uppercase text-[#000000]"
          >
            {worksContent.heading}
          </motion.h2>

          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="font-[Commissioner,sans-serif] text-[14px] leading-[22px] tracking-[0.15px] font-normal text-[#303030]"
          >
            {worksContent.description}
          </motion.p>
        </div>

        <div className="hidden md:block md:col-span-3 px-6 py-4 text-right">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.6px] text-[#303030]">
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
        className="work-entry grid grid-cols-12 border-b border-[#303030] group"
      >
        <div className="col-span-12 md:col-span-8 p-4 md:p-5 md:border-r border-[#303030]">
          <Link
            href={studyHref(study01.id)}
            className="block border border-[#000000] overflow-hidden"
          >
            {renderImage(study01)}
          </Link>
        </div>

        <div className="col-span-12 md:col-span-4 p-4 md:p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 border-b border-[#858585] pb-2">
              <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.3px] text-[#303030] tabular-nums">
                {study01.index}
              </span>

              <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.2px] text-[#303030] text-right">
                {study01.classification}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="min-w-0 flex-1">
                <h3 className="font-[Red_Hat_Display,sans-serif] text-[28px] leading-[34px] tracking-[-0.5px] font-semibold uppercase text-[#000000]">
                  {study01.title}
                </h3>

                {study01.description && (
                  <p className="font-[Commissioner,sans-serif] text-[14px] leading-[22px] tracking-[0.15px] font-normal text-[#303030] text-pretty mt-1">
                    {study01.description}
                  </p>
                )}
              </div>

              {openStudyLink(studyHref(study01.id))}
            </div>
          </div>

          <div className="border-t border-[#858585] pt-3 flex items-end justify-between">
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#303030]">
              {study01.footerLabel || 'PLACEHOLDER STUDY'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Entries 002 + 003 */}
      <div className="grid grid-cols-12 border-b border-[#303030]">
        <motion.div
          key="work-002"
          variants={cardVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="work-entry col-span-12 md:col-span-5 p-4 md:p-5 md:border-r border-[#303030] flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#858585] pb-2">
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.3px] text-[#303030] tabular-nums">
              {study02.index}
            </span>

            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.2px] text-[#303030] text-right">
              {study02.classification}
            </span>
          </div>

          <Link
            href={studyHref(study02.id)}
            className="block border border-[#000000] overflow-hidden"
          >
            {renderImage(study02)}
          </Link>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-[Red_Hat_Display,sans-serif] text-[22px] leading-[28px] tracking-[-0.2px] font-medium uppercase text-[#000000]">
                {study02.title}
              </h3>

              {study02.subtitle && (
                <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#303030] block mt-1">
                  {study02.subtitle}
                </span>
              )}
            </div>

            {openStudyLink(studyHref(study02.id))}
          </div>
        </motion.div>

        <motion.div
          key="work-003"
          variants={cardVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="work-entry col-span-12 md:col-span-7 p-4 md:p-5 flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#858585] pb-2">
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.3px] text-[#303030] tabular-nums">
              {study03.index}
            </span>

            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.2px] text-[#303030] text-right">
              {study03.classification}
            </span>
          </div>

          <Link
            href={studyHref(study03.id)}
            className="block border border-[#000000] overflow-hidden"
          >
            {renderImage(study03)}
          </Link>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-[Red_Hat_Display,sans-serif] text-[22px] leading-[28px] tracking-[-0.2px] font-medium uppercase text-[#000000]">
                {study03.title}
              </h3>

              {study03.subtitle && (
                <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#303030] block mt-1">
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
        <div className="col-span-12 sm:col-span-8 px-5 md:px-6 py-4 border-b sm:border-b-0 sm:border-r border-[#303030]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[#303030]">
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
