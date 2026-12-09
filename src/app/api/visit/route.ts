import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { recordVisit } from "@/lib/visit-store";

export async function GET() {
  const headerList = await headers();
  const city = headerList.get("x-vercel-ip-city");
  const decoded = city ? decodeURIComponent(city) : null;

  const result = await recordVisit(decoded);
  if (!result.previousCity) {
    return new Response(null, { status: 204 });
  }

  return NextResponse.json({ ok: true, city: result.previousCity });
}