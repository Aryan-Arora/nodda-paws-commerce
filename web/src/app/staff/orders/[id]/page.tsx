import { StaffOrderEditor } from "@/components/StaffOrderEditor";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <h1>Packing and tracking</h1>
      <StaffOrderEditor token={id} />
    </>
  );
}
