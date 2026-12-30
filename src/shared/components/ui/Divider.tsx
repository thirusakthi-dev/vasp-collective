/**
 * Divider — Thin 1px structural divider used between sections and content blocks.
 * Matches the VASP drafting visual language (square corners, no decoration).
 *
 * Variants:
 *   - default: Black divider (#303030) for use on light surfaces
 *   - muted:   Grey divider (#858585) for subtle separation on light surfaces
 *   - inverse: White divider (#FFFFFF) for use on dark surfaces
 */
export function Divider({
  variant = "default",
  className = "",
}: {
  variant?: "default" | "muted" | "inverse";
  className?: string;
}) {
  const variants: Record<string, string> = {
    default: "border-b border-[var(--vasp-border)]",
    muted: "border-b border-[var(--vasp-muted)]",
    inverse: "border-b border-[var(--vasp-white)]",
  };

  return <div className={`w-full ${variants[variant]} ${className}`} />;
}
