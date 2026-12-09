import { chromium, devices } from "playwright";
import { writeFileSync } from "fs";

const browser = await chromium.launch();
const out = {};
for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
  const page = await ctx.newPage();
  const css = [];
  page.on("response", async (r) => {
    if (r.url().endsWith(".css") || r.headers()["content-type"]?.includes("text/css")) {
      try { css.push(await r.text()); } catch {}
    }
  });
  await page.goto("https://mayurbhoi.com", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `/opt/cursor/artifacts/ref-mayur-desktop-${scheme}.png`, fullPage: true });
  if (scheme === "light") writeFileSync("/tmp/mayur.css", css.join("\n"));
  out[scheme] = await page.evaluate(() => {
    const pick = (el) => {
      const s = getComputedStyle(el);
      return {
        tag: el.tagName, cls: el.className?.toString().slice(0, 120), text: el.textContent.trim().slice(0, 50),
        font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, ls: s.letterSpacing, lh: s.lineHeight,
        color: s.color, bg: s.backgroundColor, bgi: s.backgroundImage.slice(0, 200),
      };
    };
    const els = [document.documentElement, document.body, ...document.querySelectorAll("h1,h2,h3,p,a,span,li,button")];
    const seen = new Set();
    const res = [];
    for (const el of els) {
      const p = pick(el);
      const key = [p.font, p.size, p.weight, p.color, p.bgi].join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      res.push(p);
    }
    const grads = [...document.querySelectorAll("*")].map((e) => getComputedStyle(e).backgroundImage).filter((b) => b.includes("gradient"));
    const masks = [...document.querySelectorAll("*")].map((e) => getComputedStyle(e).maskImage || getComputedStyle(e).webkitMaskImage).filter((b) => b && b.includes("gradient"));
    return { res: res.slice(0, 45), grads: [...new Set(grads)].slice(0, 20), masks: [...new Set(masks)].slice(0, 10) };
  });
  await ctx.close();
}
const m = await browser.newContext({ ...devices["iPhone 13"], colorScheme: "light" });
const mp = await m.newPage();
await mp.goto("https://mayurbhoi.com", { waitUntil: "networkidle" });
await mp.waitForTimeout(1200);
await mp.screenshot({ path: "/opt/cursor/artifacts/ref-mayur-mobile-light.png", fullPage: true });
writeFileSync("/tmp/mayur-styles.json", JSON.stringify(out, null, 1));
await browser.close();
