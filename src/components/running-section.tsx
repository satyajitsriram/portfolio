import { Fragment, type CSSProperties } from "react";
import { RaceCountdown } from "@/components/race-countdown";
import { RunStrip } from "@/components/run-strip";
import { RUNNING } from "@/content/site";
import { fill, formatClock, formatKm, formatPace, formatShortDate, plural } from "@/lib/running-format";
import { getRunningSummary } from "@/lib/strava";

function Segments({ text }: { text: string }) {
  const parts = text.split(" · ");
  return parts.map((part, i) => (
    <Fragment key={part}>
      {i > 0 ? " · " : null}
      <span className="m-run-seg">{part}</span>
    </Fragment>
  ));
}

export async function RunningSection({ style }: { style?: CSSProperties }) {
  const summary = await getRunningSummary();
  if (!summary) return null;
  const { totals, lastRun } = summary;

  return (
    <section className="appear m-run" style={style} aria-labelledby="running-title">
      <h2 id="running-title" className="m-run-title">
        {RUNNING.title}
      </h2>
      <RaceCountdown />
      <RunStrip weeks={summary.weeks} />
      <p className="m-run-line">
        <Segments
          text={fill(RUNNING.summary, {
            km: formatKm(totals.km),
            runs: plural(totals.runs, RUNNING.run),
            pace: formatPace(totals.seconds, totals.km),
            longest: formatKm(totals.longestKm),
          })}
        />
      </p>
      {lastRun ? (
        <p className="m-run-line">
          {fill(RUNNING.lastRun, {
            km: formatKm(lastRun.km),
            time: formatClock(lastRun.seconds),
            pace: formatPace(lastRun.seconds, lastRun.km),
            date: formatShortDate(lastRun.date),
          })}
        </p>
      ) : null}
      <div className="m-run-foot">
        {summary.fixture ? <span className="m-run-fixture">{RUNNING.fixture}</span> : <span />}
        <a href="https://www.strava.com" className="m-run-powered" target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/strava/powered-by-strava-black.svg" alt={RUNNING.powered} width={118} height={12} className="m-run-logo m-run-logo--light" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/strava/powered-by-strava-white.svg" alt="" aria-hidden width={118} height={12} className="m-run-logo m-run-logo--dark" />
        </a>
      </div>
    </section>
  );
}
