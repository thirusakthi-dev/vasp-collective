import type { Metadata } from "next";
import { ContactPage } from "@/features/contact/ContactPage";

const title = "Contact VASP Collective | Architecture & Spatial Design";
const description =
  "Contact VASP Collective in Chennai, India, to discuss an architectural or spatial design enquiry with the studio.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title,
    description,
    url: "/contact",
    siteName: "VASP Collective",
    type: "website",
    images: ["/images/architecture-light-concrete.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/architecture-light-concrete.png"],
  },
};

/**
 * Contact route — architectural enquiry page.
 */
export default function ContactPageRoute() {
  return <ContactPage />;
}
