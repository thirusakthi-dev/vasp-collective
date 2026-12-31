import type { Metadata } from "next";
import { NotFoundPage } from "@/system/not-found/NotFoundPage";

const title = "404 Not Found | VASP Collective";
const description =
  "The requested page could not be found. Return to VASP Collective to explore the studio and its architectural work.";
const image = "/images/cantilevered-pavilion.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "VASP Collective",
    type: "website",
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

/**
 * Not found route — renders the VASP Collective 404 page.
 */
export default function NotFound() {
  return <NotFoundPage />;
}
