# mayurbhoi.com layout spec

Measured from the live site with Playwright on 2026-12-09 at 1440x900 (desktop) and 390x844 (mobile), light and dark. Values are computed styles. This is a reference for recreating the visual design; no code was copied from the source repository (CC BY-NC 4.0).

## Global

| Token | Desktop | Mobile |
| --- | --- | --- |
| Page container | `max-width: 44rem` (704px), centered, `padding: 48px 24px 144px` | full width, `padding: 48px 24px` |
| Text column | 650px (prose max width) | 327px |
| Base text | Inter 16px / 28.8px, weight 400 | Inter 14px / 25.2px |
| Paragraph spacing | 20px top and bottom | 16px |
| Body text color | gray-700 `#374151` light, gray-300 `#D1D5DB` dark | same |
| Link color | gray-950 `#030712` light, `#FFFFFF` dark, weight 500, underline from font, offset 2px, hover opacity 0.4 | same |
| Background | `#FFFFFF` light, `#18181A` dark | same |
| Fonts | Inter (all OpenType features on), Newsreader (serif, posts only), Geist Mono (code) | same |
| Selection | `#FF5C0077` in dark | same |

## Font (verified against the repo and the live network panel)

- `src/app/layout.tsx` loads `src/app/fonts/Inter-Variable.ttf` with `next/font/local`, weight range `400 600`, as `--font-inter-var`. The file's name table reads "Inter Variable, Version 4.000;git-4146feb", licensed under the SIL Open Font License 1.1.
- On the live site, the only text font face that loads is `inter 400 600 normal` (`Inter_Variable-s.p.*.ttf`). Geist and Geist Mono woff2 files also download, but no home page text uses them. Newsreader is declared but only used on posts.
- `html` gets `font-feature-settings: "calt", "dlig", "liga", "kern", "tnum", "cv02", "cv03", "cv04", "cv10", "cv11"`, `text-rendering: optimizeLegibility`, antialiased smoothing and `font-synthesis: none`.
- **Ours:** the official Inter Variable woff2 from rsms.me (Inter 4.x, OFL) via `next/font/local` with weight `400 600` and the same feature settings. Same family and design; it is a newer 4.x build of the same font, not his file.

## Spacing system (desktop / mobile)

- **Container:** `max-width: 44rem`, `padding: 48px 24px 144px`. On mobile the content block has `margin-top: -16px` (`-mt-4 sm:mt-0`).
- **Prose:** Tailwind Typography, `prose` on desktop (16px, line-height 28px) and `prose-sm` on mobile (14px, line-height 24px). Paragraphs render at 16px / 28.8px with 20px vertical margins (14px / 25.2px and 16px on mobile). Text column 650px.
- **Vertical flow** (desktop y positions): nav 48, photo 104 (96px), name 216, role 240, intro paragraph 297 (block has `pt-2`), location line 410 (block has `pt-4`), column headings 509, Now 868, Spotify card 1581, Connect 1736, footer 1942.
- **Blocks:** stagger blocks have no gap of their own. Spacing comes from paragraph margins plus `pt-2` and `pt-4` on the intro blocks, `py-8` on the column scroller, `pb-6` on the first Now paragraph and `pt-6` on the one after the Venn, and `my-10` (40px) around the card.
- **Columns:** flex, `gap: 8px`, column width 260px (210px mobile) with `pr-10` (40px). Item stack `gap: 24px`, item `pr-4`. Title 16px / 500 / -0.025em (14px mobile). Description 14px opacity 0.6, `mt-1` (12px mobile). Two items per column plus a "More →" link.
- **Card:** outer `p-1` (4px), radius 18px, background `#EAEEEA` (dark `#0E0E0E` with a `#131313` border). Inner `p-2` (8px), radius 14px, white (`#18181A` dark), `shadow-sm`, `gap: 16px`. Art 64px with radius 8px. Title 14px / 500, two lines of 12px at opacity 0.7 and 0.5. Status strip 12px gray-500 with an 8px dot, padding `6px 6px 2px`.
- **Venn:** three 96px circles, 1px `gray-500/40` border, `rgba(209,213,219,.4)` fill, labels 12px at opacity 0.7. Each circle tints green, blue or orange on hover over 500ms.

## Sections, top to bottom

