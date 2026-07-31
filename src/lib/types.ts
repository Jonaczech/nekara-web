export type PublicPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  publishedAt: Date | null;
  category: { name: string; slug: string };
  author: { name: string };
};

export type PublicChangelog = {
  id: string;
  version: string;
  title: string;
  content: string;
  type: "FEATURE" | "FIX" | "IMPROVEMENT" | "TECHNICAL";
  releasedAt: Date;
};

export type SiteSettingsData = {
  siteName: string;
  slogan: string;
  discordUrl: string;
  launcherDownloadUrl: string;
  serverIp: string;
  serverPort: number;
  minecraftVersion: string;
  maintenanceMode: boolean;
  homepageAnnouncement: string | null;
};

export type ServerStatus = {
  online: boolean;
  playersOnline: number;
  playersMax: number;
  ping: number | null;
  motd: string | null;
  checkedAt: Date;
};
