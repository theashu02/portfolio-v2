"use client";

import Image from "next/image";
import Link from "next/link";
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
            <div className="mt-8 hidden overflow-hidden rounded-[4px] border border-border bg-surface lg:block">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                {filteredProjects.map((project) => {
                  const isActive = project.id === activePreview.id;
                  return (
                    <div
                      key={project.id}
                      aria-hidden={!isActive}
                      className={cn(
                        "project-preview-layer absolute inset-0",
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-1 opacity-0"
                      )}
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1023px) 1px, 380px"
                        className="object-cover"
                      />
                    </div>
                  );
                })}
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
              className="project-row grid grid-cols-1 gap-4 px-2 py-8 sm:grid-cols-12 sm:gap-6 sm:px-3"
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
                    {project.role} · {project.organization}
                  </span>
                </div>

                <p className="type-small mt-2.5 line-clamp-2 text-muted-foreground">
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
                  <Link
                    href={project.detailsHref}
                    aria-label={`Read case study: ${project.title}`}
                    className="link-underline min-h-11 py-2 text-sm font-medium text-primary"
                  >
                    <span>Case study</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub (opens in a new tab)`}
                    className="link-underline min-h-11 py-2 text-sm font-medium text-foreground hover:text-primary"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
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
