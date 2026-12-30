"use client";

import { useRef, useState } from "react";
import { ActionButton } from "@/shared/components/ui/ActionButton";
import { contactContent } from "@/features/contact/data/contact";

/**
 * EnquiryForm — Architectural enquiry form with client-side validation and a
 * local confirmation state. No backend endpoint is claimed or invoked; the
 * disclosure text states that no live server is connected.
 *
 * Fields:
 *   - Name / Practice (required)
 *   - Electronic Mail (required, email validation)
 *   - Enquiry Type (button group, defaults to Architecture)
 *   - Project Location (optional)
 *   - Spatial Brief / Site Context (required textarea)
 */
export function EnquiryForm() {
  const {
    enquiryOptions,
    defaultEnquiryType,
    disclosure,
    messages,
  } = contactContent;

  const [enquiryType, setEnquiryType] = useState(defaultEnquiryType);
  const [values, setValues] = useState({
    name: "",
    email: "",
    location: "",
    brief: "",
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    brief: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState(messages.statusReady);
  const formRef = useRef<HTMLFormElement>(null);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const setFieldError = (field: "name" | "email" | "brief", hasError: boolean) =>
    setErrors((prev) => ({ ...prev, [field]: hasError }));

  const handleSubmit = (event?: React.FormEvent) => {
    if (event) {
      event.preventDefault();
    }

    const nameValid = values.name.trim().length > 0;
    const emailValid = validateEmail(values.email);
    const briefValid = values.brief.trim().length > 0;

    setFieldError("name", !nameValid);
    setFieldError("email", !emailValid);
    setFieldError("brief", !briefValid);

    if (!nameValid || !emailValid || !briefValid) {
      setStatus(messages.statusValidation);
      return;
    }

    setStatus(messages.statusPrepared);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStatus(messages.statusReady);
    setErrors({ name: false, email: false, brief: false });
    setValues({ name: "", email: "", location: "", brief: "" });
    setEnquiryType(defaultEnquiryType);
  };

  const handleChange = (
    field: keyof typeof values,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <section
        aria-label="Brief record — prepared locally"
        className="border border-[var(--vasp-white)] bg-[var(--vasp-near-black)] p-12 flex flex-col gap-10"
      >
        <div className="flex items-center justify-between border-b border-[var(--vasp-border)] pb-6">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1.3px] text-[var(--vasp-white)] tabular-nums">
            {messages.confirmationHeading}
          </span>
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
            {messages.confirmationSubheading}
          </span>
        </div>
        <p className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] text-[var(--vasp-muted-grey)] text-pretty">
          {messages.confirmationNote}
        </p>
        <div className="border-t border-b border-[var(--vasp-border)] py-6 grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
              {messages.summarySender}
            </span>
            <span
              className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] tabular-nums"
            >
              {values.name.trim()}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
              {messages.summaryClassification}
            </span>
            <span
              className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] tabular-nums"
            >
              {enquiryType.toUpperCase()}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-end">
          <ActionButton
            variant="secondary"
            onClick={handleReset}
            className="ml-auto"
          >
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px]">
              {messages.resetLabel}
            </span>
          </ActionButton>
        </div>
      </section>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-10"
    >
      <div className="flex items-center justify-between border-b border-[var(--vasp-border)] pb-6">
        <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1.3px] text-[var(--vasp-white)] tabular-nums">
          02 / ARCHITECTURAL ENQUIRY
        </span>
        <span
          id="transmission-status"
          className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)] tabular-nums"
        >
          {status}
        </span>
      </div>

      {/* 01 — NAME / PRACTICE */}
      <div className="flex flex-col gap-2">
        <label className="flex items-center justify-between">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
            01 — NAME / PRACTICE
          </span>
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
            REQUIRED
          </span>
        </label>
        <input
          id="field-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Enter your name or architectural practice"
          aria-invalid={errors.name}
          aria-required="true"
          className={`w-full min-w-0 bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-0 border-b px-0 py-4 font-[Commissioner,sans-serif] text-[15px] placeholder-[var(--vasp-muted-grey)] focus:ring-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] ${
            errors.name
              ? "border-[var(--vasp-orange)] focus:border-[var(--vasp-orange)]"
              : "border-[var(--vasp-muted-grey)] focus:border-[var(--vasp-white)]"
          }`}
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        {errors.name && (
          <span
            id="error-name"
            role="alert"
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-orange)]"
          >
            {messages.errorName}
          </span>
        )}
      </div>

      {/* 02 — ELECTRONIC MAIL */}
      <div className="flex flex-col gap-2">
        <label className="flex items-center justify-between">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
            02 — ELECTRONIC MAIL
          </span>
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
            REQUIRED
          </span>
        </label>
        <input
          id="field-email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          placeholder="correspondence@practice.com"
          aria-invalid={errors.email}
          aria-required="true"
          className={`w-full min-w-0 bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-0 border-b px-0 py-4 font-[Commissioner,sans-serif] text-[15px] placeholder-[var(--vasp-muted-grey)] focus:ring-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] ${
            errors.email
              ? "border-[var(--vasp-orange)] focus:border-[var(--vasp-orange)]"
              : "border-[var(--vasp-muted-grey)] focus:border-[var(--vasp-white)]"
          }`}
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {errors.email && (
          <span
            id="error-email"
            role="alert"
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-orange)]"
          >
            {messages.errorEmail}
          </span>
        )}
      </div>

      {/* 03 — ENQUIRY TYPE */}
      <fieldset className="flex flex-col gap-8">
        <legend className="flex items-center justify-between w-full mb-1">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
            03 — ENQUIRY TYPE
          </span>
          <span
            id="selected-type-label"
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]"
          >
            SELECTED: {enquiryType.toUpperCase()}
          </span>
        </legend>
        <div
          className="grid grid-cols-2 xl:grid-cols-4 gap-2"
          role="group"
          aria-label="Enquiry type selection"
        >
          {enquiryOptions.map((option) => {
            const active = enquiryType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                data-enquiry-type={option.value}
                aria-pressed={active}
                onClick={() => setEnquiryType(option.value)}
                className={`px-6 py-6 font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-left transition-colors duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "bg-[var(--vasp-white)] text-[var(--vasp-black)] border border-[var(--vasp-white)]"
                    : "bg-[var(--vasp-near-black)] text-[var(--vasp-muted-grey)] border border-[var(--vasp-muted-grey)] hover:border-[var(--vasp-white)] hover:text-[var(--vasp-white)]"
                }`}
              >
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
        <input
          type="hidden"
          id="field-enquiry-type"
          name="enquiryType"
          value={enquiryType}
        />
      </fieldset>

      {/* 04 — PROJECT LOCATION */}
      <div className="flex flex-col gap-2">
        <label className="flex items-center justify-between">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
            04 — PROJECT LOCATION
          </span>
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
            OPTIONAL
          </span>
        </label>
        <input
          id="field-location"
          name="location"
          type="text"
          autoComplete="off"
          placeholder="City, region or site coordinates"
          className="w-full bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-0 border-b border-[var(--vasp-muted-grey)] px-0 py-4 font-[Commissioner,sans-serif] text-[15px] placeholder-[var(--vasp-muted-grey)] focus:border-[var(--vasp-white)] focus:ring-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]"
          value={values.location}
          onChange={(e) => handleChange("location", e.target.value)}
        />
      </div>

      {/* 05 — SPATIAL BRIEF / SITE CONTEXT */}
      <div className="flex flex-col gap-2">
        <label className="flex items-center justify-between">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
            05 — SPATIAL BRIEF / SITE CONTEXT
          </span>
          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
            REQUIRED
          </span>
        </label>
        <textarea
          id="field-brief"
          name="brief"
          rows={5}
          required
          autoComplete="off"
          placeholder="Describe the site, spatial intent, programme, or collaborative scope..."
          aria-invalid={errors.brief}
          aria-required="true"
          className={`w-full min-w-0 bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border p-6 font-[Commissioner,sans-serif] text-[15px] placeholder-[var(--vasp-muted-grey)] focus:ring-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] resize-y ${
            errors.brief
              ? "border-[var(--vasp-orange)] focus:border-[var(--vasp-orange)]"
              : "border-[var(--vasp-muted-grey)] focus:border-[var(--vasp-white)]"
          }`}
          value={values.brief}
          onChange={(e) => handleChange("brief", e.target.value)}
        />
        {errors.brief && (
          <span
            id="error-brief"
            role="alert"
            className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-orange)]"
          >
            {messages.errorBrief}
          </span>
        )}
      </div>

      {/* Submit action & status row */}
      <div
        className="border-t border-[var(--vasp-border)] pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-10"
      >
        <span
          className="min-w-0 font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]"
        >
          {disclosure}
        </span>
        <ActionButton
          variant="primary"
          disabled={submitted}
          onClick={() => formRef.current?.requestSubmit()}
          className="w-full sm:w-auto shrink-0"
        >
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] whitespace-nowrap">
            {messages.submitLabel}
          </span>
        </ActionButton>
      </div>
    </form>
  );
}
