import { CartContents } from "@/components/CartContents";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/cart", "Your bag", "Review the items in your bag.", false);

export default function Page() {
  return (
    <main id="main" className="section calm">
      <div className="shell">
        <h1>Your bag</h1>
        <CartContents />
      </div>
    </main>
  );
}
