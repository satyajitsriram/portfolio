import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const fonts = [];
page.on("response", (r) => {
  const ct = r.headers()["content-type"] ?? "";
  if (ct.includes("font") || /\.(woff2?|ttf|otf)(\?|$)/.test(r.url())) fonts.push(`${r.status()} ${ct} ${r.url()}`);
});
await page.goto("https://mayurbhoi.com", { waitUntil: "networkidle" });
const info = await page.evaluate(async () => {
  await document.fonts.ready;
  const used = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`);
  const s = getComputedStyle(document.querySelector("p"));
  const html = getComputedStyle(document.documentElement);
  const prose = document.querySelector(".prose");
  const ps = prose ? getComputedStyle(prose) : null;
  return {
    used,
    pFont: s.fontFamily,
    features: html.fontFeatureSettings,
    bodyFeatures: getComputedStyle(document.body).fontFeatureSettings,
    prose: ps && { w: prose.getBoundingClientRect().width, max: ps.maxWidth, fs: ps.fontSize, lh: ps.lineHeight, color: ps.color },
  };
});
console.log(fonts.join("\n"));
console.log(JSON.stringify(info, null, 1));
await browser.close();
