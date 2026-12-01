import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { demoMode } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/gift-box", "Gift box", "A gift box idea in preview.", false);

/** DESIGN.md section 14: the page exists only in the demo until contents and price are real. */
export default function GiftBox() {
  if (!demoMode) notFound();
  return (
    <main id="main" className="section">
      <div className="shell split">
        <div>
          <p className="eyebrow">Preview only</p>
          <h1>Gift box</h1>
          <p className="lede">
            A space for a gift box, if the store decides to offer one. Nothing is on sale yet.
          </p>
          <Link className="button" href="/shop">
            Browse the shop
          </Link>
        </div>
        <PlaceholderArt scene="community" tone={2} alt="Placeholder for a gift box photograph" />
      </div>
    </main>
  );
}
