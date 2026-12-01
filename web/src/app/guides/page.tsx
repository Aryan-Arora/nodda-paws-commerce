import Link from "next/link";
import { notFound } from "next/navigation";
import { demoMode } from "@/lib/config";
import { guides } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/guides", "Guides", "Sample pet care guides.", false);

export default function Guides() {
  if (!demoMode) notFound();
  return (
    <main id="main" className="section">
      <div className="shell">
        <p className="eyebrow">Sample articles</p>
        <h1>Guides</h1>
        <div className="service-grid">
          {guides.map((guide) => (
            <article className="service-card" key={guide.slug}>
              <h2>{guide.title}</h2>
              <p>{guide.summary}</p>
              <Link className="button secondary" href={`/guides/${guide.slug}`}>
                Read guide
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
