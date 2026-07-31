import { NextRequest, NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";
import { ticketSchema } from "@/lib/validation";

const attempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.resetAt > now && current.count >= 5)
    return NextResponse.json(
      { error: "Příliš mnoho žádostí. Zkus to později." },
      { status: 429 },
    );
  if (!current || current.resetAt <= now)
    attempts.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
  else current.count += 1;
  const parsed = ticketSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return NextResponse.json(
      { error: "Zkontroluj formulář a délku zprávy." },
      { status: 400 },
    );
  if (parsed.data.website) return NextResponse.json({ ok: true });
  if (!isDatabaseConfigured)
    return NextResponse.json(
      { error: "Databáze podpory není momentálně dostupná." },
      { status: 503 },
    );
  try {
    await db.supportTicket.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Databáze podpory není momentálně dostupná." },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
