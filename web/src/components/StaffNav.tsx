"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { shopStore, cartStore, codeStore } from "@/lib/store";

const links = [
  ["Overview", "/staff"],
  ["Products", "/staff/products"],
  ["Inventory", "/staff/inventory"],
  ["Orders", "/staff/orders"],
];

export function StaffNav() {
  const path = usePathname();
  function reset() {
    if (!window.confirm("Reset the demo? This clears demo orders, product edits and the bag."))
      return;
    shopStore.set(() => shopStore.server());
    cartStore.set(() => []);
    codeStore.set(() => "");
  }
  return (
    <nav className="staff-nav" aria-label="Staff demo">
      <div className="shell">
        <strong>Staff demo · not secure</strong>
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              path === href || (href !== "/staff" && path.startsWith(href)) ? "page" : undefined
            }
          >
            {label}
          </Link>
        ))}
        <Link href="/">Storefront</Link>
        <button type="button" onClick={reset}>
          Reset demo data
        </button>
      </div>
    </nav>
  );
}
