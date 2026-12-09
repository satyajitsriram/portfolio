import { chromium } from "playwright";

const browser = await chromium.launch();
for (const scheme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 520 }, deviceScaleFactor: 2, colorScheme: scheme });
  await page.goto("http://127.0.0.1:3000", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.querySelector(".chroma")?.getAnimations().length > 0);
  await page.evaluate(() => {
    for (const a of document.querySelector(".hero-name").getAnimations({ subtree: true })) {
      a.pause();
      a.currentTime = 250 + 650;
    }
  });
  await page.locator(".hero").screenshot({ path: `/opt/cursor/artifacts/hero-chroma-sweep-${scheme}.png` });
  await page.close();
}
await browser.close();
