"use client";

import { useEffect, useState } from "react";

type PathDeparture = {
  departureTime: string;
  minutesLabel: string;
  seconds: number;
};

type PathDestinationGroup = {
  destination: string;
  departures: PathDeparture[];
};

type PathResponse = {
  ok: boolean;
  groups?: PathDestinationGroup[];
};

const DESTINATIONS = ["33rd Street", "World Trade Center", "Newark"];

export function PathTrainLine({ label: prefix }: { label: string }) {
  const [groups, setGroups] = useState<PathDestinationGroup[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/path");
        const data = (await res.json()) as PathResponse;
        if (cancelled) return;
        setGroups(data.ok && Array.isArray(data.groups) ? data.groups : []);
      } catch {
        if (!cancelled) setGroups([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleGroups = DESTINATIONS.map(
    (destination) =>
      groups?.find((group) => group.destination === destination) ?? {
        destination,
        departures: [],
      },
  );

  return (
    <div>
      <p className="meta-line text-xs text-muted">{prefix}</p>
      <div className="mt-2 grid gap-4 sm:grid-cols-3">
        {visibleGroups.map((group) => (
          <div key={group.destination}>
            <p className="m-0 text-xs font-medium text-foreground">
              {group.destination}
            </p>
            {group.departures.length > 0 ? (
              <ul className="m-0 mt-1 list-none p-0 text-xs text-muted">
                {group.departures.map((departure) => (
                  <li key={`${departure.departureTime}-${departure.seconds}`}>
                    {departure.departureTime},{" "}
                    <span className="text-foreground">
                      {departure.minutesLabel}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 mt-1 text-xs text-muted">
                {groups === null ? "Loading next trains…" : "No trains scheduled"}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
