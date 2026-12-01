import { Suspense } from "react";
import type { Metadata } from "next";
import { activeProducts } from "@/lib/catalogue";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
export const metadata: Metadata = {
  title: "Shop pet essentials",
  description:
    "Browse the Nodda Paws front-end demo catalogue with product states, filters and stock-aware variants.",
};
export default function Shop() {
  return (
    <main id="main">
      <section className="section-tight blue-section">
        <div className="shell">
          <p className="eyebrow">The Nodda Paws shop</p>
          <h1>Good things for good pets.</h1>
          <p className="lede">
            Browse clearly labelled demo products, compare options and exercise every shop state
            before real catalogue data arrives.
          </p>
        </div>
      </section>
      <div className="shell">
        <Suspense fallback={<p>Loading catalogue controls…</p>}>
          <CatalogueBrowser products={activeProducts} />
        </Suspense>
      </div>
    </main>
  );
}
