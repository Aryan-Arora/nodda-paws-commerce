import { notFound } from "next/navigation";
import { Suspense } from "react";
import { activeProducts } from "@/lib/catalogue";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
const categories = ["clothing", "walk", "sleep", "play", "care", "treats", "home"];
export function generateStaticParams() {
  return categories.map((slug) => ({ slug }));
}
export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!categories.includes(slug)) notFound();
  return (
    <main id="main">
      <section className="section-tight blue-section">
        <div className="shell">
          <p className="eyebrow">Demo collection</p>
          <h1>{slug[0].toUpperCase() + slug.slice(1)}</h1>
          <p>One calm collection surface with real filtering behaviour and demo-only products.</p>
        </div>
      </section>
      <div className="shell">
        <Suspense>
          <CatalogueBrowser products={activeProducts} initialCategory={slug} />
        </Suspense>
      </div>
    </main>
  );
}
export const instant = false;
