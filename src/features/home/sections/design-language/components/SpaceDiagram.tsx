'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { spaceVariants } from '../animations/diagramVariants';

export function SpaceDiagram({ reducedMotion }: { reducedMotion: boolean }) {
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
      variants={spaceVariants}
      onAnimationComplete={handleIntroComplete}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label="Space diagram — void, enclosure and movement"
      onClick={toggleHighlight}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleHighlight();
        }
      }}
      onMouseEnter={() => setIsHighlighted(true)}
      onMouseLeave={() => setIsHighlighted(false)}
      className="group cursor-pointer p-8 flex flex-col justify-between gap-6 outline-none focus-visible:ring-1 focus-visible:ring-[#F59E0B]"
    >
      <svg
        viewBox="0 0 180 100"
        className="w-full h-auto border border-[#303030] bg-[#0A0A0A] p-1"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="15"
          width="140"
          height="70"
          fill={active ? '#F59E0B' : '#FFFFFF'}
          stroke={active ? '#FCD34D' : 'none'}
          strokeWidth={2}
          style={{ transition: 'all 0.3s ease' }}
        />

        <rect
          x="55"
          y="15"
          width="70"
          height="52"
          fill={active ? '#0A0A0A' : '#000000'}
          stroke={active ? '#F59E0B' : 'none'}
          strokeWidth={1.5}
          style={{ transition: 'all 0.3s ease' }}
        />

        <line
          x1="90"
          y1="15"
          x2="90"
          y2="67"
          stroke={active ? '#FCD34D' : '#858585'}
          strokeWidth={active ? 1.8 : 1}
          strokeDasharray="3 3"
          style={{ transition: 'all 0.3s ease' }}
        />
      </svg>

      <div className="flex flex-col gap-3">
        <h3
          className={`font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase transition-colors duration-300 ${
            active ? 'text-[#FBBF24]' : 'text-white'
          }`}
        >
          SPACE
        </h3>

        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] text-[#858585] text-balance">
          How people move through and experience architectural spaces.
        </p>
      </div>
    </motion.div>
  );
}
