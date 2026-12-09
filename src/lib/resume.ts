/** Resume content sourced from Satyajit_Sriram_Resume_General PDF only. */

export const RESUME = {
  name: "Satyajit Sriram",
  headline: "Software Engineer | Full-Stack & AI | React, Node, TypeScript, Python",
  contact: {
    phone: "(646) 749-6149",
    email: "ss17492@nyu.edu",
    location: "New York, NY",
    site: "satyajitsriram.vercel.app",
    linkedIn: "linkedin.com/in/satyajitsriram",
  },
  summary:
    "Software Engineer with 3+ years building production full-stack apps and agentic AI systems in Python, TypeScript, React, Node.js and PostgreSQL. Currently building an AI agent that reasons over large, messy patient records, live across multiple medical practices.",
  experience: [
    {
      company: "Kennar Health",
      title: "Software Development Engineer",
      dates: "Nov 2025 – Present",
      bullets: [
        "Architected and led end to end a clinical AI agent (Python, Django, Azure OpenAI) that lets doctors chat with a patient's full record, now live across multiple medical practices; chat-first UX and per-claim source citations came directly from user feedback",
        "Designed the agentic AI architecture: an LLM router picks the task (Q&A, summaries, care plans, reasoning, dictation) and tool plan, then tool-calling loops run read-only, scoped tools",
        "Secured sensitive data (HIPAA) with human-in-the-loop approval for external data pulls, name redaction, a fail-closed egress guard, prompt injection screening and code-validated citations",
        "Launched pre-visit briefings, follow-up action items and billing suggestions on Azure Container Apps with autoscaling and GitHub Actions CI/CD",
        "Engineered data pipelines that ingest 45-100 messy documents per patient from a data exchange and EHR APIs (FHIR) and normalize them into clean, deduplicated records",
        "Raised retrieval recall from 72% to 100% with 75% fewer model calls via deterministic search over a Redis index (1-3 ms); made indexing 11-15x faster and repeat questions 52% cheaper with prompt caching",
        "Owned full-stack development in Next.js, TypeScript, Django, PostgreSQL and Redis across 4+ EHR systems and 10K+ patient records; drove an App Router migration lowering client API calls 40%",
        "Automated multi-step workflows with Celery/Redis queues, cutting turnaround from hours to minutes and saving staff 10+ hours weekly",
      ],
    },
    {
      company: "Marvel Technologies Inc",
      title: "Full-Stack Engineer",
      dates: "Jun 2025 – Nov 2025",
      bullets: [
        "Delivered a B2B inventory management platform using React, FastAPI and PostgreSQL, unifying inventory, order management, forecasting and procurement workflows and eliminating 40% of manual inventory operations",
        "Modeled demand with Prophet on historical sales, improving forecast accuracy by 25% and driving automated procurement recommendations",
        "Reduced data-retrieval latency by 35% with REST APIs, PostgreSQL data models, RBAC, Redis caching, indexing and query tuning",
        "Shipped real-time React dashboards surfacing inventory levels, demand forecasts and reorder recommendations, combining operational data and ML outputs into procurement workflows",
      ],
    },
    {
      company: "CareValidate",
      title: "Full-Stack Intern",
      dates: "Jun 2024 – Aug 2024",
      bullets: [
        "Integrated Stripe APIs into PostgreSQL-backed payments with idempotent transactions, schema validation, async retries and failure handling",
        "Refactored state across 20+ React and Vue components using Vuex, code splitting and lazy loading, improving architecture and page-load speed",
        "Deployed configurable notification workflows with reusable templates, enabling targeted notifications and better response rates",
        "Implemented REST APIs and database-backed order and user-management workflows, automating validation, processing and state transitions",
      ],
    },
    {
      company: "Quantiphi Analytics",
      title: "Software Development Engineer",
      dates: "Aug 2022 – Aug 2023",
      bullets: [
        "Streamlined Node.js and PostgreSQL ingestion pipelines processing 10M+ records, tuning batch operations, query execution and caching",
        "Orchestrated event-driven AWS pipelines with S3 and Lambda processing 100GB+ daily, automating ingestion, validation and transformations at scale",
        "Enhanced React and D3.js analytics interfaces with caching and request batching, delivering interactive data visualizations to 1K+ users",
        "Load-tested and instrumented APIs with API Gateway, CloudWatch and X-Ray, tracing bottlenecks and optimizing peak-hour API performance",
      ],
    },
    {
      company: "Deloitte",
      title: "Data Analyst Intern",
      dates: "Jan 2022 – Jun 2022",
      bullets: [
        "Published interactive Power BI dashboards backed by CI/CD-enabled SQL pipelines, automating recurring reporting and KPI analysis",
        "Optimized SQL pipelines through database indexing and partitioning, shortening execution time and accelerating forecasting workloads by 2x",
        "Modernized financial data workflows using AWS Lambda, enabling real-time expense updates with less manual intervention",
      ],
    },
  ],
  projects: [
    {
      name: "Jobzy",
      subtitle: "Job Application Tracker (Kanban Board) | jobzyy.vercel.app | Mar 2025",
      stack: "React.js, TypeScript, Zustand, Tailwind CSS, Radix UI, dnd-kit, Vite, Vercel, Git",
      bullets: [
        "Developed a production-ready React/TypeScript Kanban app with Zustand, dnd-kit drag-and-drop, persistent CRUD, CSV exports and theming",
      ],
    },
  ],
  skills: {
    certifications:
      "Generative AI for Software Development (Coursera), Associate Cloud Engineer (Google), NVIDIA DLI Certificate (NVIDIA)",
    ai: "Agentic AI, AI Agents, Large Language Models (LLMs), Azure OpenAI, Tool Calling, Retrieval-Augmented Generation (RAG)",
    languages: "TypeScript, JavaScript, Python, Java, C++",
    backend:
      "Node.js, FastAPI, Django, Express.js, REST APIs, Celery, PostgreSQL, MySQL, MongoDB, Redis",
    frontend: "React, Next.js, Vue.js, Angular, Tailwind CSS",
    cloud:
      "AWS (Lambda, S3, API Gateway, CloudWatch, X-Ray), GCP, Azure Container Apps, Docker, Kubernetes, NGINX, GitHub Actions, CI/CD",
    testing: "Pytest, Jest, Unit Testing, Integration Testing",
    additional:
      "FHIR, HIPAA, WebSockets, RBAC, PyTorch, Pandas, NumPy, Linux, Stripe API",
  },
  education: [
    {
      school: "New York University (NYU Tandon School of Engineering)",
      degree: "Master of Science in Applied Informatics (3.95 / 4.00)",
      date: "May 2025",
      notes:
        "Machine Learning (Course Assistant), Applied Data Science, Urban Spatial Analysis, Data Visualization (NYU Stern)",
    },
    {
      school: "Manipal Institute of Technology, India",
      degree: "Bachelor of Technology in Computer & Communication Engineering",
      date: "May 2022",
      notes: "",
    },
  ],
} as const;

export const TOP_SKILLS = [
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "PostgreSQL",
  "Agentic AI",
  "Azure OpenAI",
  "Django",
] as const;

export const SKIM_PROJECTS = [
  {
    name: "Jobzy",
    href: "https://jobzyy.vercel.app",
    blurb: "Kanban job tracker with drag-and-drop, CRUD, CSV export, and theming.",
  },
  {
    name: "Subtext",
    href: "https://subtext-neon.vercel.app",
    blurb: "Pass-and-play offline word game built with Next.js and TypeScript.",
  },
] as const;