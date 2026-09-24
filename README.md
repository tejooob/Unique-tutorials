# The Unique Tutorials — Sector 20

A restrained admissions website for the Sector 20, Kharghar institute. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion. Exported as static HTML for fast hosting.

## Run locally

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Build with `npm run build`; publish the generated `out/` directory on any static host. Use `npm run preview` (or `npm start`) for a compressed production preview at http://127.0.0.1:3001. `npm run typecheck` checks TypeScript. The Node runtime must satisfy the installed Next.js release requirements (Node 20.9+).

## Content and configuration

All institute copy, verified facts, page metadata, structured data and pending client items are in `src/data/site.ts`. The `WHATSAPP_NUMBER` constant is the sole WhatsApp destination; all buttons derive from `WHATSAPP_URL`. Telephone links use the verified local contact list.

The `clientTodos.meritConcession.enabled` flag defaults to `false`. Confirm the offer, terms and eligibility before enabling. Establishment year is stored as an unconfirmed `null` and is never rendered. Commerce is not an available program. The delivery arrangements for JEE/NEET remain explicitly unconfirmed.

Do not import information from another institute with a similar name. Do not add synthetic testimonials, student results or faculty credentials. Google rating is plain text only: never add `aggregateRating` or `Review` structured data.

## Design and behavior

- Design tokens live in `src/app/globals.css`: navy `#0B2A6F`, red `#D7263D`, cool white `#F4F6FA`.
- Geist is bundled locally, optimized and preloaded through `next/font/local`. The September 2026 refinement takes inspiration from Scale’s light sans-serif typography, whitespace and restrained motion; it uses no Scale fonts or media assets.
- The server renders all factual content and native FAQ disclosures. Small client components handle mobile navigation, motion and the map.
- Scroll movement and count-up effects respect `prefers-reduced-motion`. No content relies on animation to become visible.
- The Google Map is an embedded iframe loaded after an explicit click, with a reserved frame to avoid layout shift and a direct directions link beside it.
- The hero uses an AI-generated illustrative study image, explicitly captioned, with pre-optimized 1080px and 640px WebP variants and reserved dimensions. It does not depict the institute. Campus and faculty photographs remain labeled solid-color placeholders awaiting genuine client photos. See `ASSETS.md` for provenance.
- Every TODO is centralised in the data file. Future editing should preserve factual boundaries and visibility labels until confirmed content is supplied.

## TODO(client)

1. 2025 toppers: verified names, percentages, boards, photographs and publication permissions.
2. Faculty: names, subjects, qualifications, experience, biographies and approved portraits.
3. Batch timings: current days and times for each program.
4. Fees: the current fee structure for each program.
5. Classroom count.
6. Batch sizes/capacity for each program.
7. Authentic parent/student testimonials, attribution and publication consent.
8. Approved real classroom, centre/exterior, faculty and topper-board photos (2017–2022).
9. Confirm whether Std XI–XII Commerce is offered.
10. Confirm whether JEE/NEET preparation is in-house or through a tie-up.
11. Confirm merit concession up to 20%, eligibility and terms. Flag remains off.
12. Confirm establishment year for internal records. Do not display it.

## Release checks

Review `QA_REPORT.md` for the measured production results and viewport checks. A private Sites deployment is a review preview, not a public admissions launch. Remaining client placeholders should be completed before launch to parents.
