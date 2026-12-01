import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StaffNav } from "@/components/StaffNav";
import { demoMode } from "@/lib/config";

export const metadata: Metadata = {
  title: "Staff demo",
  robots: { index: false, follow: false },
};

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  if (!demoMode) notFound();
  return (
    <main id="main" className="staff-shell">
      <StaffNav />
      <div className="shell section-tight">{children}</div>
    </main>
  );
}
