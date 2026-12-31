'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { axisVariants } from '../animations/diagramVariants';

export function AxisDiagram({ reducedMotion }: { reducedMotion: boolean }) {
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [showIntroHighlight, setShowIntroHighlight] = useState(false);

  const introPlayed = useRef(false);
  const introTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = isHighlighted || showIntroHighlight;

  const toggleHighlight = () => {
    setIsHighlighted((prev) => !prev);
  };

  const handleIntroComplete = () => {
    if (reducedMotion || introPlayed.current) return;

    introPlayed.current = true;
    setShowIntroHighlight(true);

    introTimer.current = setTimeout(() => {
      setShowIntroHighlight(false);
    }, 850);
  };

  useEffect(() => {
    return () => {
      if (introTimer.current) {
        clearTimeout(introTimer.current);
      }
    };
  }, []);

  return (
    <motion.div
      variants={axisVariants}
      onAnimationComplete={handleIntroComplete}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label="Axis diagram — alignment, direction and spatial relationships"
      onClick={toggleHighlight}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleHighlight();
        }
      }}
      onMouseEnter={() => setIsHighlighted(true)}
      onMouseLeave={() => setIsHighlighted(false)}
      className="group cursor-pointer p-8 flex flex-col justify-between gap-6 outline-none focus-visible:ring-1 focus-visible:ring-[#3B82F6]"
    >
      <svg
        viewBox="0 0 180 100"
        className="w-full h-auto border border-[#303030] bg-[#0A0A0A] p-1"
        aria-hidden="true"
      >
        <line
          x1="15"
          y1="50"
          x2="165"
          y2="50"
          stroke={active ? '#3B82F6' : '#FFFFFF'}
          strokeWidth={active ? 3 : 1.5}
          style={{ transition: 'all 0.3s ease' }}
        />

        <line
          x1="90"
          y1="12"
          x2="90"
          y2="88"
          stroke={active ? '#93C5FD' : '#858585'}
          strokeWidth={active ? 1.8 : 1}
          strokeDasharray="3 3"
          style={{ transition: 'all 0.3s ease' }}
        />

        <rect
          x="42"
          y="34"
          width="28"
          height="32"
          fill={active ? '#3B82F6' : 'none'}
          fillOpacity={active ? 0.18 : 0}
          stroke={active ? '#60A5FA' : '#C0C0C0'}
          strokeWidth={active ? 2 : 1.2}
          style={{ transition: 'all 0.3s ease' }}
        />

        <rect
          x="110"
          y="28"
          width="32"
          height="44"
          fill={active ? '#3B82F6' : '#FFFFFF'}
          fillOpacity={active ? 0.85 : 1}
          stroke={active ? '#93C5FD' : 'none'}
          strokeWidth={1}
          style={{ transition: 'all 0.3s ease' }}
        />
      </svg>

      <div className="flex flex-col gap-3">
        <h3
          className={`font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase transition-colors duration-300 ${
            active ? 'text-[#60A5FA]' : 'text-white'
          }`}
        >
          AXIS
        </h3>

        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] text-[#858585] text-balance">
          Alignment, direction and spatial relationships in architectural form.
        </p>
      </div>
    </motion.div>
  );
}
