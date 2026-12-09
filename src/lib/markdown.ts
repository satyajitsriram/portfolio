import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentRoot = path.join(process.cwd(), "src", "content");
const notesDir = path.join(contentRoot, "notes");
const projectsDir = path.join(contentRoot, "projects");

async function toHtml(markdown: string) {
  return (await remark().use(html).process(markdown)).toString();
}

function slugsIn(dir: string) {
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

function readingMinutes(content: string) {
  return Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220));
}

export function formatNoteDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/* Notes: src/content/notes/<slug>.md */

export type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  blurb?: string;
  minutes: number;
};

export function getNoteSlugs(): string[] {
  return slugsIn(notesDir);
}

function readNote(slug: string) {
  const { data, content } = matter(fs.readFileSync(path.join(notesDir, `${slug}.md`), "utf8"));
  const meta: NoteMeta = {
    slug,
    title: String(data.title ?? slug),
    date: toIsoDate(data.date),
    summary: data.summary ? String(data.summary) : undefined,
    blurb: data.blurb ? String(data.blurb) : undefined,
    minutes: readingMinutes(content),
  };
  return { meta, content };
}

export function getAllNotes(): NoteMeta[] {
  return getNoteSlugs()
    .map((slug) => readNote(slug).meta)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export async function getNoteBySlug(slug: string) {
  const { meta, content } = readNote(slug);
  return { ...meta, html: await toHtml(content) };
}

/* Case studies: src/content/projects/<slug>.md */

type Img = { src: string; alt: string; width: number; height: number };

export type CaseStudyMeta = {
  slug: string;
  name: string;
  tagline: string;
  meta: string;
  summary: string;
  order: number;
  stack: string[];
  image?: Img;
  diagram?: { caption?: string; rows: { label: string; steps: string[] }[] };
  live?: { href: string; label: string };
  note?: { href: string; label: string };
};

function readCaseStudy(slug: string) {
  const { data, content } = matter(fs.readFileSync(path.join(projectsDir, `${slug}.md`), "utf8"));
  const meta: CaseStudyMeta = {
    slug,
    name: String(data.name ?? slug),
    tagline: String(data.tagline ?? ""),
    meta: String(data.meta ?? ""),
    summary: String(data.summary ?? ""),
    order: Number(data.order ?? 99),
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    image: data.image,
    diagram: data.diagram,
    live: data.live,
    note: data.note,
  };
  return { meta, content };
}

export function getCaseStudySlugs(): string[] {
  return slugsIn(projectsDir);
}

export function getAllCaseStudies(): CaseStudyMeta[] {
  return getCaseStudySlugs()
    .map((slug) => readCaseStudy(slug).meta)
    .sort((a, b) => a.order - b.order);
}

export async function getCaseStudy(slug: string) {
  if (!getCaseStudySlugs().includes(slug)) return null;
  const { meta, content } = readCaseStudy(slug);
  return { ...meta, html: await toHtml(content) };
}

/* Now log: src/content/now.md, sections headed `## YYYY-MM-DD` or `## YYYY-MM` */

export type NowEntry = { date: string; label: string; html: string };

function formatLogLabel(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m) return date;
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString("en-US", {
    month: "short",
    ...(d ? { day: "numeric" } : {}),
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function getNowEntries(): Promise<NowEntry[]> {
  const file = path.join(contentRoot, "now.md");
  if (!fs.existsSync(file)) return [];
  const { content } = matter(fs.readFileSync(file, "utf8"));
  const entries = await Promise.all(
    content
      .split(/^## +/m)
      .slice(1)
      .map(async (section) => {
        const [heading, ...rest] = section.split("\n");
        const date = heading.trim();
        return { date, label: formatLogLabel(date), html: await toHtml(rest.join("\n").trim()) };
      }),
  );
  return entries
    .filter((e) => /^\d{4}-\d{2}(-\d{2})?$/.test(e.date))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/* Changelog: src/content/changelog.md */

export async function getChangelogHtml() {
  const { content } = matter(fs.readFileSync(path.join(contentRoot, "changelog.md"), "utf8"));
  return toHtml(content);
}
