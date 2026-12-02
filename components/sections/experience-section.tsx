import { ShieldCheck } from "lucide-react";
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
      className="bg-surface-alt py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            headingId="experience-heading"
            eyebrow={experienceSection.eyebrow}
            heading={experienceSection.heading}
            subheading={experienceSection.subheading}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <ExperienceTabs
            experiences={experienceSection.experiences}
            education={experienceSection.education}
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 rounded-none border border-border-dark bg-surface-dark-alt p-6 text-foreground-on-dark sm:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-none bg-primary text-primary-foreground">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold sm:text-xl">
                    Competitive Rankings &amp; Global Benchmarks
                  </h3>
                  <p className="text-sm text-muted-on-dark">
                    Verified percentiles across algorithmic coding, ML challenges, and open source.
                  </p>
                </div>
              </div>
            </div>

            <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {experienceSection.statsStrip.map((item) => (
                <StaggerItem key={item.id}>
                  <div className="rounded-none border border-border-dark bg-surface-dark p-5">
                    <p className="font-heading text-3xl font-bold tracking-tight text-secondary-accent sm:text-4xl">
                      {item.value}
                    </p>
                    <p className="mt-2 font-heading text-sm font-bold text-foreground-on-dark">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-on-dark">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
