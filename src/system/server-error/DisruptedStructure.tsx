"use client";

import { motion, cubicBezier } from "framer-motion";

/**
 * DisruptedStructure — Architectural SVG illustration for the 500 page.
 *
 * Shows disconnected architectural planes with interrupted structural alignment.
 * Layers fade and scale in on reveal. Hover highlights individual SVG parts
 * with brighter strokes — appearance only, no geometry changes.
 */
export function DisruptedStructure({ reducedMotion }: { reducedMotion: boolean }) {
  const layerEntrance = {
    hidden: { opacity: 0, scale: 0.85, transform: "none" },
    visible: {
      opacity: 1,
      scale: 1,
      transform: "none",
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  };

  const focusVariant = {
    opacity: 0.9,
    transition: { duration: 0.2, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
  };

  return (
    <svg
      id="disrupted-structure-svg"
      viewBox="0 0 280 150"
      className="w-full h-auto"
      role="img"
      aria-label="Disconnected architectural planes with interrupted structural alignment"
    >
      <motion.line
        key="grid-1"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        x1="140"
        y1="15"
        x2="140"
        y2="135"
        stroke="#303030"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <motion.rect
        key="layer-top"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="40"
        y="34"
        width="90"
        height="14"
        fill="#FFFFFF"
      />
      <motion.rect
        key="layer-bottom-left"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="40"
        y="68"
        width="90"
        height="14"
        fill="#303030"
        stroke="#C0C0C0"
        strokeWidth="1"
      />
      <motion.rect
        key="layer-top-right"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="150"
        y="54"
        width="90"
        height="14"
        fill="#FFFFFF"
      />
      <motion.rect
        key="layer-bottom-right"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="150"
        y="88"
        width="90"
        height="14"
        fill="#303030"
        stroke="#C0C0C0"
        strokeWidth="1"
      />
    </svg>
  );
}
