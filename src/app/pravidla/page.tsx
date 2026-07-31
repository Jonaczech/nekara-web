import type { Metadata } from "next";
export const metadata: Metadata = { title: "Pravidla" };
const rules = [
  [
    "Chování",
    "Mluv s ostatními jako s lidmi. Obtěžování, podvody a úmyslné ničení zážitku ostatních do Nekary nepatří.",
  ],
  [
    "PvP",
    "Souboj má mít důvod. Respektuj označené zóny, domluvy skupin a pravidla konkrétní oblasti.",
  ],
  [
    "Ekonomika",
    "Využívej systém férově. Zneužití chyb, duplikace a manipulace s obchodem se řeší bez výjimky.",
  ],
  [
    "Griefing",
    "Svět je společný. Nenič stavby, neblokuj cesty a neber věci, které ti nepatří.",
  ],
  [
    "Tresty",
    "Porušení pravidel může vést k napomenutí, odebrání výhody nebo dočasnému či trvalému zákazu.",
  ],
];
export default function RulesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Kodex poutníka</div>
          <h1>Pravidla</h1>
          <p>
            Pravidla chrání svět, neomezují jeho příběhy. Pokud si nejsi jistý,
            zeptej se týmu podpory.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="content-width feature-grid">
          {rules.map(([title, text], index) => (
            <article className="panel panel-pad" key={title}>
              <div className="eyebrow">0{index + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
