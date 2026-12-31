import type { Variants } from 'framer-motion';

const revealEase = [0.22, 1, 0.36, 1] as const;

export const sectionVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: revealEase,
      staggerChildren: 0.15,
    },
  },
};

export const headerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: revealEase,
    },
  },
};

export const diagramContainerVariants: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

export const volumeVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    y: 24,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: revealEase,
    },
  },
};

export const axisVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: revealEase,
    },
  },
};

export const spaceVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 26,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: revealEase,
    },
  },
};

export const proportionVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.86,
    y: 32,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: revealEase,
    },
  },
};
