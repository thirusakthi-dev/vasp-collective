'use client';

import { useState } from 'react';
import { motion, cubicBezier } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { ImageFallback } from '@/features/home/components/ImageFallback';
import { Sun } from 'lucide-react';

export function PalimpsestSection() {
  const [value, setValue] = useState(42);
  const reducedMotion = useReducedMotion();
  const now = new Date();
  const hour = now.getHours();
  const min = now.getMinutes();
  const angle = value;
  const topX = 50 + (angle / 100) * 40;
  const botX = 50 - (angle / 100) * 40;

  const contentVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.05,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  };

  const leftContentVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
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
        duration: 0.5,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.15,
      },
    },
  };

  const shadowPlaneVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 0.4,
      transition: {
        duration: 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
        delay: 0.3,
      },
    },
  };

  return (
    <motion.section
      id="palimpsest"
      className="bg-[#0A0A0A] border-b border-[#303030]"
      initial="hidden"
      whileInView={reducedMotion ? {} : 'visible'}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#303030]">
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 overflow-x-clip">
        <motion.div
          key="palimpsest-content"
          className="col-span-1 md:col-span-5 border-r border-[#303030] md:border-r-0 border-b border-[#303030] md:border-b-0 p-12 flex flex-col gap-8 min-w-0"
          variants={leftContentVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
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

          <motion.div
            key="solar-card"
            variants={contentVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : 'visible'}
            viewport={{ once: true }}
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
                className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[1px] text-[#858585] tabular-nums min-w-0 break-words"
              >
                {angle}° RAKING
              </span>
            </div>

            <input
              id="solar-slider"
              type="range"
              min="0"
              max="100"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="w-full accent-[#FFFFFF] bg-[#303030] h-[1px] cursor-pointer"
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

        <motion.div
          key="palimpsest-image"
          variants={rightContentVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : 'visible'}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-7 p-12 relative overflow-hidden min-w-0"
        >
          <div className="relative border border-[var(--vasp-outline)] overflow-hidden h-[460px]">
            <ImageFallback
              src="/images/weathered-concrete-patina.png"
              alt="Weathered board-formed concrete wall with raking shadow and brushed steel expansion joint"
              height="560px"
              fallback={
                <Sun
                  className="text-[36px] text-[#858585]"
                  aria-hidden="true"
                />
              }
              loading="lazy"
            />
            <motion.div
              id="solar-shadow-plane"
              variants={shadowPlaneVariants}
              initial="hidden"
              whileInView={reducedMotion ? {} : 'visible'}
              viewport={{ once: true }}
              className="absolute inset-0 pointer-events-none bg-[var(--vasp-black)] opacity-40 transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
              style={{
                clipPath: `polygon(0 0, ${topX}% 0, ${botX}% 100%, 0 100%)`,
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
    </motion.section>
  );
}
