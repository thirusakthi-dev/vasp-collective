import { PageContainer } from '@/shared/components/layout/PageContainer';
import { HeroSection } from './sections/HeroSection';
import { WorksSection } from './sections/WorksSection';
import { DesignLanguageSection } from './sections/DesignLanguageSection';
import { PalimpsestSection } from './sections/PalimpsestSection';
import { StudioPreviewSection } from './sections/StudioPreviewSection';
import { ContactInvitationSection } from './sections/ContactInvitationSection';

/**
 * HomePage — Composes all home page sections in Stitch reference order.
 */
export function HomePage() {
  return (
    <PageContainer className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <HeroSection />
      <WorksSection />
      <DesignLanguageSection />
      <PalimpsestSection />
      <StudioPreviewSection />
      <ContactInvitationSection />
    </PageContainer>
  );
}
