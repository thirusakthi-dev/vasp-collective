'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { useState, useCallback } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import Link from 'next/link';
import { AxonometricIllustration } from '@/features/home/components/AxonometricIllustration';
import { heroContent } from '@/content/home/hero';

export function HeroSection() {
  const [exploded, setExploded] = useState<boolean>(false);
  const reducedMotion = useReducedMotion();

  const toggleExplode = useCallback(() => {
    setExploded((prev) => !prev);
  }, []);

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
      },
    },
  };

  const leftColumnVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.1,
      },
    },
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 10 },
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

  const descriptionVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.25,
      },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.35,
      },
    },
  };

  const rightCanvasVariants = {
    hidden: { opacity: 0, x: 12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.2,
      },
    },
  };

  return (
    <motion.section
      id="opening"
      className="relative w-full min-w-0 overflow-x-clip border-b border-[#303030] bg-[#000000]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <motion.div
        key="opening-grid"
        className="grid min-h-[420px] w-full min-w-0 grid-cols-1 md:min-h-[560px] md:grid-cols-12"
        initial={reducedMotion ? {} : { opacity: 0 }}
        animate={reducedMotion ? {} : { opacity: 1 }}
        transition={
          reducedMotion
            ? {}
            : {
                duration: 0.5,
                ease: cubicBezier(0.25, 0.1, 0.25, 1),
              }
        }
      >
        {/* SVG illustration — first on mobile, right on desktop */}
        <motion.div
          key="hero-visual"
          variants={rightCanvasVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="relative col-span-1 flex w-full min-w-0 flex-col items-center justify-center overflow-hidden border-b border-[#303030] bg-[#0A0A0A] p-5 sm:p-6 md:col-span-6 md:col-start-7 md:order-2 md:border-b-0 md:border-l"
        >
          <div className="flex w-full min-w-0 flex-col gap-3 px-2 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:px-4">
            <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#858585] tabular-nums">
              + AXIS N-01 // CUT PLANE A-A′
            </span>

            <button
              id="explode-axon-btn"
              type="button"
              aria-pressed={exploded}
              onClick={toggleExplode}
              className="group inline-flex w-fit max-w-full min-w-0 items-center gap-3 border border-[#0F766E] bg-[#0F766E] px-2 py-2 font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#FFFFFF] shadow-[0_0_12px_rgba(15,118,110,0.16)] transition-all duration-300 hover:border-[#14B8A6] hover:bg-[#14B8A6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2"
            >
              <Layers
                className="h-3 w-3 shrink-0 text-[#FFFFFF]"
                aria-hidden="true"
              />

              <span className="text-[#FFFFFF]">
                {exploded ? 'Assemble Axonometric' : 'Explode Axonometric'}
              </span>
            </button>
          </div>

          {/* Interactive SVG */}
          <div
            id="hero-axon-stage"
            className="relative my-4 flex min-h-[280px] w-full min-w-0 flex-1 items-center justify-center overflow-hidden sm:min-h-[340px] md:min-h-[380px]"
          >
            <div className="w-full min-w-0 max-w-full">
              <AxonometricIllustration
                exploded={exploded}
                reducedMotion={Boolean(reducedMotion)}
              />
            </div>
          </div>

          <div className="flex w-full min-w-0 items-center justify-center gap-2 border-t border-[#303030] pt-3">
            <span className="text-center font-[Red_Hat_Mono,monospace] text-[9px] uppercase tracking-[1px] text-[#858585] sm:text-[10px]">
              INTERACTIVE: MOVE CURSOR OR EXPLODE LAYERS
            </span>
          </div>
        </motion.div>

        {/* Heading and content — second on mobile, left on desktop */}
        <motion.div
          key="hero-content"
          variants={leftColumnVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="col-span-1 flex w-full min-w-0 flex-col items-center justify-center p-5 sm:p-6 md:col-span-6 md:col-start-1 md:order-1 md:p-8"
        >
          <div className="flex w-full min-w-0 flex-col items-center gap-6 pt-2 sm:gap-8">
            <motion.h1
              variants={headingVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full min-w-0 text-balance text-center font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-[44px] sm:leading-[48px] md:text-[56px] md:leading-[56px]"
            >
              {heroContent.heading}
            </motion.h1>

            <motion.p
              variants={descriptionVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full max-w-[560px] text-pretty text-center font-[Commissioner,sans-serif] text-[14px] leading-[22px] font-normal tracking-[0px] text-[var(--vasp-muted-grey)] sm:text-[15px]"
            >
              {heroContent.description}
            </motion.p>
          </div>

          {/* Centered studio actions */}
          <motion.div
            variants={ctaVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="mt-8 flex w-full min-w-0 flex-col items-center justify-center gap-4 border-t border-[#303030] pt-6"
          >
            <div className="flex w-full min-w-0 flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/works"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-4 border border-[#0F766E] bg-[#0F766E] px-5 py-3 font-[Red_Hat_Mono,monospace] text-[11px] tracking-[0.8px] text-[#FFFFFF] uppercase transition-colors duration-[180ms] hover:border-[#14B8A6] hover:bg-[#14B8A6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 sm:w-auto"
              >
                <span>EXPLORE WORKS</span>
                <ArrowRight
                  className="h-3 w-3 shrink-0 text-[#FFFFFF]"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/studio"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-4 border border-[var(--vasp-muted-grey)] px-5 py-3 font-[Red_Hat_Mono,monospace] text-[11px] tracking-[0.8px] text-[#FFFFFF] uppercase transition-colors duration-[180ms] hover:text-[#0F766E] hover:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 sm:w-auto"
              >
                <span>DISCOVER THE STUDIO</span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
