# Nekara Web Roadmap

Datum zalozeni: 2026-07-31
Cil: plnohodnotny web a redakcni system pro Minecraft MMORPG server Nekara a desktopovy launcher.

## Milnik 0: Stabilizace repozitare

Stav: rozpracovano

- [x] Naklonovat aktualni GitHub repozitar na notebook.
- [x] Zalozit `HANDOFF.md`.
- [x] Zalozit `ROADMAP.md`.
- [x] Zalozit `CHANGELOG.md`.
- [x] Opravit zakladni `README.md`.
- [x] Overit zdrojove soubory jako validni UTF-8.
- [x] Overit `pnpm install`.
- [x] Overit `pnpm typecheck`.
- [x] Overit `pnpm build`.
- [x] Projit homepage lokalne v prohlizeci na desktopu i mobilu.

## Milnik 1: Funkcni CMS zaklad

Stav: castecne hotovo

- [x] Databazovy model pro uzivatele, clanky, kategorie, tagy, changelog, nastaveni, support a server status cache.
- [x] Seed admin uctu pres `ADMIN_EMAIL` a `ADMIN_PASSWORD`.
- [x] Admin login.
- [x] Chranene admin routy.
- [x] Dashboard.
- [x] Vytvoreni a editace novinek.
- [x] Mazani novinek.
- [x] Zakladni sprava changelogu.
- [x] Zakladni sprava uzivatelu.
- [x] Zakladni nastaveni webu.
- [x] Zobrazeni support ticketu.
- [x] Plna editace changelog zaznamu.
- [x] Zmena stavu support ticketu.
- [ ] Samostatna sprava kategorii.
- [ ] Samostatna sprava tagu.
- [ ] Lepsi validacni hlasky ve formularich.
- [ ] Potvrzeni pred mazanim obsahu.
- [ ] Nahled clanku pred publikaci.

## Milnik 2: Verejny web

Stav: castecne hotovo

- [x] Homepage.
- [x] Stranka novinek.
- [x] Detail novinky.
- [x] Changelog.
- [x] Server info.
- [x] Launcher info.
- [x] Pravidla.
- [x] Podpora.
- [x] O projektu.
- [x] Sdilene komponenty header, footer, news card, status badge a section heading.
- [x] Opravit zobrazeni textu a overit UTF-8 ulozeni.
- [x] Zapojit logo a ikonu z launcheru.
- [ ] Dodat realne brand texty pro Nekaru.
- [ ] Dodat realne vizualni assety nebo generovane bitmapove hero obrazky.
- [ ] Filtrovani novinek podle kategorii.
- [ ] Strankovani novinek.
- [ ] Lepsi prazdne stavy pro pripad bez databaze.
- [ ] Finalni kontrola responzivity.

## Milnik 3: API pro launcher

Stav: zaklad hotovy

- [x] `GET /api/launcher/news`.
- [x] `GET /api/launcher/status`.
- [x] `GET /api/launcher/settings`.
- [x] `GET /api/launcher/changelog`.
- [x] `POST /api/support/ticket`.
- [x] Zakladni validace support ticketu.
- [x] Honeypot pro support formular.
- [x] Jednoduchy in-memory rate limit.
- [ ] Verze API nebo stabilni kontrakt pro launcher.
- [ ] Dokumentace odpovedi API.
- [ ] Realny server status ping.
- [ ] Volitelne endpointy pro launcher update manifest.
- [ ] Produkcni rate limiting mimo aplikaci.

## Milnik 4: Server status

Stav: mock

- [x] Abstrakce `ServerStatusService`.
- [x] Cache v databazi.
- [x] Fallback data.
- [ ] Vybrat knihovnu nebo API pro Minecraft server ping.
- [ ] Napojit IP a port z `SiteSettings`.
- [ ] Nastavit timeout.
- [ ] Pri chybe vracet offline stav bez padu API.
- [ ] Zobrazovat posledni cas kontroly.

## Milnik 5: Produkce a provoz

Stav: nehotovo

- [ ] Vybrat hosting pro Next.js.
- [ ] Vybrat managed PostgreSQL.
- [ ] Pripravit produkcni environment variables.
- [x] Pridat GitHub Actions pro typecheck, format a build.
- [ ] Pridat deployment workflow.
- [ ] Pridat zalohy databaze.
- [ ] Pridat rollback postup.
- [ ] Pridat monitoring dostupnosti webu.
- [ ] Pridat zakladni logovani chyb.

## Milnik 6: Budouci rozsireni

Stav: backlog

- [ ] Wiki serveru.
- [ ] Databaze mobu.
- [ ] Databaze itemu.
- [ ] Event kalendar.
- [ ] Mapa sveta.
- [ ] Propojeni s Discordem.
- [ ] Propojeni s Minecraft uctem.
- [ ] Hlasovani.
- [ ] Kosmeticke balicky nebo obchod.
- [ ] Hracsky profil.
- [ ] Status page.
- [ ] Plnohodnotny ticket system pro adminy.
- [ ] API pro launcher aktualizace.

## Nejblizsi doporuceny task

Projit hlavni stranky v prohlizeci a pripravit prvni lokalni preview s brandem Nekary.
