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
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./section-header";

export function HighlightsSection() {
  const { highlightsSection } = portfolioData;

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="bg-surface-alt py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            headingId="highlights-heading"
            eyebrow={highlightsSection.eyebrow}
            heading={highlightsSection.heading}
            subheading={highlightsSection.subheading}
          />
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlightsSection.cards.map((card) => (
            <StaggerItem key={card.id} className="h-full">
              <article
                className={cn(
                  "card-lift flex h-full flex-col justify-between overflow-hidden rounded-none border bg-background p-6 sm:p-7"
                )}
              >
                <div>
                  <div
                    className={cn(
                      "overflow-hidden rounded-none border p-2",
                      getToneSurfaceClass(card.tone)
                    )}
                  >
                    <div className="overflow-hidden rounded-none">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        width={800}
                        height={500}
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="card-media h-auto w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2">
                    <Badge variant="secondary">{card.eyebrow}</Badge>
                  </div>

                  <p className="mt-4 font-heading text-3xl font-bold tracking-tight text-primary sm:text-4xl dark:text-secondary-accent">
                    {card.statOrTitle}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-text sm:text-base">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-foreground transition-colors hover:text-primary dark:hover:text-secondary-accent"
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
