import type { ReactNode } from "react";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/admin/AdminShell";

async function Gate({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();

  if (!user || !user.email || !adminEmail || user.email.toLowerCase() !== adminEmail) {
    redirect("/admin/login");
  }
  return <AdminShell email={user.email}>{children}</AdminShell>;
}

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p style={{ padding: 30 }}>Loading…</p>}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
