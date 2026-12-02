import Image from "next/image";
import { ArrowRight, Terminal } from "lucide-react";
import { cn } from "cn";
import { portfolioData } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FloatingMockup,
  HeroHeadlineReveal,
  Reveal,
} from "@/components/animations/motion-primitives";

export function HeroSection() {
  const { hero } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-background pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Reveal y={14}>
            <Badge
              variant="secondary"
              className="mb-6 gap-2 border-border bg-surface-alt px-4 py-1.5 text-xs font-semibold text-foreground dark:bg-card-blue"
            >
              <span
                className="size-2 rounded-full bg-secondary-accent"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </Badge>
          </Reveal>

          <div id="hero-heading">
            <HeroHeadlineReveal
              lines={hero.headlineLines}
              className="font-heading text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.04em] text-foreground"
            />
          </div>

          <Reveal delay={0.18} y={18}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-text sm:text-lg md:text-xl">
              {hero.subline}
            </p>
          </Reveal>

          <Reveal delay={0.26} y={18}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={hero.primaryCta.href}
                className={cn(
                  buttonVariants({ variant: "default", size: "xl" }),
                  "pill-cta"
                )}
              >
                {hero.primaryCta.label}
                <ArrowRight className="pill-arrow size-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "xl" }),
                  "pill-cta"
                )}
              >
                {hero.secondaryCta.label}
                <ArrowRight className="pill-arrow size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <FloatingMockup className="mx-auto mt-14 max-w-5xl sm:mt-18 lg:mt-20">
          <div className="overflow-hidden rounded-[28px] border-2 border-surface-dark bg-surface-dark p-3 text-foreground-on-dark sm:rounded-[32px] sm:p-4 dark:border-border-dark">
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 sm:px-3 sm:pb-4">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-[#334155]" aria-hidden="true" />
                <span className="size-3 rounded-full bg-primary" aria-hidden="true" />
                <span className="size-3 rounded-full bg-secondary-accent" aria-hidden="true" />
                <span className="ml-2 hidden items-center gap-1.5 rounded-full bg-surface-dark-alt px-3 py-1 font-mono text-xs text-muted-on-dark sm:inline-flex">
                  <Terminal className="size-3.5 text-secondary-accent" aria-hidden="true" />
                  {hero.mockup.windowTitle}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-border-dark bg-surface-dark-alt px-3 py-1 text-xs font-medium text-foreground-on-dark">
                <span className="size-2 rounded-full bg-secondary-accent" aria-hidden="true" />
                {hero.mockup.statusLabel}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-dark bg-surface-dark-alt">
              <Image
                src={hero.mockup.image}
                alt={hero.mockup.imageAlt}
                width={1200}
                height={760}
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1024px"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-3 sm:gap-3">
              {hero.mockup.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between rounded-2xl border border-border-dark bg-surface-dark-alt px-4 py-3"
                >
                  <span className="text-xs font-medium text-muted-on-dark">
                    {metric.label}
                  </span>
                  <span className="font-heading text-sm font-bold text-foreground-on-dark sm:text-base">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FloatingMockup>
      </div>
    </section>
  );
}
