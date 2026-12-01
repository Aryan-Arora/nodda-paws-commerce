import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const open = [
  "/",
  "/shop",
  "/collections/winter-collection-26",
  "/cart",
  "/checkout",
  "/offers",
  "/grooming",
  "/boarding",
  "/day-care",
  "/about",
  "/contact",
  "/shipping",
  "/privacy",
  "/search",
];

test("with demo mode off nothing invented is shown", async ({ page }) => {
  test.setTimeout(120_000);
  for (const route of open) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    // The only rupee figure allowed is the verified ₹99 voucher from the past drive.
    const text = (await page.locator("body").innerText()).replace(/₹99 Nodda Paws voucher/g, "");
    expect(text, route).not.toMatch(/₹|\bdemo\b|placeholder|\[OPEN\]|11:00|NODDY10|LOGO/i);
    await expect(page.locator(".art"), route).toHaveCount(0);
    const result = await new AxeBuilder({ page }).analyze();
    expect(
      result.violations.filter((v) => ["critical", "serious"].includes(v.impact ?? "")),
      route,
    ).toEqual([]);
  }
});

test("demo-only routes do not exist and the site can be indexed", async ({ page }) => {
  for (const route of ["/products/sunny-day-knit", "/gift-box", "/guides", "/staff", "/orders/x"]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(404);
  }
  await page.goto("/");
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
});
