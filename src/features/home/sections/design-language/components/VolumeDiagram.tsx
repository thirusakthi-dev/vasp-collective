'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { volumeVariants } from '../animations/diagramVariants';

export function VolumeDiagram({ reducedMotion }: { reducedMotion: boolean }) {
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
      variants={volumeVariants}
      onAnimationComplete={handleIntroComplete}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label="Volume diagram — mass, depth and the expression of form"
      onClick={toggleHighlight}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleHighlight();
        }
      }}
      onMouseEnter={() => setIsHighlighted(true)}
      onMouseLeave={() => setIsHighlighted(false)}
      className="group cursor-pointer p-8 flex flex-col justify-between gap-6 outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
    >
      <svg
        viewBox="0 0 180 100"
        className="w-full h-auto border border-[#303030] bg-[#0A0A0A] p-1"
        aria-hidden="true"
      >
        <polygon
          points="90,15 150,45 90,75 30,45"
          fill={active ? '#8B5CF6' : '#000000'}
          fillOpacity={active ? 0.9 : 1}
          stroke={active ? '#C4B5FD' : '#FFFFFF'}
          strokeWidth={active ? 2 : 1.2}
          style={{ transition: 'all 0.3s ease' }}
        />

        <polygon
          points="30,45 90,75 90,92 30,62"
          fill={active ? '#6D28D9' : '#303030'}
          stroke={active ? '#A78BFA' : '#FFFFFF'}
          strokeWidth={active ? 2 : 1}
          style={{ transition: 'all 0.3s ease' }}
        />

        <polygon
          points="90,75 150,45 150,62 90,92"
          fill={active ? '#A78BFA' : '#C0C0C0'}
          stroke={active ? '#DDD6FE' : '#FFFFFF'}
          strokeWidth={active ? 2 : 1}
          style={{ transition: 'all 0.3s ease' }}
        />
      </svg>

      <div className="flex flex-col gap-3">
        <h3
          className={`font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase transition-colors duration-300 ${
            active ? 'text-[#A78BFA]' : 'text-white'
          }`}
        >
          VOLUME
        </h3>

        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] text-[#858585] text-balance">
          How building forms occupy and define space.
        </p>
      </div>
    </motion.div>
  );
}
