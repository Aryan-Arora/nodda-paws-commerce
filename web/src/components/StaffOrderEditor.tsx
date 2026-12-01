"use client";
import { useEffect, useState } from "react";
import type { DemoOrder } from "@/lib/types";
import { demoStorage, staffService } from "@/lib/services";
export function StaffOrderEditor({ token }: { token: string }) {
  const [order, setOrder] = useState<DemoOrder | null>();
  useEffect(
    () =>
      setOrder(
        demoStorage
          .readLocal<DemoOrder[]>(demoStorage.ORDERS_KEY, [])
          .find((o) => o.token === token) ?? null,
      ),
    [token],
  );
  if (order === undefined) return <p>Loading…</p>;
  if (!order)
    return (
      <div className="empty-state">
        <h2>Order not found.</h2>
      </div>
    );
  async function update(patch: Partial<DemoOrder>) {
    const next = await staffService.updateOrder(token, patch);
    setOrder(next);
  }
  return (
    <div className="panel stack">
      <p className="eyebrow">{order.id}</p>
      <h2>{order.address.name}</h2>
      <div className="field">
        <label htmlFor="status">Order status</label>
        <select
          id="status"
          value={order.status}
          onChange={(e) => update({ status: e.target.value as DemoOrder["status"] })}
        >
          {["New", "Packing", "Shipped", "Delivered", "Cancelled"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="tracking">Tracking reference</label>
        <input
          id="tracking"
          value={order.tracking ?? ""}
          onChange={(e) => update({ tracking: e.target.value })}
        />
      </div>
      <div className="cluster">
        <button className="button secondary" onClick={() => update({ payment: "refunded" })}>
          Record demo refund
        </button>
        <button className="button secondary" onClick={() => update({ status: "Cancelled" })}>
          Cancel demo order
        </button>
      </div>
      <p className="notice">All changes are browser-local and are not secure operations.</p>
    </div>
  );
}
