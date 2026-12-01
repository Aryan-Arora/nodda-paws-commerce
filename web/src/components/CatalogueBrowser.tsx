"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
export function CatalogueBrowser({
  products,
  initialCategory,
}: {
  products: Product[];
  initialCategory?: string;
}) {
  const params = useSearchParams(),
    router = useRouter(),
    [limit, setLimit] = useState(12);
  const query = params.get("q") ?? "",
    category = params.get("category") ?? initialCategory ?? "",
    pet = params.get("pet") ?? "",
    availability = params.get("availability") ?? "",
    sort = params.get("sort") ?? "featured";
  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    value ? next.set(key, value) : next.delete(key);
    router.replace("?" + next.toString(), { scroll: false });
    setLimit(12);
  }
  const filtered = useMemo(() => {
    const items = products.filter(
      (p) =>
        (!query ||
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.includes(query.toLowerCase()))) &&
        (!category || p.category === category) &&
        (!pet || p.pets.includes(pet as "dog" | "cat")) &&
        (!availability ||
          (availability === "available"
            ? p.variants.some((v) => v.stock > 0)
            : p.variants.every((v) => v.stock === 0))),
    );
    return items.toSorted((a, b) =>
      sort === "low"
        ? a.pricePaise - b.pricePaise
        : sort === "high"
          ? b.pricePaise - a.pricePaise
          : sort === "name"
            ? a.name.localeCompare(b.name)
            : Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
    );
  }, [products, query, category, pet, availability, sort]);
  return (
    <div>
      <div className="category-rail" aria-label="Categories">
        {["", "clothing", "walk", "sleep", "play", "care", "treats", "home"].map((value) => (
          <button
            className={"option " + (category === value ? "selected" : "")}
            key={value || "all"}
            onClick={() => setParam("category", value)}
          >
            {value || "All favourites"}
          </button>
        ))}
      </div>
      <div className="catalogue-layout section-tight">
        <aside className="filters panel" aria-label="Product filters">
          <div className="field">
            <label htmlFor="catalogue-search">Search</label>
            <input
              id="catalogue-search"
              type="search"
              value={query}
              onChange={(e) => setParam("q", e.target.value)}
              placeholder="Try “blanket”"
            />
          </div>
          <fieldset>
            <legend>Pet</legend>
            {["", "dog", "cat"].map((value) => (
              <label key={value || "all-pets"}>
                <input
                  type="radio"
                  name="pet"
                  checked={pet === value}
                  onChange={() => setParam("pet", value)}
                />
                {value || "All pets"}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Availability</legend>
            {["", "available", "sold-out"].map((value) => (
              <label key={value || "all-stock"}>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === value}
                  onChange={() => setParam("availability", value)}
                />
                {value || "All states"}
              </label>
            ))}
          </fieldset>
          <button
            className="button secondary"
            type="button"
            onClick={() => router.replace("?", { scroll: false })}
          >
            Clear all
          </button>
        </aside>
        <section aria-live="polite">
          <div className="toolbar">
            <strong>{filtered.length} demo products</strong>
            <label>
              Sort{" "}
              <select value={sort} onChange={(e) => setParam("sort", e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
          {filtered.length ? (
            <>
              <div className="card-grid">
                {filtered.slice(0, limit).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {limit < filtered.length ? (
                <button
                  className="button secondary"
                  type="button"
                  onClick={() => setLimit((n) => n + 12)}
                >
                  Load more
                </button>
              ) : null}
            </>
          ) : (
            <div className="empty-state">
              <h2>Nothing matches those filters.</h2>
              <p>Clear one or two and let’s try again.</p>
              <button className="button" type="button" onClick={() => router.replace("?")}>
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
