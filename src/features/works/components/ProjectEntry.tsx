'use client';

import Link from 'next/link';
import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { TextLink } from '@/shared/components/ui/TextLink';
import { CaptionChip } from '@/shared/components/ui/CaptionChip';
import { ImageFallback } from '@/features/home/components/ImageFallback';
import { Building, Beaker, Palette } from 'lucide-react';
import { type WorkEntry } from '@/features/works/data/works';

/**
 * ProjectEntry — Single archive project entry.
 *
 * Supports two reusable asymmetric layouts from the Stitch Works reference:
 *   - "dominant-image": 8-col image left / 4-col metadata right
 *   - "tall-image":     5-col metadata left / 7-col tall image right
 *
 * Each entry includes index number, classification, title, description,
 * status, archive reference, and a View Project link.
 *
 * Images use explicit width/height for aspect ratio with CSS object-fit
 * to fill the container — no Next.js fill-mode markup. A modern
 * architectural placeholder renders when the source fails to load.
 */

type ProjectLayout = 'dominant-image' | 'tall-image';

interface ProjectEntryProps {
  entry: WorkEntry;
  layout: ProjectLayout;
}

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.42, ease: cubicBezier(0.16, 1, 0.3, 1) },
  },
};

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

/**
 * Category-based fallback configuration for missing or failed images.
 * Each category maps to a relevant Lucide icon, architectural label,
 * supporting text, and restrained VASP accent color.
 */
const CATEGORY_CONFIG: Record<string, { icon: React.ComponentType<{ className?: string }>; label: string; subLabel: string; accentColor: string }> = {
  spatial: {
    icon: Building,
    label: 'SPATIAL COMPOSITION',
    subLabel: 'Interior visual pending',
    accentColor: '#8B5CF6',
  },
  experimental: {
    icon: Beaker,
    label: 'FORM EXPLORATION',
    subLabel: 'Conceptual study pending',
    accentColor: '#D97706',
  },
  conceptual: {
    icon: Palette,
    label: 'DESIGN INVESTIGATION',
    subLabel: 'Visual reference pending',
    accentColor: '#3B82F6',
  },
};

export function ProjectEntry({ entry, layout }: ProjectEntryProps) {
  const reducedMotion = useReducedMotion();

  const renderImage = () => {
    const config = CATEGORY_CONFIG[entry.category];
    const Icon = config.icon;

    return (
      <ImageFallback
        src={entry.image}
        alt={entry.imageAlt}
        height="100%"
        className="w-full"
        fallback={<Icon className="text-[32px]" aria-hidden="true" />}
        label={config.label}
        subLabel={config.subLabel}
        accentColor={config.accentColor}
      />
    );
  };

  return (
    <motion.article
      data-category={entry.category}
      className="study-entry grid grid-cols-12 border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Layout A: Dominant horizontal image (8/4) — Project 001 */}
      {layout === 'dominant-image' && (
        <>
          <div className="col-span-12 md:col-span-8 p-6 md:p-8 border-r border-[var(--vasp-border-outline)] md:border-r">
            <Link
              href={`/works/${entry.slug ?? entry.id}`}
              className="block border border-[var(--vasp-black)] overflow-hidden relative group h-[260px] md:h-[420px]"
            >
              {renderImage()}
            </Link>
          </div>

          <div className="col-span-12 md:col-span-4 p-6 md:p-8 flex flex-col justify-between gap-12 min-w-0">
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-[var(--vasp-muted-grey)] pb-4">
                <span className="font-[Red_Hat_Mono,monospace] text-[72px] leading-none text-[var(--vasp-black)] tabular-nums font-light">
                  {entry.index}
                </span>
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)]">
                  {entry.classification}
                </span>
              </div>

              <Link
                href={`/works/${entry.slug ?? entry.id}`}
                className="group pt-2"
                onClick={() => {}}
              >
                <h2 className="font-[Red_Hat_Display,sans-serif] text-[48px] leading-[50px] tracking-tight font-semibold uppercase text-[var(--vasp-black)] group-hover:underline underline-offset-4">
                  {entry.title}
                </h2>
              </Link>

              <p className="font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] text-[var(--vasp-graphite)] text-pretty min-w-0 max-w-full">
                {entry.description}
              </p>
            </motion.div>

            <div className="border-t border-[var(--vasp-muted-grey)] pt-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <CaptionChip variant="muted">STATUS</CaptionChip>
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-white)]">
                  {entry.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <CaptionChip variant="muted">ARCHIVE REF</CaptionChip>
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)] tabular-nums">
                  {entry.archiveRef}
                </span>
              </div>
              <div className="pt-2">
                <TextLink
                  href={`/works/${entry.slug ?? entry.id}`}
                  className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-black)] whitespace-nowrap"
                >
                  VIEW PROJECT →
                </TextLink>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Layout B: Tall vertical image (5/7) — Project 002 */}
      {layout === 'tall-image' && (
        <>
          <div className="col-span-12 md:col-span-5 p-6 md:p-8 border-r border-[var(--vasp-border-outline)] md:border-r flex flex-col justify-between gap-12 min-w-0">
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center justify-between border-b border-[var(--vasp-muted-grey)] pb-4">
                <span className="font-[Red_Hat_Mono,monospace] text-[72px] leading-none text-[var(--vasp-black)] tabular-nums font-light">
                  {entry.index}
                </span>
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)]">
                  {entry.classification}
                </span>
              </div>

              <Link
                href={`/works/${entry.slug ?? entry.id}`}
                className="group pt-2"
              >
                <h2 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-black)] group-hover:underline underline-offset-4">
                  {entry.title}
                </h2>
              </Link>

              {entry.subtitle && (
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.4px] text-[var(--vasp-graphite)] block mt-1">
                  {entry.subtitle}
                </span>
              )}

              <p className="font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] text-[var(--vasp-graphite)] text-pretty min-w-0 max-w-full max-w-[360px]">
                {entry.description}
              </p>
            </motion.div>

            <div className="border-t border-[var(--vasp-muted-grey)] pt-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <CaptionChip variant="muted">STATUS</CaptionChip>
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-white)]">
                  {entry.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <CaptionChip variant="muted">ARCHIVE REF</CaptionChip>
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)] tabular-nums">
                  {entry.archiveRef}
                </span>
              </div>
              <div className="pt-2">
                <TextLink
                  href={`/works/${entry.slug ?? entry.id}`}
                  className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-black)] whitespace-nowrap"
                >
                  VIEW PROJECT →
                </TextLink>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 p-8 md:p-12 flex justify-center">
            <Link
              href={`/works/${entry.slug ?? entry.id}`}
              className="block w-full max-w-[640px] border border-[var(--vasp-black)] overflow-hidden relative h-[280px] md:h-[440px]"
            >
              {renderImage()}
            </Link>
          </div>
        </>
      )}
    </motion.article>
  );
}
