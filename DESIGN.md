# Design

## Theme

Light, premium-academic. White and near-white surfaces with a committed royal-blue identity and a restrained gold accent reserved for achievement (toppers, awards, highlighted results). The feeling is a well-made exam paper or a university prospectus: confident blue, generous white space, sharp type. Color strategy: **Committed** — royal blue carries the brand across headers, hero, footer, and primary actions; gold appears only where achievement is being signalled.

## Color (OKLCH)

| Token | Value | Use |
|---|---|---|
| `--white` | `#ffffff` | base surface |
| `--ink` | `oklch(0.23 0.03 260)` | headings |
| `--body` | `oklch(0.34 0.02 260)` | body text (≥9:1 on white) |
| `--muted` | `oklch(0.47 0.02 260)` | secondary text (≥4.6:1 on white) |
| `--brand` | `oklch(0.47 0.17 262)` | primary royal blue |
| `--brand-600` | `oklch(0.42 0.17 263)` | hover / emphasis |
| `--brand-700` | `oklch(0.33 0.12 264)` | footer, deep panels |
| `--brand-ink` | `oklch(0.27 0.09 263)` | hero gradient base |
| `--brand-400` | `oklch(0.63 0.15 256)` | bright accents on dark |
| `--sky` | `oklch(0.86 0.06 235)` | soft fills, glows |
| `--brand-tint` | `oklch(0.972 0.016 250)` | alternating section bg |
| `--brand-tint-2` | `oklch(0.945 0.03 248)` | cards on tint |
| `--gold` | `oklch(0.80 0.13 80)` | achievement accent fills |
| `--gold-ink` | `oklch(0.50 0.10 72)` | gold text on light |
| `--line` | `oklch(0.90 0.012 250)` | borders, rules |

White text sits only on `--brand`/`--brand-600`/`--brand-700` and on image overlays. Gold is never used for body text — only fills, rules, and badges with dark ink on top.

## Typography

- **Display / headings:** Source Serif 4 (weights 400–700). A transitional serif with academic authority; carries the "serious about exams" gravitas. Used for h1–h3 and large pull statements.
- **Body / UI:** Hanken Grotesk (weights 400–800). A clean humanist grotesque, highly legible at small sizes, good tabular figures for results and stats.
- Pairing is on a contrast axis (serif display + grotesque body), not two similar sans. Three-family cap respected (2 families).
- Fluid scale via `clamp()`, ratio ≥1.25. Hero max ~4.6rem (under the 6rem ceiling). Display letter-spacing ≥ -0.02em. `text-wrap: balance` on headings, `pretty` on prose. Body line length capped ~68ch.

## Motion

Intentional and quiet. One orchestrated hero entrance on load; thereafter subtle scroll reveals (8–16px rise + fade) that enhance already-visible content, never gate it. Stat counters count up once when scrolled into view. Easing: ease-out-quart/expo, no bounce. Everything collapses to instant/crossfade under `prefers-reduced-motion`.

## Layout

- Container max 1200px; narrow reading column 720px. Fluid section padding `clamp(4rem, 3rem+6vw, 8rem)`.
- Mix of asymmetric split heroes, breakpoint-free card grids (`repeat(auto-fit, minmax(260px,1fr))`), and full-bleed image bands. Cards used only where they are the right affordance (courses, results, testimonials); no nested cards, no side-stripe borders.
- Radii moderate (`--r: 14px`), shadows soft and blue-tinted. Semantic z-index scale.

## Components

Sticky header (transparent → solid on scroll) with logo, nav, and a persistent "Book Free Demo" button; mobile slide-in drawer. Floating WhatsApp + call buttons. Footer with contact, hours, quick links, map. Buttons: primary (blue), ghost (outline), gold (achievement CTA), whatsapp (green). Course cards, topper/result cards, testimonial cards, gallery grid + lightbox, FAQ accordion, styled forms with real labels, and a client-side student-portal demo (login → dashboard with attendance, homework, notes, scores, announcements). Header/footer/floating widgets injected via `assets/js/components.js` for consistency across all pages.

## Pages

`index` (home), `about`, `courses`, `results`, `testimonials`, `gallery`, `admissions`, `portal` (demo), `contact`.

## Notes

Static multi-page site, no build step. Imagery is verified Unsplash stock stored locally in `assets/img/` (placeholder for the institute's real classroom photos). All contact details, names, stats, and results are realistic placeholder demo data.
