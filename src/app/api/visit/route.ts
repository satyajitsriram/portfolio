import { FEATURES } from "@/content/features";
import { formatVisit, isVisitStoreConfigured, swapLastVisit } from "@/lib/visit-store";

const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless/i;

function decode(value: string | null) {
  if (!value) return null;
  try {
    return decodeURIComponent(value).trim() || null;
  } catch {
    return value.trim() || null;
  }
}

export async function POST(request: Request) {
  if (!FEATURES.lastVisit || !isVisitStoreConfigured()) return new Response(null, { status: 204 });

  const city = decode(request.headers.get("x-vercel-ip-city"));
  const country = decode(request.headers.get("x-vercel-ip-country"));
  const agent = request.headers.get("user-agent") ?? "";
  if (!city || BOT.test(agent)) return new Response(null, { status: 204 });

  try {
    const previous = await swapLastVisit({ city, country });
    if (!previous) return new Response(null, { status: 204 });
    return Response.json(
      { city: formatVisit(previous) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return new Response(null, { status: 204 });
  }
}
