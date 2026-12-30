'use client';

import { useState, useCallback } from 'react';
import {
  filterCategories,
  type FilterCategory,
} from '@/features/works/data/works';

/**
 * WorksFilter — Minimal typographic archive filter navigation.
 *
 * Filters archive entries by classification using React state.
 * No direct DOM manipulation. Active filter distinguished by underline
 * and text colour. Maintains aria-pressed states for keyboard accessibility.
 *
 * Exposes filtered entries and visible count to the parent archive section.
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
        (e) => value === 'all' || e.category === value,
      ).length;
      onFilterChange?.(value, visibleCount);
    },
    [entries, onFilterChange],
  );

  return (
    <section
      aria-label="Archive Classification Filter"
      className="bg-[var(--vasp-near-black)] border-b border-[var(--vasp-border-outline)]"
    >
      <div className="px-8 py-4 flex items-center justify-between gap-12">
        <div
          className="flex items-center gap-16"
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
                className={`font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] pb-2 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] shrink-0 ${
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

        <span
          className={`font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums shrink-0`}
        >
          INDEX // {String(visibleEntries.length).padStart(2, '0')} STUDIES
        </span>
      </div>
    </section>
  );
}
