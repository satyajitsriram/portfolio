import { HOME } from "@/content/site";
import { getWeather, type WeatherKind } from "@/lib/weather";

function WeatherIcon({ kind, isDay }: { kind: WeatherKind; isDay: boolean }) {
  const common = {
    width: 12,
    height: 12,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "m-weather-icon",
  };
  const cloud = <path d="M4.5 12.5h7a2.5 2.5 0 0 0 .3-5 3.5 3.5 0 0 0-6.8.9A2.1 2.1 0 0 0 4.5 12.5Z" />;

  switch (kind) {
    case "clear":
      return isDay ? (
        <svg {...common}>
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
        </svg>
      ) : (
        <svg {...common}>
          <path d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z" />
        </svg>
      );
    case "partly":
      return (
        <svg {...common}>
          <path d="M6 4.2A2.6 2.6 0 0 1 10.4 5M5.2 1.8v.9M1.8 5.2h.9M2.8 2.8l.6.6" />
          {cloud}
        </svg>
      );
    case "fog":
      return (
        <svg {...common}>
          <path d="M2.5 6h11M2.5 9h11M4.5 12h7" />
        </svg>
      );
    case "drizzle":
    case "rain":
      return (
        <svg {...common}>
          <path d="M4.5 9.5h7a2.5 2.5 0 0 0 .3-5 3.5 3.5 0 0 0-6.8.9A2.1 2.1 0 0 0 4.5 9.5Z" />
          <path d={kind === "rain" ? "M5.5 11.5l-.7 2M8.5 11.5l-.7 2M11.5 11.5l-.7 2" : "M6 12v.5M10 12v.5"} />
        </svg>
      );
    case "snow":
      return (
        <svg {...common}>
          <path d="M4.5 9.5h7a2.5 2.5 0 0 0 .3-5 3.5 3.5 0 0 0-6.8.9A2.1 2.1 0 0 0 4.5 9.5Z" />
          <path d="M5.5 12.5h.01M8 13.5h.01M10.5 12.5h.01" strokeWidth={2} />
        </svg>
      );
    case "storm":
      return (
        <svg {...common}>
          <path d="M4.5 9.5h7a2.5 2.5 0 0 0 .3-5 3.5 3.5 0 0 0-6.8.9A2.1 2.1 0 0 0 4.5 9.5Z" />
          <path d="M8.5 10.5 7 13h2l-1.5 2.5" />
        </svg>
      );
    default:
      return <svg {...common}>{cloud}</svg>;
  }
}

/** ", 38°F, clear" after the local time. Renders nothing when the weather is unavailable. */
export async function WeatherLine() {
  const weather = await getWeather();
  if (!weather) return null;
  const copy = HOME.connect.weather;
  const label = copy.kinds[weather.kind];

  return (
    <span className="m-weather">
      , {weather.temperatureF}°F, {label}
      <WeatherIcon kind={weather.kind} isDay={weather.isDay} />
      {weather.goodForRunning ? <span className="m-weather-run"> · {copy.running}</span> : null}
    </span>
  );
}
