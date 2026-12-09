export const SITE = {
  name: "Satyajit Sriram",
  title: "Software Engineer",
  email: "ss17492@nyu.edu",
  location: "New York, NY",
  siteUrl: "https://satyajitsriram.vercel.app",
  linkedIn: "https://linkedin.com/in/satyajitsriram",
} as const;

export type CompanyId =
  | "kennar"
  | "marvel"
  | "carevalidate"
  | "quantiphi"
  | "deloitte"
  | "nyu";

export const COMPANIES: Record<
  CompanyId,
  { name: string; shortName: string; monogram: string; hue: string; logo?: string }
> = {
  kennar: {
    name: "Kennar Health",
    shortName: "Kennar Health",
    monogram: "K",
    hue: "#e39b3b",
    logo: "/logos/kennarhealth.com.png",
  },
  marvel: {
    name: "Marvel Technologies Inc",
    shortName: "Marvel Technologies",
    monogram: "M",
    hue: "#3d5a8a",
  },
  carevalidate: {
    name: "CareValidate",
    shortName: "CareValidate",
    monogram: "C",
    hue: "#3aa99a",
    logo: "/logos/carevalidate.com.png",
  },
  quantiphi: {
    name: "Quantiphi Analytics",
    shortName: "Quantiphi",
    monogram: "Q",
    hue: "#d3452f",
  },
  deloitte: {
    name: "Deloitte",
    shortName: "Deloitte",
    monogram: "D",
    hue: "#0f0f0f",
    logo: "/logos/deloitte.com.png",
  },
  nyu: {
    name: "NYU Tandon School of Engineering",
    shortName: "NYU Tandon",
    monogram: "N",
    hue: "#57068c",
    logo: "/logos/engineering.nyu.edu.png",
  },
};

export const EXPERIENCE: { company: CompanyId; role: string; dates: string }[] = [
  { company: "kennar", role: "Software Development Engineer", dates: "Nov 2025 – Now" },
  { company: "marvel", role: "Full-Stack Engineer", dates: "Jun – Nov 2025" },
  { company: "carevalidate", role: "Full-Stack Intern", dates: "Summer 2024" },
  { company: "quantiphi", role: "Software Development Engineer", dates: "2022 – 2023" },
  { company: "deloitte", role: "Data Analyst Intern", dates: "Jan – Jun 2022" },
];

export const PROJECTS = [
  {
    id: "subtext",
    name: "Subtext",
    descriptor: "Pass-and-play word game",
    href: "https://subtext-neon.vercel.app",
    blurb: "Works offline and installs like an app. Next.js, TypeScript, Tailwind.",
    icon: { glyph: "S", bg: "#e5b61c", fg: "#151515" },
  },
  {
    id: "jobzy",
    name: "Jobzy",
    descriptor: "Kanban job application tracker",
    href: "https://jobzyy.vercel.app",
    blurb: "Drag-and-drop, persistent CRUD, CSV exports and theming. React, Zustand, dnd-kit.",
    icon: { glyph: "J", bg: "#2563eb", fg: "#ffffff" },
  },
] as const;