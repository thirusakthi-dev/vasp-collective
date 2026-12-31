import type { Metadata } from 'next';
import { WorksPage } from '@/features/works/WorksPage';

const title = 'Architectural Works | VASP Collective';
const description =
  'Browse VASP Collective’s archive of conceptual architectural studies, spatial explorations and material experiments.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/works',
  },
  openGraph: {
    title,
    description,
    url: '/works',
    siteName: 'VASP Collective',
    type: 'website',
    images: ['/images/vertical-void-atrium.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/vertical-void-atrium.png'],
  },
};

/**
 * Works route — architectural archive page.
 */
export default function WorksPageRoute() {
  return <WorksPage />;
}
