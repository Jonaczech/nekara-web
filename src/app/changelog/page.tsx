import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedChangelog } from "@/lib/data";

export const metadata: Metadata = { title: "Changelog" };
const labels = {
  FEATURE: "Novinka",
  FIX: "Oprava",
  IMPROVEMENT: "Úprava",
  TECHNICAL: "Technická změna",
};

export default async function ChangelogPage() {
  const changes = await getPublishedChangelog();
  return (
    <>
      <section className="page-hero">
        <div className="content-width">
          <div className="eyebrow">Záznamy vývoje</div>
          <h1>Changelog</h1>
          <p>
            Každý krok launcheru a serveru má svůj zápis. Tady najdeš změny,
            opravy i technické posuny.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="content-width">
          <SectionHeading title="Historie verzí" />
          <div className="changelog-list">
            {changes.map((change) => (
              <article className="panel changelog-item" key={change.id}>
                <div className="changelog-version">{change.version}</div>
                <div>
                  <h3>{change.title}</h3>
                  <p className="muted">{change.content}</p>
                </div>
                <div>
                  <div className="changelog-type">{labels[change.type]}</div>
                  <small className="muted">
                    {change.releasedAt.toLocaleDateString("cs-CZ")}
                  </small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
