'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  sectionVariants,
  headerVariants,
  diagramContainerVariants,
} from './design-language/animations/diagramVariants';

import { VolumeDiagram } from './design-language/components/VolumeDiagram';
import { AxisDiagram } from './design-language/components/AxisDiagram';
import { SpaceDiagram } from './design-language/components/SpaceDiagram';
import { ProportionDiagram } from './design-language/components/ProportionDiagram';

export function DesignLanguageSection() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  return (
    <motion.section
      id="design-language"
      className="bg-[#000000] text-[#FFFFFF] border-b border-[#303030]"
      initial={reducedMotion ? false : 'hidden'}
      whileInView={reducedMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionVariants}
    >
      <motion.div
        variants={headerVariants}
        className="grid grid-cols-1 md:grid-cols-12 items-center border-b border-[#303030]"
      >
        <div className="col-span-1 md:col-span-3 px-12 py-16 border-r border-[#303030] md:border-r-0 border-b border-[#303030] md:border-b-0">
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] text-[#C0C0C0] tabular-nums">
            02 / DESIGN LANGUAGE
          </span>
        </div>

        <div className="col-span-1 md:col-span-9 px-12 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-0">
          <h2 className="font-[Red_Hat_Display,sans-serif] text-[28px] leading-[34px] tracking-tight font-semibold uppercase text-[#FFFFFF] md:text-[36px] md:leading-[42px]">
            VOLUME. AXIS. SPACE. PROPORTION.
          </h2>

          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.2px] text-[#858585] hidden xl:inline">
            THE VASP SIGNATURE
          </span>
        </div>
      </motion.div>

      <motion.div
        variants={diagramContainerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-x divide-[#303030]"
      >
        <div className="min-w-0">
          <VolumeDiagram reducedMotion={reducedMotion} />
        </div>

        <div className="min-w-0">
          <AxisDiagram reducedMotion={reducedMotion} />
        </div>

        <div className="min-w-0">
          <SpaceDiagram reducedMotion={reducedMotion} />
        </div>

        <div className="min-w-0">
          <ProportionDiagram reducedMotion={reducedMotion} />
        </div>
      </motion.div>
    </motion.section>
  );
}
