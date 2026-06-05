import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

page.on("console", (m) => console.log("[page]", m.type(), m.text()));
page.on("pageerror", (e) => console.log("[pageerror]", e.message));

await page.goto("http://localhost:8090/onboarding", {
  waitUntil: "networkidle",
  timeout: 120000,
});

// give the RN bundle + fonts + images time to settle
await page.waitForTimeout(8000);

await page.screenshot({ path: "onboarding-shot.png" });
console.log("captured");
await browser.close();
