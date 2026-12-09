import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { recordVisit } from "@/lib/visit-store";

export async function GET() {
  const headerList = await headers();
  const city =
    headerList.get("x-vercel-ip-city") ??
    headerList.get("X-Vercel-IP-City") ??
    headerList.get("x-nf-geo-city");

  const result = await recordVisit(city);
  if (!result.previousCity) {
    return NextResponse.json({ ok: false }, { status: 204 });
  }

  return NextResponse.json({ ok: true, city: result.previousCity });
}