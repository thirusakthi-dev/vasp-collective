import { PropsWithChildren } from "react";

/**
 * SystemLayout — Page-level layout wrapper for system/error pages.
 *
 * Centers content horizontally within a 1920px max width and stacks children
 * vertically. Page-specific styling (background, text color, min-height) should
 * be passed via the optional `className` prop. Does not include the global
 * header or footer — those are owned by the App Shell in `src/app/layout.tsx`.
 */
export function SystemLayout({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`flex-1 w-full max-w-[1920px] mx-auto px-unit-lg lg:px-unit-xl py-module-md lg:py-module-lg flex flex-col items-center justify-center ${className ?? ""}`}>
      {children}
    </div>
  );
}
