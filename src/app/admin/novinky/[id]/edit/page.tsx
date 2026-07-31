import { notFound } from "next/navigation";
import { db, isDatabaseConfigured } from "@/lib/db";
import { AdminPostForm } from "@/components/admin-post-form";
export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  const [post, categories] = isDatabaseConfigured
    ? await Promise.all([
        db.post.findUnique({ where: { id } }).catch(() => null),
        db.category.findMany({ orderBy: { name: "asc" } }).catch(() => []),
      ])
    : [null, []];
  if (!post) notFound();
  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Obsah</div>
          <h1>Upravit článek</h1>
        </div>
      </div>
      <div className="panel panel-pad">
        <AdminPostForm categories={categories} post={post} />
      </div>
    </>
  );
}
