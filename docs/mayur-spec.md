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
| Building column | Clinical AI agent, pre-visit briefings | Kennar bullets |
| Projects column | Jobzy, Subtext, "Resume →" | resume projects, brief |
| Writing column | Kennar note, "All notes →" | `content/notes` |
| Now + Venn | "Now" paragraphs from Kennar bullets; compact experience list in place of the Venn | resume experience |
| Now playing widget | Compact work card cycling Subtext and Jobzy screenshots in the same card shape | live site captures |
| Connect | LinkedIn and resume links, copy-to-clipboard email, NYC local time, next PATH train, last visit | site features |
| Footer | Year and name, design credit, Notes, Changelog, Theme toggle | site |
| (no equivalent) | Skim mode, ⌘K trigger button, label rail, company chips, big carousel | cut from the home page; ⌘K stays as a hotkey |
