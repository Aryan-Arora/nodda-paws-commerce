import Link from "next/link";
export function StaffNav() {
  return (
    <nav className="staff-nav" aria-label="Staff demo">
      <div className="shell">
        <strong>Staff demo · not secure</strong>
        <Link href="/staff">Overview</Link>
        <Link href="/staff/products">Products</Link>
        <Link href="/staff/inventory">Inventory</Link>
        <Link href="/staff/orders">Orders</Link>
        <Link href="/">Storefront</Link>
      </div>
    </nav>
  );
}
