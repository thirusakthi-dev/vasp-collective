'use client';

import { PageContainer } from '@/shared/components/layout/PageContainer';
import { StudioIntroduction } from './sections/StudioIntroduction';
import { StudioOverview } from './sections/StudioOverview';
import { PracticeStructure } from './sections/PracticeStructure';
import { OurDistinction } from './sections/OurDistinction';
import { Methodology } from './sections/Methodology';
import { Founder } from './sections/Founder';
import { StudioLocation } from './sections/StudioLocation';

/**
 * StudioPage — VASP Collective Studio / Company Profile page.
 *
 * Composes all Studio sections in page order. Each section owns its own
 * markup, layout, and animation. The global header, navigation and footer
 * are owned by the root layout and are not duplicated here.
 *
 * Section order:
 *   1. StudioIntroduction   (section 03 — identification & editorial intro)
 *   2. StudioOverview       (section 04 — studio overview)
 *   3. PracticeStructure    (section 05 — practice areas / capabilities)
 *   4. OurDistinction       (section 06 — philosophy / distinction)
 *   5. Methodology          (section 07 — methodology / approach)
 *   6. Founder              (section 08 — founder profile)
 *   7. StudioLocation       (section 10 — studio location)
 */
export function StudioPage() {
  return (
    <PageContainer className="min-h-[1024px] bg-[var(--vasp-black)] text-[var(--vasp-white)]">
      <StudioIntroduction />
      {/* <StudioOverview /> */}
      <PracticeStructure />
      <OurDistinction />
      <Methodology />
      <Founder />
      {/* <StudioLocation /> */}
    </PageContainer>
  );
}
