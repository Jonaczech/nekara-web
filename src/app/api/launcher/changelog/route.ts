import { NextResponse } from "next/server";
import { getPublishedChangelog } from "@/lib/data";
export async function GET() {
  return NextResponse.json(
    { data: await getPublishedChangelog(10) },
    { headers: { "Cache-Control": "public, max-age=60" } },
  );
}
