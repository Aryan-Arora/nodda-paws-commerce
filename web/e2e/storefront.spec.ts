import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const count = (page: import("@playwright/test").Page) =>
  page.locator("strong").filter({ hasText: "demo products" }).first();
test("home and shop have no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Good things for pets. Good people to ask." }),
  ).toBeVisible();
  await page.waitForTimeout(700);
  const home = await new AxeBuilder({ page }).analyze();
  expect(home.violations.filter((v) => ["critical", "serious"].includes(v.impact ?? ""))).toEqual(
    [],
  );
  await page.goto("/shop");
  await expect(count(page)).toBeVisible();
  const shop = await new AxeBuilder({ page }).analyze();
  expect(shop.violations.filter((v) => ["critical", "serious"].includes(v.impact ?? ""))).toEqual(
    [],
  );
});
test("search, product, bag and successful checkout flow", async ({ page }) => {
  await page.goto("/shop");
  await page.getByPlaceholder("Try “blanket”").fill("blanket");
  await expect(count(page)).toBeVisible();
  const product = page.getByRole("link", { name: /Cloud Nap Blanket/ }).first();
  const href = await product.getAttribute("href");
  expect(href).toBeTruthy();
  await page.goto(href!);
  await page.locator(".option:not([disabled])").first().click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("link", { name: "Demo checkout" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Demo Customer");
  await page.getByRole("textbox", { name: "Mobile" }).fill("9650767651");
  await page.getByRole("textbox", { name: "Email" }).fill("demo@example.com");
  await page.getByRole("textbox", { name: "Address" }).fill("19 Demo Street");
  await page.getByRole("textbox", { name: "PIN code" }).fill("110018");
  await page.getByRole("button", { name: "Continue to delivery" }).click();
  await page.getByRole("button", { name: "Continue to mock payment" }).click();
  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page.getByText("Thanks—your demo order is in.")).toBeVisible();
});
test("failed payment remains visible and staff can see demo orders", async ({ page }) => {
  await page.goto("/products/sunny-day-knit");
  await page.locator(".option:not([disabled])").first().click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "Demo checkout" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Failure Test");
  await page.getByRole("textbox", { name: "Mobile" }).fill("9650767651");
  await page.getByRole("textbox", { name: "Email" }).fill("failure@example.com");
  await page.getByRole("textbox", { name: "Address" }).fill("20 Demo Street");
  await page.getByRole("textbox", { name: "PIN code" }).fill("110018");
  await page.getByRole("button", { name: "Continue to delivery" }).click();
  await page.getByRole("button", { name: "Continue to mock payment" }).click();
  await page.getByText("Failed", { exact: true }).click();
  await page.getByRole("button", { name: "Test failed payment" }).click();
  await expect(page.getByText("Payment needs another try.")).toBeVisible();
  await page.goto("/staff/orders");
  await expect(page.getByText("Failure Test")).toBeVisible();
});
test("required viewport widths have no horizontal overflow", async ({ page }, testInfo) => {
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.waitForTimeout(700);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, "horizontal overflow at " + width + "px").toBeLessThanOrEqual(1);
    await page.screenshot({ path: testInfo.outputPath("home-" + width + ".png"), fullPage: true });
  }
});
