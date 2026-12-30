'use client';

import Link from 'next/link';
import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { type Project } from '@/content/projects';

/**
 * ProjectClosing — Section F: Closing statement and project navigation.
 */

const textVariants = {
  hidden: { x: -14, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: cubicBezier(0.16, 1, 0.3, 1),
      delay: 0.05,
    },
  },
};

interface ProjectClosingProps {
  prev: Project | null;
  next: Project | null;
}

export function ProjectClosing({ prev, next }: ProjectClosingProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="w-full min-w-0 bg-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]">
      <div className="w-full min-w-0 grid grid-cols-1 md:grid-cols-12 items-center px-5 sm:px-8 md:px-12 py-10 md:py-16">
        {/* Closing statement */}
        <div className="w-full min-w-0 md:col-span-7 md:pr-10 md:border-r border-[var(--vasp-border-outline)] flex flex-col gap-5 md:gap-6">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.6px] text-[var(--vasp-silver)]">
            PROJECT CLOSING
          </span>

          <motion.h2
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="w-full min-w-0 max-w-full font-[Red_Hat_Display,sans-serif] text-[30px] leading-[36px] sm:text-[36px] sm:leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-white)] break-words"
          >
            The archive remains in progress.
          </motion.h2>

          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="w-full min-w-0 max-w-full font-[Commissioner,sans-serif] text-[15px] leading-[24px] sm:text-[18px] sm:leading-[28px] text-[var(--vasp-silver)] text-pretty break-words"
          >
            More spatial explorations and architectural studies will be added
            over time. Each entry remains a self-initiated conceptual study.
          </motion.p>
        </div>

        {/* Project navigation */}
        <div className="w-full min-w-0 md:col-span-5 mt-8 md:mt-0 md:pl-8 flex flex-col gap-6">
          {prev && (
            <Link
              href={`/works/${prev.slug ?? prev.id}`}
              className="w-full min-w-0 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 text-left group"
            >
              <span className="shrink-0 font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-silver)] group-hover:text-[var(--vasp-white)] transition-colors">
                ← PREVIOUS PROJECT
              </span>

              <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] group-hover:underline underline-offset-4 break-words [overflow-wrap:anywhere]">
                {prev.index} {'//'} {prev.title}
              </span>
            </Link>
          )}

          <Link
            href="/works"
            className="w-full min-w-0 min-h-12 px-4 py-3 border border-[var(--vasp-border-outline)] flex items-center justify-center text-center font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] hover:bg-[var(--vasp-white)] hover:text-[var(--vasp-black)] transition-colors"
          >
            BACK TO ALL WORKS →
          </Link>

          {next && (
            <Link
              href={`/works/${next.slug ?? next.id}`}
              className="w-full min-w-0 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 text-left sm:text-right group"
            >
              <span className="shrink-0 font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-silver)] group-hover:text-[var(--vasp-white)] transition-colors">
                NEXT PROJECT →
              </span>

              <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] group-hover:underline underline-offset-4 break-words [overflow-wrap:anywhere]">
                {next.index} {'//'} {next.title}
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
