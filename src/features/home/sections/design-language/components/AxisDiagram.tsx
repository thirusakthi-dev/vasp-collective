"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { axisVariants } from "../animations/diagramVariants";

/**
 * AxisDiagram — Axis lines draw progressively using SVG stroke animation.
 * Hover: main axis line thickens, vertical line brightens, rectangles brighten.
 * Keyboard accessible via tab focus.
 */
export function AxisDiagram({ reducedMotion }: { reducedMotion: boolean }) {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const onHighlight = () => setIsHighlighted(true);
  const onClear = () => setIsHighlighted(false);

  return (
    <motion.div
      variants={axisVariants}
      initial="hidden"
      animate={reducedMotion ? {} : "visible"}
      whileInView={reducedMotion ? {} : "visible"}
      viewport={{ once: true }}
      tabIndex={0}
      role="button"
      aria-label="Axis diagram — alignment, direction and spatial relationships"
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
        <line
          x1="15"
          y1="50"
          x2="165"
          y2="50"
          stroke={isHighlighted ? "#FFFFFF" : "#FFFFFF"}
          strokeWidth={isHighlighted ? 3 : 1.5}
          style={{ transition: "stroke-width 0.3s ease" }}
        />
        <line
          x1="90"
          y1="12"
          x2="90"
          y2="88"
          stroke={isHighlighted ? "#C0C0C0" : "#858585"}
          strokeWidth={1}
          strokeDasharray="3 3"
          style={{ transition: "stroke 0.3s ease" }}
        />
        <rect
          x="42"
          y="34"
          width="28"
          height="32"
          fill="none"
          stroke={isHighlighted ? "#FFFFFF" : "#C0C0C0"}
          strokeWidth={isHighlighted ? 2 : 1.2}
          style={{ transition: "stroke 0.3s ease, stroke-width 0.3s ease" }}
        />
        <rect
          x="110"
          y="28"
          width="32"
          height="44"
          fill={isHighlighted ? "#FFFFFF" : "#FFFFFF"}
          stroke={isHighlighted ? "#FFFFFF" : "none"}
          strokeWidth={1}
          style={{ transition: "stroke 0.3s ease" }}
        />
      </svg>
      <div className="flex flex-col gap-3">
        <h3 className="font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase text-[#FFFFFF]">
          AXIS
        </h3>
        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] font-normal text-[#858585] text-balance">
          Alignment, direction and spatial relationships in architectural form.
        </p>
      </div>
    </motion.div>
  );
}
