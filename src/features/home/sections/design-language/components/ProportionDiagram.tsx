"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { proportionVariants } from "../animations/diagramVariants";

/**
 * ProportionDiagram — Geometric elements assemble with a controlled transform.
 * Hover: diagonal line brightens, proportion lines brighten, outer rect stroke thickens.
 * Keyboard accessible via tab focus.
 */
export function ProportionDiagram({ reducedMotion }: { reducedMotion: boolean }) {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const onHighlight = () => setIsHighlighted(true);
  const onClear = () => setIsHighlighted(false);

  return (
    <motion.div
      variants={proportionVariants}
      initial="hidden"
      animate={reducedMotion ? {} : "visible"}
      whileInView={reducedMotion ? {} : "visible"}
      viewport={{ once: true }}
      tabIndex={0}
      role="button"
      aria-label="Proportion diagram — scale, rhythm and balance"
      onFocus={onHighlight}
      onBlur={onClear}
      onMouseEnter={onHighlight}
      onMouseLeave={onClear}
      className="group p-8 flex flex-col justify-between gap-6"
    >
      <svg
        viewBox="0 0 180 100"
        className="w-full h-auto border border-[#303030] bg-[#0A0A0A] p-1"
        role="img"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="15"
          width="140"
          height="70"
          fill="none"
          stroke={isHighlighted ? "#C0C0C0" : "#FFFFFF"}
          strokeWidth={isHighlighted ? 2 : 1.2}
          style={{ transition: "stroke 0.3s ease, stroke-width 0.3s ease" }}
        />
        <line
          x1="106"
          y1="15"
          x2="106"
          y2="85"
          stroke={isHighlighted ? "#FFFFFF" : "#FFFFFF"}
          strokeWidth={isHighlighted ? 2 : 1.2}
          style={{ transition: "stroke-width 0.3s ease" }}
        />
        <line
          x1="106"
          y1="58"
          x2="160"
          y2="58"
          stroke={isHighlighted ? "#FFFFFF" : "#C0C0C0"}
          strokeWidth={1}
          style={{ transition: "stroke 0.3s ease" }}
        />
        <line
          x1="20"
          y1="85"
          x2="106"
          y2="15"
          stroke={isHighlighted ? "#C0C0C0" : "#858585"}
          strokeWidth={1}
          strokeDasharray="3 3"
          style={{ transition: "stroke 0.3s ease" }}
        />
      </svg>
      <div className="flex flex-col gap-3">
        <h3 className="font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase text-[#FFFFFF]">
          PROPORTION
        </h3>
        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] font-normal text-[#858585] text-balance">
          How dimensions and relationships create architectural balance.
        </p>
      </div>
    </motion.div>
  );
}
