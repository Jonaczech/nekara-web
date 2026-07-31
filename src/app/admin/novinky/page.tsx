import Link from "next/link";
import { db, isDatabaseConfigured } from "@/lib/db";
import { deletePost } from "@/app/admin/actions";

export default async function AdminNewsPage() {
  const posts = isDatabaseConfigured
    ? await db.post
        .findMany({
          include: { category: true, author: true },
          orderBy: { updatedAt: "desc" },
        })
        .catch(() => [])
    : [];
  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Obsah</div>
          <h1>Novinky</h1>
        </div>
        <Link className="button" href="/admin/novinky/new">
          Nový článek
        </Link>
      </div>
      <div className="panel admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Titulek</th>
              <th>Kategorie</th>
              <th>Stav</th>
              <th>Aktualizováno</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <strong>{post.title}</strong>
                  <br />
                  <small>{post.slug}</small>
                </td>
                <td>{post.category.name}</td>
                <td>{post.status}</td>
                <td>{post.updatedAt.toLocaleDateString("cs-CZ")}</td>
                <td>
                  <Link
                    className="button ghost"
                    href={`/admin/novinky/${post.id}/edit`}
                  >
                    Upravit
                  </Link>{" "}
                  <form action={deletePost} style={{ display: "inline" }}>
                    <input type="hidden" name="id" value={post.id} />
                    <button className="button danger" type="submit">
                      Smazat
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {posts.length === 0 && (
          <div className="panel-pad">
            <p className="muted">
              Databáze není připojená nebo zatím nemá žádné články.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
