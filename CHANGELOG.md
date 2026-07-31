# Nekara Web Changelog

Vsechny dulezite zmeny v tomto repozitari budou dokumentovane zde.

Format volne vychazi z Keep a Changelog. Projekt zatim nema verejne verzovane releasy, proto pouzivame sekci `Unreleased`.

## Unreleased

### Added

- Zalozen `HANDOFF.md` pro predavani aktualniho stavu projektu.
- Zalozen `ROADMAP.md` s milniky pro web, CMS, API, server status a produkcni provoz.
- Zalozen `CHANGELOG.md`.
- Pridany brand assety launcheru do verejneho webu.
- Pridana editace changelog zaznamu v administraci.
- Pridana zmena stavu support ticketu v administraci.
- Pridano CI workflow a deployment checklist.

### Changed

- Prepsan `README.md`, aby odpovidal aktualnimu samostatnemu repozitari `nekara-web`.
- Dokumentace jasne oznacuje web jako plnohodnotny redakcni system, ne pouze staticky web.
- Popsan aktualni technicky dluh a nejblizsi doporuceny postup.
- Overen TypeScript, ESLint a produkcni Next.js build.
- Prepracovan verejny vizual homepage do animovaneho portal konceptu se samostatnym wordmarkem Nekary.
- Viditelna ikona byla odstranena z brand komponenty; `nekara-icon.png` zustava pouze jako favicon.
- Lokální fallback dat uz neinicializuje Prisma klienta bez `DATABASE_URL`, aby fungoval ARM64 preview.

### Known Issues

- Windows ARM64 notebook nema kompatibilni nativni Prisma engine pro aktualni Node runtime.
- Server status je zatim mock implementace.
- Produkcni deployment a deploymentova cast CI/CD jeste nejsou pripravene; zakladni kontrolni CI workflow je hotove.

## 0.1.0 - 2026-07-31

### Added

- Pocatecni Next.js web pro projekt Nekara.
- Verejne stranky pro homepage, novinky, changelog, server, launcher, pravidla, podporu a o projektu.
- Admin rozhrani s loginem, dashboardem, spravou novinek, changelogu, nastaveni, podpory a uzivatelu.
- Prisma schema pro PostgreSQL.
- Seed data pro prvni spusteni.
- Zakladni launcher API endpointy.
- Mock server status s cache.
- Zakladni bezpecnostni vrstva pro admin session a hashovani hesel.
