import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";

export function HighlightsSection() {
  const { highlightsSection } = portfolioData;

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              headingId="highlights-heading"
              indexLabel="03"
              eyebrow={highlightsSection.eyebrow}
              heading={highlightsSection.heading}
              subheading={highlightsSection.subheading}
            />
          </Reveal>

          <div className="lg:col-span-8">
            <StaggerContainer className="divide-y divide-border border-t border-b border-border">
              {highlightsSection.cards.map((card) => (
                <StaggerItem key={card.id}>
                  <article className="row-shift grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <div className="sm:col-span-4">
                      <span className="type-mono-label text-muted-foreground">
                        {card.eyebrow}
                      </span>
                      <p className="type-h2 mt-2 text-primary">
                        {card.statOrTitle}
                      </p>
                    </div>

                    <div className="sm:col-span-8">
                      <h3 className="type-h3 text-foreground">{card.title}</h3>
                      <p className="type-small mt-2 max-w-[56ch] text-muted-foreground">
                        {card.description}
                      </p>
                      <a
                        href={card.href}
                        className="link-underline mt-4 min-h-11 py-2 text-sm font-medium text-foreground hover:text-primary"
                      >
                        <span>{card.linkLabel}</span>
                        <ArrowRight className="arrow-shift size-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
