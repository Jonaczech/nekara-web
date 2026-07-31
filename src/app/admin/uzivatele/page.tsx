import { createAdminUser, updateAdminUserRole } from "@/app/admin/actions";
import { db, isDatabaseConfigured } from "@/lib/db";

export default async function AdminUsersPage() {
  const users = isDatabaseConfigured
    ? await db.user
        .findMany({
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
          },
          orderBy: { createdAt: "asc" },
        })
        .catch(() => [])
    : [];

  return (
    <>
      <div className="admin-topbar">
        <div>
          <div className="eyebrow">Přístupy</div>
          <h1>Uživatelé</h1>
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
                <th>Jméno</th>
                <th>E-mail</th>
                <th>Role</th>
                <th>Vytvořen</th>
                <th>Upravit roli</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.createdAt.toLocaleDateString("cs-CZ")}</td>
                  <td>
                    <form action={updateAdminUserRole}>
                      <input type="hidden" name="id" value={user.id} />
                      <select
                        name="role"
                        defaultValue={user.role}
                        aria-label={`Role uživatele ${user.email}`}
                      >
                        <option value="ADMIN">Admin</option>
                        <option value="EDITOR">Editor</option>
                      </select>
                      <button className="button ghost" type="submit">
                        Uložit
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel panel-pad">
          <h2>Nový účet</h2>
          <form className="form-stack" action={createAdminUser}>
            <div className="form-field">
              <label htmlFor="name">Jméno</label>
              <input id="name" name="name" required minLength={2} />
            </div>
            <div className="form-field">
              <label htmlFor="email">E-mail</label>
              <input id="email" name="email" type="email" required />
            </div>
            <div className="form-field">
              <label htmlFor="password">Dočasné heslo</label>
              <input
                id="password"
                name="password"
                type="password"
                minLength={12}
                required
              />
              <small className="muted">Alespoň 12 znaků.</small>
            </div>
            <div className="form-field">
              <label htmlFor="role">Role</label>
              <select id="role" name="role" defaultValue="EDITOR">
                <option value="EDITOR">Editor</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <button className="button" type="submit">
              Vytvořit účet
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
