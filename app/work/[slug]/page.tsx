import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  caseStudies,
  getCaseStudyBySlug,
  getNextCaseStudy,
} from "@/data/case-studies";
import { portfolioData } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site-url";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/motion-primitives";
import { ArchitectureDiagram } from "@/components/sections/architecture-diagram";

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: study.title,
    description: study.outcome,
    keywords: [...study.stack, study.organization, portfolioData.site.name],
    alternates: {
      canonical: `/work/${study.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${study.title} | ${portfolioData.site.name}`,
      description: study.outcome,
      url: `${SITE_URL}/work/${study.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | ${portfolioData.site.name}`,
      description: study.outcome,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const nextStudy = getNextCaseStudy(slug);
  const { site } = portfolioData;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: study.title,
    description: study.outcome,
    url: `${SITE_URL}/work/${study.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/work/${study.slug}`,
    },
    keywords: study.stack.join(", "),
    author: {
      "@type": "Person",
      name: site.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: site.name,
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="bg-background">
        {/* 1. Header */}
        <div className="pt-32 pb-16 md:pt-44 md:pb-24">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
            <Link
              href="/#projects"
              className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>All Selected Work</span>
            </Link>

            <p className="type-mono-label mt-6 text-muted-foreground">
              {study.organization}
            </p>

            <h1 className="type-display mt-4 max-w-[18ch] text-foreground">
              {study.title}
            </h1>

            <p className="type-body mt-6 text-muted-foreground">
              {study.outcome}
            </p>

            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-b border-border py-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="type-mono-label text-muted-foreground">Role</dt>
                <dd className="type-small mt-1.5 font-medium text-foreground">
                  {study.role}
                </dd>
              </div>
              <div>
                <dt className="type-mono-label text-muted-foreground">
                  Timeline
                </dt>
                <dd className="type-small mt-1.5 font-medium text-foreground">
                  {study.timeline}
                </dd>
              </div>
              <div>
                <dt className="type-mono-label text-muted-foreground">Stack</dt>
                <dd className="type-small mt-1.5 text-foreground">
                  {study.stack.join(" · ")}
                </dd>
              </div>
              <div>
                <dt className="type-mono-label text-muted-foreground">Links</dt>
                <dd className="mt-1 flex flex-wrap gap-4">
                  {study.links.map((link) => (
                      <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      aria-label={
                        link.external
                          ? `${link.label} (opens in a new tab)`
                          : undefined
                      }
                      className="link-underline inline-flex min-h-11 items-center py-1 text-sm font-medium text-primary"
                    >
                      <span>{link.label}</span>
                      {link.external ? (
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      ) : null}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Two-column editorial body */}
        <div className="border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
              {/* Narrow left meta column */}
              <aside className="lg:col-span-4">
                <div className="space-y-8 lg:sticky lg:top-28">
                  <div>
                    <p className="type-mono-label text-muted-foreground">
                      Case Study Sections
                    </p>
                    <nav aria-label="Case study sections" className="mt-3 flex flex-col border-t border-border">
                      {[
                        { label: "01 / Overview", href: "#overview" },
                        { label: "02 / Role & Decisions", href: "#decisions" },
                        { label: "03 / Architecture", href: "#architecture" },
                        { label: "04 / Results", href: "#results" },
                        { label: "05 / Improve Next", href: "#improve" },
                      ].map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className="inline-flex min-h-11 items-center border-b border-border py-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                          {item.label}
                        </a>
                      ))}
                    </nav>
                  </div>

                  <div>
                    <p className="type-mono-label text-muted-foreground">
                      Technologies
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Wide right content column */}
              <div className="space-y-20 lg:col-span-8">
                {/* 2. Overview */}
                <section id="overview" aria-labelledby="overview-heading">
                  <Reveal>
                    <span className="type-mono-label text-muted-foreground">
                      01 / Overview
                    </span>
                    <h2 id="overview-heading" className="type-h2 mt-3 text-foreground">
                      Problem and context
                    </h2>
                    <div className="mt-6 space-y-5">
                      {study.overview.map((paragraph) => (
                        <p key={paragraph} className="type-body text-foreground">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </Reveal>
                </section>

                {/* 3. Role and decisions */}
                <section
                  id="decisions"
                  aria-labelledby="decisions-heading"
                  className="border-t border-border pt-16"
                >
                  <Reveal>
                    <span className="type-mono-label text-muted-foreground">
                      02 / My Role &amp; Decisions
                    </span>
                    <h2
                      id="decisions-heading"
                      className="type-h2 mt-3 text-foreground"
                    >
                      Key technical decisions and trade-offs
                    </h2>

                    <div className="mt-8 divide-y divide-border border-t border-b border-border">
                      {study.decisions.map((item) => (
                        <div key={item.title} className="py-6">
                          <h3 className="type-h3 text-foreground">
                            {item.title}
                          </h3>
                          <p className="type-body mt-2.5 text-foreground">
                            {item.decision}
                          </p>
                          <p className="type-small mt-3 border-l border-border pl-4 text-muted-foreground">
                            Trade-off: {item.tradeoff}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </section>

                {/* 4. Architecture */}
                <section
                  id="architecture"
                  aria-labelledby="architecture-heading"
                  className="border-t border-border pt-16"
                >
                  <Reveal>
                    <span className="type-mono-label text-muted-foreground">
                      03 / Architecture
                    </span>
                    <h2
                      id="architecture-heading"
                      className="type-h2 mt-3 mb-8 text-foreground"
                    >
                      Components and data flow
                    </h2>

                    <ArchitectureDiagram
                      title={study.title}
                      caption={study.architecture.caption}
                      nodes={study.architecture.nodes}
                      edges={study.architecture.edges}
                    />
                  </Reveal>
                </section>

                {/* 5. Results */}
                <section
                  id="results"
                  aria-labelledby="results-heading"
                  className="border-t border-border pt-16"
                >
                  <Reveal>
                    <span className="type-mono-label text-muted-foreground">
                      04 / Results
                    </span>
                    <h2
                      id="results-heading"
                      className="type-h2 mt-3 text-foreground"
                    >
                      Measured outcomes
                    </h2>

                    <div className="mt-8 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2">
                      {study.results.map((metric) => (
                        <div
                          key={metric.label}
                          className="border-r border-b border-border bg-surface p-6"
                        >
                          <p className="type-h1 font-mono text-primary tabular-nums">
                            {metric.value}
                          </p>
                          <h3 className="type-h3 mt-3 text-foreground">
                            {metric.label}
                          </h3>
                          <p className="type-small mt-1 text-muted-foreground">
                            {metric.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </section>

                {/* 6. What I would improve next */}
                <section
                  id="improve"
                  aria-labelledby="improve-heading"
                  className="border-t border-border pt-16"
                >
                  <Reveal>
                    <span className="type-mono-label text-muted-foreground">
                      05 / Next Iterations
                    </span>
                    <h2
                      id="improve-heading"
                      className="type-h2 mt-3 text-foreground"
                    >
                      What I would improve next
                    </h2>

                    <ul className="mt-6 space-y-3 border-l border-border pl-4">
                      {study.improvementsNext.map((item) => (
                        <li key={item} className="type-body text-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </section>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Next project footer */}
        <section
          aria-label="Next case study"
          className="border-t border-border py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <span className="type-mono-label text-muted-foreground">
                  Next Project
                </span>
              </div>

              <div className="lg:col-span-8">
                <Link
                  href={`/work/${nextStudy.slug}`}
                  className="group block border border-border bg-surface p-6 transition-colors hover:border-primary md:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="type-mono-label text-muted-foreground">
                      {nextStudy.organization}
                    </span>
                    <ArrowRight
                      className="size-5 text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="type-h2 mt-3 text-foreground group-hover:text-primary">
                    {nextStudy.title}
                  </h2>
                  <p className="type-small mt-2 text-muted-foreground">
                    {nextStudy.outcome}
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
