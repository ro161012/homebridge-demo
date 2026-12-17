/*
  HomeBridge — scroll effects pack
  Header scrolled state, back-to-top control with progress ring, and
  scroll-revealed heading underlines. Load after portal.js. No pinned
  process/proof elements are touched and no existing scroll handlers are replaced.
*/
(function () {
  "use strict";

  var HEADING_SEL = ".faq-main h2,.browse-title h1,.list-hero h1,.matcher-copy h2,.aside-card h2,.site-footer .footer-col h3";
  var HEADER_AT = 24;
  var TOP_AT = 600;
  var RING_R = 21;
  var RING_C = 2 * Math.PI * RING_R;

  var root = document.documentElement;
  var header = null;
  var btn = null;
  var headingObserver = null;
  var motionMQ = null;
  var bodyObserver = null;
  var ticking = false;
  var mounted = false;
  var lastOn = null;
  var lastScrolled = null;

  function prefersReduced() {
    try { return !!(motionMQ ? motionMQ.matches : (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)); }
    catch (e) { return false; }
  }

  function pageY() {
    return window.pageYOffset || (document.scrollingElement && document.scrollingElement.scrollTop) || root.scrollTop || 0;
  }

  function maxScroll() {
    var se = document.scrollingElement || root;
    return Math.max(0, se.scrollHeight - window.innerHeight);
  }

  function isScrollable() {
    if (document.querySelector(".site-header")) return true;
    var se = document.scrollingElement || root;
    if (!se) return false;
    var overflow = "";
    try { overflow = window.getComputedStyle(document.body).overflowY; } catch (e) {}
    if (overflow === "hidden" || overflow === "clip") return false;
    return se.scrollHeight > window.innerHeight * 1.5;
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    if (window.requestAnimationFrame) window.requestAnimationFrame(update);
    else window.setTimeout(update, 16);
  }

  function onTopClick() {
    var behavior = prefersReduced() ? "auto" : "smooth";
    try {
      window.scrollTo({ top: 0, left: 0, behavior: behavior });
    } catch (e) {
      window.scrollTo(0, 0);
    }
    requestUpdate();
  }

  function makeButton() {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hb-top-btn";
    b.setAttribute("aria-label", "Back to top");
    b.setAttribute("aria-hidden", "true");
    b.tabIndex = -1;
    b.innerHTML =
      '<svg class="hb-top-ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
        '<circle class="hb-top-track" cx="24" cy="24" r="21"></circle>' +
        '<circle class="hb-top-prog" cx="24" cy="24" r="21"></circle>' +
      '</svg>' +
      '<svg class="hb-top-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>' +
      '</svg>';
    b.addEventListener("click", onTopClick);
    return b;
  }

  function markDrawn(el) {
    if (el && !el.classList.contains("hb-drawn")) el.classList.add("hb-drawn");
  }

  function markAllDrawn() {
    var els = document.querySelectorAll(HEADING_SEL);
    for (var i = 0; i < els.length; i++) {
      if (headingObserver) headingObserver.unobserve(els[i]);
      markDrawn(els[i]);
    }
  }

  function observeHeadings() {
    var els = document.querySelectorAll(HEADING_SEL);
    if (!els.length) return;
    if (prefersReduced() || !("IntersectionObserver" in window)) {
      markAllDrawn();
      return;
    }
    if (!headingObserver) {
      headingObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i];
          if (!entry.isIntersecting) continue;
          markDrawn(entry.target);
          headingObserver.unobserve(entry.target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    for (var j = 0; j < els.length; j++) {
      if (!els[j].classList.contains("hb-drawn")) headingObserver.observe(els[j]);
    }
  }

  function ensureMounted() {
    if (mounted) return true;
    if (!isScrollable()) return false;
    mounted = true;
    root.classList.add("hb-scroll-on");
    header = document.querySelector(".site-header");
    if (!document.querySelector(".hb-top-btn")) {
      btn = makeButton();
      document.body.appendChild(btn);
    } else {
      btn = document.querySelector(".hb-top-btn");
    }
    observeHeadings();
    return true;
  }

  /* Hide the circular control while a pinned process/proof stage fills the view.
     Those stages place their own actions near the lower right corner, so the fixed
     button would otherwise overlap them on tablets and phones. */
  function pinnedStageActive() {
    if (prefersReduced()) return false;
    var ids = ["processStage", "proofStage"];
    var headerH = 0;
    if (header) {
      try { headerH = header.getBoundingClientRect().height || 0; } catch (e) { headerH = 0; }
    }
    for (var i = 0; i < ids.length; i++) {
      var stage = document.getElementById(ids[i]);
      if (!stage) continue;
      var cs = null;
      try { cs = window.getComputedStyle(stage); } catch (e) { cs = null; }
      if (!cs || cs.position !== "sticky") continue;
      var r = stage.getBoundingClientRect();
      if (r.height > window.innerHeight * 0.5 && Math.abs(r.top - headerH) <= 6) return true;
    }
    return false;
  }

  /* Keep the fixed control from covering card buttons on small screens. */
  function coversCardAction() {
    if (!btn) return false;
    var br = btn.getBoundingClientRect();
    if (br.width < 2 || br.height < 2) return false;
    var x1 = br.left - 10, x2 = br.right + 10, y1 = br.top - 10, y2 = br.bottom + 10;
    var links = document.querySelectorAll(".listing-actions .tour-link, .listing-actions .card-more");
    for (var i = 0; i < links.length; i++) {
      var r = links[i].getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.right > x1 && r.left < x2 && r.bottom > y1 && r.top < y2) return true;
    }
    return false;
  }

  function update() {
    ticking = false;
    if (!mounted) return;

    var y = pageY();

    if (header) {
      var scrolled = y > HEADER_AT;
      if (scrolled !== lastScrolled) {
        header.classList.toggle("hb-scrolled", scrolled);
        lastScrolled = scrolled;
      }
    }

    if (btn) {
      var max = maxScroll();
      var modalOpen = !!(document.body && document.body.classList.contains("modal-open"));
      var baseOn = y > TOP_AT && !modalOpen && max > 600;
      var on = baseOn && !pinnedStageActive() && !coversCardAction();
      if (on !== lastOn) {
        lastOn = on;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-hidden", on ? "false" : "true");
        btn.tabIndex = on ? 0 : -1;
        if (!on && document.activeElement === btn) btn.blur();
      }
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      btn.style.setProperty("--hb-scroll-p", p.toFixed(4));
      btn.style.setProperty("--hb-ring-offset", (RING_C * (1 - p)).toFixed(2));
    }
  }

  function onMotionChange() {
    if (prefersReduced()) markAllDrawn();
    requestUpdate();
  }

  function bind() {
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("load", requestUpdate);
    window.addEventListener("pageshow", requestUpdate);
    window.addEventListener("hashchange", function () {
      requestUpdate();
      window.setTimeout(requestUpdate, 80);
    }, { passive: true });
    document.addEventListener("hb:viewchange", function () {
      observeHeadings();
      requestUpdate();
      window.setTimeout(requestUpdate, 180);
    });
    document.addEventListener("hb:gridrender", function () {
      requestUpdate();
      window.setTimeout(requestUpdate, 180);
    });

    if (document.body && "MutationObserver" in window) {
      bodyObserver = new MutationObserver(requestUpdate);
      bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    if (window.matchMedia) {
      motionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (motionMQ.addEventListener) motionMQ.addEventListener("change", onMotionChange);
      else if (motionMQ.addListener) motionMQ.addListener(onMotionChange);
    }
  }

  function boot() {
    if (!document.body) return;
    if (!ensureMounted()) return;
    bind();
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
