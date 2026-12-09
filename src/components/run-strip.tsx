"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { RUNNING } from "@/content/site";
import type { RunWeek } from "@/lib/strava";
import { fill, formatHours, formatKm, formatShortDate, plural } from "@/lib/running-format";

function describe(week: RunWeek, isCurrent: boolean) {
  const when = isCurrent ? RUNNING.thisWeek : fill(RUNNING.weekOf, { date: formatShortDate(week.start) });
  const parts = [when, `${formatKm(week.km)} km`, plural(week.runs, RUNNING.run)];
  if (week.seconds) parts.push(formatHours(week.seconds));
  return parts.join(" · ");
}

export function RunStrip({ weeks }: { weeks: RunWeek[] }) {
  const last = weeks.length - 1;
  const [active, setActive] = useState(last);
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...weeks.map((w) => w.km), 1);

  const indexAt = (clientX: number) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return last;
    const i = Math.floor(((clientX - box.left) / box.width) * weeks.length);
    return Math.min(last, Math.max(0, i));
  };

  const onPointer = (e: PointerEvent<HTMLDivElement>) => setActive(indexAt(e.clientX));

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const next =
      e.key === "ArrowLeft" ? active - 1
      : e.key === "ArrowRight" ? active + 1
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(Math.min(last, Math.max(0, next)));
  };

  const readout = describe(weeks[active], active === last);

  return (
    <div className="m-run-strip-wrap">
      <div
        ref={ref}
        className="m-run-strip"
        role="slider"
        tabIndex={0}
        aria-label={RUNNING.strip}
        aria-valuemin={1}
        aria-valuemax={weeks.length}
        aria-valuenow={active + 1}
        aria-valuetext={readout}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setActive(last);
        }}
        onKeyDown={onKey}
      >
        {weeks.map((week, i) => (
          <span
            key={week.start}
            className="m-run-bar"
            data-active={i === active || undefined}
            data-empty={week.km === 0 || undefined}
            style={{ height: week.km ? `${Math.max(6, (week.km / max) * 100)}%` : undefined }}
          />
        ))}
      </div>
      <p className="m-run-readout" aria-hidden>
        {readout}
      </p>
    </div>
  );
}
