import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import {
  AnimatedCounter,
  ParallaxFloat,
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
      className="overflow-hidden bg-surface-dark py-24 text-foreground-on-dark md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                headingId="about-heading"
                tone="dark"
                eyebrow={aboutSection.eyebrow}
                heading={aboutSection.heading}
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-on-dark sm:text-lg">
                {aboutSection.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutSection.stats.map((stat) => (
                <StaggerItem key={stat.id}>
                  <div className="rounded-none border border-border-dark bg-surface-dark-alt p-6">
                    <div className="font-heading text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none font-bold tracking-tight text-secondary-accent">
                      <AnimatedCounter
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </div>
                    <h3 className="mt-3 font-heading text-base font-bold text-foreground-on-dark">
                      {stat.label}
                    </h3>
                    <p className="mt-1 text-sm text-muted-on-dark">
                      {stat.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="lg:col-span-5">
            <ParallaxFloat>
              <figure className="overflow-hidden rounded-none border border-border-dark bg-surface-dark-alt p-3 sm:p-4">
                <div className="overflow-hidden rounded-none">
                  <Image
                    src={aboutSection.image}
                    alt={aboutSection.imageAlt}
                    width={900}
                    height={1040}
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="px-2 pt-4 pb-2 text-xs font-medium text-muted-on-dark sm:text-sm">
                  {aboutSection.imageCaption}
                </figcaption>
              </figure>
            </ParallaxFloat>
          </div>
        </div>
      </div>
    </section>
  );
}
