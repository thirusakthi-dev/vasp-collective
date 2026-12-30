"use client";

import Image from "next/image";
import { type Project } from "@/content/projects";

/**
 * ProjectHero — Section B: Large architectural hero image.
 *
 * Renders the project's primary image as a bordered architectural plate with
 * a restrained figure caption. Grayscale monochrome treatment consistent with
 * VASP. The image fills its container while preserving its intrinsic aspect
 * ratio via object-fit: cover.
 */

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="bg-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]">
      <div className="px-8 md:px-12 py-0 md:py-0">
        <div className="border border-[var(--vasp-black)] overflow-hidden relative">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1600}
            height={900}
            className="w-full h-full object-cover grayscale"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            sizes="(max-width: 1920px) 100vw, 1920px"
            loading="eager"
          />
        </div>
        <div className="pt-8 md:pt-10 flex items-center justify-between min-w-0">
          <span
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] text-[var(--vasp-silver)] tabular-nums"
          >
            FIG. 01 // PRIMARY ARCHITECTURAL PLATE
          </span>
          <span
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] text-[var(--vasp-white)] tabular-nums break-words"
          >
            {project.title} — {project.classification}
          </span>
        </div>
      </div>
    </section>
  );
}
