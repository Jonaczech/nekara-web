import type { Metadata } from "next";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Launcher" };

export default async function LauncherPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Jedna cesta do Nekary</div>
          <h1>Launcher</h1>
          <p>
            Launcher připraví izolovanou instalaci Nekary, ověří klientské
            soubory a spustí Minecraft bez míchání s běžnou herní instalací.
          </p>
          <div className="button-row">
            <a className="button" href={settings.launcherDownloadUrl}>
              Stáhnout launcher
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="content-width">
          <div className="feature-grid">
            <article className="panel panel-pad">
              <h3>Požadavky</h3>
              <p>
                Windows 10 nebo novější, připojení k internetu a účet Minecraft
                Java Edition.
              </p>
            </article>
            <article className="panel panel-pad">
              <h3>Instalace</h3>
              <p>
                Stáhni launcher, spusť instalátor a nech ho připravit klienta.
                Potom stačí stisknout Hrát.
              </p>
            </article>
            <article className="panel panel-pad">
              <h3>Diagnostika</h3>
              <p>
                Launcher uchovává relevantní logy a umí opravit poškozené nebo
                chybějící soubory.
              </p>
            </article>
          </div>
          <div className="panel panel-pad" style={{ marginTop: 18 }}>
            <h2>Časté otázky</h2>
            <div className="faq-list">
              <details>
                <summary>Potřebuji běžný Minecraft Launcher?</summary>
                <p>
                  Nekara používá vlastní desktopový launcher, který připravuje
                  izolovanou instalaci. Minecraft Java Edition ale musí být
                  dostupný na tvém účtu.
                </p>
              </details>
              <details>
                <summary>Kam se instalace uloží?</summary>
                <p>
                  Do odděleného adresáře Nekary, aby se soubory nemíchaly s
                  běžným profilem Minecraftu.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
