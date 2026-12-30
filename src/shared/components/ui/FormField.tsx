"use client";

/**
 * FormField — Label + input/textarea wrapper with error state support.
 * Used in the Contact enquiry form. Matches the VASP drafting visual language
 * with monospace labels and required/optional markers.
 */
export function FormField({
  label,
  required = false,
  error,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-unit-sm w-full ${className}`}>
      <label className="flex items-center justify-between">
        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-black)]">
          {label}
        </span>
        {required && (
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted)]">
            REQUIRED
          </span>
        )}
      </label>
      {children}
      {error && (
        <span
          id={`error-${label.toLowerCase().replace(/\s+/g, "-")}`}
          role="alert"
          className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-black)]"
        >
          REQUIRED: {error}
        </span>
      )}
    </div>
  );
}
