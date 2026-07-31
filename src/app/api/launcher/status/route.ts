import { NextResponse } from "next/server";
import { getServerStatus } from "@/lib/server-status";
export async function GET() {
  return NextResponse.json(await getServerStatus(), {
    headers: {
      "Cache-Control": "public, max-age=30, stale-while-revalidate=60",
    },
  });
}
