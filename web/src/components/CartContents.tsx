"use client";
import Link from "next/link";
import { useId } from "react";
import { DEMO_DISCOUNT_CODE, maxQuantity, quote, reviewCart } from "@/lib/cart";
import { demoMode, siteConfig, telLink } from "@/lib/config";
import { money } from "@/lib/money";
import { codeStore, shopStore, useHydrated, useStore } from "@/lib/store";
import { useCart } from "./CartProvider";
import { PlaceholderArt } from "./PlaceholderArt";

export function DiscountField() {
  const code = useStore(codeStore);
  const id = useId();
  const applied = code.trim().toUpperCase() === DEMO_DISCOUNT_CODE;
  return (
    <div className="field">
      <label htmlFor={id}>Demo discount code</label>
      <input
        id={id}
        value={code}
        autoComplete="off"
        onChange={(event) => codeStore.set(() => event.target.value)}
      />
      <span className="hint" role="status">
        {applied
          ? "Demo code applied: 10% off items."
          : code
            ? "That code is not recognised."
            : `Try ${DEMO_DISCOUNT_CODE}. Real offers are not connected.`}
      </span>
    </div>
  );
}

export function ShopClosed() {
  return (
    <div className="empty-state">
      <h2>Online ordering isn’t open yet.</h2>
      <p>Call the store or message {siteConfig.instagramHandle} to ask about a product.</p>
      <div className="cluster center">
        <a className="button" href={telLink(siteConfig.phone)}>
          Call {siteConfig.phoneDisplay}
        </a>
        <a
          className="button secondary"
          href={siteConfig.instagram}
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>
      </div>
    </div>
  );
}

export function CartContents({ compact = false }: { compact?: boolean }) {
  const { lines, setQuantity, acceptPrice, remove, undo, removed, closeCart } = useCart();
  const { products } = useStore(shopStore);
  const code = useStore(codeStore);
  const hydrated = useHydrated();
  if (!demoMode) return <ShopClosed />;
  if (!hydrated) return <p className="pending">Opening your bag…</p>;

  const review = reviewCart(lines, products);
  const totals = quote(review.subtotalPaise, "pickup", code);
  const undoNotice = (
    <div role="status">
      {removed ? (
        <p className="notice cluster">
          <span>{removed} removed.</span>
          <button className="button secondary" type="button" onClick={undo}>
            Undo
          </button>
        </p>
      ) : null}
    </div>
  );

  if (!lines.length)
    return (
      <div className="stack">
        {undoNotice}
        <div className="empty-state">
          <h2>Your bag is empty.</h2>
          <p>Let’s find something good.</p>
          <Link className="button" href="/shop" onClick={closeCart}>
            Browse the shop
          </Link>
        </div>
      </div>
    );

  return (
    <div className="stack">
      {undoNotice}
      <ul className="cart-lines">
        {review.lines.map(({ line, product, variant, unitPaise, totalPaise, issue }) => {
          const name = product?.name ?? "A removed product";
          const unavailable = issue?.type === "unavailable";
          return (
            <li className="cart-line" key={line.key}>
              {product ? (
                <PlaceholderArt
                  scene={product.category}
                  tone={Number(product.id.replace(/\D/g, "").slice(-3))}
                  alt=""
                />
              ) : (
                <span />
              )}
              <div>
                <h3>{name}</h3>
                <p className="muted">
                  {variant?.label}
                  {unavailable ? "" : ` · ${money(unitPaise)} each`}
                </p>
                {unavailable ? null : (
                  <div className="quantity">
                    <button
                      type="button"
                      onClick={() => setQuantity(line.key, line.quantity - 1)}
                      aria-label={`Decrease ${name}`}
                    >
                      −
                    </button>
                    <output aria-label={`Quantity of ${name}`}>{line.quantity}</output>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.key, line.quantity + 1)}
                      disabled={!variant || line.quantity >= maxQuantity(variant)}
                      aria-label={`Increase ${name}`}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
              <div className="line-end">
                {unavailable ? null : <strong>{money(totalPaise)}</strong>}
                <button
                  className="button ghost"
                  type="button"
                  onClick={() => remove(line.key)}
                  aria-label={`Remove ${name}`}
                >
                  Remove
                </button>
              </div>
              {issue ? (
                <div className="line-issue">
                  {issue.type === "unavailable" ? (
                    <p>This item is no longer available. Remove it to continue.</p>
                  ) : issue.type === "quantity" ? (
                    <>
                      <p>Only {issue.available} available now.</p>
                      <button
                        className="button secondary"
                        type="button"
                        onClick={() => setQuantity(line.key, issue.available)}
                      >
                        Change to {issue.available}
                      </button>
                    </>
                  ) : (
                    <>
                      <p>
                        The price changed from {money(issue.was)} to {money(issue.now)}.
                      </p>
                      <button
                        className="button secondary"
                        type="button"
                        onClick={() => acceptPrice(line.key, issue.now)}
                      >
                        Accept new price
                      </button>
                    </>
                  )}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {compact ? null : <DiscountField />}
      <div>
        <div className="summary-row">
          <span>Items</span>
          <span>{money(totals.subtotalPaise)}</span>
        </div>
        {totals.discountPaise ? (
          <div className="summary-row">
            <span>Demo discount</span>
            <span>−{money(totals.discountPaise)}</span>
          </div>
        ) : null}
        <div className="summary-row cart-total">
          <span>Before delivery</span>
          <span>{money(totals.totalPaise)}</span>
        </div>
      </div>
      <div className="cluster">
        {compact ? (
          <Link className="button secondary" href="/cart" onClick={closeCart}>
            View bag
          </Link>
        ) : (
          <Link className="button secondary" href="/shop">
            Keep shopping
          </Link>
        )}
        {review.needsReview ? (
          <p className="field-error" role="alert">
            Review the highlighted items before checkout.
          </p>
        ) : (
          <Link className="button" href="/checkout" onClick={closeCart}>
            Checkout
          </Link>
        )}
      </div>
    </div>
  );
}
