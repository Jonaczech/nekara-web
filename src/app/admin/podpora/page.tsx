import { db, isDatabaseConfigured } from "@/lib/db";
import { updateSupportTicketStatus } from "@/app/admin/actions";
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
                <td>
                  <form action={updateSupportTicketStatus}>
                    <input type="hidden" name="id" value={ticket.id} />
                    <select name="status" defaultValue={ticket.status}>
                      <option value="OPEN">Otevřený</option>
                      <option value="IN_PROGRESS">Řeší se</option>
                      <option value="CLOSED">Uzavřený</option>
                    </select>
                    <button className="button ghost" type="submit">
                      Uložit
                    </button>
                  </form>
                </td>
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
