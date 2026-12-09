"use client";

import { useSyncExternalStore } from "react";
import { RUNNING } from "@/content/site";
import { fill } from "@/lib/running-format";

const START = Date.parse(RUNNING.race.start);
const DAY = 86_400_000;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

function getSnapshot() {
  return Math.ceil((START - Date.now()) / DAY);
}

function getServerSnapshot() {
  return null;
}

/** "Training for the Tata Mumbai Marathon on January 17, 2027. 39 days to go." Hidden after the race. */
export function RaceCountdown() {
  const days = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (days !== null && days < 0) return null;

  const sentence = fill(RUNNING.countdown, { race: RUNNING.race.name, date: RUNNING.race.dateLabel });
  const tail =
    days === null ? null
    : days === 0 ? RUNNING.raceDay
    : days === 1 ? RUNNING.daysToGo.one
    : fill(RUNNING.daysToGo.other, { n: days });

  return (
    <p className="m-run-lead">
      {sentence}
      {tail ? <span className="m-run-days"> {tail}</span> : null}
    </p>
  );
}
