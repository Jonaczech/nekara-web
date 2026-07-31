import { NextResponse } from "next/server";
import { getPublishedPosts } from "@/lib/data";

export async function GET() {
  const posts = await getPublishedPosts(10);
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return NextResponse.json({
    data: posts.map((post) => ({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      coverImage: post.coverImage,
      publishedAt: post.publishedAt,
      slug: post.slug,
      url: `${base}/novinky/${post.slug}`,
    })),
  });
}
