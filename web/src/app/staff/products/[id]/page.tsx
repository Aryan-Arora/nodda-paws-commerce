import { StaffNav } from "@/components/StaffNav";
import { StaffProductEditor } from "@/components/StaffProductEditor";
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <section className="section">
        <div className="shell">
          <h1>{id === "new" ? "Create product" : "Edit product"}</h1>
          <StaffProductEditor id={id} />
        </div>
      </section>
    </main>
  );
}
export const instant = false;
