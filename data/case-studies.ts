export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  col: 0 | 1 | 2;
  row: 0 | 1;
  accent?: boolean;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface CaseStudyDecision {
  title: string;
  decision: string;
  tradeoff: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  outcome: string;
  role: string;
  organization: string;
  timeline: string;
  stack: string[];
  links: { label: string; href: string; external?: boolean }[];
  overview: string[];
  decisions: CaseStudyDecision[];
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  results: CaseStudyMetric[];
  improvementsNext: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "gcp-ingestion-rag",
    title: "5 GB Event-Driven Ingestion & 4-Stage RAG",
    outcome:
      "Processed concurrent 5 GB document uploads across 6 formats via GCP Pub/Sub into a 4-stage Python serverless RAG pipeline.",
    role: "Backend & Cloud Architect",
    organization: "GTMVantage (Xscale Global)",
    timeline: "Feb 2025 — Jan 2026",
    stack: [
      "Python",
      "GCP Cloud Functions",
      "Google Cloud Storage",
      "GCP Pub/Sub",
      "Serverless RAG",
    ],
    links: [
      {
        label: "GitHub (theashu02)",
        href: "https://github.com/theashu02",
        external: true,
      },
      // [TODO: add public repository or live demo link if available]
    ],
    overview: [
      "Enterprise knowledge workflows required ingesting large multi-format files—TSV, JSON, PPTX, CSV, PDF, and DOCX—up to 5 GB each without blocking user requests or timing out synchronous HTTP handlers.",
      "I designed an asynchronous, event-driven pipeline on Google Cloud Storage, GCP Pub/Sub, and Python Cloud Functions so uploads decouple immediately from parsing, chunking, and downstream retrieval indexing.",
      "Once persisted, each file passes through a 4-stage serverless RAG workflow—metadata enrichment, text extraction, normalization, and refinement—producing clean, structured chunks ready for hybrid vector retrieval.",
    ],
    decisions: [
      {
        title: "Event-driven GCS + Pub/Sub triggers over synchronous upload APIs",
        decision:
          "Routed file uploads directly to Google Cloud Storage and emitted Pub/Sub events to trigger isolated Cloud Functions per ingestion stage.",
        tradeoff:
          "Adds eventual consistency and requires idempotent message handling, but removes HTTP timeout limits and handles concurrent 5 GB uploads cleanly.",
      },
      {
        title: "4-stage modular Cloud Functions over a monolithic parser",
        decision:
          "Split metadata enrichment, document text extraction, normalization, and refinement into discrete Python serverless stages.",
        tradeoff:
          "Introduces inter-stage serialization overhead between stages, yet isolates memory spikes per format and simplifies retrying failed files.",
      },
      {
        title: "Format-specific extraction normalized into a single schema",
        decision:
          "Normalized outputs from TSV, JSON, PPTX, CSV, PDF, and DOCX into one canonical document-chunk contract before embedding.",
        tradeoff:
          "Requires maintaining format adapters upstream, but keeps downstream RAG indexing and metadata filtering uniform.",
      },
    ],
    architecture: {
      caption:
        "Asynchronous event flow from 5 GB Cloud Storage upload through Pub/Sub and the 4-stage Python RAG pipeline.",
      nodes: [
        {
          id: "gcs",
          label: "Cloud Storage",
          sublabel: "5 GB · 6 formats",
          col: 0,
          row: 0,
        },
        {
          id: "pubsub",
          label: "GCP Pub/Sub",
          sublabel: "Async event bus",
          col: 1,
          row: 0,
          accent: true,
        },
        {
          id: "extract",
          label: "Stage 1–2 Functions",
          sublabel: "Metadata + Extract",
          col: 2,
          row: 0,
        },
        {
          id: "refine",
          label: "Stage 3–4 Functions",
          sublabel: "Normalize + Refine",
          col: 1,
          row: 1,
        },
        {
          id: "index",
          label: "Vector & Metadata Store",
          sublabel: "RAG-ready chunks",
          col: 2,
          row: 1,
          accent: true,
        },
      ],
      edges: [
        { from: "gcs", to: "pubsub", label: "Object event" },
        { from: "pubsub", to: "extract", label: "Trigger" },
        { from: "extract", to: "refine", label: "Raw text" },
        { from: "refine", to: "index", label: "Upsert" },
      ],
    },
    results: [
      {
        value: "5 GB",
        label: "Max File Size",
        detail: "Concurrent upload support per file",
      },
      {
        value: "6",
        label: "Supported Formats",
        detail: "TSV, JSON, PPTX, CSV, PDF, DOCX",
      },
      {
        value: "4",
        label: "Serverless RAG Stages",
        detail: "Enrich, extract, normalize, refine",
      },
      {
        value: "[TODO: metric]",
        label: "Throughput / Cost Delta",
        detail: "Add measured docs/min or processing cost reduction",
      },
    ],
    improvementsNext: [
      "Add dead-letter queue replay metrics and per-stage latency dashboards in Cloud Monitoring.",
      "Introduce byte-range streaming chunking for multi-gigabyte PDF and PPTX files to further lower peak function memory.",
      "Add automated regression evals tracking retrieval precision across newly onboarded file types.",
    ],
  },
  {
    slug: "bun-hybrid-search",
    title: "Bun Hybrid Search & Cold-Start Warm-Up",
    outcome:
      "Cut hybrid search query latency to 0.8–1.2 seconds on Bun with a 3-component OpenAI, Pinecone, and LLM warm-up mechanism.",
    role: "Systems Engineer",
    organization: "GTMVantage (Xscale Global)",
    timeline: "Feb 2025 — Jan 2026",
    stack: [
      "TypeScript",
      "Bun Runtime",
      "Pinecone (Vector DB)",
      "OpenAI Embeddings",
      "LLMs",
    ],
    links: [
      {
        label: "GitHub (theashu02)",
        href: "https://github.com/theashu02",
        external: true,
      },
      // [TODO: add public repository or benchmark link if available]
    ],
    overview: [
      "Interactive RAG search suffered from slow sequential calls across query embedding, vector lookup, and post-processing, compounded by cold starts on serverless instances.",
      "I implemented a TypeScript hybrid search service on the Bun runtime using structured Promise chaining and algorithmic time-complexity optimization to bring end-to-end query latency down to 0.8–1.2 seconds.",
      "To stabilize p95 response consistency after idle periods, I built a coordinated warm-up mechanism across three critical dependencies: the OpenAI embedding model, the Pinecone SDK client, and the LLM inference path.",
    ],
    decisions: [
      {
        title: "TypeScript on Bun runtime over standard Node.js workers",
        decision:
          "Executed the hybrid search orchestration service in TypeScript on Bun to leverage fast startup and native fetch/runtime performance.",
        tradeoff:
          "Requires keeping third-party SDK compatibility verified on Bun, while delivering lower orchestration overhead and faster cold boot.",
      },
      {
        title: "Promise chaining & complexity tuning over sequential awaits",
        decision:
          "Refactored independent lookup and merging steps into parallelized Promise chains and tightened in-memory ranking complexity.",
        tradeoff:
          "Slightly more complex error-boundary handling per branch, but cuts total request wall-clock time to 0.8–1.2 seconds.",
      },
      {
        title: "3-component warm-up across embeddings, Pinecone, and LLMs",
        decision:
          "Scheduled lightweight warm-up probes across OpenAI embeddings, Pinecone SDK connections, and LLM endpoints before peak traffic.",
        tradeoff:
          "Adds negligible baseline probe traffic during idle windows in exchange for consistent first-query latency.",
      },
    ],
    architecture: {
      caption:
        "Parallelized TypeScript hybrid search flow on Bun with coordinated 3-component dependency warm-up.",
      nodes: [
        {
          id: "client",
          label: "Search Query",
          sublabel: "TypeScript API",
          col: 0,
          row: 0,
        },
        {
          id: "bun",
          label: "Bun Orchestrator",
          sublabel: "0.8–1.2s · Promise chain",
          col: 1,
          row: 0,
          accent: true,
        },
        {
          id: "pinecone",
          label: "Pinecone + OpenAI",
          sublabel: "Embeddings & Vector DB",
          col: 2,
          row: 0,
        },
        {
          id: "warmup",
          label: "Warm-Up Worker",
          sublabel: "3 components pre-warmed",
          col: 1,
          row: 1,
        },
        {
          id: "llm",
          label: "LLM Synthesis",
          sublabel: "Ranked response",
          col: 2,
          row: 1,
          accent: true,
        },
      ],
      edges: [
        { from: "client", to: "bun", label: "Query" },
        { from: "bun", to: "pinecone", label: "Hybrid fetch" },
        { from: "warmup", to: "pinecone", label: "Keep-alive" },
        { from: "pinecone", to: "llm", label: "Top-K context" },
      ],
    },
    results: [
      {
        value: "0.8–1.2s",
        label: "Query Latency",
        detail: "End-to-end hybrid search on Bun",
      },
      {
        value: "3",
        label: "Warmed Components",
        detail: "OpenAI embeddings, Pinecone SDK, LLMs",
      },
      {
        value: "[TODO: metric]",
        label: "Cold-Start Reduction",
        detail: "Add measured p99 cold-start drop %",
      },
      {
        value: "[TODO: metric]",
        label: "Query Volume",
        detail: "Add daily/monthly searches served",
      },
    ],
    improvementsNext: [
      "Add semantic query caching in Redis for repeated high-frequency search prefixes.",
      "Instrument OpenTelemetry spans per Promise branch to track exact embedding vs vector vs LLM breakdown.",
      "Add adaptive top-k reranking thresholds based on query length and metadata filters.",
    ],
  },
  {
    slug: "amex-doc-recommender",
    title: "PII-Safe AI Document Recommendation Engine",
    outcome:
      "Built in 48 hours at American Express to score uploaded documents against historical records while masking PII before LLM calls.",
    role: "Hackathon Engineer",
    organization: "American Express · 48h Hackathon",
    timeline: "Jan 2026 — Present (48h Hackathon)",
    stack: ["Python", "LLMs", "PII Masking", "Document Scoring", "REST APIs"],
    links: [
      {
        label: "GitHub (theashu02)",
        href: "https://github.com/theashu02",
        external: true,
      },
      // [TODO: add internal/public demo summary if shareable]
    ],
    overview: [
      "Servicing and operational teams often spend manual effort cross-referencing newly uploaded documents against historical American Express templates and reference records.",
      "During a 48-hour hackathon at American Express, I built an AI-powered document recommendation engine that scores incoming files against historical records and surfaces the closest matches.",
      "Because financial documents contain sensitive customer attributes, the ingestion pipeline detects and masks personally identifiable information (PII) strictly before any text leaves the preprocessing boundary for LLM scoring.",
    ],
    decisions: [
      {
        title: "Pre-LLM PII masking boundary in the processing pipeline",
        decision:
          "Enforced deterministic PII scrubbing prior to constructing LLM prompts rather than relying on model-side guardrails.",
        tradeoff:
          "Slightly reduces raw entity context available to the model, but guarantees sensitive customer fields never enter LLM payloads.",
      },
      {
        title: "Hybrid historical scoring pipeline inside a 48-hour scope",
        decision:
          "Combined structured document scoring against Amex historical metadata with LLM similarity reasoning.",
        tradeoff:
          "Scoped to batch prototype throughput for the hackathon rather than real-time streaming workers.",
      },
    ],
    architecture: {
      caption:
        "Document upload flow passing through deterministic PII masking before historical scoring and LLM recommendation.",
      nodes: [
        {
          id: "upload",
          label: "Document Upload",
          sublabel: "Incoming file",
          col: 0,
          row: 0,
        },
        {
          id: "pii",
          label: "PII Masking Layer",
          sublabel: "Pre-LLM sanitization",
          col: 1,
          row: 0,
          accent: true,
        },
        {
          id: "history",
          label: "Historical Amex Data",
          sublabel: "Reference corpus",
          col: 1,
          row: 1,
        },
        {
          id: "scorer",
          label: "LLM Scoring Engine",
          sublabel: "Match & rank",
          col: 2,
          row: 0,
          accent: true,
        },
        {
          id: "output",
          label: "Recommended Docs",
          sublabel: "Ranked output",
          col: 2,
          row: 1,
        },
      ],
      edges: [
        { from: "upload", to: "pii", label: "Raw text" },
        { from: "pii", to: "scorer", label: "Masked payload" },
        { from: "history", to: "scorer", label: "Baseline" },
        { from: "scorer", to: "output", label: "Scores" },
      ],
    },
    results: [
      {
        value: "48h",
        label: "Hackathon Delivery",
        detail: "End-to-end prototype built in two days",
      },
      {
        value: "100%",
        label: "Pre-LLM PII Gate",
        detail: "All uploaded payloads masked prior to inference",
      },
      {
        value: "[TODO: metric]",
        label: "Recommendation Precision",
        detail: "Add top-k match accuracy or reviewer score",
      },
      {
        value: "[TODO: metric]",
        label: "Review Time Saved",
        detail: "Add estimated analyst time reduction",
      },
    ],
    improvementsNext: [
      "Add deterministic audit logs verifying masked token spans for compliance review.",
      "Benchmark custom domain embeddings against LLM scoring to reduce per-document inference latency.",
      "Expose confidence thresholds so low-confidence matches route cleanly to human review.",
    ],
  },
  {
    slug: "one-amex-microfrontend",
    title: "One Amex Micro-Frontends & Disputes PoC",
    outcome:
      "Delivered the ISP Billing Enquiry Offline module, 5 ISP Root fraud/dispute modules, OpenSearch/ELK logging, and a Pega React SDK PoC.",
    role: "Software Engineer Trainee",
    organization: "American Express",
    timeline: "Jan 2026 — Present",
    stack: [
      "React.js",
      "Micro-Frontends",
      "Pega React SDK",
      "OpenSearch / ELK",
      "CI/CD (E2, E2SL, DEV)",
    ],
    links: [
      {
        label: "GitHub (theashu02)",
        href: "https://github.com/theashu02",
        external: true,
      },
      // [TODO: add non-confidential case notes if needed]
    ],
    overview: [
      "Customer-servicing workflows inside the One Amex ecosystem span independently deployed child micro-frontends where API failures or UI regressions are hard to trace without centralized telemetry.",
      "I built and configured the ISP Billing Enquiry Offline child module—including automated CI/CD and testing pipelines across E2, E2SL, and DEV—while contributing across 5 ISP Root child modules handling fraud and dispute workflows.",
      "In parallel, I implemented structured logging feeding OpenSearch and ELK dashboards, authored Confluence API integration guides documenting two systems, and built an end-to-end Global Disputes Management modernization PoC on Pega React SDK.",
    ],
    decisions: [
      {
        title: "Structured child-module logging into OpenSearch / ELK",
        decision:
          "Standardized structured log events for API calls, errors, and user interactions across micro-frontend boundaries.",
        tradeoff:
          "Adds disciplined schema enforcement per child module, but eliminates blind spots when debugging cross-module flows.",
      },
      {
        title: "Environment-gated CI/CD across DEV, E2, and E2SL",
        decision:
          "Configured isolated build and testing stages per One Amex environment for the ISP Billing Enquiry Offline child module.",
        tradeoff:
          "Increases pipeline configuration upfront while preventing integration regressions before higher-environment promotion.",
      },
      {
        title: "Pega React SDK for Global Disputes Management PoC",
        decision:
          "Paired Pega React SDK UI orchestration with backend RESTful APIs to validate modernization feasibility.",
        tradeoff:
          "Couples UI state conventions to Pega's constellation/SDK lifecycle, accelerating proof-of-concept delivery.",
      },
    ],
    architecture: {
      caption:
        "One Amex host shell routing to ISP child micro-frontends, RESTful dispute APIs, and centralized OpenSearch/ELK telemetry.",
      nodes: [
        {
          id: "shell",
          label: "One Amex Host Shell",
          sublabel: "Micro-frontend container",
          col: 0,
          row: 0,
        },
        {
          id: "isp",
          label: "ISP Child Modules",
          sublabel: "Billing Offline + 5 Root",
          col: 1,
          row: 0,
          accent: true,
        },
        {
          id: "pega",
          label: "Disputes PoC (Pega SDK)",
          sublabel: "Modernization flow",
          col: 1,
          row: 1,
        },
        {
          id: "apis",
          label: "Backend REST APIs",
          sublabel: "Fraud & dispute workflows",
          col: 2,
          row: 0,
        },
        {
          id: "elk",
          label: "OpenSearch / ELK",
          sublabel: "API, error & UI logs",
          col: 2,
          row: 1,
          accent: true,
        },
      ],
      edges: [
        { from: "shell", to: "isp", label: "Mount" },
        { from: "isp", to: "apis", label: "REST" },
        { from: "pega", to: "apis", label: "Disputes API" },
        { from: "isp", to: "elk", label: "Structured logs" },
      ],
    },
    results: [
      {
        value: "5",
        label: "ISP Root Modules",
        detail: "Fraud and dispute servicing contributions",
      },
      {
        value: "3",
        label: "CI/CD Environments",
        detail: "DEV, E2, and E2SL test/release pipelines",
      },
      {
        value: "2",
        label: "System API Guides",
        detail: "Documented in Confluence for team onboarding",
      },
      {
        value: "[TODO: metric]",
        label: "Debugging Speedup",
        detail: "Add OpenSearch / ELK MTTR improvement",
      },
    ],
    improvementsNext: [
      "Add synthetic smoke checks inside E2SL pipelines for offline billing enquiry edge states.",
      "Introduce correlation IDs linking browser micro-frontend logs directly to backend REST traces.",
      "Expand unit and integration coverage on Pega React SDK dispute state transitions.",
    ],
  },
  {
    slug: "unified-crm-gpt4o",
    title: "Unified Zoho & HubSpot CRM Prediction Dashboard",
    outcome:
      "Unified Zoho and HubSpot CRM pipelines with Recharts, GPT-4o prediction filtering, and AWS tuning—cutting API latency by 30%.",
    role: "Full-Stack Developer",
    organization: "GTMVantage (Xscale Global)",
    timeline: "Feb 2025 — Jan 2026",
    stack: [
      "React.js",
      "Recharts",
      "OpenAI GPT-4o",
      "AWS EC2 / Nginx / PM2",
      "Nodemailer Cron",
    ],
    links: [
      {
        label: "GitHub (theashu02)",
        href: "https://github.com/theashu02",
        external: true,
      },
      // [TODO: add live link or demo capture if available]
    ],
    overview: [
      "Revenue and operations teams tracked deals across disconnected Zoho and HubSpot accounts, making pipeline reporting and lead prioritization slow and inconsistent.",
      "I built a unified React.js dashboard with Recharts visualizations, automated Nodemailer cron alerts, and a multi-stage OpenAI GPT-4o filtering pipeline for lead and deal predictions.",
      "In parallel, I built and tuned the underlying AWS infrastructure (EC2, Nginx, PM2) with CI/CD pipelines and optimized database queries to cut API response times by 30%.",
    ],
    decisions: [
      {
        title: "Multi-stage GPT-4o filtering before prediction scoring",
        decision:
          "Structured deterministic pre-filtering stages ahead of OpenAI GPT-4o calls instead of sending raw CRM payloads.",
        tradeoff:
          "Adds pipeline stage maintenance when CRM fields change, while reducing token cost and improving prediction consistency.",
      },
      {
        title: "EC2 + Nginx + PM2 cluster tuning alongside query optimization",
        decision:
          "Paired database query indexing and optimization with Nginx reverse-proxy tuning and PM2 process management.",
        tradeoff:
          "Requires managing EC2 host updates via CI/CD rather than fully managed PaaS, yielding a 30% drop in API latency.",
      },
    ],
    architecture: {
      caption:
        "Zoho and HubSpot sync feeding the multi-stage GPT-4o filter, AWS-tuned API tier, Recharts UI, and Nodemailer cron alerts.",
      nodes: [
        {
          id: "crm",
          label: "Zoho + HubSpot",
          sublabel: "Unified CRM sync",
          col: 0,
          row: 0,
        },
        {
          id: "aws",
          label: "AWS EC2 / Nginx / PM2",
          sublabel: "-30% API latency",
          col: 1,
          row: 0,
          accent: true,
        },
        {
          id: "gpt",
          label: "Multi-Stage GPT-4o",
          sublabel: "Prediction filtering",
          col: 1,
          row: 1,
        },
        {
          id: "ui",
          label: "Recharts Dashboard",
          sublabel: "Unified analytics",
          col: 2,
          row: 0,
          accent: true,
        },
        {
          id: "cron",
          label: "Nodemailer Cron",
          sublabel: "Automated alerts",
          col: 2,
          row: 1,
        },
      ],
      edges: [
        { from: "crm", to: "aws", label: "Sync" },
        { from: "aws", to: "gpt", label: "Filtered records" },
        { from: "aws", to: "ui", label: "REST API" },
        { from: "gpt", to: "cron", label: "Predictions" },
      ],
    },
    results: [
      {
        value: "-30%",
        label: "API Response Latency",
        detail: "Database query and AWS server optimization",
      },
      {
        value: "2 CRMs",
        label: "Unified Sources",
        detail: "Zoho and HubSpot combined in one schema",
      },
      {
        value: "GPT-4o",
        label: "Multi-Stage Pipeline",
        detail: "Structured filtering for pipeline predictions",
      },
      {
        value: "[TODO: metric]",
        label: "Prediction Accuracy",
        detail: "Add conversion or forecast accuracy metric",
      },
    ],
    improvementsNext: [
      "Migrate scheduled Nodemailer jobs to an idempotent queue with delivery-status tracking.",
      "Add incremental webhook ingestion from HubSpot and Zoho to replace periodic polling.",
      "Store historical GPT-4o prediction snapshots to track calibration drift over quarters.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudy {
  const idx = caseStudies.findIndex((study) => study.slug === slug);
  if (idx === -1) return caseStudies[0];
  return caseStudies[(idx + 1) % caseStudies.length];
}
