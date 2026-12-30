'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { useState, useCallback } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import Link from 'next/link';
import { AxonometricIllustration } from '@/features/home/components/AxonometricIllustration';
import { heroContent } from '@/content/home/hero';

/**
 * HeroSection — Architectural opening section.
 *
 * Desktop:
 * - Left: Heading, description and centered actions.
 * - Right: Interactive axonometric SVG.
 *
 * Mobile:
 * - Top: Interactive axonometric SVG.
 * - Bottom: Heading, description and centered actions.
 */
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
      className="relative bg-[#000000] border-b border-[#303030]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <motion.div
        key="opening-grid"
        className="grid grid-cols-1 md:grid-cols-12 min-h-[420px] md:min-h-[560px]"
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
          className="col-span-1 md:col-span-6 md:col-start-7 md:order-2 border-b md:border-b-0 md:border-l border-[#303030] relative bg-[#0A0A0A] overflow-hidden flex flex-col items-center justify-center p-5 sm:p-6 min-w-0"
        >
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 sm:items-center sm:justify-between w-full px-2 sm:px-4">
            <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#858585] tabular-nums">
              + AXIS N-01 // CUT PLANE A-A′
            </span>

            <button
              id="explode-axon-btn"
              type="button"
              aria-pressed={exploded}
              onClick={toggleExplode}
              className="inline-flex items-center gap-3 px-2 py-2 bg-[#000000] text-[#FFFFFF] border border-[#858585] font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] transition-colors duration-[180ms] hover:border-[#FFFFFF] w-fit"
            >
              <Layers className="w-3 h-3" aria-hidden="true" />
              <span>
                {exploded ? 'Assemble Axonometric' : 'Explode Axonometric'}
              </span>
            </button>
          </div>

          {/* Interactive SVG */}
          <div
            id="hero-axon-stage"
            className="relative w-full min-w-0 min-h-[280px] sm:min-h-[340px] md:min-h-[380px] flex-1 flex items-center justify-center my-4"
          >
            <AxonometricIllustration
              exploded={exploded}
              reducedMotion={Boolean(reducedMotion)}
            />
          </div>

          <div className="pt-3 border-t border-[#303030] flex items-center justify-center gap-2 w-full">
            <span className="font-[Red_Hat_Mono,monospace] text-[9px] sm:text-[10px] uppercase tracking-[1px] text-[#858585] text-center">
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
          className="col-span-1 md:col-span-6 md:col-start-1 md:order-1 flex flex-col items-center justify-center p-5 sm:p-6 md:p-8 min-w-0"
        >
          <div className="flex flex-col items-center gap-6 sm:gap-8 pt-2 w-full min-w-0">
            <motion.h1
              variants={headingVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full min-w-0 text-center font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] sm:text-[44px] sm:leading-[48px] md:text-[56px] md:leading-[56px] tracking-tight font-bold uppercase text-[#FFFFFF] text-balance"
            >
              {heroContent.heading}
            </motion.h1>

            <motion.p
              variants={descriptionVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full max-w-[560px] text-center font-[Commissioner,sans-serif] text-[14px] sm:text-[15px] leading-[22px] tracking-[0px] font-normal text-[#858585] text-pretty"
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
            className="mt-8 border-t border-[#303030] pt-6 flex flex-col items-center justify-center gap-4 w-full min-w-0"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-3 sm:gap-4">
              <Link
                href="/works"
                className="inline-flex items-center justify-center gap-4 min-h-[48px] px-5 py-3 bg-[#FFFFFF] text-[#000000] border border-[#FFFFFF] font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[0.8px] transition-colors duration-[180ms] hover:bg-[#C0C0C0] hover:border-[#C0C0C0] w-full sm:w-auto"
              >
                <span>EXPLORE WORKS</span>
                <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                href="/studio"
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 bg-[#000000] text-[#FFFFFF] border border-[#858585] font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[0.8px] transition-colors duration-[180ms] hover:border-[#FFFFFF] hover:bg-[#303030] w-full sm:w-auto"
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
