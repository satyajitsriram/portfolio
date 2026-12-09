import { chromium } from "playwright";
import { readFileSync } from "fs";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://127.0.0.1:3000/resume", { waitUntil: "networkidle" });
await page.pdf({ path: "/opt/cursor/artifacts/resume.pdf", format: "Letter", printBackground: true, preferCSSPageSize: true });
await page.setViewportSize({ width: 816, height: 1056 });
await page.emulateMedia({ media: "print" });
await page.screenshot({ path: "/opt/cursor/artifacts/resume-print-preview.png", fullPage: true });
const pdf = readFileSync("/opt/cursor/artifacts/resume.pdf", "latin1");
console.log("pdf pages", (pdf.match(/\/Type\s*\/Page[^s]/g) ?? []).length);
await browser.close();
