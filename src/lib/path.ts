const PATH_URL = "https://www.panynj.gov/bin/portauthority/ridepath.json";
const JSQ = "JSQ";

type PathMessage = {
  secondsToArrival?: string;
  arrivalTimeMessage?: string;
};

type PathStation = {
  consideredStation: string;
  destinations?: Array<{
    messages?: PathMessage[];
  }>;
};

export type PathArrival = {
  stationLabel: string;
  minutesLabel: string;
  seconds: number;
};

export async function fetchNextFromJournalSquare(): Promise<PathArrival | null> {
  const res = await fetch(PATH_URL, {
    next: { revalidate: 45 },
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return null;

  const data = (await res.json()) as { results?: PathStation[] };
  const jsq = data.results?.find((row) => row.consideredStation === JSQ);
  if (!jsq?.destinations) return null;

  let bestSeconds: number | null = null;
  let bestLabel: string | null = null;

  for (const dest of jsq.destinations) {
    for (const msg of dest.messages ?? []) {
      const seconds = Number(msg.secondsToArrival);
      if (Number.isNaN(seconds)) continue;
      if (bestSeconds === null || seconds < bestSeconds) {
        bestSeconds = seconds;
        bestLabel = msg.arrivalTimeMessage ?? `${Math.max(0, Math.round(seconds / 60))} min`;
      }
    }
  }

  if (bestSeconds === null || !bestLabel) return null;

  return {
    stationLabel: "Journal Square",
    minutesLabel: bestSeconds < 60 ? "arriving now" : bestLabel,
    seconds: bestSeconds,
  };
}