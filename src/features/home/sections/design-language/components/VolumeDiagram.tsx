"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { volumeVariants } from "../animations/diagramVariants";

/**
 * VolumeDiagram — Geometric planes reveal through a controlled scale transition.
 * Hover: top face brightens to white, side faces brighten to silver, strokes thicken.
 * Keyboard accessible via tab focus.
 */
export function VolumeDiagram({ reducedMotion }: { reducedMotion: boolean }) {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const onHighlight = () => setIsHighlighted(true);
  const onClear = () => setIsHighlighted(false);

  return (
    <motion.div
      variants={volumeVariants}
      initial="hidden"
      animate={reducedMotion ? {} : "visible"}
      whileInView={reducedMotion ? {} : "visible"}
      viewport={{ once: true }}
      tabIndex={0}
      role="button"
      aria-label="Volume diagram — mass, depth and the expression of form"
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
        <polygon
          points="90,15 150,45 90,75 30,45"
          fill={isHighlighted ? "#FFFFFF" : "#000000"}
          stroke="#FFFFFF"
          strokeWidth={isHighlighted ? 2 : 1.2}
          style={{ transition: "fill 0.3s ease, stroke-width 0.3s ease" }}
        />
        <polygon
          points="30,45 90,75 90,92 30,62"
          fill={isHighlighted ? "#C0C0C0" : "#303030"}
          stroke="#FFFFFF"
          strokeWidth={isHighlighted ? 2 : 1}
          style={{ transition: "fill 0.3s ease, stroke-width 0.3s ease" }}
        />
        <polygon
          points="90,75 150,45 150,62 90,92"
          fill={isHighlighted ? "#FFFFFF" : "#C0C0C0"}
          stroke="#FFFFFF"
          strokeWidth={isHighlighted ? 2 : 1}
          style={{ transition: "fill 0.3s ease, stroke-width 0.3s ease" }}
        />
      </svg>
      <div className="flex flex-col gap-3">
        <h3 className="font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase text-[#FFFFFF]">
          VOLUME
        </h3>
        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] font-normal text-[#858585] text-balance">
            How building forms occupy and define space.
        </p>
      </div>
    </motion.div>
  );
}
