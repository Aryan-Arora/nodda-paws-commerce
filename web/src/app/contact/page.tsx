import { TapToLoad } from "@/components/TapToLoad";
import { demoMode, siteConfig, telLink } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact and directions",
  `Visit Nodda Paws at ${siteConfig.address} or call ${siteConfig.phoneDisplay}.`,
);

export default function Contact() {
  return (
    <main id="main" className="section">
      <div className="shell split top">
        <div className="stack">
          <h1>Come say hello.</h1>
          <address className="lede">{siteConfig.address}</address>
          <div className="cluster">
            <a className="button" href={telLink(siteConfig.phone)}>
              Call {siteConfig.phoneDisplay}
            </a>
            <a className="button secondary" href={telLink(siteConfig.secondaryPhone)}>
              Call {siteConfig.secondaryPhoneDisplay}
            </a>
          </div>
          <a className="text-link" href={siteConfig.instagram} target="_blank" rel="noreferrer">
            Message {siteConfig.instagramHandle} on Instagram
          </a>
          {demoMode ? (
            <div>
              <h2>Listed hours</h2>
              <dl className="facts">
                {siteConfig.listedHours.map((row) => (
                  <div key={row.days}>
                    <dt>{row.days}</dt>
                    <dd>{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="hint">
                From a public listing, not yet confirmed. Call before visiting.
              </p>
            </div>
          ) : (
            <p>Please call before you visit to check timings.</p>
          )}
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
    </main>
  );
}
