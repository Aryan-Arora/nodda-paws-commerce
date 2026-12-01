import { Suspense } from "react";
import { ShopClosed } from "@/components/CartContents";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { demoMode } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/shop",
  "Shop pet essentials",
  "Pet clothing, blankets and essentials from Nodda Paws in Tilak Nagar.",
);

export default function Shop() {
  return (
    <main id="main" className="calm">
      <div className="shell page-head">
        <h1>Shop</h1>
        <p>Good things for good pets.</p>
      </div>
      <div className="shell">
        {demoMode ? (
          <Suspense fallback={<p>Loading products…</p>}>
            <CatalogueBrowser />
          </Suspense>
        ) : (
          <ShopClosed />
        )}
      </div>
    </main>
  );
}
