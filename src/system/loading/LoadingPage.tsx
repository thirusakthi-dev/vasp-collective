"use client";

import { motion, cubicBezier } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { ArchitecturalAssembly } from "./ArchitecturalAssembly";

/**
 * LoadingPage — Loading state page.
 *
 * Centered Option A composition: brand name, architectural SVG illustration
 * with assembly animation, progress bar, and replay button. Mirrors the Stitch
 * reference design for the loading screen.
 */
export function LoadingPage() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="loading"
      className="flex min-h-[calc(100svh-140px)] flex-col justify-center border-b border-[var(--vasp-outline)] bg-[var(--vasp-black)] text-[var(--vasp-white)]"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
      }}
    >
      <PageContainer>
        <motion.div
          key="loading-content"
          className="mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center gap-6 px-unit-lg pt-8 pb-module-md sm:gap-7 sm:pt-10 sm:pb-module-lg lg:px-unit-xl lg:pt-12 lg:pb-module-lg"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            ease: cubicBezier(0.25, 0.1, 0.25, 1),
          }}
        >
          <div className="flex flex-col items-center gap-unit-sm">
            <span className="font-[Red_Hat_Display,sans-serif] text-[64px] leading-[64px] tracking-tight font-bold uppercase text-[var(--vasp-white)]">
              VASP
            </span>
            <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-widest text-[#858585]">
              VOLUME · AXIS · SPACE · PROPORTION
            </span>
          </div>

          <div className="mt-1 w-full max-w-[320px] border border-[var(--vasp-outline)] bg-[var(--vasp-surface-container)] p-unit-md">
            <ArchitecturalAssembly reducedMotion={Boolean(reducedMotion)} />
          </div>

          <div className="w-full flex flex-col items-center gap-unit-md">
            <span
              id="loading-status-text"
              data-design-text-token="label-sm"
              className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-widest text-[#858585]"
            >
              PREPARING SPACE
            </span>
            <div className="w-full max-w-[260px] h-px bg-[var(--vasp-surface-container-high)] overflow-hidden">
              <div
                id="loading-progress-bar"
                className="h-full bg-[var(--vasp-white)] anim-progress"
              />
            </div>
            <button
              id="replay-loading-btn"
              type="button"
              className="mt-unit-xs font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-widest text-secondary hover:text-[var(--vasp-white)] underline underline-offset-4 transition-colors duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <span>REPLAY SEQUENCE ↻</span>
            </button>
          </div>
        </motion.div>
      </PageContainer>
    </motion.section>
  );
}
