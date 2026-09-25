# The Unique Tutorials — Sector 20

A restrained admissions website for the Sector 20, Kharghar institute. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion. Exported as static HTML for fast hosting.

## Run locally

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Build with `npm run build`; publish the generated `out/` directory on any static host. Use `npm run preview` (or `npm start`) for a compressed production preview at http://127.0.0.1:3001. `npm run typecheck` checks TypeScript. The Node runtime must satisfy the installed Next.js release requirements (Node 20.9+).

## Content and configuration

All institute copy, verified facts, page metadata, structured data and pending client items are in `src/data/site.ts`. The `WHATSAPP_NUMBER` constant is the sole WhatsApp destination; general demo links derive from `WHATSAPP_URL`. Course enquiries append the course, and the admissions guide appends the selected class, board and goal. Telephone links use the verified local contact list.

The `clientTodos.meritConcession.enabled` flag defaults to `false`. Confirm the offer, terms and eligibility before enabling. Establishment year is stored as an unconfirmed `null` and is never rendered. Commerce is not listed as an available program until confirmed. IIT-JEE and NEET preparation are confirmed as in-house. School coaching covers VII–X all subjects and XI–XII Science.

Do not import information from another institute with a similar name. Do not add synthetic testimonials, student results or faculty credentials. Google rating is plain text only: never add `aggregateRating` or `Review` structured data.

## Design and behavior

- Design tokens live in `src/app/globals.css`: navy `#0B2A6F`, red `#D7263D`, cool white `#F4F6FA`.
- Geist is bundled locally, optimized and preloaded through `next/font/local`. The September 2026 refinement takes inspiration from Scale’s light sans-serif typography, whitespace and restrained motion; it uses no Scale fonts or media assets.
- The server renders all factual content and native FAQ disclosures. Small client components handle mobile navigation, motion, the map and the guided admissions enquiry.
- Scroll movement and count-up effects respect `prefers-reduced-motion`. No content relies on animation to become visible.
- The Google Map is an embedded iframe loaded after an explicit click, with a reserved frame to avoid layout shift and a direct directions link beside it.
- The hero uses an AI-generated illustrative study image, explicitly captioned, with pre-optimized 1080px and 640px WebP variants and reserved dimensions. It does not depict the institute. Campus and faculty photographs remain labeled solid-color placeholders awaiting genuine client photos. See `ASSETS.md` for provenance.
- Every TODO is centralised in the data file. Future editing should preserve factual boundaries and visibility labels until confirmed content is supplied.

## Pages and admissions

Eight static routes: Home, About, Courses, Results, Reviews, Gallery, Admissions and Contact. Page-specific metadata, all content and the remaining client inputs are centralized in the data file. Every page includes a free-demo CTA.

The admissions guide collects a class, board and study goal, shows an editable summary and opens a WhatsApp draft. It does not collect personal information, send a message automatically or claim a confirmed booking. Goals depend on the class; incompatible goals and ICSE selections are reset when moving to XI–XII. ISC coverage is not assumed. Contact links still work without JavaScript.

Confirmed on 25 September 2026: 11 classrooms, batches of 15–20 (maximum 20), two tests weekly, extra support lectures, daily school-exam-dependent grouping, syllabus completion by the end of October, classes through final exams, 15-day summer and one-week Diwali holidays, biometric arrival/departure records shared monthly, WhatsApp group late notices, student-only library, monthly test reports, January Annual Day and prizes, and monthly student recognition.

## TODO(client)

1. 2025 toppers: verified names, percentages, boards, photographs and publication permissions.
2. Faculty: names, subjects, qualifications, experience and approved portraits.
3. IIT-JEE and NEET batch timings. School schedules are confirmed: VII–X, 4:00–8:00 PM; XI–XII Science, 5:00–9:00 PM.
4. Fees: the current fee structure for each program.
5. Authentic parent/student testimonials, attribution and publication consent.
6. Approved real classroom, centre/exterior, library, faculty, topper-board (2017–2022), Annual Day and extracurricular photos, with permissions.
7. Confirm whether Std XI–XII Commerce is offered.
8. Confirm merit concession up to 20%, eligibility and terms. Flag remains off.
9. Confirm establishment year for internal records. Do not display it.

## Release checks

Review `QA_REPORT.md` for the measured production results and viewport checks. A private Sites deployment is a review preview, not a public admissions launch. Remaining client placeholders should be completed before launch to parents.
