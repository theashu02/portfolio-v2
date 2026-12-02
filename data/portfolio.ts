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
 * Portfolio data populated from Ashutosh Chauhan's resume.
 * Update canonicalUrl when deploying to your custom domain.
 */
export const portfolioData: PortfolioData = {
  site: {
    name: "Ashutosh Chauhan",
    monogram: "AC",
    role: "Software Engineer · Distributed Systems, Cloud-Native Backend & AI",
    shortTitle: "Ashutosh Chauhan — Software Engineer",
    description:
      "Software Engineer at American Express (ex-GTMVantage) building distributed systems, cloud-native backends, micro-frontends, and serverless RAG/AI applications with Python, TypeScript, Go, GCP, and AWS.",
    keywords: [
      "Ashutosh Chauhan",
      "Software Engineer",
      "American Express",
      "GTMVantage",
      "Distributed Systems",
      "Cloud-Native Backend",
      "AI Applications",
      "Next.js",
      "TypeScript",
      "Python",
      "Golang",
      "GCP",
      "AWS",
      "RAG Pipeline",
    ],
    canonicalUrl: "https://ashutoshchauhan.dev",
    email: "theashuchauhan02@gmail.com",
    phone: "+91-9555986066",
    phoneHref: "tel:+919555986066",
    location: "Gurugram, India",
    availability: "Software Engineer Trainee @ American Express · Gurugram",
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
    cta: { label: "Hire Me", href: "#contact" },
  },
  hero: {
    eyebrow: "Software Engineer · Gurugram, India",
    headlineLines: ["Ashutosh Chauhan.", "Cloud-native systems", "built to scale."],
    subline:
      "I engineer distributed backends, enterprise micro-frontends, and production RAG pipelines across TypeScript, Python, Golang, GCP, and AWS.",
    primaryCta: { label: "Explore Work", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    mockup: {
      windowTitle: "telemetry · gcp-rag-pipeline · one-amex",
      statusLabel: "30% faster APIs · 0.8–1.2s hybrid search",
      image: "/images/hero-workbench.png",
      imageAlt:
        "Distributed observability and RAG pipeline telemetry dashboard displaying latency reductions, hybrid search throughput, and deployment health",
      metrics: [
        { label: "AWS API Latency", value: "-30% Faster" },
        { label: "Bun Hybrid Search", value: "0.8–1.2 sec" },
        { label: "GCP Ingestion Limit", value: "5 GB / file" },
      ],
    },
  },
  techStack: [
    { name: "TypeScript", category: "Language", shortCode: "TS" },
    { name: "Python", category: "AI & Backend", shortCode: "PY" },
    { name: "Golang", category: "Systems", shortCode: "GO" },
    { name: "C++", category: "Algorithms", shortCode: "C+" },
    { name: "Next.js", category: "Frontend", shortCode: "NX" },
    { name: "React.js", category: "Micro-Frontends", shortCode: "RC" },
    { name: "React Native", category: "Mobile", shortCode: "RN" },
    { name: "FastAPI", category: "API", shortCode: "FA" },
    { name: "Node.js", category: "Runtime", shortCode: "NJ" },
    { name: "Bun", category: "Search Runtime", shortCode: "BN" },
    { name: "GCP Pub/Sub", category: "Event-Driven", shortCode: "GC" },
    { name: "AWS EC2 / EKS", category: "Cloud", shortCode: "AW" },
    { name: "Kubernetes", category: "Containers", shortCode: "K8" },
    { name: "PostgreSQL", category: "Datastore", shortCode: "PG" },
    { name: "MongoDB", category: "Datastore", shortCode: "MG" },
    { name: "Redis", category: "Cache", shortCode: "RD" },
    { name: "Pinecone", category: "Vector DB", shortCode: "PC" },
    { name: "OpenSearch / ELK", category: "Observability", shortCode: "OS" },
  ],
  skillsSection: {
    eyebrow: "Technical Capabilities",
    heading: "Full-stack depth from distributed pipelines to micro-frontends.",
    subheading:
      "Built across enterprise servicing ecosystems at American Express and high-throughput AI backends at GTMVantage.",
    cards: [
      {
        id: "distributed-systems",
        title: "Distributed Systems",
        description:
          "Event-driven Pub/Sub architectures, async ingestion pipelines, WebSockets, FastAPI, and Node.js services.",
        linkLabel: "View system builds",
        href: "#projects",
        image: "/images/skill-systems.png",
        imageAlt:
          "Event-driven distributed pipeline connecting storage, Pub/Sub messaging, and async workers",
        tone: "sky",
      },
      {
        id: "frontend-microfrontends",
        title: "Frontend & Micro-Frontends",
        description:
          "Next.js, React.js, React Native, and customer-servicing micro-frontends in the One Amex ecosystem.",
        linkLabel: "Explore UI work",
        href: "#projects",
        image: "/images/skill-fullstack.png",
        imageAlt:
          "Modular micro-frontend architecture integrated with backend REST APIs",
        tone: "teal",
      },
      {
        id: "cloud-observability",
        title: "Cloud & Observability",
        description:
          "GCP Cloud Functions, AWS EC2/EKS/ECS, Docker, Nginx, PM2, CI/CD, and OpenSearch / ELK monitoring.",
        linkLabel: "Inspect track record",
        href: "#experience",
        image: "/images/skill-cloud.png",
        imageAlt:
          "Multi-environment cloud infrastructure, containers, and centralized ELK observability",
        tone: "indigo",
      },
      {
        id: "ai-rag-engineering",
        title: "AI & RAG Pipelines",
        description:
          "4-stage serverless RAG workflows, PII-masked LLM inference, Pinecone vector search, and GPT-4o pipelines.",
        linkLabel: "See AI projects",
        href: "#projects",
        image: "/images/skill-design.png",
        imageAlt:
          "Multi-stage serverless RAG pipeline with embedding warm-up and vector search",
        tone: "blue",
      },
    ],
  },
  highlightsSection: {
    eyebrow: "Achievements & Rankings",
    heading: "Competitive coding rigor meets production engineering.",
    subheading:
      "Recognized in global algorithmic contests, national ML hackathons, and open-source programs.",
    cards: [
      {
        id: "codevita-gfg",
        eyebrow: "Global Contests",
        statOrTitle: "Rank 64 · AIR 14",
        title: "TCS CodeVita S12 & GFG Job-a-thon",
        description:
          "Global Rank 64 among 537,000+ participants in TCS CodeVita S12 and All-India Rank 14 among 10,000+ in GFG Job-a-thon.",
        linkLabel: "See coding profile",
        href: "#experience",
        image: "/images/highlight-scale.png",
        imageAlt:
          "Percentile benchmark chart representing global Rank 64 out of 537,000 participants",
        tone: "blue",
      },
      {
        id: "amazon-hacktoberfest",
        eyebrow: "ML & Open Source",
        statOrTitle: "Top 0.4% OSS",
        title: "Amazon ML Challenge & Hacktoberfest",
        description:
          "Rank 105 / 12,000+ (top 0.84%) in Amazon ML Challenge 2024 and top 0.4% globally in Hacktoberfest 2024.",
        linkLabel: "View GitHub & work",
        href: "#projects",
        image: "/images/highlight-oss.png",
        imageAlt:
          "Open-source contribution graph and machine learning pipeline nodes",
        tone: "teal",
      },
      {
        id: "cp-ratings",
        eyebrow: "Algorithmic Ratings",
        statOrTitle: "1926 Knight",
        title: "LeetCode Knight · CodeChef 3★",
        description:
          "LeetCode Knight (1926 rating, top 3.9%), CodeChef 3-star (1631 peak), and Codeforces Pupil (1345 peak).",
        linkLabel: "Explore engineering depth",
        href: "#about",
        image: "/images/highlight-cert.png",
        imageAlt:
          "Competitive programming rating badge highlighting LeetCode Knight 1926",
        tone: "indigo",
      },
    ],
  },
  aboutSection: {
    eyebrow: "About & Metrics",
    heading: "Turning complex requirements into fast, observable software.",
    bio: [
      "I am a Software Engineer experienced across frontend and backend development—delivering customer-facing micro-frontends and observability at American Express, and building distributed cloud-native AI systems at GTMVantage.",
      "Comfortable across both High-Level Design (HLD) and Low-Level Design (LLD), I focus on measurable reliability: cutting AWS API latency by 30%, scaling 5 GB concurrent Pub/Sub ingestion pipelines, and building PII-safe LLM applications.",
    ],
    image: "/images/about-workspace.png",
    imageAlt:
      "Systems blueprint showing event-driven cloud ingestion, RAG stages, and OpenSearch logging",
    imageCaption:
      "From HLD & LLD to production observability on OpenSearch, ELK, GCP, and AWS.",
    stats: [
      {
        id: "latency",
        value: 30,
        suffix: "%",
        label: "API Latency Reduced",
        detail: "Via AWS EC2, Nginx, PM2 & DB query tuning",
      },
      {
        id: "upload",
        value: 5,
        suffix: " GB",
        label: "Concurrent File Ingestion",
        detail: "Across TSV, JSON, PPTX, CSV, PDF & DOCX on GCP",
      },
      {
        id: "leetcode",
        value: 1926,
        suffix: "",
        label: "LeetCode Knight Rating",
        detail: "Ranked in the top 3.9% globally",
      },
      {
        id: "codevita",
        value: 64,
        prefix: "#",
        suffix: "",
        label: "TCS CodeVita Global Rank",
        detail: "Out of 537,000+ worldwide participants",
      },
    ],
  },
  projectsSection: {
    eyebrow: "Production & Hackathon Work",
    heading: "Systems, AI pipelines, and enterprise micro-frontends shipped.",
    subheading:
      "Filter by architecture domain to inspect the cloud pipelines, search services, and enterprise modules I have built.",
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
        organization: "GTMVantage (Xscale Global)",
        category: "Distributed Systems",
        description:
          "Asynchronous, distributed document ingestion pipeline on Google Cloud Storage, Pub/Sub, and Cloud Functions supporting concurrent 5 GB uploads across 6 formats—paired with a 4-stage Python serverless RAG pipeline (metadata enrichment, text extraction, normalization, and refinement).",
        impactMetric: "5 GB concurrent · 4-stage RAG",
        image: "/images/project-pulse.png",
        imageAlt:
          "Distributed GCP ingestion pipeline and serverless RAG telemetry dashboard",
        techBadges: [
          "Python",
          "GCP Cloud Functions",
          "Pub/Sub",
          "Cloud Storage",
          "Serverless RAG",
        ],
        detailsHref: "#experience",
        githubUrl: "https://github.com/theashu02",
        tone: "sky",
      },
      {
        id: "bun-hybrid-search",
        title: "Bun Hybrid Search & Cold-Start Warm-Up",
        organization: "GTMVantage (Xscale Global)",
        category: "AI & RAG",
        description:
          "Low-latency hybrid search service built in TypeScript on the Bun runtime, cutting query latency to 0.8–1.2 seconds via Promise chaining and optimized time complexity—backed by a 3-component warm-up mechanism across OpenAI embeddings, Pinecone SDK, and LLMs.",
        impactMetric: "0.8–1.2s query latency",
        image: "/images/project-vaultkit.png",
        imageAlt:
          "TypeScript Bun hybrid search engine and 3-component cold-start warm-up schematic",
        techBadges: ["TypeScript", "Bun", "Pinecone", "OpenAI Embeddings", "LLMs"],
        detailsHref: "#experience",
        githubUrl: "https://github.com/theashu02",
        tone: "teal",
      },
      {
        id: "amex-doc-recommender",
        title: "PII-Safe AI Document Recommendation Engine",
        organization: "American Express · 48h Hackathon",
        category: "AI & RAG",
        description:
          "AI-powered document recommendation engine built in a 48-hour hackathon using Amex historical data and LLMs, featuring a document processing pipeline that scores uploaded files against recommended matches and masks PII before LLM processing.",
        impactMetric: "48h Hackathon · PII Masking",
        image: "/images/project-edgegrid.png",
        imageAlt:
          "Document recommendation and PII masking pipeline before LLM scoring",
        techBadges: ["Python", "LLMs", "PII Masking", "Document Scoring", "REST APIs"],
        detailsHref: "#experience",
        githubUrl: "https://github.com/theashu02",
        tone: "indigo",
      },
      {
        id: "one-amex-microfrontend",
        title: "One Amex Micro-Frontends & Global Disputes PoC",
        organization: "American Express",
        category: "Frontend & Enterprise",
        description:
          "Built and configured the ISP Billing Enquiry Offline customer-servicing micro-frontend with E2, E2SL, and DEV CI/CD pipelines, contributed to 5 ISP Root fraud/dispute modules, integrated structured OpenSearch/ELK logging, and developed a Global Disputes Management PoC on Pega React SDK.",
        impactMetric: "5 ISP Root modules · ELK",
        image: "/images/project-strata.png",
        imageAlt:
          "Enterprise micro-frontend architecture and OpenSearch observability workflow",
        techBadges: [
          "React.js",
          "Micro-Frontends",
          "Pega React SDK",
          "OpenSearch / ELK",
          "CI/CD",
        ],
        detailsHref: "#experience",
        githubUrl: "https://github.com/theashu02",
        tone: "blue",
      },
      {
        id: "unified-crm-gpt4o",
        title: "Unified Zoho & HubSpot CRM Prediction Dashboard",
        organization: "GTMVantage (Xscale Global)",
        category: "Frontend & Enterprise",
        description:
          "Analytics dashboard built with Recharts unifying Zoho and HubSpot CRM data, automated Nodemailer cron notifications, and a multi-stage OpenAI GPT-4o filtering pipeline—deployed on AWS EC2, Nginx, and PM2 with 30% faster API response times.",
        impactMetric: "-30% AWS API latency · GPT-4o",
        image: "/images/project-pulse.png",
        imageAlt:
          "Unified CRM analytics dashboard combining Zoho, HubSpot, and GPT-4o predictions",
        techBadges: [
          "React.js",
          "Recharts",
          "OpenAI GPT-4o",
          "AWS EC2 / PM2",
          "Nodemailer",
        ],
        detailsHref: "#experience",
        githubUrl: "https://github.com/theashu02",
        tone: "sky",
      },
    ],
  },
  experienceSection: {
    eyebrow: "Experience & Education",
    heading: "Enterprise reliability and rapid zero-to-one execution.",
    subheading:
      "Track record across customer-servicing micro-frontends at American Express, cloud-native AI pipelines at GTMVantage, and B.Tech ECE at MMMUT.",
    experiences: [
      {
        id: "american-express",
        role: "Software Engineer Trainee",
        company: "American Express",
        period: "Jan 2026 — Present",
        location: "Gurugram, India",
        summary:
          "Engineering customer-servicing micro-frontends, centralized observability, and AI hackathon prototypes inside the One Amex ecosystem.",
        wins: [
          "Implemented structured logging across child modules to capture API activity, errors, and user interactions for centralized OpenSearch and ELK debugging.",
          "Built and configured the ISP Billing Enquiry Offline customer-servicing child module, including CI/CD and testing pipelines for E2, E2SL, and DEV environments.",
          "Built an AI-powered document recommendation engine in a 48-hour hackathon using Amex historical data and LLMs with automated PII masking before LLM processing.",
          "Developed an end-to-end Global Disputes Management modernization proof of concept using Pega React SDK integrated with backend RESTful APIs.",
          "Contributed to 5 ISP Root child modules supporting fraud and dispute resolution workflows, and authored Confluence API integration guides documenting 2 systems.",
        ],
      },
      {
        id: "gtmvantage",
        role: "Software Developer",
        company: "GTMVantage (Xscale Global)",
        period: "Feb 2025 — Jan 2026",
        location: "New Delhi, India",
        summary:
          "Architected distributed GCP ingestion pipelines, low-latency Bun hybrid search, AWS backend infrastructure, and GPT-4o CRM tooling.",
        wins: [
          "Designed an asynchronous, distributed, event-driven document ingestion pipeline on Google Cloud Storage, Pub/Sub, and Cloud Functions supporting concurrent uploads up to 5 GB across TSV, JSON, PPTX, CSV, PDF, and DOCX.",
          "Built and optimized AWS infrastructure (EC2, Nginx, PM2) with CI/CD pipelines, reducing API latency by 30% through database query and server optimizations.",
          "Created a 4-stage serverless RAG pipeline in Python on Google Cloud Functions: metadata enrichment, document text extraction, normalization, and refinement.",
          "Implemented a low-latency hybrid search service in TypeScript on the Bun runtime, cutting query latency to 0.8–1.2 seconds via Promise chaining and optimized time complexity.",
          "Built a warm-up mechanism preventing cold starts across 3 components (OpenAI embedding model, Pinecone SDK, and LLMs) to improve response consistency.",
          "Built a CRM dashboard (Recharts) unifying Zoho and HubSpot data with Nodemailer cron notifications and a multi-stage OpenAI GPT-4o prediction filtering pipeline.",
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
          "Coursework and self-driven engineering focused on Data Structures & Algorithms, OOP, High-Level Design (HLD), Low-Level Design (LLD), and Distributed Systems.",
        highlights: [
          "Graduated May 2025 while transitioning directly into production software engineering at GTMVantage and American Express.",
          "Applied systems fundamentals to competitive programming (LeetCode Knight 1926, TCS CodeVita Global Rank 64).",
        ],
      },
      {
        id: "achievements-profile",
        degree: "Competitive Programming & Open Source Honors",
        institution: "National & Global Engineering Benchmarks",
        period: "2024 — 2025",
        location: "Verified Rankings",
        summary:
          "Consistent top-percentile performance in algorithmic problem solving, machine learning challenges, and open-source contributions.",
        highlights: [
          "GFG Job-a-thon: AIR 14 among 10,000+ participants · TCS CodeVita S12: Global Rank 64 among 537,000+.",
          "Amazon ML Challenge 2024: Rank 105 / 12,000+ (top 0.84%) · Hacktoberfest 2024: Top 0.4% globally.",
          "LeetCode Knight (1926, top 3.9%) · CodeChef 3-star (peak 1631) · Codeforces Pupil (peak 1345).",
        ],
      },
    ],
    statsStrip: [
      {
        id: "gfg",
        value: "AIR 14",
        label: "GFG Job-a-thon",
        detail: "Out of 10,000+ engineering participants",
      },
      {
        id: "codevita",
        value: "Rank 64",
        label: "TCS CodeVita S12",
        detail: "Global rank among 537,000+ participants",
      },
      {
        id: "amazon-ml",
        value: "Top 0.84%",
        label: "Amazon ML Challenge",
        detail: "Rank 105 out of 12,000+ competing teams",
      },
      {
        id: "hacktoberfest",
        value: "Top 0.4%",
        label: "Hacktoberfest 2024",
        detail: "Global open-source contributor percentile",
      },
    ],
  },
  contactSection: {
    eyebrow: "Let's Connect",
    heading: "Let's build something together.",
    subline:
      "Open to discussing distributed systems, cloud-native backends, full-stack product engineering, or software engineering opportunities.",
    email: "theashuchauhan02@gmail.com",
    phone: "+91-9555986066",
    phoneHref: "tel:+919555986066",
    responseWindow: "Usually replies within 24 hours",
    locationNote: "Gurugram, India · +91-9555986066",
  },
  footer: {
    tagline:
      "Software Engineer specializing in distributed systems, cloud-native backends, micro-frontends, and AI applications.",
    columns: [
      {
        heading: "Navigate",
        links: [
          { label: "Home", href: "#top" },
          { label: "Capabilities", href: "#skills" },
          { label: "Achievements", href: "#highlights" },
          { label: "About & Metrics", href: "#about" },
          { label: "Experience", href: "#experience" },
        ],
      },
      {
        heading: "Featured Work",
        links: [
          { label: "5 GB GCP Ingestion & RAG", href: "#projects" },
          { label: "Bun Hybrid Search Engine", href: "#projects" },
          { label: "PII-Safe AI Recommender", href: "#projects" },
          { label: "One Amex Micro-Frontends", href: "#projects" },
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
          { label: "Gurugram, India", href: "#contact" },
        ],
      },
    ],
    copyright:
      "© 2026 Ashutosh Chauhan. Built with Next.js, Tailwind CSS, and shadcn/ui.",
  },
};
