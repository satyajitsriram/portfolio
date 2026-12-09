import { getLastPlayed } from "@/lib/spotify";

export async function GET() {
  const track = await getLastPlayed();
  return Response.json(
    { configured: track !== null, track },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
