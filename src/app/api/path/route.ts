import { NextResponse } from "next/server";
import { fetchNextFromJournalSquare } from "@/lib/path";

export async function GET() {
  try {
    const arrival = await fetchNextFromJournalSquare();
    if (!arrival) {
      return NextResponse.json({ ok: false }, { status: 404 });
    }
    return NextResponse.json({ ok: true, arrival });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}