import Link from "next/link";
import { savePost } from "@/app/admin/actions";

type Category = { id: string; name: string };
type ExistingPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  categoryId: string;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  publishedAt: Date | null;
};

export function AdminPostForm({
  categories,
  post,
}: {
  categories: Category[];
  post?: ExistingPost;
}) {
  return (
    <form className="form-stack" action={savePost}>
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <div className="form-field">
        <label htmlFor="title">Titulek</label>
        <input id="title" name="title" required defaultValue={post?.title} />
      </div>
      <div className="form-field">
        <label htmlFor="slug">Slug</label>
        <input
          id="slug"
          name="slug"
          required
          pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
          defaultValue={post?.slug}
        />
        <small className="muted">Pouze malá písmena, čísla a pomlčky.</small>
      </div>
      <div className="form-field">
        <label htmlFor="excerpt">Perex</label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          defaultValue={post?.excerpt}
          style={{ minHeight: 100 }}
        />
      </div>
      <div className="form-field">
        <label htmlFor="content">Obsah v Markdownu</label>
        <textarea
          id="content"
          name="content"
          required
          defaultValue={post?.content}
        />
      </div>
      <div className="form-field">
        <label htmlFor="coverImage">Náhledový obrázek URL</label>
        <input
          id="coverImage"
          name="coverImage"
          type="url"
          defaultValue={post?.coverImage ?? ""}
        />
      </div>
      <div className="split-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="form-field">
          <label htmlFor="categoryId">Kategorie</label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={post?.categoryId}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="status">Stav</label>
          <select
            id="status"
            name="status"
            defaultValue={post?.status ?? "DRAFT"}
          >
            <option value="DRAFT">Koncept</option>
            <option value="PUBLISHED">Publikováno</option>
            <option value="HIDDEN">Skryto</option>
          </select>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="publishedAt">Datum publikace</label>
        <input
          id="publishedAt"
          name="publishedAt"
          type="datetime-local"
          defaultValue={
            post?.publishedAt
              ? new Date(
                  post.publishedAt.getTime() -
                    post.publishedAt.getTimezoneOffset() * 60000,
                )
                  .toISOString()
                  .slice(0, 16)
              : ""
          }
        />
      </div>
      <div className="button-row">
        <button className="button" type="submit">
          Uložit článek
        </button>
        <Link className="button ghost" href="/admin/novinky">
          Zrušit
        </Link>
      </div>
    </form>
  );
}
