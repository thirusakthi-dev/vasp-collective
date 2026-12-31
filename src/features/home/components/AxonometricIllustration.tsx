'use client';

import { motion, cubicBezier } from 'framer-motion';
import { useState } from 'react';

interface AxonometricIllustrationProps {
  exploded: boolean;
  reducedMotion: boolean;
}

const assemblyLayers = {
  plinth: {
    initial: { x: -35, y: 65, rotate: -8, scale: 0.94 },
    delay: 0,
    explode: { x: 0, y: 44 },
  },
  core: {
    initial: { x: -55, y: 15, rotate: -9, scale: 0.92 },
    delay: 0.16,
    explode: { x: 0, y: -30 },
  },
  beams: {
    initial: { x: 65, y: -35, rotate: 10, scale: 0.92 },
    delay: 0.32,
    explode: { x: 28, y: 0 },
  },
  roof: {
    initial: { x: -20, y: -95, rotate: 12, scale: 0.92 },
    delay: 0.48,
    explode: { x: 0, y: -44 },
  },
  markers: {
    initial: { x: 15, y: -25, rotate: -5, scale: 0.7 },
    delay: 0.65,
    explode: { x: 0, y: -10 },
  },
} as const;

type AssemblyLayer = keyof typeof assemblyLayers;

const assemblyEase = cubicBezier(0.22, 1, 0.36, 1);
const mechanicalEase = cubicBezier(0.65, 0, 0.35, 1);

