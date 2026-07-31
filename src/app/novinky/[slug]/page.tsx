import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SafeMarkdown } from "@/components/markdown";
import { getPostBySlug } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  return post
    ? {
        title: post.title,
        description: post.excerpt,
        openGraph: {
          title: post.title,
          description: post.excerpt,
          images: post.coverImage ? [post.coverImage] : undefined,
        },
      }
    : { title: "Novinka nenalezena" };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPostBySlug((await params).slug);
  if (!post) notFound();
  return (
    <section className="section">
      <div className="content-width">
        <Link className="muted" href="/novinky">
          ← Zpět do kroniky
        </Link>
        <div className="page-hero" style={{ paddingBottom: 25 }}>
          <div className="eyebrow">
            {post.category.name} ·{" "}
            {post.publishedAt?.toLocaleDateString("cs-CZ")}
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <small className="muted">Autor: {post.author.name}</small>
        </div>
        <div className="panel panel-pad">
          <SafeMarkdown content={post.content} />
        </div>
      </div>
    </section>
  );
}
