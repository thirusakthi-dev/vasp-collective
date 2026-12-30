"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * ImageFallback — next/image with a Lucide-icon fallback on load failure.
 *
 * Preserves the parent image container dimensions and aspect ratio.
 * The fallback icon is centered inside the image area, styled monochrome
        * to suit light or dark section backgrounds.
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
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  height: string;
  fallback: React.ReactNode;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [hasError, setHasError] = useState(false);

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
        <div className="absolute inset-0 flex items-center justify-center">
          {fallback}
        </div>
      )}
    </div>
  );
}
