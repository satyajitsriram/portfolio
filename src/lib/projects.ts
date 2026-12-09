/** Case-study content. Facts come from the resume and the live-site screenshots in public/screenshots. */

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  meta: string;
  summary: string;
  problem: string[];
  built: string[];
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
  gallery?: { src: string; alt: string; width: number; height: number }[];
  live?: { href: string; label: string };
  note?: { href: string; label: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "clinical-ai-agent",
    name: "Clinical AI agent",
    tagline: "Chat over a patient's full record",
    meta: "Kennar Health · Nov 2025 to now · Live across multiple medical practices",
    summary:
      "An AI agent that lets doctors chat with a patient's full record, built in Python, Django and Azure OpenAI.",
    problem: [
      "A single patient arrives as 45 to 100 messy documents pulled from a data exchange and EHR APIs (FHIR). Doctors need answers from the whole record, and every answer has to be traceable to its source.",
      "The data is sensitive (HIPAA), so the system has to keep patient data inside clear boundaries while still being useful in a real clinic.",
    ],
    built: [
      "Architected and led the agent end to end. Chat-first UX and per-claim source citations came directly from user feedback.",
      "An agentic architecture where an LLM router picks the task (Q&A, summaries, care plans, reasoning, dictation) and a tool plan, then tool-calling loops run read-only, scoped tools.",
      "Safeguards: human-in-the-loop approval for external data pulls, name redaction, a fail-closed egress guard, prompt injection screening and code-validated citations.",
      "Data pipelines that normalize those documents into clean, deduplicated records across 4+ EHR systems and 10K+ patient records.",
      "Deterministic search over a Redis index (1 to 3 ms) that raised retrieval recall from 72% to 100% with 75% fewer model calls. Prompt caching made indexing 11 to 15x faster and repeat questions 52% cheaper.",
      "Pre-visit briefings, follow-up action items and billing suggestions, shipped on Azure Container Apps with autoscaling and GitHub Actions CI/CD.",
      "Celery and Redis queues that automate multi-step workflows, cutting turnaround from hours to minutes and saving staff 10+ hours weekly.",
    ],
    stack: [
      "Python",
      "Django",
      "Azure OpenAI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Celery",
      "FHIR",
      "Azure Container Apps",
    ],
    note: { href: "/notes/kennar-clinical-ai", label: "An AI agent over messy patient records" },
  },
  {
    slug: "jobzy",
    name: "Jobzy",
    tagline: "Kanban tracker for job applications",
    meta: "Side project · Mar 2025 · Live on Vercel",
    summary:
      "A production-ready React and TypeScript Kanban board for tracking job applications from first save to offer.",
    problem: [
      "A job search spreads across dozens of applications at different stages: waiting on a referral, applied, online assessment, interview. Keeping that in a spreadsheet makes it hard to see what needs a follow-up.",
    ],
    built: [
      "A Kanban board with a column per stage and drag-and-drop between them, built with dnd-kit.",
      "Persistent CRUD for jobs, with state managed in Zustand so the board survives a reload.",
      "Tags for urgent, remote, dream job, follow-up and referred roles, plus search and sorting.",
      "A dashboard, a guide, settings with theming, and CSV export of the whole board.",
    ],
    stack: ["React", "TypeScript", "Zustand", "Tailwind CSS", "Radix UI", "dnd-kit", "Vite", "Vercel"],
    image: {
      src: "/screenshots/jobzy-desktop-board.png",
      alt: "Jobzy job board with columns for Job List, Waiting for Referral, Applied, Online Assessment and Interview",
      width: 1440,
      height: 900,
    },
    live: { href: "https://jobzyy.vercel.app", label: "jobzyy.vercel.app" },
  },
  {
    slug: "subtext",
    name: "Subtext",
    tagline: "Pass-and-play word game that works offline",
    meta: "Side project · Live on Vercel",
    summary:
      "A pass-and-play social deduction word game for a group sharing one phone. It works offline and installs like an app.",
    problem: [
      "Party word games usually need a deck of cards or a phone per player. Subtext needs one phone that gets passed around the room, and no connection once it is installed.",
    ],
    built: [
      "A full game loop: gather friends, pass the phone, reveal your secret word, and find the infiltrators.",
      "A setup screen to pick the number of players, Undercovers and Mr. Whites, with extra roles and a configurable word pool.",
      "A leaderboard and a how-to-play guide.",
      "Offline support and installability, so it runs like a native app with no network.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: {
      src: "/screenshots/subtext-desktop-home.png",
      alt: "Subtext home screen with the app icon, Leaderboard and How to play buttons, and a Start button",
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: "/screenshots/subtext-desktop-setup.png",
        alt: "Subtext setup screen with counts for Civilians, Undercovers and Mr. White",
        width: 1440,
        height: 900,
      },
    ],
    live: { href: "https://subtext-neon.vercel.app", label: "subtext-neon.vercel.app" },
    note: { href: "/notes/building-subtext", label: "Building Subtext, an offline party game" },
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
