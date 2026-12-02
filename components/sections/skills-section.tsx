import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";

export function SkillsSection() {
  const { skillsSection } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              headingId="skills-heading"
              indexLabel="02"
              eyebrow={skillsSection.eyebrow}
              heading={skillsSection.heading}
              subheading={skillsSection.subheading}
            />
          </Reveal>

          <div className="lg:col-span-8">
            <StaggerContainer className="divide-y divide-border border-t border-b border-border">
              {skillsSection.cards.map((card, index) => (
                <StaggerItem key={card.id}>
                  <article className="row-shift grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <span className="type-mono-label text-muted-foreground sm:col-span-2 sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="sm:col-span-7">
                      <h3 className="type-h3 text-foreground">{card.title}</h3>
                      <p className="type-small mt-2 max-w-[54ch] text-muted-foreground">
                        {card.description}
                      </p>
                    </div>

                    <div className="sm:col-span-3 sm:flex sm:justify-end">
                      <a
                        href={card.href}
                        className="link-underline min-h-11 items-center py-2 text-sm font-medium text-primary"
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
