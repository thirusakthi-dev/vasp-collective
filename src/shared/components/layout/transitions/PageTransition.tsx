"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/shared/components/layout/PageContainer";

/**
 * PageTransition — Page transition demonstration.
 *
 * Shows a page transition curtain animation: a curtain slides across,
 * revealing new route information. Mirrors the Stitch reference design
 * for the page transition page.
 */
export function PageTransition() {
  const routes = [
    { route: "01 HOME → 02 WORKS", title: "SELECTED WORKS." },
    { route: "02 WORKS → 03 STUDIO", title: "THE STUDIO." },
    { route: "03 STUDIO → 01 HOME", title: "VASP COLLECTIVE." },
  ];

  const [step, setStep] = useState(0);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [lineFilled, setLineFilled] = useState(true);

  const triggerTransition = () => {
    // Close curtain
    setCurtainOpen(false);
    // Empty line
    setLineFilled(false);

    setTimeout(() => {
      // Switch route
      setStep((prev) => (prev + 1) % routes.length);
      // Open curtain
      setCurtainOpen(true);
      // Fill line
      setLineFilled(true);
    }, 380);

    setTimeout(() => {
      // Reset curtain position off-screen
      setCurtainOpen(false);
    }, 800);
  };

  return (
    <motion.section
      id="page-transition"
      className="bg-[var(--vasp-black)] text-[var(--vasp-white)] border-b border-[var(--vasp-outline)]"
    >
      <PageContainer>
        <div className="flex-1 w-full max-w-[1920px] mx-auto px-unit-lg lg:px-unit-xl flex flex-col items-center justify-center py-module-md lg:py-module-lg">
          <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center gap-unit-xl">
            <div className="flex flex-col items-center gap-unit-sm">
              <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-widest text-[#858585] tabular-nums">
                SYSTEM / TRANSITION
              </span>
              <h1 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-bold uppercase text-[var(--vasp-white)]">
                SECTIONAL PAGE REVEAL
              </h1>
              <p className="font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] font-normal text-[#858585] max-w-[640px] text-pretty">
                A brief monochrome drafting line and plane sweep reveals the
                incoming page without delaying navigation.
              </p>
            </div>

            <div className="relative w-full max-w-[440px] h-[220px] border border-[var(--vasp-outline)] bg-[var(--vasp-surface-container)] overflow-hidden flex flex-col items-center justify-center p-unit-xl gap-unit-md">
              <span id="transition-route-label" data-design-text-token="label-sm" className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-secondary tabular-nums">
                {routes[step].route}
              </span>
              <span id="transition-page-title" data-design-text-token="headline-md" className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-bold uppercase text-[var(--vasp-white)]">
                {routes[step].title}
              </span>
              <div className="w-full h-px bg-[var(--vasp-outline)] relative">
                <div
                  id="transition-line"
                  className={`transition-datum-line absolute inset-y-0 left-0 bg-[var(--vasp-white)] origin-left scale-x-${lineFilled ? "100" : "0"}`}
                ></div>
              </div>
              <span id="transition-state-label" data-design-text-token="label-sm" className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase text-secondary">
                380MS // REDUCED-MOTION SAFE
              </span>

              <div
                id="transition-curtain"
                className={`transition-curtain absolute inset-0 bg-[var(--vasp-black)] border-l border-[var(--vasp-white)] flex items-center justify-center ${curtainOpen ? "translate-x-0" : "-translate-x-full"}`}
              >
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-[var(--vasp-white)] tracking-widest">
                  VASP.
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-unit-md">
              <button
                id="trigger-transition-btn"
                type="button"
                className="inline-flex items-center justify-center px-unit-xl py-unit-md bg-[var(--vasp-white)] text-[var(--vasp-black)] border border-[var(--vasp-white)] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1px] whitespace-nowrap transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:bg-[var(--vasp-silver)] hover:border-[var(--vasp-silver)]"
                onClick={triggerTransition}
              >
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1px]">
                  TRIGGER TRANSITION
                </span>
              </button>
              <Link href="/">
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1px] whitespace-nowrap transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:text-[var(--vasp-white)]">
                  RETURN HOME
                </span>
                <ArrowRight className="text-[12px]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </motion.section>
  );
}