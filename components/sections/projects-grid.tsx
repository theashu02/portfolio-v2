"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeader } from "./section-header";

export function ProjectsGrid({
  eyebrow,
  heading,
  subheading,
  categories,
  items,
}: {
  eyebrow: string;
  heading: string;
  subheading: string;
  categories: ProjectCategory[];
  items: ProjectItem[];
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? items
      : items.filter((project) => project.category === selectedCategory);

  const activePreview =
    filteredProjects.find((item) => item.id === hoveredId) ??
    filteredProjects[0] ??
    null;

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <SectionHeader
            headingId="projects-heading"
            indexLabel="05"
            eyebrow={eyebrow}
            heading={heading}
            subheading={subheading}
          />

          {activePreview ? (
            <div
              className={cn(
                "mt-8 hidden overflow-hidden rounded-[4px] border border-border bg-surface transition-opacity duration-300 lg:block",
                hoveredId ? "opacity-100" : "opacity-80"
              )}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                <Image
                  key={activePreview.id}
                  src={activePreview.image}
                  alt={activePreview.imageAlt}
                  fill
                  sizes="380px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <span className="type-mono-label text-muted-foreground">
                  {activePreview.organization}
                </span>
                <span className="type-mono-label text-primary">
                  {activePreview.impactMetric}
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="lg:col-span-8">
        <Tabs
          value={selectedCategory}
          onValueChange={(value) => {
            setSelectedCategory(value as ProjectCategory);
            setHoveredId(null);
          }}
        >
          <TabsList aria-label="Filter projects by domain">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="mt-8 divide-y divide-border border-t border-b border-border">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(project.id)}
              className="row-shift grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
            >
              <div className="flex items-baseline justify-between sm:col-span-2 sm:block">
                <span className="type-mono-label text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="type-mono-label mt-2 block text-primary">
                  {project.impactMetric}
                </span>
              </div>

              <div className="sm:col-span-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-h3 text-foreground">{project.title}</h3>
                  <span className="type-mono-label text-muted-foreground">
                    {project.organization}
                  </span>
                </div>

                <p className="type-small mt-2.5 max-w-[62ch] text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techBadges.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-6">
                  <a
                    href={project.detailsHref}
                    className="link-underline min-h-11 py-2 text-sm font-medium text-primary"
                  >
                    <span>Role &amp; Architecture</span>
                    <ArrowRight className="arrow-shift size-4" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline min-h-11 py-2 text-sm font-medium text-foreground hover:text-primary"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="arrow-shift size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
