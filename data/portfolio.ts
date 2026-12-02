export type ColdCardTone = "sky" | "teal" | "indigo" | "blue";

export type ProjectCategory = "All" | "Full-Stack" | "Systems" | "Open Source";

export interface NavItem {
  label: string;
  href: string;
}

export interface TechStackItem {
  name: string;
  category: string;
  shortCode: string;
}

export interface SkillCardItem {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  tone: ColdCardTone;
}

export interface HighlightCardItem {
  id: string;
  eyebrow: string;
  statOrTitle: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  tone: ColdCardTone;
}

export interface StatCounterItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  impactMetric: string;
  image: string;
  imageAlt: string;
  techBadges: string[];
  githubUrl: string;
  liveUrl: string;
  tone: ColdCardTone;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  wins: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CredentialStatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

export interface PortfolioData {
  site: {
    name: string;
    monogram: string;
    role: string;
    shortTitle: string;
    description: string;
    keywords: string[];
    canonicalUrl: string;
    email: string;
    location: string;
    availability: string;
    sameAs: string[];
  };
  navigation: {
    links: NavItem[];
    cta: NavItem;
  };
  hero: {
    eyebrow: string;
    headlineLines: string[];
    subline: string;
    primaryCta: NavItem;
    secondaryCta: NavItem;
    mockup: {
      windowTitle: string;
      statusLabel: string;
      projectLabel: string;
      image: string;
      imageAlt: string;
      metrics: { label: string; value: string }[];
    };
  };
  techStack: TechStackItem[];
  skillsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cards: SkillCardItem[];
  };
  highlightsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cards: HighlightCardItem[];
  };
  aboutSection: {
    eyebrow: string;
    heading: string;
    bio: string[];
    image: string;
    imageAlt: string;
    imageCaption: string;
    stats: StatCounterItem[];
  };
  projectsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: ProjectCategory[];
    items: ProjectItem[];
  };
  experienceSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    experiences: ExperienceItem[];
    education: EducationItem[];
    statsStrip: CredentialStatItem[];
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    subline: string;
    email: string;
    responseWindow: string;
    locationNote: string;
  };
  footer: {
    tagline: string;
    columns: FooterColumn[];
    copyright: string;
  };
}

/**
 * Central portfolio content configuration.
 * Replace any placeholder values here to customize the entire site.
 */
