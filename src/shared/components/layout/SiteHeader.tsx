'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { MapPin } from 'lucide-react';
import {
  useGeolocation,
  formatCoordinate,
} from '@/shared/hooks/useGeolocation';
import { navItems } from '@/content/site/nav';

/**
 * SiteHeader — Sticky architectural navigation header.
 * Mirrors the 12-column grid header from the Stitch Home reference.
 *
 * Layout (desktop):
 *   col-span-3  Brand (Layers icon + VASP COLLECTIVE / ARCHITECTURE & SPATIAL DESIGN)
 *   col-span-4  Primary navigation (Home, Works, Studio, Contact)
 *   col-span-3  Live location block (far right)
 *
 * Mobile: brand + hamburger; the hamburger panel holds the navigation and the
 * detailed coordinates so the header never overflows.
 */
export function SiteHeader({ activeSection }: { activeSection?: string }) {
  const { coords, error, isSupported, isWatching, requestLocation } =
    useGeolocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (!activeSection) return false;
    const section = href.replace(/^\/#/, '').replace(/^\//, '');
    // Project detail routes highlight Works
    if (
      href === '/works' &&
      (activeSection === 'works' || activeSection?.startsWith('works/'))
    ) {
      return true;
    }
    return activeSection === section;
  };

  const navLinks = navItems;

  const brand = (
    <Link
      href="/"
      className="flex flex-col gap-1 group"
      title="VASP Collective — Architecture & Spatial Design"
    >
      <Image
        src="/brand/logo-light.png"
        alt="VASP Collective"
        width={160}
        height={260}
        className="ml-16 w-30"
        style={{ height: 'auto' }}
      />
    </Link>
  );

  const locationBlock = (
    <button
      type="button"
      onClick={requestLocation}
      disabled={!isSupported}
      aria-label="Live location"
      aria-pressed={isWatching}
      className="flex flex-col gap-1 items-end text-right"
    >
      <div className="flex items-center gap-1">
        <MapPin className="text-[10px] shrink-0" aria-hidden="true" />
        {coords ? (
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] md:text-[10px]">
            {formatCoordinate(coords.latitude, true)}
          </span>
        ) : error ? (
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] md:text-[10px]">
            Location unavailable
          </span>
        ) : isWatching ? (
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] md:text-[10px]">
            —
          </span>
        ) : null}
      </div>
      {coords && (
        <span className="font-[Red_Hat_Mono,monospace] text-[11px] md:text-[10px]">
          {formatCoordinate(coords.longitude, false)}
        </span>
      )}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#000000] border-b border-[#303030]">
      <div className="max-w-[1920px] mx-auto grid grid-cols-12 items-stretch">
        {/* Brand Identity Cell */}
        <div className="col-span-12 lg:col-span-3 px-6 py-4 border-r border-[#303030] lg:border-r-0 flex items-center gap-2">
          {brand}
          {/* Mobile menu toggle — hidden on desktop */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="vasp-mobile-menu"
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden ml-auto p-1 text-[#858585] hover:text-[#FFFFFF] transition-colors focus-visible:outline focus-visible:outline-[#FFFFFF]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18" />
              <path d="M3 12h18" />
              <path d="M3 18h18" />
            </svg>
          </button>
        </div>

        {/* Primary Site Navigation (desktop only) */}
        <nav
          aria-label="Primary Navigation"
          className="col-span-12 lg:col-span-4 px-6 py-4 border-r border-[#303030] lg:border-r-0 flex items-center justify-center gap-16 hidden lg:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] tabular-nums ${
                  active
                    ? 'text-[#FFFFFF] border-b border-[#FFFFFF] pb-[4px]'
                    : 'text-[#858585] hover:text-[#FFFFFF]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Live Location Block (desktop only — far right) */}
      </div>

      {/* Mobile menu panel — holds navigation + coordinates on small screens */}
      {menuOpen && (
        <div
          id="vasp-mobile-menu"
          className="lg:hidden border-t border-[#303030] bg-[#000000]"
        >
          <div className="px-6 py-4 grid grid-cols-12">
            <nav
              aria-label="Primary Navigation"
              className="col-span-12 flex flex-col gap-4 border-b border-[#303030] pb-4"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] block py-2 ${
                      active
                        ? 'text-[#FFFFFF] border-b border-[#FFFFFF] pb-[4px]'
                        : 'text-[#858585] hover:text-[#FFFFFF]'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="col-span-12 pt-4 flex flex-col items-end text-right">
              <span className="font-[Red_Hat_Mono,monospace] text-[11px] text-[#858585] uppercase tracking-[1.6px] mb-1">
                Live location
              </span>
              {locationBlock}
              {!isSupported && (
                <span className="font-[Red_Hat_Mono,monospace] text-[11px] text-[#858585] mt-2">
                  Geolocation is not supported by this browser.
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
