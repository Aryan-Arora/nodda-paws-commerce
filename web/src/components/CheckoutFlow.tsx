"use client";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { activeProducts } from "@/lib/catalogue";
import { cartSubtotal } from "@/lib/cart";
import { emailPattern, money, phonePattern, pinPattern } from "@/lib/config";
import { checkoutService } from "@/lib/services";
import type { Address } from "@/lib/types";
import { useCart } from "./CartProvider";
const empty: Address = {
  name: "",
  phone: "",
  email: "",
  line1: "",
  line2: "",
  city: "New Delhi",
  state: "Delhi",
  pin: "",
};
export function CheckoutFlow() {
  const router = useRouter(),
    { lines, clear } = useCart(),
    [step, setStep] = useState(1),
    [address, setAddress] = useState(empty),
    [shipping, setShipping] = useState<"standard" | "pickup">("standard"),
    [discount, setDiscount] = useState(""),
    [payment, setPayment] = useState<"success" | "pending" | "failed">("success"),
    [busy, setBusy] = useState(false),
    [errors, setErrors] = useState<Record<string, string>>({});
  const subtotal = cartSubtotal(lines, activeProducts),
    shippingPaise = shipping === "standard" ? 9900 : 0,
    discountPaise = discount.toUpperCase() === "NODDY10" ? Math.round(subtotal * 0.1) : 0,
    total = subtotal + shippingPaise - discountPaise;
  const serviceable = useMemo(() => address.pin.startsWith("110"), [address.pin]);
  function validate() {
    const next: Record<string, string> = {};
    if (address.name.trim().length < 2) next.name = "Enter your name.";
    if (!phonePattern.test(address.phone))
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!emailPattern.test(address.email)) next.email = "Enter a valid email.";
    if (address.line1.trim().length < 5) next.line1 = "Enter a complete address.";
    if (!pinPattern.test(address.pin)) next.pin = "Enter a 6-digit PIN.";
    else if (!serviceable) next.pin = "This demo currently recognises Delhi 110xxx PINs only.";
    setErrors(next);
    return !Object.keys(next).length;
  }
  function continueAddress(e: FormEvent) {
    e.preventDefault();
    if (validate()) setStep(2);
  }
  async function place() {
    if (busy || !lines.length) return;
    setBusy(true);
    try {
      const order = await checkoutService.placeOrder({
        items: lines,
        address,
        payment,
        subtotalPaise: subtotal,
        shippingPaise,
        discountPaise,
      });
      if (payment !== "failed") clear();
      router.push("/orders/" + order.token);
    } finally {
      setBusy(false);
    }
  }
  if (!lines.length)
    return (
      <div className="empty-state">
        <h2>Your bag is empty.</h2>
        <p>Add a demo product before trying checkout.</p>
        <a className="button" href="/shop">
          Go to shop
        </a>
      </div>
    );
  return (
    <div className="product-layout">
      <div className="panel">
        <div className="steps" aria-label={"Step " + step + " of 3"}>
          {[1, 2, 3].map((n) => (
            <span key={n} className={"step " + (n <= step ? "active" : "")} />
          ))}
        </div>
        {step === 1 ? (
          <form onSubmit={continueAddress} className="form-grid" noValidate>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                value={address.name}
                onChange={(e) => setAddress({ ...address, name: e.target.value })}
              />
              {errors.name ? <span className="field-error">{errors.name}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="phone">Mobile</label>
              <input
                id="phone"
                inputMode="numeric"
                value={address.phone}
                onChange={(e) =>
                  setAddress({ ...address, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
                }
              />
              {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
            </div>
            <div className="field full">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={address.email}
                onChange={(e) => setAddress({ ...address, email: e.target.value })}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>
            <div className="field full">
              <label htmlFor="line1">Address</label>
              <input
                id="line1"
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
              />
              {errors.line1 ? <span className="field-error">{errors.line1}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="pin">PIN code</label>
              <input
                id="pin"
                inputMode="numeric"
                value={address.pin}
                onChange={(e) =>
                  setAddress({ ...address, pin: e.target.value.replace(/\D/g, "").slice(0, 6) })
                }
              />
              {errors.pin ? <span className="field-error">{errors.pin}</span> : null}
            </div>
            <button className="button full" type="submit">
              Continue to delivery
            </button>
          </form>
        ) : null}
        {step === 2 ? (
          <div className="stack">
            <h2>Delivery method</h2>
            <label className="panel">
              <input
                type="radio"
                checked={shipping === "standard"}
                onChange={() => setShipping("standard")}
              />{" "}
              Demo local delivery · {money(9900)}
            </label>
            <label className="panel">
              <input
                type="radio"
                checked={shipping === "pickup"}
                onChange={() => setShipping("pickup")}
              />{" "}
              Demo store pickup · Free
            </label>
            <div className="field">
              <label htmlFor="discount">Demo discount code</label>
              <input
                id="discount"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                placeholder="Try NODDY10"
              />
            </div>
            <div className="cluster">
              <button className="button secondary" onClick={() => setStep(1)}>
                Back
              </button>
              <button className="button" onClick={() => setStep(3)}>
                Continue to mock payment
              </button>
            </div>
          </div>
        ) : null}
        {step === 3 ? (
          <div className="stack">
            <h2>Mock payment outcome</h2>
            <p>
              No card fields are shown and no payment is collected. Choose a state to test order
              handling.
            </p>
            {(["success", "pending", "failed"] as const).map((value) => (
              <label className="panel" key={value}>
                <input
                  type="radio"
                  checked={payment === value}
                  onChange={() => setPayment(value)}
                />{" "}
                {value[0].toUpperCase() + value.slice(1)}
              </label>
            ))}
            <div className="cluster">
              <button className="button secondary" onClick={() => setStep(2)}>
                Back
              </button>
              <button className="button dark" disabled={busy} onClick={place}>
                {busy
                  ? "Creating demo order…"
                  : payment === "failed"
                    ? "Test failed payment"
                    : "Place demo order"}
              </button>
            </div>
          </div>
        ) : null}
      </div>
      <aside className="panel stack">
        <h2>Order summary</h2>
        {lines.map((line) => {
          const p = activeProducts.find((item) => item.id === line.productId);
          return (
            <div className="summary-row" key={line.key}>
              <span>
                {line.quantity} × {p?.name}
              </span>
              <strong>{money((p?.pricePaise ?? 0) * line.quantity)}</strong>
            </div>
          );
        })}
        <hr />
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{money(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span>{money(shippingPaise)}</span>
        </div>
        <div className="summary-row">
          <span>Discount</span>
          <span>−{money(discountPaise)}</span>
        </div>
        <div className="cart-total">
          <span>Total</span>
          <span>{money(total)}</span>
        </div>
      </aside>
    </div>
  );
}
