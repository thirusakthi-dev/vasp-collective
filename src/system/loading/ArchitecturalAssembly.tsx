"use client";

import { motion, cubicBezier } from "framer-motion";

/**
 * ArchitecturalAssembly — Architectural SVG illustration for the loading page.
 *
 * Shows architectural planes and volumes aligning along primary axes.
 * Layers animate in sequence on reveal. Hover highlights individual SVG parts
 * with brighter strokes — appearance only, no geometry changes.
 */
export function ArchitecturalAssembly({ reducedMotion }: { reducedMotion: boolean }) {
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
      id="architectural-assembly-svg"
      viewBox="0 0 280 150"
      className="w-full h-auto"
      role="img"
      aria-label="Architectural planes and volumes aligning along primary axes"
    >
      <motion.line
        key="grid-horizontal"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="20"
        y1="75"
        x2="260"
        y2="75"
        stroke="#303030"
        strokeWidth="1"
        className="anim-axis"
      />
      <motion.line
        key="grid-vertical"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x1="140"
        y1="15"
        x2="140"
        y2="135"
        stroke="#303030"
        strokeWidth="1"
        className="anim-axis"
      />
      <motion.rect
        key="layer-bottom-frame"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="65"
        y="114"
        width="150"
        height="8"
        fill="#0A0A0A"
        stroke="#858585"
        strokeWidth="1"
      />
      <motion.rect
        key="layer-left"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="80"
        y="54"
        width="32"
        height="60"
        fill="#303030"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        className="anim-left"
      />
      <motion.rect
        key="layer-right"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="168"
        y="54"
        width="32"
        height="60"
        fill="#0A0A0A"
        stroke="#C0C0C0"
        strokeWidth="1.2"
        className="anim-right"
      />
      <motion.rect
        key="layer-top"
        initial={reducedMotion ? "visible" : "hidden"}
        animate="visible" variants={layerEntrance}
        whileHover={reducedMotion ? {} : focusVariant}
        whileFocus={reducedMotion ? {} : focusVariant}
        tabIndex={0}
        x="65"
        y="38"
        width="150"
        height="16"
        fill="#FFFFFF"
        className="anim-roof"
      />
    </svg>
  );
}
