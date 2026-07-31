# Nekara Web Handoff

Datum: 2026-07-31
Repozitar: `Jonaczech/nekara-web`
Lokalni cesta: `D:\Nekara\nekara-web`
Branch: `agent/web-stabilization-brand-cms`
Posledni overeny commit: `9df5af7 Redesign Nekara landing experience`

## Kontext

Tento repozitar je samostatny web pro projekt Nekara. Ma slouzit jako verejna brana k Minecraft MMORPG serveru a zaroven jako redakcni system pro obsah, ktery bude cist i desktopovy launcher.

Puvodni zadani pozadovalo:

- moderni dark-fantasy web ve stylu Nekara Arcane Gothic Web UI,
- verejne stranky pro server, launcher, pravidla, podporu, novinky, changelog a lore projektu,
- administraci pod `/admin`,
- spravu novinek, changelogu, nastaveni, uzivatelu a support ticketu,
- PostgreSQL databazi pres Prisma,
- session-based admin prihlaseni,
- API endpointy pro launcher,
- bezpecny seed admin uctu pres environment variables,
- pripravu na budouci rozsireni jako wiki, eventy, mapu sveta, profily a launcher update API.

## Co je hotove

- Next.js aplikace je v rootu repozitare.
- Verejne routy existuji pro zakladni obsah webu.
- Admin routy existuji pro dashboard, login, novinky, changelog, podporu, nastaveni a uzivatele.
- Prisma schema obsahuje hlavni modely CMS.
- Auth pouziva HMAC podepsanou session cookie a bcrypt hash hesla.
- Middleware chrani admin cast.
- Seed vytvari admina, nastaveni, kategorie, novinky a changelog zaznamy.
- Verejne API pro launcher existuje.
- Support formular uklada ticket pres API route.
- Markdown rendering pouziva `react-markdown` a `rehype-sanitize`.
- Server status ma abstrakci `ServerStatusService`, DB cache a mock implementaci.
- Logo a ikona webu jsou prevzate z launcheru a ulozene v `public/nekara-logo.png` a `public/nekara-icon.png`.
- Verejna homepage ma animovany portal koncept, logo Nekary jako hlavni hero prvek a ikonu pouziva jen jako favicon.

## Zname problemy

1. Ceske texty jsou v souborech ulozene jako validni UTF-8. PowerShell je na tomto stroji pouze zobrazoval chybne kvuli kodovani konzole.

2. README pred touto upravou popisovalo projekt jako slozku `web/`, coz uz neodpovida aktualnimu repozitari.

3. Server status je pouze mock.
   - Realny ping Minecraft serveru zatim chybi.
   - Pred implementaci je potreba znat finalni IP, port, verzi Minecraftu a pozadovanou knihovnu/sluzbu.

4. Admin changelog umi vytvaret, editovat a mazat zaznamy.

5. Support tickety v adminu umi menit stav na `IN_PROGRESS` nebo `CLOSED`.

6. Samostatna sprava kategorii a tagu zatim chybi.

7. Verejne novinky potrebuji dotahnout filtrovani podle kategorii a strankovani.

8. Produkcni deployment a zalohovani zatim nejsou pripravene. Zakladni CI workflow uz je v `.github/workflows/ci.yml`.

## Doporuceny dalsi krok

Po dokonceni stabilizacni vetve:

1. Zkontrolovat web lokalne v prohlizeci.
2. Pro databazovy vyvoj pouzit x64 Node.js nebo vzdaleny PostgreSQL.
3. Po vizualni kontrole dokoncit PR a pripravit testovaci deployment.

Az potom ma smysl rozsirovat CMS funkce.

## Doporuceny technicky smer

- Zustat u Next.js + TypeScript + Prisma + PostgreSQL.
- Nepridavat velky CMS framework, dokud staci vlastni jednoducha administrace.
- Realny server status doplnit za existujici `ServerStatusService`, aby se nemenily API odpovedi.
- Pro produkci preferovat hosting s managed PostgreSQL a environment variables.
- Pro citlive akce v adminu doplnit jasne validace a potvrzovaci dialogy.

## Kontrolni prikazy

```powershell
cd D:\Nekara\nekara-web
corepack pnpm install
corepack pnpm typecheck
corepack pnpm format:check
corepack pnpm build
```

Pokud neni nastavena databaze, verejne stranky maji pouzit fallback data. Admin plne funguje az s databazi a seedem.

## Poznamky pro dalsiho vyvojare

- Nesahej na `.env` a nikdy ho necommituj.
- Pred upravami si vzdy precti `README.md`, `ROADMAP.md`, `CHANGELOG.md` a tento `HANDOFF.md`.
- Pri uprave textu kontroluj kodovani UTF-8 a nepouzivej pouze vystup z PowerShell konzole jako dukaz poskozeneho souboru.
- Pri zmene Prisma schema pridej migraci nebo aspon jasne popis, pokud se pouzije `prisma db push`.
- Pri zmenach API pro launcher zachovej zpetnou kompatibilitu, pokud se soucasne neupravuje launcher.
