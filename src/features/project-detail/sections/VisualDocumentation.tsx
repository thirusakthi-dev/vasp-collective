'use client';

import Image from 'next/image';
import { type Project } from '@/content/projects';

/**
 * VisualDocumentation — Section 05: Editorial image gallery.
 *
 * Renders available documentation images from the project's
 * documentationImages array. Supports varied aspect ratios and image
 * counts. Only rendered when documentation images exist.
 */

interface VisualDocumentationProps {
  project: Project;
}

export function VisualDocumentation({ project }: VisualDocumentationProps) {
  const images = project.documentationImages;

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <section className="bg-[var(--vasp-white)] text-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]">
      {/* Section heading */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--vasp-border-outline)]">
        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-3 md:border-r border-[var(--vasp-border-outline)]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[13px] uppercase tracking-[1.4px] text-[var(--vasp-black)]">
            VISUAL DOCUMENTATION
          </span>
        </div>

        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-9 flex items-center">
          <h2 className="min-w-0 font-[Red_Hat_Display,sans-serif] text-[28px] leading-[1.1] sm:text-[36px] sm:leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-black)] break-words">
            MATERIAL PLATE
          </h2>
        </div>
      </div>

      <div className="px-8 md:px-12 py-8 md:py-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, index) => (
          <div
            key={img.src}
            className="border border-[var(--vasp-black)] overflow-hidden h-[240px] md:h-[420px]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={1200}
              height={800}
              className="w-full h-full object-cover grayscale"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              sizes="(max-width: 1920px) 100vw, 1920px"
              loading="lazy"
            />
            <div className="pt-4 pb-2 flex items-center justify-between min-w-0">
              <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.6px] text-[var(--vasp-black)] tabular-nums">
                {img.label ?? `PLATE ${index + 1}`}
              </span>
              <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.6px] text-[var(--vasp-muted-grey)] tabular-nums break-words">
                {img.caption ?? project.classification}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
