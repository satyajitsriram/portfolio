import { cacheLife } from "next/cache";
import { FEATURES } from "@/content/features";
import { PROFILE } from "@/content/site";
import { getRedis } from "@/lib/visit-store";

export const WEEKS = 26;

export type RunWeek = {
  /** Monday of the week, YYYY-MM-DD in local time. */
  start: string;
  km: number;
  runs: number;
  seconds: number;
};

export type RunningSummary = {
  weeks: RunWeek[];
  totals: { km: number; runs: number; seconds: number; longestKm: number };
  lastRun: { km: number; seconds: number; date: string } | null;
  /** True when the numbers come from the local fixture, never real data. */
  fixture: boolean;
};

/** Only the fields the site uses. Maps, polylines and start coordinates are never read or cached. */
type Run = { km: number; seconds: number; date: string; startedAt: string };

type StravaActivity = {
  distance?: number;
  moving_time?: number;
  start_date?: string;
  start_date_local?: string;
  type?: string;
  sport_type?: string;
};

const TOKEN_URL = "https://www.strava.com/oauth/token";
const ACTIVITIES_URL = "https://www.strava.com/api/v3/athlete/activities";
const RUN_TYPES = new Set(["Run", "TrailRun", "VirtualRun"]);
const REFRESH_KEY = "portfolio:strava_refresh_token";
const DAY = 86_400_000;

export function isStravaFixture() {
  return process.env.STRAVA_FIXTURE === "1" && process.env.VERCEL_ENV !== "production";
}

export function isStravaConfigured() {
  return Boolean(
    process.env.STRAVA_CLIENT_ID && process.env.STRAVA_CLIENT_SECRET && process.env.STRAVA_REFRESH_TOKEN,
  );
}

function todayLocal(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: PROFILE.timeZone }).format(Date.now());
}

function toUtcMs(date: string) {
  return Date.parse(`${date}T00:00:00Z`);
}

function toDate(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

function mondayOf(date: string) {
  const ms = toUtcMs(date);
  const day = (new Date(ms).getUTCDay() + 6) % 7;
  return toDate(ms - day * DAY);
}

/** Monday of the oldest week in the window. */
function windowStart() {
  return toDate(toUtcMs(mondayOf(todayLocal())) - (WEEKS - 1) * 7 * DAY);
}

function summarize(runs: Run[], fixture: boolean): RunningSummary {
  const first = windowStart();
  const weeks: RunWeek[] = Array.from({ length: WEEKS }, (_, i) => ({
    start: toDate(toUtcMs(first) + i * 7 * DAY),
    km: 0,
    runs: 0,
    seconds: 0,
  }));
  const inWindow = runs.filter((run) => run.date >= first);

  for (const run of inWindow) {
    const index = Math.floor((toUtcMs(mondayOf(run.date)) - toUtcMs(first)) / (7 * DAY));
    const week = weeks[index];
    if (!week) continue;
    week.km += run.km;
    week.runs += 1;
    week.seconds += run.seconds;
  }

  const last = [...inWindow].sort((a, b) => b.startedAt.localeCompare(a.startedAt))[0];
  return {
    weeks: weeks.map((w) => ({ ...w, km: Math.round(w.km * 10) / 10 })),
    totals: {
      km: inWindow.reduce((sum, r) => sum + r.km, 0),
      runs: inWindow.length,
      seconds: inWindow.reduce((sum, r) => sum + r.seconds, 0),
      longestKm: inWindow.reduce((max, r) => Math.max(max, r.km), 0),
    },
    lastRun: last ? { km: last.km, seconds: last.seconds, date: last.date } : null,
    fixture,
  };
}

async function exchange(refreshToken: string): Promise<{ access: string; refresh?: string } | null> {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.STRAVA_CLIENT_ID ?? "",
      client_secret: process.env.STRAVA_CLIENT_SECRET ?? "",
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string; refresh_token?: string };
  return data.access_token ? { access: data.access_token, refresh: data.refresh_token } : null;
}

/**
 * Strava can rotate the refresh token. When Upstash is configured the newest one is kept there,
 * so the env var only has to be set once.
 */
async function getAccessToken(): Promise<string | null> {
  const redis = getRedis();
  const envToken = process.env.STRAVA_REFRESH_TOKEN ?? "";
  const stored = redis ? await redis.get<string>(REFRESH_KEY).catch(() => null) : null;

  for (const token of [stored, envToken]) {
    if (!token) continue;
    const result = await exchange(token);
    if (!result) continue;
    if (redis && result.refresh && result.refresh !== stored) {
      await redis.set(REFRESH_KEY, result.refresh).catch(() => null);
    }
    return result.access;
  }
  return null;
}

async function fetchRuns(): Promise<Run[] | null> {
  const token = await getAccessToken();
  if (!token) return null;

  const after = Math.floor((toUtcMs(windowStart()) - DAY) / 1000);
  const runs: Run[] = [];
  for (let page = 1; page <= 10; page++) {
    const url = `${ACTIVITIES_URL}?after=${after}&per_page=200&page=${page}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) return null;
    const batch = (await res.json()) as StravaActivity[];
    for (const a of batch) {
      if (!RUN_TYPES.has(a.sport_type ?? a.type ?? "")) continue;
      if (!a.distance || !a.start_date_local) continue;
      runs.push({
        km: a.distance / 1000,
        seconds: a.moving_time ?? 0,
        date: a.start_date_local.slice(0, 10),
        startedAt: a.start_date ?? a.start_date_local,
      });
    }
    if (batch.length < 200) break;
  }
  return runs;
}

/** Deterministic sample training block for local development and screenshots. */
function fixtureRuns(): Run[] {
  let seed = 17;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const first = toUtcMs(windowStart());
  const today = todayLocal();
  const runs: Run[] = [];

  for (let w = 0; w < WEEKS; w++) {
    if (w === 7) continue;
    const cutback = w % 4 === 3 ? 0.7 : 1;
    const weekKm = (18 + w * 1.5 + rand() * 4) * cutback;
    const count = weekKm > 40 ? 5 : weekKm > 26 ? 4 : 3;
    const longKm = weekKm * 0.36;
    const days = [1, 3, 4, 6, 0].slice(0, count - 1).concat(5);

    days.forEach((offset, i) => {
      const isLong = i === days.length - 1;
      const km = isLong ? longKm : ((weekKm - longKm) / (count - 1)) * (0.85 + rand() * 0.3);
      const pace = (isLong ? 352 : 330) + rand() * 30;
      const date = toDate(first + (w * 7 + offset) * DAY);
      if (date > today) return;
      runs.push({
        km: Math.round(km * 100) / 100,
        seconds: Math.round(km * pace),
        date,
        startedAt: `${date}T11:${String(10 + i).padStart(2, "0")}:00Z`,
      });
    });
  }
  return runs;
}

/** Last 26 weeks of runs by week. Null when the feature is off, env is missing or Strava fails. */
export async function getRunningSummary(): Promise<RunningSummary | null> {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 3600, expire: 86_400 });

  if (!FEATURES.running) return null;
  if (isStravaFixture()) return summarize(fixtureRuns(), true);
  if (!isStravaConfigured()) return null;

  try {
    const runs = await fetchRuns();
    return runs ? summarize(runs, false) : null;
  } catch {
    return null;
  }
}
