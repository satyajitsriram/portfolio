import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export type NowEntry = { date: string; label: string; html: string };

const FILE = path.join(process.cwd(), "content", "now.md");

function formatLabel(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m) return date;
  const value = new Date(Date.UTC(y, m - 1, d || 1));
  return value.toLocaleDateString("en-US", {
    month: "short",
    ...(d ? { day: "numeric" } : {}),
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Entries are `## YYYY-MM-DD` or `## YYYY-MM` sections; text before the first one is ignored. */
export async function getNowEntries(): Promise<NowEntry[]> {
  if (!fs.existsSync(FILE)) return [];
  const { content } = matter(fs.readFileSync(FILE, "utf8"));
  const sections = content.split(/^## +/m).slice(1);

  const entries = await Promise.all(
    sections.map(async (section) => {
      const [heading, ...rest] = section.split("\n");
      const date = heading.trim();
      const body = await remark().use(html).process(rest.join("\n").trim());
      return { date, label: formatLabel(date), html: body.toString() };
    }),
  );

  return entries.filter((e) => /^\d{4}-\d{2}(-\d{2})?$/.test(e.date)).sort((a, b) => b.date.localeCompare(a.date));
}
