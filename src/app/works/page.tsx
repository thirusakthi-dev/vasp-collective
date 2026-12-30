import { WorksPage } from '@/features/works/WorksPage';
import { buildMetadata } from '@/shared/lib/seo';

export const metadata = buildMetadata({
  title: 'Works',
  description:
    'Explore the VASP Collective architectural archive. Spatial studies, conceptual pavilions and material experiments exploring volume, axis, space and proportion.',
  canonical: 'https://vaspcollective.com/works',
});

/**
 * Works route — architectural archive page.
 */
export default function WorksPageRoute() {
  return <WorksPage />;
}
