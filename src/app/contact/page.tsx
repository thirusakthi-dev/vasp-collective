import { ContactPage } from "@/features/contact/ContactPage";
import { buildMetadata } from "@/shared/lib/seo";

/**
 * Contact route — architectural enquiry page.
 */
export const metadata = buildMetadata({
  title: 'Contact',
  description:
    "Send an architectural enquiry to VASP Collective. Studio based in Chennai, India, founded by Vishnu Varshith.",
  canonical: "https://vaspcollective.com/contact",
});

export default function ContactPageRoute() {
  return <ContactPage />;
}
