import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site-url";
import { ResumePrintButton } from "@/components/sections/resume-print-button";

const resumeDescription = `${portfolioData.site.name} — Software Engineer at American Express (ex-GTMVantage). Distributed systems, cloud backends, micro-frontends, and RAG.`;

export const metadata: Metadata = {
  title: "Resume",
  description: resumeDescription,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "profile",
    title: `Resume | ${portfolioData.site.name}`,
    description: resumeDescription,
    url: `${SITE_URL}/resume`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${portfolioData.site.shortTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Resume | ${portfolioData.site.name}`,
    description: resumeDescription,
    images: ["/opengraph-image"],
  },
};

export default function ResumePage() {
  const { site, techStack, experienceSection } = portfolioData;

  const groupedSkills = techStack.reduce<Record<string, string[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item.name);
    return acc;
  }, {});

  return (
    <div className="bg-background pt-32 pb-24 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <ResumePrintButton />
        </div>

        <div className="mt-8 border-t border-border pt-10">
          <p className="type-mono-label text-muted-foreground">{site.location}</p>
          <h1 className="type-h1 mt-3 text-foreground">{site.name}</h1>
          <p className="type-body mt-3 text-muted-foreground">{site.role}</p>

          <div className="mt-6 flex flex-wrap gap-6 border-b border-border pb-8 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="link-underline min-h-11 py-2 font-medium text-primary"
            >
              {site.email}
            </a>
            <a
              href={site.phoneHref}
              className="link-underline min-h-11 py-2 text-foreground hover:text-primary"
            >
              {site.phone}
            </a>
            {site.sameAs.map((url) => {
              const label = url.includes("github") ? "GitHub" : "LinkedIn";
              return (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile (opens in a new tab)`}
                  className="link-underline min-h-11 py-2 text-foreground hover:text-primary"
                >
                  <span>{label}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="type-mono-label text-muted-foreground">
              01 / Experience
            </h2>
          </div>
          <div className="divide-y divide-border border-t border-b border-border lg:col-span-8">
            {experienceSection.experiences.map((exp) => (
              <section key={exp.id} className="py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-h3 text-foreground">
                    {exp.role} · {exp.company}
                  </h3>
                  <span className="type-mono-label text-primary">
                    {exp.period}
                  </span>
                </div>
                <p className="type-small mt-1 text-muted-foreground">
                  {exp.location}
                </p>
                <ul className="mt-4 space-y-2 border-l border-border pl-4">
                  {exp.wins.map((win) => (
                    <li key={win} className="type-small text-foreground">
                      {win}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-border py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="type-mono-label text-muted-foreground">
              02 / Technical Skills
            </h2>
          </div>
          <div className="divide-y divide-border border-t border-b border-border lg:col-span-8">
            {Object.entries(groupedSkills).map(([category, items]) => (
              <div
                key={category}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <h3 className="type-mono-label text-muted-foreground sm:col-span-4">
                  {category}
                </h3>
                <p className="type-small text-foreground sm:col-span-8">
                  {items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-border py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="type-mono-label text-muted-foreground">
              03 / Education &amp; Honors
            </h2>
          </div>
          <div className="divide-y divide-border border-t border-b border-border lg:col-span-8">
            {experienceSection.education.map((edu) => (
              <section key={edu.id} className="py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="type-h3 text-foreground">{edu.degree}</h3>
                  <span className="type-mono-label text-primary">
                    {edu.period}
                  </span>
                </div>
                <p className="type-small mt-1 text-muted-foreground">
                  {edu.institution} · {edu.location}
                </p>
                <ul className="mt-4 space-y-2 border-l border-border pl-4">
                  {edu.highlights.map((item) => (
                    <li key={item} className="type-small text-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
