import { chromium, devices } from "playwright";
import { mkdir } from "fs/promises";

const outDir = "/opt/cursor/artifacts";
await mkdir(outDir, { recursive: true });

const base = "http://127.0.0.1:3000";

async function shot(browser, config) {
  const context = await browser.newContext(
    config.device ? { ...config.device } : { viewport: config.viewport },
  );
  const page = await context.newPage();
  await page.addInitScript((theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("theme", theme);
  }, config.theme);
  await page.goto(config.url ?? base, { waitUntil: "networkidle" });
  await page.waitForTimeout(config.waitMs ?? 1200);
  if (config.beforeShot) await config.beforeShot(page);
  await page.screenshot({ path: `${outDir}/${config.name}.png`, fullPage: true });
  await context.close();
}

const browser = await chromium.launch();

const shots = [
  { name: "home-desktop-light", viewport: { width: 1280, height: 900 }, theme: "light" },
  { name: "home-desktop-dark", viewport: { width: 1280, height: 900 }, theme: "dark" },
  { name: "home-mobile-light", device: devices["iPhone 13"], theme: "light" },
  { name: "home-mobile-dark", device: devices["iPhone 13"], theme: "dark" },
  {
    name: "skim-desktop-light",
    viewport: { width: 1280, height: 900 },
    theme: "light",
    beforeShot: async (page) => {
      await page.evaluate(() => localStorage.setItem("portfolio-skim-mode", "on"));
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForTimeout(800);
    },
  },
];

for (const config of shots) {
  await shot(browser, config);
}

await browser.close();
console.log(shots.map((s) => s.name).join(", "));