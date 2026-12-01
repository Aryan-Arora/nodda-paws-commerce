import { StaffNav } from "@/components/StaffNav";
import { StaffProducts } from "@/components/StaffProducts";
export default function Products() {
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <section className="section">
        <div className="shell">
          <h1>Products</h1>
          <StaffProducts />
        </div>
      </section>
    </main>
  );
}
