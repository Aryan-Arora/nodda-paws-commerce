"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { categories, colours, inCollection, WINTER } from "@/lib/catalogue";
import { filterProducts, priceBands, type Filters } from "@/lib/filters";
import { shopStore, useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";

const PAGE = 12;
const sizeOrder = ["XS", "S", "M", "L", "XL"];
const filterKeys = ["q", "pet", "size", "colour", "price", "availability", "sort"] as const;

type Props = { collection?: string; searchFirst?: boolean };

/**
 * The fallback is the unfiltered catalogue, so products are in the server HTML and nothing
 * jumps when the filters in the address are read.
 */
export function CatalogueBrowser(props: Props) {
  return (
    <Suspense fallback={<CatalogueView {...props} address="" />}>
      <WithParams {...props} />
    </Suspense>
  );
}

function WithParams(props: Props) {
  return <CatalogueView {...props} address={useSearchParams().toString()} />;
}

function CatalogueView({ collection, searchFirst = false, address }: Props & { address: string }) {
  const params = new URLSearchParams(address);
  const router = useRouter();
  const pathname = usePathname();
  const { products } = useStore(shopStore);
  const filters: Filters = { collection };
  for (const key of filterKeys) filters[key] = params.get(key) ?? "";

  const [query, setQuery] = useState(filters.q ?? "");
  const [shown, setShown] = useState(params.toString());
  const [limit, setLimit] = useState(PAGE);
  // Back, forward and "Clear all" change the URL, so the search box follows it.
  if (shown !== params.toString()) {
    setShown(params.toString());
    setQuery(params.get("q") ?? "");
    setLimit(PAGE);
  }
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    const text = next.toString();
    router.replace(text ? `${pathname}?${text}` : pathname, { scroll: false });
  }
  function search(value: string) {
    setQuery(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setParam("q", value.trim()), 250);
  }

  const scope = filterProducts(products, { collection });
  const results = filterProducts(products, { ...filters, q: query });
  const sizes = sizeOrder.filter((size) =>
    scope.some((product) => product.variants.some((variant) => variant.size === size)),
  );
  const active = filterKeys.filter((key) => key !== "sort" && key !== "q" && filters[key]).length;

  const select = (key: string, label: string, options: [string, string][]) => (
    <div className="field">
      <label htmlFor={`filter-${key}`}>{label}</label>
      <select
        id={`filter-${key}`}
        value={filters[key as keyof Filters] ?? ""}
        onChange={(event) => setParam(key, event.target.value)}
      >
        {options.map(([value, text]) => (
          <option value={value} key={value}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );

  const rail: [string, string, boolean][] = [
    ["All", "/shop", !collection],
    ["Winter ’26", `/collections/${WINTER}`, collection === WINTER],
    ...categories.map(
      ({ slug, label }) =>
        [label, `/collections/${slug}`, collection === slug] as [string, string, boolean],
    ),
  ];

  return (
    <div>
      <nav className="category-rail" aria-label="Collections">
        {rail.map(([label, href, current]) => (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={current ? "selected" : ""}
          >
            {label}
          </Link>
        ))}
      </nav>
      <form
        className="search-row"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          window.clearTimeout(timer.current);
          setParam("q", query.trim());
        }}
      >
        <div className="field">
          <label htmlFor="catalogue-search">Search products</label>
          <input
            id="catalogue-search"
            type="search"
            value={query}
            autoFocus={searchFirst}
            autoComplete="off"
            placeholder="Try “blanket”"
            onChange={(event) => search(event.target.value)}
          />
        </div>
      </form>
      <div className="catalogue-layout">
        <FilterPanel active={active}>
          {select("pet", "Pet", [
            ["", "All pets"],
            ["dog", "Dog"],
            ["cat", "Cat"],
          ])}
          {sizes.length
            ? select("size", "Size", [
                ["", "Any size"],
                ...sizes.map((s) => [s, s] as [string, string]),
              ])
            : null}
          {select("colour", "Colour", [
            ["", "Any colour"],
            ...colours.map((c) => [c, c] as [string, string]),
          ])}
          {select("price", "Price", [
            ["", "Any price"],
            ...priceBands.map((band) => [band.value, band.label] as [string, string]),
          ])}
          {select("availability", "Availability", [
            ["", "All"],
            ["in-stock", "In stock"],
            ["sold-out", "Sold out"],
          ])}
          {active || query ? (
            <Link className="button secondary" href={pathname} scroll={false}>
              Clear all
            </Link>
          ) : null}
        </FilterPanel>
        <section aria-label="Results">
          <div className="toolbar">
            <p className="result-count" role="status">
              <strong>
                {results.length} {results.length === 1 ? "product" : "products"}
              </strong>
            </p>
            <label className="sort">
              Sort{" "}
              <select
                value={filters.sort || "featured"}
                onChange={(event) =>
                  setParam("sort", event.target.value === "featured" ? "" : event.target.value)
                }
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
          {results.length ? (
            <>
              <h2 className="visually-hidden">Products</h2>
              <div className="card-grid">
                {results.slice(0, limit).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {limit < results.length ? (
                <button
                  className="button secondary load-more"
                  type="button"
                  onClick={() => setLimit((count) => count + PAGE)}
                >
                  Load more ({results.length - limit} left)
                </button>
              ) : null}
            </>
          ) : (
            <div className="empty-state">
              <h2>
                {products.some((p) => !collection || inCollection(p, collection))
                  ? "Nothing matches those filters."
                  : "Nothing here yet."}
              </h2>
              <p>Clear a filter or try a different word.</p>
              <Link className="button" href={pathname}>
                Clear filters
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/** Collapsed on phones so products show first; always open on wide screens. */
function FilterPanel({ active, children }: { active: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`filters ${open ? "open" : ""}`}>
      <button
        className="button secondary filter-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="filter-fields"
        onClick={() => setOpen((value) => !value)}
      >
        Filters{active ? ` (${active})` : ""}
      </button>
      <div className="filter-fields" id="filter-fields">
        {children}
      </div>
    </div>
  );
}
