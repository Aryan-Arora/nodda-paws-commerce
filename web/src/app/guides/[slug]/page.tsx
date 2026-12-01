import { notFound } from "next/navigation";
import { guides } from "@/lib/content";
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params,
    guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return (
    <main id="main" className="section">
      <article className="shell" style={{ maxWidth: 760 }}>
        <p className="eyebrow">Demo guide · editorial review required</p>
        <h1>{guide.title}</h1>
        <p className="lede">{guide.summary}</p>
        <div className="notice">
          This page demonstrates long-form hierarchy. Product facts, measurements and care guidance
          must be reviewed and sourced before publication.
        </div>
        <h2>Start with the useful facts.</h2>
        <p>
          Explain the task in plain language, list what someone needs, then show a short sequence.
          Do not bury safety or eligibility information inside playful copy.
        </p>
        <h2>Ask the store when unsure.</h2>
        <p>
          Real guides can connect readers to relevant products or services, but advice must never
          overstate suitability or outcomes.
        </p>
      </article>
    </main>
  );
}
export const instant = false;
