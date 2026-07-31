import { db, isDatabaseConfigured } from "@/lib/db";
import { deleteChangelog, saveChangelog } from "@/app/admin/actions";

export default async function AdminChangelogPage() {
  const entries = isDatabaseConfigured
    ? await db.changelogEntry
        .findMany({ orderBy: { releasedAt: "desc" } })
        .catch(() => [])
    : [];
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
                    <form action={deleteChangelog}>
                      <input type="hidden" name="id" value={entry.id} />
                      <button className="button danger" type="submit">
                        Smazat
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel panel-pad">
          <h2>Nový záznam</h2>
          <form className="form-stack" action={saveChangelog}>
            <div className="form-field">
              <label htmlFor="version">Verze</label>
              <input
                id="version"
                name="version"
                required
                placeholder="0.1.34"
              />
            </div>
            <div className="form-field">
              <label htmlFor="title">Titulek</label>
              <input id="title" name="title" required />
            </div>
            <div className="form-field">
              <label htmlFor="content">Popis</label>
              <textarea
                id="content"
                name="content"
                required
                style={{ minHeight: 110 }}
              />
            </div>
            <div className="form-field">
              <label htmlFor="type">Typ</label>
              <select id="type" name="type" defaultValue="FEATURE">
                <option value="FEATURE">Novinka</option>
                <option value="FIX">Oprava</option>
                <option value="IMPROVEMENT">Úprava</option>
                <option value="TECHNICAL">Technická změna</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="releasedAt">Datum vydání</label>
              <input id="releasedAt" name="releasedAt" type="date" />
            </div>
            <button className="button" type="submit">
              Přidat záznam
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
