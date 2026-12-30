import { PageContainer } from '@/shared/components/layout/PageContainer';
import { getAdjacentProjects } from '@/features/project-detail/data/project-detail';
import { ProjectIntroduction } from './sections/ProjectIntroduction';
import { ProjectOverview } from './sections/ProjectOverview';
import { DesignConcept } from './sections/DesignConcept';
import { DesignDevelopment } from './sections/DesignDevelopment';
import { VisualDocumentation } from './sections/VisualDocumentation';
import { ProjectClosing } from './sections/ProjectClosing';
import { type Project } from '@/content/projects';

/**
 * ProjectDetailPage — Individual architectural case study page.
 *
 * Composes the project-detail sections in order:
 *   01. Project Introduction   — category, number, title, description,
 *                                  primary image, metadata chips
 *   02. Project Overview       — metadata left, overview/design question right
 *   03. Design Concept         — design question, main idea, spatial strategy
 *   04. Design Development     — process visuals (massing, subtraction, material)
 *   05. Visual Documentation   — editorial image gallery (actual assets only)
 *   06. Project Closing        — closing statement, prev/next, back to works
 *
 * The global header and footer are owned by the root layout and are not
 * duplicated here. Content is sourced from src/content/projects.
 */

interface ProjectDetailPageProps {
  project: Project;
}

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const { prev, next } = getAdjacentProjects(project.id);

  return (
    <PageContainer className="min-h-[1024px] bg-[var(--vasp-black)] text-[var(--vasp-white)]">
      <ProjectIntroduction project={project} />
      <ProjectOverview project={project} />
      <DesignConcept project={project} />
      {/* <DesignDevelopment project={project} /> */}
      <VisualDocumentation project={project} />
      <ProjectClosing prev={prev} next={next} />
    </PageContainer>
  );
}
