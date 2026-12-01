import { StaffInventory } from "@/components/StaffInventory";

export const metadata = { title: "Inventory | Staff demo" };

export default function Page() {
  return (
    <>
      <h1>Inventory</h1>
      <StaffInventory />
    </>
  );
}
