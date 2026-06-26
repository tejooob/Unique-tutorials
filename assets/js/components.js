/* ============================================================
   Shared chrome: header, mobile drawer, floating buttons, footer.
   Injected on every page for consistency. Runs before main.js.
   ============================================================ */
(function () {
  document.documentElement.classList.add("js");

  // ---- Demo contact details (placeholder) ----
  var SITE = {
    name: "Unique Tutorials",
    tagline: "Kharghar",
    phoneDisplay: "+91 90000 00000",
    phoneHref: "tel:+919000000000",
    wa: "919000000000",
    waMsg: encodeURIComponent("Hi Unique Tutorials, I'd like to book a free demo class for my child. Please share the details."),
    email: "admissions@uniquetutorials.in",
    addressLines: ["Office No. 25, City Dream Building", "Sector 12, Kharghar, Navi Mumbai 410210"],
    hours: "Mon–Sun · 10:00 AM – 9:00 PM"
  };
  window.SITE = SITE;
  var waLink = "https://wa.me/" + SITE.wa + "?text=" + SITE.waMsg;

  var pages = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "courses.html", label: "Courses" },
    { href: "results.html", label: "Results" },
    { href: "testimonials.html", label: "Reviews" },
    { href: "gallery.html", label: "Gallery" },
    { href: "admissions.html", label: "Admissions" },
    { href: "contact.html", label: "Contact" }
  ];
  // Top-nav subset (keeps the bar uncrowded); drawer shows everything.
  var topNav = ["index.html", "about.html", "courses.html", "results.html", "gallery.html", "contact.html"];

  var path = location.pathname.split("/").pop() || "index.html";

  var ic = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.5-.44-5.18a2.79 2.79 0 0 0-1.96-1.97C18.9 4.4 12 4.4 12 4.4s-6.9 0-8.6.45a2.79 2.79 0 0 0-1.96 1.97C1 8.5 1 12 1 12s0 3.5.44 5.18a2.79 2.79 0 0 0 1.96 1.97c1.7.45 8.6.45 8.6.45s6.9 0 8.6-.45a2.79 2.79 0 0 0 1.96-1.97C23 15.5 23 12 23 12zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>'
  };

  /* ---------- Header ---------- */
  function navLinks(list, drawer) {
    return list.map(function (h) {
      var p = pages.filter(function (x) { return x.href === h; })[0];
      if (!p) return "";
      var cur = (h === path) ? ' aria-current="page"' : "";
      return '<a class="nav-link" href="' + p.href + '"' + cur + '>' + p.label + '</a>';
    }).join("");
  }

  var header =
    '<a class="skip-link" href="#main">Skip to content</a>' +
    '<header class="site-header" id="siteHeader">' +
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + SITE.name + ' home">' +
          '<span class="brand-mark">U</span>' +
          '<span class="brand-text"><span class="brand-name">' + SITE.name + '</span>' +
          '<span class="brand-sub">Kharghar</span></span>' +
        '</a>' +
        '<nav class="nav" aria-label="Primary">' + navLinks(topNav) + '</nav>' +
        '<div class="header-cta">' +
          '<a class="btn btn-ghost" href="portal.html">Student Login</a>' +
          '<a class="btn btn-primary" href="admissions.html#demo">Book Free Demo</a>' +
          '<button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</header>';

  /* ---------- Drawer ---------- */
  var drawer =
    '<div class="drawer-backdrop" id="drawerBackdrop"></div>' +
    '<aside class="drawer" id="drawer" aria-label="Mobile menu" aria-hidden="true">' +
      '<div class="drawer-top">' +
        '<a class="brand" href="index.html"><span class="brand-mark">U</span>' +
        '<span class="brand-text"><span class="brand-name">' + SITE.name + '</span></span></a>' +
        '<button class="drawer-close" id="drawerClose" aria-label="Close menu">&times;</button>' +
      '</div>' +
      navLinks(pages.map(function (p) { return p.href; }), true) +
      '<a class="nav-link" href="portal.html"' + (path === "portal.html" ? ' aria-current="page"' : "") + '>Student Login</a>' +
      '<a class="btn btn-primary btn-block" href="admissions.html#demo">Book Free Demo</a>' +
      '<a class="btn btn-whatsapp btn-block" href="' + waLink + '" target="_blank" rel="noopener">' + ic.wa + ' WhatsApp us</a>' +
      '<div class="drawer-contact">Call us<br><a href="' + SITE.phoneHref + '">' + SITE.phoneDisplay + '</a></div>' +
    '</aside>';

  /* ---------- Floating buttons ---------- */
  var floaters =
    '<div class="floaters">' +
      '<a class="float-btn float-wa" href="' + waLink + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' + ic.wa + '</a>' +
      '<a class="float-btn float-call" href="' + SITE.phoneHref + '" aria-label="Call us">' + ic.phone + '</a>' +
      '<button class="float-btn float-top" id="backToTop" aria-label="Back to top">' + ic.up + '</button>' +
    '</div>';

  /* ---------- Footer ---------- */
  var year = new Date().getFullYear();
  var footer =
    '<footer class="site-footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand" href="index.html"><span class="brand-mark">U</span>' +
            '<span class="brand-text"><span class="brand-name">' + SITE.name + '</span>' +
            '<span class="brand-sub">Kharghar</span></span></a>' +
            '<p class="footer-about">Helping students of Class 5–10 build strong foundations and score higher in school &amp; board exams, from our centre in Kharghar.</p>' +
            '<div class="footer-social">' +
              '<a href="#" aria-label="Facebook">' + ic.fb + '</a>' +
              '<a href="#" aria-label="Instagram">' + ic.ig + '</a>' +
              '<a href="#" aria-label="YouTube">' + ic.yt + '</a>' +
              '<a href="' + waLink + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ic.wa + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Explore</h4>' +
            '<ul>' +
              '<li><a href="about.html">About Us</a></li>' +
              '<li><a href="courses.html">Courses &amp; Batches</a></li>' +
              '<li><a href="results.html">Results</a></li>' +
              '<li><a href="gallery.html">Gallery</a></li>' +
              '<li><a href="testimonials.html">Reviews</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>For Students</h4>' +
            '<ul>' +
              '<li><a href="admissions.html#demo">Book Free Demo</a></li>' +
              '<li><a href="admissions.html">Admissions</a></li>' +
              '<li><a href="portal.html">Student Portal</a></li>' +
              '<li><a href="courses.html#vacation">Vacation Batches</a></li>' +
              '<li><a href="contact.html">Contact</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Reach Us</h4>' +
            '<ul class="footer-contact">' +
              '<li>' + ic.pin + '<span>' + SITE.addressLines.join("<br>") + '</span></li>' +
              '<li>' + ic.phone + '<a href="' + SITE.phoneHref + '">' + SITE.phoneDisplay + '</a></li>' +
              '<li>' + ic.mail + '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
              '<li>' + ic.clock + '<span>' + SITE.hours + '</span></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>&copy; ' + year + ' ' + SITE.name + ', Kharghar. All rights reserved.</span>' +
          '<span class="demo-note">Demo website — sample content &amp; placeholder contact details.</span>' +
        '</div>' +
      '</div>' +
    '</footer>';

  // Inject
  document.body.insertAdjacentHTML("afterbegin", header + drawer);
  document.body.insertAdjacentHTML("beforeend", floaters + footer);
})();
