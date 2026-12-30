/**
 * SEO utilities for VASP Collective.
 * Provides canonical metadata generation and structured JSON-LD.
 */

import {
  BRAND,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  OPEN_GRAPH,
  SITE_URL,
  TWITTER,
} from "@/config/seo";

export interface SEOMetadata {
  title?: string;
  description: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    type?: "website" | "article";
    images?: Array<{ url: string; width?: number; height?: number }>;
  };
  twitter?: {
    card?: string;
    title?: string;
    description?: string;
    creator?: string;
    images?: string[];
  };
}

/**
 * Builds a Next.js metadata object from SEO metadata.
 * Applies default Open Graph and Twitter metadata from the central SEO config
 * when page-specific values are not provided.
 * Includes default robots (index, follow) for public pages.
 */
export function buildMetadata({
  title,
  description,
  canonical,
  openGraph,
  twitter,
}: SEOMetadata) {
  const ogTitle = openGraph?.title ?? title;
  const ogDescription = openGraph?.description ?? description;
  const ogImages = openGraph?.images?.length
    ? openGraph.images
    : [DEFAULT_OG_IMAGE];

  return {
    ...(title ? { title } : {}),
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: openGraph?.type ?? OPEN_GRAPH.type,
      siteName: OPEN_GRAPH.siteName,
      images: ogImages,
    },
    twitter: {
      card: twitter?.card ?? TWITTER.card,
      title: twitter?.title ?? ogTitle,
      description: twitter?.description ?? ogDescription,
      creator: twitter?.creator ?? TWITTER.creator,
      images: twitter?.images ?? ogImages.map((image) => image.url),
    },
  };
}

/**
 * Builds page-specific metadata with the default brand title and description
 * applied as fallbacks. Useful for pages that inherit from the root layout.
 */
export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  openGraph,
  twitter,
}: Omit<SEOMetadata, "title"> & { title?: string }) {
  return buildMetadata({
    title: title ?? BRAND.name,
    description,
    canonical,
    openGraph,
    twitter,
  });
}

/**
 * Builds metadata for a project detail page from actual project data.
 * Returns undefined-safe values; invalid or missing data falls back to defaults.
 */
export function buildProjectMetadata(project: {
  title?: string;
  description?: string;
  slug?: string;
  image?: string;
  imageAlt?: string;
}) {
  const title = project.title ?? BRAND.name;
  const description =
    project.description ||
    `Architectural study by VASP Collective — ${BRAND.signature}.`;
  const canonical = project.slug ? `${SITE_URL}/works/${project.slug}` : undefined;

  return buildMetadata({
    title,
    description,
    canonical,
    openGraph: {
      title,
      description,
      type: "website",
      ...(project.image
        ? {
            images: [
              {
                url: project.image,
                width: 1024,
                height: 1024,
              },
            ],
          }
        : {}),
    },
    twitter: {
      title,
      description,
      ...(project.image ? { images: [project.image] } : {}),
    },
  });
}

/**
 * JSON-LD for an organization (VASP Collective).
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: "https://vaspcollective.com",
    logo: "https://vaspcollective.com/images/cantilevered-pavilion.png",
    sameAs: [BRAND.instagram],
    founder: {
      "@type": "Person",
      name: BRAND.founder,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
  };
}

/**
 * JSON-LD for a creative work (architectural study).
 */
export function creativeWorkJsonLd({
  name,
  description,
  image,
  datePublished,
}: {
  name: string;
  description: string;
  image?: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    ...(image ? { image } : {}),
    ...(datePublished ? { datePublished } : {}),
  };
}
