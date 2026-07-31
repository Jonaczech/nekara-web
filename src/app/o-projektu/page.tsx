import type { Metadata } from "next";
export const metadata: Metadata = { title: "O projektu" };
export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Za branou</div>
          <h1>O projektu</h1>
          <p>
            Nekara vzniká jako vlastní fantasy MMORPG svět s důrazem na
            atmosféru, smysluplný postup a dobrodružství, které se dobře
            pamatuje.
          </p>
        </div>
      </section>
      <section className="section">
        <div
          className="content-width split-grid"
          style={{ gridTemplateColumns: "1.2fr .8fr" }}
        >
          <article className="panel panel-pad">
            <h2>Svět, který roste pomalu</h2>
            <p className="muted">
              Nechceme vytvořit generický katalog funkcí. Nekara staví na jedné
              silné identitě, čitelném světě a komunitě, která má důvod se
              vracet.
            </p>
            <p className="muted">
              Každá oblast, mechanika i změna launcheru má zapadat do stejné
              otázky: co hráči pomůže cítit, že jeho cesta má význam?
            </p>
          </article>
          <aside className="panel panel-pad">
            <div className="eyebrow">Vize</div>
            <h3>Vlastní identita</h3>
            <p className="muted">
              Nekara používá vlastní názvy, lore, grafiku a značku. Inspirace
              dark fantasy není kopírováním cizího světa.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
