import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/features/project-detail/ProjectDetailPage";
import {
  getAllProjects,
  getProject,
} from "@/features/project-detail/data/project-detail";
import { buildProjectMetadata, creativeWorkJsonLd } from "@/shared/lib/seo";

/**
 * Project Detail route — individual architectural case study.
 *
 * Resolves a project by its slug (project id) from the existing works data.
 * Invalid slugs render the site's not-found UI via next/navigation notFound().
 * All valid slugs are prerendered at build time via generateStaticParams.
 */

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug ?? project.id,
  }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    // Return minimal metadata for invalid slugs so the page can still render
    // the not-found UI without undefined metadata values.
    return {
      title: "Project Not Found | VASP Collective",
      description: "The requested architectural study could not be found.",
    } as Metadata;
  }

  return buildProjectMetadata({
    title: project.title,
    description: project.description,
    slug: project.slug,
    image: project.image,
    imageAlt: project.imageAlt,
  });
}

export const instant = false;

export default async function ProjectDetailPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const jsonLd = creativeWorkJsonLd({
    name: project.title!,
    description: project.description ?? "",
    image: project.image,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailPage project={project} />
    </>
  );
}
