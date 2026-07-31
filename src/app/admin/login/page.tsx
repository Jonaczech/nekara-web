import { AdminLoginForm } from "@/components/admin-login-form";
import { BrandMark } from "@/components/brand-mark";
export default function AdminLoginPage() {
  return (
    <main className="admin-login">
      <section className="panel admin-login-card">
        <BrandMark href="" />
        <div className="eyebrow" style={{ marginTop: 35 }}>
          Redakční systém
        </div>
        <h1 style={{ fontSize: "2.5rem" }}>Přihlášení</h1>
        <p className="muted">
          Správa kroniky, changelogu a veřejných nastavení.
        </p>
        <AdminLoginForm />
      </section>
    </main>
  );
}
