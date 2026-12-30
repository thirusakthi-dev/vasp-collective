"use client";

import { motion, cubicBezier } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { SystemHeading } from "@/shared/components/layout/SystemHeading";
import { SystemActions } from "@/shared/components/layout/SystemActions";
import { StructuralAdjustment } from "./StructuralAdjustment";

export function ServiceUnavailablePage() {
  const reducedMotion = useReducedMotion();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1) },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: cubicBezier(0.25, 0.1, 0.25, 1), delay: 0.1 },
    },
  };

  return (
    <motion.section
      id="service-unavailable"
      className="flex min-h-[calc(100svh-140px)] flex-col justify-center border-b border-[var(--vasp-outline)] bg-[var(--vasp-black)] text-[var(--vasp-white)]"
      initial="hidden"
      whileInView={reducedMotion ? {} : "visible"}
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      <PageContainer>
        <motion.div
          key="service-unavailable-content"
          className="mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center gap-6 px-unit-lg pt-8 pb-module-md sm:gap-7 sm:pt-10 sm:pb-module-lg lg:px-unit-xl lg:pt-12 lg:pb-module-lg"
          variants={contentVariants}
          initial="hidden"
          whileInView={reducedMotion ? {} : "visible"}
          viewport={{ once: true }}
        >
          <SystemHeading
            sectionLabel="SYSTEM / 503"
            number="503"
            heading="TEMPORARILY UNAVAILABLE"
            description="The service is temporarily unavailable. Please try again shortly."
          />

          <div className="mt-1 w-full max-w-[320px] border border-[var(--vasp-outline)] bg-[var(--vasp-surface-container)] p-unit-md">
            <StructuralAdjustment reducedMotion={Boolean(reducedMotion)} />
          </div>

          <div className="mt-0 mb-5 gap-3 flex w-full justify-center">
            <SystemActions
              primary={{
                label: "TRY AGAIN",
                href: "/",
              }}
              secondary={{
                label: "RETURN HOME",
                href: "/",
              }}
            />
          </div>
        </motion.div>
      </PageContainer>
    </motion.section>
  );
}