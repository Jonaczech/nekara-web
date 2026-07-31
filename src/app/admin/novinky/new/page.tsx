import { db, isDatabaseConfigured } from "@/lib/db";
import { AdminPostForm } from "@/components/admin-post-form";
export default async function NewPostPage() {
  const categories = isDatabaseConfigured
    ? await db.category.findMany({ orderBy: { name: "asc" } }).catch(() => [])
    : [];
  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Obsah</div>
          <h1>Nový článek</h1>
        </div>
      </div>
      <div className="panel panel-pad">
        <AdminPostForm categories={categories} />
      </div>
    </>
  );
}
