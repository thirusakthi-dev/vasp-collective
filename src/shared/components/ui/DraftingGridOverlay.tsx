"use client";

import { Grid2X2 } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * DraftingGridOverlay — Persistent architectural grid overlay that can be
 * toggled on/off from the header. Renders the overlay div and the toggle
 * button together so pages can include both in one component.
 */
export function DraftingGridOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const overlay = document.getElementById("global-grid-overlay");
    if (!overlay) return;

    if (visible) {
      overlay.classList.remove("opacity-0");
      overlay.classList.add("opacity-100");
    } else {
      overlay.classList.remove("opacity-100");
      overlay.classList.add("opacity-0");
    }
  }, [visible]);

  return (
    <>
      {/* Persistent Architectural Grid Overlay */}
      <div
        id="global-grid-overlay"
        className="fixed inset-0 pointer-events-none z-40 drafting-grid-overlay opacity-0 transition-opacity duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
      ></div>

      {/* Toggle Button */}
      <button
        id="toggle-grid-btn"
        type="button"
        aria-pressed={visible}
        className="inline-flex items-center gap-2 px-3 py-2 bg-[var(--vasp-white)] text-[var(--vasp-black)] border border-[var(--vasp-muted)] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-[var(--vasp-white)] hover:bg-[var(--vasp-graphite)]"
        onClick={() => setVisible((prev) => !prev)}
      >
        <Grid2X2 className="text-[13px]" aria-hidden="true" />
        <span>{visible ? "Grid: On" : "Grid: Off"}</span>
      </button>
    </>
  );
}
