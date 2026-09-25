# Validation — 25 September 2026

## Production build

npm run build passed with Next.js 16.3.6, including TypeScript and static export. All eight requested routes are prerendered: Home, About, Courses, Results, Reviews, Gallery, Admissions and Contact. Fonts are local Geist through next/font/local. Every page has one H1, a description, a canonical URL, shared navigation and free-demo CTAs.

## Lighthouse

Measured against the final production export served locally with Brotli/gzip compression using standard Lighthouse configurations. The embedded map loads on request and was in its initial facade state during measurement.

| Page | Mobile performance | Accessibility | Best practices | SEO | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 98 | 100 | 100 | 100 | 0 |
| About | 99 | 100 | 100 | 100 | 0 |
| Courses | 98 | 100 | 100 | 100 | 0 |
| Results | 98 | 100 | 100 | 100 | 0 |
| Reviews | 98 | 100 | 100 | 100 | 0 |
| Gallery | 98 | 100 | 100 | 100 | 0 |
| Admissions | 98 | 100 | 100 | 100 | 0 |
| Contact | 99 | 100 | 100 | 100 | 0 |

Desktop Home: 100 in all four categories, LCP 0.5 s, CLS 0 and TBT 0 ms. Mobile LCP ranged from 2.2 to 2.4 seconds; TBT ranged from 50 to 110 ms.

These are local lab measurements, not measurements of the private hosted URL or a guarantee for every device/network. Full reports are retained locally under qa/lh-*.html and qa/lighthouse-pages-summary.json. QA artifacts are excluded from source publishing.

## Browser and interaction checks

All eight pages were checked at 360, 768 and 1440 CSS pixels: 24 combinations passed.

- HTTP 200 for each route; one main, one H1 and one site header.
- No horizontal overflow, failed images or JavaScript runtime errors.
- Correct route metadata and canonical URLs.
- Correct WhatsApp destination and both telephone numbers.
- Mobile menus open, close with Escape and restore focus to the trigger.
- Titled Google Maps iframe contains the verified Sector 20 address.
- No obsolete V–X range, Sector 12 information or resolved classroom/batch/delivery TODOs.
- EducationalOrganization and LocalBusiness schema, without aggregateRating or Review.
- About content and direct demo links remain available without JavaScript.

The admissions guide was exercised at all three widths: empty-state validation, class and board selections, NEET enquiry, message summary, editing selections, preserving selections on return, clearing incompatible goals, resetting ICSE when changing to XI/XII, and school-only goal choices. Generated WhatsApp text preserves the requested opening and appends the selections. No message was sent. The flow does not collect personal data or display false booking confirmation.

## Visual review and refinement

Reviewed mobile, tablet and desktop screenshots. The shared Scale-inspired direction uses regular-weight Geist, navy/white surfaces, thin rules, restrained red CTAs and generous spacing. Course descriptions use open rows; the About page combines a learning sequence and school-year timeline; Results uses a large historical achievement figure; Reviews remains an honest pending-content layout; Gallery reserves varied photographic spaces; Admissions uses a compact guided form.

The first mobile review found a wrapping batch-size number. It now remains on one line. The floating WhatsApp control was reduced to a labelled icon button to cover less of the page. Header navigation collapses before it crowds the brand. The guide is placed before process notes on small screens.

The home page retains its illustrative study still life, visibly labelled as illustrative. It uses optimized WebP assets with reserved dimensions, not invented institute photography. Motion respects reduced-motion preferences and content is never hidden pending animation.

## Factual safeguards and client inputs

Latest confirmed details include VII–X all subjects, XI–XII Science, in-house IIT-JEE/NEET, 11 classrooms, batches of 15–20 (maximum 20), two tests each week, extra support lectures, daily school-exam-adapted schedules, end-of-October syllabus completion, year-round classes through final exams, stated holidays, biometric attendance, monthly parent reports, late-arrival notices, a student-only library and student recognition events.

Historical 90%+ statements explicitly cite the 2017–2022 topper boards. 2025 names and scores remain empty and labelled TODO(client). Faculty, testimonials and real photographs remain pending. Commerce remains unconfirmed, the merit concession flag is off and the establishment year is not displayed. Remaining inputs are listed in README.md and centralized in src/data/site.ts.

## Confirmed batch timings update

VII–X: 4:00–8:00 PM. XI–XII Science: 5:00–9:00 PM. The timings are centralized, shown on Home, Courses and Admissions, and included in the FAQ. Only IIT-JEE/NEET-specific timings remain pending. No business opening hours or demo slots were inferred. The production build and targeted timing/layout checks passed at 360, 768 and 1440 pixels. Lighthouse scores above are from the preceding full-site audit.
