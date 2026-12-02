import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";
import { ExperienceTabs } from "./experience-tabs";

export function ExperienceSection() {
  const { experienceSection } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              headingId="experience-heading"
              indexLabel="06"
              eyebrow={experienceSection.eyebrow}
              heading={experienceSection.heading}
              subheading={experienceSection.subheading}
            />
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <ExperienceTabs
                experiences={experienceSection.experiences}
                education={experienceSection.education}
              />
            </Reveal>

            <div className="mt-14">
              <p className="type-mono-label mb-4 text-muted-foreground">
                Verified Competitive &amp; Open-Source Benchmarks
              </p>
              <StaggerContainer className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-4">
                {experienceSection.statsStrip.map((item) => (
                  <StaggerItem key={item.id}>
                    <div className="h-full border-r border-b border-border bg-surface p-5">
                      <p className="type-h2 text-primary">{item.value}</p>
                      <p className="type-small mt-2 font-semibold text-foreground">
                        {item.label}
                      </p>
                      <p className="type-small mt-1 text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
