import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/animations/motion-primitives";
import { SectionHeader } from "./section-header";
import { ProjectsGrid } from "./projects-grid";

export function ProjectsSection() {
  const { projectsSection } = portfolioData;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-background py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            headingId="projects-heading"
            eyebrow={projectsSection.eyebrow}
            heading={projectsSection.heading}
            subheading={projectsSection.subheading}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <ProjectsGrid
            categories={projectsSection.categories}
            items={projectsSection.items}
          />
        </Reveal>
      </div>
    </section>
  );
}
