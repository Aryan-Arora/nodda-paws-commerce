import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const serious = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations
    .filter((violation) => ["critical", "serious"].includes(violation.impact ?? ""))
    .map((violation) => `${violation.id}: ${violation.nodes[0]?.target}`);

const routes = [
  "/",
  "/shop",
  "/collections/winter-collection-26",
  "/products/everyday-walk-harness",
  "/search",
  "/cart",
  "/checkout",
  "/offers",
  "/gift-box",
  "/grooming",
  "/boarding",
  "/day-care",
  "/about",
  "/contact",
  "/guides",
  "/guides/measure-your-pet",
  "/shipping",
  "/returns",
  "/privacy",
  "/terms",
  "/staff/login",
  "/staff",
  "/staff/products",
  "/staff/products/p-2",
  "/staff/inventory",
  "/staff/orders",
  "/offline",
];

test("every route has one heading, its own title and no serious accessibility violations", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const titles = new Map<string, string>();
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1"), route).toHaveCount(1);
    expect(await serious(page), route).toEqual([]);
    titles.set(route, await page.title());
  }
  const pages = routes.filter((route) => !route.startsWith("/staff"));
  expect(new Set(pages.map((route) => titles.get(route))).size).toBe(pages.length);
});

test("no route scrolls sideways at any required width", async ({ page }) => {
  test.setTimeout(300_000);
  const found: string[] = [];
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (over > 1) found.push(`${route} at ${width}px: ${over}`);
    }
  }
  expect(found).toEqual([]);
});

async function addHarness(page: Page) {
  await page.goto("/products/everyday-walk-harness");
  await page.locator("main .option:not([disabled])").first().click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.locator("dialog[open]")).toContainText("Everyday Walk Harness");
  await page.locator("dialog[open]").getByRole("link", { name: "Checkout" }).click();
}

async function fillAddress(page: Page) {
  await page.getByRole("button", { name: "Continue to delivery" }).click();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Full name").fill("Demo Customer");
  await page.getByLabel("Mobile number").fill("9876543210");
  await page.getByLabel("Email").fill("demo@example.com");
  await page.getByLabel("House number and street").fill("19 Demo Street");
  await page.getByLabel("PIN code").fill("110018");
  await page.getByRole("button", { name: "Continue to delivery" }).click();
  await page.getByRole("button", { name: "Continue to review" }).click();
}

test("a failed payment keeps the bag; a retry makes one order; staff fulfil it", async ({
  page,
}) => {
  await addHarness(page);
  await fillAddress(page);
  await page.getByLabel("Payment fails").check();
  await page.getByRole("button", { name: /^Pay / }).click();
  await expect(page.getByRole("alert").filter({ hasText: "payment failed" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Bag, 1 items" })).toBeVisible();
  await page.getByLabel("Payment succeeds").check();
  await page.getByRole("button", { name: /^Pay / }).dblclick();
  await expect(page.getByRole("heading", { name: /your demo order is in/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Bag, 0 items" })).toBeVisible();

  await page.goto("/staff/orders");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.getByRole("link", { name: "NP-1001" }).click();
  await page.getByRole("button", { name: "Mark Packing" }).click();
  await expect(page.getByRole("button", { name: "Mark Shipped" })).toBeDisabled();
  await page.locator(".choice input").check();
  await page.getByLabel("Courier").fill("Demo Courier");
  await page.getByLabel("Tracking number").fill("AB123");
  await page.getByRole("button", { name: "Save tracking" }).click();
  await page.getByRole("button", { name: "Mark Shipped" }).click();
  await page.getByRole("button", { name: "Mark Delivered" }).click();
  await expect(page.getByText("Status: Delivered")).toBeVisible();
  await page.goto("/staff/inventory");
  await expect(page.getByRole("region", { name: "Movement history" })).toContainText("sale");
});

test("a pending payment never looks like success", async ({ page }) => {
  await addHarness(page);
  await fillAddress(page);
  await page.getByLabel("Payment stays pending").check();
  await page.getByRole("button", { name: /^Pay / }).click();
  await expect(page.getByRole("heading", { name: "Payment is pending." })).toBeVisible();
  await expect(page.locator(".status-timeline")).toHaveCount(0);
  await page.goto("/staff/orders");
  await expect(page.getByText("No orders in this view.")).toBeVisible();
});

test("filters and search live in the address; removing from the bag can be undone", async ({
  page,
}) => {
  await page.goto("/shop");
  await page.getByLabel("Search products").fill("blanket");
  await expect(page).toHaveURL(/q=blanket/);
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page.getByLabel("Search products").fill("zzzz");
  await expect(page.getByRole("heading", { name: "Nothing matches those filters." })).toBeVisible();
  await page.goto("/collections/clothing?size=M");
  await expect(page.locator(".product-card").first()).toBeVisible();
  await page.getByRole("link", { name: "All", exact: true }).click();
  await expect(page).toHaveURL(/\/shop$/);

  await addHarness(page);
  await page.goto("/cart");
  await page.getByRole("button", { name: "Remove Everyday Walk Harness" }).click();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("link", { name: "Checkout" })).toBeVisible();
});

test("a published staff product appears in the shop", async ({ page }) => {
  await page.goto("/staff/products/new");
  await page.getByLabel("Name", { exact: true }).fill("Browser Made Bandana");
  await page.getByLabel("Price (₹)", { exact: true }).fill("299");
  await page.getByLabel("Status").selectOption("active");
  await page.getByLabel("SKU").fill("NP-NEW-1");
  await page.getByLabel("Available stock").fill("4");
  await page.getByRole("button", { name: "Save product" }).click();
  await page.waitForURL("**/staff/products");
  await page.goto("/products/browser-made-bandana");
  await expect(page.getByRole("heading", { name: "Browser Made Bandana" })).toBeVisible();
});

test("changes reach a second tab without a write loop", async ({ context }) => {
  const first = await context.newPage();
  const second = await context.newPage();
  await second.goto("/cart");
  await first.goto("/products/cloud-nap-blanket");
  await first.locator("main .option:not([disabled])").first().click();
  await first.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(second.getByRole("button", { name: "Bag, 1 items" })).toBeVisible();
});
