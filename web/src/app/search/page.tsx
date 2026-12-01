import { Suspense } from "react";
import { ShopClosed } from "@/components/CartContents";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { SearchPages } from "@/components/SearchPages";
import { demoMode } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/search",
  "Search",
  "Search Nodda Paws products and pages.",
  false,
);

export default function Search() {
  return (
    <main id="main" className="calm">
      <div className="shell page-head">
        <h1>Search</h1>
      </div>
      <div className="shell">
        <Suspense fallback={<p>Loading search…</p>}>
          <SearchPages />
          {demoMode ? <CatalogueBrowser searchFirst /> : <ShopClosed />}
        </Suspense>
      </div>
    </main>
  );
}
