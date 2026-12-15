"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login"); router.refresh();
  }
  return <button className="logout-btn" onClick={logout}>↪ Sign out</button>;
}
