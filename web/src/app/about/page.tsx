import Link from "next/link";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { demoMode, siteConfig } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Noddy and the store",
  "Meet Nodda Paws, a pet shop and grooming studio in Tilak Nagar, West Delhi.",
);

export default function About() {
  return (
    <main id="main">
      <section className="section-tight blue-section">
        <div className={demoMode ? "shell split" : "shell narrow"}>
          <div>
            <p className="eyebrow">About</p>
            <h1>Noddy’s neighbourhood.</h1>
            <p className="lede">
              Nodda Paws is a pet store and grooming studio in Tilak Nagar, with Noddy as its host.
            </p>
            <p className="caption">{siteConfig.tagline}</p>
          </div>
          <PlaceholderArt
            scene="noddy"
            tone={1}
            ratio="4 / 3"
            alt="Placeholder for a photograph of Noddy"
          />
        </div>
      </section>
      <section className="section">
        <div className="shell narrow">
          <h2>Birthday Donation Drive</h2>
          <p>
            From 17 to 27 October 2026, Nodda Paws ran a donation drive with Seva Sarathi to mark
            Noddy’s birthday, with a donation box outside the store. The announcement offered each
            donor a ₹99 Nodda Paws voucher. The drive has ended.
          </p>
          <div className="cluster">
            <a
              className="button secondary"
              href={siteConfig.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Follow along on Instagram
            </a>
            <Link className="button" href="/contact">
              Visit us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
