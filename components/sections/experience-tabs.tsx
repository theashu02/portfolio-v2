"use client";

import { CheckCircle2, GraduationCap, Briefcase } from "lucide-react";
import type { EducationItem, ExperienceItem } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ExperienceTabs({
  experiences,
  education,
}: {
  experiences: ExperienceItem[];
  education: EducationItem[];
}) {
  return (
    <Tabs defaultValue="experience" className="mt-10">
      <TabsList aria-label="Experience and education switcher">
        <TabsTrigger value="experience">
          <Briefcase className="size-4" aria-hidden="true" />
          <span>Experience</span>
        </TabsTrigger>
        <TabsTrigger value="education">
          <GraduationCap className="size-4" aria-hidden="true" />
          <span>Education &amp; Certs</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="experience" className="mt-2">
        <div className="space-y-5">
          {experiences.map((item) => (
            <Card
              key={item.id}
              className="rounded-none border border-border bg-background p-6 sm:p-8"
            >
              <CardHeader className="gap-3 sm:flex sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <CardTitle className="text-xl sm:text-2xl">
                    {item.role}
                  </CardTitle>
                  <CardDescription className="mt-1 font-semibold text-primary dark:text-secondary-accent">
                    {item.company} · {item.location}
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="shrink-0 font-mono">
                  {item.period}
                </Badge>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-text sm:text-base">
                  {item.summary}
                </p>

                <ul className="grid grid-cols-1 gap-2.5 pt-1">
                  {item.wins.map((win) => (
                    <li
                      key={win}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-primary dark:text-secondary-accent"
                        aria-hidden="true"
                      />
                      <span>{win}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="education" className="mt-2">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {education.map((edu) => (
            <Card
              key={edu.id}
              className="rounded-none border border-border bg-background p-6 sm:p-8"
            >
              <CardHeader className="gap-3">
                <Badge variant="secondary" className="w-fit font-mono">
                  {edu.period}
                </Badge>
                <CardTitle className="text-xl sm:text-2xl">
                  {edu.degree}
                </CardTitle>
                <CardDescription className="font-semibold text-primary dark:text-secondary-accent">
                  {edu.institution} · {edu.location}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-text sm:text-base">
                  {edu.summary}
                </p>

                <ul className="space-y-2.5">
                  {edu.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-primary dark:text-secondary-accent"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
