"use client";
import { FormEvent, useState } from "react";
import { downloadCsv } from "@/lib/csv";
import { adjustStock } from "@/lib/orders";
import { context, shopStore, useHydrated, useStore } from "@/lib/store";

export function StaffInventory() {
  const { products, movements } = useStore(shopStore);
  const hydrated = useHydrated();
  const [target, setTarget] = useState("");
  const [reason, setReason] = useState<"receipt" | "return" | "correction">("receipt");
  const [change, setChange] = useState("");
  const [text, setText] = useState("");
  const [message, setMessage] = useState({ ok: true, text: "" });
  if (!hydrated) return <p>Loading inventory…</p>;

  const rows = products.flatMap((product) =>
    product.variants.map((variant) => ({ product, variant })),
  );
  const names = new Map(products.map((product) => [product.id, product.name]));

  function submit(event: FormEvent) {
    event.preventDefault();
    const [productId, variantId] = target.split("|");
    if (!variantId) return setMessage({ ok: false, text: "Choose a variant." });
    if (!/^-?\d+$/.test(change.trim()))
      return setMessage({ ok: false, text: "Enter a whole number." });
    try {
      shopStore.set((data) =>
        adjustStock(data, productId, variantId, Number(change), reason, text, context()),
      );
      setChange("");
      setText("");
      setMessage({ ok: true, text: "Movement recorded." });
    } catch (error) {
      setMessage({ ok: false, text: error instanceof Error ? error.message : "Not recorded." });
    }
  }

  return (
    <div className="stack">
      <form className="panel form-grid" onSubmit={submit} noValidate>
        <h2 className="full">Record a movement</h2>
        <div className="field full">
          <label htmlFor="movement-variant">Variant</label>
          <select
            id="movement-variant"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
          >
            <option value="">Choose…</option>
            {rows.map(({ product, variant }) => (
              <option key={variant.id} value={`${product.id}|${variant.id}`}>
                {variant.sku} · {product.name} · {variant.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="movement-reason">Reason</label>
          <select
            id="movement-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value as typeof reason)}
          >
            <option value="receipt">Stock received</option>
            <option value="return">Customer return</option>
            <option value="correction">Correction</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="movement-change">Change (use minus to remove)</label>
          <input
            id="movement-change"
            value={change}
            onChange={(event) => setChange(event.target.value)}
          />
        </div>
        <div className="field full">
          <label htmlFor="movement-note">Note (optional)</label>
          <input
            id="movement-note"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <button className="button" type="submit">
          Record movement
        </button>
        <p className={message.ok ? "hint" : "field-error"} role="status">
          {message.text}
        </p>
      </form>

      <h2>Movement history</h2>
      {movements.length ? (
        <>
          <button
            className="button secondary start"
            type="button"
            onClick={() =>
              downloadCsv("nodda-demo-movements.csv", [
                ["Time", "SKU", "Product", "Change", "Reason", "Note"],
                ...movements.map((m) => [
                  m.at,
                  m.sku,
                  names.get(m.productId) ?? "",
                  m.change,
                  m.reason,
                  m.note ?? "",
                ]),
              ])
            }
          >
            Export history CSV
          </button>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Movement history">
            <table>
              <thead>
                <tr>
                  {["Time", "SKU", "Product", "Change", "Reason", "Note"].map((heading) => (
                    <th scope="col" key={heading}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {movements.map((m) => (
                  <tr key={m.id}>
                    <td>{new Date(m.at).toLocaleString("en-IN")}</td>
                    <td>{m.sku}</td>
                    <td>{names.get(m.productId)}</td>
                    <td>{m.change > 0 ? `+${m.change}` : m.change}</td>
                    <td>{m.reason}</td>
                    <td>{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p>No movements yet. The quantities below are the demo opening balances.</p>
      )}

      <h2>Available now</h2>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Available stock">
        <table>
          <thead>
            <tr>
              {["SKU", "Product", "Variant", "Available"].map((heading) => (
                <th scope="col" key={heading}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ product, variant }) => (
              <tr key={variant.id}>
                <td>{variant.sku}</td>
                <td>{product.name}</td>
                <td>{variant.label}</td>
                <td>{variant.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
