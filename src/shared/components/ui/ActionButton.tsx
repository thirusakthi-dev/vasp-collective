'use client';

import Link from 'next/link';

/**
 * ActionButton — Primary and secondary action buttons used across VASP pages.
 *
 * Variants:
 *   - primary:  White fill, black text (for use on dark surfaces)
 *   - secondary: Black fill, white text (for use on light surfaces)
 *   - outline:  Transparent fill, bordered (for use on light surfaces)
 *
 * Renders as <Link> when `href` is provided, otherwise <button>.
 */
export function ActionButton({
  variant = 'primary',
  href,
  children,
  className = '',
  disabled = false,
  onClick,
  ariaPressed,
}: {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  ariaPressed?: boolean | 'mixed';
}) {
  const base =
    'inline-flex items-center justify-center gap-8 min-h-[56px] px-12 py-8 font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] whitespace-nowrap shrink-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)]';

  const variants: Record<string, string> = {
    primary:
      'bg-[#0F766E] text-[#FFFFFF] border border-[#0F766E] hover:bg-[#14B8A6] hover:border-[#14B8A6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2',
    secondary:
      'bg-transparent text-[var(--vasp-black)] border border-[var(--vasp-muted)] hover:text-[#0F766E] hover:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2',
    outline:
      'bg-transparent text-[var(--vasp-black)] border border-[var(--vasp-muted)] hover:text-[#0F766E] hover:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2',
  };

  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={ariaPressed}
      className={classes}
    >
      {children}
    </button>
  );
}
