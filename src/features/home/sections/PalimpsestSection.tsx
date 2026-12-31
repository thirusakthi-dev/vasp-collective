'use client';

import { useState } from 'react';
import { motion, cubicBezier, useReducedMotion } from 'framer-motion';
import { ImageFallback } from '@/features/home/components/ImageFallback';
import { Sun } from 'lucide-react';

export function PalimpsestSection() {
  const [value, setValue] = useState(42);

  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const now = new Date();
  const hour = now.getHours();
  const min = now.getMinutes();

  const angle = value;
  const progress = `${value}%`;

  const topX = 50 + (angle / 100) * 40;
  const botX = 50 - (angle / 100) * 40;

  const ease = cubicBezier(0.25, 0.1, 0.25, 1);

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        ease,
        staggerChildren: 0.15,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease,
      },
    },
  };

  const leftContentVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease,
        delay: 0.05,
      },
    },
  };

  const rightContentVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease,
        delay: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease,
        delay: 0.1,
      },
    },
  };

  const shadowPlaneVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 0.4,
      transition: {
        duration: 0.8,
        ease,
        delay: 0.3,
      },
    },
  };

  return (
    <motion.section
      id="palimpsest"
      className="bg-[#0A0A0A] border-b border-[#303030]"
      initial={reducedMotion ? false : 'hidden'}
      whileInView={reducedMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionVariants}
    >
      {/* Section Header */}
      <motion.div
        variants={headerVariants}
        className="grid grid-cols-1 md:grid-cols-12 border-b border-[#303030]"
      >
        <div className="col-span-1 md:col-span-3 px-12 py-12 border-r border-[#303030] md:border-r-0 border-b border-[#303030] md:border-b-0">
          <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1.2px] text-[#C0C0C0] tabular-nums">
            03 / TIME & PERCEPTION
          </span>
        </div>

        <div className="col-span-1 md:col-span-9 px-12 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-0">
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.2px] text-[#858585]">
            PALIMPSEST / TIME — MATERIAL & SHADOW
          </span>

          <span
            id="solar-time-readout"
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.2px] text-[#C0C0C0] tabular-nums"
          >
            SOLAR AZIMUTH // {String(hour).padStart(2, '0')}:
            {String(min).padStart(2, '0')} IST
          </span>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 overflow-x-clip">
        {/* Left Content */}
        <motion.div
          className="col-span-1 md:col-span-5 border-r border-[#303030] md:border-r-0 border-b border-[#303030] md:border-b-0 p-12 flex flex-col gap-8 min-w-0"
          variants={leftContentVariants}
        >
          <div className="flex flex-col gap-6">
            <h2 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase text-[#FFFFFF] text-balance">
              ARCHITECTURE ISN&rsquo;T ONLY WHAT WE BUILD. IT IS WHAT TIME
              LEAVES BEHIND.
            </h2>

            <p className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] font-normal text-[#858585] text-pretty">
              Light, materials, people and memory continuously transform the
              experience of a space.
            </p>
          </div>

          {/* Solar Simulation Card */}
          <motion.div
            variants={cardVariants}
            className="border border-[var(--vasp-outline)] bg-[var(--vasp-black)] p-6 flex flex-col gap-7 min-h-[140px]"
          >
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="solar-slider"
                className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1px] text-[#C0C0C0]"
              >
                Solar Angle Simulation
              </label>

              <span
                id="solar-angle-label"
                className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1px] text-[#D97706] tabular-nums min-w-0 break-words"
              >
                {angle}° RAKING
              </span>
            </div>

            {/* Colored Progress Slider */}
            <input
              id="solar-slider"
              type="range"
              min="0"
              max="100"
              value={value}
              onChange={(event) => setValue(Number(event.target.value))}
              aria-label="Adjust solar angle"
              aria-valuetext={`${angle} degrees raking`}
              style={{
                background: `linear-gradient(to right, #D97706 0%, #D97706 ${progress}, #303030 ${progress}, #303030 100%)`,
              }}
              className="solar-slider w-full h-[2px] appearance-none cursor-pointer"
            />

            <div className="flex items-center justify-between">
              <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#858585] tabular-nums">
                06:00
              </span>

              <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#858585] tabular-nums">
                12:00
              </span>

              <span className="font-[Red_Hat_Mono,monospace] text-[10px] uppercase tracking-[1px] text-[#858585] tabular-nums">
                18:00
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image and Shadow Simulation */}
        <motion.div
          className="col-span-1 md:col-span-7 p-12 relative overflow-hidden min-w-0"
          variants={rightContentVariants}
        >
          <div className="relative border border-[var(--vasp-outline)] overflow-hidden h-[460px]">
            <ImageFallback
              src="/images/weathered-concrete-patina.png"
              alt="Weathered board-formed concrete wall with raking shadow and brushed steel expansion joint"
              height="560px"
              fallback={
                <Sun
                  className="text-[36px] text-[#D97706]"
                  aria-hidden="true"
                />
              }
              label="MATERIAL STUDY"
              subLabel="Surface reference pending"
              accentColor="#D97706"
              loading="lazy"
            />

            <motion.div
              id="solar-shadow-plane"
              variants={shadowPlaneVariants}
              className="absolute inset-0 pointer-events-none bg-[var(--vasp-black)]"
              style={{
                opacity: 0.4,
                clipPath: `polygon(0 0, ${topX}% 0, ${botX}% 100%, 0 100%)`,
                transition: 'clip-path 180ms cubic-bezier(0.2, 0, 0, 1)',
              }}
            />

            <div className="absolute top-12 right-12 bg-[var(--vasp-black)] border border-[var(--vasp-outline)] px-8 py-2">
              <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.2px] text-[#C0C0C0]">
                CONCRETE PATINA // CHENNAI COASTAL AIR
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Slider Styling */}
      <style jsx>{`
        .solar-slider {
          appearance: none;
          -webkit-appearance: none;
          border-radius: 0;
          outline: none;
        }

        .solar-slider::-webkit-slider-thumb {
          appearance: none;
          -webkit-appearance: none;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #d97706;
          border: 1px solid #fbbf24;
          cursor: grab;
          transition:
            transform 200ms ease,
            box-shadow 200ms ease;
        }

        .solar-slider::-webkit-slider-thumb:hover {
          transform: scale(1.3);
          box-shadow: 0 0 12px rgba(217, 119, 6, 0.4);
        }

        .solar-slider::-webkit-slider-thumb:active {
          cursor: grabbing;
          transform: scale(1.15);
        }

        .solar-slider::-moz-range-thumb {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #d97706;
          border: 1px solid #fbbf24;
          cursor: grab;
        }

        .solar-slider:focus-visible {
          outline: 1px solid #d97706;
          outline-offset: 5px;
        }

        @media (prefers-reduced-motion: reduce) {
          .solar-slider::-webkit-slider-thumb {
            transition: none;
          }
        }
      `}</style>
    </motion.section>
  );
}
