"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    if (response.ok) router.push("/admin");
    else
      setError(
        (await response.json().catch(() => null))?.error ??
          "Přihlášení se nezdařilo.",
      );
    setLoading(false);
  }
  return (
    <form className="form-stack" onSubmit={submit}>
      <div className="form-field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="username"
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="password">Heslo</label>
        <input
          id="password"
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </div>
      {error && <p className="error-text">{error}</p>}
      <button className="button" disabled={loading}>
        {loading ? "Přihlašuji…" : "Vstoupit do administrace"}
      </button>
    </form>
  );
}
