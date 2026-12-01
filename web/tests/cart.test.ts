import test from "node:test";
import assert from "node:assert/strict";
import { addLine, quote, reviewCart, updateQuantity } from "../src/lib/cart.ts";
import { seedProducts } from "../src/lib/catalogue.ts";

const knit = seedProducts[0]; // two in stock
const [knitVariant] = knit.variants;

test("adding merges the same variant and stops at stock", () => {
  const one = addLine([], seedProducts, knit.id, knitVariant.id, 1);
  const more = addLine(one.lines, seedProducts, knit.id, knitVariant.id, 9);
  assert.equal(more.lines.length, 1);
  assert.equal(more.lines[0].quantity, 2);
  assert.equal(more.added, 1);
  assert.equal(addLine(more.lines, seedProducts, knit.id, knitVariant.id, 1).added, 0);
});

test("drafts, discontinued and sold-out items cannot be added", () => {
  const blocked = [
    seedProducts.find((p) => p.status === "draft")!,
    seedProducts.find((p) => p.status === "discontinued")!,
    seedProducts.find((p) => p.variants.every((v) => v.stock === 0))!,
  ];
  for (const product of blocked)
    assert.equal(addLine([], seedProducts, product.id, product.variants[0].id, 1).added, 0);
});

test("a variant with its own price is charged at that price", () => {
  const product = seedProducts.find((p) => p.variants.some((v) => v.pricePaise))!;
  const variant = product.variants.find((v) => v.pricePaise)!;
  const { lines } = addLine([], seedProducts, product.id, variant.id, 2);
  assert.equal(reviewCart(lines, seedProducts).subtotalPaise, variant.pricePaise! * 2);
});

test("review flags price, stock and availability changes and never charges the unavailable", () => {
  const { lines } = addLine([], seedProducts, knit.id, knitVariant.id, 2);
  const change = (patch: object) =>
    seedProducts.map((p) => (p.id === knit.id ? { ...p, ...patch } : p));
  assert.equal(reviewCart(lines, change({ pricePaise: 50000 })).lines[0].issue?.type, "price");
  assert.equal(
    reviewCart(lines, change({ variants: [{ ...knitVariant, stock: 1 }] })).lines[0].issue?.type,
    "quantity",
  );
  const gone = reviewCart(lines, change({ status: "draft" }));
  assert.equal(gone.lines[0].issue?.type, "unavailable");
  assert.equal(gone.subtotalPaise, 0);
});

test("quantity zero removes a line", () => {
  const { lines } = addLine([], seedProducts, knit.id, knitVariant.id, 1);
  assert.deepEqual(updateQuantity(lines, lines[0].key, 0), []);
});

test("quote works in integer paise", () => {
  assert.deepEqual(quote(100050, "delivery", " noddy10 "), {
    subtotalPaise: 100050,
    shippingPaise: 9900,
    discountPaise: 10005,
    totalPaise: 99945,
  });
  assert.equal(quote(100000, "pickup", "nope").totalPaise, 100000);
});
