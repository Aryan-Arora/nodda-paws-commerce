"use client";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { demoProducts } from "@/lib/catalogue";
import { demoStorage, staffService } from "@/lib/services";
const blank: Product = {
  id: "",
  slug: "",
  name: "",
  category: "home",
  pets: ["dog"],
  description: "Demo product created in the staff browser.",
  pricePaise: 49900,
  status: "draft",
  variants: [{ id: "", sku: "", label: "Standard", stock: 0 }],
  colours: [],
  sizes: [],
  tags: ["demo"],
};
export function StaffProductEditor({ id }: { id: string }) {
  const router = useRouter(),
    [product, setProduct] = useState<Product>(blank),
    [saved, setSaved] = useState(false);
  useEffect(() => {
    if (id === "new") {
      const stamp = Date.now();
      setProduct({
        ...blank,
        id: "local-" + stamp,
        slug: "demo-product-" + stamp,
        variants: [
          {
            ...blank.variants[0],
            id: "local-v-" + stamp,
            sku: "NP-DEMO-" + String(stamp).slice(-4),
          },
        ],
      });
    } else {
      const all = demoStorage.readLocal<Product[]>(demoStorage.PRODUCTS_KEY, demoProducts),
        found = all.find((p) => p.id === id);
      if (found) setProduct(found);
    }
  }, [id]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    await staffService.saveProduct({
      ...product,
      slug: product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    });
    setSaved(true);
    setTimeout(() => router.push("/staff/products"), 500);
  }
  return (
    <form className="panel form-grid" onSubmit={submit}>
      <div className="field full">
        <label htmlFor="product-name">Name</label>
        <input
          id="product-name"
          value={product.name}
          required
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />
      </div>
      <div className="field">
        <label htmlFor="product-price">Price in paise</label>
        <input
          id="product-price"
          type="number"
          min="0"
          value={product.pricePaise}
          onChange={(e) => setProduct({ ...product, pricePaise: Number(e.target.value) })}
        />
      </div>
      <div className="field">
        <label htmlFor="product-status">Status</label>
        <select
          id="product-status"
          value={product.status}
          onChange={(e) => setProduct({ ...product, status: e.target.value as Product["status"] })}
        >
          <option value="draft">Draft</option>
          <option value="active">Published</option>
          <option value="discontinued">Discontinued</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="product-sku">SKU</label>
        <input
          id="product-sku"
          value={product.variants[0]?.sku ?? ""}
          onChange={(e) =>
            setProduct({ ...product, variants: [{ ...product.variants[0], sku: e.target.value }] })
          }
        />
      </div>
      <div className="field">
        <label htmlFor="product-stock">Stock</label>
        <input
          id="product-stock"
          type="number"
          min="0"
          value={product.variants[0]?.stock ?? 0}
          onChange={(e) =>
            setProduct({
              ...product,
              variants: [{ ...product.variants[0], stock: Number(e.target.value) }],
            })
          }
        />
      </div>
      <div className="field full">
        <label htmlFor="product-description">Description</label>
        <textarea
          id="product-description"
          rows={5}
          value={product.description}
          onChange={(e) => setProduct({ ...product, description: e.target.value })}
        />
      </div>
      <button className="button" type="submit">
        {saved ? "Saved" : "Save demo product"}
      </button>
    </form>
  );
}
