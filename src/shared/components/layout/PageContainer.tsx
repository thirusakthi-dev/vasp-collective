import { PropsWithChildren } from 'react';

/**
 * PageContainer — Reusable page-level layout wrapper.
 *
 * Centers content horizontally within a 1920px max width.
 * Page-specific styling is passed through className.
 */
export function PageContainer({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`flex w-full min-w-0 max-w-[1920px] flex-col mx-auto ${className ?? ''}`}
    >
      {children}
    </div>
  );
}
