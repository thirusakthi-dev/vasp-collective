"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Shapes } from "lucide-react";

/**
 * EmptyArchiveState — Refined architectural empty state shown when a filter
 * classification has no matching archive entries.
 *
 * Features a minimal geometric drafting composition with a Lucide icon,
 * thin neutral borders, subtle teal accents, and a secondary CTA that
 * resets the filter to ALL.
 */
interface EmptyArchiveStateProps {
  heading: string;
  description: string;
  supportingDetail: string;
  resetLabel: string;
  onReset: () => void;
}

export function EmptyArchiveState({
  heading,
  description,
  supportingDetail,
  resetLabel,
  onReset,
}: EmptyArchiveStateProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, y: 10 }}
      animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
      transition={reducedMotion ? {} : { duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="px-8 py-24 border-t border-[var(--vasp-border-outline)]"
    >
      <div className="flex flex-col items-center gap-8 text-center">
        {/* Drafting geometric composition */}
        <div className="relative w-24 h-24 mx-auto">
          <Shapes
            className="absolute inset-0 w-full h-full text-[#0F766E]/20"
            aria-hidden="true"
          />
          <div className="absolute inset-0 border border-[var(--vasp-border-outline)]/40 rounded-sm" />
          <div className="absolute top-1/4 left-1/4 w-4 h-4 border border-[#0F766E]/40 rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 border-t border-[#0F766E]/40" />
        </div>

        <h2
          className="font-[Red_Hat_Display,sans-serif] text-[24px] leading-[30px] tracking-tight font-medium uppercase text-[var(--vasp-white)]"
        >
          {heading}
        </h2>
        <p
          className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] text-[var(--vasp-muted-grey)] max-w-[400px]"
        >
          {description}
        </p>
        <p
          className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1px] text-[var(--vasp-muted-grey)]"
        >
          {supportingDetail}
        </p>

        <Link
          href="/works"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-8 py-4 border border-[#0F766E] text-[#0F766E] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] whitespace-nowrap transition-colors duration-[180ms] hover:bg-[#0F766E] hover:text-[#FFFFFF]"
        >
          {resetLabel}
        </Link>
      </div>
    </motion.div>
  );
}
