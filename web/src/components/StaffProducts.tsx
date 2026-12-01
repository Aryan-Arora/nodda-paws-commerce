"use client";
import Link from "next/link";
import { downloadCsv } from "@/lib/csv";
import { totalStock } from "@/lib/filters";
import { money } from "@/lib/money";
import { unitPrice } from "@/lib/cart";
import { shopStore, useHydrated, useStore } from "@/lib/store";

const statusLabel = { active: "Published", draft: "Draft", discontinued: "Discontinued" };

export function StaffProducts() {
  const { products } = useStore(shopStore);
  const hydrated = useHydrated();
  if (!hydrated) return <p>Loading products…</p>;

  const exportCsv = () =>
    downloadCsv("nodda-demo-products.csv", [
      ["Product", "Status", "Variant", "SKU", "Price (INR)", "Available"],
      ...products.flatMap((product) =>
        product.variants.map((variant) => [
          product.name,
          statusLabel[product.status],
          variant.label,
          variant.sku,
          unitPrice(product, variant) / 100,
          variant.stock,
        ]),
      ),
    ]);

  return (
    <div className="stack">
      <div className="cluster">
        <Link className="button" href="/staff/products/new">
          Create product
        </Link>
        <button className="button secondary" type="button" onClick={exportCsv}>
          Export CSV
        </button>
      </div>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Product list">
        <table>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Status</th>
              <th scope="col">Price</th>
              <th scope="col">Stock</th>
              <th scope="col">Variants</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <th scope="row">
                  <Link href={`/staff/products/${product.id}`}>{product.name}</Link>
                </th>
                <td>{statusLabel[product.status]}</td>
                <td>{money(product.pricePaise)}</td>
                <td>{totalStock(product)}</td>
                <td>{product.variants.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
