import { NextResponse } from "next/server";
import { fetchNextTrainsFromJournalSquare } from "@/lib/path";

export async function GET() {
  try {
    const trains = await fetchNextTrainsFromJournalSquare();
    if (!trains) {
      return NextResponse.json({ ok: false });
    }
    return NextResponse.json({ ok: true, ...trains });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
