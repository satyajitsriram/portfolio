import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Satyajit Sriram, Software Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "New York, NY",
    title: "Full-stack apps and agentic AI systems",
    subtitle: "Software Development Engineer at Kennar Health. Python, TypeScript, React, Node.js, PostgreSQL.",
  });
}
