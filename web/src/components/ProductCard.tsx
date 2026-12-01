import Link from "next/link";
import type { Product } from "@/lib/types";
import { categoryLabel } from "@/lib/catalogue";
import { money } from "@/lib/config";
import { PlaceholderArt } from "./PlaceholderArt";
export function ProductCard({ product }: { product: Product }) {
  const stock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`}>
        <PlaceholderArt
          className="product-media"
          scene={`product-${product.id}`}
          alt={`Demo placeholder for ${product.name}`}
        />
        <div className="card-meta">
          <p className="eyebrow">{categoryLabel(product.category)}</p>
          {stock <= 3 ? (
            <span className="badge">{stock === 0 ? "Sold out" : `Only ${stock} demo`}</span>
          ) : null}
        </div>
        <h3>{product.name}</h3>
        <p className="price">
          <span>{money(product.pricePaise)}</span>
          {product.compareAtPaise ? <del>{money(product.compareAtPaise)}</del> : null}
        </p>
        <p className="muted">
          {product.variants.length === 1 ? "One option" : `${product.variants.length} options`}
        </p>
      </Link>
    </article>
  );
}
