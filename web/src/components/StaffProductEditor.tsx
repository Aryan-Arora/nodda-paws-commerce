"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import { categories } from "@/lib/catalogue";
import { rupeesToPaise } from "@/lib/money";
import { saveProduct } from "@/lib/orders";
import { context, shopStore, useHydrated, useStore } from "@/lib/store";
import type { Category, Pet, Product, ProductStatus } from "@/lib/types";
import { validateProduct, type Errors } from "@/lib/validation";
import { Field, focusFirstInvalid } from "./Field";

type VariantDraft = {
  id: string;
  label: string;
  sku: string;
  size: string;
  colour: string;
  stock: string;
  price: string;
};
type Draft = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  pets: Pet[];
  status: ProductStatus;
  description: string;
  price: string;
  compareAt: string;
  winter: boolean;
  variants: VariantDraft[];
};

const rupees = (paise?: number) => (paise === undefined ? "" : String(paise / 100));
const blankVariant = (): VariantDraft => ({
  id: `v-${crypto.randomUUID()}`,
  label: "",
  sku: "",
  size: "",
  colour: "",
  stock: "0",
  price: "",
});

function toDraft(product?: Product): Draft {
  if (!product)
    return {
      id: `local-${crypto.randomUUID()}`,
      slug: "",
      name: "",
      category: "home",
      pets: ["dog"],
      status: "draft",
      description: "",
      price: "",
      compareAt: "",
      winter: false,
      variants: [{ ...blankVariant(), label: "Standard" }],
    };
  return {
    ...product,
    price: rupees(product.pricePaise),
    compareAt: rupees(product.compareAtPaise),
    winter: product.tags.includes("winter"),
    variants: product.variants.map((variant) => ({
      id: variant.id,
      label: variant.label,
      sku: variant.sku,
      size: variant.size ?? "",
      colour: variant.colour ?? "",
      stock: String(variant.stock),
      price: rupees(variant.pricePaise),
    })),
  };
}

function makeSlug(name: string, id: string, products: Product[]) {
  const base =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "product";
  const clash = products.some((product) => product.slug === base && product.id !== id);
  return clash ? `${base}-${id.slice(-6)}` : base;
}

function toProduct(draft: Draft, original: Product | undefined, products: Product[]): Product {
  const optionalPrice = (value: string) =>
    value.trim() ? (rupeesToPaise(value) ?? -1) : undefined;
  return {
    ...original,
    id: draft.id,
    // The address of an existing product never changes, so old links keep working.
    slug: draft.slug || makeSlug(draft.name, draft.id, products),
    name: draft.name.trim(),
    category: draft.category,
    pets: draft.pets,
    status: draft.status,
    description: draft.description.trim(),
    pricePaise: rupeesToPaise(draft.price) ?? -1,
    compareAtPaise: optionalPrice(draft.compareAt),
    tags: [
      ...(original?.tags.filter((tag) => tag !== "winter") ?? []),
      ...(draft.winter ? ["winter"] : []),
    ],
    variants: draft.variants.map((variant) => ({
      id: variant.id,
      label: variant.label.trim(),
      sku: variant.sku.trim(),
      size: variant.size.trim() || undefined,
      colour: variant.colour.trim() || undefined,
      stock: /^\d+$/.test(variant.stock.trim()) ? Number(variant.stock) : -1,
      pricePaise: optionalPrice(variant.price),
    })),
  };
}

export function StaffProductEditor({ id }: { id: string }) {
  const hydrated = useHydrated();
  const { products } = useStore(shopStore);
  if (!hydrated) return <p>Loading product…</p>;
  const original = products.find((product) => product.id === id);
  if (id !== "new" && !original)
    return (
      <div className="empty-state">
        <h2>Product not found.</h2>
        <Link className="button" href="/staff/products">
          All products
        </Link>
      </div>
    );
  return <Editor key={id} original={original} />;
}

