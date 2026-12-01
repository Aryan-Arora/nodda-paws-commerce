import { OfferBoard } from "@/components/OfferBoard";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/offers",
  "Offers",
  "Current and past offers from Nodda Paws in Tilak Nagar.",
);

export default function Offers() {
  return (
    <main id="main" className="section">
      <div className="shell narrow">
        <p className="eyebrow">The noticeboard</p>
        <h1>Offers</h1>
        <OfferBoard archive />
      </div>
    </main>
  );
}
