import { NetworkErrorPage } from "@/shared/components/layout/states/NetworkError";

export const metadata = {
  robots: { index: false, follow: false },
};

/**
 * Network Error page route.
 * This is a reusable page component that can be used in relevant client-side
 * request flows.
 */
export default function NetworkErrorPageRoute() {
  return <NetworkErrorPage />;
}
