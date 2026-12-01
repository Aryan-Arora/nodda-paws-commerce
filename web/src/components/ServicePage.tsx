import { demoMode, siteConfig, telLink } from "@/lib/config";
import { EnquiryForm } from "./EnquiryForm";
import { PlaceholderArt, type Scene } from "./PlaceholderArt";

export function ServicePage({
  name,
  scene,
  tone,
  title,
  intro,
  askAbout,
}: {
  name: string;
  scene: Scene;
  tone: number;
  title: string;
  intro: string;
  askAbout: string[];
}) {
  return (
    <main id="main">
      <section className="section-tight blue-section">
        <div className="shell split">
          <div>
            <p className="eyebrow">{name} at Nodda Paws</p>
            <h1>{title}</h1>
            <p className="lede">{intro}</p>
            <div className="cluster">
              <a className="button" href={telLink(siteConfig.phone)}>
                Call {siteConfig.phoneDisplay}
              </a>
              <a
                className="button secondary"
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Message on Instagram
              </a>
            </div>
          </div>
          <PlaceholderArt
            scene={scene}
            tone={tone}
            ratio="4 / 3"
            alt={`Placeholder for a ${name.toLowerCase()} photograph`}
          />
        </div>
      </section>
      <section className="section">
        <div className={demoMode ? "shell split top" : "shell narrow"}>
          <div>
            <h2>Ask us when you call</h2>
            <ul className="checklist">
              {askAbout.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <strong>Prices: call for prices.</strong> We’ll confirm availability and details with
              you directly.
            </p>
          </div>
          {demoMode ? <EnquiryForm service={name} /> : null}
        </div>
      </section>
    </main>
  );
}
