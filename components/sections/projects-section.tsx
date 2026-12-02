import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/animations/motion-primitives";
import { ProjectsGrid } from "./projects-grid";

export function ProjectsSection() {
  const { projectsSection } = portfolioData;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <Reveal>
          <ProjectsGrid
            eyebrow={projectsSection.eyebrow}
            heading={projectsSection.heading}
            subheading={projectsSection.subheading}
            categories={projectsSection.categories}
            items={projectsSection.items}
          />
        </Reveal>
      </div>
    </section>
  );
}
