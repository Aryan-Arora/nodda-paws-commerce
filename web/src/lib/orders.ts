import { quote, reviewCart } from "./cart.ts";
import type {
  Address,
  CartLine,
  Movement,
  MovementReason,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  ShippingMethod,
  StoreData,
} from "./types.ts";
import { demoDeliverable, validateAddress } from "./validation.ts";

export interface Context {
  now: string;
  newId: () => string;
}

export class StoreError extends Error {}

export const orderTotal = (order: Order) =>
  order.subtotalPaise + order.shippingPaise - order.discountPaise;

export const refunded = (order: Order) =>
  order.refunds.reduce((sum, refund) => sum + refund.amountPaise, 0);

/** Changes available stock for one variant and records why. History is only ever appended. */
function move(
  data: StoreData,
  context: Context,
  productId: string,
  variantId: string,
  change: number,
  reason: MovementReason,
  note?: string,
): StoreData {
  let sku: string | undefined;
  const products = data.products.map((product) =>
    product.id !== productId
      ? product
      : {
          ...product,
          variants: product.variants.map((variant) => {
            if (variant.id !== variantId) return variant;
            if (variant.stock + change < 0)
              throw new StoreError(`Only ${variant.stock} of ${variant.sku} available.`);
            sku = variant.sku;
            return { ...variant, stock: variant.stock + change };
          }),
        },
  );
  // A variant removed since the order was placed has no stock left to change.
  if (sku === undefined) return data;
  const movement: Movement = {
    id: context.newId(),
    at: context.now,
    productId,
    variantId,
    sku,
    change,
    reason,
    note,
  };
  return { ...data, products, movements: [movement, ...data.movements] };
}

function moveItems(
  data: StoreData,
  context: Context,
  order: Order,
  direction: 1 | -1 | 0,
  reason: MovementReason,
) {
  return order.items.reduce(
    (next, item) =>
      move(
        next,
        context,
        item.productId,
        item.variantId,
        direction * item.quantity,
        reason,
        order.id,
      ),
    data,
  );
}

const replaceOrder = (data: StoreData, order: Order): StoreData => ({
  ...data,
  orders: data.orders.map((item) => (item.token === order.token ? order : item)),
});

const note = (order: Order, context: Context, text: string) => [
  ...order.history,
  { at: context.now, text },
];

export interface PlaceOrderInput {
  lines: CartLine[];
  address: Address;
  shippingMethod: ShippingMethod;
  code: string;
  payment: "paid" | "pending";
}

/**
 * Re-checks prices, stock and delivery before creating an order.
 * A failed payment never reaches this function, so it creates nothing and keeps the bag.
 */
export function placeOrder(data: StoreData, input: PlaceOrderInput, context: Context) {
  const review = reviewCart(input.lines, data.products);
  if (!input.lines.length) throw new StoreError("Your bag is empty.");
  if (review.needsReview)
    throw new StoreError("Something in your bag changed. Review it before paying.");
  if (Object.keys(validateAddress(input.address)).length)
    throw new StoreError("Check your contact and address details.");
  if (input.shippingMethod === "delivery" && !demoDeliverable(input.address.pin))
    throw new StoreError("Delivery is not available for this PIN code.");
  const totals = quote(review.subtotalPaise, input.shippingMethod, input.code);
  const items: OrderItem[] = review.lines.map(({ line, product, variant, unitPaise }) => ({
    productId: line.productId,
    variantId: line.variantId,
    name: product!.name,
    variantLabel: variant!.label,
    sku: variant!.sku,
    unitPricePaise: unitPaise,
    quantity: line.quantity,
  }));
  const token = context.newId();
  const paid = input.payment === "paid";
  const order: Order = {
    token,
    id: `NP-${String(1001 + data.orders.length)}`,
    createdAt: context.now,
    status: paid ? "New" : "Awaiting payment",
    payment: input.payment,
    shippingMethod: input.shippingMethod,
    items,
    address: input.address,
    subtotalPaise: totals.subtotalPaise,
    shippingPaise: totals.shippingPaise,
    discountPaise: totals.discountPaise,
    refunds: [],
    history: [
      {
        at: context.now,
        text: paid ? "Demo payment confirmed" : "Waiting for demo payment confirmation",
      },
    ],
  };
  const stocked = moveItems(data, context, order, -1, paid ? "sale" : "reservation");
  return { data: { ...stocked, orders: [order, ...stocked.orders] }, order };
}

function getOrder(data: StoreData, token: string) {
  const order = data.orders.find((item) => item.token === token);
  if (!order) throw new StoreError("Order not found.");
  return order;
}

