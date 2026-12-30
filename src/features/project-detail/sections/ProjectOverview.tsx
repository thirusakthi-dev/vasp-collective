'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { type Project } from '@/content/projects';

const textVariants = {
  hidden: { x: -14, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: cubicBezier(0.16, 1, 0.3, 1),
      delay: 0.05,
    },
  },
};

interface ProjectOverviewProps {
  project: Project;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  const reducedMotion = useReducedMotion();

  const hasMetadata =
    project.typology ||
    project.year ||
    project.location ||
    project.index ||
    project.classification;

  const hasContent = project.description || project.designQuestion;

  if (!hasMetadata && !hasContent) return null;

  const metadata = [
    { label: 'STUDY NUMBER', value: project.index },
    { label: 'CATEGORY', value: project.classification },
    { label: 'TYPOLOGY', value: project.typology },
    { label: 'YEAR', value: project.year },
    { label: 'LOCATION', value: project.location },
  ].filter((item) => item.value);

  return (
    <section className="w-full min-w-0 bg-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]">
      {/* Section heading */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--vasp-border-outline)]">
        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-3 md:border-r border-[var(--vasp-border-outline)]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[13px] uppercase tracking-[1.4px] text-[var(--vasp-silver)]">
            PROJECT OVERVIEW
          </span>
        </div>

        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-9 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
          <h2 className="min-w-0 max-w-full font-[Red_Hat_Display,sans-serif] text-[28px] leading-[1.1] sm:text-[36px] sm:leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-white)] break-words">
            DESIGN INTENTION
          </h2>

          <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.4px] text-[var(--vasp-white)] whitespace-normal">
            PROJECT DESCRIPTION
          </span>
        </div>
      </div>

      {/* Overview content */}
      <div className="w-full min-w-0 px-5 sm:px-8 md:px-12 py-8 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8">
        {/* Metadata */}
        <div className="min-w-0 md:col-span-5">
          {metadata.length > 0 && (
            <div className="flex min-w-0 flex-col gap-4">
              {metadata.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:grid-cols-2 items-start gap-3 border-b border-[var(--vasp-muted-grey)] pb-2"
                >
                  <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[12px] uppercase tracking-[1px] sm:tracking-[1.3px] text-[var(--vasp-muted-grey)] break-words [overflow-wrap:anywhere]">
                    {label}
                  </span>

                  <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[13px] uppercase tracking-[1px] sm:tracking-[1.3px] text-[var(--vasp-white)] tabular-nums text-left sm:text-right break-words [overflow-wrap:anywhere]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Description and design question */}
        <div className="min-w-0 md:col-span-7">
          {project.description && (
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="flex min-w-0 flex-col gap-4"
            >
              <p className="min-w-0 max-w-full font-[Commissioner,sans-serif] text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[var(--vasp-silver)] text-pretty break-words">
                {project.description}
              </p>
            </motion.div>
          )}

          {project.designQuestion && (
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="flex min-w-0 flex-col gap-4 mt-8 pt-8 border-t border-[var(--vasp-border-outline)]"
            >
              <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] break-words [overflow-wrap:anywhere]">
                MAIN DESIGN QUESTION
              </span>

              <p className="min-w-0 max-w-full font-[Commissioner,sans-serif] text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[var(--vasp-white)] text-pretty break-words">
                {project.designQuestion}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
