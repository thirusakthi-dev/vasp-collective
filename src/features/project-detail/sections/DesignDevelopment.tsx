'use client';

import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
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

interface DesignDevelopmentProps {
  project: Project;
}

export function DesignDevelopment({ project }: DesignDevelopmentProps) {
  const reducedMotion = useReducedMotion();
  const items = project.designDevelopmentItems;

  if (!items || items.length === 0) return null;

  return (
    <section className="w-full min-w-0 bg-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]">
      {/* Section heading */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--vasp-border-outline)]">
        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-3 md:border-r border-[var(--vasp-border-outline)]">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[13px] uppercase tracking-[1.4px] text-[var(--vasp-silver)]">
            DESIGN DEVELOPMENT
          </span>
        </div>

        <div className="min-w-0 px-5 sm:px-8 md:px-12 py-6 md:py-10 md:col-span-9 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
          <h2 className="min-w-0 max-w-full font-[Red_Hat_Display,sans-serif] text-[28px] sm:text-[36px] leading-tight tracking-tight font-semibold uppercase text-[var(--vasp-white)] break-words">
            DESIGN DEVELOPMENT
          </h2>

          <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[11px] sm:text-[12px] uppercase tracking-[1.4px] text-[var(--vasp-white)] break-words">
            PROCESS // MASSING & MATERIAL
          </span>
        </div>
      </div>

      {/* Development items */}
      <div className="w-full min-w-0 px-5 sm:px-8 md:px-12 py-8 md:py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-6">
        {items.map((item) => (
          <motion.div
            key={item.title}
            variants={textVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
            className="w-full min-w-0 max-w-full flex flex-col gap-4"
          >
            {item.image && (
              <div className="relative w-full min-w-0 max-w-full overflow-hidden border border-[var(--vasp-black)] h-[220px] sm:h-[260px] md:h-[300px]">
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  width={800}
                  height={600}
                  className="absolute inset-0 w-full h-full object-cover grayscale"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
            )}

            <span className="min-w-0 max-w-full font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.4px] text-[var(--vasp-white)] break-words [overflow-wrap:anywhere]">
              {item.title}
            </span>

            <p className="min-w-0 max-w-full font-[Commissioner,sans-serif] text-[13px] leading-[20px] tracking-[0.15px] text-[var(--vasp-muted-grey)] text-pretty break-words">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
