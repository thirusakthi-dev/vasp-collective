'use client';

import { useCallback, useState } from 'react';
import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { WorksFilter } from '@/features/works/components/WorksFilter';
import { EmptyArchiveState } from '@/features/works/components/EmptyArchiveState';
import { ProjectEntry } from '@/features/works/components/ProjectEntry';
import { workEntries, worksArchiveContent } from '@/features/works/data/works';

/**
 * WorksArchive — Section 04: Project archive listing.
 *
 * Responsive archive with category filtering and project entries.
 * Mobile layouts are constrained to the viewport.
 */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: cubicBezier(0.16, 1, 0.3, 1),
    },
  },
};

type WorkCategory = 'all' | 'spatial' | 'experimental' | 'conceptual';

export function WorksArchive() {
  const reducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');

  const visibleEntries = workEntries.filter(
    (entry) => activeFilter === 'all' || entry.category === activeFilter,
  );

  const handleFilterChange = useCallback(
    (category: WorkCategory, _count: number) => {
      setActiveFilter(category);
    },
    [],
  );

  const hasResults = visibleEntries.length > 0;

  const resetFilters = useCallback(() => {
    setActiveFilter('all');
  }, []);

  return (
    <motion.section
      className="w-full min-w-0 overflow-x-clip bg-[var(--vasp-white)] text-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Filter Navigation */}
      <div className="w-full min-w-0">
        <WorksFilter
          entries={workEntries}
          onFilterChange={handleFilterChange}
        />
      </div>

      {/* Project Index */}
      <div className="w-full min-w-0 px-5 sm:px-6 md:px-10">
        {hasResults ? (
          <div className="w-full min-w-0">
            {visibleEntries.map((entry, index) => {
              const layout = index % 2 === 0 ? 'dominant-image' : 'tall-image';

              return (
                <ProjectEntry key={entry.id} entry={entry} layout={layout} />
              );
            })}
          </div>
        ) : (
          <EmptyArchiveState
            heading={worksArchiveContent.emptyState.heading}
            description={worksArchiveContent.emptyState.description}
            supportingDetail={worksArchiveContent.emptyState.supportingDetail}
            resetLabel={worksArchiveContent.emptyState.resetLabel}
            onReset={resetFilters}
          />
        )}
      </div>
    </motion.section>
  );
}
