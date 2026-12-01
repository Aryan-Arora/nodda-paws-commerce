import { StaffNav } from "@/components/StaffNav";
import { StaffOrders } from "@/components/StaffOrders";
export default function Orders() {
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <section className="section">
        <div className="shell">
          <h1>Order queue</h1>
          <StaffOrders />
        </div>
      </section>
    </main>
  );
}
