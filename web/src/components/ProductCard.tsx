import Link from "next/link";
import { categoryLabel } from "@/lib/catalogue";
import { lowestPrice, totalStock } from "@/lib/filters";
import { money } from "@/lib/money";
import type { Product } from "@/lib/types";
import { PlaceholderArt } from "./PlaceholderArt";

export function ProductCard({ product }: { product: Product }) {
  const stock = totalStock(product);
  const from = lowestPrice(product);
  const varies = product.variants.some(
    (variant) => (variant.pricePaise ?? product.pricePaise) !== from,
  );
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`}>
        <PlaceholderArt
          className="product-media"
          scene={product.category}
          tone={Number(product.id.replace(/\D/g, "").slice(-3))}
          alt={`Placeholder picture for ${product.name}`}
        />
        <div className="card-meta">
          <p className="eyebrow">{categoryLabel(product.category)}</p>
          {stock === 0 ? (
            <span className="badge">Sold out</span>
          ) : stock <= 3 ? (
            <span className="badge">Only {stock} left</span>
          ) : null}
        </div>
        <h3>{product.name}</h3>
        <p className="price">
          <span>
            {varies ? "From " : ""}
            {money(from)}
          </span>
          {product.compareAtPaise && !varies ? (
            <del aria-label={`Earlier price ${money(product.compareAtPaise)}`}>
              {money(product.compareAtPaise)}
            </del>
          ) : null}
        </p>
        <p className="muted">
          {product.variants.length === 1 ? "One option" : `${product.variants.length} options`}
        </p>
      </Link>
    </article>
  );
}
