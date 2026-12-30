/**
 * Project detail data helpers.
 *
 * Project content is sourced from src/content/projects (the single source of
 * truth for VASP works). This file derives detail-page concerns — resolving a
 * project by its slug and computing previous / next navigation — without
 * duplicating project information.
 */

import { projects, type Project } from "@/content/projects";

/**
 * Resolve a project by its slug or id. Returns undefined for invalid
 * slugs so the route can call notFound().
 */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug || project.id === slug);
}

/**
 * All available projects, in archive order.
 */
export function getAllProjects(): Project[] {
  return projects;
}

/**
 * Previous and next project relative to the given slug, for project-to-project
 * navigation. Returns null for either side when there is no adjacent project.
 */
export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const list = getAllProjects();
  const index = list.findIndex((project) => project.id === slug);

  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}
