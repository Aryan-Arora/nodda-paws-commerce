"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { demoProducts } from "@/lib/catalogue";
import { demoStorage } from "@/lib/services";
import { money } from "@/lib/config";
export function StaffProducts() {
  const [products, setProducts] = useState<Product[]>(demoProducts);
  useEffect(
    () => setProducts(demoStorage.readLocal<Product[]>(demoStorage.PRODUCTS_KEY, demoProducts)),
    [],
  );
  function exportCsv() {
    const rows = [
      ["SKU", "Name", "Status", "Price"],
      ...products.map((p) => [p.variants[0]?.sku ?? "", p.name, p.status, String(p.pricePaise)]),
    ];
    const blob = new Blob([rows.map((r) => r.map((v) => JSON.stringify(v)).join(",")).join("\n")], {
      type: "text/csv",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nodda-demo-products.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  return (
    <div className="stack">
      <div className="cluster">
        <Link className="button" href="/staff/products/new">
          Create demo product
        </Link>
        <button className="button secondary" onClick={exportCsv}>
          Export CSV
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Status</th>
              <th>Price</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.status}</td>
                <td>{money(p.pricePaise)}</td>
                <td>{p.variants.reduce((s, v) => s + v.stock, 0)}</td>
                <td>
                  <Link href={"/staff/products/" + p.id}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
