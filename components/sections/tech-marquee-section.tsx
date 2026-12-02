import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";

export function TechMarqueeSection() {
  const { techStack } = portfolioData;

  const grouped = techStack.reduce<Record<string, string[]>>((acc, item) => {
    const group = item.category;
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(item.name);
    return acc;
  }, {});

  const entries = Object.entries(grouped);

  return (
    <section
      aria-labelledby="stack-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              headingId="stack-heading"
              indexLabel="01"
              eyebrow="Technical Stack"
              heading="Tools used in production."
              subheading="Grouped across languages, messaging, frontend frameworks, cloud runtimes, and observability."
            />
          </Reveal>

          <div className="lg:col-span-8">
            <StaggerContainer className="divide-y divide-border border-t border-b border-border">
              {entries.map(([category, items]) => (
                <StaggerItem key={category}>
                  <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <h3 className="type-mono-label text-muted-foreground sm:col-span-4">
                      {category}
                    </h3>
                    <p className="type-body text-foreground sm:col-span-8">
                      {items.join(" · ")}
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
