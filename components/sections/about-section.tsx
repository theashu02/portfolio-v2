import { portfolioData } from "@/data/portfolio";
import {
  NumberCounter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";

export function AboutSection() {
  const { aboutSection } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              headingId="about-heading"
              indexLabel="04"
              eyebrow={aboutSection.eyebrow}
              heading={aboutSection.heading}
            />
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="space-y-6">
                {aboutSection.bio.map((paragraph) => (
                  <p key={paragraph} className="type-body text-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <StaggerContainer className="mt-12 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2">
              {aboutSection.stats.map((stat) => (
                <StaggerItem key={stat.id}>
                  <div className="border-r border-b border-border bg-surface p-6 md:p-8">
                    <p className="type-h1 text-primary tabular-nums">
                      <NumberCounter
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </p>
                    <h3 className="type-h3 mt-3 text-foreground">{stat.label}</h3>
                    <p className="type-small mt-1 text-muted-foreground">
                      {stat.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
