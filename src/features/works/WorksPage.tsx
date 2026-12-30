"use client";

import { PageContainer } from "@/shared/components/layout/PageContainer";
import { WorksIntroduction } from "./sections/WorksIntroduction";
import { WorksArchive } from "./sections/WorksArchive";
import { WorksClosing } from "./sections/WorksClosing";

/**
 * WorksPage — VASP Collective Works / Architectural Archive page.
 *
 * Composes all Works sections in page order:
 *   1. WorksIntroduction  — identification strip + editorial heading
 *   2. WorksArchive       — filter navigation + project entries + empty state
 *   3. WorksClosing       — archive progress note + link to Studio
 *
 * The global header, navigation and footer are owned by the root layout
 * and are not duplicated here. Content is sourced from src/works/data/works.ts.
 */
export function WorksPage() {
  return (
    <PageContainer
      className="min-h-[1024px] bg-[var(--vasp-black)] text-[var(--vasp-white)]"
    >
      <WorksIntroduction />
      <WorksArchive />
      <WorksClosing />
    </PageContainer>
  );
}
