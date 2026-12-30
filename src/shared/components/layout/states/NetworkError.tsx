"use client";

import { motion, cubicBezier } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { SystemHeading } from "@/shared/components/layout/SystemHeading";
import { SystemActions } from "@/shared/components/layout/SystemActions";
import { InterruptedAxis } from "./InterruptedAxis";

export function NetworkErrorPage() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="network-error"
      className="flex min-h-[calc(100svh-140px)] flex-col justify-center border-b border-[var(--vasp-outline)] bg-[var(--vasp-black)] text-[var(--vasp-white)]"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        ease: cubicBezier(0.25, 0.1, 0.25, 1),
      }}
    >
      <PageContainer>
        <motion.div
          key="network-error-content"
          className="mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center gap-6 px-unit-lg pt-8 pb-module-md sm:gap-7 sm:pt-10 sm:pb-module-lg lg:px-unit-xl lg:pt-12 lg:pb-module-lg"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            ease: cubicBezier(0.25, 0.1, 0.25, 1),
          }}
        >
          <SystemHeading
            sectionLabel="SYSTEM / CONNECTION"
            heading="CONNECTION INTERRUPTED"
            description="We couldn't connect. Check your connection and try again."
          />

          <div className="mt-1 w-full max-w-[320px] border border-[var(--vasp-outline)] bg-[var(--vasp-surface-container)] p-unit-md">
            <InterruptedAxis reducedMotion={Boolean(reducedMotion)} />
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