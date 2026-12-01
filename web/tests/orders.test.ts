import test from "node:test";
import assert from "node:assert/strict";
import { addLine } from "../src/lib/cart.ts";
import { seedProducts } from "../src/lib/catalogue.ts";
import {
  adjustStock,
  advanceOrder,
  cancelOrder,
  placeOrder,
  recordRefund,
  resolvePayment,
  saveProduct,
  setTracking,
  type PlaceOrderInput,
} from "../src/lib/orders.ts";
import type { StoreData } from "../src/lib/types.ts";

let id = 0;
const context = { now: "2026-12-01T10:00:00.000Z", newId: () => `id-${++id}` };
const empty: StoreData = { products: seedProducts, movements: [], orders: [] };
const knit = seedProducts[0];
const variantId = knit.variants[0].id;
const stock = (data: StoreData) => data.products[0].variants[0].stock;

const input = (patch: Partial<PlaceOrderInput> = {}): PlaceOrderInput => ({
  lines: addLine([], seedProducts, knit.id, variantId, 2).lines,
  address: {
    name: "Demo Person",
    phone: "9876543210",
    email: "demo@example.com",
    line1: "12 Demo Street",
    city: "New Delhi",
    state: "Delhi",
    pin: "110018",
  },
  shippingMethod: "delivery",
  code: "",
  payment: "paid",
  ...patch,
});

test("a paid order takes stock and snapshots what was bought", () => {
  const { data, order } = placeOrder(empty, input(), context);
  assert.equal(stock(data), 0);
  assert.equal(order.status, "New");
  assert.equal(order.items[0].name, knit.name);
  assert.equal(data.movements[0].reason, "sale");
  assert.equal(stock(empty), 2, "input is not mutated");
});

test("an order is refused when stock has gone", () => {
  const { data } = placeOrder(empty, input(), context);
  assert.throws(() => placeOrder(data, input(), context), /changed/);
});

test("delivery outside the demo area is refused", () => {
  const far = input();
  far.address.pin = "400001";
  assert.throws(() => placeOrder(empty, far, context), /Delivery/);
});

test("a pending payment reserves stock and failure releases it", () => {
  const { data, order } = placeOrder(empty, input({ payment: "pending" }), context);
  assert.equal(order.status, "Awaiting payment");
  assert.equal(stock(data), 0);
  assert.throws(() => advanceOrder(data, order.token, context), /no next step/);
  const failed = resolvePayment(data, order.token, "failed", context);
  assert.equal(failed.orders[0].status, "Payment failed");
  assert.equal(stock(failed), 2);
  assert.throws(() => resolvePayment(failed, order.token, "paid", context), /settled/);
});

test("orders move one step at a time and need tracking to ship", () => {
  const placed = placeOrder(empty, input(), context);
  const token = placed.order.token;
  const packing = advanceOrder(placed.data, token, context);
  assert.equal(packing.orders[0].status, "Packing");
  assert.throws(() => advanceOrder(packing, token, context), /tracking/);
  const tracked = setTracking(packing, token, "Demo Courier", "AB123", context);
  const shipped = advanceOrder(tracked, token, context);
  assert.equal(shipped.orders[0].status, "Shipped");
  assert.throws(() => cancelOrder(shipped, token, context), /unshipped/);
});

test("cancelling returns stock and keeps the order", () => {
  const placed = placeOrder(empty, input(), context);
  const cancelled = cancelOrder(placed.data, placed.order.token, context);
  assert.equal(cancelled.orders.length, 1);
  assert.equal(stock(cancelled), 2);
});

test("refunds cannot exceed what was paid", () => {
  const { data, order } = placeOrder(empty, input(), context);
  const total = order.subtotalPaise + order.shippingPaise;
  const once = recordRefund(data, order.token, total, "Damaged", context);
  assert.throws(() => recordRefund(once, order.token, 1, "Again", context), /refundable/);
});

test("saving a product keeps every variant and records stock changes", () => {
  const harness = seedProducts[1];
  const edited = {
    ...harness,
    pricePaise: 99900,
    variants: harness.variants.map((v, i) => (i === 1 ? { ...v, stock: v.stock + 3 } : v)),
  };
  const data = saveProduct(empty, edited, context);
  assert.equal(data.products[1].variants.length, harness.variants.length);
  assert.equal(data.movements.length, 1);
  assert.equal(data.movements[0].change, 3);
  assert.equal(data.movements[0].reason, "correction");
});

test("stock cannot go below zero", () => {
  assert.throws(
    () => adjustStock(empty, knit.id, variantId, -3, "correction", "", context),
    /available/,
  );
});
