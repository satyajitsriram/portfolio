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

## Credits

The visual styling (typography, palette and gradient treatment) is inspired by Mayur Bhoi's site, [mayurbhoi.com](https://mayurbhoi.com) ([source](https://github.com/mayur57/mayurbhoi.com), licensed CC BY-NC 4.0). No code was copied from that repository. The CSS here was written from scratch to match these design choices:

- Fonts: Inter Variable 4.x by The Inter Project Authors (SIL Open Font License 1.1, see `src/app/fonts/Inter-OFL.txt`), self-hosted from rsms.me with the same OpenType features; Newsreader and Geist Mono from Google Fonts.
- Layout: section order, spacing and sizes measured from the live site, documented in `docs/mayur-spec.md`.
- Palette: white and `#18181A` page backgrounds, `#281D1A` and `#EDEDED` title ink, Tailwind gray secondary text, and orange text selection.
- Gradients: the chroma color stops (`#C679C4`, `#FA3D1D`, `#FFB005`, `#E1E1FE`, `#0358F7` in light, `#94F2E9`, `#FF4F4F`, `#FFE766`, `#B8B8FF`, `#7AA5FF` in dark) used for the one-time sweep across the name, the progressive blur mask under the header, and the edge fade on the columns.

Changes from the original: different layout, content and components, with the gradient also used as a hairline divider.
