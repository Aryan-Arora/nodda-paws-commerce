import test from "node:test";
import assert from "node:assert/strict";
import { addLine, availableStock, cartSubtotal, updateQuantity } from "../src/lib/cart.ts";
import { demoProducts } from "../src/lib/catalogue.ts";
test("adds and merges the same product variant", () => {
  const product = demoProducts[0],
    variant = product.variants[0];
  const one = addLine([], {
    productId: product.id,
    variantId: variant.id,
    quantity: 1,
    addedPricePaise: product.pricePaise,
  });
  const two = addLine(one, {
    productId: product.id,
    variantId: variant.id,
    quantity: 2,
    addedPricePaise: product.pricePaise,
  });
  assert.equal(two.length, 1);
  assert.equal(two[0].quantity, 3);
});
test("quantity zero removes a line", () => {
  const line = { key: "p:v", productId: "p", variantId: "v", quantity: 1, addedPricePaise: 100 };
  assert.deepEqual(updateQuantity([line], "p:v", 0), []);
});
test("subtotal uses integer paise", () => {
  const p = demoProducts[0],
    v = p.variants[0],
    line = {
      key: p.id + ":" + v.id,
      productId: p.id,
      variantId: v.id,
      quantity: 3,
      addedPricePaise: p.pricePaise,
    };
  assert.equal(cartSubtotal([line], demoProducts), (v.pricePaise ?? p.pricePaise) * 3);
});
test("stock resolves by variant", () => {
  const p = demoProducts[0],
    v = p.variants[0];
  assert.equal(availableStock(p, v.id), v.stock);
});
