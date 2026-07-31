import Link from "next/link";
import { db, isDatabaseConfigured } from "@/lib/db";
import { getServerStatus } from "@/lib/server-status";
import { StatusBadge } from "@/components/status-badge";

export default async function AdminDashboard() {
  const status = await getServerStatus();
  let counts = { posts: 0, drafts: 0, changes: 0, tickets: 0 };
  if (isDatabaseConfigured) {
    try {
      const [posts, drafts, changes, tickets] = await Promise.all([
        db.post.count(),
        db.post.count({ where: { status: "DRAFT" } }),
        db.changelogEntry.count(),
        db.supportTicket.count({ where: { status: "OPEN" } }),
      ]);
      counts = { posts, drafts, changes, tickets };
    } catch {}
  }
  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Rada Nekary</div>
          <h1>Dashboard</h1>
        </div>
        <StatusBadge status={status} />
      </div>
      <div className="admin-card-grid">
        <div className="panel admin-stat">
          <span className="muted">Články</span>
          <strong>{counts.posts}</strong>
        </div>
        <div className="panel admin-stat">
          <span className="muted">Koncepty</span>
          <strong>{counts.drafts}</strong>
        </div>
        <div className="panel admin-stat">
          <span className="muted">Changelog</span>
          <strong>{counts.changes}</strong>
        </div>
        <div className="panel admin-stat">
          <span className="muted">Otevřené tickety</span>
          <strong>{counts.tickets}</strong>
        </div>
      </div>
      <div className="panel panel-pad">
        <h2>Rychlé akce</h2>
        <div className="button-row">
          <Link className="button" href="/admin/novinky/new">
            Nový článek
          </Link>
          <Link className="button secondary" href="/admin/changelog">
            Spravovat changelog
          </Link>
          <Link className="button ghost" href="/admin/nastaveni">
            Nastavení webu
          </Link>
        </div>
      </div>
    </>
  );
}
