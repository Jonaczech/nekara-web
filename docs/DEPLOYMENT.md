# Nekara Web Deployment

Tento dokument popisuje prvni produkcni nasazeni webu. Tajne udaje patri pouze do environment variables hostingu nebo do bezpecneho deployment nastroje.

## Co je potreba znat

- zda hosting spousti Node.js aplikace, nebo podporuje pouze staticke FTP soubory,
- podporovanou verzi Node.js, idealne 22 LTS,
- prikaz pro start Next.js serveru nebo podporu managed Next.js hostingu,
- PostgreSQL connection string,
- verejnou domenu a HTTPS,
- Minecraft server IP, port a verzi.

## Produkcni promenne

```env
DATABASE_URL="postgresql://..."
SESSION_SECRET="nahodny-retezec-alespon-32-znaku"
ADMIN_EMAIL="admin@nekara.cz"
ADMIN_PASSWORD="silne-produkcni-heslo"
NEXT_PUBLIC_SITE_URL="https://nekara.cz"
NEXT_PUBLIC_DISCORD_URL="https://discord.gg/..."
MOCK_SERVER_STATUS="false"
```

## Databaze

1. Vytvor prazdnou PostgreSQL databazi.
2. Nastav `DATABASE_URL` v testovacim prostredi.
3. Spust `pnpm db:generate`.
4. Pro prvni instalaci pouzij `pnpm db:push`.
5. Spust `pnpm db:seed` s produkcnim admin heslem.
6. Po overeni zmen admin heslo a zkontroluj, ze `.env` neni ve verejnem adresari.

Pro dlouhodobe produkcni migrace se ma pouzit `prisma migrate deploy` a verzovane Prisma migrace.

## Prvni deployment

Nejprve nasad testovaci kopii na subdomenu nebo docasnou URL. Over:

- homepage, novinky, launcher a podporu,
- `/admin/login`, vytvoreni clanku a zmenu ticketu,
- launcher API endpointy,
- HTTPS, cookies a logy serveru,
- ze `MOCK_SERVER_STATUS=false` nevraci falesna data.

FTP je vhodne pouze tehdy, pokud hosting umi spustit Node.js proces a poskytuje bezpecne env variables. Pokud podporuje pouze PHP/static hosting, tento Next.js build tam nelze provozovat bez zmeny architektury.
