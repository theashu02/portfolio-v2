import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { HeroLoad } from "@/components/animations/motion-primitives";

export function HeroSection() {
  const { hero, site } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-32 pb-24 md:pt-44 md:pb-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-10">
            <HeroLoad>
              <p className="type-mono-label text-muted-foreground">
                {hero.eyebrow} — {site.availability}
              </p>
            </HeroLoad>

            <HeroLoad delay={0.06}>
              <h1 id="hero-heading" className="type-display mt-6 text-foreground">
                {hero.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </HeroLoad>

            <HeroLoad delay={0.12}>
              <p className="type-body mt-8 text-muted-foreground">
                {hero.subline}
              </p>
            </HeroLoad>

            <HeroLoad delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <a
                  href={hero.primaryCta.href}
                  className="link-underline min-h-11 py-2 text-base font-medium text-primary"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="arrow-shift size-4" aria-hidden="true" />
                </a>

                <a
                  href={hero.secondaryCta.href}
                  className="link-underline min-h-11 py-2 text-base font-medium text-foreground"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowRight className="arrow-shift size-4" aria-hidden="true" />
                </a>
              </div>
            </HeroLoad>
          </div>
        </div>
      </div>
    </section>
  );
}
