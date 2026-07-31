"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { requireAdmin, requireEditor } from "@/lib/auth";
import { postSchema } from "@/lib/validation";

function value(form: FormData, key: string) {
  return String(form.get(key) ?? "");
}

export async function savePost(form: FormData) {
  const user = await requireEditor();
  const id = value(form, "id");
  const parsed = postSchema.safeParse({
    title: value(form, "title"),
    slug: value(form, "slug"),
    excerpt: value(form, "excerpt"),
    content: value(form, "content"),
    coverImage: value(form, "coverImage"),
    categoryId: value(form, "categoryId"),
    status: value(form, "status"),
    publishedAt: value(form, "publishedAt") || undefined,
  });
  if (!parsed.success)
    throw new Error(
      "Neplatná data článku. Zkontroluj slug, délky a URL obrázku.",
    );
  const publishedAt =
    parsed.data.status === "PUBLISHED"
      ? new Date(parsed.data.publishedAt || Date.now())
      : null;
  const data = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    excerpt: parsed.data.excerpt,
    content: parsed.data.content,
    coverImage: parsed.data.coverImage || null,
    categoryId: parsed.data.categoryId,
    status: parsed.data.status,
    publishedAt,
    authorId: user.id,
  };
  if (id) await db.post.update({ where: { id }, data });
  else await db.post.create({ data });
  revalidatePath("/");
  revalidatePath("/novinky");
  revalidatePath(`/novinky/${parsed.data.slug}`);
  revalidatePath("/admin/novinky");
  redirect("/admin/novinky");
}

export async function deletePost(form: FormData) {
  await requireEditor();
  await db.post.delete({ where: { id: value(form, "id") } });
  revalidatePath("/");
  revalidatePath("/novinky");
  revalidatePath("/admin/novinky");
}

export async function saveChangelog(form: FormData) {
  await requireEditor();
  const id = value(form, "id");
  const data = {
    version: value(form, "version"),
    title: value(form, "title"),
    content: value(form, "content"),
    type: value(form, "type") as
      "FEATURE" | "FIX" | "IMPROVEMENT" | "TECHNICAL",
    status: "PUBLISHED" as const,
    releasedAt: new Date(value(form, "releasedAt") || Date.now()),
  };
  if (id) await db.changelogEntry.update({ where: { id }, data });
  else await db.changelogEntry.create({ data });
  revalidatePath("/changelog");
  redirect("/admin/changelog");
}

export async function deleteChangelog(form: FormData) {
  await requireEditor();
  await db.changelogEntry.delete({ where: { id: value(form, "id") } });
  revalidatePath("/changelog");
  revalidatePath("/admin/changelog");
}

export async function updateSupportTicketStatus(form: FormData) {
  await requireEditor();
  const status = value(form, "status") as "OPEN" | "IN_PROGRESS" | "CLOSED";
  if (!["OPEN", "IN_PROGRESS", "CLOSED"].includes(status)) {
    throw new Error("Neplatny stav ticketu.");
  }
  await db.supportTicket.update({
    where: { id: value(form, "id") },
    data: { status },
  });
  revalidatePath("/admin/podpora");
}

export async function saveSettings(form: FormData) {
  await requireAdmin();
  await db.siteSettings.upsert({
    where: { id: "default" },
    update: {
      siteName: value(form, "siteName"),
      slogan: value(form, "slogan"),
      discordUrl: value(form, "discordUrl"),
      launcherDownloadUrl: value(form, "launcherDownloadUrl"),
      serverIp: value(form, "serverIp"),
      serverPort: Number(value(form, "serverPort") || 25565),
      minecraftVersion: value(form, "minecraftVersion"),
      maintenanceMode: form.get("maintenanceMode") === "on",
      homepageAnnouncement: value(form, "homepageAnnouncement") || null,
    },
    create: {
      id: "default",
      siteName: value(form, "siteName"),
      slogan: value(form, "slogan"),
      discordUrl: value(form, "discordUrl"),
      launcherDownloadUrl: value(form, "launcherDownloadUrl"),
      serverIp: value(form, "serverIp"),
      serverPort: Number(value(form, "serverPort") || 25565),
      minecraftVersion: value(form, "minecraftVersion"),
      maintenanceMode: form.get("maintenanceMode") === "on",
      homepageAnnouncement: value(form, "homepageAnnouncement") || null,
    },
  });
  revalidatePath("/");
  revalidatePath("/server");
  revalidatePath("/launcher");
  redirect("/admin/nastaveni");
}

export async function createAdminUser(form: FormData) {
  await requireAdmin();
  const email = value(form, "email").toLowerCase().trim();
  const name = value(form, "name").trim();
  const password = value(form, "password");
  const role = value(form, "role") as "ADMIN" | "EDITOR";
  if (
    !email.includes("@") ||
    name.length < 2 ||
    password.length < 12 ||
    !["ADMIN", "EDITOR"].includes(role)
  )
    throw new Error("Neplatná data uživatele.");
  await db.user.create({
    data: { email, name, role, passwordHash: await bcrypt.hash(password, 12) },
  });
  revalidatePath("/admin/uzivatele");
  redirect("/admin/uzivatele");
}

export async function updateAdminUserRole(form: FormData) {
  const currentUser = await requireAdmin();
  const id = value(form, "id");
  const role = value(form, "role") as "ADMIN" | "EDITOR";
  if (id === currentUser.id || !["ADMIN", "EDITOR"].includes(role))
    throw new Error("Vlastní roli nelze změnit nebo je role neplatná.");
  await db.user.update({ where: { id }, data: { role } });
  revalidatePath("/admin/uzivatele");
}
