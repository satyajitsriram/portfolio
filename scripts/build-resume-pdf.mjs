// Renders the printable /resume page to public/resume.pdf.
// Usage: npm run build && npm start, then `npm run resume:pdf` (optionally pass a base URL).
import { chromium } from "playwright";
import { readFileSync } from "fs";

const base = process.argv[2] ?? "http://127.0.0.1:3000";
const out = "public/resume.pdf";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ colorScheme: "light", media: "print" });
await page.goto(`${base}/resume`, { waitUntil: "networkidle" });
await page.evaluate(() => document.documentElement.classList.remove("dark"));
await page.pdf({ path: out, format: "Letter", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
await browser.close();

const pages = (readFileSync(out, "latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
console.log(`${out}: ${pages} page(s)`);
if (pages !== 1) process.exit(1);
