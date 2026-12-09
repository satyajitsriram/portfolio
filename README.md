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

## Design

Layout, spacing and type values are documented in `docs/design-spec.md`.

## Fonts

- Inter Variable 4.x by The Inter Project Authors, licensed under the SIL Open Font License 1.1 (see `src/app/fonts/Inter-OFL.txt`). Self-hosted from rsms.me.
- Newsreader and Geist Mono from Google Fonts.
