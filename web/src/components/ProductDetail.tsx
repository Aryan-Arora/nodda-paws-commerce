"use client";
import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { money } from "@/lib/config";
import { useCart } from "./CartProvider";
export function ProductDetail({ product }: { product: Product }) {
  const [selected, setSelected] = useState(""),
    [quantity, setQuantity] = useState(1),
    [error, setError] = useState(""),
    dialog = useRef<HTMLDialogElement>(null),
    { add } = useCart();
  const variant = product.variants.find((v) => v.id === selected);
  function submit() {
    if (!variant) {
      setError("Choose an available option before adding this product.");
      return;
    }
    if (variant.stock < quantity) {
      setError("That quantity is not available in the demo stock.");
      return;
    }
    setError("");
    add({
      productId: product.id,
      variantId: variant.id,
      quantity,
      addedPricePaise: variant.pricePaise ?? product.pricePaise,
    });
  }
  return (
    <div className="product-detail stack">
      <div>
        <p className="eyebrow">{product.category} · demo product</p>
        <h1>{product.name}</h1>
        <p className="price">
          <span>{money(product.pricePaise)}</span>
          {product.compareAtPaise ? <del>{money(product.compareAtPaise)}</del> : null}
        </p>
      </div>
      <p className="lede">{product.description}</p>
      <div>
        <div className="cluster">
          <span className="field-label">Choose an option</span>
          {product.sizes.length ? (
            <button
              className="button ghost"
              type="button"
              onClick={() => dialog.current?.showModal()}
            >
              Size guide
            </button>
          ) : null}
        </div>
        <div className="options">
          {product.variants.map((item) => (
            <button
              type="button"
              className={"option " + (selected === item.id ? "selected" : "")}
              aria-pressed={selected === item.id}
              disabled={item.stock === 0}
              key={item.id}
              onClick={() => {
                setSelected(item.id);
                setError("");
              }}
            >
              {item.label}
              {item.stock === 0 ? " · unavailable" : item.stock <= 3 ? " · low demo stock" : ""}
            </button>
          ))}
        </div>
      </div>
      <div>
        <span className="field-label">Quantity</span>
        <div className="quantity">
          <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            −
          </button>
          <output>{quantity}</output>
          <button type="button" onClick={() => setQuantity((q) => Math.min(10, q + 1))}>
            +
          </button>
        </div>
      </div>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <button
        className="button dark"
        type="button"
        onClick={submit}
        disabled={product.variants.every((v) => v.stock === 0)}
      >
        Add to bag
      </button>
      <div className="notice">
        <strong>Demo fulfilment</strong>
        <p>
          This product, price, stock and delivery information are mock data. Real shipping and
          returns rules are still open.
        </p>
      </div>
      <dialog className="dialog" ref={dialog}>
        <div className="dialog-inner">
          <div className="dialog-head">
            <h2>Demo size guide</h2>
            <button className="icon-button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <p>
            Measure around the widest part of the chest and along the back. These measurements are
            placeholders and must be replaced by the supplier-approved guide.
          </p>
          <table>
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest</th>
                <th>Back</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>S</td>
                <td>Demo 40 cm</td>
                <td>Demo 30 cm</td>
              </tr>
              <tr>
                <td>M</td>
                <td>Demo 50 cm</td>
                <td>Demo 40 cm</td>
              </tr>
              <tr>
                <td>L</td>
                <td>Demo 60 cm</td>
                <td>Demo 50 cm</td>
              </tr>
            </tbody>
          </table>
        </div>
      </dialog>
    </div>
  );
}
