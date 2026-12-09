import { chromium } from "playwright";
const [,, path, out, scheme = "light", width = "1440", full = "1"] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +width, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1 });
await p.goto("http://127.0.0.1:3000" + path, { waitUntil: "networkidle" });
await p.waitForTimeout(1600);
await p.screenshot({ path: out, fullPage: full === "1" });
await b.close();
