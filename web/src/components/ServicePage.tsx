import { PlaceholderArt } from "./PlaceholderArt";
import { EnquiryForm } from "./EnquiryForm";
import { siteConfig } from "@/lib/config";
export function ServicePage({
  kind,
  title,
  intro,
}: {
  kind: string;
  title: string;
  intro: string;
}) {
  return (
    <main id="main">
      <section className="section blue-section">
        <div className="shell split">
          <div>
            <p className="eyebrow">Nodda Paws care · details [OPEN]</p>
            <h1>{title}</h1>
            <p className="lede">{intro}</p>
            <a className="button secondary" href={"tel:+91" + siteConfig.phone}>
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
          <PlaceholderArt
            scene={kind + "-service"}
            alt={"Approved real " + kind + " photograph slot"}
          />
        </div>
      </section>
      <section className="section">
        <div className="shell split">
          <div>
            <h2>What the live page will answer.</h2>
            <ul>
              <li>Exactly what is included</li>
              <li>Who the service suits and confirmed eligibility</li>
              <li>Timings, duration and price</li>
              <li>What to bring and how confirmation works</li>
            </ul>
            <p className="notice">
              These operational details are not yet confirmed, so the demo does not invent them.
            </p>
          </div>
          <EnquiryForm service={kind} />
        </div>
      </section>
    </main>
  );
}
