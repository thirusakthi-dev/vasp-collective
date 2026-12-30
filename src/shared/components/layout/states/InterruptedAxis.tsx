"use client";

import { motion, cubicBezier } from "framer-motion";

/**
 * InterruptedAxis — Architectural SVG illustration for the network error page.
 *
 * Shows two architectural line segments separated by an open central gap,
 * representing a connection interrupted. Layers fade and scale in on reveal.
 * Hover highlights individual SVG parts with brighter strokes — appearance
 * only, no geometry changes.
 */
export function InterruptedAxis({ reducedMotion }: { reducedMotion: boolean }) {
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
      id="interrupted-axis-svg"
      viewBox="0 0 280 150"
      className="w-full h-auto"
      role="img"
      aria-label="Two architectural line segments separated by an open central gap"
    >
      <motion.line
        key="layer-left"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="25"
        y1="75"
        x2="112"
        y2="75"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <motion.line
        key="layer-right"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="168"
        y1="75"
        x2="255"
        y2="75"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <motion.line
        key="layer-dashed-left"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="112"
        y1="61"
        x2="112"
        y2="89"
        stroke="#C0C0C0"
        strokeWidth="2"
      />
      <motion.line
        key="layer-dashed-right"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="168"
        y1="61"
        x2="168"
        y2="89"
        stroke="#C0C0C0"
        strokeWidth="2"
      />
      <motion.line
        key="layer-gap"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="116"
        y1="75"
        x2="164"
        y2="75"
        stroke="#858585"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
    </svg>
  );
}
