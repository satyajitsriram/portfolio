import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentRoot = path.join(process.cwd(), "content");

export type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  blurb?: string;
  minutes: number;
};

export function formatNoteDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function readingMinutes(content: string) {
  return Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220));
}

export function getNotesDirectory() {
  return path.join(contentRoot, "notes");
}

export function getNoteSlugs(): string[] {
  const dir = getNotesDirectory();
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value ? String(value) : "";
}

export function getAllNotes(): NoteMeta[] {
  return getNoteSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(getNotesDirectory(), `${slug}.md`), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: String(data.title ?? slug),
        date: toIsoDate(data.date),
        summary: data.summary ? String(data.summary) : undefined,
        blurb: data.blurb ? String(data.blurb) : undefined,
        minutes: readingMinutes(content),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export async function getNoteBySlug(slug: string) {
  const fullPath = path.join(getNotesDirectory(), `${slug}.md`);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return {
    title: String(data.title ?? slug),
    date: toIsoDate(data.date),
    summary: data.summary ? String(data.summary) : undefined,
    minutes: readingMinutes(content),
    html: processed.toString(),
  };
}

export async function getChangelogHtml() {
  const fullPath = path.join(contentRoot, "changelog.md");
  const raw = fs.readFileSync(fullPath, "utf8");
  const { content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return processed.toString();
}