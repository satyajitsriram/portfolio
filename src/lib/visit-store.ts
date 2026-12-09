import { Redis } from "@upstash/redis";

const KEY = "portfolio:last_visit";

export type Visit = { city: string; country: string | null };

let client: Redis | null | undefined;

export function getRedis(): Redis | null {
  if (client !== undefined) return client;
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  client = url && token ? new Redis({ url, token }) : null;
  return client;
}

export function isVisitStoreConfigured() {
  return getRedis() !== null;
}

export function formatVisit(visit: Visit) {
  if (!visit.country) return visit.city;
  try {
    const name = new Intl.DisplayNames(["en"], { type: "region" }).of(visit.country);
    return `${visit.city}, ${name ?? visit.country}`;
  } catch {
    return `${visit.city}, ${visit.country}`;
  }
}

/** Stores this visit and returns the one before it, atomically. */
export async function swapLastVisit(visit: Visit): Promise<Visit | null> {
  const redis = getRedis();
  if (!redis) return null;
  const previous = await redis.set<Visit>(KEY, visit, { get: true });
  return previous && typeof previous === "object" && previous.city ? previous : null;
}
