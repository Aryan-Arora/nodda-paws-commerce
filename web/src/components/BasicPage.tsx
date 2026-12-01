import Link from "next/link";
import { PlaceholderArt } from "./PlaceholderArt";
export function BasicPage({
  eyebrow,
  title,
  intro,
  children,
  scene = "shop-scene",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
  scene?: string;
}) {
  return (
    <main id="main">
      <section className="section-tight blue-section">
        <div className="shell split">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="lede">{intro}</p>
          </div>
          <PlaceholderArt scene={scene} alt={title + " image slot"} ratio="4 / 3" />
        </div>
      </section>
      <section className="section">
        <div className="shell stack">
          {children ?? (
            <>
              <h2>Still being prepared.</h2>
              <p>
                The complete information for this page is an open business input. The route and
                honest state are ready without making up details.
              </p>
              <Link className="button" href="/contact">
                Contact the store
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
