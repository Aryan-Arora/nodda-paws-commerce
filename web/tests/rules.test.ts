import test from "node:test";
import assert from "node:assert/strict";
import { seedProducts, WINTER } from "../src/lib/catalogue.ts";
import { toCsv } from "../src/lib/csv.ts";
import { filterProducts } from "../src/lib/filters.ts";
import { money, rupeesToPaise } from "../src/lib/money.ts";
import { offers, offerStatus, todayInIndia } from "../src/lib/offers.ts";
import { phonePattern, pinPattern, validateProduct } from "../src/lib/validation.ts";

test("phone and PIN validation", () => {
  assert.ok(phonePattern.test("9876543210"));
  assert.ok(!phonePattern.test("1234567890"));
  assert.ok(pinPattern.test("110018"));
  assert.ok(!pinPattern.test("011001"));
});

test("money", () => {
  assert.match(money(49950), /499\.50/);
  assert.equal(rupeesToPaise("1,299.5"), 129950);
  assert.equal(rupeesToPaise("12.345"), null);
  assert.equal(rupeesToPaise("-1"), null);
});

test("filters never show drafts and need one variant to satisfy all of them", () => {
  assert.ok(filterProducts(seedProducts, {}).every((p) => p.status === "active"));
  const winter = filterProducts(seedProducts, { collection: WINTER });
  assert.ok(winter.length >= 4);
  for (const product of filterProducts(seedProducts, { size: "M", colour: "Sky" }))
    assert.ok(product.variants.some((v) => v.size === "M" && v.colour === "Sky"));
});

test("publishing needs a price and unique SKUs", () => {
  const [first, second] = seedProducts;
  const errors = validateProduct(
    { ...second, pricePaise: 0, variants: [{ ...second.variants[0], sku: first.variants[0].sku }] },
    seedProducts,
  );
  assert.ok(errors.price);
  assert.ok(errors[`${second.variants[0].id}-sku`]);
});

test("offer status follows the dates in India", () => {
  const [birthday] = offers;
  assert.equal(offerStatus(birthday, "2026-10-26"), "Upcoming");
  assert.equal(offerStatus(birthday, "2026-10-28"), "Live");
  assert.equal(offerStatus(birthday, "2026-10-29"), "Ended");
  assert.equal(todayInIndia(new Date("2026-10-28T20:00:00Z")), "2026-10-29");
});

test("CSV quotes cells and defuses formulas", () => {
  assert.equal(toCsv([["=SUM(A1)", 'a "b"', -3]]), `"'=SUM(A1)","a ""b""","-3"`);
});
