"use client";

import { motion, cubicBezier } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { ActionButton } from "@/shared/components/ui/ActionButton";
import { CaptionChip } from "@/shared/components/ui/CaptionChip";
import { ArrowRight } from "lucide-react";
import { homeProjects } from "@/features/home/data/home";

export function ContactInvitationSection() {
  const reducedMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  };

  const headingVariants = {
    hidden: { opacity: 0, letterSpacing: "-0.5px" },
    visible: {
      opacity: 1,
      letterSpacing: "-0.2px",
      transition: { duration: 0.6, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1), delay: 0.15 },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0, x: 12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1), delay: 0.25 },
    },
  };

  return (
    <motion.section
      id="contact"
      className="bg-[#000000] text-[#FFFFFF]"
      initial="hidden"
      whileInView={reducedMotion ? {} : "visible"}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-center overflow-x-clip">
        <motion.div
          key="correspondence-content"
          className="col-span-1 md:col-span-8 px-12 py-16 border-r border-[#303030] md:border-r-0 border-b border-[#303030] md:border-b-0 flex flex-col gap-10 min-w-0"
          variants={textVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : "visible"}
          viewport={{ once: true }}
        >
          <CaptionChip variant="muted" className="tabular-nums">
            05 / CORRESPONDENCE
          </CaptionChip>
          <motion.h2
            variants={headingVariants}
            initial="hidden"
            whileInView={reducedMotion ? {} : "visible"}
            viewport={{ once: true }}
            className="font-[Red_Hat_Display,sans-serif] text-[32px] leading-[36px] tracking-tight font-semibold uppercase text-[#FFFFFF]"
            style={{ letterSpacing: "-0.5px" }}
          >
            HAVE AN IDEA? LET&#39;S EXPLORE IT.
          </motion.h2>
          <motion.p
            initial={reducedMotion ? {} : { opacity: 0 }}
            animate={reducedMotion ? {} : { opacity: 1 }}
            transition={reducedMotion ? {} : { duration: 0.5, delay: 0.25 }}
            className="font-[Commissioner,sans-serif] text-[14px] leading-[20px] tracking-[0px] font-normal text-[#858585] max-w-[2xl] text-pretty"
          >
            For architectural enquiries, collaborations and conversations about space, connect with VASP Collective.
          </motion.p>
        </motion.div>

        <motion.div
          key="correspondence-cta"
          variants={ctaVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : "visible"}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-4 px-12 py-16 flex items-center justify-end min-w-0"
        >
          <ActionButton
            href="/contact"
            variant="primary"
            className="w-full md:w-auto"
          >
            <span className="font-[Red_Hat_Mono,monospace] text-[11px] uppercase tracking-[0.8px]">
              START A CONVERSATION
            </span>
            <ArrowRight className="text-[11px]" aria-hidden="true" />
          </ActionButton>
        </motion.div>
      </div>
    </motion.section>
  );
}