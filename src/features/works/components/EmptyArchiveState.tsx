"use client";

import Link from "next/link";

/**
 * EmptyArchiveState — Minimal empty state shown when a filter
 * classification has no matching archive entries.
 *
 * Includes a functional SHOW ALL STUDIES action that resets the filter.
 */

interface EmptyArchiveStateProps {
  heading: string;
  description: string;
  resetLabel: string;
  onReset: () => void;
}

export function EmptyArchiveState({
  heading,
  description,
  resetLabel,
  onReset,
}: EmptyArchiveStateProps) {
  return (
    <div
      className="px-8 py-24 flex items-center justify-between border-t border-[var(--vasp-border-outline)]"
    >
      <div className="flex flex-col gap-4">
        <span className="font-[Red_Hat_Display,sans-serif] text-[24px] leading-[30px] tracking-tight font-medium uppercase text-[var(--vasp-white)]">
          {heading}
        </span>
        <span className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] text-[var(--vasp-muted-grey)]">
          {description}
        </span>
      </div>

      <Link
        href="/works"
        onClick={onReset}
        className="inline-flex items-center gap-4 px-8 py-4 border border-[var(--vasp-white)] bg-[var(--vasp-white)] text-[var(--vasp-black)] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] whitespace-nowrap transition-colors duration-[180ms] hover:bg-[var(--vasp-graphite)] hover:text-[var(--vasp-white)]"
      >
        {resetLabel}
      </Link>
    </div>
  );
}
