import Link from "next/link";
import { NewsCard } from "@/components/news-card";
import { BrandMark } from "@/components/brand-mark";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import { getPublishedPosts, getSettings } from "@/lib/data";
import { getServerStatus } from "@/lib/server-status";

export default async function HomePage() {
  const [settings, status, posts] = await Promise.all([
    getSettings(),
    getServerStatus(),
    getPublishedPosts(3),
  ]);
  return (
    <>
      <section className="hero">
        <div className="content-width hero-content">
          <div className="eyebrow">Nekara Arcane Gothic MMORPG</div>
          <BrandMark href="" />
          <h1>
            Vstup do
            <br />
            světa.
          </h1>
          <p className="lead">
            {settings.slogan} Questy, dungeony, ekonomika, vlastní monstra a
            živý svět, který se mění s každým rozhodnutím.
          </p>
          <div className="button-row">
            <Link className="button" href="/launcher">
              Stáhnout launcher
            </Link>
            <a
              className="button secondary"
              href={settings.discordUrl}
              target="_blank"
              rel="noreferrer"
            >
              Připojit Discord
            </a>
            <Link className="button ghost" href="/novinky">
              Zobrazit novinky
            </Link>
          </div>
          <StatusBadge status={status} maintenance={settings.maintenanceMode} />
        </div>
      </section>
      <div className="content-width stat-grid">
        <div className="panel stat-card">
          <span className="stat-value">
            {status.online
              ? `${status.playersOnline}/${status.playersMax}`
              : "—"}
          </span>
          <span className="stat-label">Poutníků u brány</span>
        </div>
        <div className="panel stat-card">
          <span className="stat-value">{settings.minecraftVersion}</span>
          <span className="stat-label">Podporovaná verze</span>
        </div>
        <div className="panel stat-card">
          <span className="stat-value">
            {status.ping ? `${status.ping} ms` : "Offline"}
          </span>
          <span className="stat-label">Odezva světa</span>
        </div>
      </div>
      <section className="section">
        <div className="content-width">
          <SectionHeading
            eyebrow="Cesta začíná"
            title="Svět s vlastní stopou"
            description="Nekara není další seznam serverů. Je to jeden soustředěný svět, kde má každá výprava své místo a každý návrat svou cenu."
          />
          <div className="feature-grid">
            <article className="panel panel-pad feature-card">
              <div className="eyebrow">01 / Výpravy</div>
              <h3>Questy s následky</h3>
              <p>
                Vyber si cestu, čti znamení a počítej s tím, že svět si pamatuje
                tvá rozhodnutí.
              </p>
            </article>
            <article className="panel panel-pad feature-card">
              <div className="eyebrow">02 / Nebezpečí</div>
              <h3>Dungeony v mlze</h3>
              <p>
                Staré ruiny, vlastní monstra a skupinové výpravy, které odmění
                přípravu i odvahu.
              </p>
            </article>
            <article className="panel panel-pad feature-card">
              <div className="eyebrow">03 / Společenství</div>
              <h3>Ekonomika s významem</h3>
              <p>
                Obchod, reputace a řemesla propojují hráče tak, aby svět žil i
                mimo boj.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="content-width">
          <SectionHeading
            eyebrow="Z kroniky"
            title="Poslední novinky"
            description="Důležité zprávy z vývoje světa, launcheru a výprav."
          />
          <div className="news-grid">
            {posts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
          <div className="button-row">
            <Link className="button ghost" href="/novinky">
              Otevřít celou kroniku
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
