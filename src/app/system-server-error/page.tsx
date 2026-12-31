import type { Metadata } from "next";
import { ServerErrorPage } from "@/system/server-error/ServerErrorPage";

const title = "500 Server Error | VASP Collective";
const description =
  "VASP Collective could not complete your request because of an unexpected server error. Please try again shortly.";
const image = "/images/architecture-light-concrete.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/system-server-error",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title,
    description,
    url: "/system-server-error",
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

export default function ServerErrorRoute() {
  return <ServerErrorPage />;
}
