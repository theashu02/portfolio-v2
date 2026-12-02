export type ColdCardTone = "sky" | "teal" | "indigo" | "blue";

export type ProjectCategory =
  | "All"
  | "Distributed Systems"
  | "AI & RAG"
  | "Frontend & Enterprise";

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
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  impactMetric: string;
  image: string;
  imageAlt: string;
  techBadges: string[];
  detailsHref: string;
  githubUrl: string;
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
    resumeUrl: string;
    email: string;
    phone: string;
    phoneHref: string;
    location: string;
    availability: string;
    githubHandle: string;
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
    phone: string;
    phoneHref: string;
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
 * Portfolio content sourced from Ashutosh Chauhan's resume.
 * [TODO: domain] Replace canonicalUrl with your live production domain before deploying.
 * [TODO: resume] Add your hosted resume PDF URL (or place resume.pdf in /public and set "/resume.pdf").
 */
export const portfolioData: PortfolioData = {
  site: {
    name: "Ashutosh Chauhan",
    monogram: "AC",
    role: "Software Engineer — Distributed Systems, Cloud-Native Backend & AI",
    shortTitle: "Ashutosh Chauhan — Software Engineer",
    description:
      "Software Engineer at American Express (ex-GTMVantage) building distributed GCP/AWS backends, customer-facing micro-frontends, and RAG applications in Python, TypeScript, and Go.",
    keywords: [
      "Ashutosh Chauhan",
      "Software Engineer",
      "American Express",
      "GTMVantage",
      "Distributed Systems",
      "Cloud-Native Backend",
      "AI Applications",
      "TypeScript",
      "Python",
      "Golang",
      "Next.js",
      "GCP",
      "AWS",
    ],
    canonicalUrl: "https://ashutoshchauhan.dev",
    // [TODO: replace "/resume" with "/resume.pdf" once you place resume.pdf in /public]
    resumeUrl: "/resume",
    email: "theashuchauhan02@gmail.com",
    phone: "+91-9555986066",
    phoneHref: "tel:+919555986066",
    location: "Gurugram, India",
    availability: "Software Engineer Trainee at American Express",
    githubHandle: "theashu02",
    sameAs: [
      "https://github.com/theashu02",
      "https://linkedin.com/in/theashuchauhan",
    ],
  },
  navigation: {
    links: [
      { label: "Capabilities", href: "#skills" },
      { label: "Achievements", href: "#highlights" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
    ],
    cta: { label: "Contact", href: "#contact" },
  },
  hero: {
    eyebrow: "Software Engineer · Gurugram, India",
    headlineLines: ["Ashutosh Chauhan.", "Distributed systems", "and AI backends."],
    subline:
      "I build distributed cloud backends, enterprise micro-frontends, and RAG pipelines—cutting AWS API response times by 30% and processing 5 GB concurrent uploads.",
    primaryCta: { label: "Selected Work", href: "#projects" },
    secondaryCta: { label: "Contact", href: "#contact" },
    mockup: {
      windowTitle: "gcp-rag-pipeline · one-amex",
      statusLabel: "30% faster APIs · 0.8–1.2s hybrid search",
      image: "/images/hero-workbench.png",
      imageAlt:
        "Telemetry diagram showing AWS API latency reduction, Bun hybrid search latency, and 5 GB GCP ingestion",
      metrics: [
        { label: "AWS API Latency", value: "-30%" },
        { label: "Bun Hybrid Search", value: "0.8–1.2s" },
        { label: "GCP Upload Limit", value: "5 GB / file" },
      ],
    },
  },
  techStack: [
    { name: "TypeScript", category: "Languages", shortCode: "TS" },
    { name: "JavaScript (ES6+)", category: "Languages", shortCode: "JS" },
    { name: "Python", category: "Languages", shortCode: "PY" },
    { name: "Golang", category: "Languages", shortCode: "GO" },
    { name: "C++", category: "Languages", shortCode: "C+" },
    { name: "SQL", category: "Languages", shortCode: "SQ" },

    { name: "Event-Driven Pub/Sub", category: "Systems & APIs", shortCode: "PS" },
    { name: "Microservices", category: "Systems & APIs", shortCode: "MS" },
    { name: "FastAPI", category: "Systems & APIs", shortCode: "FA" },
    { name: "Node.js", category: "Systems & APIs", shortCode: "NJ" },
    { name: "WebSockets", category: "Systems & APIs", shortCode: "WS" },
    { name: "REST APIs", category: "Systems & APIs", shortCode: "RA" },

    { name: "Next.js", category: "Frontend", shortCode: "NX" },
    { name: "React.js", category: "Frontend", shortCode: "RC" },
    { name: "React Native", category: "Frontend", shortCode: "RN" },
    { name: "Micro-Frontends", category: "Frontend", shortCode: "MF" },

    { name: "GCP (Functions, Storage, Pub/Sub)", category: "Cloud & Containers", shortCode: "GC" },
    { name: "AWS (EC2, EKS, ECS)", category: "Cloud & Containers", shortCode: "AW" },
    { name: "Docker", category: "Cloud & Containers", shortCode: "DK" },
    { name: "Kubernetes", category: "Cloud & Containers", shortCode: "K8" },
    { name: "Nginx & PM2", category: "Cloud & Containers", shortCode: "NX" },
    { name: "CI/CD Pipelines", category: "Cloud & Containers", shortCode: "CI" },

    { name: "PostgreSQL", category: "Datastores & Search", shortCode: "PG" },
    { name: "MongoDB", category: "Datastores & Search", shortCode: "MG" },
    { name: "Redis", category: "Datastores & Search", shortCode: "RD" },
    { name: "Pinecone (Vector DB)", category: "Datastores & Search", shortCode: "PC" },

    { name: "OpenSearch / ELK", category: "Observability, Testing & AI", shortCode: "OS" },
    { name: "Jest", category: "Observability, Testing & AI", shortCode: "JT" },
    { name: "RAG & LLM Integration", category: "Observability, Testing & AI", shortCode: "AI" },
    { name: "HLD / LLD", category: "Observability, Testing & AI", shortCode: "HD" },
  ],
  skillsSection: {
    eyebrow: "Capabilities",
    heading: "Backend systems, micro-frontends, and AI pipelines in production.",
    subheading:
      "Delivered across customer-servicing teams at American Express and cloud AI workloads at GTMVantage.",
    cards: [
      {
        id: "distributed-systems",
        title: "Distributed Systems & Messaging",
        description:
          "Event-driven Pub/Sub pipelines, async workers, WebSockets, FastAPI, and Node.js services.",
        linkLabel: "See system work",
        href: "#projects",
        image: "/images/skill-systems.png",
        imageAlt: "Event-driven distributed pipeline across storage, Pub/Sub, and workers",
        tone: "sky",
      },
      {
        id: "frontend-microfrontends",
        title: "Frontend & Micro-Frontends",
        description:
          "Next.js, React.js, React Native, and customer-servicing modules inside One Amex.",
        linkLabel: "See frontend work",
        href: "#projects",
        image: "/images/skill-fullstack.png",
        imageAlt: "Micro-frontend module integrated with REST APIs",
        tone: "teal",
      },
      {
        id: "cloud-observability",
        title: "Cloud, Containers & Observability",
        description:
          "GCP Cloud Functions, AWS EC2/EKS/ECS, Docker, Nginx, PM2, CI/CD, and OpenSearch / ELK.",
        linkLabel: "See experience",
        href: "#experience",
        image: "/images/skill-cloud.png",
        imageAlt: "Multi-environment cloud infrastructure and ELK observability diagram",
        tone: "indigo",
      },
      {
        id: "ai-rag-engineering",
        title: "RAG & LLM Pipelines",
        description:
          "4-stage serverless RAG in Python, PII masking before inference, Pinecone search, and GPT-4o.",
        linkLabel: "See AI work",
        href: "#projects",
        image: "/images/skill-design.png",
        imageAlt: "Four-stage serverless RAG pipeline and Pinecone vector search",
        tone: "blue",
      },
    ],
  },
  highlightsSection: {
    eyebrow: "Achievements",
    heading: "Ranked top 0.4% to 3.9% across coding and ML benchmarks.",
    subheading:
      "Verified standings in national programming contests, ML challenges, and open source.",
    cards: [
      {
        id: "codevita-gfg",
        eyebrow: "Global Contests",
        statOrTitle: "Rank 64 · AIR 14",
        title: "TCS CodeVita S12 & GFG Job-a-thon",
        description:
          "Global Rank 64 among 537,000+ participants in TCS CodeVita S12 and AIR 14 among 10,000+ in GFG Job-a-thon.",
        linkLabel: "View education & honors",
        href: "#experience",
        image: "/images/highlight-scale.png",
        imageAlt: "Global percentile benchmark chart for TCS CodeVita Rank 64",
        tone: "blue",
      },
      {
        id: "amazon-hacktoberfest",
        eyebrow: "ML & Open Source",
        statOrTitle: "Rank 105 · Top 0.4%",
        title: "Amazon ML Challenge & Hacktoberfest 2024",
        description:
          "Rank 105 out of 12,000+ (top 0.84%) in Amazon ML Challenge 2024 and top 0.4% globally in Hacktoberfest 2024.",
        linkLabel: "View GitHub & work",
        href: "#projects",
        image: "/images/highlight-oss.png",
        imageAlt: "Open-source contribution graph and ML ranking visual",
        tone: "teal",
      },
      {
        id: "cp-ratings",
        eyebrow: "Competitive Ratings",
        statOrTitle: "1926 Knight",
        title: "LeetCode Knight · CodeChef 3-Star · Codeforces Pupil",
        description:
          "LeetCode Knight (1926 rating, top 3.9%), CodeChef 3-star (peak 1631), and Codeforces Pupil (peak 1345).",
        linkLabel: "View engineering metrics",
        href: "#about",
        image: "/images/highlight-cert.png",
        imageAlt: "Competitive programming rating summary for LeetCode Knight 1926",
        tone: "indigo",
      },
    ],
  },
  aboutSection: {
    eyebrow: "About",
    heading: "Full-stack execution backed by systems design.",
    bio: [
      "I work across frontend and backend systems—building customer-servicing micro-frontends and OpenSearch/ELK observability at American Express after engineering distributed GCP and AWS AI pipelines at GTMVantage.",
      "With experience across HLD, LLD, and production debugging, my work focuses on measurable latency, throughput, and reliability gains across TypeScript, Python, and cloud infrastructure.",
    ],
    image: "/images/about-workspace.png",
    imageAlt: "Architecture diagram covering GCP ingestion, RAG stages, and OpenSearch",
    imageCaption: "Production delivery across GCP, AWS, and One Amex.",
    stats: [
      {
        id: "latency",
        value: 30,
        suffix: "%",
        label: "API Latency Reduction",
        detail: "Database query and AWS EC2/Nginx/PM2 tuning at GTMVantage",
      },
      {
        id: "upload",
        value: 5,
        suffix: " GB",
        label: "Max Concurrent Upload",
        detail: "Across TSV, JSON, PPTX, CSV, PDF, and DOCX on GCP",
      },
      {
        id: "leetcode",
        value: 1926,
        suffix: "",
        label: "LeetCode Knight Rating",
        detail: "Top 3.9% globally · CodeChef 1631 · Codeforces 1345",
      },
      {
        id: "codevita",
        value: 64,
        prefix: "#",
        suffix: "",
        label: "TCS CodeVita S12 Rank",
        detail: "Global rank out of 537,000+ participants",
      },
    ],
  },
  projectsSection: {
    eyebrow: "Selected Work",
    heading: "Production systems and hackathon builds.",
    subheading:
      "Filter by domain to inspect architecture, stack, role, and outcomes.",
    categories: [
      "All",
      "Distributed Systems",
      "AI & RAG",
      "Frontend & Enterprise",
    ],
    items: [
      {
        id: "gcp-ingestion-rag",
        title: "5 GB Event-Driven Ingestion & 4-Stage RAG",
        role: "Backend & Cloud Architect",
        organization: "GTMVantage (Xscale Global)",
        category: "Distributed Systems",
        description:
          "Processed concurrent 5 GB uploads across 6 formats via GCP Pub/Sub into a 4-stage Python RAG pipeline.",
        impactMetric: "5 GB · 4-stage RAG",
        image: "/images/project-pulse.png",
        imageAlt: "Distributed GCP ingestion pipeline and serverless RAG stages",
        techBadges: ["Python", "GCP Cloud Functions", "Pub/Sub", "Cloud Storage"],
        detailsHref: "/work/gcp-ingestion-rag",
        githubUrl: "https://github.com/theashu02",
        tone: "sky",
      },
      {
        id: "bun-hybrid-search",
        title: "Bun Hybrid Search & Cold-Start Warm-Up",
        role: "Systems Engineer",
        organization: "GTMVantage (Xscale Global)",
        category: "AI & RAG",
        description:
          "Cut hybrid search query latency to 0.8–1.2 seconds on Bun with a 3-component OpenAI and Pinecone warm-up.",
        impactMetric: "0.8–1.2s latency",
        image: "/images/project-vaultkit.png",
        imageAlt: "TypeScript Bun hybrid search engine and warm-up pipeline",
        techBadges: ["TypeScript", "Bun", "Pinecone", "OpenAI"],
        detailsHref: "/work/bun-hybrid-search",
        githubUrl: "https://github.com/theashu02",
        tone: "teal",
      },
      {
        id: "amex-doc-recommender",
        title: "PII-Safe AI Document Recommendation Engine",
        role: "Hackathon Engineer",
        organization: "American Express · 48h Hackathon",
        category: "AI & RAG",
        description:
          "Scored uploaded files against historical Amex records in 48 hours with automated PII masking before LLM inference.",
        impactMetric: "48h · PII masked",
        image: "/images/project-edgegrid.png",
        imageAlt: "Document recommendation and PII masking pipeline",
        techBadges: ["Python", "LLMs", "PII Masking", "REST APIs"],
        detailsHref: "/work/amex-doc-recommender",
        githubUrl: "https://github.com/theashu02",
        tone: "indigo",
      },
      {
        id: "one-amex-microfrontend",
        title: "One Amex Micro-Frontends & Disputes PoC",
        role: "Software Engineer Trainee",
        organization: "American Express",
        category: "Frontend & Enterprise",
        description:
          "Shipped ISP Billing Enquiry Offline, 5 ISP Root modules, OpenSearch/ELK logging, and a Pega React SDK Disputes PoC.",
        impactMetric: "5 modules · ELK",
        image: "/images/project-strata.png",
        imageAlt: "Enterprise micro-frontend modules and OpenSearch observability",
        techBadges: ["React.js", "Micro-Frontends", "Pega React SDK", "OpenSearch / ELK"],
        detailsHref: "/work/one-amex-microfrontend",
        githubUrl: "https://github.com/theashu02",
        tone: "blue",
      },
      {
        id: "unified-crm-gpt4o",
        title: "Unified Zoho & HubSpot CRM Prediction Dashboard",
        role: "Full-Stack Developer",
        organization: "GTMVantage (Xscale Global)",
        category: "Frontend & Enterprise",
        description:
          "Unified Zoho and HubSpot CRM data with Recharts, GPT-4o prediction filtering, and AWS tuning—cutting API latency 30%.",
        impactMetric: "-30% API latency",
        image: "/images/project-pulse.png",
        imageAlt: "Unified Zoho and HubSpot CRM dashboard with GPT-4o filtering",
        techBadges: ["React.js", "Recharts", "GPT-4o", "AWS EC2 / PM2"],
        detailsHref: "/work/unified-crm-gpt4o",
        githubUrl: "https://github.com/theashu02",
        tone: "sky",
      },
    ],
  },
  experienceSection: {
    eyebrow: "Experience & Education",
    heading: "Production delivery at American Express and GTMVantage.",
    subheading:
      "Roles, measurable outcomes, B.Tech degree from MMMUT Gorakhpur, and verified contest standings.",
    experiences: [
      {
        id: "american-express",
        role: "Software Engineer Trainee",
        company: "American Express",
        period: "Jan 2026 — Present",
        location: "Gurugram, India",
        summary:
          "Customer-servicing micro-frontends, centralized observability, and internal AI prototypes in the One Amex ecosystem.",
        wins: [
          "Implemented structured OpenSearch and ELK logging across child modules to capture API activity, errors, and user actions — [TODO: metric, e.g. MTTR reduction].",
          "Built and configured the ISP Billing Enquiry Offline micro-frontend with E2, E2SL, and DEV CI/CD pipelines, and contributed to 5 ISP Root fraud and dispute modules plus 2 Confluence API guides.",
          "Built a PII-masked LLM document recommendation engine in a 48-hour hackathon and developed a Global Disputes Management PoC using Pega React SDK — [TODO: metric, e.g. accuracy or time saved].",
        ],
      },
      {
        id: "gtmvantage",
        role: "Software Developer",
        company: "GTMVantage (Xscale Global)",
        period: "Feb 2025 — Jan 2026",
        location: "New Delhi, India",
        summary:
          "Distributed GCP document ingestion, low-latency TypeScript hybrid search, AWS infrastructure, and CRM analytics.",
        wins: [
          "Built an event-driven ingestion pipeline on Google Cloud Storage, Pub/Sub, and Cloud Functions supporting concurrent 5 GB uploads across 6 formats into a 4-stage Python serverless RAG pipeline.",
          "Built and tuned AWS infrastructure (EC2, Nginx, PM2) and database queries with CI/CD pipelines, reducing API latency by 30%.",
          "Implemented a TypeScript hybrid search service on Bun cutting query latency to 0.8–1.2 seconds, paired with a 3-component warm-up and a Zoho/HubSpot GPT-4o CRM dashboard — [TODO: metric, e.g. cold-start reduction %].",
        ],
      },
    ],
    education: [
      {
        id: "mmmut",
        degree: "B.Tech, Electronics and Communication Engineering",
        institution: "Madan Mohan Malaviya University of Technology",
        period: "Nov 2021 — May 2025",
        location: "Gorakhpur, India",
        summary:
          "Core focus on Data Structures & Algorithms, OOP, High-Level Design (HLD), Low-Level Design (LLD), and SDLC.",
        highlights: [
          "Completed B.Tech in May 2025 while working full-time in production software engineering from Feb 2025.",
          "Applied DSA and systems design to achieve LeetCode Knight (1926) and TCS CodeVita Global Rank 64.",
        ],
      },
      {
        id: "achievements-profile",
        degree: "Contests, Hackathons & Open Source",
        institution: "Verified Benchmarks",
        period: "2024 — 2025",
        location: "Global & National",
        summary:
          "Top-percentile results across competitive programming, ML challenges, and open-source contributions.",
        highlights: [
          "TCS CodeVita S12: Global Rank 64 / 537,000+ · GFG Job-a-thon: AIR 14 / 10,000+.",
          "Amazon ML Challenge 2024: Rank 105 / 12,000+ (top 0.84%) · Hacktoberfest 2024: Top 0.4% globally.",
          "LeetCode Knight (1926, top 3.9%) · CodeChef 3-star (1631) · Codeforces Pupil (1345).",
        ],
      },
    ],
    statsStrip: [
      {
        id: "gfg",
        value: "AIR 14",
        label: "GFG Job-a-thon",
        detail: "Among 10,000+ participants",
      },
      {
        id: "codevita",
        value: "Rank 64",
        label: "TCS CodeVita S12",
        detail: "Among 537,000+ global participants",
      },
      {
        id: "amazon-ml",
        value: "Top 0.84%",
        label: "Amazon ML Challenge",
        detail: "Rank 105 out of 12,000+ teams",
      },
      {
        id: "hacktoberfest",
        value: "Top 0.4%",
        label: "Hacktoberfest 2024",
        detail: "Global open-source percentile",
      },
    ],
  },
  contactSection: {
    eyebrow: "Contact",
    heading: "Let's build something together.",
    subline:
      "Reach out regarding backend, distributed systems, or full-stack software engineering roles.",
    email: "theashuchauhan02@gmail.com",
    phone: "+91-9555986066",
    phoneHref: "tel:+919555986066",
    responseWindow: "Gurugram, India · Open to direct inquiries",
    locationNote: "Gurugram, India · +91-9555986066",
  },
  footer: {
    tagline:
      "Software Engineer building distributed backends, micro-frontends, and production RAG pipelines.",
    columns: [
      {
        heading: "Navigate",
        links: [
          { label: "Home", href: "#top" },
          { label: "Capabilities", href: "#skills" },
          { label: "Achievements", href: "#highlights" },
          { label: "About", href: "#about" },
          { label: "Experience", href: "#experience" },
        ],
      },
      {
        heading: "Projects",
        links: [
          { label: "5 GB GCP Ingestion & RAG", href: "/work/gcp-ingestion-rag" },
          { label: "Bun Hybrid Search", href: "/work/bun-hybrid-search" },
          { label: "PII-Safe AI Recommender", href: "/work/amex-doc-recommender" },
          { label: "One Amex Micro-Frontends", href: "/work/one-amex-microfrontend" },
        ],
      },
      {
        heading: "Profiles",
        links: [
          {
            label: "GitHub (theashu02)",
            href: "https://github.com/theashu02",
            external: true,
          },
          {
            label: "LinkedIn (theashuchauhan)",
            href: "https://linkedin.com/in/theashuchauhan",
            external: true,
          },
        ],
      },
      {
        heading: "Contact",
        links: [
          { label: "Send a Message", href: "#contact" },
          {
            label: "theashuchauhan02@gmail.com",
            href: "mailto:theashuchauhan02@gmail.com",
          },
          { label: "+91-9555986066", href: "tel:+919555986066" },
        ],
      },
    ],
    copyright: "© 2026 Ashutosh Chauhan.",
  },
};
