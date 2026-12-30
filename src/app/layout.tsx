import type { Metadata } from 'next';
import { Red_Hat_Display, Commissioner, Red_Hat_Mono } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/shared/components/layout/SiteHeader';
import { SiteFooter } from '@/shared/components/layout/SiteFooter';
import { SITE_URL, BRAND, DEFAULT_TITLE, DEFAULT_DESCRIPTION, TITLE_TEMPLATE, OPEN_GRAPH, TWITTER } from '@/config/seo';
import { organizationJsonLd } from '@/shared/lib/seo';

const redHatDisplay = Red_Hat_Display({
  variable: '--font-red-hat-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const commissioner = Commissioner({
  variable: '--font-commissioner',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
});

const redHatMono = Red_Hat_Mono({
  variable: '--font-red-hat-mono',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: TITLE_TEMPLATE,
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: BRAND.founder, url: SITE_URL }],
  creator: BRAND.founder,
  publisher: BRAND.name,
  icons: {},
  openGraph: {
    ...OPEN_GRAPH,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: TWITTER.card,
    creator: TWITTER.creator,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${redHatDisplay.variable} ${commissioner.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#000000] text-[#FFFFFF] font-body antialiased selection:bg-[#FFFFFF] selection:text-[#000000]">
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
