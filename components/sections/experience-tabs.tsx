"use client";

import type { EducationItem, ExperienceItem } from "@/data/portfolio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ExperienceTabs({
  experiences,
  education,
}: {
  experiences: ExperienceItem[];
  education: EducationItem[];
}) {
  return (
    <Tabs defaultValue="experience">
      <TabsList aria-label="Experience and education switcher">
        <TabsTrigger value="experience">Experience</TabsTrigger>
        <TabsTrigger value="education">Education &amp; Rankings</TabsTrigger>
      </TabsList>

      <TabsContent value="experience" className="mt-4">
        <div className="divide-y divide-border border-t border-b border-border">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-4">
                <p className="type-mono-label text-primary">{item.period}</p>
                <p className="type-small mt-1.5 text-muted-foreground">
                  {item.location}
                </p>
              </div>

              <div className="sm:col-span-8">
                <h3 className="type-h3 text-foreground">{item.role}</h3>
                <p className="type-small mt-1 font-medium text-foreground">
                  {item.company}
                </p>
                <p className="type-small mt-3 max-w-[60ch] text-muted-foreground">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {item.wins.map((win) => (
                    <li
                      key={win}
                      className="type-small flex items-start gap-3 text-foreground"
                    >
                      <span
                        className="font-mono text-muted-foreground select-none"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{win}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="education" className="mt-4">
        <div className="grid grid-cols-1 divide-y divide-border border-t border-b border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {education.map((edu, index) => (
            <article
              key={edu.id}
              className={index === 0 ? "py-8 md:pr-8" : "py-8 md:pl-8"}
            >
              <p className="type-mono-label text-primary">{edu.period}</p>
              <h3 className="type-h3 mt-2 text-foreground">{edu.degree}</h3>
              <p className="type-small mt-1 font-medium text-foreground">
                {edu.institution} · {edu.location}
              </p>
              <p className="type-small mt-3 text-muted-foreground">
                {edu.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {edu.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="type-small flex items-start gap-3 text-foreground"
                  >
                    <span
                      className="font-mono text-muted-foreground select-none"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
