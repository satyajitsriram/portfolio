import { chromium } from "playwright";
import { writeFileSync } from "fs";

const url = process.argv[2] ?? "https://mayurbhoi.com";
const tag = process.argv[3] ?? "mayur";
const browser = await chromium.launch();
const out = {};
for (const [name, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  for (const scheme of ["light", "dark"]) {
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1, colorScheme: scheme });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `/opt/cursor/artifacts/cmp-${tag}-${name}-${scheme}.png`, fullPage: true });
    if (scheme === "light") {
      out[name] = await page.evaluate(() => {
        const rows = [];
        const sel = "nav, nav a, img, strong, p, a, footer, footer *, main > div, [class*=max-w]";
        for (const el of document.querySelectorAll(sel)) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.top > 4000) continue;
          const s = getComputedStyle(el);
          rows.push(
            `${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 28)}" x=${Math.round(r.left)} y=${Math.round(r.top + scrollY)} w=${Math.round(r.width)} h=${Math.round(r.height)} | ${s.fontSize}/${s.lineHeight} w${s.fontWeight} ls=${s.letterSpacing} op=${s.opacity} c=${s.color} mt=${s.marginTop} mb=${s.marginBottom}`,
          );
        }
        return rows.slice(0, 70);
      });
    }
    await page.close();
  }
}
writeFileSync(`/tmp/measure-${tag}.txt`, Object.entries(out).map(([k, v]) => `## ${k}\n${v.join("\n")}`).join("\n\n"));
await browser.close();
