"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Code2 } from "lucide-react";
import { cn } from "cn";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { getToneSurfaceClass } from "@/lib/card-tones";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProjectsGrid({
  categories,
  items,
}: {
  categories: ProjectCategory[];
  items: ProjectItem[];
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? items
      : items.filter((project) => project.category === selectedCategory);

  return (
    <div className="mt-10">
      <Tabs
        value={selectedCategory}
        onValueChange={(value) => setSelectedCategory(value as ProjectCategory)}
      >
        <TabsList aria-label="Filter projects by category">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="card-lift flex h-full flex-col justify-between overflow-hidden rounded-none border border-border bg-card p-6 sm:p-8"
          >
            <div>
              <div
                className={cn(
                  "overflow-hidden rounded-none border p-2.5",
                  getToneSurfaceClass(project.tone)
                )}
              >
                <div className="overflow-hidden rounded-none">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={750}
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="card-media h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{project.category}</Badge>
                  <Badge variant="outline">{project.organization}</Badge>
                </div>
                <span className="font-mono text-xs font-semibold text-primary dark:text-secondary-accent">
                  {project.impactMetric}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-text sm:text-base">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.techBadges.map((tech) => (
                  <Badge key={tech} variant="outline" className="bg-surface-alt">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <a
                href={project.detailsHref}
                className={cn(
                  buttonVariants({ variant: "default", size: "default" }),
                  "pill-cta"
                )}
              >
                <span>Role &amp; Architecture</span>
                <ArrowRight className="pill-arrow size-4" aria-hidden="true" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "pill-cta"
                )}
              >
                <Code2 className="size-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
