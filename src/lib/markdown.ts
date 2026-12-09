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
};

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
      const { data } = matter(raw);
      return {
        slug,
        title: String(data.title ?? slug),
        date: toIsoDate(data.date),
        summary: data.summary ? String(data.summary) : undefined,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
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