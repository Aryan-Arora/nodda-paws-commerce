import Link from "next/link";
import { activeProducts } from "@/lib/catalogue";
import { siteConfig } from "@/lib/config";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { ProductCard } from "@/components/ProductCard";
export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Tilak Nagar · West Delhi</p>
            <h1>{siteConfig.message}</h1>
            <p className="lede">
              Shop everyday favourites, discover new finds and speak to the Nodda Paws team about
              grooming and care—all from our Tilak Nagar home.
            </p>
            <div className="cluster">
              <Link className="button dark" href="/shop">
                Shop all
              </Link>
              <Link className="button secondary" href="/grooming">
                Explore grooming
              </Link>
            </div>
            <p className="caption">Noddy says: have a sniff around.</p>
          </div>
          <div className="hero-art">
            <PlaceholderArt scene="noddy-hero" alt="Approved Noddy portrait slot" />
            <span className="hero-sticker">Noddy says hi</span>
          </div>
        </div>
      </section>
      <section className="trust-strip">
        <div className="shell trust-grid">
          <div className="trust-item">
            <span className="eyebrow">Visit</span>
            <strong>{siteConfig.shortAddress}</strong>
          </div>
          <div className="trust-item">
            <span className="eyebrow">Call</span>
            <strong>{siteConfig.phoneDisplay}</strong>
          </div>
          <div className="trust-item">
            <span className="eyebrow">Public snapshot</span>
            <strong>
              {siteConfig.ratingSnapshot.value}/5 · {siteConfig.ratingSnapshot.count} reviews
            </strong>
            <span>Checked {siteConfig.ratingSnapshot.checked}</span>
          </div>
          <div className="trust-item">
            <a className="button blue" href={siteConfig.maps} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Picked for everyday life</p>
              <h2>The good stuff, without the guesswork.</h2>
            </div>
            <Link className="text-link" href="/shop">
              Browse the complete demo shop →
            </Link>
          </div>
          <div className="card-grid">
            {activeProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <section className="section blue-section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Care under one roof</p>
              <h2>Come for the care. Stay for the tail wags.</h2>
            </div>
            <p className="lede">
              These routes demonstrate the service experience. Packages, prices and rules remain
              clearly unconfirmed.
            </p>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <p className="eyebrow">Groom</p>
              <h3>Fresh trim. Full strut.</h3>
              <p>
                See how the team, process and enquiry journey will be presented without inventing
                service claims.
              </p>
              <Link className="button" href="/grooming">
                Explore grooming
              </Link>
            </article>
            <article className="service-card">
              <p className="eyebrow">Stay</p>
              <h3>A stay with people who care.</h3>
              <p>
                Boarding is public evidence; operating details and eligibility still require
                confirmation.
              </p>
              <Link className="button secondary" href="/boarding">
                Explore boarding
              </Link>
            </article>
            <article className="service-card">
              <p className="eyebrow">Play</p>
              <h3>A good day out.</h3>
              <p>
                Day care appears in public highlights; the final service name and rules remain open.
              </p>
              <Link className="button secondary" href="/day-care">
                Explore day care
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell split">
          <PlaceholderArt scene="grooming-studio" alt="Real grooming process photograph slot" />
          <div>
            <p className="eyebrow">Inside the grooming studio</p>
            <h2>The finish matters. The handling matters more.</h2>
            <p className="lede">
              The live page will introduce the real team, space and confirmed steps. Until those
              details arrive, the demo stays honest and invites a call.
            </p>
            <a className="button dark" href={"tel:+91" + siteConfig.phone}>
              Call the studio
            </a>
          </div>
        </div>
      </section>
      <section className="section dark-section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">From @noddapaws</p>
              <h2>Real pets. Real people. Big tail energy.</h2>
            </div>
            <a
              className="button secondary"
              href={siteConfig.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Follow on Instagram
            </a>
          </div>
          <div className="card-grid">
            {[1, 2, 3, 4].map((n) => (
              <a key={n} href={siteConfig.instagram} target="_blank" rel="noreferrer">
                <PlaceholderArt
                  scene={"reel-" + n}
                  alt="Approved Instagram reel poster slot"
                  ratio="9 / 16"
                />
                <p>Tap to open Instagram · reel slot {n}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section scrapbook">
        <div className="shell split">
          <div>
            <p className="eyebrow">Paws in the neighbourhood</p>
            <h2>A birthday shared with dogs who needed it most.</h2>
            <p>
              From 17–27 October, Nodda Paws hosted a Birthday Donation Drive with Seva Sarathi.
              This is a dated past initiative; the year and approved photography still need
              confirmation before publishing.
            </p>
            <Link className="button secondary" href="/about">
              Our story
            </Link>
          </div>
          <PlaceholderArt
            scene="community-drive"
            alt="Approved community drive photograph slot"
            ratio="4 / 3"
          />
        </div>
      </section>
      <section className="section">
        <div className="shell split">
          <div>
            <p className="eyebrow">Come say hello</p>
            <h2>Find Nodda Paws in Tilak Nagar.</h2>
            <p className="lede">{siteConfig.address}</p>
            <div className="cluster">
              <a className="button" href={siteConfig.maps} target="_blank" rel="noreferrer">
                Get directions
              </a>
              <a className="button secondary" href={"tel:+91" + siteConfig.phone}>
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
          <PlaceholderArt
            scene="store-front"
            alt="Recognisable store exterior photograph slot"
            ratio="3 / 2"
          />
        </div>
      </section>
    </main>
  );
}
