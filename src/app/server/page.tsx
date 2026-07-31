import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import { getSettings } from "@/lib/data";
import { getServerStatus } from "@/lib/server-status";

export const metadata: Metadata = { title: "Server" };
export default async function ServerPage() {
  const [settings, status] = await Promise.all([
    getSettings(),
    getServerStatus(),
  ]);
  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Informace o světě</div>
          <h1>Server</h1>
          <p>
            Jedna konfigurace. Jeden svět. Místo, kam se vracíš kvůli lidem,
            příběhům a cestám, které nikde jinde nejsou.
          </p>
          <StatusBadge status={status} maintenance={settings.maintenanceMode} />
        </div>
      </section>
      <section className="section">
        <div
          className="content-width split-grid"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          <div className="panel panel-pad">
            <SectionHeading title="Brána" />
            <p>
              <strong>Adresa:</strong> {settings.serverIp}:{settings.serverPort}
            </p>
            <p>
              <strong>Minecraft:</strong> {settings.minecraftVersion}
            </p>
            <p>
              <strong>Hráči:</strong> {status.playersOnline} /{" "}
              {status.playersMax}
            </p>
            <p>
              <strong>Odezva:</strong> {status.ping ? `${status.ping} ms` : "—"}
            </p>
          </div>
          <div className="panel panel-pad">
            <SectionHeading title="Co tě čeká" />
            <p>
              Oblasti s vlastní atmosférou, RPG postup, ekonomika s významem a
              výpravy, které mají smysl i po setmění.
            </p>
            <ul className="muted">
              <li>Výpravy a dungeony</li>
              <li>Vlastní monstra a odměny</li>
              <li>Řemesla, obchod a reputace</li>
              <li>Živý svět pro jednotlivce i skupiny</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
