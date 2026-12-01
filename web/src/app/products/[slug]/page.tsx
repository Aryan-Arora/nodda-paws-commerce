import { notFound } from "next/navigation";
import { demoProducts, getProduct } from "@/lib/catalogue";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductCard } from "@/components/ProductCard";
export function generateStaticParams() {
  return demoProducts.map((product) => ({ slug: product.slug }));
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params,
    product = getProduct(slug);
  if (!product) notFound();
  const related = demoProducts
    .filter(
      (item) =>
        item.category === product.category && item.id !== product.id && item.status === "active",
    )
    .slice(0, 4);
  return (
    <main id="main">
      <section className="section">
        <div className="shell product-layout">
          <div className="gallery">
            <PlaceholderArt
              scene={"product-" + product.id}
              alt={"Demo primary product image for " + product.name}
            />
            <PlaceholderArt
              scene={"product-" + product.id + "-alt"}
              alt={"Demo alternative product image for " + product.name}
            />
            {product.missingSecondImage ? null : (
              <PlaceholderArt
                scene={"product-" + product.id + "-detail"}
                alt={"Demo detail image for " + product.name}
              />
            )}
          </div>
          <ProductDetail product={product} />
        </div>
      </section>
      {related.length ? (
        <section className="section scrapbook">
          <div className="shell">
            <div className="section-head">
              <h2>You may also like</h2>
            </div>
            <div className="card-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
export const instant = false;