1. **Progressive blur header.** Fixed, 56px tall, four stacked `backdrop-blur-sm` layers, each masked `linear-gradient(to top, transparent, #fff)`. No border or background color.
2. **Nav.** Right aligned, gap 16px, padding-bottom 32px. Lowercase links `home`, `posts`, `resume`. 16px, letter-spacing -0.4px (14px and -0.35px on mobile), color black or white, no underline.
3. **Photo.** 96x96, `border-radius: 12px`, 1px border `#DADADA` (`#333` dark), grayscale with contrast 125%. On hover it grows to 192x192, regains color and gets radius 24px over 500ms `cubic-bezier(.4,0,.2,1)`. 16px margin below.
4. **Name and role.** Name in `<strong>`, 16px weight 500, letter-spacing -0.4px, chroma gradient sweep (1s, once) with a blurred glow copy behind. Verified badge 0.9rem. Role below at -4px, 16px, opacity 0.7.
5. **Intro paragraph.** One 2-line paragraph, body color.
6. **Location and work line.** "Based in X, I have been working as Y at Z." Underlined links.
7. **Three columns.** Horizontal scroller, gap 8px, padding 32px vertical, hidden scrollbar, mask `linear-gradient(to right, #000 0, #000 75%, transparent 100%)`. Each column 260px (210px mobile) with 40px right padding. Heading 14px weight 500, -0.35px, opacity 0.6. Items 24px apart: underlined title 16px weight 500 (14px mobile), description 14px / 23px, opacity 0.6 (12px mobile), 4px top margin. Footer link "All projects →" 14px, opacity 0.6.
8. **Now.** `<strong>` heading (16px, 500, link color), then paragraphs, a Venn diagram (three 96px circles that tint on hover over 500ms), and more paragraphs.
9. **Now playing widget.** Card 640x80, `border-radius: 12px`, white (`#18181A` dark), `shadow-sm`, 8px padding, 64px square art with radius 6px, title 14px weight 500, artist 12px opacity 0.7, album 12px opacity 0.5. A gray footer strip ("Last played ...", 12px gray-500) sits under the card inside a light gray wrapper.
10. **Connect.** `<strong>` heading, then "Find me on these sites: A, B, C." then "Reach out at email" followed by a 14px line "HH:MM local time" at opacity 0.7, then "Last visit from City, Country" at 14px weight 300 opacity 0.5.
11. **Footer.** Flex row, space between (stacked and centered on mobile), padding-top 32px, 12px weight 500, opacity 0.4. Left: license abbr with dotted underline, then "2026 © Name". Right: Privacy, Source, "Theme: System" button.

## Motion

- Each block fades in with `blur(8px)`, `translateY(6px)`, `rotateX(30deg)`, `scale(1.15)` to rest over 0.5s ease. The parent has `perspective: 1000px`. Blocks are staggered by 0.12s.
- Links fade to opacity 0.4 on hover.

## Mapping to Satyajit's content

| Mayur section | Satyajit content | Source |
| --- | --- | --- |
| Nav: home, posts, resume | home, notes, resume (`/resume` page) | site routes |
| Photo | 96px monogram tile (no photo provided), same hover grow | none needed |
| Name + verified badge | Name with chroma sweep, no badge | resume header |
| Role | Software Engineer | resume header |
| Intro paragraph | Resume summary sentence | resume summary |
| Location and work line | Based in New York, NY, Software Development Engineer at Kennar Health | resume experience |
| Building column (2 items) | Clinical AI agent, Pre-visit briefings | Kennar bullets |
| Projects column (2 items + more) | Jobzy, Subtext, "Resume →" | resume projects, brief |
| Writing column (2 items + more) | Kennar note, Changelog, "All notes →" | `content/` |
| Now: short paragraph, Venn, three short paragraphs | Kennar agent line; Venn of Full-stack / Agentic AI / Clinical data; where these meet; earlier roles in one paragraph; pointer to resume. Experience list moved off the home page (it lives on `/resume`) | resume |
| Now playing widget | Compact work card cycling Subtext and Jobzy screenshots in the same card shape | live site captures |
| Connect | LinkedIn and resume links, copy-to-clipboard email, NYC local time, next PATH train, last visit | site features |
| Footer | Year and name, design credit, Notes, Changelog, Theme toggle | site |
| (no equivalent) | Skim mode, ⌘K trigger button, label rail, company chips, big carousel | cut from the home page; ⌘K stays as a hotkey |
