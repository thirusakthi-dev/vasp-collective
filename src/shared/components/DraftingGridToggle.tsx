"use client";

import { Grid2X2 } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Drafting grid overlay toggle.
 * Persistent architectural grid that can be toggled on/off from the header.
 */
export function DraftingGridToggle() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const btn = document.getElementById("toggle-grid-btn");
    const overlay = document.getElementById("global-grid-overlay");
    if (!btn || !overlay) return;

    const handleClick = () => {
      const next = !visible;
      setVisible(next);
      btn.setAttribute("aria-pressed", String(next));
      if (next) {
        overlay.classList.remove("opacity-0");
        overlay.classList.add("opacity-100");
      } else {
        overlay.classList.remove("opacity-100");
        overlay.classList.add("opacity-0");
      }
      const label = btn.querySelector("span");
      if (label) {
        label.textContent = next ? "Grid: On" : "Grid: Off";
      }
    };

    btn.addEventListener("click", handleClick);
    return () => btn.removeEventListener("click", handleClick);
  }, [visible]);

  return (
    <div className="flex items-center justify-end">
      <button
        id="toggle-grid-btn"
        type="button"
        aria-pressed={visible}
        className="inline-flex items-center gap-2 px-3 py-2 bg-[var(--vasp-white)] text-[var(--vasp-black)] border border-[var(--vasp-muted)] font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.6px] transition-colors duration-300 hover:border-[var(--vasp-white)] hover:bg-[var(--vasp-graphite)]"
      >
        <Grid2X2 className="text-[13px]" aria-hidden="true" />
        <span>{visible ? "Grid: On" : "Grid: Off"}</span>
      </button>
    </div>
  );
}
