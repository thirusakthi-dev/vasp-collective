'use client';

import { motion, cubicBezier } from 'framer-motion';

interface AxonometricIllustrationProps {
  /** When true, architectural layers separate along their axes. */
  exploded: boolean;
  /** When true, all motion is disabled per user preference. */
  reducedMotion: boolean;
}

export function AxonometricIllustration({
  exploded,
  reducedMotion,
}: AxonometricIllustrationProps) {
  const explodeTransform = {
    plinth: 'translateY(44px)',
    core: 'translateY(-30px)',
    beams: 'translateX(28px)',
    roof: 'translateY(-44px)',
    markers: 'translateY(-10px)',
  } as const;

  const isReduced = reducedMotion;

  const layerInitial = (key: keyof typeof explodeTransform) => ({
    opacity: isReduced ? 1 : 0,
    scale: isReduced ? 1 : 0.85,
    transform: isReduced ? 'none' : explodeTransform[key],
  });

  const layerAnimate = (key: keyof typeof explodeTransform) => ({
    opacity: 1,
    scale: 1,
    transform: isReduced || !exploded ? 'none' : explodeTransform[key],
    transition: isReduced
      ? { duration: 0 }
      : {
          duration: 0.5,
          ease: cubicBezier(0.22, 1, 0.36, 1),
        },
  });

  return (
    <>
      <style>{`
        #hero-axon-svg,
        #hero-axon-svg * {
          outline: none;
          -webkit-tap-highlight-color: transparent;
        }

        #hero-axon-svg {
          user-select: none;
          -webkit-user-select: none;
        }

        /* Smooth color transitions */
        #hero-axon-svg polygon,
        #hero-axon-svg line,
        #hero-axon-svg circle,
        #hero-axon-svg text {
          transition:
            fill 0.4s ease,
            stroke 0.4s ease,
            opacity 0.4s ease,
            filter 0.4s ease;
        }

        /* =====================================
           DEFAULT STATE — MONOCHROME
        ===================================== */

        /* =====================================
           HOVER STATE — INDIVIDUAL ACCENT COLORS
        ===================================== */

        /* Plinth — Violet */
        .axon-layer-plinth:hover polygon {
          fill: #21172F;
          stroke: #A78BFA;
        }

        .axon-layer-plinth:hover line {
          stroke: #A78BFA;
        }

        .axon-layer-plinth:hover text {
          fill: #C4B5FD;
        }

        .axon-layer-plinth:hover polygon,
        .axon-layer-plinth:hover line {
          filter: drop-shadow(0 0 3px rgba(167, 139, 250, 0.5));
        }

        /* Core — Teal */
        .axon-layer-core:hover polygon {
          fill: #083B37;
          stroke: #14B8A6;
        }

        .axon-layer-core:hover line {
          stroke: #2DD4BF;
        }

        .axon-layer-core:hover polygon {
          filter: drop-shadow(0 0 3px rgba(20, 184, 166, 0.5));
        }

        /* Beams — Electric Blue */
        .axon-layer-beams:hover polygon {
          stroke: #60A5FA;
        }

        .axon-layer-beams:hover line {
          stroke: #93C5FD;
        }

        .axon-layer-beams:hover polygon {
          filter: drop-shadow(0 0 3px rgba(96, 165, 250, 0.55));
        }

        /* Roof — Amber */
        .axon-layer-roof:hover polygon {
          fill: #35250D;
          stroke: #F59E0B;
        }

        .axon-layer-roof:hover line {
          stroke: #FBBF24;
        }

        .axon-layer-roof:hover polygon {
          filter: drop-shadow(0 0 3px rgba(245, 158, 11, 0.5));
        }

        /* Technical Markers — Cyan */
        .axon-layer-markers:hover circle {
          fill: #22D3EE;
          filter: drop-shadow(0 0 5px rgba(34, 211, 238, 0.9));
        }

        .axon-layer-markers:hover line {
          stroke: #22D3EE;
        }

        .axon-layer-markers:hover text {
          fill: #67E8F9;
        }

        /* =====================================
           EXPLODED STATE — ALL LAYERS COLORED
        ===================================== */

        /* Plinth — Violet */
        #hero-axon-svg.is-exploded .axon-layer-plinth polygon {
          fill: #21172F;
          stroke: #A78BFA;
        }

        #hero-axon-svg.is-exploded .axon-layer-plinth line {
          stroke: #A78BFA;
        }

        #hero-axon-svg.is-exploded .axon-layer-plinth text {
          fill: #C4B5FD;
        }

        /* Core — Teal */
        #hero-axon-svg.is-exploded .axon-layer-core polygon {
          fill: #083B37;
          stroke: #14B8A6;
        }

        #hero-axon-svg.is-exploded .axon-layer-core line {
          stroke: #2DD4BF;
        }

        /* Beams — Electric Blue */
        #hero-axon-svg.is-exploded .axon-layer-beams polygon {
          stroke: #60A5FA;
        }

        #hero-axon-svg.is-exploded .axon-layer-beams polygon:last-of-type {
          fill: #1D4ED8;
        }

        #hero-axon-svg.is-exploded .axon-layer-beams line {
          stroke: #93C5FD;
        }

        /* Roof — Amber */
        #hero-axon-svg.is-exploded .axon-layer-roof polygon {
          fill: #35250D;
          stroke: #F59E0B;
        }

        #hero-axon-svg.is-exploded .axon-layer-roof line {
          stroke: #FBBF24;
        }

        /* Technical Markers — Cyan */
        #hero-axon-svg.is-exploded .axon-layer-markers circle {
          fill: #22D3EE;
          filter: drop-shadow(0 0 4px rgba(34, 211, 238, 0.7));
        }

        #hero-axon-svg.is-exploded .axon-layer-markers line {
          stroke: #22D3EE;
        }

        #hero-axon-svg.is-exploded .axon-layer-markers text {
          fill: #67E8F9;
        }

        /* =====================================
           EXPLODED + HOVER — BRIGHTER HIGHLIGHT
        ===================================== */

        #hero-axon-svg.is-exploded .axon-layer-plinth:hover polygon {
          fill: #382454;
          stroke: #C4B5FD;
          filter: drop-shadow(0 0 6px rgba(167, 139, 250, 0.8));
        }

        #hero-axon-svg.is-exploded .axon-layer-core:hover polygon {
          fill: #0D5B53;
          stroke: #5EEAD4;
          filter: drop-shadow(0 0 6px rgba(20, 184, 166, 0.8));
        }

        #hero-axon-svg.is-exploded .axon-layer-beams:hover polygon {
          stroke: #BFDBFE;
          filter: drop-shadow(0 0 6px rgba(96, 165, 250, 0.8));
        }

        #hero-axon-svg.is-exploded .axon-layer-roof:hover polygon {
          fill: #573A0C;
          stroke: #FCD34D;
          filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.8));
        }

        #hero-axon-svg.is-exploded .axon-layer-markers:hover circle {
          fill: #A5F3FC;
          filter: drop-shadow(0 0 7px rgba(34, 211, 238, 1));
        }

        /* =====================================
           PARTICLE ANIMATIONS
        ===================================== */

        .axon-layer-plinth:hover .particle {
          animation: particle-drift-plinth 1.4s ease-out forwards;
        }

        .axon-layer-core:hover .particle {
          animation: particle-drift-core 1.4s ease-out forwards;
        }

        .axon-layer-beams:hover .particle {
          animation: particle-drift-beams 1.4s ease-out forwards;
        }

        .axon-layer-roof:hover .particle {
          animation: particle-drift-roof 1.4s ease-out forwards;
        }

        .axon-layer-markers:hover .particle {
          animation: particle-drift-markers 1.4s ease-out forwards;
        }

        @keyframes particle-drift-plinth {
          0% {
            opacity: 0.6;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-12px, 12px) scale(1.6);
          }
        }

        @keyframes particle-drift-core {
          0% {
            opacity: 0.6;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(0, -14px) scale(1.6);
          }
        }

        @keyframes particle-drift-beams {
          0% {
            opacity: 0.6;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(14px, 0) scale(1.6);
          }
        }

        @keyframes particle-drift-roof {
          0% {
            opacity: 0.6;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(0, -14px) scale(1.6);
          }
        }

        @keyframes particle-drift-markers {
          0% {
            opacity: 0.6;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(12px, -6px) scale(1.6);
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          #hero-axon-svg *,
          #hero-axon-svg *::before,
          #hero-axon-svg *::after {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <svg
        id="hero-axon-svg"
        viewBox="0 0 680 560"
        className={`w-full h-auto max-h-[400px] md:max-h-[480px] lg:max-h-[520px] ${
          exploded ? 'is-exploded' : ''
        }`}
        role="img"
        aria-label="Axonometric architectural structure with layered volumes, central void, structural planes, and cantilevered roof"
        focusable="false"
      >
        {/* Base Drafting Axis Grid */}
        <g stroke="#303030" strokeWidth={1}>
          <motion.line
            key="grid-1"
            initial={{
              opacity: isReduced ? 1 : 0,
              scale: isReduced ? 1 : 0.85,
            }}
            animate={layerAnimate('plinth')}
            x1="40"
            y1="280"
            x2="640"
            y2="280"
            strokeDasharray="4 4"
          />

          <motion.line
            key="grid-2"
            initial={{
              opacity: isReduced ? 1 : 0,
              scale: isReduced ? 1 : 0.85,
            }}
            animate={layerAnimate('core')}
            transition={{ delay: 0.08 }}
            x1="340"
            y1="30"
            x2="340"
            y2="530"
            strokeDasharray="4 4"
          />

          <motion.line
            key="grid-3"
            initial={{
              opacity: isReduced ? 1 : 0,
              scale: isReduced ? 1 : 0.85,
            }}
            animate={layerAnimate('beams')}
            transition={{ delay: 0.16 }}
            x1="100"
            y1="440"
            x2="580"
            y2="120"
          />

          <motion.line
            key="grid-4"
            initial={{
              opacity: isReduced ? 1 : 0,
              scale: isReduced ? 1 : 0.85,
            }}
            animate={layerAnimate('roof')}
            transition={{ delay: 0.24 }}
            x1="100"
            y1="120"
            x2="580"
            y2="440"
          />
        </g>

        {/* Layer 1: Plinth and Foundation */}
        <motion.g
          key="layer-plinth"
          initial={layerInitial('plinth')}
          animate={layerAnimate('plinth')}
          className="axon-layer axon-layer-plinth"
          role="group"
          aria-label="Plinth and foundation layer"
        >
          <g className="particles" style={{ pointerEvents: 'none' }}>
            <circle
              className="particle"
              cx="240"
              cy="360"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="340"
              cy="380"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="440"
              cy="360"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
          </g>

          <polygon
            points="340,470 540,365 340,260 140,365"
            fill="#0A0A0A"
            stroke="#858585"
            strokeWidth={1.2}
          />
          <polygon
            points="140,365 340,470 340,492 140,387"
            fill="#000000"
            stroke="#858585"
            strokeWidth={1}
          />
          <polygon
            points="340,470 540,365 540,387 340,492"
            fill="#303030"
            stroke="#858585"
            strokeWidth={1}
          />

          <line
            x1="125"
            y1="375"
            x2="325"
            y2="480"
            stroke="#C0C0C0"
            strokeWidth={0.75}
          />

          <text
            x="195"
            y="455"
            fill="#858585"
            fontFamily="Red Hat Mono, monospace"
            fontSize={10}
          >
            24,000 MM
          </text>
        </motion.g>

        {/* Layer 2: Central Void and Structural Planes */}
        <motion.g
          key="layer-core"
          initial={layerInitial('core')}
          animate={layerAnimate('core')}
          className="axon-layer axon-layer-core"
          role="group"
          aria-label="Central void and structural planes layer"
        >
          <g className="particles" style={{ pointerEvents: 'none' }}>
            <circle
              className="particle"
              cx="290"
              cy="280"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="390"
              cy="280"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="340"
              cy="320"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
          </g>

          <polygon
            points="240,310 340,258 340,148 240,200"
            fill="#303030"
            stroke="#C0C0C0"
            strokeWidth={1.2}
          />
          <polygon
            points="270,280 315,256 315,190 270,214"
            fill="#000000"
            stroke="#FFFFFF"
            strokeWidth={1}
          />
          <polygon
            points="390,340 465,300 465,190 390,230"
            fill="#0A0A0A"
            stroke="#FFFFFF"
            strokeWidth={1.2}
          />
          <polygon
            points="465,300 500,318 500,208 465,190"
            fill="#303030"
            stroke="#C0C0C0"
            strokeWidth={1}
          />

          <line
            x1="200"
            y1="260"
            x2="490"
            y2="260"
            stroke="#C0C0C0"
            strokeWidth={0.8}
            strokeDasharray="6 3"
          />
        </motion.g>

        {/* Layer 3: Structural Beams */}
        <motion.g
          key="layer-beams"
          initial={layerInitial('beams')}
          animate={layerAnimate('beams')}
          className="axon-layer axon-layer-beams"
          role="group"
          aria-label="Structural beams layer"
        >
          <g className="particles" style={{ pointerEvents: 'none' }}>
            <circle
              className="particle"
              cx="230"
              cy="220"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="340"
              cy="200"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="440"
              cy="220"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
          </g>

          <polygon
            points="180,235 380,130 490,188 290,293"
            fill="none"
            stroke="#C0C0C0"
            strokeWidth={1.5}
          />

          <line
            x1="230"
            y1="209"
            x2="340"
            y2="267"
            stroke="#858585"
            strokeWidth={1}
          />
          <line
            x1="280"
            y1="183"
            x2="390"
            y2="241"
            stroke="#858585"
            strokeWidth={1}
          />
          <line
            x1="330"
            y1="157"
            x2="440"
            y2="215"
            stroke="#858585"
            strokeWidth={1}
          />

          <polygon
            points="340,267 520,172 520,184 340,279"
            fill="#C0C0C0"
            stroke="#FFFFFF"
            strokeWidth={1}
          />
        </motion.g>

        {/* Layer 4: Cantilevered Roof Slab */}
        <motion.g
          key="layer-roof"
          initial={layerInitial('roof')}
          animate={layerAnimate('roof')}
          className="axon-layer axon-layer-roof"
          role="group"
          aria-label="Cantilevered roof slab layer"
        >
          <g className="particles" style={{ pointerEvents: 'none' }}>
            <circle
              className="particle"
              cx="265"
              cy="130"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="340"
              cy="110"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="415"
              cy="130"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
          </g>

          <polygon
            points="160,185 370,75 530,158 320,268"
            fill="#0A0A0A"
            stroke="#FFFFFF"
            strokeWidth={1.5}
          />
          <polygon
            points="160,185 320,268 320,282 160,199"
            fill="#303030"
            stroke="#FFFFFF"
            strokeWidth={1}
          />
          <polygon
            points="320,268 530,158 530,172 320,282"
            fill="#000000"
            stroke="#FFFFFF"
            strokeWidth={1}
          />
          <polygon
            points="295,170 365,133 415,159 345,196"
            fill="#000000"
            stroke="#C0C0C0"
            strokeWidth={1.2}
          />

          <line
            x1="345"
            y1="196"
            x2="345"
            y2="265"
            stroke="#FFFFFF"
            strokeWidth={0.75}
            strokeDasharray="2 3"
          />
        </motion.g>

        {/* Technical Callout Markers */}
        <motion.g
          key="callout-markers"
          initial={layerInitial('markers')}
          animate={layerAnimate('markers')}
          className="axon-layer axon-layer-markers"
          role="group"
          aria-label="Technical callout markers layer"
          fill="#C0C0C0"
          fontFamily="Red Hat Mono, monospace"
          fontSize={10}
        >
          <g className="particles" style={{ pointerEvents: 'none' }}>
            <circle
              className="particle"
              cx="370"
              cy="75"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="345"
              cy="196"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
            <circle
              className="particle"
              cx="500"
              cy="318"
              r="1"
              fill="#C0C0C0"
              opacity="0"
            />
          </g>

          <circle cx="370" cy="75" r="3" fill="#FFFFFF" />
          <line
            x1="370"
            y1="75"
            x2="420"
            y2="50"
            stroke="#858585"
            strokeWidth={1}
          />
          <text x="426" y="53">
            01 // CANTILEVERED ROOF
          </text>

          <circle cx="345" cy="196" r="3" fill="#C0C0C0" />
          <line
            x1="345"
            y1="196"
            x2="120"
            y2="120"
            stroke="#858585"
            strokeWidth={1}
          />
          <text x="36" y="114">
            02 // CENTRAL VOID
          </text>

          <circle cx="500" cy="318" r="3" fill="#FFFFFF" />
          <line
            x1="500"
            y1="318"
            x2="555"
            y2="340"
            stroke="#858585"
            strokeWidth={1}
          />
          <text x="530" y="356">
            03 // STRUCTURAL PLANE
          </text>
        </motion.g>
      </svg>
    </>
  );
}
