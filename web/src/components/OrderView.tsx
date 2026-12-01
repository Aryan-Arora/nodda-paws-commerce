"use client";
import Link from "next/link";
import { money } from "@/lib/money";
import { orderTotal, refunded, resolvePayment } from "@/lib/orders";
import { context, shopStore, useHydrated, useStore } from "@/lib/store";
import type { Order } from "@/lib/types";

const steps = ["New", "Packing", "Shipped", "Delivered"] as const;
const stepLabels = ["Order received", "Packing", "Shipped", "Delivered"];

const headline = (order: Order) =>
  ({
    "Awaiting payment": "Payment is pending.",
    "Payment failed": "Payment didn’t go through.",
    New: "Thanks, your demo order is in.",
    Packing: "Your demo order is being packed.",
    Shipped: "Your demo order is on its way.",
    Delivered: "Your demo order was delivered.",
    Cancelled: "This order was cancelled.",
  })[order.status];

export function OrderView({ token }: { token: string }) {
  const { orders } = useStore(shopStore);
  const hydrated = useHydrated();
  const order = orders.find((item) => item.token === token);
  if (!hydrated) return <p>Loading order…</p>;
  if (!order)
    return (
      <div className="empty-state">
        <h1>Order not found.</h1>
        <p>Demo orders are saved only in the browser that placed them.</p>
        <Link className="button" href="/shop">
          Return to shop
        </Link>
      </div>
    );

  const index = steps.indexOf(order.status as (typeof steps)[number]);
  const settle = (result: "paid" | "failed") =>
    shopStore.set((data) => resolvePayment(data, token, result, context()));
  const pickup = order.shippingMethod === "pickup";

  return (
    <div className="stack narrow">
      <div>
        <p className="eyebrow">Order {order.id}</p>
        <h1>{headline(order)}</h1>
        <p>
          Placed {new Date(order.createdAt).toLocaleString("en-IN")}. A browser-only demonstration:
          nothing was sent to the store.
        </p>
      </div>
      {order.status === "Awaiting payment" ? (
        <div className="notice stack">
          <p>
            This order is not confirmed. Stock is held while the payment is checked. Choose what the
            payment provider would report:
          </p>
          <div className="cluster">
            <button className="button secondary" type="button" onClick={() => settle("paid")}>
              Simulate success
            </button>
            <button className="button secondary" type="button" onClick={() => settle("failed")}>
              Simulate failure
            </button>
          </div>
        </div>
      ) : null}
      {order.status === "Payment failed" ? (
        <div className="notice stack">
          <p>The held stock was released and nothing was charged.</p>
          <Link className="button" href="/shop">
            Shop again
          </Link>
        </div>
      ) : null}
      {index >= 0 ? (
        <ol className="status-timeline">
          {stepLabels.map((label, i) => (
            <li
              className={`status-step ${i <= index ? "done" : ""}`}
              key={label}
              aria-current={i === index ? "step" : undefined}
            >
              <strong>{pickup && label === "Shipped" ? "Ready to collect" : label}</strong>
              <span className="visually-hidden">{i <= index ? " (done)" : " (not yet)"}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {order.tracking ? (
        <p>
          Tracking: <strong>{order.tracking.courier}</strong> {order.tracking.reference}
        </p>
      ) : null}
      <div className="panel stack">
        <h2>Summary</h2>
        {order.items.map((item) => (
          <div className="summary-row" key={item.variantId}>
            <span>
              {item.quantity} × {item.name} <small className="muted">{item.variantLabel}</small>
            </span>
            <strong>{money(item.unitPricePaise * item.quantity)}</strong>
          </div>
        ))}
        <div className="summary-row">
          <span>{pickup ? "Pickup" : "Delivery"}</span>
          <span>{money(order.shippingPaise)}</span>
        </div>
        {order.discountPaise ? (
          <div className="summary-row">
            <span>Discount</span>
            <span>−{money(order.discountPaise)}</span>
          </div>
        ) : null}
        <div className="summary-row cart-total">
          <span>Total</span>
          <span>{money(orderTotal(order))}</span>
        </div>
        {refunded(order) ? <p>Refunded: {money(refunded(order))}</p> : null}
        <p>
          {pickup
            ? `Collection by ${order.address.name}`
            : `Delivery to ${order.address.name}, ${order.address.line1}, ${order.address.city} ${order.address.pin}`}
        </p>
      </div>
    </div>
  );
}
