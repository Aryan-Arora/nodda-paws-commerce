import { OrderView } from "@/components/OrderView";
export default async function Order({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return (
    <main id="main" className="section">
      <div className="shell">
        <OrderView token={token} />
      </div>
    </main>
  );
}
export const instant = false;
