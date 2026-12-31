import type { Metadata } from "next";
import { ServiceUnavailablePage } from "@/system/service-unavailable/ServiceUnavailablePage";

const title = "503 Service Unavailable | VASP Collective";
const description =
  "VASP Collective is temporarily unavailable while the studio’s website undergoes maintenance. Please try again later.";
const image = "/images/weathered-concrete-patina.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/system-service-unavailable",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title,
    description,
    url: "/system-service-unavailable",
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
 * 503 Service Unavailable page route.
 * This is a reusable page component that can be invoked by an appropriate
 * route or application condition — it is not automatically triggered by
 * creating this folder.
 */
export default function ServiceUnavailablePageRoute() {
  return <ServiceUnavailablePage />;
}
