import { PageContainer } from '@/shared/components/layout/PageContainer';
import { EnquiryForm } from './components/EnquiryForm';
import { ContactDatum } from './components/ContactDatum';
import { contactContent } from './data/contact';

export function ContactPage() {
  const { heading, description, studioData, closing } = contactContent;

  return (
    <PageContainer className="min-h-[1024px] bg-[var(--vasp-black)] text-[var(--vasp-white)]">
      {/* MAIN COMPOSITION */}
      <section className="border-b border-[var(--vasp-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* LEFT COLUMN — STUDIO INFORMATION */}
          <div className="col-span-12 lg:col-span-5 px-6 sm:px-8 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-[var(--vasp-border)] flex flex-col justify-between gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)] tabular-nums">
                  01 / CORRESPONDENCE
                </span>

                <h1 className="font-[Red_Hat_Display,sans-serif] text-[38px] sm:text-[48px] leading-[1.05] tracking-tight font-semibold uppercase text-[var(--vasp-white)]">
                  {heading}
                </h1>

                <p className="font-[Commissioner,sans-serif] text-[16px] sm:text-[18px] leading-[28px] tracking-[0px] text-[var(--vasp-muted-grey)] text-pretty">
                  {description}
                </p>
              </div>

              {/* STUDIO METADATA */}
              <div className="border-t border-[var(--vasp-border)] divide-y divide-[var(--vasp-border)]">
                {studioData.map(({ label, value }) => {
                  const isLink = label === 'INSTAGRAM';

                  return (
                    <div
                      key={label}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] shrink-0">
                        {label}
                      </span>

                      {isLink ? (
                        <a
                          href="https://www.instagram.com/vaspcollective/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-silver)] hover:text-[#14B8A6] transition-colors underline underline-offset-4 text-right cursor-pointer"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="font-[Red_Hat_Mono,monospace] text-[13px] uppercase tracking-[1px] text-[var(--vasp-white)] tabular-nums text-right">
                          {value}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* DIRECT CORRESPONDENCE */}
              <div className="border-t border-[var(--vasp-border)] mt-2 pt-6 flex flex-col gap-6">
                <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)]">
                  DIRECT CORRESPONDENCE
                </span>

                {/* PHONE */}
                <a
                  href="tel:+919566465339"
                  className="group flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 text-[var(--vasp-white)] hover:text-[#14B8A6] transition-colors cursor-pointer"
                >
                  <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] sm:w-20 shrink-0">
                    PHONE
                  </span>

                  <span className="font-[Commissioner,sans-serif] text-[14px] sm:text-[15px]">
                    +91 95664 65339
                  </span>
                </a>

                {/* STUDIO ADDRESS */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=22+Old+Mahabalipuram+Road%2C+OMR%2C+Navalur%2C+Chennai%2C+Tamil+Nadu+603103"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 text-[var(--vasp-white)] hover:text-[#14B8A6] transition-colors cursor-pointer"
                >
                  <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] sm:w-20 shrink-0">
                    STUDIO
                  </span>

                  <span className="font-[Commissioner,sans-serif] text-[14px] sm:text-[15px] leading-6 max-w-[280px]">
                    22 Old Mahabalipuram Road, OMR, Navalur, Chennai, Tamil
                    Nadu, 603103
                  </span>
                </a>
              </div>
            </div>

            <ContactDatum />
          </div>

          {/* RIGHT COLUMN — ENQUIRY FORM */}
          <div className="col-span-12 lg:col-span-7 bg-[var(--vasp-near-black)] px-6 sm:px-8 py-12 sm:py-16 flex flex-col justify-between gap-8">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* CLOSING COMPOSITION */}
      <section className="bg-[var(--vasp-black)] text-[var(--vasp-white)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="col-span-12 lg:col-span-3 px-6 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-[var(--vasp-border)]">
            <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
              {closing.sectionLabel}
            </span>
          </div>

          <div className="col-span-12 lg:col-span-6 px-6 sm:px-8 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-[var(--vasp-border)]">
            <h2 className="font-[Red_Hat_Display,sans-serif] text-[30px] sm:text-[36px] leading-[1.15] tracking-tight font-semibold uppercase text-[var(--vasp-white)]">
              {closing.heading}
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-3 px-6 py-12 sm:py-16 lg:text-right">
            <a
              href={closing.worksLink.href}
              className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-silver)] hover:text-[#14B8A6] transition-colors underline underline-offset-4 cursor-pointer"
            >
              {closing.worksLink.label}
            </a>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