export function AxonometricIllustration({
  exploded,
  reducedMotion,
}: AxonometricIllustrationProps) {
  const [assemblyComplete, setAssemblyComplete] = useState(reducedMotion);
  const [showCompletionGlow, setShowCompletionGlow] = useState(false);

  const getLayerInitial = (layer: AssemblyLayer) => {
    if (reducedMotion) return false;

    return {
      ...assemblyLayers[layer].initial,
      opacity: layer === 'markers' ? 0.35 : 0.55,
    };
  };

  const getLayerAnimate = (layer: AssemblyLayer) => ({
    x: exploded ? assemblyLayers[layer].explode.x : 0,
    y: exploded ? assemblyLayers[layer].explode.y : 0,
    rotate: 0,
    scale: 1,
    opacity: 1,
  });

  const getLayerTransition = (layer: AssemblyLayer) => {
    const delay =
      reducedMotion || exploded || assemblyComplete
        ? 0
        : assemblyLayers[layer].delay;

    return {
      x: {
        duration: reducedMotion ? 0 : exploded ? 0.65 : 1.15,
        delay,
        ease: mechanicalEase,
      },
      y: {
        duration: reducedMotion ? 0 : exploded ? 0.65 : 1.15,
        delay,
        ease: mechanicalEase,
      },
      rotate: {
        duration: reducedMotion ? 0 : exploded ? 0.65 : 1.15,
        delay,
        ease: mechanicalEase,
      },
      scale: {
        duration: reducedMotion ? 0 : 1,
        delay,
        ease: assemblyEase,
      },
      opacity: {
        duration: reducedMotion ? 0 : 0.5,
        delay,
      },
    };
  };

  const layerStyle = {
    transformBox: 'fill-box' as const,
    transformOrigin: 'center' as const,
  };

  const completeAssembly = () => {
    if (reducedMotion || exploded || assemblyComplete) return;

    setAssemblyComplete(true);
    setShowCompletionGlow(true);

    window.setTimeout(() => {
      setShowCompletionGlow(false);
    }, 1000);
  };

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

        #hero-axon-svg polygon,
        #hero-axon-svg line,
        #hero-axon-svg circle,
        #hero-axon-svg text {
          transition:
            fill 0.4s ease,
            stroke 0.4s ease,
            opacity 0.4s ease,
            filter 0.7s ease;
        }

        /* PLINTH — VIOLET */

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

        /* CORE — TEAL */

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

        /* BEAMS — BLUE */

        .axon-layer-beams:hover polygon {
          stroke: #60A5FA;
        }

        .axon-layer-beams:hover line {
          stroke: #93C5FD;
        }

        .axon-layer-beams:hover polygon {
          filter: drop-shadow(0 0 3px rgba(96, 165, 250, 0.55));
        }

        /* ROOF — AMBER */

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

        /* TECHNICAL MARKERS — CYAN */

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

        /* EXPLODED STATE */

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

        #hero-axon-svg.is-exploded .axon-layer-core polygon {
          fill: #083B37;
          stroke: #14B8A6;
        }

        #hero-axon-svg.is-exploded .axon-layer-core line {
          stroke: #2DD4BF;
        }

        #hero-axon-svg.is-exploded .axon-layer-beams polygon {
          stroke: #60A5FA;
        }

        #hero-axon-svg.is-exploded .axon-layer-beams polygon:last-of-type {
          fill: #1D4ED8;
        }

        #hero-axon-svg.is-exploded .axon-layer-beams line {
          stroke: #93C5FD;
        }

        #hero-axon-svg.is-exploded .axon-layer-roof polygon {
          fill: #35250D;
          stroke: #F59E0B;
        }

        #hero-axon-svg.is-exploded .axon-layer-roof line {
          stroke: #FBBF24;
        }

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

        /* EXPLODED + HOVER */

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

        /* ASSEMBLY COMPLETION — QUEST GLOW */

        #hero-axon-svg.assembly-complete .axon-layer-plinth polygon {
          filter: drop-shadow(0 0 6px rgba(167, 139, 250, 0.85));
        }

        #hero-axon-svg.assembly-complete .axon-layer-plinth line {
          filter: drop-shadow(0 0 5px rgba(167, 139, 250, 0.75));
        }

        #hero-axon-svg.assembly-complete .axon-layer-core polygon {
          filter: drop-shadow(0 0 6px rgba(20, 184, 166, 0.85));
        }

        #hero-axon-svg.assembly-complete .axon-layer-core line {
          filter: drop-shadow(0 0 5px rgba(20, 184, 166, 0.75));
        }

        #hero-axon-svg.assembly-complete .axon-layer-beams polygon,
        #hero-axon-svg.assembly-complete .axon-layer-beams line {
          filter: drop-shadow(0 0 6px rgba(96, 165, 250, 0.85));
        }

        #hero-axon-svg.assembly-complete .axon-layer-roof polygon,
        #hero-axon-svg.assembly-complete .axon-layer-roof line {
          filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.85));
        }

        #hero-axon-svg.assembly-complete .axon-layer-markers circle,
        #hero-axon-svg.assembly-complete .axon-layer-markers line {
          filter: drop-shadow(0 0 7px rgba(34, 211, 238, 0.9));
        }

        /* PARTICLES */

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
        className={`h-auto w-full max-h-[400px] md:max-h-[480px] lg:max-h-[520px] ${
          exploded ? 'is-exploded' : ''
        } ${showCompletionGlow ? 'assembly-complete' : ''}`}
        role="img"
        aria-label="Axonometric architectural structure with layered volumes, central void, structural planes, and cantilevered roof"
        focusable="false"
      >
        {/* BASE DRAFTING AXES */}

        <g stroke="#303030" strokeWidth={1}>
          {[
            ['40', '280', '640', '280'],
            ['340', '30', '340', '530'],
            ['100', '440', '580', '120'],
            ['100', '120', '580', '440'],
          ].map((points, index) => (
            <motion.line
              key={`grid-${index}`}
              initial={reducedMotion ? false : { opacity: 0, pathLength: 0 }}
              animate={{ opacity: 1, pathLength: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.05 + index * 0.04,
                ease: assemblyEase,
              }}
              x1={points[0]}
              y1={points[1]}
              x2={points[2]}
              y2={points[3]}
              strokeDasharray={index < 2 ? '4 4' : undefined}
            />
          ))}
        </g>

        {/* LAYER 1 — FOUNDATION / PLINTH */}

        <motion.g
          initial={getLayerInitial('plinth')}
          animate={getLayerAnimate('plinth')}
          transition={getLayerTransition('plinth')}
          style={layerStyle}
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

        {/* LAYER 2 — CENTRAL CORE */}

        <motion.g
          initial={getLayerInitial('core')}
          animate={getLayerAnimate('core')}
          transition={getLayerTransition('core')}
          style={layerStyle}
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

        {/* LAYER 3 — STRUCTURAL BEAMS */}

        <motion.g
          initial={getLayerInitial('beams')}
          animate={getLayerAnimate('beams')}
          transition={getLayerTransition('beams')}
          style={layerStyle}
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

        {/* LAYER 4 — CANTILEVERED ROOF */}

        <motion.g
          initial={getLayerInitial('roof')}
          animate={getLayerAnimate('roof')}
          transition={getLayerTransition('roof')}
          style={layerStyle}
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

        {/* LAYER 5 — TECHNICAL MARKERS */}

        <motion.g
          initial={getLayerInitial('markers')}
          animate={getLayerAnimate('markers')}
          transition={getLayerTransition('markers')}
          onAnimationComplete={completeAssembly}
          style={layerStyle}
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
