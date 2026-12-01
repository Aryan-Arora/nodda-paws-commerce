"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { DEMO_DELIVERY_PAISE, quote, reviewCart } from "@/lib/cart";
import { demoMode } from "@/lib/config";
import { money } from "@/lib/money";
import { placeOrder } from "@/lib/orders";
import { codeStore, context, shopStore, useHydrated, useStore } from "@/lib/store";
import type { Address, PaymentState, ShippingMethod } from "@/lib/types";
import { demoDeliverable, validateAddress, type Errors } from "@/lib/validation";
import { DiscountField, ShopClosed } from "./CartContents";
import { useCart } from "./CartProvider";
import { Field, focusFirstInvalid } from "./Field";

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
const stepNames = ["Contact and address", "Delivery", "Review and pay"];

export function CheckoutFlow() {
  const router = useRouter();
  const { lines, clear } = useCart();
  const { products } = useStore(shopStore);
  const code = useStore(codeStore);
  const hydrated = useHydrated();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState(empty);
  const [method, setMethod] = useState<ShippingMethod>("delivery");
  const [payment, setPayment] = useState<PaymentState>("paid");
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  if (!demoMode) return <ShopClosed />;
  if (!hydrated) return <p className="pending">Opening checkout…</p>;

  const review = reviewCart(lines, products);
  const deliverable = demoDeliverable(address.pin);
  const chosen: ShippingMethod = deliverable ? method : "pickup";
  // Delivery is only priced once the address is in and the method can be chosen.
  const totals = quote(review.subtotalPaise, step ? chosen : "pickup", code);

  if (!lines.length && !busy)
    return (
      <div className="empty-state">
        <h2>Your bag is empty.</h2>
        <p>Add something before checking out.</p>
        <Link className="button" href="/shop">
          Go to shop
        </Link>
      </div>
    );
  if (review.needsReview && !busy)
    return (
      <div className="empty-state">
        <h2>Your bag needs a quick review.</h2>
        <p>A price or stock level changed since you added an item.</p>
        <Link className="button" href="/cart">
          Review bag
        </Link>
      </div>
    );

  function go(next: number) {
    moved.current = true;
    setProblem("");
    setStep(next);
  }

  function continueAddress(event: FormEvent) {
    event.preventDefault();
    const found = validateAddress(address);
    setErrors(found);
    if (Object.keys(found).length) focusFirstInvalid(form.current);
    else go(1);
  }

  async function pay() {
    if (submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setProblem("");
    // Stands in for the payment provider's response time.
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (payment === "failed") {
      setProblem(
        "The demo payment failed. Nothing was charged, no order was created and your bag is unchanged. Choose an outcome and try again.",
      );
      submitting.current = false;
      setBusy(false);
      return;
    }
    try {
      let token = "";
      shopStore.set((data) => {
        const result = placeOrder(
          data,
          { lines, address, shippingMethod: chosen, code, payment },
          context(),
        );
        token = result.order.token;
        return result.data;
      });
      router.push(`/orders/${token}`);
      clear();
      codeStore.set(() => "");
      return;
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "The order could not be placed.");
    }
    submitting.current = false;
    setBusy(false);
  }

  const input = (
    key: keyof Address,
    label: string,
    extra: React.ComponentProps<"input"> & { full?: boolean },
  ) => (
    <Field
      id={`checkout-${key}`}
      label={label}
      error={errors[key]}
      value={address[key] ?? ""}
      onChange={(event) => {
        const value =
          extra.inputMode === "numeric"
            ? event.target.value.replace(/\D/g, "").slice(0, key === "pin" ? 6 : 10)
            : event.target.value;
        setAddress((current) => ({ ...current, [key]: value }));
      }}
      {...extra}
    />
  );

  return (
    <div className="checkout-layout">
      <div className="panel">
        <p className="eyebrow">Step {step + 1} of 3</p>
        <h2 ref={heading} tabIndex={-1}>
          {stepNames[step]}
        </h2>
        {step === 0 ? (
          <form ref={form} onSubmit={continueAddress} className="form-grid" noValidate>
            {input("name", "Full name", { autoComplete: "name" })}
            {input("phone", "Mobile number", {
              inputMode: "numeric",
              autoComplete: "tel-national",
            })}
            {input("email", "Email", { type: "email", autoComplete: "email", full: true })}
            {input("line1", "House number and street", {
              autoComplete: "address-line1",
              full: true,
            })}
            {input("line2", "Landmark or area (optional)", {
              autoComplete: "address-line2",
              full: true,
            })}
            {input("city", "City", { autoComplete: "address-level2" })}
            {input("state", "State", { autoComplete: "address-level1" })}
            {input("pin", "PIN code", { inputMode: "numeric", autoComplete: "postal-code" })}
            <button className="button full" type="submit">
              Continue to delivery
            </button>
          </form>
        ) : null}
        {step === 1 ? (
          <div className="stack">
            {deliverable ? null : (
              <p className="notice" role="status">
                The demo delivers only to 110xxx PIN codes. Choose store pickup, or change your PIN.
              </p>
            )}
            <fieldset className="choices">
              <legend className="visually-hidden">Delivery method</legend>
              <label className="choice">
                <input
                  type="radio"
                  name="method"
                  disabled={!deliverable}
                  checked={chosen === "delivery"}
                  onChange={() => setMethod("delivery")}
                />
                Demo local delivery · {money(DEMO_DELIVERY_PAISE)}
              </label>
              <label className="choice">
                <input
                  type="radio"
                  name="method"
                  checked={chosen === "pickup"}
                  onChange={() => setMethod("pickup")}
                />
                Demo store pickup · Free
              </label>
            </fieldset>
            <DiscountField />
            <div className="cluster">
              <button className="button secondary" type="button" onClick={() => go(0)}>
                Back
              </button>
              <button className="button" type="button" onClick={() => go(2)}>
                Continue to review
              </button>
            </div>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="stack">
            <p>
              <strong>{address.name}</strong> · {address.phone}
              <br />
              {chosen === "delivery"
                ? `Deliver to ${[address.line1, address.line2, address.city, address.pin].filter(Boolean).join(", ")}`
                : "Collect from the store"}
            </p>
            <fieldset className="choices">
              <legend>Demo payment outcome</legend>
              <p className="muted">No card details are asked for and no money moves.</p>
              {(
                [
                  ["paid", "Payment succeeds"],
                  ["pending", "Payment stays pending"],
                  ["failed", "Payment fails"],
                ] as const
              ).map(([value, label]) => (
                <label className="choice" key={value}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === value}
                    onChange={() => {
                      setPayment(value);
                      setProblem("");
                    }}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
            {problem ? (
              <p className="notice error" role="alert">
                {problem}
              </p>
            ) : null}
            <div className="cluster">
              <button
                className="button secondary"
                type="button"
                disabled={busy}
                onClick={() => go(1)}
              >
                Back
              </button>
              <button className="button dark" type="button" disabled={busy} onClick={pay}>
                {busy ? "Processing…" : `Pay ${money(totals.totalPaise)} (demo)`}
              </button>
            </div>
          </div>
        ) : null}
      </div>
      <aside className="panel summary" aria-label="Order summary">
        <h2>Order summary</h2>
        {review.lines.map(({ line, product, variant, totalPaise }) => (
          <div className="summary-row" key={line.key}>
            <span>
              {line.quantity} × {product?.name} <small className="muted">{variant?.label}</small>
            </span>
            <strong>{money(totalPaise)}</strong>
          </div>
        ))}
        <hr />
        <div className="summary-row">
          <span>Items</span>
          <span>{money(totals.subtotalPaise)}</span>
        </div>
        <div className="summary-row">
          <span>{step && chosen === "pickup" ? "Pickup" : "Delivery"}</span>
          <span>{step ? money(totals.shippingPaise) : "Next step"}</span>
        </div>
        {totals.discountPaise ? (
          <div className="summary-row">
            <span>Demo discount</span>
            <span>−{money(totals.discountPaise)}</span>
          </div>
        ) : null}
        <div className="summary-row cart-total">
          <span>{step ? "Total" : "Items total"}</span>
          <span>{money(totals.totalPaise)}</span>
        </div>
        <Link href="/cart">Edit bag</Link>
      </aside>
    </div>
  );
}
