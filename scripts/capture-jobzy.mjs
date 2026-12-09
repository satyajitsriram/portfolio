import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const res = await page.goto("https://jobzyy.vercel.app", { waitUntil: "networkidle" });
console.log("status", res?.status());
await page.waitForTimeout(1500);
await page.screenshot({ path: "/tmp/jobzy-desktop.png" });
console.log(JSON.stringify((await page.locator("button, a").allInnerTexts()).slice(0, 30)));
await browser.close();
