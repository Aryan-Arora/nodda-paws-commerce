import Link from "next/link";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { OfferBoard } from "@/components/OfferBoard";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { TapToLoad } from "@/components/TapToLoad";
import { WINTER } from "@/lib/catalogue";
import { demoMode, siteConfig, telLink } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta(
    "/",
    "Pet shop and grooming in Tilak Nagar",
    "Pet essentials, grooming and pet care from Nodda Paws in Tilak Nagar, West Delhi.",
  ),
  title: { absolute: "Nodda Paws | Pet shop and grooming in Tilak Nagar" },
};

const faqs: [string, string][] = [
  ["Where is Nodda Paws?", `${siteConfig.address}.`],
  [
    "How do I book grooming?",
    `Call ${siteConfig.phoneDisplay} or send a direct message to ${siteConfig.instagramHandle} on Instagram.`,
  ],
  [
    "How do I ask about a product?",
    `Message ${siteConfig.instagramHandle} on Instagram or call the store.`,
  ],
];

export default function Home() {
  const { ratingSnapshot: rating } = siteConfig;
  return (
    <main id="main">
      <section className="hero">
        <div className={demoMode ? "shell hero-grid" : "shell hero-grid solo"}>
          <div className="hero-copy">
            <p className="eyebrow">Pet shop and grooming · Tilak Nagar, West Delhi</p>
            <h1>{siteConfig.message}</h1>
            <p className="lede">
              Everyday pet essentials, grooming and a friendly team to ask, all in one neighbourhood
              store.
            </p>
            <div className="cluster">
              <Link className="button dark" href="/shop">
                Shop
              </Link>
              <Link className="button secondary" href="/grooming">
                Book grooming
              </Link>
            </div>
          </div>
          {demoMode ? (
            <div className="hero-art">
              <PlaceholderArt
                scene="noddy"
                tone={0}
                ratio="1 / 1"
                alt="Placeholder for a photograph of Noddy"
              />
              <p className="caption">Noddy’s photograph goes here.</p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="trust-strip" aria-label="Visit and contact">
        <div className="shell trust-grid">
          <div>
            <p className="eyebrow">Visit</p>
            <p>{siteConfig.shortAddress}</p>
          </div>
          <div>
            <p className="eyebrow">Call</p>
            <a href={telLink(siteConfig.phone)}>{siteConfig.phoneDisplay}</a>
            <a href={telLink(siteConfig.secondaryPhone)}>{siteConfig.secondaryPhoneDisplay}</a>
          </div>
          {demoMode ? (
            <div>
              <p className="eyebrow">Listed hours</p>
              {siteConfig.listedHours.map((row) => (
                <p key={row.days}>
                  {row.days}: {row.time}
                </p>
              ))}
              <p className="hint">From a public listing. Call before visiting.</p>
            </div>
          ) : null}
          <div>
            <p className="eyebrow">Google rating</p>
            <a href={siteConfig.maps} target="_blank" rel="noreferrer">
              {rating.value} out of 5 from {rating.count} reviews
            </a>
            <p className="hint">Checked {rating.checked}</p>
            <a href={siteConfig.maps} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Shop</p>
              <h2>Sweater weather, sorted.</h2>
            </div>
            <Link className="text-link" href={`/collections/${WINTER}`}>
              Winter Collection ’26
            </Link>
          </div>
          {demoMode ? (
            <>
              <FeaturedProducts />
              <p>
                <Link className="button secondary" href="/shop">
                  Browse all products
                </Link>
              </p>
            </>
          ) : (
            <p className="lede">
              Winter sweaters, blankets and pet essentials are available by message.{" "}
              <a href={siteConfig.instagram} target="_blank" rel="noreferrer">
                Ask on Instagram
              </a>{" "}
              or call the store.
            </p>
          )}
        </div>
      </section>

      <section className="section blue-section">
        <div className="shell">
          <h2>Care for your best friend.</h2>
          <div className="service-grid">
            {[
              ["Grooming", "/grooming", "Ready for their next glow-up? Call or message to book."],
              ["Boarding", "/boarding", "Need somewhere for them to stay? Ask us what’s possible."],
              ["Day care", "/day-care", "Asking about the daytime? Check availability with us."],
            ].map(([name, href, text]) => (
              <article className="service-card" key={href}>
                <h3>{name}</h3>
                <p>{text}</p>
                <Link className="button secondary" href={href}>
                  About {name.toLowerCase()}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className={demoMode ? "shell split" : "shell narrow"}>
          <PlaceholderArt
            scene="grooming"
            tone={2}
            ratio="4 / 3"
            alt="Placeholder for a grooming photograph"
          />
          <div>
            <p className="eyebrow">Grooming</p>
            <h2>Fresh trim. Full strut.</h2>
            <p className="lede">
              Tell us about your pet’s coat and temperament, and we’ll talk you through what we can
              do and what it costs.
            </p>
            <a className="button dark" href={telLink(siteConfig.phone)}>
              Call to book
            </a>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="shell">
          <div className="section-head">
            <h2>From the feed.</h2>
            <a
              className="button secondary"
              href={siteConfig.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Follow {siteConfig.instagramHandle}
            </a>
          </div>
          {siteConfig.reels.length ? (
            <div className="card-grid">
              {siteConfig.reels.map((reel) => (
                <TapToLoad
                  key={reel.url}
                  src={`${reel.url.replace(/\/?$/, "/")}embed`}
                  title={reel.caption}
                  button="Play reel"
                  fallbackHref={reel.url}
                  fallbackText={`Watch on Instagram: ${reel.caption}`}
                  ratio="9 / 16"
                />
              ))}
            </div>
          ) : (
            <p className="lede">
              New arrivals, grooming glow-ups and neighbourhood moments are posted on Instagram.
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell narrow">
          <h2>Noticeboard</h2>
          <OfferBoard />
          <Link className="text-link" href="/offers">
            Offers and past offers
          </Link>
        </div>
      </section>

      <section className="section scrapbook">
        <div className={demoMode ? "shell split" : "shell narrow"}>
          <div>
            <p className="eyebrow">Noddy and the neighbourhood</p>
            <h2>A birthday that gave back.</h2>
            <p>
              From 17 to 27 October 2026, Nodda Paws ran a Birthday Donation Drive with Seva
              Sarathi, with a donation box outside the store. The announcement offered each donor a
              ₹99 Nodda Paws voucher. The drive has ended.
            </p>
            <Link className="button secondary" href="/about">
              About us
            </Link>
          </div>
          <PlaceholderArt
            scene="community"
            tone={1}
            ratio="4 / 3"
            alt="Placeholder for a photograph from the donation drive"
          />
        </div>
      </section>

      <section className="section">
        <div className="shell narrow">
          <h2>Questions</h2>
          {faqs.map(([question, answer]) => (
            <details className="faq" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section blue-section">
        <div className="shell split">
          <div>
            <p className="eyebrow">Visit</p>
            <h2>Come say hello.</h2>
            <p className="lede">{siteConfig.address}</p>
            <div className="cluster">
              <a className="button" href={siteConfig.maps} target="_blank" rel="noreferrer">
                Get directions
              </a>
              <a className="button secondary" href={telLink(siteConfig.phone)}>
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
          <TapToLoad
            src={siteConfig.mapEmbed}
            title="Map showing Nodda Paws in Tilak Nagar"
            button="Show map"
            fallbackHref={siteConfig.maps}
            fallbackText="Open in Google Maps"
            ratio="4 / 3"
          />
        </div>
      </section>
    </main>
  );
}
