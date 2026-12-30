import Link from 'next/link';
import Image from 'next/image';

/**
 * SiteFooter — Architectural footer with brand identity,
 * location and social connection.
 *
 * Responsive layout:
 * Mobile: Logo + location / Instagram below.
 * Desktop: Three-column footer.
 */
export function SiteFooter() {
  return (
    <footer className="w-full bg-[var(--vasp-black)] border-t border-[var(--vasp-border)]">
      <div className="max-w-[1920px] mx-auto grid grid-cols-2 md:grid-cols-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-4 min-w-0 px-5 sm:px-8 md:px-12 py-6 sm:py-8 flex items-center border-b md:border-b-0 border-r border-[var(--vasp-border)]">
          <Link
            href="/"
            aria-label="VASP Collective — Home"
            className="inline-flex items-center"
          >
            <Image
              src="/brand/logo-light.png"
              alt="VASP Collective"
              width={160}
              height={260}
              className="w-20 sm:w-24 md:w-28 h-auto object-contain"
            />
          </Link>
        </div>

        {/* Location */}
        <div className="col-span-1 md:col-span-4 min-w-0 px-5 sm:px-8 md:px-12 py-6 sm:py-8 flex items-center justify-end md:justify-center border-b md:border-b-0 border-[var(--vasp-border)]">
          <span className="font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[1px] sm:tracking-[1.3px] text-[var(--vasp-muted)] text-right md:text-center">
            CHENNAI, INDIA
          </span>
        </div>

        {/* Instagram */}
        <div className="col-span-2 md:col-span-4 min-w-0 px-5 sm:px-8 md:px-12 py-5 sm:py-7 md:py-8 flex items-center justify-start md:justify-end">
          <a
            href="https://www.instagram.com/vaspcollective/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-[Red_Hat_Mono,monospace] text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[1px] sm:tracking-[1.3px] text-[var(--vasp-silver)] hover:text-[var(--vasp-white)] transition-colors duration-200 break-words"
          >
            INSTAGRAM
            <span className="text-[var(--vasp-muted)]"></span>
            @VASPCOLLECTIVE
          </a>
        </div>
      </div>
    </footer>
  );
}
