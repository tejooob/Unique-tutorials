# Unique Tutorials — Demo Website

A demo marketing website for **Unique Tutorials**, a coaching institute in Kharghar, Navi Mumbai, helping students of **Class 5–10** excel in school and board exams (SSC / CBSE / ICSE).

Built as a fast, dependency-free **static multi-page site** with a "premium academic" look in royal blue & white.

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| About Us | `about.html` |
| Courses & Batches | `courses.html` |
| Results | `results.html` |
| Reviews & Testimonials | `testimonials.html` |
| Gallery | `gallery.html` |
| Admissions & Free Demo | `admissions.html` |
| Student Portal (demo) | `portal.html` |
| Contact | `contact.html` |

## Features

- Responsive, mobile-first design with sticky header + slide-in mobile menu
- Free-demo booking, enquiry and contact forms (client-side demo)
- Floating WhatsApp & call buttons
- Animated stat counters, scroll reveals, FAQ accordion, gallery lightbox
- **Student Portal demo** — login → dashboard with attendance, homework, notes/PDFs, test scores and announcements
- Accessible (WCAG-AA targets, keyboard support, `prefers-reduced-motion`)

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
node preview-server.cjs      # then visit http://localhost:5500
# or
npx serve .
```

## Tech

Plain HTML, CSS and vanilla JavaScript — no build step, no frameworks. Shared header/footer/widgets are injected via `assets/js/components.js`; interactions live in `assets/js/main.js`.

## Notes

All content is **placeholder demo data** — name, phone, email, stats, names, scores and reviews are samples. Update real contact details in the `SITE` object at the top of `assets/js/components.js`, and replace the photos in `assets/img/` (keeping the same filenames). Design rationale is documented in `PRODUCT.md` and `DESIGN.md`.

Imagery is representative stock from [Unsplash](https://unsplash.com) for demo purposes.
