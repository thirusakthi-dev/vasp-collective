"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { spaceVariants } from "../animations/diagramVariants";

/**
 * SpaceDiagram — Inner void reveals through a subtle fill/clip transition.
 * Hover: outer rect gains a white border, inner void subtly lightens, dashed line brightens.
 * Keyboard accessible via tab focus.
 */
export function SpaceDiagram({ reducedMotion }: { reducedMotion: boolean }) {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const onHighlight = () => setIsHighlighted(true);
  const onClear = () => setIsHighlighted(false);

  return (
    <motion.div
      variants={spaceVariants}
      initial="hidden"
      animate={reducedMotion ? {} : "visible"}
      whileInView={reducedMotion ? {} : "visible"}
      viewport={{ once: true }}
      tabIndex={0}
      role="button"
      aria-label="Space diagram — void, enclosure and movement"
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
          fill="#FFFFFF"
          stroke={isHighlighted ? "#FFFFFF" : "none"}
          strokeWidth={2}
          style={{ transition: "stroke 0.3s ease" }}
        />
        <rect
          x="55"
          y="15"
          width="70"
          height="52"
          fill={isHighlighted ? "#0A0A0A" : "#000000"}
          style={{ transition: "fill 0.3s ease" }}
        />
        <line
          x1="90"
          y1="15"
          x2="90"
          y2="67"
          stroke={isHighlighted ? "#C0C0C0" : "#858585"}
          strokeWidth={1}
          strokeDasharray="3 3"
          style={{ transition: "stroke 0.3s ease" }}
        />
      </svg>
      <div className="flex flex-col gap-3">
        <h3 className="font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase text-[#FFFFFF]">
          SPACE
        </h3>
        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] font-normal text-[#858585] text-balance">
          How people move through and experience architectural spaces.
        </p>
      </div>
    </motion.div>
  );
}
