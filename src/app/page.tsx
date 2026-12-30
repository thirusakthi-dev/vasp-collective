import { HomePage } from "@/features/home/HomePage";
import { buildMetadata } from "@/shared/lib/seo";
import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from "@/config/seo";

export const metadata = buildMetadata({
  description: DEFAULT_DESCRIPTION,
});

/**
 * Home route — renders the VASP Collective home page.
 */
export default function Home() {
  return <HomePage />;
}
