import Link from "next/link";
import { guides } from "@/lib/content";
export default function Guides() {
  return (
    <main id="main" className="section">
      <div className="shell">
        <p className="eyebrow">Useful reading</p>
        <h1>Guides for everyday pet life.</h1>
        <p className="lede">
          These demo article structures contain no medical or behavioural claims.
        </p>
        <div className="service-grid">
          {guides.map((guide) => (
            <article className="service-card" key={guide.slug}>
              <h2>{guide.title}</h2>
              <p>{guide.summary}</p>
              <Link className="button secondary" href={"/guides/" + guide.slug}>
                Read demo guide
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
