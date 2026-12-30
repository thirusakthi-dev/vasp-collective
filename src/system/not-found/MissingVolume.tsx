'use client';

import { motion, cubicBezier } from 'framer-motion';

interface MissingVolumeProps {
  reducedMotion: boolean;
}

const ease = cubicBezier(0.25, 0.1, 0.25, 1);

export function MissingVolume({ reducedMotion }: MissingVolumeProps) {
  const entrance = {
    initial: reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      ease,
    },
  };

  const focusVariant = {
    opacity: 1,
    transition: { duration: 0.2, ease },
  };

  return (
    <motion.div
      className="w-full"
      initial={entrance.initial}
      animate={entrance.animate}
      transition={entrance.transition}
    >
      <svg
        id="missing-volume-svg"
        viewBox="0 0 280 150"
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label="Incomplete architectural volume with a missing structural plane indicated by dashed drafting lines"
      >
        {/* Base drafting axis */}
        <line
          x1="20"
          y1="125"
          x2="260"
          y2="125"
          stroke="#505050"
          strokeWidth="1"
        />

        {/* Solid left and floor planes */}
        <motion.g
          whileHover={reducedMotion ? undefined : focusVariant}
          tabIndex={0}
          className="axon-layer-plinth outline-none"
        >
          <polygon
            points="65,110 140,135 215,110 140,85"
            fill="#0A0A0A"
            stroke="#C0C0C0"
            strokeWidth="1.2"
          />

          <polygon
            points="65,110 140,135 140,70 65,45"
            fill="#303030"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Missing right and roof planes */}
        <motion.g
          whileHover={reducedMotion ? undefined : focusVariant}
          tabIndex={0}
          className="axon-layer-roof outline-none"
        >
          <polygon
            points="140,135 215,110 215,45 140,70"
            fill="none"
            stroke="#858585"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          <polygon
            points="65,45 140,70 215,45 140,20"
            fill="none"
            stroke="#858585"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}
