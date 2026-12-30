"use client";

import { motion, cubicBezier } from "framer-motion";

/**
 * RestrictedBoundary — Architectural SVG illustration for the 403 page.
 *
 * Shows an enclosed architectural volume with a sealed perimeter boundary
 * and closed threshold. Layers fade and scale in on reveal. Hover highlights
 * individual SVG parts with brighter strokes — appearance only, no geometry
 * changes.
 */
export function RestrictedBoundary({ reducedMotion }: { reducedMotion: boolean }) {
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
      id="restricted-boundary-svg"
      viewBox="0 0 280 150"
      className="w-full h-auto"
      role="img"
      aria-label="Enclosed architectural volume with sealed perimeter boundary and closed threshold"
    >
      <motion.rect
        key="layer-outer"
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
      <motion.rect
        key="layer-inner"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="75"
        y="40"
        width="130"
        height="70"
        fill="#0A0A0A"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <motion.line
        key="layer-threshold-left"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="20"
        y1="75"
        x2="75"
        y2="75"
        stroke="#858585"
        strokeWidth="1.2"
      />
      <motion.line
        key="layer-threshold-closed"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="75"
        y1="58"
        x2="75"
        y2="92"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
    </svg>
  );
}
