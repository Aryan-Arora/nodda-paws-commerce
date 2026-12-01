"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { DemoOrder } from "@/lib/types";
import { demoStorage } from "@/lib/services";
import { money } from "@/lib/config";
export function OrderView({ token }: { token: string }) {
  const [order, setOrder] = useState<DemoOrder | null | undefined>();
  useEffect(
    () =>
      setOrder(
        demoStorage
          .readLocal<DemoOrder[]>(demoStorage.ORDERS_KEY, [])
          .find((item) => item.token === token) ?? null,
      ),
    [token],
  );
  if (order === undefined) return <p>Loading demo order…</p>;
  if (!order)
    return (
      <div className="empty-state">
        <h2>Demo order not found.</h2>
        <p>Order links live only in this browser.</p>
        <Link className="button" href="/shop">
          Return to shop
        </Link>
      </div>
    );
  const statuses = ["New", "Packing", "Shipped", "Delivered"],
    index = statuses.indexOf(order.status);
  return (
    <div className="stack">
      <div className="panel">
        <p className="eyebrow">Order {order.id}</p>
        <h1>
          {order.payment === "failed"
            ? "Payment needs another try."
            : order.payment === "pending"
              ? "Payment is pending."
              : "Thanks—your demo order is in."}
        </h1>
        <p>
          Created {new Date(order.createdAt).toLocaleString("en-IN")}. This is a browser-only
          demonstration.
        </p>
      </div>
      <div className="status-timeline">
        {statuses.map((status, i) => (
          <div className={"status-step " + (i <= index ? "done" : "")} key={status}>
            <strong>{status}</strong>
          </div>
        ))}
      </div>
      <div className="panel">
        <h2>Summary</h2>
        <p>
          {order.items.length} line items ·{" "}
          {money(order.subtotalPaise + order.shippingPaise - order.discountPaise)}
        </p>
        <p>
          Payment state: <strong>{order.payment}</strong>
        </p>
        <p>
          Delivery to: {order.address.name}, {order.address.line1}, {order.address.pin}
        </p>
        {order.payment === "failed" ? (
          <Link className="button" href="/checkout">
            Retry mock payment
          </Link>
        ) : null}
      </div>
    </div>
  );
}
