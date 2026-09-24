# Validation — 24 September 2026

## Production build

`npm run build` passed with Next.js 16.3.6, including compilation, TypeScript checking and static export. The home page is prerendered. The current typeface is locally hosted Geist, preloaded through `next/font/local`.

## Lighthouse

Measured against the final production export served locally with Brotli/gzip compression. Lighthouse used its standard mobile and desktop configurations. The map facade was in its initial state; Google’s third-party iframe loads only on request.

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 95 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest contentful paint | 2.5 s | 0.6 s |
| Cumulative layout shift | 0 | 0 |
| Total blocking time | 180 ms | 10 ms |

These are local lab measurements, not a guarantee for every device, network or hosting environment. The private hosted review URL was not separately audited. Use compression and caching on the eventual public host; repeat measurement after adding real photos or substantial content.

Full local audit files: `qa/lighthouse-mobile.html`, `qa/lighthouse-desktop.html`, and the corresponding JSON files. The QA directory is excluded from source publishing.

## Browser checks

Checked the actual rendered page at 360, 768 and 1440 CSS pixels in Chromium:

- No horizontal overflow or JavaScript runtime errors.
- The selected illustrative study image loads at all three widths; computed heading styles confirm Geist.
- Exactly one H1; all 13 requested parts are present (sticky header, 11 main sections including the trust strip, and footer).
- All WhatsApp links resolve to the single configured number and exactly the requested prefilled message.
- Both telephone numbers produce correct `tel:` links.
- Mobile navigation opens, closes with Escape, and restores focus to its trigger.
- Native FAQ disclosures open and close; opening another closes the previous answer.
- Pending admission details disclose fees, schedules and unconfirmed offerings without inventing values.
- The map button inserts a titled Google Maps iframe with the full verified Sector 20 address.
- Main content and booking links remain accessible with JavaScript disabled; native disclosures also work without JavaScript.
- Screenshots reviewed at all requested widths. Motion respects the operating system’s reduced-motion preference.

## Scale-inspired refinement

Studied Scale’s current typography and spacing, then replaced the ornate serif with locally hosted Geist. Simplified repeated slogan-style copy, reduced decorative labels, removed the fake quotation ornament and process arrows, softened the program panels, and changed the learning sequence to a light surface. Scroll reveals use an 18px translation over 600ms; process rules draw in on entry; the study image has a small hover zoom. All motion respects reduced-motion preferences.

One previously generated study still life is integrated with an illustrative caption. It is served as 43,490-byte desktop and 16,492-byte mobile WebP variants with fixed aspect ratio. Genuine faculty and campus imagery remains pending. The less convincing image option with synthetic handwriting is not used.

## Initial design review and improvements

The initial programs row was too uniform. It was redesigned as two larger school pathways alongside stacked entrance-exam panels. Results use an editorial year panel and unscored board cards; the learning process, campus mosaic, testimonials, FAQ and contact area each use distinct compositions.

Body text was increased for readability. A low-contrast placeholder label was darkened. Accessible names were aligned with visible button labels, invalid ARIA was corrected, and count-up motion was moved out of the hero with a reserved number width to remove layout shift.

## Factual safeguards

Only the supplied Sector 20 institute details are used. Historical 90%+ achievement references explicitly identify 2017–2022 topper boards. 2025 names and scores are empty and marked TODO(client). No testimonials or faculty credentials were fabricated. Commerce and entrance-program delivery are unconfirmed, the merit-concession flag remains off, and establishment year is not displayed.

Structured data declares EducationalOrganization and LocalBusiness without aggregateRating or Review. Remaining client inputs are listed in README.md and centralized in src/data/site.ts.
