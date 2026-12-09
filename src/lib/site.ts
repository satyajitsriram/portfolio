export const SITE = {
  name: "Satyajit Sriram",
  title: "Software Engineer",
  email: "ss17492@nyu.edu",
  location: "New York, NY",
  siteUrl: "https://satyajitsriram.vercel.app",
  linkedIn: "https://linkedin.com/in/satyajitsriram",
} as const;

export const KICKER_LABELS = ["clinical ai", "full-stack", "agentic systems"] as const;

export type CompanyId =
  | "kennar"
  | "marvel"
  | "carevalidate"
  | "quantiphi"
  | "deloitte"
  | "nyu";

export const COMPANIES: Record<
  CompanyId,
  { name: string; shortName: string; monogram: string; hue: string; domain?: string }
> = {
  kennar: {
    name: "Kennar Health",
    shortName: "Kennar Health",
    monogram: "KH",
    hue: "#2f4a3e",
    domain: "kennarhealth.com",
  },
  marvel: {
    name: "Marvel Technologies Inc",
    shortName: "Marvel",
    monogram: "MT",
    hue: "#3d4f6f",
  },
  carevalidate: {
    name: "CareValidate",
    shortName: "CareValidate",
    monogram: "CV",
    hue: "#5a4a6e",
    domain: "carevalidate.com",
  },
  quantiphi: {
    name: "Quantiphi Analytics",
    shortName: "Quantiphi",
    monogram: "QA",
    hue: "#2b5a6b",
    domain: "quantiphi.com",
  },
  deloitte: {
    name: "Deloitte",
    shortName: "Deloitte",
    monogram: "D",
    hue: "#0f6a3c",
    domain: "deloitte.com",
  },
  nyu: {
    name: "NYU Tandon",
    shortName: "NYU Tandon",
    monogram: "NYU",
    hue: "#57068c",
    domain: "nyu.edu",
  },
};

export const PROJECTS = [
  {
    id: "jobzy",
    name: "Jobzy",
    descriptor: "kanban job tracker",
    href: "https://jobzyy.vercel.app",
    blurb: "Drag-and-drop boards, persistent CRUD, CSV export, theming.",
  },
  {
    id: "subtext",
    name: "Subtext",
    descriptor: "offline word game",
    href: "https://subtext-neon.vercel.app",
    blurb: "Pass-and-play game built with Next.js and TypeScript.",
  },
] as const;