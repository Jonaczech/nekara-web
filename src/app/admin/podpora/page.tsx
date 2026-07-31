import { db, isDatabaseConfigured } from "@/lib/db";
export default async function AdminSupportPage() {
  const tickets = isDatabaseConfigured
    ? await db.supportTicket
        .findMany({ orderBy: { createdAt: "desc" } })
        .catch(() => [])
    : [];
  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Komunita</div>
          <h1>Support</h1>
        </div>
      </div>
      <div className="panel admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Předmět</th>
              <th>Kontakt</th>
              <th>Stav</th>
              <th>Datum</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <strong>{ticket.subject}</strong>
                  <br />
                  <small>{ticket.message}</small>
                </td>
                <td>
                  {ticket.name}
                  <br />
                  {ticket.email}
                </td>
                <td>{ticket.status}</td>
                <td>{ticket.createdAt.toLocaleDateString("cs-CZ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {tickets.length === 0 && (
          <div className="panel-pad">
            <p className="muted">Zatím tu nejsou žádné žádosti.</p>
          </div>
        )}
      </div>
    </>
  );
}
