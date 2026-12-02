import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";
import { ContactActions, LazyContactForm } from "./contact-form-boundary";

export function ContactSection() {
  const { contactSection, site } = portfolioData;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              headingId="contact-heading"
              indexLabel="07"
              eyebrow={contactSection.eyebrow}
              heading={contactSection.heading}
              subheading={contactSection.subline}
            />

            <ContactActions email={contactSection.email} />

            <dl className="mt-10 divide-y divide-border border-t border-b border-border">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="type-mono-label text-muted-foreground">Phone</dt>
                <dd className="type-small">
                  <a
                    href={contactSection.phoneHref}
                    className="link-underline inline-flex min-h-11 items-center py-2 text-foreground hover:text-primary"
                  >
                    {contactSection.phone}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="type-mono-label text-muted-foreground">Location</dt>
                <dd className="type-small text-foreground">{site.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="type-mono-label text-muted-foreground">Response</dt>
                <dd className="type-small text-muted-foreground">
                  {contactSection.responseWindow}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="type-mono-label text-muted-foreground">Profiles</dt>
                <dd className="flex flex-wrap items-center gap-5">
                  {site.sameAs.map((url) => {
                    const label = url.includes("github") ? "GitHub" : "LinkedIn";
                    return (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} profile (opens in a new tab)`}
                        className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium text-foreground hover:text-primary"
                      >
                        <span>{label}</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    );
                  })}
                  {site.resumeUrl && !site.resumeUrl.startsWith("[TODO") ? (
                    <a
                      href={site.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium text-foreground hover:text-primary"
                    >
                      <span>Resume PDF</span>
                      <ArrowUpRight className="arrow-shift size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="rounded-[4px] border border-border bg-surface p-6 md:p-8">
              <h3 className="type-h3 mb-6 text-foreground">
                Send a message
              </h3>
              <LazyContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
