# portfolio

Personal portfolio site for Satyajit Sriram. Next.js App Router, TypeScript and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Every environment variable is optional. Features that need one stay hidden until it is set.

| Variable | Feature |
| --- | --- |
| `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` | Spotify last-played card |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | "Last visit from" line |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and OG images |
| `BUILD_TIMESTAMP` | "Last deployed" time when `VERCEL_GIT_COMMIT_DATE` is not set |

## Last visit from

The Connect section shows the city of the previous visitor, for example "Last visit from Toronto, Canada". Each page load sends `POST /api/visit`, which reads Vercel's `x-vercel-ip-city` and `x-vercel-ip-country` headers, stores this visit in Upstash Redis and returns the one before it in a single atomic `SET ... GET`. Bots and headless browsers are skipped, and a visitor is counted once per browser session. Only the city and country code are stored, under one key.

1. In Vercel, open Storage (or the Marketplace), add Upstash for Redis and connect it to this project. A free database is enough.
2. Make sure the project has `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. The `KV_REST_API_URL` and `KV_REST_API_TOKEN` names that some integrations create also work.
3. Redeploy. The line stays hidden until there is a previous visit, and it never shows locally because the geo headers only exist on Vercel.

## How to edit content

All copy lives in `src/content/`. Components only read from it, so changing the site never means editing a component.

| What | File |
| --- | --- |
| Name, title, email, LinkedIn, location, monogram, SEO description | `src/content/site.ts` (`PROFILE`) |
| Home intro, location line, Building and Projects columns, Now and Connect text | `src/content/site.ts` (`HOME`) |
| Nav links and the page list used by the command menu and sitemap | `src/content/site.ts` (`NAV`, `PAGES`) |
| Project card on the home page (Subtext, Jobzy) | `src/content/site.ts` (`SHOWCASE`) |
| Skim view: role, stack, top wins, education | `src/content/site.ts` (`SKIM`) |
| Experience list (skim view) | `src/content/site.ts` (`EXPERIENCE`) |
| Page headings, Open Graph image text, small labels | `src/content/site.ts` (`PAGE_COPY`, `OG`, `LABELS`) |
| Full resume (`/resume` and the PDF) | `src/content/resume.ts` |
| Notes | `src/content/notes/<slug>.md` |
| Case studies | `src/content/projects/<slug>.md` |
| Now log | `src/content/now.md` |
| Changelog | `src/content/changelog.md` |
| Optional features on or off | `src/content/features.ts` |

Text in `site.ts` accepts inline links written as `[label](/path)` or `[label](https://...)`.

**Add a note.** Create `src/content/notes/my-note.md`:

```md
---
title: My note
date: 2026-12-09
summary: One sentence for the notes list and search previews.
blurb: A short line for the home Writing column.
---

Body in markdown. Use `##` for section headings.
```

It appears at `/notes/my-note`, in the notes list, the command menu, the sitemap and with its own Open Graph image. The two newest notes show in the home Writing column.

**Add a case study.** Create `src/content/projects/my-project.md`. The front matter holds `name`, `tagline`, `meta`, `summary`, `order` (position in the list), `stack` (a list), and optionally `image` (`src`, `alt`, `width`, `height`, with the file in `public/`), `live` (`href`, `label`), `note` (`href`, `label`) or a `diagram` (see `clinical-ai-agent.md`). The body is markdown, usually `## Problem` and `## What I built`. To show it on the home page, add it to `HOME.columns.projects.items` in `site.ts`.

**Add a now entry.** Add a section to the top of `src/content/now.md` with a `## YYYY-MM-DD` (or `## YYYY-MM`) heading and a few bullets.

**Turn features on or off.** Edit `src/content/features.ts`:

```ts
export const FEATURES = {
  spotify: true,    // Spotify card (also needs SPOTIFY_* env vars)
  lastVisit: true,  // "Last visit from" (also needs UPSTASH_* env vars)
  skim: true,       // ?skim, command menu and footer Skim link
  pathTrain: true,  // next PATH train line
  localTime: true,  // live NYC time
};
```

**Headshot.** Add a square photo at `public/headshot.jpg` (at least 384x384) and redeploy. The avatar tile shows it in place of the monogram; delete the file to go back. The path is `PROFILE.headshot` in `site.ts`.

After changing `resume.ts`, regenerate the PDF (see Resume below). The favicon is `src/app/icon.svg`.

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

## Resume

`/resume` is the printable resume (one Letter page when printed). `public/resume.pdf` is generated from it and committed, so the download works without a browser at build time. After editing `src/lib/resume.ts`, regenerate it:

```bash
npm run build && npm start   # in one terminal
npm run resume:pdf           # in another; fails if the PDF is not exactly one page
```

## Design

Layout, spacing and type values are documented in `docs/design-spec.md`.

## Fonts

- Inter Variable 4.x by The Inter Project Authors, licensed under the SIL Open Font License 1.1 (see `src/app/fonts/Inter-OFL.txt`). Self-hosted from rsms.me.
- Newsreader and Geist Mono from Google Fonts.
