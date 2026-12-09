import { chromium, devices } from "playwright";
import { mkdir } from "fs/promises";

const outDir = "/opt/cursor/artifacts";
await mkdir(outDir, { recursive: true });
const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const browser = await chromium.launch();

async function open(opts) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("pageerror", e.message));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  return { context, page };
}

const desktop = { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 };
const mobile = { ...devices["iPhone 13"] };

for (const [name, opts] of [
  ["home-desktop-light", { ...desktop, colorScheme: "light" }],
  ["home-desktop-dark", { ...desktop, colorScheme: "dark" }],
  ["home-mobile-light", { ...mobile, colorScheme: "light" }],
  ["home-mobile-dark", { ...mobile, colorScheme: "dark" }],
]) {
  const { context, page } = await open(opts);
  const cls = await page.evaluate(() => document.documentElement.className.includes("dark"));
  const clock = await page.locator(".clock").innerText();
  console.log(name, "dark=", cls, "clock=", clock);
  await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
  if (name === "home-desktop-light") {
    await page.locator(".carousel").screenshot({ path: `${outDir}/carousel-closeup-light.png` });
    await page.getByRole("button", { name: "Next screenshot" }).click();
    await page.waitForTimeout(900);
    await page.getByRole("button", { name: "Next screenshot" }).click();
    await page.waitForTimeout(900);
    await page.locator(".carousel").screenshot({ path: `${outDir}/carousel-closeup-jobzy.png` });
    await page.getByRole("button", { name: "Toggle color theme" }).click();
    await page.waitForTimeout(500);
    console.log("after toggle dark=", await page.evaluate(() => document.documentElement.className.includes("dark")));
    await page.screenshot({ path: `${outDir}/home-desktop-toggled-dark-fold.png` });
  }
  await context.close();
}

{
  const { context, page } = await open({ ...desktop, colorScheme: "light" });
  await page.getByRole("button", { name: "Skim" }).click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${outDir}/skim-desktop-light.png`, fullPage: true });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  console.log("skim persisted=", await page.locator(".skim-view").count());
  await context.close();
}

{
  const context = await browser.newContext({ ...desktop, colorScheme: "light" });
  const page = await context.newPage();
  await page.goto(`${base}/resume`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${outDir}/resume-desktop-light.png`, fullPage: true });
  await page.emulateMedia({ media: "print" });
  await page.screenshot({ path: `${outDir}/resume-print-preview.png`, fullPage: true });
  await page.pdf({ path: `${outDir}/resume.pdf`, format: "Letter", printBackground: true, preferCSSPageSize: true });
  await context.close();
}

await browser.close();