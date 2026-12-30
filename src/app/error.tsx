"use client";

import { ServerErrorPage } from "@/system/server-error/ServerErrorPage";

/**
 * Route-level error boundary for the 500 server error page.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return <ServerErrorPage />;
}
