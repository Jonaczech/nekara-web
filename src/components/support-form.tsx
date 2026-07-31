"use client";

import { FormEvent, useState } from "react";

export function SupportForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/support/ticket", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    if (response.ok) {
      event.currentTarget.reset();
      setState("success");
      setMessage("Zpráva byla přijata. Rada Nekary se ozve, jakmile to půjde.");
    } else {
      setState("error");
      setMessage(
        (await response.json().catch(() => null))?.error ??
          "Zprávu se nepodařilo odeslat.",
      );
    }
  }
  return (
    <form className="form-stack" onSubmit={submit}>
      <div className="form-field">
        <label htmlFor="support-name">Jméno</label>
        <input
          id="support-name"
          name="name"
          required
          minLength={2}
          maxLength={80}
        />
      </div>
      <div className="form-field">
        <label htmlFor="support-email">E-mail</label>
        <input
          id="support-email"
          type="email"
          name="email"
          required
          maxLength={160}
        />
      </div>
      <div className="form-field">
        <label htmlFor="support-subject">Předmět</label>
        <input
          id="support-subject"
          name="subject"
          required
          minLength={3}
          maxLength={120}
        />
      </div>
      <div className="form-field">
        <label htmlFor="support-message">Zpráva</label>
        <textarea
          id="support-message"
          name="message"
          required
          minLength={20}
          maxLength={5000}
        />
      </div>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />
      <button className="button" disabled={state === "sending"}>
        {state === "sending" ? "Odesílám…" : "Odeslat žádost"}
      </button>
      {message && (
        <p className={state === "success" ? "success-text" : "error-text"}>
          {message}
        </p>
      )}
    </form>
  );
}
