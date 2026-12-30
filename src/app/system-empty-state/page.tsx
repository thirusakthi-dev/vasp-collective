import { EmptyStatePage } from "@/shared/components/layout/states/EmptyState";

export const metadata = {
  robots: { index: false, follow: false },
};

/**
 * Empty State page route.
 * This is a reusable page component that can be used inside Works and other
 * content sections.
 */
export default function EmptyStatePageRoute() {
  return <EmptyStatePage />;
}
