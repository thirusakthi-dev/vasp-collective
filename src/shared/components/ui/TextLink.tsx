"use client";

import Link from "next/link";

/**
 * TextLink — Underlined text link used for actions like "OPEN STUDY →"
 * and "VIEW SELECTED WORKS →". Monospace, uppercase, small label text.
 *
 * Renders as <Link> when `href` is provided, otherwise <a>.
 */
export function TextLink({
  href,
  children,
  className = "",
  onClick,
  icon,
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  const base =
    "font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] underline underline-offset-4 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2";
  const IconComponent = icon;

  if (href) {
    return (
      <Link
        href={href}
        className={`${base} text-[var(--vasp-black)] hover:text-[#0F766E] ${className}`.trim()}
        onClick={onClick}
      >
        {children}
        {IconComponent && <IconComponent className="text-[12px]" aria-hidden="true" />}
      </Link>
    );
  }

  return (
    <a
      className={`${base} text-[var(--vasp-black)] hover:text-[#0F766E] ${className}`.trim()}
      onClick={onClick}
    >
      {children}
      {IconComponent && <IconComponent className="text-[12px]" aria-hidden="true" />}
    </a>
  );
}
