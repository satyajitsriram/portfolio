import { chromium, devices } from "playwright";
import { mkdir } from "fs/promises";

const outDir = "/opt/cursor/artifacts";
await mkdir(outDir, { recursive: true });

const base = "http://127.0.0.1:3000";

const shots = [
  { name: "home-desktop-light", viewport: { width: 1280, height: 900 }, theme: "light" },
  { name: "home-desktop-dark", viewport: { width: 1280, height: 900 }, theme: "dark" },
  { name: "home-mobile-light", device: devices["iPhone 13"], theme: "light" },
  { name: "home-mobile-dark", device: devices["iPhone 13"], theme: "dark" },
];

const browser = await chromium.launch();

for (const shot of shots) {
  const context = await browser.newContext(
    shot.device
      ? { ...shot.device }
      : { viewport: shot.viewport },
  );
  const page = await context.newPage();
  await page.addInitScript((theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("theme", theme);
  }, shot.theme);
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({
    path: `${outDir}/${shot.name}.png`,
    fullPage: true,
  });
  await context.close();
}

await browser.close();
console.log("saved", shots.map((s) => s.name).join(", "));