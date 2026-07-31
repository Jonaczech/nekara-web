import type { Metadata } from "next";
import Link from "next/link";
import { NewsCard } from "@/components/news-card";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedPosts } from "@/lib/data";

export const metadata: Metadata = { title: "Novinky" };

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const posts = await getPublishedPosts(100);
  const query = await searchParams;
  const category = query.category;
  const currentPage = Math.max(1, Number(query.page ?? "1") || 1);
  const filteredPosts = category
    ? posts.filter((post) => post.category.slug === category)
    : posts;
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const pagePosts = filteredPosts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const categories = [
    ...new Map(
      posts.map((post) => [post.category.slug, post.category]),
    ).values(),
  ];

  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Kronika Nekary</div>
          <h1>Novinky</h1>
          <p>
            Výpravy, změny a zprávy z vývoje světa. Vše, co stojí za to vědět
            před další cestou.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="content-width">
          <SectionHeading
            title="Nejnovější zápisy"
            description="Vyber stopu, která tě zajímá, nebo projdi celou kroniku."
          />
          <div className="button-row" style={{ marginTop: 0 }}>
            <Link
              className={`button ${!category ? "" : "ghost"}`}
              href="/novinky"
            >
              Vše
            </Link>
            {categories.map((item) => (
              <Link
                className={`button ${category === item.slug ? "" : "ghost"}`}
                href={`/novinky?category=${item.slug}`}
                key={item.slug}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="news-grid">
            {pagePosts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
          {pageCount > 1 && (
            <div className="button-row">
              {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                (page) => (
                  <Link
                    className={`button ${page === currentPage ? "" : "ghost"}`}
                    href={`/novinky?${category ? `category=${category}&` : ""}page=${page}`}
                    key={page}
                  >
                    {page}
                  </Link>
                ),
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
