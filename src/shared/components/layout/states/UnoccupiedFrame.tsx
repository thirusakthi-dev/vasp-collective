"use client";

import { motion, cubicBezier } from "framer-motion";

/**
 * UnoccupiedFrame — Architectural SVG illustration for the empty state page.
 *
 * Shows an unoccupied architectural frame with minimal structural outlines and
 * registration corners. Layers fade and scale in on reveal. Hover highlights
 * individual SVG parts with brighter strokes — appearance only, no geometry
 * changes.
 */
export function UnoccupiedFrame({ reducedMotion }: { reducedMotion: boolean }) {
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
      id="unoccupied-frame-svg"
      viewBox="0 0 280 150"
      className="w-full h-auto"
      role="img"
      aria-label="Unoccupied architectural frame with minimal structural outlines and registration corners"
    >
      <motion.rect
        key="layer-frame"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="40"
        y="20"
        width="200"
        height="110"
        fill="none"
        stroke="#303030"
        strokeWidth="1"
      />
      <motion.path
        key="layer-corners"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        d="M40 36 V20 H56 M224 20 H240 V36 M40 114 V130 H56 M224 130 H240 V114"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <motion.line
        key="layer-axis-horizontal"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="128"
        y1="75"
        x2="152"
        y2="75"
        stroke="#858585"
        strokeWidth="1"
      />
      <motion.line
        key="layer-axis-vertical"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="140"
        y1="63"
        x2="140"
        y2="87"
        stroke="#858585"
        strokeWidth="1"
      />
    </svg>
  );
}
