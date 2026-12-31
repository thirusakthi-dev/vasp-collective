"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * ImageFallback — next/image with a Lucide-icon fallback on load failure or missing src.
 *
 * Preserves the parent image container dimensions and aspect ratio.
 * The fallback icon is centered inside the image area with a short text label,
 * styled to suit light or dark section backgrounds using subtle neutral
 * backgrounds, thin borders, and restrained accent colors.
 *
 * The caller passes a pre-styled Lucide icon element so each section can
 * choose an icon appropriate to its context (e.g. Image for projects,
 * Building for studio, Sun for time/perception).
 */
export function ImageFallback({
  src,
  alt,
  height,
  fallback,
  label,
  subLabel,
  accentColor,
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  height: string;
  fallback: React.ReactNode;
  label?: string;
  subLabel?: string;
  accentColor?: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [hasError, setHasError] = useState<boolean>(
    !src || src.trim() === ""
  );

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ height }}
    >
      {!hasError && (
        <Image
          src={src}
          alt={alt}
          fill
          className="w-full object-cover grayscale"
          sizes="(max-width: 1920px) 100vw, 1920px"
          loading={loading}
          onError={() => setHasError(true)}
        />
      )}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div
            className="flex flex-col items-center gap-2 rounded-sm border border-[var(--vasp-muted-grey)]/40 bg-[var(--vasp-black)]/5 px-4 py-3"
          >
            {fallback}
            {label && (
              <span
                className={`font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1px] leading-none ${
                  accentColor ? `text-[${accentColor}]` : "text-[var(--vasp-muted-grey)]"
                }`}
              >
                {label}
              </span>
            )}
            {subLabel && (
              <span
                className="font-[Red_Hat_Mono,monospace] text-[9px] tracking-[0.5px] leading-none text-[var(--vasp-muted-grey)]"
              >
                {subLabel}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
