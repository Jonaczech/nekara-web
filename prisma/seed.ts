import {
  PrismaClient,
  UserRole,
  PostStatus,
  ChangelogType,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const email = (
    process.env.ADMIN_EMAIL ?? "admin@nekara.example"
  ).toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12)
    throw new Error(
      "Set ADMIN_PASSWORD to a unique password of at least 12 characters before seeding.",
    );

  const admin = await db.user.upsert({
    where: { email },
    update: {
      name: "Nekara Admin",
      role: UserRole.ADMIN,
      passwordHash: await bcrypt.hash(password, 12),
    },
    create: {
      email,
      name: "Nekara Admin",
      role: UserRole.ADMIN,
      passwordHash: await bcrypt.hash(password, 12),
    },
  });

  const categories = await Promise.all(
    [
      ["Svět", "svet"],
      ["Hratelnost", "hratelnost"],
      ["Launcher", "launcher"],
    ].map(([name, slug]) =>
      db.category.upsert({
        where: { slug },
        update: { name },
        create: { name, slug },
      }),
    ),
  );

  const posts = [
    [
      "Nová oblast: Ostrov Aeldrin",
      "nova-oblast-ostrov-aeldrin",
      "Za mlhou na západním obzoru se objevilo pobřeží, které nebylo na žádné mapě.",
      "## Ostrov čeká\n\nAeldrin ukrývá nové úkoly, zapomenuté ruiny a cestu, která se otevírá jen těm, kteří umí naslouchat moři.",
      categories[0].id,
    ],
    [
      "Úpravy mobů a odměn",
      "upravy-mobu-a-odmen",
      "Lovci se dočkají čitelnějších střetů, nových trofejí a férovějšího rozložení odměn.",
      "## Změny v divočině\n\nNebezpečí zůstává skutečné, ale každá výprava má nyní jasnější stopu a smysluplnější odměnu.",
      categories[1].id,
    ],
    [
      "Opravy launcheru",
      "opravy-launcheru",
      "Příprava klienta je rychlejší a diagnostika nyní ukáže, kde se cesta zastavila.",
      "## Stabilnější cesta do hry\n\nLauncher lépe opravuje poškozené soubory a poskytuje srozumitelnější stav při instalaci.",
      categories[2].id,
    ],
  ];
  for (const [
    index,
    [title, slug, excerpt, content, categoryId],
  ] of posts.entries()) {
    await db.post.upsert({
      where: { slug },
      update: {
        title,
        excerpt,
        content,
        categoryId,
        status: PostStatus.PUBLISHED,
        publishedAt: new Date(Date.now() - index * 86_400_000),
        authorId: admin.id,
      },
      create: {
        title,
        slug,
        excerpt,
        content,
        categoryId,
        status: PostStatus.PUBLISHED,
        publishedAt: new Date(Date.now() - index * 86_400_000),
        authorId: admin.id,
      },
    });
  }

  await db.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteName: "Nekara",
      slogan: "Vstup do světa, který si pamatuje každý krok.",
      discordUrl: process.env.DISCORD_URL ?? "https://discord.gg/nekara",
      launcherDownloadUrl: "/launcher",
      serverIp: process.env.SERVER_IP ?? "play.nekara.example",
      serverPort: Number(process.env.SERVER_PORT ?? 25565),
      minecraftVersion: "26.1.2",
      homepageAnnouncement:
        "Brána se probouzí. Připrav svůj znak a vydej se na cestu.",
    },
  });

  const changes = [
    [
      "0.1.33",
      "Připravená půda pro web",
      "Nové základní rozhraní a stabilnější kontrola klienta.",
      ChangelogType.FEATURE,
    ],
    [
      "0.1.32",
      "Kompatibilita modů",
      "Aktualizace schválených modů pro cílovou verzi Minecraftu.",
      ChangelogType.IMPROVEMENT,
    ],
    [
      "0.1.31",
      "Opravy přípravy instalace",
      "Launcher nyní spolehlivěji obnoví přerušené stahování.",
      ChangelogType.FIX,
    ],
  ] as const;
  for (const [index, [version, title, content, type]] of changes.entries()) {
    await db.changelogEntry.upsert({
      where: { id: `seed-${version}` },
      update: { version, title, content, type },
      create: {
        id: `seed-${version}`,
        version,
        title,
        content,
        type,
        status: PostStatus.PUBLISHED,
        releasedAt: new Date(Date.now() - index * 604_800_000),
      },
    });
  }
}

main().finally(() => db.$disconnect());
