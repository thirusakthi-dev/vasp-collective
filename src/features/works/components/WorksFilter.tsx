'use client';

import { useState, useCallback } from 'react';
import {
  filterCategories,
  type FilterCategory,
} from '@/features/works/data/works';

/**
 * WorksFilter — Minimal typographic archive filter navigation.
 *
 * Desktop: horizontal filter navigation with archive count.
 * Mobile: visible, horizontally scrollable filter navigation.
 */

interface WorksFilterProps {
  entries: Array<{ category: FilterCategory['value'] }>;
  onFilterChange?: (
    category: FilterCategory['value'],
    visibleCount: number,
  ) => void;
}

export function WorksFilter({ entries, onFilterChange }: WorksFilterProps) {
  const [activeFilter, setActiveFilter] =
    useState<FilterCategory['value']>('all');

  const visibleEntries = entries.filter(
    (entry) => activeFilter === 'all' || entry.category === activeFilter,
  );

  const handleFilter = useCallback(
    (value: FilterCategory['value']) => {
      setActiveFilter(value);

      const visibleCount = entries.filter(
        (entry) => value === 'all' || entry.category === value,
      ).length;

      onFilterChange?.(value, visibleCount);
    },
    [entries, onFilterChange],
  );

  return (
    <section
      aria-label="Archive Classification Filter"
      className="w-full min-w-0 bg-[var(--vasp-near-black)] border-b border-[var(--vasp-border-outline)]"
    >
      <div className="w-full min-w-0 px-5 sm:px-8 py-4">
        {/* Filter Navigation */}
        <div className="w-full min-w-0 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <nav
            className="w-full min-w-0 overflow-x-auto overscroll-x-contain scrollbar-none"
            aria-label="Filter studies by classification"
          >
            <div
              className="flex w-max min-w-full items-center gap-6 sm:gap-8 md:gap-12"
              role="group"
              aria-label="Filter studies by classification"
            >
              {filterCategories.map((category) => {
                const isActive = activeFilter === category.value;

                return (
                  <button
                    key={category.value}
                    type="button"
                    data-filter={category.value}
                    aria-pressed={isActive}
                    onClick={() => handleFilter(category.value)}
                    className={`relative shrink-0 whitespace-nowrap pb-2 font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[1px] sm:tracking-[1.3px] transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] ${
                      isActive
                        ? 'text-[var(--vasp-white)] border-b border-[var(--vasp-white)]'
                        : 'text-[var(--vasp-muted-grey)] hover:text-[var(--vasp-white)]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Archive Count */}
          <span className="shrink-0 self-end md:self-auto font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[1px] sm:tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
            INDEX // {String(visibleEntries.length).padStart(2, '0')} STUDIES
          </span>
        </div>
      </div>
    </section>
  );
}
