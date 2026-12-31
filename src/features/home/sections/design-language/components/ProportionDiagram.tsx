'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { proportionVariants } from '../animations/diagramVariants';

export function ProportionDiagram({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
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
      variants={proportionVariants}
      onAnimationComplete={handleIntroComplete}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label="Proportion diagram — scale, rhythm and balance"
      onClick={toggleHighlight}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleHighlight();
        }
      }}
      onMouseEnter={() => setIsHighlighted(true)}
      onMouseLeave={() => setIsHighlighted(false)}
      className="group cursor-pointer p-8 flex flex-col justify-between gap-6 outline-none focus-visible:ring-1 focus-visible:ring-[#EC4899]"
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
          fill={active ? '#EC4899' : 'none'}
          fillOpacity={active ? 0.08 : 0}
          stroke={active ? '#F472B6' : '#FFFFFF'}
          strokeWidth={active ? 2 : 1.2}
          style={{ transition: 'all 0.3s ease' }}
        />

        <line
          x1="106"
          y1="15"
          x2="106"
          y2="85"
          stroke={active ? '#EC4899' : '#FFFFFF'}
          strokeWidth={active ? 2.5 : 1.2}
          style={{ transition: 'all 0.3s ease' }}
        />

        <line
          x1="106"
          y1="58"
          x2="160"
          y2="58"
          stroke={active ? '#F9A8D4' : '#C0C0C0'}
          strokeWidth={active ? 2 : 1}
          style={{ transition: 'all 0.3s ease' }}
        />

        <line
          x1="20"
          y1="85"
          x2="106"
          y2="15"
          stroke={active ? '#EC4899' : '#858585'}
          strokeWidth={active ? 2 : 1}
          strokeDasharray="3 3"
          style={{ transition: 'all 0.3s ease' }}
        />
      </svg>

      <div className="flex flex-col gap-3">
        <h3
          className={`font-[Red_Hat_Display,sans-serif] text-[20px] leading-[26px] tracking-tight font-semibold uppercase transition-colors duration-300 ${
            active ? 'text-[#F472B6]' : 'text-white'
          }`}
        >
          PROPORTION
        </h3>

        <p className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0.15px] text-[#858585] text-balance">
          How dimensions and relationships create architectural balance.
        </p>
      </div>
    </motion.div>
  );
}
