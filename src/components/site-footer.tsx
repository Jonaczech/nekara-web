import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-grid">
        <div>
          <Link href="/" className="brand-mark">
            <span className="brand-gem" aria-hidden="true" />
            Nekara
          </Link>
          <p>Vlastní dark-fantasy MMORPG svět a launcher.</p>
        </div>
        <div className="footer-links">
          <Link href="/o-projektu">O projektu</Link>
          <Link href="/changelog">Changelog</Link>
          <Link href="/podpora">Podpora</Link>
          <a href="https://discord.gg/nekara" target="_blank" rel="noreferrer">
            Discord
          </a>
        </div>
        <small>
          © 2026 Nekara. Není spojeno s Mojang Studios ani Microsoft.
        </small>
      </div>
    </footer>
  );
}
