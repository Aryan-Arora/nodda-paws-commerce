import { Suspense } from "react";
import { activeProducts } from "@/lib/catalogue";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
export default function Search() {
  return (
    <main id="main" className="section">
      <div className="shell">
        <p className="eyebrow">Search</p>
        <h1>Find the good stuff.</h1>
        <Suspense fallback={<p>Loading search…</p>}>
          <CatalogueBrowser products={activeProducts} />
        </Suspense>
      </div>
    </main>
  );
}
