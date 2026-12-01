import { StaffNav } from "@/components/StaffNav";
import { demoProducts } from "@/lib/catalogue";
export default function Inventory() {
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <section className="section">
        <div className="shell">
          <h1>Inventory</h1>
          <p className="notice">
            Movement history below is illustrative. Production inventory will use an append-only
            server ledger.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Variant</th>
                  <th>Available</th>
                  <th>Last movement</th>
                </tr>
              </thead>
              <tbody>
                {demoProducts.flatMap((p) =>
                  p.variants.map((v) => (
                    <tr key={v.id}>
                      <td>{v.sku}</td>
                      <td>{p.name}</td>
                      <td>{v.label}</td>
                      <td>{v.stock}</td>
                      <td>Demo opening balance</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
