"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function AdminSidebar({ role }: { role: "ADMIN" | "EDITOR" }) {
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <aside className="admin-sidebar">
      <Link href="/admin" className="brand-mark">
        <span className="brand-gem" aria-hidden="true" />
        Nekara
      </Link>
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
