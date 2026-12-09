import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Projects by Satyajit Sriram";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Projects",
    title: "A clinical AI agent, Jobzy and Subtext",
    subtitle: "What I built, why, and with what.",
  });
}
