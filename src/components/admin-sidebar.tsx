"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandMark } from "@/components/brand-mark";

export function AdminSidebar({ role }: { role: "ADMIN" | "EDITOR" }) {
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <aside className="admin-sidebar">
      <BrandMark href="/admin" compact />
      <nav aria-label="Administrace">
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/novinky">Novinky</Link>
        <Link href="/admin/changelog">Changelog</Link>
        <Link href="/admin/podpora">Support</Link>
        {role === "ADMIN" && (
          <>
            <Link href="/admin/nastaveni">Nastavení</Link>
            <Link href="/admin/uzivatele">Uživatelé</Link>
          </>
        )}
      </nav>
      <button
        className="button ghost"
        onClick={logout}
        style={{ marginTop: 30, width: "100%" }}
      >
        Odhlásit
      </button>
    </aside>
  );
}