/** Settles a pending payment: success turns the reservation into a sale, failure releases it. */
export function resolvePayment(
  data: StoreData,
  token: string,
  result: "paid" | "failed",
  context: Context,
): StoreData {
  const order = getOrder(data, token);
  if (order.status !== "Awaiting payment") throw new StoreError("This payment is already settled.");
  const paid = result === "paid";
  const next: Order = {
    ...order,
    payment: result,
    status: paid ? "New" : "Payment failed",
    history: note(order, context, paid ? "Demo payment confirmed" : "Demo payment failed"),
  };
  const stocked = moveItems(data, context, order, paid ? 0 : 1, paid ? "sale" : "release");
  return replaceOrder(stocked, next);
}

const nextStep: Partial<Record<OrderStatus, OrderStatus>> = {
  New: "Packing",
  Packing: "Shipped",
  Shipped: "Delivered",
};

export const nextStatus = (order: Order) => nextStep[order.status];
export const canCancel = (order: Order) => ["New", "Packing"].includes(order.status);

export function advanceOrder(data: StoreData, token: string, context: Context): StoreData {
  const order = getOrder(data, token);
  const status = nextStatus(order);
  if (!status) throw new StoreError("This order has no next step.");
  if (status === "Shipped" && order.shippingMethod === "delivery" && !order.tracking)
    throw new StoreError("Save the courier and tracking number before marking it shipped.");
  return replaceOrder(data, {
    ...order,
    status,
    history: note(order, context, `Marked ${status}`),
  });
}

export function setTracking(
  data: StoreData,
  token: string,
  courier: string,
  reference: string,
  context: Context,
): StoreData {
  const order = getOrder(data, token);
  if (!["Packing", "Shipped"].includes(order.status))
    throw new StoreError("Tracking can be added while packing or after shipping.");
  if (!courier.trim() || !reference.trim())
    throw new StoreError("Enter both the courier and the tracking number.");
  return replaceOrder(data, {
    ...order,
    tracking: { courier: courier.trim(), reference: reference.trim() },
    history: note(order, context, `Tracking saved: ${courier.trim()} ${reference.trim()}`),
  });
}

export function cancelOrder(data: StoreData, token: string, context: Context): StoreData {
  const order = getOrder(data, token);
  if (!canCancel(order)) throw new StoreError("Only unshipped orders can be cancelled.");
  const stocked = moveItems(data, context, order, 1, "cancellation");
  return replaceOrder(stocked, {
    ...order,
    status: "Cancelled",
    history: note(order, context, "Order cancelled and stock returned"),
  });
}

export function recordRefund(
  data: StoreData,
  token: string,
  amountPaise: number,
  reason: string,
  context: Context,
): StoreData {
  const order = getOrder(data, token);
  if (order.payment !== "paid") throw new StoreError("Only a paid order can be refunded.");
  const left = orderTotal(order) - refunded(order);
  if (!Number.isInteger(amountPaise) || amountPaise <= 0 || amountPaise > left)
    throw new StoreError("Enter an amount up to what is still refundable.");
  if (!reason.trim()) throw new StoreError("Record why this refund was made.");
  return replaceOrder(data, {
    ...order,
    refunds: [...order.refunds, { amountPaise, reason: reason.trim(), at: context.now }],
    history: note(order, context, `Refund recorded: ${reason.trim()}`),
  });
}

/** Saves a product edit; any stock difference is written to the movement history. */
export function saveProduct(data: StoreData, product: Product, context: Context): StoreData {
  const previous = data.products.find((item) => item.id === product.id);
  const base: Product = {
    ...product,
    variants: product.variants.map((variant) => ({
      ...variant,
      stock: previous?.variants.find((item) => item.id === variant.id)?.stock ?? 0,
    })),
  };
  const products = previous
    ? data.products.map((item) => (item.id === product.id ? base : item))
    : [base, ...data.products];
  return product.variants.reduce(
    (next, variant) => {
      const current = base.variants.find((item) => item.id === variant.id)!.stock;
      const change = variant.stock - current;
      if (!change) return next;
      const isNew = !previous?.variants.some((item) => item.id === variant.id);
      return move(
        next,
        context,
        product.id,
        variant.id,
        change,
        isNew ? "receipt" : "correction",
        "Product editor",
      );
    },
    { ...data, products },
  );
}

export function adjustStock(
  data: StoreData,
  productId: string,
  variantId: string,
  change: number,
  reason: "receipt" | "return" | "correction",
  text: string,
  context: Context,
): StoreData {
  if (!Number.isInteger(change) || change === 0)
    throw new StoreError("Enter a whole number other than zero.");
  if (reason !== "correction" && change < 0)
    throw new StoreError("Receipts and returns add stock. Use a correction to remove it.");
  return move(data, context, productId, variantId, change, reason, text.trim() || undefined);
}
