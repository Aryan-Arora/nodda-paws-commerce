import Link from "next/link";
import { StaffNav } from "@/components/StaffNav";
export default function Staff() {
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <section className="section">
        <div className="shell">
          <p className="eyebrow">Operations overview</p>
          <h1>Run the demo store.</h1>
          <div className="service-grid">
            <article className="panel">
              <h2>Products</h2>
              <p>Create, edit, publish and change stock in this browser.</p>
              <Link className="button" href="/staff/products">
                Manage products
              </Link>
            </article>
            <article className="panel">
              <h2>Inventory</h2>
              <p>Review variant-level stock and movement placeholders.</p>
              <Link className="button" href="/staff/inventory">
                View inventory
              </Link>
            </article>
            <article className="panel">
              <h2>Orders</h2>
              <p>Move demo orders from New to Delivered.</p>
              <Link className="button" href="/staff/orders">
                Open order queue
              </Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
