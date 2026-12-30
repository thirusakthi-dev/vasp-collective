/**
 * Animation variants for the Design Language section diagrams.
 * Each diagram has a distinct, restrained architectural animation identity.
 *
 * - Volume: geometric planes reveal through a controlled scale transition
 * - Axis: axis lines draw progressively using SVG stroke animation
 * - Space: inner void reveals through a fill/clip transition
 * - Proportion: geometric elements assemble with a controlled transform
 */

export const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

// Volume: scale up from 0.9 to 1 (uniform scale of geometric planes)
export const volumeVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6 },
  },
};

// Axis: draw axis lines progressively using SVG strokeDasharray
export const axisVariants = {
  hidden: { opacity: 0, strokeDasharray: "0, 1000" },
  visible: {
    opacity: 1,
    strokeDasharray: "1000, 1000",
    transition: { duration: 0.8, delay: 0.1 },
  },
};

// Space: inner void reveals through fill transition (transparent to black)
export const spaceVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, delay: 0.2 },
  },
};

// Proportion: geometric elements assemble with scale transform (0.8 to 1)
export const proportionVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay: 0.3 },
  },
};
