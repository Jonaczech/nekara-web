import type {
  PublicChangelog,
  PublicPost,
  ServerStatus,
  SiteSettingsData,
} from "./types";

export const fallbackSettings: SiteSettingsData = {
  siteName: "Nekara",
  slogan: "Vstup do světa, který si pamatuje každý krok.",
  discordUrl: process.env.DISCORD_URL ?? "https://discord.gg/nekara",
  launcherDownloadUrl: "/launcher",
  serverIp: process.env.SERVER_IP ?? "play.nekara.example",
  serverPort: Number(process.env.SERVER_PORT ?? 25565),
  minecraftVersion: "26.1.2",
  maintenanceMode: false,
  homepageAnnouncement:
    "Brána se probouzí. Připrav svůj znak a vydej se na cestu.",
};

export const fallbackPosts: PublicPost[] = [
  {
    id: "post-aeldrin",
    title: "Nová oblast: Ostrov Aeldrin",
    slug: "nova-oblast-ostrov-aeldrin",
    excerpt:
      "Za mlhou na západním obzoru se objevilo pobřeží, které nebylo na žádné mapě.",
    content:
      "## Ostrov čeká\n\nAeldrin ukrývá nové úkoly, zapomenuté ruiny a cestu, která se otevírá jen těm, kteří umí naslouchat moři.",
    coverImage: null,
    status: "PUBLISHED",
    publishedAt: new Date("2026-07-20T18:00:00Z"),
    category: { name: "Svět", slug: "svet" },
    author: { name: "Rada Nekary" },
  },
  {
    id: "post-mobs",
    title: "Úpravy mobů a odměn",
    slug: "upravy-mobu-a-odmen",
    excerpt:
      "Lovci se dočkají čitelnějších střetů, nových trofejí a férovějšího rozložení odměn.",
    content:
      "## Změny v divočině\n\nNebezpečí zůstává skutečné, ale každá výprava má nyní jasnější stopu a smysluplnější odměnu.",
    coverImage: null,
    status: "PUBLISHED",
    publishedAt: new Date("2026-07-16T18:00:00Z"),
    category: { name: "Hratelnost", slug: "hratelnost" },
    author: { name: "Rada Nekary" },
  },
  {
    id: "post-launcher",
    title: "Opravy launcheru",
    slug: "opravy-launcheru",
    excerpt:
      "Příprava klienta je rychlejší a diagnostika nyní ukáže, kde se cesta zastavila.",
    content:
      "## Stabilnější cesta do hry\n\nLauncher lépe opravuje poškozené soubory a poskytuje srozumitelnější stav při instalaci.",
    coverImage: null,
    status: "PUBLISHED",
    publishedAt: new Date("2026-07-12T18:00:00Z"),
    category: { name: "Launcher", slug: "launcher" },
    author: { name: "Nekara Team" },
  },
];

export const fallbackChangelog: PublicChangelog[] = [
  {
    id: "change-033",
    version: "0.1.33",
    title: "Připravená půda pro web",
    content: "Nové základní rozhraní a stabilnější kontrola klienta.",
    type: "FEATURE",
    releasedAt: new Date("2026-07-29T18:00:00Z"),
  },
  {
    id: "change-032",
    version: "0.1.32",
    title: "Kompatibilita modů",
    content: "Aktualizace schválených modů pro cílovou verzi Minecraftu.",
    type: "IMPROVEMENT",
    releasedAt: new Date("2026-07-25T18:00:00Z"),
  },
  {
    id: "change-031",
    version: "0.1.31",
    title: "Opravy přípravy instalace",
    content: "Launcher nyní spolehlivěji obnoví přerušené stahování.",
    type: "FIX",
    releasedAt: new Date("2026-07-18T18:00:00Z"),
  },
];

export const fallbackStatus: ServerStatus = {
  online: process.env.MOCK_SERVER_ONLINE !== "false",
  playersOnline: Number(process.env.MOCK_SERVER_PLAYERS ?? 12),
  playersMax: Number(process.env.MOCK_SERVER_MAX_PLAYERS ?? 100),
  ping: 42,
  motd: "Brána Nekary čeká na své poutníky.",
  checkedAt: new Date(),
};
