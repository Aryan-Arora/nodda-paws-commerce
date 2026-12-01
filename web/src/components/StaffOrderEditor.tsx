"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { money, rupeesToPaise } from "@/lib/money";
import {
  advanceOrder,
  canCancel,
  cancelOrder,
  nextStatus,
  orderTotal,
  recordRefund,
  refunded,
  setTracking,
  type Context,
} from "@/lib/orders";
import { context, shopStore, useHydrated, useStore } from "@/lib/store";
import type { Order, StoreData } from "@/lib/types";

export function StaffOrderEditor({ token }: { token: string }) {
  const { orders } = useStore(shopStore);
  const hydrated = useHydrated();
  if (!hydrated) return <p>Loading order…</p>;
  const order = orders.find((item) => item.token === token);
  if (!order)
    return (
      <div className="empty-state">
        <h2>Order not found.</h2>
        <Link className="button" href="/staff/orders">
          All orders
        </Link>
      </div>
    );
  return <Editor order={order} />;
}

function Editor({ order }: { order: Order }) {
  const [courier, setCourier] = useState(order.tracking?.courier ?? "");
  const [reference, setReference] = useState(order.tracking?.reference ?? "");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [packed, setPacked] = useState<string[]>([]);
  const [message, setMessage] = useState({ ok: true, text: "" });
  const next = nextStatus(order);
  const left = orderTotal(order) - refunded(order);

  function run(action: (data: StoreData, context: Context) => StoreData, done: string) {
    try {
      shopStore.set((data) => action(data, context()));
      setMessage({ ok: true, text: done });
      return true;
    } catch (error) {
      setMessage({ ok: false, text: error instanceof Error ? error.message : "That failed." });
      return false;
    }
  }

  const allPacked = packed.length === order.items.length;

  return (
    <div className="stack">
      <div className="panel stack">
        <p className="eyebrow">{order.id}</p>
        <h2>{order.address.name}</h2>
        <p>
          {order.address.phone} · {order.address.email}
          <br />
          {order.shippingMethod === "pickup"
            ? "Store pickup"
            : [order.address.line1, order.address.line2, order.address.city, order.address.pin]
                .filter(Boolean)
                .join(", ")}
        </p>
        <p>
          Status: <strong>{order.status}</strong> · Payment: <strong>{order.payment}</strong> ·
          Total: <strong>{money(orderTotal(order))}</strong>
        </p>
      </div>
      <fieldset className="panel choices">
        <legend>Packing list</legend>
        {order.items.map((item) => (
          <label className="choice" key={item.variantId}>
            <input
              type="checkbox"
              disabled={order.status !== "Packing"}
              checked={order.status !== "Packing" || packed.includes(item.variantId)}
              onChange={(event) =>
                setPacked((current) =>
                  event.target.checked
                    ? [...current, item.variantId]
                    : current.filter((id) => id !== item.variantId),
                )
              }
              hidden={order.status !== "Packing"}
            />
            {item.quantity} × {item.name} · {item.variantLabel} · {item.sku}
          </label>
        ))}
      </fieldset>
      {["Packing", "Shipped"].includes(order.status) ? (
        <form
          className="panel form-grid"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            run((d, c) => setTracking(d, order.token, courier, reference, c), "Tracking saved.");
          }}
        >
          <h2 className="full">Tracking</h2>
          <div className="field">
            <label htmlFor="courier">Courier</label>
            <input id="courier" value={courier} onChange={(e) => setCourier(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="tracking">Tracking number</label>
            <input id="tracking" value={reference} onChange={(e) => setReference(e.target.value)} />
          </div>
          <button className="button secondary" type="submit">
            Save tracking
          </button>
        </form>
      ) : null}
      <div className="cluster">
        {next ? (
          <button
            className="button"
            type="button"
            disabled={order.status === "Packing" && !allPacked}
            onClick={() => run((d, c) => advanceOrder(d, order.token, c), `Marked ${next}.`)}
          >
            Mark {next}
          </button>
        ) : null}
        {canCancel(order) ? (
          <button
            className="button secondary"
            type="button"
            onClick={() => {
              if (window.confirm(`Cancel ${order.id} and return its stock?`))
                run((d, c) => cancelOrder(d, order.token, c), "Order cancelled.");
            }}
          >
            Cancel order
          </button>
        ) : null}
      </div>
      {order.status === "Packing" && !allPacked ? (
        <p className="hint">Tick every item before marking it shipped.</p>
      ) : null}
      <p className={message.ok ? "hint" : "field-error"} role="status">
        {message.text}
      </p>
      {order.payment === "paid" && left > 0 ? (
        <form
          className="panel form-grid"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            const paise = rupeesToPaise(amount) ?? 0;
            if (run((d, c) => recordRefund(d, order.token, paise, reason, c), "Refund recorded.")) {
              setAmount("");
              setReason("");
            }
          }}
        >
          <h2 className="full">Record a refund</h2>
          <p className="full muted">Up to {money(left)}. This records it; no money moves.</p>
          <div className="field">
            <label htmlFor="refund-amount">Amount (₹)</label>
            <input
              id="refund-amount"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="refund-reason">Reason</label>
            <input id="refund-reason" value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
          <button className="button secondary" type="submit">
            Record refund
          </button>
        </form>
      ) : null}
      <div className="panel">
        <h2>History</h2>
        <ul className="checklist">
          {order.history.map((event, index) => (
            <li key={index}>
              {new Date(event.at).toLocaleString("en-IN")} · {event.text}
            </li>
          ))}
          {order.refunds.map((refund, index) => (
            <li key={`r${index}`}>
              Refunded {money(refund.amountPaise)} ({refund.reason})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
