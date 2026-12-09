import { cacheLife } from "next/cache";
import { FEATURES } from "@/content/features";
import { PROFILE } from "@/content/site";

export type WeatherKind = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm";

export type Weather = {
  temperatureF: number;
  kind: WeatherKind;
  isDay: boolean;
  goodForRunning: boolean;
};

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

/** WMO weather interpretation codes, see https://open-meteo.com/en/docs */
function kindFor(code: number): WeatherKind {
  if (code === 0 || code === 1) return "clear";
  if (code === 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "cloudy";
}

/** Current conditions for the site's city. Null when the feature is off or Open-Meteo fails. */
export async function getWeather(): Promise<Weather | null> {
  "use cache";
  cacheLife({ stale: 600, revalidate: 900, expire: 3600 });

  if (!FEATURES.weather) return null;

  const params = new URLSearchParams({
    latitude: String(PROFILE.coordinates.latitude),
    longitude: String(PROFILE.coordinates.longitude),
    current: "temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,precipitation",
    temperature_unit: "fahrenheit",
    wind_speed_unit: "mph",
    timezone: PROFILE.timeZone,
  });

  try {
    const res = await fetch(`${FORECAST_URL}?${params}`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      current?: {
        temperature_2m?: number;
        apparent_temperature?: number;
        weather_code?: number;
        is_day?: number;
        wind_speed_10m?: number;
        precipitation?: number;
      };
    };
    const c = data.current;
    if (typeof c?.temperature_2m !== "number" || typeof c.weather_code !== "number") return null;

    const kind = kindFor(c.weather_code);
    const feels = c.apparent_temperature ?? c.temperature_2m;
    const goodForRunning =
      feels >= 40 &&
      feels <= 68 &&
      (c.wind_speed_10m ?? 0) < 15 &&
      (c.precipitation ?? 0) === 0 &&
      (kind === "clear" || kind === "partly" || kind === "cloudy");

    return {
      temperatureF: Math.round(c.temperature_2m),
      kind,
      isDay: c.is_day !== 0,
      goodForRunning,
    };
  } catch {
    return null;
  }
}
