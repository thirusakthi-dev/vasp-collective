'use client';

import { useRef, useState } from 'react';
import { ActionButton } from '@/shared/components/ui/ActionButton';
import { contactContent } from '@/features/contact/data/contact';

export function EnquiryForm() {
  const { enquiryOptions, defaultEnquiryType, disclosure, messages } =
    contactContent;

  const formRef = useRef<HTMLFormElement>(null);

  const [enquiryType, setEnquiryType] = useState(defaultEnquiryType);

  const [values, setValues] = useState({
    name: '',
    email: '',
    location: '',
    brief: '',
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    brief: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState(messages.statusReady);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleChange = (field: keyof typeof values, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));

    if (field === 'name' && value.trim()) {
      setErrors((prev) => ({ ...prev, name: false }));
    }

    if (field === 'email' && validateEmail(value)) {
      setErrors((prev) => ({ ...prev, email: false }));
    }

    if (field === 'brief' && value.trim()) {
      setErrors((prev) => ({ ...prev, brief: false }));
    }

    if (status === messages.statusValidation) {
      setStatus(messages.statusReady);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nameValid = values.name.trim().length > 0;
    const emailValid = validateEmail(values.email);
    const briefValid = values.brief.trim().length > 0;

    setErrors({
      name: !nameValid,
      email: !emailValid,
      brief: !briefValid,
    });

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
    setValues({
      name: '',
      email: '',
      location: '',
      brief: '',
    });
    setEnquiryType(defaultEnquiryType);
  };

  const statusColor = submitted
    ? 'text-[#16A34A]'
    : status === messages.statusValidation
      ? 'text-[var(--vasp-orange)]'
      : 'text-[var(--vasp-silver)]';

  const inputBaseClass =
    'w-full min-w-0 bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border-0 border-b px-3 py-4 font-[Commissioner,sans-serif] text-[15px] placeholder:text-[var(--vasp-muted-grey)] focus:ring-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)]';

  const errorClass =
    'border-[var(--vasp-orange)] focus:border-[var(--vasp-orange)]';

  const normalClass =
    'border-[var(--vasp-muted-grey)] focus:border-[var(--vasp-white)]';

  if (submitted) {
    return (
      <section
        aria-label="Brief record — prepared locally"
        className="border border-[var(--vasp-white)] bg-[var(--vasp-near-black)] p-8 sm:p-12 flex flex-col gap-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--vasp-border)] pb-6">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1.3px] text-[var(--vasp-white)] tabular-nums">
            {messages.confirmationHeading}
          </span>

          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[#16A34A]">
            {messages.confirmationSubheading}
          </span>
        </div>

        <p className="font-[Commissioner,sans-serif] text-[15px] leading-[24px] tracking-[0.15px] text-[var(--vasp-muted-grey)] text-pretty">
          {messages.confirmationNote}
        </p>

        <div className="border-t border-b border-[var(--vasp-border)] py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2 min-w-0">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
              {messages.summarySender}
            </span>

            <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] break-words">
              {values.name.trim()}
            </span>
          </div>

          <div className="flex flex-col gap-2 min-w-0">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
              {messages.summaryClassification}
            </span>

            <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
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
      {/* FORM HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--vasp-border)] pb-6">
        <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1.3px] text-[var(--vasp-white)] tabular-nums">
          02 / ARCHITECTURAL ENQUIRY
        </span>

        <span
          id="transmission-status"
          role="status"
          aria-live="polite"
          className={`font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] tabular-nums ${statusColor}`}
        >
          {status}
        </span>
      </div>

      {/* 01 — NAME / PRACTICE */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="field-name"
          className="flex items-center justify-between"
        >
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
          aria-describedby={errors.name ? 'error-name' : undefined}
          className={`${inputBaseClass} ${errors.name ? errorClass : normalClass}`}
          value={values.name}
          onChange={(e) => handleChange('name', e.target.value)}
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
        <label
          htmlFor="field-email"
          className="flex items-center justify-between"
        >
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
          aria-describedby={errors.email ? 'error-email' : undefined}
          className={`${inputBaseClass} ${errors.email ? errorClass : normalClass}`}
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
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
        <legend className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-2 mb-1">
          <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)]">
            03 — ENQUIRY TYPE
          </span>

          <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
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
                className={`px-4 sm:px-6 py-5 sm:py-6 font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-left cursor-pointer transition-colors duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6] ${
                  active
                    ? 'bg-[var(--vasp-white)] text-[var(--vasp-black)] border border-[var(--vasp-white)]'
                    : 'bg-[var(--vasp-near-black)] text-[var(--vasp-muted-grey)] border border-[var(--vasp-muted-grey)] hover:border-[var(--vasp-white)] hover:text-[var(--vasp-white)]'
                }`}
              >
                {option.label}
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
        <label
          htmlFor="field-location"
          className="flex items-center justify-between"
        >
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
          className={`${inputBaseClass} ${normalClass}`}
          value={values.location}
          onChange={(e) => handleChange('location', e.target.value)}
        />
      </div>

      {/* 05 — SPATIAL BRIEF / SITE CONTEXT */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="field-brief"
          className="flex items-center justify-between"
        >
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
          aria-describedby={errors.brief ? 'error-brief' : undefined}
          className={`w-full min-w-0 bg-[var(--vasp-near-black)] text-[var(--vasp-white)] border px-4 py-4 font-[Commissioner,sans-serif] text-[15px] placeholder:text-[var(--vasp-muted-grey)] focus:ring-0 transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] resize-y ${
            errors.brief ? errorClass : normalClass
          }`}
          value={values.brief}
          onChange={(e) => handleChange('brief', e.target.value)}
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

      {/* SUBMIT ACTION */}
      <div className="border-t border-[var(--vasp-border)] pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-10">
        <span className="min-w-0 font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
          {disclosure}
        </span>

        <ActionButton
          variant="primary"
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
