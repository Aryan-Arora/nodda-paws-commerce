import { unitPrice } from "./cart.ts";
import { inCollection } from "./catalogue.ts";
import type { Product } from "./types.ts";

export const priceBands = [
  { value: "under-600", label: "Under ₹600", min: 0, max: 59999 },
  { value: "600-999", label: "₹600 to ₹999", min: 60000, max: 99999 },
  { value: "1000-up", label: "₹1,000 and above", min: 100000, max: Infinity },
];

export interface Filters {
  q?: string;
  collection?: string;
  pet?: string;
  size?: string;
  colour?: string;
  price?: string;
  availability?: string;
  sort?: string;
}

export const lowestPrice = (product: Product) =>
  Math.min(...product.variants.map((variant) => unitPrice(product, variant)));
export const totalStock = (product: Product) =>
  product.variants.reduce((sum, variant) => sum + variant.stock, 0);

export function filterProducts(products: Product[], filters: Filters) {
  const words = (filters.q ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  const band = priceBands.find((item) => item.value === filters.price);
  const matches = products.filter((product) => {
    if (product.status !== "active") return false;
    const text = `${product.name} ${product.category} ${product.tags.join(" ")}`.toLowerCase();
    if (!words.every((word) => text.includes(word))) return false;
    if (filters.collection && !inCollection(product, filters.collection)) return false;
    if (filters.pet && !product.pets.some((pet) => pet === filters.pet)) return false;
    // Size, colour, price and availability must all hold for the same variant.
    const variantMatch = product.variants.some(
      (variant) =>
        (!filters.size || variant.size === filters.size) &&
        (!filters.colour || variant.colour === filters.colour) &&
        (!band ||
          (unitPrice(product, variant) >= band.min && unitPrice(product, variant) <= band.max)) &&
        (filters.availability !== "in-stock" || variant.stock > 0),
    );
    if (!variantMatch) return false;
    return filters.availability !== "sold-out" || totalStock(product) === 0;
  });
  return matches.sort((a, b) =>
    filters.sort === "price-low"
      ? lowestPrice(a) - lowestPrice(b)
      : filters.sort === "price-high"
        ? lowestPrice(b) - lowestPrice(a)
        : filters.sort === "name"
          ? a.name.localeCompare(b.name)
          : Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
}
