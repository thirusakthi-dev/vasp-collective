'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { type Project } from '@/content/projects';

/**
 * DesignConcept — Section 03: Design question, main idea, spatial strategy.
 *
 * Responsive layout:
 * Mobile: stacked image and text.
 * Desktop: 5/7 image and content composition.
 */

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

interface DesignConceptProps {
  project: Project;
}

export function DesignConcept({ project }: DesignConceptProps) {
  const reducedMotion = useReducedMotion();

  const conceptImage = project.designDevelopmentItems?.[0];

  const hasContent =
    project.designQuestion ||
    project.designConcept ||
    project.spatialStrategy ||
    conceptImage?.image;

  if (!hasContent) return null;

  return (
    <section className="w-full min-w-0 bg-[var(--vasp-near-black)] border-b border-[var(--vasp-border-outline)]">
      {/* Section heading */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--vasp-border-outline)]">
        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-3 md:border-r border-[var(--vasp-border-outline)]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[13px] uppercase tracking-[1.4px] text-[var(--vasp-silver)]">
            DESIGN CONCEPT
          </span>
        </div>

        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-9 flex items-center">
          <h2 className="min-w-0 max-w-full font-[Red_Hat_Display,sans-serif] text-[28px] leading-[1.1] sm:text-[36px] sm:leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-white)] break-words">
            DESIGN CONCEPT
          </h2>
        </div>
      </div>

      {/* Concept content */}
      <div className="w-full min-w-0 px-5 sm:px-8 md:px-12 py-8 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Concept image */}
        {conceptImage?.image && (
          <div className="w-full min-w-0 max-w-full md:col-span-5">
            <div className="relative w-full min-w-0 max-w-full h-[240px] sm:h-[300px] md:h-[420px] overflow-hidden">
              <Image
                src={conceptImage.image}
                alt={conceptImage.imageAlt ?? project.title}
                fill
                className="object-cover grayscale"
                sizes="(max-width: 768px) 100vw, 42vw"
                loading="lazy"
              />
            </div>
          </div>
        )}

        {/* Design question, concept and spatial strategy */}
        <div className="w-full min-w-0 max-w-full md:col-span-7 flex flex-col gap-8">
          {project.designQuestion && (
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full min-w-0 flex flex-col gap-3"
            >
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
                DESIGN QUESTION
              </span>

              <p className="w-full min-w-0 max-w-full font-[Commissioner,sans-serif] text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[var(--vasp-white)] text-pretty break-words [overflow-wrap:anywhere]">
                {project.designQuestion}
              </p>
            </motion.div>
          )}

          {project.designConcept && (
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full min-w-0 flex flex-col gap-3 pt-6 border-t border-[var(--vasp-border-outline)]"
            >
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
                MAIN DESIGN IDEA
              </span>

              <p className="w-full min-w-0 max-w-full font-[Commissioner,sans-serif] text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[var(--vasp-white)] text-pretty break-words [overflow-wrap:anywhere]">
                {project.designConcept}
              </p>
            </motion.div>
          )}

          {project.spatialStrategy && (
            <motion.div
              variants={textVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="w-full min-w-0 flex flex-col gap-3 pt-6 border-t border-[var(--vasp-border-outline)]"
            >
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
                SPATIAL STRATEGY
              </span>

              <p className="w-full min-w-0 max-w-full font-[Commissioner,sans-serif] text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[var(--vasp-white)] text-pretty break-words [overflow-wrap:anywhere]">
                {project.spatialStrategy}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
