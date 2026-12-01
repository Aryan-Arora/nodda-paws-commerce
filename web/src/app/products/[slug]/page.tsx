import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductView } from "@/components/ProductView";
import { categoryLabel, seedProducts } from "@/lib/catalogue";
import { demoMode, siteUrl } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const published = (slug: string) =>
  seedProducts.find((product) => product.slug === slug && product.status !== "draft");

export const generateStaticParams = () => seedProducts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = demoMode ? published(slug) : undefined;
  return pageMeta(`/products/${slug}`, product?.name ?? "Product", "A Nodda Paws product.", false);
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  // There is no real catalogue yet, so with demo mode off no product page exists.
  if (!demoMode) notFound();
  const product = published(slug);
  return (
    <main id="main" className="calm">
      {product ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              ["Shop", "/shop"],
              [categoryLabel(product.category), `/collections/${product.category}`],
              [product.name, `/products/${product.slug}`],
            ].map(([name, path], index) => ({
              "@type": "ListItem",
              position: index + 1,
              name,
              ...(siteUrl ? { item: `${siteUrl}${path}` } : {}),
            })),
          }}
        />
      ) : null}
      {/* Draft and staff-created products resolve from the browser's demo data. */}
      <ProductView slug={slug} />
    </main>
  );
}
