import { NextResponse } from "next/server";
import { getSettings } from "@/lib/data";
export async function GET() {
  const settings = await getSettings();
  return NextResponse.json(settings, {
    headers: { "Cache-Control": "public, max-age=60" },
  });
}
