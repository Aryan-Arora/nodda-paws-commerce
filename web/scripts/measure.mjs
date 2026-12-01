// Rough local lab figures for a running build: node scripts/measure.mjs http://localhost:3000
import { chromium, devices } from "@playwright/test";
import { gzipSync } from "node:zlib";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();

for (const route of ["/", "/shop", "/products/everyday-walk-harness", "/checkout"]) {
  const context = await browser.newContext(devices["iPhone 13"]);
  const page = await context.newPage();
  const scripts = [];
  page.on("response", (response) => {
    if (response.url().endsWith(".js"))
      scripts.push(response.body().then((body) => gzipSync(body).length));
  });
  const session = await context.newCDPSession(page);
  await session.send("Network.enable");
  // Roughly a slow 4G connection on a mid-range phone.
  await session.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 200_000,
    uploadThroughput: 90_000,
  });
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    window.vitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.vitals.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) window.vitals.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(base + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  const { lcp, cls } = await page.evaluate(() => window.vitals);
  const bytes = (await Promise.all(scripts)).reduce((sum, size) => sum + size, 0);
  console.log(
    `${route}  JS ${(bytes / 1024).toFixed(0)} KB gzipped (including prefetched)  LCP ${(lcp / 1000).toFixed(2)} s  CLS ${cls.toFixed(3)}`,
  );
  await context.close();
}
await browser.close();
