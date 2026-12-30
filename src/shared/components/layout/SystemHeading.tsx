/**
 * SystemHeading — Architectural heading block for system pages.
 *
 * Renders the section label, numeric error code, heading, and description as a
 * centered vertical stack. Matches the VASP architectural design language:
 * monochrome, tight tracking, uppercase labels.
 */
export function SystemHeading({
  sectionLabel,
  number,
  heading,
  description,
}: {
  sectionLabel?: string;
  number?: string;
  heading: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-unit-sm">
      {sectionLabel && (
        <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-widest text-[#858585] tabular-nums">
          {sectionLabel}
        </span>
      )}
      {number && (
        <span
          className="font-[Red_Hat_Display,sans-serif] text-[64px] leading-[64px] tracking-tight font-bold uppercase text-[var(--vasp-white)] leading-none tabular-nums"
        >
          {number}
        </span>
      )}
      <h1 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-white)] pt-unit-xs">
        {heading}
      </h1>
      {description && (
        <p className="font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] font-normal text-[#858585] max-w-[640px] text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
