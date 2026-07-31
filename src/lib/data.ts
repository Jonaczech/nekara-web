import { db, isDatabaseConfigured } from "./db";
import {
  fallbackChangelog,
  fallbackPosts,
  fallbackSettings,
} from "./fallback-data";
import type { PublicChangelog, PublicPost, SiteSettingsData } from "./types";

export async function getSettings(): Promise<SiteSettingsData> {
  if (!isDatabaseConfigured) return fallbackSettings;
  try {
    const settings = await db.siteSettings.findUnique({
      where: { id: "default" },
    });
    return settings ?? fallbackSettings;
  } catch {
    return fallbackSettings;
  }
}

export async function getPublishedPosts(limit = 6): Promise<PublicPost[]> {
  if (!isDatabaseConfigured) return fallbackPosts.slice(0, limit);
  try {
    const posts = await db.post.findMany({
      where: { status: "PUBLISHED", publishedAt: { lte: new Date() } },
      include: { category: true, author: { select: { name: true } } },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
    return posts;
  } catch {
    return fallbackPosts.slice(0, limit);
  }
}

export async function getPostBySlug(slug: string): Promise<PublicPost | null> {
  if (!isDatabaseConfigured)
    return fallbackPosts.find((post) => post.slug === slug) ?? null;
  try {
    const post = await db.post.findFirst({
      where: { slug, status: "PUBLISHED", publishedAt: { lte: new Date() } },
      include: { category: true, author: { select: { name: true } } },
    });
    return post;
  } catch {
    return fallbackPosts.find((post) => post.slug === slug) ?? null;
  }
}

export async function getPublishedChangelog(
  limit = 20,
): Promise<PublicChangelog[]> {
  if (!isDatabaseConfigured) return fallbackChangelog.slice(0, limit);
  try {
    return await db.changelogEntry.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { releasedAt: "desc" },
      take: limit,
    });
  } catch {
    return fallbackChangelog.slice(0, limit);
  }
}
