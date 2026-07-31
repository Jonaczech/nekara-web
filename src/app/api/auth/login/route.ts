import { NextRequest, NextResponse } from "next/server";
import { authenticate, createAdminSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
  } | null;
  if (!body?.email || !body.password)
    return NextResponse.json(
      { error: "Vyplň e-mail a heslo." },
      { status: 400 },
    );
  const user = await authenticate(body.email, body.password);
  if (!user)
    return NextResponse.json(
      { error: "Neplatné přihlašovací údaje." },
      { status: 401 },
    );
  await createAdminSession({ id: user.id, email: user.email, role: user.role });
  return NextResponse.json({ ok: true });
}
