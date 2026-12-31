/**
 * Site identity and global metadata defaults.
 * Page-specific metadata is defined in each route.
 */

/**
 * Resolves the production site URL.
 * Prefers the NEXT_PUBLIC_SITE_URL environment variable so the value can be
 * overridden per deployment, falling back to the configured production URL.
 */
export function getSiteUrl(): string {
  const envUrl =
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_SITE_URL
      ? process.env.NEXT_PUBLIC_SITE_URL
      : undefined;
  return envUrl || "https://vaspcollective.com";
}

/**
 * Canonical production URL for absolute metadata (Open Graph, sitemap, robots).
 * Configure NEXT_PUBLIC_SITE_URL before deploying to a different domain.
 */
export const SITE_URL = getSiteUrl();

/**
 * VASP Collective brand information.
 */
export const BRAND = {
  name: "VASP Collective",
  industry: "Architecture & Spatial Design",
  signature: "Volume. Axis. Space. Proportion.",
  description:
    "VASP Collective is an architecture and spatial design practice based in Chennai, India, founded by Vishnu Varshith.",
  location: "Chennai, India",
  founder: "Vishnu Varshith",
  instagram: "https://www.instagram.com/vaspcollective/",
} as const;

/**
 * Default page title.
 */
export const DEFAULT_TITLE = "VASP Collective — Architecture & Spatial Design";

/**
 * Title template applied to every page title.
 * %s is replaced by Next.js with the page-specific title.
 */
export const TITLE_TEMPLATE = "%s | VASP Collective";

/**
 * Default meta description.
 */
export const DEFAULT_DESCRIPTION =
  "Architecture and spatial design practice based in Chennai, India, founded by Vishnu Varshith. Exploring volume, axis, space and proportion.";
