/**
 * Works data — editable archive content for the VASP Collective Works page.
 *
 * Reconciles the Stitch Works reference content with the existing project
 * data in src/content/projects/index.ts. Project titles, descriptions,
 * images and alt text are sourced from the existing project data; archive
 * classification, status, and reference codes are added here for filtering
 * and metadata display.
 *
 * Never hardcode real projects, clients, locations, dates or achievements.
 * All entries remain conceptual placeholders.
 */

import { projects } from "@/content/projects";

export interface WorkEntry {
  id: string;
  slug?: string;
  index: string;
  category: "spatial" | "experimental" | "conceptual";
  classification: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  height: string;
  archiveRef: string;
  status: string;
  medium?: string;
}
export interface FilterCategory {
  value: "all" | "spatial" | "experimental" | "conceptual";
  label: string;
}

export const filterCategories: FilterCategory[] = [
  { value: "all", label: "ALL" },
  { value: "spatial", label: "SPATIAL STUDIES" },
  { value: "experimental", label: "EXPERIMENTAL" },
  { value: "conceptual", label: "CONCEPTUAL" },
];

/**
 * Archive content — introduction, heading, description, closing.
 */
export interface WorksArchiveContent {
  sectionLabel: string;
  identificationStrip: {
    leftLabel: string;
    rightLabel: string;
    location: string;
    count: string;
  };
  introduction: {
    heading: string;
    description: string;
    archiveNote: string;
  };
  closing: {
    heading: string;
    description: string;
    linkLabel: string;
    linkHref: string;
  };
  emptyState: {
    heading: string;
    description: string;
    supportingDetail: string;
    resetLabel: string;
  };
}

export const worksArchiveContent: WorksArchiveContent = {
  sectionLabel: "WORKS / 01",
  identificationStrip: {
    leftLabel: "ARCHITECTURAL ARCHIVE",
    rightLabel: "PLACEHOLDER ARCHIVE // NOT COMMISSIONED PROJECTS",
    location: "CHENNAI, INDIA",
    count: "03 STUDIES",
  },
  introduction: {
    heading: "SELECTED WORKS.",
    description:
      "A collection of architectural studies, spatial explorations and conceptual investigations.",
    archiveNote: "PLACEHOLDER ARCHIVE // NOT COMMISSIONED PROJECTS",
  },
  closing: {
    heading: "THE ARCHIVE REMAINS IN PROGRESS.",
    description:
      "More spatial explorations and architectural studies will be added over time.",
    linkLabel: "DISCOVER THE STUDIO →",
    linkHref: "/studio",
  },
  emptyState: {
    heading: "NO STUDIES IN THIS CATEGORY",
    description: "This selection currently has no documented projects.",
    supportingDetail: "Explore another discipline to discover our work.",
    resetLabel: "VIEW ALL STUDIES",
  },
};

/**
 * Archive entries — reconciles Stitch reference content with existing project data.
 * Project titles, descriptions, images and alt text come from src/content/projects.
 * Archive-specific fields (category, archiveRef, status, medium) are defined here.
 */
export const workEntries: WorkEntry[] = projects.map((project) => {
  const base = {
    ...project,
    description: project.description ?? "",
    category: "conceptual" as const,
    archiveRef: `DWG // PL-${project.index}`,
    status: "CONCEPTUAL PLACEHOLDER",
  };

  switch (project.id) {
    case "study-01":
      return { ...base, category: "spatial", archiveRef: "DWG // PL-001" };
    case "study-02":
      return { ...base, category: "spatial", archiveRef: "DWG // PL-002" };
    case "study-03":
      return {
        ...base,
        category: "experimental",
        medium: "PHYSICAL MODEL",
        archiveRef: "DWG // PL-003",
      };
    case "study-04":
      return { ...base, category: "spatial", archiveRef: "DWG // PL-004" };
    default:
      return base;
  }
});
