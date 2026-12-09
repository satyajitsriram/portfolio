import fs from "fs";
import path from "path";

export type BuildingEntry = {
  date: string;
  title: string;
  body: string;
};

export function getCurrentlyBuildingEntries(): BuildingEntry[] {
  const filePath = path.join(process.cwd(), "content/currently-building.json");
  if (!fs.existsSync(filePath)) return [];
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as { entries?: BuildingEntry[] };
  return (raw.entries ?? []).filter((e) => e.title && e.date);
}