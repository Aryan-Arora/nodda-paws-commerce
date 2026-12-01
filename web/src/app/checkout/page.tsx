import { CheckoutFlow } from "@/components/CheckoutFlow";
export default function Checkout() {
  return (
    <main id="main" className="section">
      <div className="shell">
        <p className="eyebrow">Secure-flow prototype</p>
        <h1>Demo checkout.</h1>
        <p className="notice">
          No order is sent, no inventory is reserved and no payment details are requested.
        </p>
        <CheckoutFlow />
      </div>
    </main>
  );
}
