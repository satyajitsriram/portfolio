# portfolio

Personal portfolio site for Satyajit Sriram. Next.js App Router, TypeScript and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Optional environment variables:

- `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`) enable the "Last visit from" line.
- `BUILD_TIMESTAMP` overrides the "Last deployed" time when `VERCEL_GIT_COMMIT_DATE` is not set.

## Spotify last-played card

The home page card under "Now" shows the track playing on Spotify, or the last one played. When the Spotify variables are missing, it shows the Subtext and Jobzy project card instead. The data comes from `src/lib/spotify.ts`, is cached for 60 seconds, and is also served as JSON at `/api/spotify`.

1. Create an app at [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard). Add `http://127.0.0.1:3000/callback` as a redirect URI and copy the client ID and secret.
2. Open this URL in a browser (replace `CLIENT_ID`) and approve access:

   ```
   https://accounts.spotify.com/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http%3A%2F%2F127.0.0.1%3A3000%2Fcallback&scope=user-read-currently-playing%20user-read-recently-played
   ```

3. Copy the `code` query parameter from the redirect and exchange it for a refresh token:

   ```bash
   curl -X POST https://accounts.spotify.com/api/token \
     -u "CLIENT_ID:CLIENT_SECRET" \
     -d grant_type=authorization_code \
     -d code=CODE \
     -d redirect_uri=http://127.0.0.1:3000/callback
   ```

4. Set these in Vercel (Project Settings, Environment Variables) and redeploy:

   | Variable | Value |
   | --- | --- |
   | `SPOTIFY_CLIENT_ID` | App client ID |
   | `SPOTIFY_CLIENT_SECRET` | App client secret |
   | `SPOTIFY_REFRESH_TOKEN` | `refresh_token` from step 3 |

## Design

Layout, spacing and type values are documented in `docs/design-spec.md`.

## Fonts

- Inter Variable 4.x by The Inter Project Authors, licensed under the SIL Open Font License 1.1 (see `src/app/fonts/Inter-OFL.txt`). Self-hosted from rsms.me.
- Newsreader and Geist Mono from Google Fonts.
