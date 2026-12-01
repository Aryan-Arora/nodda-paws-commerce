import { notFound } from "next/navigation";
import { OrderView } from "@/components/OrderView";
import { demoMode } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/orders", "Your order", "Order status.", false);

export default async function OrderPage({ params }: { params: Promise<{ token: string }> }) {
  if (!demoMode) notFound();
  const { token } = await params;
  return (
    <main id="main" className="section calm">
      <div className="shell">
        <OrderView token={token} />
      </div>
    </main>
  );
}
