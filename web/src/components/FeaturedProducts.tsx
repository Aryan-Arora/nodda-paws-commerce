"use client";
import { filterProducts } from "@/lib/filters";
import { shopStore, useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  const { products } = useStore(shopStore);
  return (
    <div className="card-grid">
      {filterProducts(products, {})
        .slice(0, 4)
        .map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    </div>
  );
}
