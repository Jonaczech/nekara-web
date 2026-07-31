import type { Metadata } from "next";
import { SupportForm } from "@/components/support-form";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Podpora" };
export default async function SupportPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Když se cesta zadrhne</div>
          <h1>Podpora</h1>
          <p>
            Najdi odpověď v častých dotazech, nebo napiš Radě Nekary. Do zprávy
            přidej co nejvíc konkrétních detailů.
          </p>
        </div>
      </section>
      <section className="section">
        <div
          className="content-width split-grid"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          <div className="panel panel-pad">
            <h2>Napiš nám</h2>
            <p>
              Formulář ukládá žádost do redakčního systému. Tým ji může následně
              zpracovat v administraci.
            </p>
            <SupportForm />
          </div>
          <div className="panel panel-pad">
            <h2>Rychlá pomoc</h2>
            <div className="faq-list">
              <details open>
                <summary>Kam se obrátit nejrychleji?</summary>
                <p>
                  Pro živou komunitní pomoc použij{" "}
                  <a
                    href={settings.discordUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "var(--arcane)" }}
                  >
                    Discord Nekary
                  </a>
                  .
                </p>
              </details>
              <details>
                <summary>Co přiložit k chybě launcheru?</summary>
                <p>
                  Verzi launcheru, popis posledního kroku a případný error
                  report z diagnostiky.
                </p>
              </details>
              <details>
                <summary>Jak nahlásit nevhodné chování?</summary>
                <p>
                  Použij formulář a uveď čas, jména hráčů a stručný popis
                  situace. Nezveřejňuj citlivé údaje.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
