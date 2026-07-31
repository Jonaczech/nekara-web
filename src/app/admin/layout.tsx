import { AdminSidebar } from "@/components/admin-sidebar";
import { requireEditor } from "@/lib/auth";
import { headers } from "next/headers";

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = (await headers()).get("x-pathname");
  if (pathname === "/admin/login") return children;
  const user = await requireEditor();
  return (
    <div className="admin-layout">
      <AdminSidebar role={user.role} />
      <div className="admin-main">{children}</div>
    </div>
  );
}
