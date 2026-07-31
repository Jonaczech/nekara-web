import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: { default: "Nekara — Vstup do světa", template: "%s | Nekara" },
  description:
    "Nekara je dark-fantasy Minecraft MMORPG svět s vlastním launcherem.",
  openGraph: {
    title: "Nekara",
    description: "Vstup do světa Nekary.",
    type: "website",
  },
  icons: {
    icon: "/nekara-icon.png",
    apple: "/nekara-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootLayoutContent>{children}</RootLayoutContent>;
}

async function RootLayoutContent({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const isAdmin =
    (await headers()).get("x-pathname")?.startsWith("/admin") ?? false;
  return isAdmin ? (
    <div className="admin-shell">{children}</div>
  ) : (
    <div className="site-shell">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
