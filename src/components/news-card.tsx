import Link from "next/link";
import type { PublicPost } from "@/lib/types";

export function NewsCard({ post }: { post: PublicPost }) {
  return (
    <article className="panel news-card">
      <div className="news-art" aria-hidden="true" />
      <div className="news-card-body">
        <div className="news-meta">
          <span>{post.category.name}</span>
          <time dateTime={post.publishedAt?.toISOString()}>
            {post.publishedAt?.toLocaleDateString("cs-CZ")}
          </time>
        </div>
        <h3>
          <Link href={`/novinky/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link className="button ghost" href={`/novinky/${post.slug}`}>
          Číst zprávu
        </Link>
      </div>
    </article>
  );
}
