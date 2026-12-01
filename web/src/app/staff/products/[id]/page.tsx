import { StaffProductEditor } from "@/components/StaffProductEditor";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <h1>{id === "new" ? "Create product" : "Edit product"}</h1>
      <StaffProductEditor id={id} />
    </>
  );
}
