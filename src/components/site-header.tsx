"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Domů", "/"],
  ["Novinky", "/novinky"],
  ["Server", "/server"],
  ["Launcher", "/launcher"],
  ["Pravidla", "/pravidla"],
  ["Podpora", "/podpora"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-mark" onClick={() => setOpen(false)}>
          <span className="brand-gem" aria-hidden="true" />
          Nekara
        </Link>
        <nav
          className={`nav-links ${open ? "open" : ""}`}
          aria-label="Hlavní navigace"
        >
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="button secondary"
            href={
              process.env.NEXT_PUBLIC_DISCORD_URL ?? "https://discord.gg/nekara"
            }
            target="_blank"
            rel="noreferrer"
          >
            Discord
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Otevřít menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
