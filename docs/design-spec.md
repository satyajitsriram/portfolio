# Design spec

Layout, type and spacing values for the home page. Measure the running site with `node scripts/measure-layout.mjs [url] [tag]` at 1440x900 and 390x844.

## Global

| Token | Desktop | Mobile |
| --- | --- | --- |
| Page container | `max-width: 44rem` (704px), centered, `padding: 48px 24px 144px` | full width, `padding: 48px 24px`, content `margin-top: -16px` |
| Text column | 650px | 342px |
| Base text | Inter 16px / 28.8px, weight 400 | Inter 14px / 25.2px |
| Paragraph spacing | 20px top and bottom | 16px |
| Body text color | `#374151` light, `#D1D5DB` dark | same |
| Link color | `#030712` light, `#FFFFFF` dark, weight 500, underline from font, offset 2px, hover opacity 0.4 | same |
| Background | `#FFFFFF` light, `#18181A` dark | same |
| Selection | `#FF5C0040` light, `#FF5C0077` dark | same |

## Font

- Inter Variable 4.x (SIL Open Font License 1.1), self-hosted from `src/app/fonts/InterVariable.woff2` via `next/font/local`, weight range `400 600`.
- `font-feature-settings: "calt", "dlig", "liga", "kern", "tnum", "cv02", "cv03", "cv04", "cv10", "cv11"`, `text-rendering: optimizeLegibility`, antialiased smoothing, `font-synthesis: none`.
- Newsreader (serif) and Geist Mono are available for notes, the resume page and code.

## Vertical flow (desktop y positions)

nav 48, photo 104 (96px), name 216, role 240, intro 297 (block `padding-top: 8px`), location line 410 (block `padding-top: 16px`), column headings 509, then Now, the project card (40px margins), Connect and the footer.

## Sections

1. **Blur veil.** Fixed, 56px tall, stacked `backdrop-filter: blur(4px)` layers masked `linear-gradient(to top, transparent, #000)`. No border or background.
2. **Nav.** Right aligned, gap 16px, padding-bottom 32px. Lowercase `home`, `notes`, `resume`. 16px, letter-spacing -0.025em (14px on mobile).
3. **Photo tile.** 96x96 monogram, radius 12px, 1px border `#DADADA` (`#333` dark), grayscale. On hover it grows to 192x192 with radius 24px and color over 500ms `cubic-bezier(.4,0,.2,1)`.
4. **Name and role.** Name 16px weight 500, letter-spacing -0.025em, a one-time chroma gradient sweep (1s) with a blurred glow that fades out. Role at -4px, opacity 0.7.
5. **Intro.** One 2-line paragraph from the resume summary.
6. **Location line.** "Based in New York, NY, I am a Software Development Engineer at Kennar Health."
7. **Columns.** Horizontal scroller, gap 8px, 32px vertical padding, hidden scrollbar, mask `linear-gradient(to right, #000 0, #000 75%, transparent 100%)`. Column 260px (210px mobile) with 40px right padding. Heading 14px weight 500, opacity 0.6. Two items per column, 24px apart: underlined title 16px weight 500 (14px mobile), description 14px opacity 0.6 (12px mobile), 4px top margin. A "More →" link at 14px, opacity 0.6.
8. **Now.** Bold heading, a 2-line paragraph (`padding-bottom: 24px`), a Venn of three 96px circles (Full-stack, Agentic AI, Clinical data) that tint on hover over 500ms, then short paragraphs (`padding-top: 24px` on the first).
9. **Project card.** Outer 4px padding, radius 18px, `#EAEEEA` (`#0E0E0E` with a `#131313` border in dark). Inner 8px padding, radius 14px, white (`#18181A` dark), small shadow, gap 16px. Screenshot 64px with radius 8px. Title 14px weight 500, then 12px lines at opacity 0.7 and 0.5. Status strip 12px gray with an 8px green dot and dots to switch between Subtext and Jobzy.
10. **Connect.** Bold heading, LinkedIn link, "Reach out at" with a click-to-copy email, a 14px NYC local time line at opacity 0.7, then the PATH and last-visit lines at 14px weight 300, opacity 0.5.
11. **Footer.** Flex row with space between (stacked and centered on mobile), padding-top 32px, 12px weight 500, opacity 0.4. Left: "2026 © Satyajit Sriram". Right: Theme toggle (System, Light, Dark), Changelog and the last deployed time (hidden on mobile).

## Motion

- Blocks fade in from `blur(8px)`, `translateY(6px)`, `rotateX(30deg)` and `scale(1.15)` to rest over 0.5s ease, staggered by 0.12s, with `perspective: 1000px` on the parent.
- Links fade to opacity 0.4 on hover. All motion is disabled under `prefers-reduced-motion`.

## Content sources

| Section | Content | Source |
| --- | --- | --- |
| Name, role | Satyajit Sriram, Software Engineer | resume header |
| Intro | Resume summary sentence | resume summary |
| Location line | New York, NY, Kennar Health | resume experience |
| Building | Clinical AI agent, Pre-visit briefings | Kennar bullets |
| Projects | Jobzy, Subtext, link to resume | resume projects |
| Writing | Kennar note, Changelog, link to all notes | `content/` |
| Now | Kennar agent line, earlier roles, pointer to resume | resume experience |
| Project card | Subtext and Jobzy screenshots | live captures |
| Connect | LinkedIn, email, NYC time, PATH, last visit | site features |
