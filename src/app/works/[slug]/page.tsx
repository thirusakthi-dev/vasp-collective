import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/features/project-detail/ProjectDetailPage";
import {
  getAllProjects,
  getProject,
} from "@/features/project-detail/data/project-detail";
import { creativeWorkJsonLd } from "@/shared/lib/seo";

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
    return {
      title: { absolute: "Project Not Found | VASP Collective" },
      description: "The requested architectural study could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${project.title} | VASP Collective`;
  const description =
    project.description ??
    `${project.title} is a ${project.classification.toLowerCase()} by VASP Collective.`;
  const url = `/works/${project.slug ?? project.id}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "VASP Collective",
      type: "article",
      images: [project.image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.image],
    },
  };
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
