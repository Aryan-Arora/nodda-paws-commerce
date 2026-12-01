import Link from "next/link";
import { demoMode, siteConfig, telLink } from "@/lib/config";

export function PolicyPage({
  title,
  intro,
  points,
}: {
  title: string;
  intro: string;
  points: readonly string[];
}) {
  return (
    <main id="main" className="section">
      <article className="shell narrow">
        <p className="eyebrow">{demoMode ? "Draft, not a live policy" : "Being prepared"}</p>
        <h1>{title}</h1>
        {demoMode ? (
          <>
            <p className="lede">{intro}</p>
            <h2>What it will cover</h2>
            <ul className="checklist">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="lede">
            This policy has not been published yet. Please ask us before you rely on it.
          </p>
        )}
        <div className="cluster">
          <a className="button" href={telLink(siteConfig.phone)}>
            Call {siteConfig.phoneDisplay}
          </a>
          <Link className="button secondary" href="/contact">
            Contact and directions
          </Link>
        </div>
      </article>
    </main>
  );
}
