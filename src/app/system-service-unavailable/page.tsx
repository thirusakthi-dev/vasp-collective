import { ServiceUnavailablePage } from "@/system/service-unavailable/ServiceUnavailablePage";

export const metadata = {
  robots: { index: false, follow: false },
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
