import { CheckoutFlow } from "@/components/CheckoutFlow";
import { demoMode } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/checkout", "Checkout", "Guest checkout.", false);

export default function Page() {
  return (
    <main id="main" className="section calm">
      <div className="shell">
        <h1>Checkout</h1>
        {demoMode ? (
          <p className="muted">
            A demonstration: no order is sent and no payment details are asked for.
          </p>
        ) : null}
        <CheckoutFlow />
      </div>
    </main>
  );
}
