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
 * Renders the filter navigation, filtered project entries, and empty state.
 * Each project entry uses one of two asymmetric layouts matching the Stitch
 * reference:
 *   - Entry 001 (MONOLITHIC PAVILION): dominant-image 8/4
 *   - Entry 002 (THE VOID BETWEEN): tall-image 5/7
 *   - Entry 003 (OBJECTS OF SCALE): dominant-image 8/4
 *   - Entry 004 onwards: tall-image 5/7
 *
 * Filter state is managed with React state (no DOM manipulation).
 * Archive count updates dynamically. Empty state shows when a filter
 * yields zero results, with a SHOW ALL STUDIES reset action.
 */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.42, ease: cubicBezier(0.16, 1, 0.3, 1) },
  },
};

export function WorksArchive() {
  const reducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<
    'all' | 'spatial' | 'experimental' | 'conceptual'
  >('all');
  const [visibleCount, setVisibleCount] = useState(workEntries.length);

  const visibleEntries = workEntries.filter(
    (entry) => activeFilter === 'all' || entry.category === activeFilter,
  );

  const handleFilterChange = useCallback(
    (
      category: 'all' | 'spatial' | 'experimental' | 'conceptual',
      count: number,
    ) => {
      setActiveFilter(category);
      setVisibleCount(count);
    },
    [],
  );

  const hasResults = visibleCount > 0;

  return (
    <motion.section
      className="bg-[var(--vasp-white)] text-[var(--vasp-black)] border-b border-[var(--vasp-border-outline)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Filter Navigation */}
      <WorksFilter entries={workEntries} onFilterChange={handleFilterChange} />

      {/* Project Index */}
      <div className="px-6 md:px-10">
        {hasResults ? (
          <>
            {visibleEntries.map((entry, index) => {
              // Layout assignment:
              //   Index 0 (Project 001): dominant-image 8/4
              //   Index 1 (Project 002): tall-image 5/7
              //   Index 2 (Project 003): dominant-image 8/4
              //   Index 3+ (Project 004+): tall-image 5/7
              const layout = index % 2 === 0 ? 'dominant-image' : 'tall-image';
              return (
                <ProjectEntry key={entry.id} entry={entry} layout={layout} />
              );
            })}
          </>
        ) : (
          <EmptyArchiveState
            heading={worksArchiveContent.emptyState.heading}
            description={worksArchiveContent.emptyState.description}
            resetLabel={worksArchiveContent.emptyState.resetLabel}
            onReset={() => {
              setActiveFilter('all');
              setVisibleCount(workEntries.length);
            }}
          />
        )}
      </div>
    </motion.section>
  );
}
