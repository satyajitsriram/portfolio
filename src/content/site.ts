/**
 * Site copy and metadata. Edit this file to change what the site says.
 * Text fields accept inline markdown links: [label](/path) or [label](https://...).
 * Facts must come from the resume (src/content/resume.ts).
 */

export const PROFILE = {
  name: "Satyajit Sriram",
  title: "Software Engineer",
  role: "Software Development Engineer",
  company: "Kennar Health",
  location: "New York, NY",
  timeZone: "America/New_York",
  timeZoneLabel: "NYC",
  /** Used for the weather next to the local time. */
  coordinates: { latitude: 40.7128, longitude: -74.006 },
  email: "ss17492@nyu.edu",
  linkedIn: "https://linkedin.com/in/satyajitsriram",
  /** Fallback canonical URL. NEXT_PUBLIC_SITE_URL or the Vercel production URL wins when set. */
  siteUrl: "https://satyajitsriram.vercel.app",
  monogram: "SS",
  /** Shown in the avatar tile when the file exists in public/. Otherwise the monogram is used. */
  headshot: "/headshot.jpg",
  description:
    "Satyajit Sriram is a software engineer in New York building production full-stack apps and agentic AI systems in Python, TypeScript, React, Node.js and PostgreSQL.",
  keywords: [
    "Satyajit Sriram",
    "Software Engineer",
    "Full-stack",
    "Agentic AI",
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Django",
    "PostgreSQL",
    "New York",
  ],
} as const;

export const NAV = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "notes", href: "/notes" },
  { label: "resume", href: "/resume" },
] as const;

/** Every page, used by the command menu and the sitemap. */
export const PAGES = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Notes", href: "/notes" },
  { label: "Now", href: "/now" },
  { label: "Resume", href: "/resume" },
  { label: "Changelog", href: "/changelog" },
] as const;

export type ColumnItem = { title: string; href: string; desc: string };

export const HOME = {
  intro:
    "Building production full-stack apps and agentic AI systems in Python, TypeScript, React, Node.js and PostgreSQL.",
  locationLine:
    "Based in [New York, NY](https://maps.google.com/?q=New+York,+NY), I am a Software Development Engineer at [Kennar Health](/projects/clinical-ai-agent).",
  columns: {
    building: {
      title: "Building",
      items: [
        {
          title: "Clinical AI agent",
          href: "/projects/clinical-ai-agent",
          desc: "Chat over a patient's full record, live at medical practices",
        },
        {
          title: "Pre-visit briefings",
          href: "/projects/clinical-ai-agent",
          desc: "Briefings and follow-up action items for doctors",
        },
      ] satisfies ColumnItem[],
    },
    projects: {
      title: "Projects",
      items: [
        { title: "Jobzy", href: "/projects/jobzy", desc: "Kanban tracker for job applications" },
        {
          title: "Subtext",
          href: "/projects/subtext",
          desc: "Pass-and-play word game that works offline",
        },
      ] satisfies ColumnItem[],
      more: { label: "All projects", href: "/projects" },
    },
    writing: {
      title: "Writing",
      /** Items are the two newest notes in src/content/notes. */
      more: { label: "All notes", href: "/notes" },
    },
  },
  now: {
    title: "Now",
    lead: "Building a clinical AI agent that lets doctors chat with a patient's full record, now live across multiple medical practices.",
    venn: { top: "Full-stack", left: "Agentic AI", right: "Clinical data" },
    paragraphs: [
      "Most of my work sits where these meet: production apps, LLM tool calling, and messy patient records turned into clean data.",
      "Before Kennar I delivered a B2B inventory platform at Marvel Technologies, integrated Stripe payments at CareValidate, and built Node.js and AWS data pipelines at Quantiphi. I hold an M.S. in Applied Informatics from NYU Tandon.",
      "The full history is on my [resume](/resume), with a dated log on the [now](/now) page.",
    ],
  },
  connect: {
    title: "Connect",
    links: "Find me on [LinkedIn](https://linkedin.com/in/satyajitsriram).",
    reach: "Reach out at",
    localTime: "local time in NYC",
    weather: {
      kinds: {
        clear: "clear",
        partly: "partly cloudy",
        cloudy: "cloudy",
        fog: "foggy",
        drizzle: "drizzle",
        rain: "rain",
        snow: "snow",
        storm: "thunderstorms",
      },
      running: "good running weather",
    },
    lastVisit: "Last visit from",
    path: {
      label: "Next PATH from Journal Square",
      destinations: {
        "33rd Street": "33rd St",
        "World Trade Center": "WTC",
        Newark: "Newark",
      },
      loading: "Loading…",
      empty: "No trains scheduled",
      now: "now",
      minutes: "min",
    },
  },
};

/**
 * Running section on the home page (Strava). Placeholders in braces are filled in by the component.
 * The countdown sentence is hidden once the race has started.
 */
export const RUNNING = {
  title: "Running",
  race: {
    name: "Tata Mumbai Marathon",
    dateLabel: "January 17, 2027",
    /** Race start, used for the countdown. */
    start: "2027-01-17T05:00:00+05:30",
  },
  countdown: "Training for the {race} on {date}.",
  daysToGo: { one: "1 day to go.", other: "{n} days to go." },
  raceDay: "Race day.",
  strip: "Weekly distance over the last 26 weeks",
  thisWeek: "This week",
  weekOf: "Week of {date}",
  run: { one: "run", other: "runs" },
  summary: "{km} km in 26 weeks · {runs} · {pace} /km avg · longest {longest} km",
  lastRun: "Last run {km} km in {time} at {pace} /km, {date}",
  fixture: "Sample data (fixture mode)",
  powered: "Powered by Strava",
};

