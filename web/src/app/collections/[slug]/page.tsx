import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShopClosed } from "@/components/CartContents";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { collections } from "@/lib/catalogue";
import { demoMode } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => collections.find((collection) => collection.slug === slug);

export const generateStaticParams = () => collections.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const collection = find((await params).slug);
  return collection
    ? pageMeta(
        `/collections/${collection.slug}`,
        collection.label,
        `${collection.intro} From Nodda Paws, Tilak Nagar.`,
      )
    : {};
}

export default async function Collection({ params }: Props) {
  const collection = find((await params).slug);
  if (!collection) notFound();
  return (
    <main id="main" className="calm">
      <div className="shell page-head">
        <h1>{collection.label}</h1>
        <p>{collection.intro}</p>
      </div>
      <div className="shell">
        {demoMode ? (
          <Suspense fallback={<p>Loading products…</p>}>
            <CatalogueBrowser key={collection.slug} collection={collection.slug} />
          </Suspense>
        ) : (
          <ShopClosed />
        )}
      </div>
    </main>
  );
}
