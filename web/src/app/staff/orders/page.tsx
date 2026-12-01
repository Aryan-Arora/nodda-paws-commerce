import { StaffOrders } from "@/components/StaffOrders";

export const metadata = { title: "Orders | Staff demo" };

export default function Page() {
  return (
    <>
      <h1>Orders</h1>
      <StaffOrders />
    </>
  );
}
