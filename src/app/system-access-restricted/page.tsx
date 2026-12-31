import type { Metadata } from "next";
import { AccessRestrictedPage } from "@/system/access-restricted/AccessRestrictedPage";

const title = "403 Access Restricted | VASP Collective";
const description =
  "Access to this VASP Collective resource is restricted. Return to the studio website to explore available pages.";
const image = "/images/vertical-void-atrium.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/system-access-restricted",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title,
    description,
    url: "/system-access-restricted",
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

export default function AccessRestrictedRoute() {
  return <AccessRestrictedPage />;
}
