/* ============================================================
   Interactions: nav, drawer, scroll header, reveals, counters,
   FAQ, gallery lightbox, forms, portal demo.
   ============================================================ */
(function () {
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Mobile drawer ---------- */
  var drawer = $("#drawer"), backdrop = $("#drawerBackdrop");
  var hamburger = $("#hamburger"), drawerClose = $("#drawerClose");
  function openDrawer() {
    drawer.classList.add("open"); backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.classList.remove("open"); backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (hamburger) hamburger.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  $$("#drawer a").forEach(function (a) { a.addEventListener("click", closeDrawer); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDrawer(); closeLightbox(); }
  });

  /* ---------- Sticky header state ---------- */
  var header = $("#siteHeader"), toTop = $("#backToTop");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-solid", y > 24);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });

  /* ---------- Scroll reveals ---------- */
  var reveals = $$(".reveal");
  if (reveals.length) {
    if (prefersReduced || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = (el.getAttribute("data-decimals") | 0);
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      var val = target * eased;
      el.textContent = val.toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }
  var counters = $$("[data-count]");
  if (counters.length) {
    if (prefersReduced || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        var d = (el.getAttribute("data-decimals") | 0);
        el.textContent = parseFloat(el.getAttribute("data-count")).toFixed(d);
      });
    } else {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { co.observe(el); });
    }
  }

  /* ---------- FAQ accordion ---------- */
  $$(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panel = btn.nextElementSibling;
      // close siblings within same faq group
      var group = btn.closest(".faq");
      if (group) {
        $$(".faq-q", group).forEach(function (other) {
          if (other !== btn) {
            other.setAttribute("aria-expanded", "false");
            other.nextElementSibling.style.maxHeight = null;
          }
        });
      }
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.style.maxHeight = expanded ? null : panel.scrollHeight + "px";
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  var gitems = $$(".gitem"); var lbIndex = 0;
  function openLightbox(i) {
    if (!lb) return;
    lbIndex = i;
    var item = gitems[i];
    var src = item.getAttribute("data-full") || (item.querySelector("img") && item.querySelector("img").src);
    var cap = item.getAttribute("data-caption") || "";
    lbImg.src = src; lbImg.alt = cap; if (lbCap) lbCap.textContent = cap;
    lb.classList.add("open"); document.body.style.overflow = "hidden";
  }
  function closeLightbox() { if (lb) { lb.classList.remove("open"); document.body.style.overflow = ""; } }
  function navLightbox(d) { openLightbox((lbIndex + d + gitems.length) % gitems.length); }
  gitems.forEach(function (item, i) { item.addEventListener("click", function () { openLightbox(i); }); });
  if (lb) {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", function () { navLightbox(-1); });
    $("#lbNext").addEventListener("click", function () { navLightbox(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "ArrowLeft") navLightbox(-1);
      if (e.key === "ArrowRight") navLightbox(1);
    });
  }

  /* ---------- Forms (demo: no backend) ---------- */
  $$("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var success = form.querySelector(".form-success");
      var fields = form.querySelector(".form-grid") || form;
      var nameInput = form.querySelector('[name="name"]');
      var who = nameInput && nameInput.value ? nameInput.value.split(" ")[0] : "there";
      if (success) {
        var msg = success.querySelector("[data-name]");
        if (msg) msg.textContent = who;
        fields.style.display = "none";
        var btn = form.querySelector('[type="submit"]');
        if (btn) btn.style.display = "none";
        success.classList.add("show");
        success.setAttribute("tabindex", "-1");
        success.focus();
        success.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }
    });
  });

  /* ---------- Student portal demo ---------- */
  var loginForm = $("#portalLogin");
  if (loginForm) {
    var loginView = $("#portalLoginView"), appView = $("#portalApp");
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      loginView.style.display = "none";
      appView.classList.add("show");
      window.scrollTo({ top: 0, behavior: "auto" });
      // animate portal stat bars
      $$("#portalApp [data-bar]").forEach(function (b) {
        var w = b.getAttribute("data-bar");
        requestAnimationFrame(function () { b.style.width = w + "%"; });
      });
    });
    var logout = $("#portalLogout");
    if (logout) logout.addEventListener("click", function () {
      appView.classList.remove("show");
      loginView.style.display = "";
      loginForm.reset();
      window.scrollTo({ top: 0, behavior: "auto" });
    });
    // portal tab nav
    $$(".portal-nav button").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-panel");
        $$(".portal-nav button").forEach(function (t) { t.classList.toggle("active", t === tab); });
        $$(".portal-panel").forEach(function (p) { p.classList.toggle("active", p.id === target); });
      });
    });
    // homework checkboxes
    $$(".hw-item").forEach(function (item) {
      item.addEventListener("click", function () { item.classList.toggle("done"); });
    });
  }
})();
