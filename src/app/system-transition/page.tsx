import { PageTransition } from "@/shared/components/layout/transitions/PageTransition";

export const metadata = {
  robots: { index: false, follow: false },
};

/**
 * Page Transition page route.
 * Page transitions must not interfere with Next.js navigation, loading, or
 * error handling.
 */
export default function PageTransitionRoute() {
  return <PageTransition />;
}
