'use client';

import { motion, cubicBezier } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { ActionButton } from '@/shared/components/ui/ActionButton';
import { ImageFrame } from '@/shared/components/ui/ImageFrame';
import { ArrowUpRight, Building } from 'lucide-react';

export function StudioPreviewSection() {
  const reducedMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  };

  const textVariants = {
    hidden: { x: -14, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.05,
      },
    },
  };

  const imageClipVariants = {
    hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
    visible: {
      clipPath: 'inset(0 0 0 0)',
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.15,
      },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.25,
      },
    },
  };

  return (
    <motion.section
      id="studio"
      className="bg-[#FFFFFF] border-b border-[#C0C0C0]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        <motion.div
          key="studio-text"
          className="col-span-1 md:col-span-6 p-12 border-r border-[#C0C0C0] md:border-r-0 border-b border-[#C0C0C0] md:border-b-0 flex flex-col gap-12 min-w-0"
          variants={textVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
        >
          <div className="flex flex-col gap-8 max-w-[768px]">
            <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#303030] tabular-nums">
              04 / THE STUDIO
            </span>
            <h2 className="font-[Red_Hat_Display,sans-serif] text-[32px] leading-[36px] tracking-tight font-semibold uppercase text-[#000000]">
              A PRACTICE SHAPED BY SPATIAL THINKING.
            </h2>
            <p className="font-[Commissioner,sans-serif] text-[15px] leading-[20px] tracking-[0px] font-normal text-[#000000] text-pretty">
              VASP Collective is an architecture and spatial design practice
              based in Chennai, India, founded by Vishnu Varshith.
            </p>
            <p className="font-[Commissioner,sans-serif] text-[13px] leading-[18px] tracking-[0.15px] font-normal text-[#303030] text-pretty">
              The practice explores architectural ideas through observation,
              experimentation and the relationship between space, form and
              experience.
            </p>
          </div>

          <motion.div
            key="studio-cta"
            variants={ctaVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="border-t border-[#858585] pt-6 md:pt-8 flex items-center justify-start"
          >
            <ActionButton href="/studio" variant="outline" className="w-full md:w-auto">
              <motion.span
                className="inline-flex items-center gap-3"
                whileHover={reducedMotion ? undefined : { gap: '18px' }}
                transition={{
                  duration: 0.25,
                  ease: cubicBezier(0.25, 0.1, 0.25, 1),
                }}
              >
                <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[0.8px]">
                  DISCOVER THE STUDIO
                </span>
                <motion.span
                  whileHover={reducedMotion ? undefined : { rotate: 45 }}
                  transition={{ duration: 0.25 }}
                >
                  <ArrowUpRight size={14} />
                </motion.span>
              </motion.span>
            </ActionButton>
          </motion.div>
        </motion.div>

        <motion.div
          key="studio-image"
          className="col-span-1 md:col-span-6 p-12 flex flex-col justify-between gap-8 min-w-0"
          variants={textVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <motion.figure
            key="studio-image-frame"
            variants={imageClipVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="relative border border-[var(--vasp-black)] overflow-hidden"
            style={{ height: '460px' }}
          >
            <ImageFrame
              src="/images/architecture-light-concrete.png"
              alt="Monochrome brutalist concrete interior with directional natural light"
              caption="PRACTICE PROFILE"
              captionLabel="FIG. 04 // OBSERVATION & LIGHT"
              height="460px"
              fallback={
                <Building
                  className="text-[36px] text-[#3B82F6]"
                  aria-hidden="true"
                />
              }
              label="STUDIO ARCHIVE"
              subLabel="Interior documentation pending"
              accentColor="#3B82F6"
            />
          </motion.figure>
        </motion.div>
      </div>
    </motion.section>
  );
}
