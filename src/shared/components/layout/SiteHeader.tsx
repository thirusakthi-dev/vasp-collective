'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/content/site/nav';

export function SiteHeader({ activeSection }: { activeSection?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (!activeSection) return false;

    const section = href.replace(/^\/#/, '').replace(/^\//, '');

    if (
      href === '/works' &&
      (activeSection === 'works' || activeSection.startsWith('works/'))
    ) {
      return true;
    }

    return activeSection === section;
  };

  const brand = (
    <Link
      href="/"
      onClick={() => setMenuOpen(false)}
      className="flex shrink-0 items-center"
      title="VASP Collective — Architecture & Spatial Design"
    >
      <Image
        src="/brand/logo-light.png"
        alt="VASP Collective"
        width={160}
        height={260}
        priority
        className="block h-auto w-[76px] sm:w-[88px] lg:w-[100px]"
      />
    </Link>
  );

  const navigation = (
    <>
      {navItems.map((link) => {
        const active = isActive(link.href);

        return (
          <Link
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={`whitespace-nowrap font-[Red_Hat_Mono,monospace] text-[11px] lg:text-[12px] uppercase tracking-[1.4px] transition-colors duration-[180ms] ${
              active
                ? 'text-white border-b border-white pb-1'
                : 'text-[#858585] hover:text-white'
            }`}
            aria-current={active ? 'page' : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#303030] bg-black">
      <div className="mx-auto max-w-[1920px]">
        {/* Main Header */}
        <div className="flex min-h-[76px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand */}
          {brand}

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-10 xl:gap-16"
          >
            {navigation}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="vasp-mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center text-white transition-colors hover:text-[#858585] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="vasp-mobile-menu"
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
            menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
          aria-hidden={!menuOpen}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col items-start gap-5 border-t border-[#303030] px-5 py-6 sm:px-8"
            >
              {navigation}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
