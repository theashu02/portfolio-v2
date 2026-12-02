import { Clock, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";
import { ContactActions, LazyContactForm } from "./contact-form-boundary";

export function ContactSection() {
  const { contactSection } = portfolioData;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface-dark py-24 text-foreground-on-dark md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              headingId="contact-heading"
              tone="dark"
              eyebrow={contactSection.eyebrow}
              heading={contactSection.heading}
              subheading={contactSection.subline}
            />

            <ContactActions email={contactSection.email} />

            <div className="mt-10 space-y-3 border-t border-border-dark pt-8 text-sm text-muted-on-dark">
              <div className="flex items-center gap-3">
                <Phone className="size-4 text-secondary-accent" aria-hidden="true" />
                <a
                  href={contactSection.phoneHref}
                  className="transition-colors hover:text-secondary-accent"
                >
                  {contactSection.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="size-4 text-secondary-accent" aria-hidden="true" />
                <span>{contactSection.responseWindow}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="size-4 text-secondary-accent" aria-hidden="true" />
                <span>{contactSection.locationNote}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-none border border-border-dark bg-surface-dark-alt p-6 sm:p-10">
              <h3 className="mb-6 font-heading text-xl font-bold text-foreground-on-dark sm:text-2xl">
                Send a project brief or role details
              </h3>
              <LazyContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
