"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * ImageFrame — Image inside a bordered frame with an optional caption below.
 * Used for architectural plates and study photography across VASP pages.
 *
 * All images are rendered grayscale with object-cover, matching the Stitch
 * reference monochrome treatment.
 *
 * The figure container receives an explicit height so that `fill`-mode
 * Next.js images render at the correct dimensions. When a `fallback` node
 * is provided, it is rendered centered inside the frame if the image fails
 * to load, preserving the container's dimensions and aspect ratio.
 */
export function ImageFrame({
  src,
  alt,
  caption,
  captionLabel,
  height = "460px",
  className = "",
  fallback,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  caption?: string;
  captionLabel?: string;
  height?: string;
  className?: string;
  fallback?: React.ReactNode;
  loading?: "eager" | "lazy";
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      className={`relative border border-[var(--vasp-black)] overflow-hidden ${className}`}
      style={{ height }}
    >
      {!hasError && (
        <Image
          src={src}
          alt={alt}
          className="w-full object-cover grayscale fill"
          fill
          sizes="(max-width: 1920px) 100vw, 1920px"
          loading={loading}
          onError={() => setHasError(true)}
        />
      )}
      {hasError && fallback && (
        <div className="absolute inset-0 flex items-center justify-center">
          {fallback}
        </div>
      )}
      {caption || captionLabel && (
        <figcaption className="pt-16 flex items-center justify-between">
          {captionLabel && (
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)] tabular-nums">
              {captionLabel}
            </span>
          )}
          {caption && (
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted)] tabular-nums">
              {caption}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
