import { portfolioData } from "@/data/portfolio";

export function TechMarqueeSection() {
  const { techStack } = portfolioData;

  return (
    <section
      aria-label="Core technology stack"
      className="border-y border-border bg-surface-alt py-8 sm:py-10"
    >
      <div className="mx-auto mb-4 max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="text-center text-xs font-semibold tracking-wider text-muted-text uppercase">
          Production Stack &amp; Tooling
        </p>
      </div>

      <div className="marquee-group overflow-hidden px-4 sm:px-0">
        <div className="marquee-track gap-3 sm:gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-card-blue font-mono text-[11px] font-bold text-primary dark:text-secondary-accent">
                {tech.shortCode}
              </span>
              <span>{tech.name}</span>
              <span className="text-xs font-normal text-muted-text">
                {tech.category}
              </span>
            </div>
          ))}

          {techStack.map((tech) => (
            <div
              key={`${tech.name}-dup`}
              aria-hidden="true"
              className="marquee-duplicate flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-card-blue font-mono text-[11px] font-bold text-primary dark:text-secondary-accent">
                {tech.shortCode}
              </span>
              <span>{tech.name}</span>
              <span className="text-xs font-normal text-muted-text">
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
