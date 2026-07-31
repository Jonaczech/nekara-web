import { db, isDatabaseConfigured } from "@/lib/db";
import { deleteChangelog, saveChangelog } from "@/app/admin/actions";

export default async function AdminChangelogPage({
  searchParams,
}: {
  searchParams?: Promise<{ edit?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const entries = isDatabaseConfigured
    ? await db.changelogEntry
        .findMany({ orderBy: { releasedAt: "desc" } })
        .catch(() => [])
    : [];
  const editingEntry = params.edit
    ? entries.find((entry) => entry.id === params.edit)
    : undefined;

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Verze</div>
          <h1>Changelog</h1>
        </div>
      </div>
      <div
        className="split-grid"
        style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(280px, .7fr)" }}
      >
        <div className="panel admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Verze</th>
                <th>Titulek</th>
                <th>Typ</th>
                <th>Akce</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.version}</td>
                  <td>{entry.title}</td>
                  <td>{entry.type}</td>
                  <td>
                    <div className="button-row compact-actions">
                      <a
                        className="button ghost"
                        href={`/admin/changelog?edit=${entry.id}`}
                      >
                        Upravit
                      </a>
                      <form action={deleteChangelog}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button className="button danger" type="submit">
                          Smazat
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel panel-pad">
          <h2>{editingEntry ? "Upravit záznam" : "Nový záznam"}</h2>
          <form className="form-stack" action={saveChangelog}>
            <input type="hidden" name="id" value={editingEntry?.id ?? ""} />
            <div className="form-field">
              <label htmlFor="version">Verze</label>
              <input
                id="version"
                name="version"
                required
                placeholder="0.1.34"
                defaultValue={editingEntry?.version}
              />
            </div>
            <div className="form-field">
              <label htmlFor="title">Titulek</label>
              <input
                id="title"
                name="title"
                required
                defaultValue={editingEntry?.title}
              />
            </div>
            <div className="form-field">
              <label htmlFor="content">Popis</label>
              <textarea
                id="content"
                name="content"
                required
                defaultValue={editingEntry?.content}
                style={{ minHeight: 110 }}
              />
            </div>
            <div className="form-field">
              <label htmlFor="type">Typ</label>
              <select
                id="type"
                name="type"
                defaultValue={editingEntry?.type ?? "FEATURE"}
              >
                <option value="FEATURE">Novinka</option>
                <option value="FIX">Oprava</option>
                <option value="IMPROVEMENT">Úprava</option>
                <option value="TECHNICAL">Technická změna</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="releasedAt">Datum vydání</label>
              <input
                id="releasedAt"
                name="releasedAt"
                type="date"
                defaultValue={editingEntry?.releasedAt
                  .toISOString()
                  .slice(0, 10)}
              />
            </div>
            <button className="button" type="submit">
              {editingEntry ? "Uložit změny" : "Přidat záznam"}
            </button>
            {editingEntry && (
              <a className="button ghost" href="/admin/changelog">
                Zrušit úpravy
              </a>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
