/* HomeBridge portal — runtime motion layer (independent of portal.js) */
(function () {
  "use strict";

  if (window.__hbPortalMotionLoaded) return;
  window.__hbPortalMotionLoaded = true;

  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var lastPlayed = new WeakMap();
  var wordsObserver = null;
  var softObserver = null;
  var accentObserver = null;
  var viewEventBound = false;
  var parallaxBound = false;
  var parallaxRequest = null;
  /* motion-transition.js already reveals .browse-head, .list-hero-grid > * and
     .hero-copy > *; keep these selectors for non-overlapping depth only. */
  var VIEW_SELECTORS = [".browse-stats > div", ".matcher-copy > *"];
  var ACCENT_SELECTOR = ".eyebrow, .contact-card, .matcher";
  function transitionHandlesViews() {
    return !!(window.HBTransition && typeof window.HBTransition.revealView === "function");
  }

  function prefersReduced() { return !!(mqReduce && mqReduce.matches); }
  function isFinePointer() { return !!(mqFine && mqFine.matches); }
  function canAnimate() {
    return !prefersReduced() && typeof Element !== "undefined" &&
      Element.prototype && typeof Element.prototype.animate === "function";
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function nowMs() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function safeAnimate(el, frames, opts) {
    if (!el || !canAnimate()) return null;
    try { return el.animate(frames, opts); } catch (err) { return null; }
  }
  function isPinned(el) {
    return !!(el && el.closest && el.closest(".process-jack, .proof-jack"));
  }
  function playEnter(el, distance, duration, delay) {
    if (!el || !canAnimate() || isPinned(el)) return;
    var t = nowMs();
    var prev = lastPlayed.get(el);
    if (prev !== undefined && t - prev < 260) return;
    lastPlayed.set(el, t);
    var dur = duration;
    if (el.hasAttribute("data-reveal") && !el.classList.contains("is-in")) dur = Math.max(dur, 760);
    safeAnimate(el, [
      { opacity: 0, transform: "translateY(" + distance + "px)" },
      { opacity: 1, transform: "translateY(0px)" }
    ], { duration: dur, delay: delay, easing: EASE, fill: "backwards" });
  }

  /* 1. Pointer-driven CSS variables for card / panel tilt and spotlight */
  function initPointerVars() {
    if (!isFinePointer()) return;
    $$(".hero-plate, .hero-photo, .contact-card, .form-shell, .matcher-copy, .search-form").forEach(function (el) {
      if (el.dataset.hbPointer === "1") return;
      el.dataset.hbPointer = "1";
      var raf = 0;
      var last = null;
      function apply() {
        raf = 0;
        if (!last || !isFinePointer() || prefersReduced()) return;
        var rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = Math.max(0, Math.min(1, (last.clientX - rect.left) / rect.width));
        var y = Math.max(0, Math.min(1, (last.clientY - rect.top) / rect.height));
        el.style.setProperty("--hb-mx", (x * 2 - 1).toFixed(3));
        el.style.setProperty("--hb-my", (y * 2 - 1).toFixed(3));
        el.style.setProperty("--hb-px", (x * 100).toFixed(2) + "%");
        el.style.setProperty("--hb-py", (y * 100).toFixed(2) + "%");
      }
      el.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch" || !isFinePointer() || prefersReduced()) return;
        last = e;
        if (!raf) raf = window.requestAnimationFrame(apply);
      }, { passive: true });
      function reset() {
        last = null;
        if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
        el.style.setProperty("--hb-mx", "0");
        el.style.setProperty("--hb-my", "0");
        el.style.setProperty("--hb-px", "50%");
        el.style.setProperty("--hb-py", "50%");
      }
      el.addEventListener("pointerleave", reset, { passive: true });
      el.addEventListener("pointercancel", reset, { passive: true });
    });
  }

  /* 2. Heading word split + staggered WAAPI entrance (skipped in reduced motion) */
  function splitWords(root) {
    if (root.dataset.hbSplit === "1") return $$(".hb-word", root);
    if (root.querySelector && root.querySelector(".hb-word")) {
      root.dataset.hbSplit = "1";
      return $$(".hb-word", root);
    }
    var words = [];
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var text = child.nodeValue || "";
          if (!text.trim()) return;
          var frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var span = document.createElement("span");
            span.className = "hb-word";
            span.textContent = part;
            span.style.display = "inline-block";
            frag.appendChild(span);
            words.push(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          var tag = child.tagName;
          if (tag === "BR" || tag === "SCRIPT" || tag === "STYLE" || tag === "SVG") return;
          /* Keep <em> atomic: its gradient uses background-clip:text, which can
             disappear if its text is split into inline-block children. */
          if (tag === "EM") {
            if (!child.classList.contains("hb-word")) {
              child.classList.add("hb-word", "hb-word--em");
              child.style.display = "inline-block";
              words.push(child);
            }
            return;
          }
          walk(child);
        }
      });
    }
    walk(root);
    root.dataset.hbSplit = "1";
    return words;
  }
  function playWords(root) {
    if (!root || root.dataset.hbWordsDone === "1" || !canAnimate()) return;
    var words = splitWords(root);
    root.dataset.hbWordsDone = "1";
    words.forEach(function (word, i) {
      safeAnimate(word, [
        { opacity: 0, transform: "translateY(0.35em)", filter: "blur(6px)" },
        { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }
      ], { duration: 480, delay: Math.min(i * 26, 320), easing: EASE, fill: "backwards" });
    });
  }
  function initWords() {
    if (!canAnimate()) return;
    var roots = $$(".hero-title, .browse-title h1, .list-hero h1").filter(function (el) {
      return el.dataset.hbWordsDone !== "1";
    });
    if (!roots.length) return;
    if (!("IntersectionObserver" in window)) { roots.forEach(playWords); return; }
    if (!wordsObserver) wordsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        wordsObserver.unobserve(entry.target);
        playWords(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    roots.forEach(function (el) { wordsObserver.observe(el); });
  }

  /* 3. Subtle child entrance for hero actions, promises and quick searches */
  function animateSoftGroup(group) {
    if (!group || group.dataset.hbSoftDone === "1" || !canAnimate()) return;
    group.dataset.hbSoftDone = "1";
    var kids = Array.prototype.filter.call(group.children, function (c) { return c.nodeType === 1; }).slice(0, 8);
    kids.forEach(function (child, i) {
      safeAnimate(child, [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0px)" }
      ], { duration: 420, delay: Math.min(i * 40, 280), easing: EASE, fill: "backwards" });
    });
  }
  function initSoftReveals() {
    if (!canAnimate()) return;
    var groups = $$(".hero-caption-actions, .hero-promises, .search-quick").filter(function (g) {
      return g.dataset.hbSoftDone !== "1";
    });
    if (!groups.length) return;
    if (!("IntersectionObserver" in window)) { groups.forEach(animateSoftGroup); return; }
    if (!softObserver) softObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        softObserver.unobserve(entry.target);
        animateSoftGroup(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    groups.forEach(function (g) { softObserver.observe(g); });
  }

  /* 4. Mobile nav stagger when .is-open is added */
  function initNavAnim() {
    var nav = $("#siteNav");
    if (!nav || nav.dataset.hbNavObs === "1" || !("MutationObserver" in window)) return;
    nav.dataset.hbNavObs = "1";
    var wasOpen = nav.classList.contains("is-open");
    new MutationObserver(function () {
      var open = nav.classList.contains("is-open");
      if (open && !wasOpen && canAnimate()) {
        Array.prototype.forEach.call(nav.children, function (child, i) {
          if (child.nodeType !== 1) return;
          safeAnimate(child, [
            { opacity: 0, transform: "translateY(-8px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ], { duration: 260, delay: Math.min(i * 38, 220), easing: EASE, fill: "backwards" });
        });
      }
      wasOpen = open;
    }).observe(nav, { attributes: true, attributeFilter: ["class"] });
  }

  /* 5. View change motion (section hidden observer + hb:viewchange event) */
  function animateView(section) {
    if (!section || section.hidden || !canAnimate()) return;
    var found = [];
    var selectors = VIEW_SELECTORS.slice();
    if (!transitionHandlesViews()) selectors.push(".list-hero-grid > *");
    selectors.forEach(function (sel) {
      Array.prototype.forEach.call(section.querySelectorAll(sel), function (el) {
        if (isPinned(el) || found.indexOf(el) !== -1) return;
        /* Skip elements already owned by portal.js reveal CSS or other motion modules. */
        if (el.closest && el.closest("[data-reveal]")) return;
        found.push(el);
      });
    });
    found.slice(0, 14).forEach(function (el, i) {
      playEnter(el, 10, 420, Math.min(i * 30, 210));
    });
  }
  function observeSections() {
    if (!("MutationObserver" in window)) return;
    $$("section[data-section]").forEach(function (section) {
      if (section.dataset.hbViewObs === "1") return;
      section.dataset.hbViewObs = "1";
      new MutationObserver(function () {
        if (!section.hidden) animateView(section);
      }).observe(section, { attributes: true, attributeFilter: ["hidden"] });
    });
  }
  function headerTargets(section) {
    /* motion-transition.js handles the top-level view intros when present. */
    if (transitionHandlesViews()) return [];
    var view = section.dataset.section;
    var sel = view === "how" ? ".hero-copy" : view === "browse" ? ".browse-head > *" : view === "list" ? ".list-hero-grid > *" : "";
    if (!sel) return [];
    return Array.prototype.filter.call(section.querySelectorAll(sel), function (el) {
      return !isPinned(el) && !(el.closest && el.closest("[data-reveal]"));
    });
  }
  function initViewEvents() {
    if (viewEventBound) return;
    viewEventBound = true;
    document.addEventListener("hb:viewchange", function (event) {
      if (!canAnimate()) return;
      var detail = (event && event.detail) || {};
      var view = detail.view || detail.section || "";
      var section = null;
      if (view) {
        var safeView = String(view).replace(/[^a-z0-9_-]/gi, "");
        if (safeView) section = document.querySelector('section[data-section="' + safeView + '"]');
      }
      if (!section) section = document.querySelector("section[data-section]:not([hidden])");
      if (!section || section.hidden) return;
      headerTargets(section).slice(0, 8).forEach(function (el, i) {
        playEnter(el, 10, 380, Math.min(i * 40, 160));
      });
    });
  }

  /* 6. Theme toggle icon spin + short theme-swap hook class */
  function initThemeFx() {
    var btn = $("#themeToggle");
    if (!btn || btn.dataset.hbThemeFx === "1") return;
    btn.dataset.hbThemeFx = "1";
    var timer = 0;
    btn.addEventListener("click", function () {
      if (prefersReduced()) return;
      document.documentElement.classList.add("hb-theme-swap");
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        document.documentElement.classList.remove("hb-theme-swap");
      }, 580);
      $$("svg", btn).forEach(function (icon, i) {
        safeAnimate(icon, [
          { transform: "rotate(-90deg) scale(.65)", opacity: 0.35 },
          { transform: "rotate(0deg) scale(1)", opacity: 1 }
        ], { duration: 420, delay: i * 35, easing: EASE, fill: "backwards" });
      });
    }, { passive: true });
  }

  /* 7. Eyebrow / heading / dark panel accent line draw on first reveal */
  function addAccentLine(host) {
    if (!host || host.dataset.hbAccent === "1" || isPinned(host) || !canAnimate()) return;
    host.dataset.hbAccent = "1";
    var pos = window.getComputedStyle ? window.getComputedStyle(host).position : "static";
    if (pos === "static") host.style.position = "relative";
    /* Use <i>, not <span>: .eyebrow > span + span::before injects a slash glyph. */
    var line = document.createElement("i");
    line.className = "hb-accent-line";
    line.setAttribute("aria-hidden", "true");
    var isEyebrow = host.classList.contains("eyebrow");
    var isDark = host.classList.contains("contact-card") || host.classList.contains("matcher");
    line.style.position = "absolute";
    line.style.left = "0";
    line.style.bottom = isEyebrow ? "-6px" : "0px";
    line.style.width = isEyebrow ? "52px" : "76px";
    line.style.maxWidth = "38%";
    line.style.height = "2px";
    line.style.borderRadius = "2px";
    line.style.background = isDark ? "var(--sky, #9ec8ff)" : isEyebrow ? "currentColor" : "var(--blue, currentColor)";
    line.style.transformOrigin = "left center";
    line.style.transform = "scaleX(0)";
    line.style.opacity = "0";
    line.style.pointerEvents = "none";
    line.style.zIndex = "1";
    host.appendChild(line);
    var anim = safeAnimate(line, [
      { transform: "scaleX(0)", opacity: 0 },
      { transform: "scaleX(1)", opacity: 0.85 }
    ], { duration: 700, delay: 80, easing: EASE, fill: "both" });
    if (!anim) {
      line.style.transform = "scaleX(1)";
      line.style.opacity = "0.85";
    }
  }
  function initAccents() {
    if (!canAnimate()) return;
    var hosts = $$(ACCENT_SELECTOR).filter(function (el) {
      return !isPinned(el) && el.dataset.hbAccent !== "1" && el.dataset.hbAccentObs !== "1";
    });
    if (!hosts.length) return;
    if (!("IntersectionObserver" in window)) { hosts.forEach(addAccentLine); return; }
    if (!accentObserver) accentObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        accentObserver.unobserve(entry.target);
        addAccentLine(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -4% 0px" });
    hosts.forEach(function (el) {
      el.dataset.hbAccentObs = "1";
      accentObserver.observe(el);
    });
  }

  /* 9. Subtle scroll parallax on the hero caption + index tag only */
  function initHeroParallax() {
    if (parallaxBound) return;
    var caption = $(".hero-caption");
    /* .hero-plate-index is owned by motion-portal.css (hbPBadgeFloat infinite
       transform animation), so inline parallax there would be ignored/conflict. */
    if (!caption) return;
    if (prefersReduced() || !isFinePointer()) return;
    parallaxBound = true;
    var how = $("#view-how");
    var ticking = false;
    function frame() {
      ticking = false;
      if (prefersReduced() || !isFinePointer() || (how && how.hidden)) {
        caption.style.transform = "";
        return;
      }
      var top = window.pageYOffset || document.documentElement.scrollTop || 0;
      var p = Math.max(0, Math.min(1, top / Math.max(1, window.innerHeight * 0.78)));
      caption.style.transform = p > 0.002 ? "translate3d(0," + (p * 10).toFixed(2) + "px,0)" : "";
    }
    function request() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(frame);
    }
    parallaxRequest = request;
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    window.addEventListener("hashchange", request, { passive: true });
    request();
  }

  function initAll() {
    initPointerVars();
    initWords();
    initSoftReveals();
    initNavAnim();
    observeSections();
    initViewEvents();
    initThemeFx();
    initAccents();
    initHeroParallax();
  }
  function boot() {
    initAll();
    window.HBPortalMotion = { refresh: initAll };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
