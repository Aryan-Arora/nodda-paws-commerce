import { expect, test, type Page } from "@playwright/test";

type Line = { productId: string; quantity: number };

const bag = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("nodda-cart-v1") ?? "[]") as Line[]);

async function addOnce(page: Page) {
  await page.locator("main .option:not([disabled])").first().click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
  const close = page.locator("dialog[open]").getByRole("button", { name: "Close" });
  if (await close.isVisible().catch(() => false)) await close.click();
}

test("an idle page does not keep writing the bag", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(800);
  const writes = await page.evaluate(async () => {
    let count = 0;
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      count++;
      original.call(this, key, value);
    };
    await new Promise((resolve) => setTimeout(resolve, 1000));
    Storage.prototype.setItem = original;
    return count;
  });
  expect(writes).toBe(0);
});

test("every add to bag is kept", async ({ page }) => {
  await page.goto("/products/cloud-nap-blanket");
  for (let i = 0; i < 4; i++) await addOnce(page);
  await expect.poll(async () => (await bag(page))[0]?.quantity).toBe(4);
});

test("headline and body fonts load", async ({ page }) => {
  await page.goto("/");
  const families = await page.evaluate(async () => {
    await document.fonts.ready;
    return [
      getComputedStyle(document.querySelector("h1")!).fontFamily,
      getComputedStyle(document.body).fontFamily,
      String([...document.fonts].filter((font) => font.status === "loaded").length),
    ];
  });
  expect(families[0]).toMatch(/Paytone/i);
  expect(families[1]).toMatch(/DM.?Sans/i);
  expect(Number(families[2])).toBeGreaterThan(0);
});

test("a draft product cannot be bought", async ({ page }) => {
  // p-34 is a seeded draft.
  await page.goto("/products/daily-detangle-comb");
  await expect(page.getByRole("button", { name: "Add to bag", exact: true })).toHaveCount(0);
});

test("the bag never holds more than the stock", async ({ page }) => {
  // Sunny Day Knit has two in stock.
  await page.goto("/products/sunny-day-knit");
  for (let i = 0; i < 5; i++) await addOnce(page).catch(() => {});
  await expect.poll(async () => (await bag(page))[0]?.quantity).toBe(2);
});

test("editing a product keeps its variants and updates the storefront", async ({ page }) => {
  await page.goto("/staff/products/p-2");
  await page.getByLabel("Price (₹)", { exact: true }).fill("999");
  await page.getByRole("button", { name: /Save/ }).click();
  await page.waitForURL("**/staff/products");
  await page.goto("/products/everyday-walk-harness");
  await expect(page.locator("main .option")).toHaveCount(3);
  await expect(page.locator("main .price").first()).toContainText("999");
});
