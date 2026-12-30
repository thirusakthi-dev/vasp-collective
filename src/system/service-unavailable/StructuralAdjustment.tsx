"use client";

import { motion, cubicBezier } from "framer-motion";

/**
 * StructuralAdjustment — Architectural SVG illustration for the 503 page.
 *
 * Shows structural planes in an assembly state with vertical alignment guides.
 * Layers fade and scale in on reveal. Hover highlights individual SVG parts
 * with brighter strokes — appearance only, no geometry changes.
 */
export function StructuralAdjustment({ reducedMotion }: { reducedMotion: boolean }) {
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
      id="structural-adjustment-svg"
      viewBox="0 0 280 150"
      className="w-full h-auto"
      role="img"
      aria-label="Architectural planes in an assembly state with vertical alignment guides"
    >
      <motion.line
        key="grid-left"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="90"
        y1="15"
        x2="90"
        y2="135"
        stroke="#303030"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <motion.line
        key="grid-right"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="190"
        y1="15"
        x2="190"
        y2="135"
        stroke="#303030"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <motion.line
        key="layer-bottom"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="35"
        y1="120"
        x2="245"
        y2="120"
        stroke="#858585"
        strokeWidth="1.2"
      />
      <motion.rect
        key="layer-main"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="75"
        y="45"
        width="130"
        height="70"
        fill="#0A0A0A"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
    </svg>
  );
}
