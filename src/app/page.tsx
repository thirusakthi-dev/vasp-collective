import type { Metadata } from "next";
import { HomePage } from "@/features/home/HomePage";

const title = "VASP Collective | Architecture & Spatial Design";
const description =
  "Explore VASP Collective's architectural and spatial design practice through studies of volume, axis, space and proportion.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "VASP Collective",
    type: "website",
    images: ["/images/cantilevered-pavilion.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/cantilevered-pavilion.png"],
  },
};

/**
 * Home route — renders the VASP Collective home page.
 */
export default function Home() {
  return <HomePage />;
}
