# Nekara Web

Webovy projekt pro Minecraft MMORPG server Nekara a jeho desktopovy launcher. Cilem neni jen staticka prezentace, ale plnohodnotny zaklad redakcniho systemu: verejne stranky, administrace, sprava novinek, changelog, uzivatele, support tickety a verejne API pro launcher.

Projekt je samostatny repozitar `nekara-web`. Launcher, modpack/pluginy a resourcepack maji vlastni repozitare.

## Aktualni stav

Implementovany zaklad:

- Next.js App Router, React a TypeScript.
- Prisma schema pro PostgreSQL.
- Verejne stranky: `/`, `/novinky`, `/novinky/[slug]`, `/changelog`, `/server`, `/launcher`, `/pravidla`, `/podpora`, `/o-projektu`.
- Admin rozhrani: `/admin`, `/admin/login`, `/admin/novinky`, `/admin/novinky/new`, `/admin/novinky/[id]/edit`, `/admin/changelog`, `/admin/podpora`, `/admin/nastaveni`, `/admin/uzivatele`.
- Prihlaseni adminu pres session cookie podepsanou HMAC-SHA256.
- Hesla jsou hashovana pres bcrypt.
- Role `ADMIN` a `EDITOR`.
- API pro launcher:
  - `GET /api/launcher/news`
  - `GET /api/launcher/status`
  - `GET /api/launcher/settings`
  - `GET /api/launcher/changelog`
  - `POST /api/support/ticket`
- Mockovana sluzba server statusu s databazovou cache.
- Seed data pro admina, kategorie, novinky, changelog a nastaveni webu.
- Fallback data pro lokalni preview bez databaze.
- Zakladni SEO: metadata, `robots.txt`, `sitemap`.
- Sdilene brand assety z launcheru: hlavni logo a ikona v `public/`.

Aktualni technicky dluh:

- Na Windows ARM64 je pro lokalni Prisma runtime potreba x64 Node.js nebo vzdaleny databazovy/runtime setup.
- Server status je zatim mock; chybi realny Minecraft ping podle finalni IP/portu.
- Changelog v adminu umi pridavat a mazat zaznamy, ale zatim nema plnohodnotnou editaci.
- Support tickety se zobrazuji v adminu, ale zatim nemaji akce pro zmenu stavu.
- Kategorie a tagy jsou v databazovem modelu, ale nemaji samostatnou admin spravu.
- Verejne novinky zatim potrebuji dotahnout filtrovani, strankovani a lepsi UX.
- Produkcni hosting a CI/CD workflow zatim nejsou hotove.
- Zakladni CI workflow je pripravene v `.github/workflows/ci.yml`.

## Architektura

- `src/app` - Next.js App Router, verejne stranky, admin stranky a API route handlery.
- `src/components` - sdilene UI komponenty.
- `src/lib` - databaze, auth, validace, data access, fallback data a server status.
- `prisma/schema.prisma` - databazovy model.
- `prisma/seed.ts` - seed dat pro prvni spusteni.
- `docs/adr` - architektonicka rozhodnuti.
- `docs/DEPLOYMENT.md` - checklist pro prvni produkcni nasazeni.
- `preview` - staticky preview vystup z drivejsi faze.

## Databaze

Projekt pocita s PostgreSQL. Prisma model obsahuje:

- `User`
- `Post`
- `Category`
- `Tag`
- `PostTag`
- `ChangelogEntry`
- `SiteSettings`
- `SupportTicket`
- `ServerStatusCache`

Pouzite enumy:

- `UserRole`
- `PostStatus`
- `ChangelogType`
- `TicketStatus`

## Lokalni spusteni

Pozadavky:

- Node.js 22 nebo novejsi doporucene pro aktualni Next.js stack.
- pnpm.
- PostgreSQL.

Postup:

```powershell
cd D:\Nekara\nekara-web
pnpm install
Copy-Item .env.example .env
```

V `.env` nastav minimalne:

```env
DATABASE_URL="postgresql://nekara:change-me@localhost:5432/nekara"
SESSION_SECRET="replace-with-at-least-32-random-characters"
ADMIN_EMAIL="admin@nekara.example"
ADMIN_PASSWORD="change-this-before-seeding"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
DISCORD_URL="https://discord.gg/nekara"
SERVER_IP="play.nekara.example"
SERVER_PORT="25565"
MOCK_SERVER_STATUS="true"
```

Pak spust:

```powershell
pnpm db:generate
pnpm db:push
pnpm db:seed
pnpm dev
```

Web pobezi na `http://localhost:3000`.
Admin login je na `http://localhost:3000/admin/login`.

## Kontroly

```powershell
pnpm typecheck
pnpm format:check
pnpm build
```

Pred produkcnim nasazenim musi projit minimalne `pnpm typecheck` a `pnpm build`.

## Bezpecnost

- Nedavej `.env` do Gitu.
- `ADMIN_PASSWORD` musi byt unikatni a dlouhe alespon 12 znaku.
- `SESSION_SECRET` musi byt nahodny retezec s delkou alespon 32 znaku.
- Produkcni databazove heslo a pristupy patri do environment variables hostingu.
- Pred produkci je vhodne doplnit rate limiting na urovni reverse proxy/hostingu.
- Pokud bude launcher API volane z weboveho runtime, nastav CORS cilene. Desktopovy launcher CORS typicky nepotrebuje.

## Napojeni launcheru

Launcher by mel cist verejne endpointy pres `NEXT_PUBLIC_SITE_URL`, napriklad:

```text
https://nekara.cz/api/launcher/news
https://nekara.cz/api/launcher/status
https://nekara.cz/api/launcher/settings
https://nekara.cz/api/launcher/changelog
```

Stabilni kontrakty odpovedi jsou popsane v route handlerech pod `src/app/api/launcher`.

## Dalsi dokumenty

- `HANDOFF.md` - aktualni stav a navazani prace.
- `ROADMAP.md` - plan vyvoje webu.
- `CHANGELOG.md` - historie zmen v repozitari.
- `docs/adr/0006-nekara-web-architecture.md` - architektonicke rozhodnuti k prvni verzi webu.
