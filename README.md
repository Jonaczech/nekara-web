# Nekara Web

Samostatný Next.js web a malý redakční systém pro Minecraft MMORPG projekt Nekara. Projekt je umístěný v `web/`, aby zůstal oddělený od desktopového Tauri launcheru v kořeni repozitáře.

## Architektura

- Next.js App Router + React + TypeScript pro veřejné stránky i serverové route handlers.
- Prisma + PostgreSQL pro obsah, administrátory, nastavení, tickety a cache stavu serveru.
- Vlastní session cookie podepsaná HMAC-SHA256; hesla se ukládají pouze jako bcrypt hash.
- Server status používá `ServerStatusService` a 45sekundovou DB cache. Aktuálně je zapojená bezpečná mock implementace, dokud nebude známý skutečný endpoint Minecraft serveru.
- Veřejná část používá CSS tokeny Nekara Arcane Gothic Web UI a je responzivní bez závislosti na externích obrázcích nebo font CDN. Tailwind je v této první vrstvě záměrně nahrazený přímým tokenovým CSS: ornamentální panely a přesná paleta jsou tak čitelné na jednom místě a nevzniká další produkční závislost bez přínosu.

## Spuštění

```powershell
cd web
pnpm install
Copy-Item .env.example .env
# uprav DATABASE_URL, SESSION_SECRET, ADMIN_PASSWORD a veřejné odkazy
pnpm db:generate
pnpm db:push
pnpm db:seed
pnpm dev
```

Admin je na `/admin/login`. Seed vyžaduje `ADMIN_PASSWORD` dlouhé alespoň 12 znaků; heslo se nikdy nevkládá do repozitáře.

## Kontroly

```powershell
pnpm typecheck
pnpm format:check
pnpm build
```

## API pro launcher

- `GET /api/launcher/news` — posledních 10 publikovaných novinek včetně `url`.
- `GET /api/launcher/status` — cached stav serveru.
- `GET /api/launcher/settings` — veřejná nastavení bez tajných údajů.
- `GET /api/launcher/changelog` — poslední publikované verze.
- `POST /api/support/ticket` — validovaný support ticket s honeypotem a jednoduchým rate limitem.

Launcher může endpointy číst přes `NEXT_PUBLIC_SITE_URL`, například `${NEXT_PUBLIC_SITE_URL}/api/launcher/news`. Pro produkci doporučujeme přidat reverzní proxy/rate limiting na úrovni hostingu a nastavit CORS pouze tehdy, pokud launcher API bude volané z webového runtime; desktopový launcher CORS nepotřebuje.

## Databáze a budoucí rozšíření

Model je rozdělený na obsah (`Post`, `Category`, `Tag`, `ChangelogEntry`), správu (`User`, `SiteSettings`), podporu (`SupportTicket`) a integrační cache (`ServerStatusCache`). To umožňuje později přidat wiki, eventy, itemy nebo autentizaci hráčů bez přesouvání veřejných API endpointů.

Před nasazením nastav `MOCK_SERVER_STATUS=false` a nahraď mock implementaci v `src/lib/server-status.ts` skutečnou Minecraft status službou, která bude znát bezpečný host/port a timeout.
