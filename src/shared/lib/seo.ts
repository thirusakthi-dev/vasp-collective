/**
 * Structured JSON-LD helpers for VASP Collective.
 */

import { BRAND } from "@/config/seo";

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
