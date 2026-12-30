"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TextLink } from "@/shared/components/ui/TextLink";

/**
 * ProjectCard — Single work entry card used in the Works archive and Home
 * preview section. Displays an architectural plate image, index number,
 * classification, title, description, and an "Open Study" link.
 *
 * All content is passed via props; no project data is hardcoded here.
 *
 * When a `fallback` node is provided, it is rendered centered inside the
 * image container if the image fails to load, preserving the container's
 * dimensions and aspect ratio.
 */
export function ProjectCard({
  index,
  classification,
  title,
  description,
  image,
  imageAlt,
  height,
  href,
  overlayContent,
  footerLabel,
  fallback,
}: {
  index: string;
  classification: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  height?: string;
  href: string;
  overlayContent?: React.ReactNode;
  footerLabel?: string;
  fallback?: React.ReactNode;
}) {
  const [hasError, setHasError] = useState(false);
  const imgHeight = height || "460px";

  return (
    <article className="work-entry grid grid-cols-12 border-b border-[var(--vasp-border-outline)]">
      <div className="col-span-8 p-32 border-r border-[var(--vasp-border-outline)]">
        <Link
          href={href}
          className={`block border border-[var(--vasp-black)] overflow-hidden relative group h-[${imgHeight}]`}
        >
          {!hasError && (
            <Image
              src={image}
              alt={imageAlt}
              className={`work-plate w-full object-cover grayscale fill h-[${imgHeight}]`}
              fill
              sizes="(max-width: 1920px) 100vw, 1920px"
              onError={() => setHasError(true)}
              loading="lazy"
            />
          )}
          {hasError && fallback && (
            <div className="absolute inset-0 flex items-center justify-center">
              {fallback}
            </div>
          )}
          {overlayContent && (
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              preserveAspectRatio="none"
            >
              {overlayContent}
            </svg>
          )}
        </Link>
      </div>
      <div className="col-span-4 p-32 flex flex-col justify-between gap-24">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between border-b border-[var(--vasp-muted)] pb-4">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)] tabular-nums">
              {index}
            </span>
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)]">
              {classification}
            </span>
          </div>
          <h3 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] font-semibold uppercase text-[var(--vasp-black)] pt-4">
            {title}
          </h3>
          <p className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] font-normal text-[var(--vasp-graphite)] text-pretty">
            {description}
          </p>
        </div>
        <div className="border-t border-[var(--vasp-muted)] pt-16 flex items-center justify-between">
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)]">
            {footerLabel || "PLACEHOLDER STUDY"}
          </span>
          <TextLink
            href={href}
            icon={ArrowRight}
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-black)] whitespace-nowrap"
          >
            OPEN STUDY
          </TextLink>
        </div>
      </div>
    </article>
  );
}
