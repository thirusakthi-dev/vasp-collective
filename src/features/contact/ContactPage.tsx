import { PageContainer } from "@/shared/components/layout/PageContainer";
import { EnquiryForm } from "./components/EnquiryForm";
import { ContactDatum } from "./components/ContactDatum";
import { contactContent } from "./data/contact";

/**
 * ContactPage — Complete Contact page composition.
 *
 * Layout follows the Stitch Contact reference:
 *   - Asymmetric 5/7 main composition: studio information + architectural
 *     datum on the left, dark enquiry form panel on the right
 *   - Closing composition with a link to selected works
 *
 * The global header, navigation and footer are owned by the root layout and
 * are not duplicated here.
 */
export function ContactPage() {
  const {
    heading,
    description,
    studioData,
    closing,
  } = contactContent;

  return (
    <PageContainer className="min-h-[1024px] bg-[var(--vasp-black)] text-[var(--vasp-white)]">
      {/* Main asymmetric 5/7 composition */}
      <section className="border-b border-[var(--vasp-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left column (5) — Studio information & architectural datum */}
          <div
            className="col-span-12 lg:col-span-5 px-8 py-16 border-b lg:border-b-0 border-r border-[var(--vasp-border)] lg:border-r flex flex-col justify-between gap-16"
          >
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)] tabular-nums">
                  01 / CORRESPONDENCE
                </span>
                <h1 className="font-[Red_Hat_Display,sans-serif] text-[48px] leading-[50px] tracking-tight font-semibold uppercase text-[var(--vasp-white)]">
                  {heading}
                </h1>
                <p className="font-[Commissioner,sans-serif] text-[18px] leading-[28px] tracking-[0px] text-[var(--vasp-muted-grey)] text-pretty">
                  {description}
                </p>
              </div>

              {/* Restrained studio metadata */}
              <div className="border-t border-[var(--vasp-border)] divide-y divide-[var(--vasp-border)]">
                {studioData.map(({ label, value }, index) => {
                  const isLink = label === "INSTAGRAM";
                  return (
                    <div
                      key={label}
                      className="py-4 flex items-center justify-between"
                    >
                      <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)]">
                        {label}
                      </span>
                      {isLink ? (
                        <a
                          href="https://www.instagram.com/vaspcollective/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-silver)] hover:text-[var(--vasp-white)] underline underline-offset-4 text-right"
                        >
                          {value}
                        </a>
                      ) : (
                        <span
                          className={`font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] tabular-nums text-right ${
                            index === studioData.length - 1
                              ? "text-[var(--vasp-muted-grey)]"
                              : ""
                          }`}
                        >
                          {value}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <ContactDatum />
          </div>

          {/* Right column (7) — Architectural enquiry form */}
          <div className="col-span-12 lg:col-span-7 bg-[var(--vasp-near-black)] px-8 py-16 flex flex-col justify-between gap-8">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* 04 — Minimal closing composition */}
      <section className="bg-[var(--vasp-black)] text-[var(--vasp-white)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div
            className="col-span-12 lg:col-span-3 px-6 py-16 border-b lg:border-b-0 border-r border-[var(--vasp-border)] lg:border-r"
          >
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
              {closing.sectionLabel}
            </span>
          </div>
          <div
            className="col-span-12 lg:col-span-6 px-8 py-16 border-b lg:border-b-0 border-r border-[var(--vasp-border)] lg:border-r"
          >
            <h2 className="font-[Red_Hat_Display,sans-serif] text-[36px] leading-[42px] tracking-tight font-semibold uppercase text-[var(--vasp-white)]">
              {closing.heading}
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-3 px-6 py-16 text-right">
            <a
              href={closing.worksLink.href}
              className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)] hover:text-[var(--vasp-white)] underline underline-offset-4"
            >
              {closing.worksLink.label}
            </a>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
