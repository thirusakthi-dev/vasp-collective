"use client";

import Image from "next/image";
import { type Project } from "@/content/projects";

/**
 * DesignExploration — Section D: Architectural concept and spatial
 * investigation.
 *
 * Presents an image-and-text composition using only actual project assets and
 * existing data fields. No architectural details or design decisions are
 * fabricated. The image is the project's own documentation plate; the text is
 * derived from the project's title, classification and subtitle.
 */

interface DesignExplorationProps {
  project: Project;
}

export function DesignExploration({ project }: DesignExplorationProps) {
  const investigationFocus =
    project.subtitle ??
    `${project.title} // ${project.classification}`;

  return (
    <section className="bg-[var(--vasp-near-black)] border-b border-[var(--vasp-border-outline)]">
      <div className="grid grid-cols-12 items-stretch border-b border-[var(--vasp-border-outline)]">
        <div
          className="col-span-12 md:col-span-6 p-8 md:p-12 border-r border-[var(--vasp-border-outline)] md:border-r flex items-center justify-center"
        >
          <div className="border border-[var(--vasp-black)] overflow-hidden w-full h-full max-w-full">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={800}
              className="w-full h-full object-cover grayscale"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              sizes="(max-width: 1920px) 100vw, 1920px"
              loading="lazy"
            />
          </div>
        </div>

        <div
          className="col-span-12 md:col-span-6 p-8 md:p-12 flex flex-col justify-center gap-6 min-w-0"
        >
          <span
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] text-[var(--vasp-silver)] tabular-nums"
          >
            DESIGN EXPLORATION
          </span>
          <span
            className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1.6px] text-[var(--vasp-white)] tabular-nums break-words"
          >
            {investigationFocus}
          </span>
          <p
            className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] text-[var(--vasp-muted-grey)] text-pretty min-w-0 max-w-full"
          >
            Spatial investigation documented through the study&apos;s primary
            architectural plate. Mass, proportion and material thinking are
            explored as a self-initiated conceptual exercise.
          </p>
        </div>
      </div>
    </section>
  );
}
