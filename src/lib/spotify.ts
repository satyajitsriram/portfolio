import { cacheLife } from "next/cache";
import { FEATURES } from "@/content/features";

export type SpotifyTrack = {
  title: string;
  artist: string;
  album: string;
  image: string | null;
  url: string;
  isPlaying: boolean;
  playedAt: string | null;
};

type SpotifyApiTrack = {
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string; width: number }[] };
  external_urls: { spotify: string };
};

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_URL = "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_URL = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

export function isSpotifyConfigured() {
  return FEATURES.spotify && Boolean(
    process.env.SPOTIFY_CLIENT_ID &&
      process.env.SPOTIFY_CLIENT_SECRET &&
      process.env.SPOTIFY_REFRESH_TOKEN,
  );
}

async function getAccessToken(): Promise<string | null> {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  const refresh = process.env.SPOTIFY_REFRESH_TOKEN;
  if (!id || !secret || !refresh) return null;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

function toTrack(track: SpotifyApiTrack, isPlaying: boolean, playedAt: string | null): SpotifyTrack {
  const images = [...track.album.images].sort((a, b) => a.width - b.width);
  const image = images.find((i) => i.width >= 128) ?? images.at(-1);
  return {
    title: track.name,
    artist: track.artists.map((a) => a.name).join(", "),
    album: track.album.name,
    image: image?.url ?? null,
    url: track.external_urls.spotify,
    isPlaying,
    playedAt,
  };
}

/** Currently playing track, else the most recently played one. Null when env is missing or Spotify fails. */
export async function getLastPlayed(): Promise<SpotifyTrack | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });

  if (!isSpotifyConfigured()) return null;

  try {
    const token = await getAccessToken();
    if (!token) return null;
    const headers = { Authorization: `Bearer ${token}` };

    const now = await fetch(NOW_PLAYING_URL, { headers });
    if (now.status === 200) {
      const data = (await now.json()) as {
        is_playing?: boolean;
        currently_playing_type?: string;
        item?: SpotifyApiTrack | null;
      };
      if (data.is_playing && data.currently_playing_type === "track" && data.item) {
        return toTrack(data.item, true, null);
      }
    }

    const recent = await fetch(RECENTLY_PLAYED_URL, { headers });
    if (!recent.ok) return null;
    const data = (await recent.json()) as {
      items?: { track: SpotifyApiTrack; played_at: string }[];
    };
    const last = data.items?.[0];
    return last ? toTrack(last.track, false, last.played_at) : null;
  } catch {
    return null;
  }
}
