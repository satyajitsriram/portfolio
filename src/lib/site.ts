export const SITE = {
  name: "Satyajit Sriram",
  title: "Software Engineer",
  email: "ss17492@nyu.edu",
  location: "New York, NY",
  siteUrl: "https://satyajitsriram.vercel.app",
  linkedIn: "https://linkedin.com/in/satyajitsriram",
} as const;

export const PERSONALITY_LABELS = [
  "clinical ai",
  "agentic systems",
  "full-stack",
  "typescript",
  "hipaa-aware",
] as const;

export type CompanyId =
  | "kennar"
  | "marvel"
  | "carevalidate"
  | "quantiphi"
  | "deloitte"
  | "nyu";

export const COMPANIES: Record<
  CompanyId,
  { name: string; monogram: string; hue: string }
> = {
  kennar: { name: "Kennar Health", monogram: "KH", hue: "#2f4a3e" },
  marvel: { name: "Marvel Technologies Inc", monogram: "MT", hue: "#3d4f6f" },
  carevalidate: { name: "CareValidate", monogram: "CV", hue: "#5a4a6e" },
  quantiphi: { name: "Quantiphi Analytics", monogram: "QA", hue: "#2b5a6b" },
  deloitte: { name: "Deloitte", monogram: "D", hue: "#0f6a3c" },
  nyu: { name: "NYU Tandon", monogram: "NYU", hue: "#57068c" },
};