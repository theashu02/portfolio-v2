import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { portfolioData } from "@/data/portfolio";
import { getToneSurfaceClass } from "@/lib/card-tones";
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
      className="bg-background py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            headingId="skills-heading"
            eyebrow={skillsSection.eyebrow}
            heading={skillsSection.heading}
            subheading={skillsSection.subheading}
          />
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skillsSection.cards.map((card) => (
            <StaggerItem key={card.id} className="h-full">
              <article
                className={cn(
                  "card-lift flex h-full flex-col justify-between overflow-hidden rounded-none border p-6",
                  getToneSurfaceClass(card.tone)
                )}
              >
                <div>
                  <div className="overflow-hidden rounded-none border border-border bg-background">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      width={800}
                      height={520}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 46vw, 280px"
                      className="card-media h-auto w-full object-cover"
                    />
                  </div>

                  <h3 className="mt-6 font-heading text-2xl font-bold tracking-tight text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-text sm:text-base">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring dark:text-secondary-accent"
                  >
                    <span>{card.linkLabel}</span>
                    <ArrowRight className="card-arrow size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