function Editor({ original }: { original?: Product }) {
  const router = useRouter();
  const [draft, setDraft] = useState(() => toDraft(original));
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const patch = (change: Partial<Draft>) => setDraft((current) => ({ ...current, ...change }));
  const patchVariant = (id: string, change: Partial<VariantDraft>) =>
    setDraft((current) => ({
      ...current,
      variants: current.variants.map((variant) =>
        variant.id === id ? { ...variant, ...change } : variant,
      ),
    }));

  function submit(event: FormEvent) {
    event.preventDefault();
    const products = shopStore.get().products;
    const product = toProduct(draft, original, products);
    const found = validateProduct(product, products);
    setErrors(found);
    if (Object.keys(found).length) {
      setProblem("Check the highlighted fields.");
      focusFirstInvalid(form.current);
      return;
    }
    try {
      shopStore.set((data) => saveProduct(data, product, context()));
      router.push("/staff/products");
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "The product could not be saved.");
    }
  }

  return (
    <form ref={form} className="stack" onSubmit={submit} noValidate>
      <div className="panel form-grid">
        <Field
          id="product-name"
          label="Name"
          full
          value={draft.name}
          error={errors.name}
          onChange={(event) => patch({ name: event.target.value })}
        />
        <Field
          id="product-price"
          label="Price (₹)"
          inputMode="decimal"
          value={draft.price}
          error={errors.price}
          onChange={(event) => patch({ price: event.target.value })}
        />
        <Field
          id="product-compare"
          label="Earlier price (₹, only if real)"
          inputMode="decimal"
          value={draft.compareAt}
          error={errors.compareAt}
          onChange={(event) => patch({ compareAt: event.target.value })}
        />
        <div className="field">
          <label htmlFor="product-category">Category</label>
          <select
            id="product-category"
            value={draft.category}
            onChange={(event) => patch({ category: event.target.value as Category })}
          >
            {categories.map(({ slug, label }) => (
              <option key={slug} value={slug}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="product-status">Status</label>
          <select
            id="product-status"
            value={draft.status}
            onChange={(event) => patch({ status: event.target.value as ProductStatus })}
          >
            <option value="draft">Draft (staff only)</option>
            <option value="active">Published</option>
            <option value="discontinued">Discontinued</option>
          </select>
        </div>
        <fieldset className="choices inline">
          <legend>Pets</legend>
          {(["dog", "cat"] as const).map((pet) => (
            <label key={pet}>
              <input
                type="checkbox"
                aria-invalid={errors.pets ? true : undefined}
                checked={draft.pets.includes(pet)}
                onChange={(event) =>
                  patch({
                    pets: event.target.checked
                      ? [...draft.pets, pet]
                      : draft.pets.filter((item) => item !== pet),
                  })
                }
              />
              {pet === "dog" ? "Dog" : "Cat"}
            </label>
          ))}
          {errors.pets ? <span className="field-error">{errors.pets}</span> : null}
        </fieldset>
        <label className="check">
          <input
            type="checkbox"
            checked={draft.winter}
            onChange={(event) => patch({ winter: event.target.checked })}
          />
          Part of Winter Collection ’26
        </label>
        <div className="field full">
          <label htmlFor="product-description">Description</label>
          <textarea
            id="product-description"
            rows={4}
            value={draft.description}
            onChange={(event) => patch({ description: event.target.value })}
          />
        </div>
      </div>
      <h2>Variants</h2>
      {errors.variants ? <p className="field-error">{errors.variants}</p> : null}
      {draft.variants.map((variant, index) => {
        const field = (key: Exclude<keyof VariantDraft, "id">, label: string) => (
          <Field
            id={`${variant.id}-${key}`}
            label={label}
            value={variant[key]}
            error={errors[`${variant.id}-${key}`]}
            inputMode={key === "stock" ? "numeric" : key === "price" ? "decimal" : undefined}
            onChange={(event) => patchVariant(variant.id, { [key]: event.target.value })}
          />
        );
        return (
          <fieldset className="panel variant" key={variant.id}>
            <legend>Variant {index + 1}</legend>
            {field("label", "Variant name")}
            {field("sku", "SKU")}
            {field("size", "Size")}
            {field("colour", "Colour")}
            {field("stock", "Available stock")}
            {field("price", "Own price (₹, optional)")}
            <button
              className="button ghost"
              type="button"
              disabled={draft.variants.length === 1}
              onClick={() =>
                patch({ variants: draft.variants.filter((item) => item.id !== variant.id) })
              }
            >
              Remove variant {index + 1}
            </button>
          </fieldset>
        );
      })}
      <div className="cluster">
        <button
          className="button secondary"
          type="button"
          onClick={() => patch({ variants: [...draft.variants, blankVariant()] })}
        >
          Add variant
        </button>
        <button className="button" type="submit">
          Save product
        </button>
        <Link href="/staff/products">Cancel</Link>
      </div>
      {problem ? (
        <p className="field-error" role="alert">
          {problem}
        </p>
      ) : null}
      <p className="muted">
        Photos use placeholders in this demo. A live product also needs approved images.
      </p>
    </form>
  );
}
