"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { maxQuantity, unitPrice, lineKey } from "@/lib/cart";
import { categoryLabel } from "@/lib/catalogue";
import { siteConfig, telLink } from "@/lib/config";
import { money } from "@/lib/money";
import { shopStore, useHydrated, useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";
import { PlaceholderArt } from "./PlaceholderArt";
import { ProductCard } from "./ProductCard";

export function ProductView({ slug }: { slug: string }) {
  const { products } = useStore(shopStore);
  const hydrated = useHydrated();
  const product = products.find((item) => item.slug === slug);
  const hidden = !product || product.status === "draft";

  if (hidden)
    return (
      <div className="shell section">
        {hydrated || product ? (
          <div className="empty-state">
            <h1>This product isn’t available.</h1>
            <p>It may not be published yet, or the link may be wrong.</p>
            <Link className="button" href="/shop">
              Browse the shop
            </Link>
          </div>
        ) : (
          <p>Loading product…</p>
        )}
      </div>
    );

  const related = products
    .filter(
      (item) =>
        item.category === product.category && item.id !== product.id && item.status === "active",
    )
    .slice(0, 4);
  const tone = Number(product.id.replace(/\D/g, "").slice(-3));

  return (
    <>
      <div className="shell section-tight">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/shop">Shop</Link>
            </li>
            <li>
              <Link href={`/collections/${product.category}`}>
                {categoryLabel(product.category)}
              </Link>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <div className="product-layout">
          <div className={`gallery ${product.missingSecondImage ? "single" : ""}`}>
            <PlaceholderArt
              scene={product.category}
              tone={tone}
              alt={`Placeholder picture for ${product.name}`}
            />
            {product.missingSecondImage ? null : (
              <PlaceholderArt
                scene={product.category}
                tone={tone}
                view="detail"
                alt={`Placeholder close-up for ${product.name}`}
              />
            )}
          </div>
          <Buy key={product.id} product={product} />
        </div>
      </div>
      {related.length ? (
        <section className="section scrapbook">
          <div className="shell">
            <h2>You may also like</h2>
            <div className="card-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

function Buy({ product }: { product: Product }) {
  const only = product.variants.length === 1 ? product.variants[0] : undefined;
  const [selected, setSelected] = useState(only && only.stock > 0 ? only.id : "");
  const [wanted, setWanted] = useState(1);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const options = useRef<HTMLDivElement>(null);
  const { add, lines } = useCart();

  const variant = product.variants.find((item) => item.id === selected);
  const inBag = variant
    ? (lines.find((line) => line.key === lineKey(product.id, variant.id))?.quantity ?? 0)
    : 0;
  const room = variant ? Math.max(0, maxQuantity(variant) - inBag) : 1;
  const quantity = Math.min(wanted, Math.max(1, room));
  const price = unitPrice(product, variant);
  const soldOut = product.variants.every((item) => item.stock === 0);
  const discontinued = product.status === "discontinued";

  function submit() {
    if (!variant || variant.stock === 0) {
      setError("Choose an available option first.");
      options.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
      return;
    }
    const added = add(product.id, variant.id, quantity);
    setError(added ? "" : "Your bag already holds all the stock available for this option.");
    if (added) setWanted(1);
  }

  return (
    <div className="product-detail stack">
      <div>
        <p className="eyebrow">{categoryLabel(product.category)}</p>
        <h1>{product.name}</h1>
        <p className="price" aria-live="polite">
          <span>{money(price)}</span>
          {product.compareAtPaise && price === product.pricePaise ? (
            <del aria-label={`Earlier price ${money(product.compareAtPaise)}`}>
              {money(product.compareAtPaise)}
            </del>
          ) : null}
        </p>
      </div>
      <p>{product.description}</p>
      {discontinued ? (
        <div className="notice">
          <strong>No longer sold.</strong>
          <p>This page stays so older links and orders still make sense.</p>
        </div>
      ) : (
        <>
          <div ref={options}>
            <div className="cluster spread">
              <span className="field-label" id="option-label">
                Choose an option
              </span>
              {product.category === "clothing" ? (
                <button
                  className="button ghost"
                  type="button"
                  onClick={() => dialog.current?.showModal()}
                >
                  Size guide
                </button>
              ) : null}
            </div>
            <div className="options" role="group" aria-labelledby="option-label">
              {product.variants.map((item) => (
                <button
                  type="button"
                  className={`option ${selected === item.id ? "selected" : ""}`}
                  aria-pressed={selected === item.id}
                  disabled={item.stock === 0}
                  key={item.id}
                  onClick={() => {
                    setSelected(item.id);
                    setWanted(1);
                    setError("");
                  }}
                >
                  {item.label}
                  {item.stock === 0
                    ? " · sold out"
                    : item.stock <= 3
                      ? ` · ${item.stock} left`
                      : ""}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="field-label">Quantity</span>
            <div className="quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setWanted(quantity - 1)}
              >
                −
              </button>
              <output aria-label="Quantity">{quantity}</output>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={!variant || quantity >= room}
                onClick={() => setWanted(quantity + 1)}
              >
                +
              </button>
            </div>
            {inBag ? <p className="hint">{inBag} already in your bag.</p> : null}
          </div>
          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="buy-bar">
            <strong className="buy-price">{money(price * quantity)}</strong>
            <button className="button dark" type="button" onClick={submit} disabled={soldOut}>
              {soldOut ? "Sold out" : "Add to bag"}
            </button>
          </div>
        </>
      )}
      <p className="muted">
        Delivery charges and times are not confirmed yet. Questions? Call{" "}
        <a href={telLink(siteConfig.phone)}>{siteConfig.phoneDisplay}</a>.
      </p>
      <dialog className="dialog" ref={dialog} aria-labelledby="size-title">
        <div className="dialog-inner">
          <div className="dialog-head">
            <h2 id="size-title">Size guide</h2>
            <button className="icon-button" type="button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <p>
            Measure around the widest part of the chest and along the back. These figures are
            samples only until a supplier’s guide is added.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Size</th>
                <th scope="col">Chest</th>
                <th scope="col">Back</th>
              </tr>
            </thead>
            <tbody>
              {["XS", "S", "M", "L", "XL"].map((size, index) => (
                <tr key={size}>
                  <th scope="row">{size}</th>
                  <td>{30 + index * 10} cm</td>
                  <td>{22 + index * 8} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </div>
  );
}
