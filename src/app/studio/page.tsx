import { StudioPage } from '@/features/studio/StudioPage';
import { buildMetadata } from '@/shared/lib/seo';

export const metadata = buildMetadata({
  title: 'Studio',
  description:
    'Discover VASP Collective, an architecture and spatial design practice exploring volume, axis, space, proportion, and the relationship between people and the built environment.',
  canonical: 'https://vaspcollective.com/studio',
});

/**
 * Studio route — renders the VASP Collective studio / company profile page.
 */
export default function StudioRoute() {
  return <StudioPage />;
}
