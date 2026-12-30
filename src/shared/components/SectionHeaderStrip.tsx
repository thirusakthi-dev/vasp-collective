interface SectionHeaderStripProps {
  sectionLabel: string; // e.g. "SEC. A // 00"
  title?: string;
  subtitle?: string;
  rightLabel?: string;
}

/**
 * SectionHeaderStrip — 12-column grid header strip with section identifier,
 * title, and optional right-aligned label. Used by every section on each page.
 */
export function SectionHeaderStrip({
  sectionLabel,
  title,
  subtitle,
  rightLabel,
}: SectionHeaderStripProps) {
  return (
    <div className="grid grid-cols-12 border-b border-[var(--vasp-border)]">
      <div className="col-span-3 px-12 py-16 border-r border-[var(--vasp-border)] flex items-center justify-between">
        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted)] tabular-nums">
          {sectionLabel}
        </span>
        {rightLabel && (
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted)] tabular-nums">
            {rightLabel}
          </span>
        )}
      </div>
      <div className="col-span-9 px-12 py-16 flex items-center justify-between">
        {title && (
          <h2 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-[-0.5px] font-semibold uppercase text-[var(--vasp-black)]">
            {title}
          </h2>
        )}
        {subtitle && (
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-graphite)]">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