/** Project card on the home page (shown when Spotify is off or not configured). */
export const SHOWCASE = [
  {
    title: "Subtext",
    subtitle: "Pass-and-play word game",
    detail: "Works offline, installs like an app",
    href: "https://subtext-neon.vercel.app",
    url: "subtext-neon.vercel.app",
    caseStudy: "/projects/subtext",
    image: "/screenshots/subtext-desktop-home.png",
  },
  {
    title: "Jobzy",
    subtitle: "Kanban job application tracker",
    detail: "React, Zustand, dnd-kit",
    href: "https://jobzyy.vercel.app",
    url: "jobzyy.vercel.app",
    caseStudy: "/projects/jobzy",
    image: "/screenshots/jobzy-desktop-board.png",
  },
] as const;

export const SKIM = {
  eyebrow: "10 second view",
  role: "Software Development Engineer at Kennar Health · New York, NY",
  summary:
    "Software engineer with 3+ years building production full-stack apps and agentic AI systems.",
  stackTitle: "Stack",
  stack: ["TypeScript", "Python", "React", "Next.js", "PostgreSQL", "Agentic AI", "Azure OpenAI", "Django"],
  winsTitle: "Top wins",
  wins: [
    "Architected and led a clinical AI agent (Python, Django, Azure OpenAI) that lets doctors chat with a patient's full record, live across multiple medical practices.",
    "Raised retrieval recall from 72% to 100% with 75% fewer model calls via deterministic search over a Redis index; made indexing 11-15x faster with prompt caching.",
    "Delivered a B2B inventory platform (React, FastAPI, PostgreSQL) at Marvel Technologies, eliminating 40% of manual inventory operations.",
  ],
  experienceTitle: "Experience",
  education: "M.S. Applied Informatics, NYU Tandon, May 2025. GPA 3.95 / 4.00.",
  download: "Download resume (PDF)",
  exit: "Full view",
};

export const EXPERIENCE = [
  { company: "Kennar Health", role: "Software Development Engineer", dates: "Nov 2025 – Now" },
  { company: "Marvel Technologies", role: "Full-Stack Engineer", dates: "Jun – Nov 2025" },
  { company: "CareValidate", role: "Full-Stack Intern", dates: "Summer 2024" },
  { company: "Quantiphi", role: "Software Development Engineer", dates: "2022 – 2023" },
  { company: "Deloitte", role: "Data Analyst Intern", dates: "Jan – Jun 2022" },
] as const;

/** Small interface labels. */
export const LABELS = {
  liveAt: "Live at",
  caseStudy: "Case study",
  copyEmail: "Copy email",
  copied: "Copied",
  copyFailed: "Could not copy",
  theme: "Theme",
  themes: { system: "System", light: "Light", dark: "Dark" },
  skim: "Skim",
  fullView: "Full view",
  changelog: "Changelog",
  deployed: "Deployed",
  skipToContent: "Skip to content",
  commandHint: "⌘K",
  commandPlaceholder: "Type a command or search...",
  nowPlaying: "Now playing on Spotify",
  lastPlayed: "Last played",
  onSpotify: "on Spotify",
};

/** Headings and subtitles for list pages. */
export const PAGE_COPY = {
  projects: {
    title: "Projects",
    subtitle: "What I built, why, and with what",
    description: "Case studies: a clinical AI agent at Kennar Health, Jobzy and Subtext.",
  },
  notes: {
    title: "Notes",
    subtitle: "Short writeups on things I have built",
    description: "Short notes on what Satyajit Sriram builds, written from his own work.",
    empty: "No notes yet.",
    more: "Keep reading",
  },
  now: {
    title: "Now",
    subtitle: "A dated log of what I am building",
    description: "A dated log of what Satyajit Sriram is building.",
  },
  changelog: {
    title: "Changelog",
    subtitle: "Everything that changed on this site",
    description: "Everything that changed on this site.",
  },
  resume: {
    back: "Home",
    description:
      "Resume of Satyajit Sriram, Software Engineer in New York, NY. Printable, with a one-page PDF download.",
    download: "Download PDF",
    print: "Print",
    pdf: "/resume.pdf",
    pdfName: "Satyajit-Sriram-Resume.pdf",
  },
  caseStudy: {
    back: "Projects",
    stack: "Stack",
    live: "Try it at",
    note: "More in the note",
    next: "Next:",
  },
  note: { back: "Notes", readTime: "min read" },
  notFound: {
    title: "This page is not here",
    body: "The link may be old or mistyped. Press ⌘K to jump anywhere, or try one of these:",
  },
};

/** Text on the generated Open Graph images. */
export const OG = {
  home: {
    eyebrow: "New York, NY",
    title: "Full-stack apps and agentic AI systems",
    subtitle:
      "Software Development Engineer at Kennar Health. Python, TypeScript, React, Node.js, PostgreSQL.",
  },
  notes: { eyebrow: "Notes", title: "Short writeups on things I have built" },
  note: { eyebrow: "Note" },
  projects: {
    eyebrow: "Projects",
    title: "A clinical AI agent, Jobzy and Subtext",
    subtitle: "What I built, why, and with what.",
  },
  project: { eyebrow: "Case study" },
};
