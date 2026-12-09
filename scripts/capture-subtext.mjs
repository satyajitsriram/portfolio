import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto("https://subtext-neon.vercel.app", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.screenshot({ path: "/tmp/subtext-desktop-home.png" });

await page.getByText("Start", { exact: true }).first().click({ timeout: 8000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: "/tmp/subtext-step1.png" });
for (const name of ["Ava", "Ben", "Cleo", "Dev"]) {
  await page.getByPlaceholder("Enter player name").fill(name);
  await page.getByText("Add", { exact: true }).click();
  await page.waitForTimeout(150);
}
await page.screenshot({ path: "/tmp/subtext-players.png" });
await page.getByText("Continue to Setup").click({ timeout: 8000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: "/tmp/subtext-setup.png" });
console.log("setup", JSON.stringify((await page.locator("button").allInnerTexts()).slice(0, 20)));
await browser.close();
