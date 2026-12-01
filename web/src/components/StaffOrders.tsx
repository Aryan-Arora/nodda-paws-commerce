"use client";
import Link from "next/link";
import { useState } from "react";
import { downloadCsv } from "@/lib/csv";
import { money } from "@/lib/money";
import { orderTotal, refunded } from "@/lib/orders";
import { shopStore, useHydrated, useStore } from "@/lib/store";
import type { OrderStatus } from "@/lib/types";

const queue: OrderStatus[] = ["New", "Packing", "Shipped", "Delivered"];
const others: OrderStatus[] = ["Awaiting payment", "Payment failed", "Cancelled"];

export function StaffOrders() {
  const { orders } = useStore(shopStore);
  const hydrated = useHydrated();
  const [view, setView] = useState("queue");
  if (!hydrated) return <p>Loading orders…</p>;
  if (!orders.length)
    return (
      <div className="empty-state">
        <h2>No demo orders yet.</h2>
        <p>Complete the storefront checkout in this browser, then return here.</p>
        <Link className="button" href="/shop">
          Open shop
        </Link>
      </div>
    );
  // The queue holds paid orders only; unpaid ones are never packed.
  const shown = orders.filter((order) =>
    view === "queue" ? queue.includes(order.status) : order.status === view,
  );
  return (
    <div className="stack">
      <div className="cluster">
        <label className="sort">
          Show{" "}
          <select value={view} onChange={(event) => setView(event.target.value)}>
            <option value="queue">Paid order queue</option>
            {[...queue, ...others].map((status) => (
              <option key={status} value={status}>
                {status} ({orders.filter((order) => order.status === status).length})
              </option>
            ))}
          </select>
        </label>
        <button
          className="button secondary"
          type="button"
          onClick={() =>
            downloadCsv("nodda-demo-orders.csv", [
              [
                "Order",
                "Placed",
                "Status",
                "Payment",
                "Customer",
                "Items",
                "Total (INR)",
                "Refunded (INR)",
                "Tracking",
              ],
              ...orders.map((order) => [
                order.id,
                order.createdAt,
                order.status,
                order.payment,
                order.address.name,
                order.items.map((item) => `${item.quantity}x ${item.sku}`).join("; "),
                orderTotal(order) / 100,
                refunded(order) / 100,
                order.tracking ? `${order.tracking.courier} ${order.tracking.reference}` : "",
              ]),
            ])
          }
        >
          Export all orders CSV
        </button>
      </div>
      {shown.length ? (
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Orders">
          <table>
            <thead>
              <tr>
                {["Order", "Customer", "Status", "Payment", "Total"].map((heading) => (
                  <th scope="col" key={heading}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((order) => (
                <tr key={order.token}>
                  <th scope="row">
                    <Link href={`/staff/orders/${order.token}`}>{order.id}</Link>
                  </th>
                  <td>{order.address.name}</td>
                  <td>{order.status}</td>
                  <td>{order.payment}</td>
                  <td>{money(orderTotal(order))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No orders in this view.</p>
      )}
    </div>
  );
}
