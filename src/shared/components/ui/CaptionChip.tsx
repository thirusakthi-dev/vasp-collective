/**
 * CaptionChip — Small monospace label used for metadata like "SPATIAL STUDY",
 * "PLACEHOLDER STUDY", or index numbers ("001").
 *
 * Variants:
 *   - default: Black text on light surfaces (#303030)
 *   - inverse: White text on dark surfaces (#FFFFFF)
 *   - muted:   Grey text (#858585)
 */
export function CaptionChip({
  children,
  variant = "default",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "default" | "inverse" | "muted";
  className?: string;
}) {
  const variants: Record<string, string> = {
    default: "text-[var(--vasp-graphite)]",
    inverse: "text-[var(--vasp-white)]",
    muted: "text-[var(--vasp-muted)]",
  };

  return (
    <span
      className={`font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] tabular-nums ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
