export type LastVisitResult = {
  previousCity: string | null;
};

export interface VisitStore {
  getLastCity(): Promise<string | null>;
  setLastCity(city: string): Promise<void>;
}

const KV_KEY = "portfolio:last_visitor_city";

class RestVisitStore implements VisitStore {
  constructor(
    private baseUrl: string,
    private token: string,
  ) {}

  private async command(cmd: (string | number)[]) {
    const res = await fetch(`${this.baseUrl}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cmd),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("KV request failed");
    const data = (await res.json()) as { result?: string | null };
    return data.result ?? null;
  }

  async getLastCity() {
    return this.command(["GET", KV_KEY]);
  }

  async setLastCity(city: string) {
    await this.command(["SET", KV_KEY, city]);
  }
}

export function getVisitStore(): VisitStore | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) return new RestVisitStore(url, token);
  return null;
}

export async function recordVisit(city: string | null): Promise<LastVisitResult> {
  const store = getVisitStore();
  if (!store || !city?.trim()) return { previousCity: null };

  const normalized = city.trim();
  const previousCity = await store.getLastCity();
  await store.setLastCity(normalized);

  return { previousCity };
}