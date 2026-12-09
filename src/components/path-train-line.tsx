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

export type PathCopy = {
  label: string;
  destinations: Record<string, string>;
  loading: string;
  empty: string;
  now: string;
  minutes: string;
};

export function PathTrainLine({ copy }: { copy: PathCopy }) {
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

  const minutesFor = (seconds: number) => {
    const minutes = Math.max(0, Math.floor(seconds / 60));
    return minutes === 0 ? copy.now : `${minutes} ${copy.minutes}`;
  };

  return (
    <div className="m-path">
      <p className="meta-line">{copy.label}</p>
      <dl className="m-path-list">
        {Object.entries(copy.destinations).map(([destination, short]) => {
          const departures =
            groups?.find((group) => group.destination === destination)?.departures ?? [];
          return (
            <div key={destination} className="m-path-row">
              <dt title={destination}>{short}</dt>
              <dd>
                {departures.length > 0 ? (
                  departures.map((departure) => (
                    <span key={`${departure.departureTime}-${departure.seconds}`} className="m-path-dep">
                      {departure.departureTime.replace(/\s?[AP]M$/i, "")}{" "}
                      <span className="m-path-min">({minutesFor(departure.seconds)})</span>
                    </span>
                  ))
                ) : (
                  <span className="m-path-empty">{groups === null ? copy.loading : copy.empty}</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
