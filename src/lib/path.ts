const PATH_URL = "https://www.panynj.gov/bin/portauthority/ridepath.json";
const JSQ = "JSQ";

type PathMessage = {
  target?: string;
  secondsToArrival?: string;
  arrivalTimeMessage?: string;
};

type PathStation = {
  consideredStation: string;
  destinations?: Array<{
    messages?: PathMessage[];
  }>;
};

export type PathDestination = "33rd Street" | "World Trade Center" | "Newark";

export type PathDeparture = {
  destination: PathDestination;
  departureTime: string;
  minutes: number;
  minutesLabel: string;
  seconds: number;
};

export type PathDestinationGroup = {
  destination: PathDestination;
  departures: PathDeparture[];
};

export type PathNextTrains = {
  stationLabel: string;
  groups: PathDestinationGroup[];
};

export type PathArrival = {
  stationLabel: string;
  minutesLabel: string;
  seconds: number;
};

const DESTINATION_TARGETS: Record<string, PathDestination> = {
  "33S": "33rd Street",
  WTC: "World Trade Center",
  NWK: "Newark",
};

const DESTINATION_ORDER: PathDestination[] = [
  "33rd Street",
  "World Trade Center",
  "Newark",
];

export async function fetchNextTrainsFromJournalSquare(): Promise<PathNextTrains | null> {
  const res = await fetch(PATH_URL, {
    next: { revalidate: 45 },
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return null;

  const data = (await res.json()) as { results?: PathStation[] };
  const jsq = data.results?.find((row) => row.consideredStation === JSQ);
  if (!jsq?.destinations) return null;

  const timeFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
  });
  const now = Date.now();
  const byDestination = new Map<PathDestination, PathDeparture[]>();

  for (const dest of jsq.destinations) {
    for (const message of dest.messages ?? []) {
      const destination = DESTINATION_TARGETS[message.target ?? ""];
      if (!destination) continue;
      const seconds = Number(message.secondsToArrival);
      if (!Number.isFinite(seconds) || seconds < 0) continue;
      const minutes = Math.max(0, Math.floor(seconds / 60));
      const departures = byDestination.get(destination) ?? [];
      departures.push({
        destination,
        departureTime: timeFormatter.format(new Date(now + seconds * 1000)),
        minutes,
        minutesLabel: minutesLabelFor(seconds),
        seconds,
      });
      byDestination.set(destination, departures);
    }
  }

  const groups = DESTINATION_ORDER.map((destination) => ({
    destination,
    departures: (byDestination.get(destination) ?? [])
      .sort((a, b) => a.seconds - b.seconds)
      .slice(0, 3),
  }));

  return { stationLabel: "Journal Square", groups };
}

export async function fetchNextFromJournalSquare(): Promise<PathArrival | null> {
  const trains = await fetchNextTrainsFromJournalSquare();
  if (!trains) return null;
  const best = trains.groups
    .flatMap((group) => group.departures)
    .sort((a, b) => a.seconds - b.seconds)[0];
  if (!best) return null;
  return {
    stationLabel: trains.stationLabel,
    minutesLabel: best.minutesLabel,
    seconds: best.seconds,
  };
}

function minutesLabelFor(seconds: number): string {
  const minutes = Math.max(0, Math.floor(seconds / 60));
  if (minutes <= 0) return "arriving now";
  return minutes === 1 ? "in 1 min" : `in ${minutes} min`;
}
