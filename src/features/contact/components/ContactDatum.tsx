'use client';

import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

export function ContactDatum() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const lineVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1,
        ease,
      },
    },
  };

  const planeVariants = {
    hidden: {
      opacity: 0,
      scale: 0.92,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.9,
        ease,
      },
    },
  };

  const labelVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease,
      },
    },
  };

  const diagramVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <figure className="flex flex-col gap-4 border-t border-[var(--vasp-border)] pt-6">
      <div className="flex items-center justify-between gap-4">
        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
          FIG. CT-01 // AXONOMETRIC DATUM
        </span>

        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
          13.0827° N / 80.2707° E
        </span>
      </div>

      <motion.svg
        viewBox="0 0 380 150"
        className="w-full h-auto border border-[var(--vasp-border)] bg-[var(--vasp-near-black)] p-2"
        role="img"
        aria-label="Architectural axonometric datum diagram showing coordinate axes, isometric planes and a central datum point."
        initial={reducedMotion ? false : 'hidden'}
        whileInView={reducedMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.4 }}
        variants={diagramVariants}
      >
        {/* Coordinate Grid */}
        <motion.g variants={labelVariants}>
          <motion.line
            x1="190"
            y1="10"
            x2="190"
            y2="140"
            stroke="#3B82F6"
            strokeWidth="1"
            strokeDasharray="3 3"
            variants={lineVariants}
          />

          <motion.line
            x1="20"
            y1="75"
            x2="360"
            y2="75"
            stroke="#3B82F6"
            strokeWidth="1"
            strokeDasharray="3 3"
            variants={lineVariants}
          />
        </motion.g>

        {/* Outer Isometric Plane */}
        <motion.polygon
          points="190,28 275,70 190,112 105,70"
          fill="#8B5CF6"
          fillOpacity="0.04"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          variants={planeVariants}
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />

        {/* Inner Isometric Plane */}
        <motion.polygon
          points="190,44 245,70 190,96 135,70"
          fill="#D97706"
          fillOpacity="0.08"
          stroke="#F59E0B"
          strokeWidth="1.5"
          variants={planeVariants}
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />

        {/* Datum Axis */}
        <motion.line
          x1="105"
          y1="70"
          x2="275"
          y2="70"
          stroke="#14B8A6"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          variants={lineVariants}
        />

        {/* Central Datum Point */}
        <motion.circle
          cx="190"
          cy="70"
          r="3"
          fill="#14B8A6"
          variants={{
            hidden: {
              opacity: 0,
              scale: 0,
            },
            visible: {
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.5,
                ease,
              },
            },
          }}
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />

        {/* Datum Labels */}
        <motion.g variants={labelVariants}>
          <text
            x="20"
            y="25"
            fill="#8B5CF6"
            fontFamily="var(--font-label)"
            fontSize="9"
            letterSpacing="0.8"
          >
            DATUM // CHENNAI
          </text>

          <text
            x="275"
            y="132"
            fill="#F59E0B"
            fontFamily="var(--font-label)"
            fontSize="9"
            letterSpacing="0.8"
          >
            AXIS 09
          </text>
        </motion.g>
      </motion.svg>
    </figure>
  );
}
