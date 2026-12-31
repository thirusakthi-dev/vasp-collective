import type { Metadata } from 'next';
import { StudioPage } from '@/features/studio/StudioPage';

const title = 'Our Studio | VASP Collective';
const description =
  'Discover VASP Collective’s studio philosophy and approach to architecture, spatial design and the relationship between people and the built environment.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/studio',
  },
  openGraph: {
    title,
    description,
    url: '/studio',
    siteName: 'VASP Collective',
    type: 'website',
    images: ['/images/weathered-concrete-patina.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/weathered-concrete-patina.png'],
  },
};

/**
 * Studio route — renders the VASP Collective studio / company profile page.
 */
export default function StudioRoute() {
  return <StudioPage />;
}
