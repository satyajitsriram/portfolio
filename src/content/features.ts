/**
 * Optional features. Set a flag to false to turn the feature off everywhere.
 * Features that need environment variables also stay hidden until those are set (see README).
 */
export const FEATURES = {
  /** Spotify last-played card on the home page. Needs SPOTIFY_* env vars; falls back to the project card. */
  spotify: true,
  /** "Last visit from [city]" line. Needs UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. */
  lastVisit: true,
  /** 10 second recruiter view: ?skim, the command menu and the footer Skim link. */
  skim: true,
  /** Next PATH train from Journal Square in the Connect section. */
  pathTrain: true,
  /** Live local time under the email in the Connect section. */
  localTime: true,
  /** Current weather after the local time, from Open-Meteo (no key needed). Hidden if the request fails. */
  weather: true,
  /** Running section on the home page. Needs STRAVA_* env vars; hidden when they are missing. */
  running: true,
} as const;
