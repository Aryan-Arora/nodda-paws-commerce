import { StaffNav } from "@/components/StaffNav";
import { StaffOrderEditor } from "@/components/StaffOrderEditor";
export default async function Order({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <section className="section">
        <div className="shell">
          <h1>Packing & tracking</h1>
          <StaffOrderEditor token={id} />
        </div>
      </section>
    </main>
  );
}
export const instant = false;
