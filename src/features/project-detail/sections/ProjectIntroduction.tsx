'use client';

import { useEffect, useState } from 'react';
import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { CaptionChip } from '@/shared/components/ui/CaptionChip';
import { type Project } from '@/content/projects';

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

interface ProjectIntroductionProps {
  project: Project;
}

export function ProjectIntroduction({ project }: ProjectIntroductionProps) {
  const reducedMotion = useReducedMotion();
  const [imagePreviewOpen, setImagePreviewOpen] = useState(false);

  useEffect(() => {
    if (!imagePreviewOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setImagePreviewOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [imagePreviewOpen]);

  return (
    <section className="w-full min-w-0 bg-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="w-full min-w-0 px-5 sm:px-8 md:px-12 py-3 border-b border-[var(--vasp-border-outline)] flex items-center gap-2 flex-wrap"
      >
        <Link
          href="/"
          className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] hover:text-[var(--vasp-silver)] transition-colors"
        >
          HOME
        </Link>

        <span className="text-[var(--vasp-silver)]">/</span>

        <Link
          href="/works"
          className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] hover:text-[var(--vasp-silver)] transition-colors"
        >
          WORKS
        </Link>

        <span className="text-[var(--vasp-silver)]">/</span>

        <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] break-words [overflow-wrap:anywhere]">
          {project.title}
        </span>
      </nav>

      {/* Editorial title and description */}
      <motion.div
        variants={textVariants}
        initial="hidden"
        whileInView={reducedMotion ? {} : 'visible'}
        viewport={{ once: true }}
        className="w-full min-w-0 grid grid-cols-1 md:grid-cols-12 items-end px-5 sm:px-8 md:px-12 py-8 md:py-14 gap-8"
      >
        <div className="w-full min-w-0 md:col-span-7">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-[1.4px] text-[var(--vasp-silver)] tabular-nums">
              {project.index}
            </span>

            <span className="text-[var(--vasp-white)]">—</span>

            <span className="font-[Red_Hat_Mono,monospace] text-[12px] sm:text-[13px] uppercase tracking-[1.4px] text-[var(--vasp-white)] break-words">
              {project.classification}
            </span>
          </div>

          <motion.h1
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="w-full min-w-0 max-w-full font-[Red_Hat_Display,sans-serif] text-[38px] leading-[42px] sm:text-[56px] sm:leading-[60px] md:text-[64px] md:leading-[64px] lg:text-[88px] lg:leading-[84px] tracking-tight font-bold uppercase text-[var(--vasp-white)] break-words [overflow-wrap:anywhere]"
          >
            {project.title}
          </motion.h1>
        </div>

        <div className="w-full min-w-0 md:col-span-5 md:border-l border-[var(--vasp-border-outline)] md:pl-8 lg:pl-12 flex flex-col gap-4">
          {project.description && (
            <>
              <p className="w-full min-w-0 max-w-full font-[Commissioner,sans-serif] text-[15px] leading-[24px] sm:text-[16px] sm:leading-[26px] tracking-[0.15px] text-[var(--vasp-silver)] text-pretty break-words">
                {project.description}
              </p>

              <span className="w-full min-w-0 font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[12px] leading-5 uppercase tracking-[1px] sm:tracking-[1.4px] text-[var(--vasp-white)] border-t border-[var(--vasp-border-outline)] pt-4 sm:pt-6 break-words">
                SELF-INITIATED CONCEPTUAL STUDY // NOT A COMMISSIONED WORK
              </span>
            </>
          )}

          {project.subtitle && !project.description && (
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.4px] text-[var(--vasp-white)] break-words">
              {project.subtitle}
            </span>
          )}
        </div>
      </motion.div>

      {/* Primary architectural image */}
      <div className="w-full min-w-0 px-5 sm:px-8 md:px-12">
        <button
          type="button"
          onClick={() => setImagePreviewOpen(true)}
          aria-label={`Open full image preview for ${project.title}`}
          className="group relative block w-full min-w-0 overflow-hidden border border-[var(--vasp-border-outline)] bg-[#111111] cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vasp-silver)]"
        >
          <div className="relative w-full h-[clamp(260px,65vw,760px)]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1600px"
            />
          </div>

          <span className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 flex items-center gap-2 bg-[var(--vasp-black)]/85 border border-[var(--vasp-border-outline)] px-3 py-2 font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] uppercase tracking-[1px] text-[var(--vasp-white)] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            VIEW FULL IMAGE
            <span aria-hidden="true">↗</span>
          </span>
        </button>

        {/* Image caption */}
        <div className="w-full min-w-0 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <span className="font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-silver)]">
            FIG. 01 // PRIMARY ARCHITECTURAL PLATE
          </span>

          <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[12px] uppercase tracking-[1px] text-[var(--vasp-white)] sm:text-right break-words [overflow-wrap:anywhere]">
            {project.title} — {project.classification}
          </span>
        </div>
      </div>

      {/* Metadata */}
      <div className="w-full min-w-0 px-5 sm:px-8 md:px-12 pb-8 md:pb-12 border-b border-[var(--vasp-border-outline)]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          <div className="min-w-0">
            <CaptionChip variant="muted">PROJECT TYPE</CaptionChip>
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] mt-2 block break-words">
              {project.classification}
            </span>
          </div>

          <div className="min-w-0">
            <CaptionChip variant="muted">STUDY NUMBER</CaptionChip>
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] mt-2 block">
              {project.index}
            </span>
          </div>

          <div className="min-w-0">
            <CaptionChip variant="muted">STATUS</CaptionChip>
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.2px] text-[var(--vasp-white)] mt-2 block break-words">
              CONCEPTUAL PLACEHOLDER
            </span>
          </div>
        </div>
      </div>

      {/* Full-screen image preview */}
      {imagePreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full image preview`}
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
          onClick={() => setImagePreviewOpen(false)}
        >
          <div className="w-full min-w-0 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 border-b border-white/20">
            <span className="min-w-0 font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[12px] uppercase tracking-[1.2px] text-white break-words">
              {project.title}
            </span>

            <button
              type="button"
              autoFocus
              onClick={() => setImagePreviewOpen(false)}
              aria-label="Close image preview"
              className="shrink-0 min-h-11 min-w-11 px-3 border border-white/30 font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1px] text-white hover:bg-white hover:text-black transition-colors"
            >
              CLOSE ✕
            </button>
          </div>

          <div className="relative flex-1 min-h-0 w-full p-3 sm:p-8">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <p className="px-4 sm:px-8 py-3 text-center font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-white/60">
            ESC OR CLICK OUTSIDE TO CLOSE
          </p>
        </div>
      )}
    </section>
  );
}