export const portfolioData: PortfolioData = {
  site: {
    name: "Alex Rivera",
    monogram: "AR",
    role: "Senior Software Engineer",
    shortTitle: "Alex Rivera — Senior Software Engineer",
    description:
      "Senior Software Engineer building resilient distributed systems, high-throughput web platforms, and accessible developer tools with TypeScript, Next.js, Go, and Cloud infrastructure.",
    keywords: [
      "Alex Rivera",
      "Software Engineer",
      "Senior Full-Stack Engineer",
      "Systems Architecture",
      "Next.js",
      "TypeScript",
      "Distributed Systems",
      "Cloud Engineering",
    ],
    canonicalUrl: "https://alexrivera.dev",
    email: "hello@alexrivera.dev",
    location: "San Francisco, CA (Remote-friendly)",
    availability: "Open to Staff / Senior Software Engineering roles & select advisory",
    sameAs: [
      "https://github.com/alexrivera-dev",
      "https://linkedin.com/in/alexrivera-dev",
      "https://x.com/alexrivera_dev",
    ],
  },
  navigation: {
    links: [
      { label: "Capabilities", href: "#skills" },
      { label: "Highlights", href: "#highlights" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
    ],
    cta: { label: "Hire Me", href: "#contact" },
  },
  hero: {
    eyebrow: "Senior Software Engineer · Systems & Product",
    headlineLines: ["Alex Rivera.", "Software that", "scales cleanly."],
    subline:
      "I architect low-latency backends, resilient web applications, and crisp developer tooling built for real-world scale.",
    primaryCta: { label: "Explore Projects", href: "#projects" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
    mockup: {
      windowTitle: "pulse-telemetry.alexrivera.dev",
      statusLabel: "99.98% uptime · 18ms p95",
      projectLabel: "Featured Workbench — Pulse Observability",
      image: "/images/hero-workbench.png",
      imageAlt:
        "Pulse distributed observability workbench showing live latency metrics, service topology, and deployment stream",
      metrics: [
        { label: "Throughput", value: "42k req/s" },
        { label: "P95 Latency", value: "18.4 ms" },
        { label: "Deploy Cadence", value: "14 / day" },
      ],
    },
  },
  techStack: [
    { name: "TypeScript", category: "Language", shortCode: "TS" },
    { name: "Next.js", category: "Framework", shortCode: "NX" },
    { name: "React", category: "UI", shortCode: "RC" },
    { name: "Go", category: "Systems", shortCode: "GO" },
    { name: "PostgreSQL", category: "Data", shortCode: "PG" },
    { name: "Redis", category: "Cache", shortCode: "RD" },
    { name: "Kubernetes", category: "Orchestration", shortCode: "K8" },
    { name: "Terraform", category: "IaC", shortCode: "TF" },
    { name: "AWS", category: "Cloud", shortCode: "AW" },
    { name: "Docker", category: "Containers", shortCode: "DK" },
    { name: "GraphQL", category: "API", shortCode: "GQ" },
    { name: "Tailwind CSS", category: "Styling", shortCode: "TW" },
    { name: "Node.js", category: "Runtime", shortCode: "NJ" },
    { name: "OpenTelemetry", category: "Observability", shortCode: "OT" },
  ],
  skillsSection: {
    eyebrow: "Core Engineering",
    heading: "Built for speed, clarity, and reliability.",
    subheading:
      "Four core disciplines covering the full lifecycle from distributed backend architecture to pixel-accurate interfaces.",
    cards: [
      {
        id: "systems-architecture",
        title: "Distributed Systems",
        description:
          "Event-driven APIs, queues, and fault-tolerant data pipelines in Go and TypeScript.",
        linkLabel: "See system projects",
        href: "#projects",
        image: "/images/skill-systems.png",
        imageAlt: "Diagram of distributed service nodes connected with resilient message queues",
        tone: "sky",
      },
      {
        id: "fullstack-engineering",
        title: "Full-Stack Product",
        description:
          "End-to-end Next.js applications with strict type contracts, caching, and zero layout shift.",
        linkLabel: "Explore web apps",
        href: "#projects",
        image: "/images/skill-fullstack.png",
        imageAlt: "Layered full-stack web application interface and API response blocks",
        tone: "teal",
      },
      {
        id: "cloud-infrastructure",
        title: "Cloud & DevOps",
        description:
          "Automated Kubernetes deployments, Terraform modules, and zero-downtime CI/CD.",
        linkLabel: "View track record",
        href: "#experience",
        image: "/images/skill-cloud.png",
        imageAlt: "Multi-region cloud cluster nodes and automated deployment control cards",
        tone: "indigo",
      },
      {
        id: "design-systems",
        title: "Design Systems",
        description:
          "Accessible WCAG AA component libraries, design tokens, and restrained product motion.",
        linkLabel: "Inspect UI craft",
        href: "#projects",
        image: "/images/skill-design.png",
        imageAlt: "Modular design token grid showing buttons, cards, and typographic scales",
        tone: "blue",
      },
    ],
  },
  highlightsSection: {
    eyebrow: "Impact & Recognition",
    heading: "Proven delivery across scale, open source, and architecture.",
    subheading:
      "Selected milestones that reflect how I ship dependable software and elevate engineering teams.",
    cards: [
      {
        id: "featured-achievement",
        eyebrow: "Featured Achievement",
        statOrTitle: "64% Latency Cut",
        title: "Checkout & Ledger Pipeline Re-Architecture",
        description:
          "Redesigned a multi-region payment ingestion pipeline serving 18M+ monthly events, cutting p99 latency from 410ms to 145ms.",
        linkLabel: "Read case details",
        href: "#experience",
        image: "/images/highlight-scale.png",
        imageAlt: "Throughput and latency improvement bar chart in cold navy and cyan",
        tone: "blue",
      },
      {
        id: "open-source",
        eyebrow: "Open Source",
        statOrTitle: "2.4k+ Stars",
        title: "VaultKit Typed Config & Edge SDK",
        description:
          "Maintainer of a zero-dependency TypeScript schema and edge secret-validation toolkit used across 1,200+ production repos.",
        linkLabel: "View open-source work",
        href: "#projects",
        image: "/images/highlight-oss.png",
        imageAlt: "Connected node graph representing open-source package modules and releases",
        tone: "teal",
      },
      {
        id: "certification",
        eyebrow: "Cloud Certification",
        statOrTitle: "AWS + CKA",
        title: "Certified Solutions Architect & Kubernetes Admin",
        description:
          "Verified production expertise in multi-account AWS security, VPC isolation, and highly available Kubernetes clusters.",
        linkLabel: "View credentials",
        href: "#experience",
        image: "/images/highlight-cert.png",
        imageAlt: "Cloud architecture certification badge and verified checklist visual",
        tone: "indigo",
      },
    ],
  },
  aboutSection: {
    eyebrow: "About & Numbers",
    heading: "Engineering depth paired with product judgment.",
    bio: [
      "Over the past seven years, I have helped startups and high-growth engineering organizations move from brittle monoliths to observable, high-throughput platforms without sacrificing shipping velocity.",
      "I care deeply about the details users feel every day—sub-second page loads, predictable state transitions, clean error recovery, and codebases that new teammates can understand in an afternoon.",
    ],
    image: "/images/about-workspace.png",
    imageAlt:
      "Modular engineering workspace dashboard displaying deployment health, architecture modules, and test coverage",
    imageCaption: "Production telemetry & release discipline across every stack layer.",
    stats: [
      {
        id: "years",
        value: 7,
        suffix: "+",
        label: "Years of Experience",
        detail: "Building production web & cloud systems",
      },
      {
        id: "projects",
        value: 48,
        suffix: "+",
        label: "Projects Shipped",
        detail: "From greenfield MVPs to enterprise scale",
      },
      {
        id: "technologies",
        value: 32,
        suffix: "",
        label: "Core Technologies",
        detail: "Across TypeScript, Go, cloud, and data",
      },
      {
        id: "opensource",
        value: 1400,
        suffix: "+",
        label: "OSS Contributions",
        detail: "Commits, PRs, and maintained packages",
      },
    ],
  },
  projectsSection: {
    eyebrow: "Selected Work",
    heading: "Systems & products shipped to production.",
    subheading:
      "Filter by discipline to inspect architecture trade-offs, live demos, and source repositories.",
    categories: ["All", "Full-Stack", "Systems", "Open Source"],
    items: [
      {
        id: "pulse-observability",
        title: "Pulse Observability",
        category: "Systems",
        description:
          "Real-time distributed tracing and OpenTelemetry ingestion workbench capable of indexing 40,000+ spans per second with sub-20ms query filtering.",
        impactMetric: "42k spans/sec · 18ms p95",
        image: "/images/project-pulse.png",
        imageAlt: "Pulse Observability analytics dashboard with real-time latency bars",
        techBadges: ["Go", "Next.js", "ClickHouse", "OpenTelemetry", "Kafka"],
        githubUrl: "https://github.com/alexrivera-dev/pulse-observability",
        liveUrl: "https://pulse-demo.alexrivera.dev",
        tone: "sky",
      },
      {
        id: "vaultkit-sdk",
        title: "VaultKit SDK",
        category: "Open Source",
        description:
          "Zero-dependency TypeScript environment and runtime contract validator for edge runtimes, featuring static key inference and CI diff checks.",
        impactMetric: "2.4k GitHub stars · 90k/mo npm",
        image: "/images/project-vaultkit.png",
        imageAlt: "VaultKit CLI and TypeScript validation documentation preview",
        techBadges: ["TypeScript", "Zod", "Edge Runtime", "Vitest"],
        githubUrl: "https://github.com/alexrivera-dev/vaultkit",
        liveUrl: "https://vaultkit.alexrivera.dev",
        tone: "teal",
      },
      {
        id: "edgegrid-control",
        title: "EdgeGrid Control Plane",
        category: "Full-Stack",
        description:
          "Multi-region deployment orchestrator and traffic-routing console for containerized workloads, complete with instant rollback snapshots and audit logs.",
        impactMetric: "99.98% SLA · 12 regions",
        image: "/images/project-edgegrid.png",
        imageAlt: "EdgeGrid multi-region deployment control plane interface",
        techBadges: ["Next.js", "PostgreSQL", "Kubernetes", "Terraform", "Tailwind"],
        githubUrl: "https://github.com/alexrivera-dev/edgegrid",
        liveUrl: "https://edgegrid.alexrivera.dev",
        tone: "indigo",
      },
      {
        id: "strata-ui-engine",
        title: "Strata Design Engine",
        category: "Full-Stack",
        description:
          "WCAG AA compliant component foundation and multi-theme token compiler built with React 19, Base UI primitives, and automated visual regression tests.",
        impactMetric: "100 Lighthouse A11y · 48 primitives",
        image: "/images/project-strata.png",
        imageAlt: "Strata Design Engine token matrix and accessible component showcase",
        techBadges: ["React 19", "TypeScript", "shadcn/ui", "Motion", "Playwright"],
        githubUrl: "https://github.com/alexrivera-dev/strata-ui",
        liveUrl: "https://strata.alexrivera.dev",
        tone: "blue",
      },
    ],
  },
  experienceSection: {
    eyebrow: "Track Record & Credentials",
    heading: "Security-minded execution from architecture to release.",
    subheading:
      "Seven years leading high-reliability engineering initiatives across fintech, developer infrastructure, and SaaS platforms.",
    experiences: [
      {
        id: "northstar-cloud",
        role: "Senior Software Engineer, Platform",
        company: "Northstar Cloud Systems",
        period: "2023 — Present",
        location: "San Francisco, CA",
        summary:
          "Technical lead for the core developer control plane and distributed billing ingestion pipeline serving 4,500+ enterprise teams.",
        wins: [
          "Re-architected event ingestion in Go + Kafka, reducing p99 processing latency by 64% under peak traffic.",
          "Led migration to Next.js App Router with streaming RSC, improving Core Web Vitals LCP from 2.9s to 1.1s.",
          "Established zero-trust service boundaries, automated RBAC audits, and SOC 2 compliance telemetry.",
        ],
      },
      {
        id: "kestrel-fintech",
        role: "Software Engineer II",
        company: "Kestrel Financial",
        period: "2021 — 2023",
        location: "Remote",
        summary:
          "Owned full-stack ledger dashboards, idempotent webhook delivery, and real-time reconciliation tooling.",
        wins: [
          "Built idempotent webhook dispatcher sustaining 99.99% delivery reliability across 18M+ monthly transactions.",
          "Designed an internal TypeScript SDK and design system adopted by 6 product squads.",
          "Cut CI test suite duration from 24 minutes to 5 minutes via parallelized integration containers.",
        ],
      },
      {
        id: "verve-labs",
        role: "Full-Stack Software Engineer",
        company: "Verve Digital Labs",
        period: "2019 — 2021",
        location: "Austin, TX",
        summary:
          "Delivered high-traffic B2B analytics portals, GraphQL API gateways, and automated observability dashboards.",
        wins: [
          "Shipped real-time Postgres + Redis query caching layer that cut database CPU utilization by 48%.",
          "Implemented strict WCAG AA accessibility standards across customer-facing workflows.",
        ],
      },
    ],
    education: [
      {
        id: "ut-austin",
        degree: "B.S. in Computer Science",
        institution: "University of Texas at Austin",
        period: "2015 — 2019",
        location: "Austin, TX",
        summary:
          "Focused on distributed systems, compilers, operating systems, and human-computer interaction.",
        highlights: [
          "Graduated with Honors · GPA 3.87 / 4.0",
          "Undergraduate Systems Lab Teaching Assistant for Operating Systems & Networking",
        ],
      },
      {
        id: "cloud-certs",
        degree: "Cloud & Infrastructure Certifications",
        institution: "AWS & Cloud Native Computing Foundation",
        period: "2022 — 2025",
        location: "Verified Credentials",
        summary:
          "Ongoing verification in cloud security architecture, Kubernetes operations, and zero-downtime delivery.",
        highlights: [
          "AWS Certified Solutions Architect — Associate",
          "Certified Kubernetes Administrator (CKA)",
        ],
      },
    ],
    statsStrip: [
      {
        id: "sla",
        value: "99.98%",
        label: "Production Uptime",
        detail: "Across multi-region APIs & web platforms",
      },
      {
        id: "latency",
        value: "<20ms",
        label: "P95 Edge Response",
        detail: "Measured across cached RSC & Go services",
      },
      {
        id: "aws",
        value: "AWS SAA",
        label: "Certified Architect",
        detail: "Security, VPC & resilience verified",
      },
      {
        id: "cka",
        value: "CKA",
        label: "Kubernetes Admin",
        detail: "CNCF production cluster operations",
      },
    ],
  },
  contactSection: {
    eyebrow: "Start a Conversation",
    heading: "Let's build something together.",
    subline:
      "Hiring for a Senior or Staff Software Engineering team, or need architectural help shipping a critical product? Drop a note below.",
    email: "hello@alexrivera.dev",
    responseWindow: "Usually replies within 24 hours",
    locationNote: "Based in San Francisco · Available globally",
  },
  footer: {
    tagline:
      "Senior Software Engineer crafting resilient systems, clean interfaces, and dependable developer tools.",
    columns: [
      {
        heading: "Navigate",
        links: [
          { label: "Home", href: "#top" },
          { label: "Capabilities", href: "#skills" },
          { label: "Highlights", href: "#highlights" },
          { label: "About & Stats", href: "#about" },
          { label: "Experience", href: "#experience" },
        ],
      },
      {
        heading: "Projects",
        links: [
          { label: "Pulse Observability", href: "#projects" },
          { label: "VaultKit SDK", href: "#projects" },
          { label: "EdgeGrid Control Plane", href: "#projects" },
          { label: "Strata Design Engine", href: "#projects" },
        ],
      },
      {
        heading: "Social",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/alexrivera-dev",
            external: true,
          },
          {
            label: "LinkedIn",
            href: "https://linkedin.com/in/alexrivera-dev",
            external: true,
          },
          {
            label: "X / Twitter",
            href: "https://x.com/alexrivera_dev",
            external: true,
          },
        ],
      },
      {
        heading: "Contact",
        links: [
          { label: "Send a Message", href: "#contact" },
          { label: "hello@alexrivera.dev", href: "mailto:hello@alexrivera.dev" },
          { label: "San Francisco, CA", href: "#contact" },
        ],
      },
    ],
    copyright: "© 2026 Alex Rivera. Built with Next.js, Tailwind CSS, and shadcn/ui.",
  },
};
