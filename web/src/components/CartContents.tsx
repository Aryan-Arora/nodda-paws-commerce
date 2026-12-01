"use client";
import Link from "next/link";
import { activeProducts } from "@/lib/catalogue";
import { cartSubtotal } from "@/lib/cart";
import { money } from "@/lib/config";
import { useCart } from "./CartProvider";
import { PlaceholderArt } from "./PlaceholderArt";
export function CartContents({ compact = false }: { compact?: boolean }) {
  const { lines, setQuantity, remove, closeCart } = useCart(),
    subtotal = cartSubtotal(lines, activeProducts);
  if (!lines.length)
    return (
      <div className="empty-state">
        <p className="eyebrow">Your bag</p>
        <h2>Nothing here yet.</h2>
        <p>Let’s find something good.</p>
        <Link className="button" href="/shop" onClick={closeCart}>
          Browse the shop
        </Link>
      </div>
    );
  return (
    <div className="stack">
      <div className="cart-lines">
        {lines.map((line) => {
          const product = activeProducts.find((item) => item.id === line.productId),
            variant = product?.variants.find((item) => item.id === line.variantId);
          if (!product || !variant) return null;
          return (
            <article className="cart-line" key={line.key}>
              <PlaceholderArt scene={`product-${product.id}`} alt="Demo product placeholder" />
              <div>
                <h3>{product.name}</h3>
                <p className="muted">{variant.label}</p>
                <div className="quantity">
                  <button
                    type="button"
                    onClick={() => setQuantity(line.key, line.quantity - 1)}
                    aria-label={`Decrease ${product.name}`}
                  >
                    −
                  </button>
                  <output>{line.quantity}</output>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(line.key, Math.min(variant.stock, line.quantity + 1))
                    }
                    aria-label={`Increase ${product.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
              <div>
                <strong>{money((variant.pricePaise ?? product.pricePaise) * line.quantity)}</strong>
                <button className="button ghost" type="button" onClick={() => remove(line.key)}>
                  Remove
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <div className="cart-total">
        <span>Subtotal</span>
        <span>{money(subtotal)}</span>
      </div>
      <p className="muted">Demo shipping and discounts are calculated in checkout.</p>
      <div className="cluster">
        <Link className="button secondary" href="/cart" onClick={closeCart}>
          View bag
        </Link>
        <Link className="button" href="/checkout" onClick={closeCart}>
          Demo checkout
        </Link>
      </div>
      {compact ? null : (
        <p className="notice">
          This is a front-end demo. No payment will be collected and no order reaches Nodda Paws.
        </p>
      )}
    </div>
  );
}
