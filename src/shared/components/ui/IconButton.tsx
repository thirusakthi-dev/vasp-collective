"use client";

/**
 * IconButton — Icon + text button used for actions like "Explode Axonometric"
 * and "Grid: Off". Small variant with px-3 py-2 padding.
 */
export function IconButton({
  children,
  className = "",
  disabled = false,
  onClick,
  ariaPressed,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  ariaPressed?: boolean | "mixed";
  id?: string;
}) {
  const base =
    "inline-flex items-center gap-2 px-3 py-2 bg-[var(--vasp-white)] text-[var(--vasp-black)] border border-[var(--vasp-muted)] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-[var(--vasp-white)] hover:bg-[var(--vasp-graphite)]";

  return (
    <button
      id={id}
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={ariaPressed}
      className={`${base} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
