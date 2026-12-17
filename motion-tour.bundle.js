/* Shared HomeBridge motion core.
   API: window.HBMotion = { reduce, finePointer, ready, observe, refresh, pulse }.
   Reveals [data-anim] and .hb-stagger groups without touching pinned
   scroll-jacked regions. Every effect is opt-in via classes/data attributes. */
(function () {
  "use strict";
  if (window.HBMotion) return;

  var rootEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;

  // Never move or hide anything inside these: their geometry drives scroll-jacking.
  var PINNED_SEL = ".process-jack, .proof-jack, #processStage, #proofStage, .proof-track, .process-body";
  var RIPPLE_SEL = "button:not(:disabled):not(.nav-toggle), .btn, [role='button'], .st-card, .st-preset, summary";
  var MAGNET_SEL = "[data-magnetic], .btn-primary, .header-book, .footer-cta, .st-btn-accent, .tour-book, .play-btn";
  var MAG_MAX = 5;
  // Use the individual `translate` property so magnetic pull composes with
  // existing CSS/WAAPI transforms instead of overwriting them.
  var supportsTranslate = !!(rootEl && rootEl.style && ("translate" in rootEl.style));

  var io = null;
  var mutationObserver = null;
  var queued = new Set();
  var queueRaf = 0;

  function reduceNow() {
    return !!(mqReduce && mqReduce.matches);
  }
  function fineNow() {
    return !!(mqFine && mqFine.matches);
  }
  function ready(fn) {
    if (typeof fn !== "function") return;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function isPinned(el) {
    try {
      return !!(el && el.closest && el.closest(PINNED_SEL));
    } catch (e) {
      return false;
    }
  }
  function isSvgEl(el) {
    return !!(el && (el.ownerSVGElement || (window.SVGElement && el instanceof SVGElement)));
  }

  /* ---------------- reveal ---------------- */
  function readMs(el, name, fallback, min, max) {
    var raw = el.getAttribute(name);
    if (raw == null || raw === "") return fallback;
    var n = Number(raw);
    if (!isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function markIn(el) {
    el.classList.add("hb-in");
  }

  function armReveal(el, instant) {
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute("data-hb-armed") === "1") return;
    if (isPinned(el)) return;
    el.setAttribute("data-hb-armed", "1");
    el.classList.add("hb-armed");

    var delay = readMs(el, "data-anim-delay", 0, 0, 4000);
    var dur = readMs(el, "data-anim-duration", 720, 120, 2400);
    if (delay) el.style.setProperty("--hb-delay", delay + "ms");
    if (el.hasAttribute("data-anim-duration")) el.style.setProperty("--hb-dur", dur + "ms");

    if (instant || reduceNow() || !io) {
      markIn(el);
      return;
    }
    io.observe(el);
  }

  function armStagger(el, instant) {
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute("data-hb-stagger") === "1") return;
    if (isPinned(el)) return;
    el.setAttribute("data-hb-stagger", "1");
    el.classList.add("hb-stagger-on");

    var children = el.children;
    for (var i = 0, k = 0; i < children.length; i++) {
      var child = children[i];
      var tag = child.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "TEMPLATE") continue;
      child.style.setProperty("--hb-i", String(k));
      k++;
    }
    var delay = readMs(el, "data-anim-delay", 0, 0, 4000);
    if (delay) el.style.setProperty("--hb-delay", delay + "ms");

    if (instant || reduceNow() || !io) {
      markIn(el);
      return;
    }
    io.observe(el);
  }

  function refresh(root) {
    var scope = root || document;
    if (!scope) return;
    if (scope.nodeType === 1 && scope.getAttribute) {
      if (isPinned(scope)) return;
      var tagName = scope.tagName;
      if (tagName !== "SCRIPT" && tagName !== "STYLE" && tagName !== "LINK") {
        if (scope.classList && scope.classList.contains("hb-stagger")) armStagger(scope);
        else if (scope.hasAttribute("data-anim")) armReveal(scope);
      }
    }
    if (!scope.querySelectorAll) return;

    var staggers = scope.querySelectorAll(".hb-stagger");
    for (var i = 0; i < staggers.length; i++) armStagger(staggers[i]);

    var reveals = scope.querySelectorAll("[data-anim]");
    for (var j = 0; j < reveals.length; j++) {
      if (reveals[j].classList && reveals[j].classList.contains("hb-stagger")) continue;
      armReveal(reveals[j]);
    }
  }

  function revealAllPending() {
    var pending = document.querySelectorAll("[data-hb-armed='1']:not(.hb-in), [data-hb-stagger='1']:not(.hb-in)");
    for (var i = 0; i < pending.length; i++) markIn(pending[i]);
    if (io) {
      try { io.disconnect(); } catch (e) {}
      io = null;
    }
  }

  function revealInView() {
    if (!document.querySelectorAll) return;
    var pending = document.querySelectorAll("[data-hb-armed='1']:not(.hb-in), [data-hb-stagger='1']:not(.hb-in)");
    var vh = window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 0;
    for (var i = 0; i < pending.length; i++) {
      var el = pending[i];
      if (!el.getBoundingClientRect) { markIn(el); continue; }
      var r = el.getBoundingClientRect();
      if (r.width < 1 && r.height < 1) continue;
      if (r.top < vh * 0.98 && r.bottom > 0) markIn(el);
    }
  }

  function setupObserver() {
    if (!("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (!entry.isIntersecting) continue;
        markIn(entry.target);
        try { io.unobserve(entry.target); } catch (e) {}
      }
    }, { root: null, rootMargin: "0px 0px -4% 0px", threshold: 0.01 });
  }

  /* ---------------- mutation refresh ---------------- */
  function queueNode(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.classList && (node.classList.contains("hb-ripple") || node.classList.contains("hb-armed"))) return;
    queued.add(node);
    if (queueRaf) return;
    queueRaf = requestAnimationFrame(function () {
      queueRaf = 0;
      var nodes = Array.from(queued);
      queued.clear();
      for (var i = 0; i < nodes.length; i++) {
        try { refresh(nodes[i]); } catch (e) { /* never break the page for motion */ }
      }
    });
  }
  function startMutationObserver() {
    if (!("MutationObserver" in window) || !document.body) return;
    mutationObserver = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (!node || node.nodeType !== 1) continue;
          if (node.classList && node.classList.contains("hb-ripple")) continue;
          if (node.hasAttribute("data-anim") || (node.classList && node.classList.contains("hb-stagger")) ||
              (node.querySelector && node.querySelector("[data-anim], .hb-stagger"))) {
            queueNode(node);
          }
        }
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------------- ripple ---------------- */
  function spawnRipple(host, clientX, clientY) {
    if (!host || !host.getBoundingClientRect) return;
    var rect = host.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    // Add positioning/clipping classes only for the life of the ripple so
    // focus rings, shadows and dropdowns are not clipped permanently.
    var addedPos = false, addedClip = false;
    var pos = window.getComputedStyle ? window.getComputedStyle(host).position : "static";
    if (pos === "static" && !host.classList.contains("hb-ripple-host")) {
      host.classList.add("hb-ripple-host");
      addedPos = true;
    }
    if (!host.classList.contains("hb-ripple-clip")) {
      host.classList.add("hb-ripple-clip");
      addedClip = true;
    }
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      x = rect.width / 2;
      y = rect.height / 2;
    }
    var radius = Math.ceil(Math.sqrt(Math.pow(Math.max(x, rect.width - x), 2) + Math.pow(Math.max(y, rect.height - y), 2)));
    if (!isFinite(radius) || radius < 1) radius = 40;
    radius = Math.min(radius, 900);

    var span = document.createElement("span");
    span.className = "hb-ripple";
    span.setAttribute("aria-hidden", "true");
    span.style.setProperty("--hb-x", x.toFixed(1) + "px");
    span.style.setProperty("--hb-y", y.toFixed(1) + "px");
    span.style.setProperty("--hb-r", radius + "px");

    var removed = false;
    function remove() {
      if (removed) return;
      removed = true;
      if (span.parentNode) span.parentNode.removeChild(span);
      var stillActive = false;
      for (var i = 0; i < host.children.length; i++) {
        var child = host.children[i];
        if (child.classList && child.classList.contains("hb-ripple")) { stillActive = true; break; }
      }
      if (!stillActive) {
        if (addedClip) host.classList.remove("hb-ripple-clip");
        if (addedPos) host.classList.remove("hb-ripple-host");
      }
    }
    span.addEventListener("animationend", remove, { once: true });
    setTimeout(remove, 900);
    host.appendChild(span);
  }

  function onPointerDown(e) {
    if (reduceNow()) return;
    if (e.pointerType === "mouse" && typeof e.button === "number" && e.button !== 0) return;
    var target = e.target;
    if (!target || !target.closest) return;
    var host = target.closest(RIPPLE_SEL);
    if (!host || isSvgEl(host) || host.closest("svg") && !host.closest("button")) return;
    if (host.closest(".nav-toggle")) return;
    if (host.disabled) return;
    if (host.getAttribute("aria-disabled") === "true") return;
    try { if (host.matches(":disabled")) return; } catch (err) {}
    spawnRipple(host, e.clientX, e.clientY);
  }

  /* ---------------- magnetic hover ---------------- */
  var magEl = null;
  var magHover = false;
  var magCur = { x: 0, y: 0 };
  var magTarget = { x: 0, y: 0 };
  var magRaf = 0;

  function clearMag() {
    if (magEl && magEl.style) {
      if (supportsTranslate) magEl.style.translate = "";
    }
    magEl = null;
    magHover = false;
    magCur.x = magCur.y = 0;
    magTarget.x = magTarget.y = 0;
    if (magRaf) { cancelAnimationFrame(magRaf); magRaf = 0; }
  }
  function startMag() {
    if (!magRaf) magRaf = requestAnimationFrame(magTick);
  }
  function magTick() {
    magRaf = 0;
    if (!magEl) return;
    magCur.x += (magTarget.x - magCur.x) * 0.2;
    magCur.y += (magTarget.y - magCur.y) * 0.2;
    var dx = magTarget.x - magCur.x;
    var dy = magTarget.y - magCur.y;
    var done = Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05;
    if (done && !magHover) {
      clearMag();
      return;
    }
    magEl.style.translate = magCur.x.toFixed(2) + "px " + magCur.y.toFixed(2) + "px";
    if (!done) startMag();
  }
  function onPointerMove(e) {
    if (!supportsTranslate || !fineNow() || reduceNow() || e.pointerType === "touch") {
      if (magEl) clearMag();
      return;
    }
    var target = e.target;
    var el = target && target.closest ? target.closest(MAGNET_SEL) : null;
    if (el && (isPinned(el) || el.disabled || el.getAttribute("aria-disabled") === "true" || (el.closest && el.closest("svg")))) {
      el = null;
    }
    if (el !== magEl) {
      if (magEl) clearMag();
      if (!el) return;
      magEl = el;
      magHover = true;
      magCur.x = 0;
      magCur.y = 0;
      magTarget.x = 0;
      magTarget.y = 0;
    }
    if (!magEl) return;
    magHover = true;
    var r = magEl.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    var nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    var ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    nx = Math.max(-1, Math.min(1, nx));
    ny = Math.max(-1, Math.min(1, ny));
    magTarget.x = nx * MAG_MAX;
    magTarget.y = ny * MAG_MAX;
    startMag();
  }
  function onPointerGone() {
    if (!magEl) return;
    magHover = false;
    magTarget.x = 0;
    magTarget.y = 0;
    if (reduceNow() || !fineNow()) clearMag();
    else startMag();
  }

  /* ---------------- pulse helper ---------------- */
  function pulse(el) {
    if (!el || !el.classList || reduceNow()) return;
    if (typeof el.animate === "function") {
      try {
        el.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
          { duration: 360, easing: "cubic-bezier(.2,.7,.2,1)" }
        );
        return;
      } catch (e) {}
    }
    el.classList.remove("hb-pulse");
    void el.offsetWidth;
    el.classList.add("hb-pulse");
    setTimeout(function () { el.classList.remove("hb-pulse"); }, 500);
  }

  /* ---------------- lifecycle ---------------- */
  var HBMotion = {
    reduce: reduceNow(),
    finePointer: fineNow(),
    ready: ready,
    observe: refresh,
    refresh: refresh,
    pulse: pulse
  };
  window.HBMotion = HBMotion;

  function onPrefChange() {
    HBMotion.reduce = reduceNow();
    HBMotion.finePointer = fineNow();
    if (HBMotion.reduce) {
      rootEl.classList.add("hb-reduce");
      revealAllPending();
    } else {
      rootEl.classList.remove("hb-reduce");
    }
    if (!HBMotion.finePointer && magEl) clearMag();
    if (!HBMotion.reduce && !io) setupObserver();
  }

  function init() {
    rootEl.classList.add("hb-motion");
    if (reduceNow()) {
      rootEl.classList.add("hb-reduce");
    } else {
      setupObserver();
    }
    try { refresh(document); } catch (e) { revealAllPending(); }
    startMutationObserver();

    // Safety net: if an observer callback is delayed or missed, never leave
    // elements in the viewport hidden. Off-screen elements still reveal on scroll.
    if (window.setTimeout) {
      window.setTimeout(revealInView, 1200);
      window.setTimeout(revealInView, 2800);
    }
    window.addEventListener("load", revealInView, { once: true });

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerGone, { passive: true });
    document.addEventListener("pointerout", function (e) {
      if (!e.relatedTarget) onPointerGone();
    }, { passive: true });
    window.addEventListener("blur", onPointerGone);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && magEl) clearMag();
    });

    if (mqReduce) {
      if (mqReduce.addEventListener) mqReduce.addEventListener("change", onPrefChange);
      else if (mqReduce.addListener) mqReduce.addListener(onPrefChange);
    }
    if (mqFine) {
      if (mqFine.addEventListener) mqFine.addEventListener("change", onPrefChange);
      else if (mqFine.addListener) mqFine.addListener(onPrefChange);
    }
  }

  ready(init);
})();

;
/* HomeBridge page + in-page view transitions.
   Plain IIFE. Injects #hbCurtain and #hbNavBar, intercepts cross-page links,
   reveals bfcache restores safely, and animates portal view intros. */
(function () {
  "use strict";

  var doc = document;
  var REDUCE_MQ = "(prefers-reduced-motion: reduce)";
  var NAV_KEY = "hb-nav-leaving";
  var NAV_FRESH_MS = 15000;
  var LEAVE_MS = 370;
  var ENTER_CLEANUP_MS = 600;
  var MARKUP = '<div class="hb-curtain-panel hb-curtain-panel--sky" data-panel="sky"></div>' +
    '<div class="hb-curtain-panel hb-curtain-panel--cobalt" data-panel="cobalt"></div>' +
    '<div class="hb-curtain-panel hb-curtain-panel--navy" data-panel="navy"></div>' +
    '<div class="hb-curtain-center" aria-hidden="true">' +
    '<span class="hb-curtain-mark"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M2.8 11.7 12 4.2l9.2 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M5.6 10.5V20h12.8v-9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M9.4 20c.6-3 4.6-3 5.2 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '</svg></span><span class="hb-curtain-word">HomeBridge</span>' +
    '<span class="hb-curtain-line" aria-hidden="true"></span></div>';

  var curtain = null, navBar = null;
  var leaving = false, navigated = false, booted = false;
  var entranceTimer = 0, navTimer = 0, safetyTimer = 0, navBarTimer = 0;
  var entranceFallback = 0, abortTimer = 0;
  var enterRafA = 0, enterRafB = 0, lastView = "", lastViewAt = 0;

  function prefersReduced() {
    try {
      return !!(window.matchMedia && window.matchMedia(REDUCE_MQ).matches);
    } catch (err) {
      return false;
    }
  }

  /* Only play the full entrance curtain when we arrived from an internal
     transition. Direct loads and deep links must show content immediately. */
  function markLeavingNav() {
    try {
      window.sessionStorage.setItem(NAV_KEY, String(Date.now()));
    } catch (err) { /* storage can be blocked; entrance is skipped then */ }
  }
  function clearLeavingNav() {
    try { window.sessionStorage.removeItem(NAV_KEY); } catch (err) {}
  }
  function consumeLeavingNav() {
    try {
      var raw = window.sessionStorage.getItem(NAV_KEY);
      window.sessionStorage.removeItem(NAV_KEY);
      if (!raw) return false;
      var stamp = Number(raw);
      if (!isFinite(stamp)) return false;
      var age = Date.now() - stamp;
      return age >= 0 && age < NAV_FRESH_MS;
    } catch (err) {
      return false;
    }
  }

  function now() {
    return (window.performance && typeof window.performance.now === "function")
      ? window.performance.now()
      : Date.now();
  }

  function inject() {
    if (curtain && navBar) return;
    if (!doc.body) return;
    curtain = doc.getElementById("hbCurtain");
    if (!curtain) {
      curtain = doc.createElement("div");
      curtain.id = "hbCurtain";
      curtain.className = "hb-curtain";
      curtain.setAttribute("aria-hidden", "true");
      curtain.innerHTML = MARKUP;
      doc.body.appendChild(curtain);
    }

    navBar = doc.getElementById("hbNavBar");
    if (!navBar) {
      navBar = doc.createElement("div");
      navBar.id = "hbNavBar";
      navBar.className = "hb-navbar";
      navBar.setAttribute("aria-hidden", "true");
      doc.body.appendChild(navBar);
    }
  }
  function showNavBar(duration) {
    if (!navBar) return;
    window.clearTimeout(navBarTimer);
    navBar.classList.remove("is-on");
    // Restart the CSS animation cleanly.
    void navBar.offsetWidth;
    navBar.classList.add("is-on");
    navBarTimer = window.setTimeout(function () {
      navBar.classList.remove("is-on");
    }, duration || 1050);
  }

  function clearEntranceTimers() {
    window.clearTimeout(entranceTimer);
    window.clearTimeout(entranceFallback);
    entranceFallback = 0;
    if (enterRafA) window.cancelAnimationFrame(enterRafA);
    if (enterRafB) window.cancelAnimationFrame(enterRafB);
    enterRafA = 0;
    enterRafB = 0;
  }

  function finishEntrance() {
    clearEntranceTimers();
    if (!curtain || leaving) return;
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
  }

  function beginEntrance() {
    if (!curtain || leaving || prefersReduced()) return;
    clearEntranceTimers();

    // Start fully covered with no transition, then play the reveal.
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
    void curtain.offsetWidth;
    curtain.classList.add("is-active", "is-entering");
    void curtain.offsetWidth;

    // Even if rAF is suspended (background tab, headless), never stay covered.
    entranceFallback = window.setTimeout(finishEntrance, 950);

    enterRafA = window.requestAnimationFrame(function () {
      enterRafA = 0;
      enterRafB = window.requestAnimationFrame(function () {
        enterRafB = 0;
        if (!curtain || leaving || !curtain.classList.contains("is-entering")) return;
        curtain.classList.remove("is-entering");
        curtain.classList.add("is-leaving");
        showNavBar();
        entranceTimer = window.setTimeout(finishEntrance, ENTER_CLEANUP_MS);
      });
    });
  }

  function resetCurtain() {
    clearEntranceTimers();
    window.clearTimeout(entranceTimer);
    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    window.clearTimeout(navBarTimer);
    window.clearTimeout(abortTimer);
    abortTimer = 0;
    entranceFallback = 0;
    leaving = false;
    navigated = false;
    clearLeavingNav();
    if (curtain) curtain.classList.remove("is-active", "is-leaving", "is-entering");
    if (navBar) navBar.classList.remove("is-on");
  }

  function beginLeave(url) {
    if (!curtain || leaving) return;
    leaving = true;
    navigated = false;
    markLeavingNav();
    clearEntranceTimers();
    exitCleanup();

    // Normalise to the hidden default (no transition), then animate in.
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
    void curtain.offsetWidth;
    curtain.classList.add("is-active");
    void curtain.offsetWidth;
    showNavBar(1250);

    function go() {
      if (navigated) return;
      navigated = true;
      try {
        window.location.assign(url);
      } catch (err) {
        window.location.href = url;
      }
    }

    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    navTimer = window.setTimeout(go, LEAVE_MS);
    // Safety nets: retry navigation, then lift the curtain if the browser
    // blocked or cancelled the navigation so the page is never trapped.
    safetyTimer = window.setTimeout(go, LEAVE_MS + 900);
    window.clearTimeout(abortTimer);
    abortTimer = window.setTimeout(function () {
      abortTimer = 0;
      resetCurtain();
    }, LEAVE_MS + 1800);
  }

  // Separate helper keeps timer cleanup explicit when leaving starts.
  function exitCleanup() {
    window.clearTimeout(entranceTimer);
    window.clearTimeout(entranceFallback);
    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    window.clearTimeout(abortTimer);
    entranceFallback = 0;
    abortTimer = 0;
  }

  function isTransitionableLink(link) {
    if (!link || link.nodeType !== 1) return null;
    if (link.target && link.target !== "_self") return null;
    if (link.hasAttribute("download")) return null;
    if (link.hasAttribute("data-no-transition") || link.closest("[data-no-transition]")) return null;
    var raw = (link.getAttribute("href") || "").trim();
    if (!raw || raw.charAt(0) === "#") return null;
    if (/^(mailto|tel|javascript|blob|data):/i.test(raw)) return null;
    var url;
    try {
      url = new URL(raw, window.location.href);
    } catch (err) {
      return null;
    }
    if (url.origin !== window.location.origin) return null;
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.pathname === window.location.pathname) return null;
    if (curtain && curtain.contains(link)) return null;
    return url;
  }

  function onClick(e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target;
    if (!target || typeof target.closest !== "function") return;
    var link = target.closest("a[href]");
    if (!link) return;

    var url = isTransitionableLink(link);
    if (!url) return;

    if (leaving) {
      // A second click while the curtain is down must not trigger a second navigation.
      e.preventDefault();
      return;
    }
    if (prefersReduced()) return;

    e.preventDefault();
    beginLeave(url.href);
  }

  function findSection(view, section) {
    if (section) return section;
    var sections = doc.querySelectorAll("section[data-section]");
    var visible = null;
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (s.hidden) continue;
      if (!visible) visible = s;
      if (view && s.dataset.section === view) return s;
    }
    return visible;
  }

  function revealView(view, section) {
    if (prefersReduced()) return;
    var sec = findSection(view, section);
    if (!sec || sec.hidden) return;
    if (sec.closest(".process-jack, .proof-jack")) return;

    var key = view || sec.dataset.section || "";
    var stamp = now();
    if (key === lastView && Math.abs(stamp - lastViewAt) < 450) return;
    lastView = key;
    lastViewAt = stamp;

    var candidates = sec.querySelectorAll(".browse-head, .list-hero-grid > *, .hero-copy > *");
    var targets = [];
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el || el.hidden) continue;
      if (el.closest(".process-jack, .proof-jack, #processStage, #proofStage")) continue;
      if (targets.indexOf(el) !== -1) continue;
      if (!el.getClientRects || !el.getClientRects().length) continue;
      if (typeof el.animate !== "function") continue;
      targets.push(el);
      if (targets.length >= 8) break;
    }
    if (!targets.length) return;

    for (var j = 0; j < targets.length; j++) {
      try {
        targets[j].animate(
          [
            { opacity: 0, transform: "translate3d(0, 12px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 420,
            delay: Math.min(j, 6) * 45,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards"
          }
        );
      } catch (err) { /* animation is an enhancement */ }
    }
  }

  function setupViewObserver() {
    if (!("MutationObserver" in window)) return;
    var sections = doc.querySelectorAll("section[data-section]");
    if (!sections.length) return;
    var hiddenState = new WeakMap();
    for (var i = 0; i < sections.length; i++) {
      hiddenState.set(sections[i], !!sections[i].hidden);
    }
    var mo = new MutationObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        var sec = entries[k].target;
        var wasHidden = hiddenState.get(sec);
        var isHidden = !!sec.hidden;
        hiddenState.set(sec, isHidden);
        if (wasHidden && !isHidden) revealView(sec.dataset.section || "", sec);
      }
    });
    for (var n = 0; n < sections.length; n++) {
      mo.observe(sections[n], { attributes: true, attributeFilter: ["hidden"] });
    }
  }

  function init() {
    if (booted) return;
    booted = true;
    var arrivedFromNav = consumeLeavingNav();
    if (prefersReduced() || !doc.body) return;

    inject();
    if (!curtain) return;

    // Seed the current view so the initial page reveal (curtain + page CSS)
    // is not doubled by an immediate hb:viewchange intro.
    var hashView = (window.location.hash || "").replace(/^#/, "");
    lastView = (hashView === "browse" || hashView === "list") ? hashView : "how";
    lastViewAt = now();

    window.addEventListener("click", onClick, false);
    doc.addEventListener("hb:viewchange", function (e) {
      revealView(e && e.detail && e.detail.view ? e.detail.view : "", null);
    });
    setupViewObserver();

    window.addEventListener("pageshow", function (e) {
      if (e.persisted) {
        // Restored from bfcache: no overlay, no leave guards, page fully interactive.
        resetCurtain();
      }
    });

    if (arrivedFromNav) {
      beginEntrance();
    } else {
      // Direct load or deep link: keep the page visible immediately.
      finishEntrance();
    }
  }

  // Expose a small API for integrations/tests without leaking internals.
  window.HBTransition = {
    revealView: revealView,
    reset: resetCurtain
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

;
/*
  HomeBridge — ambient particle + atmosphere mount.
  Mounts one pointer-events:none layer per page based on data-motion-ambient
  (leaves | snow | dust | spa | off) or page-name inference.
*/
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined" || !window.requestAnimationFrame) return;
  var doc = document, TAU = Math.PI * 2, TYPES = { leaves: 1, snow: 1, dust: 1, spa: 1 };
  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var coarseMq = window.matchMedia ? window.matchMedia("(pointer: coarse)") : null;
  var mounted = false, running = false, visible = true, rafId = 0, lastTs = 0;
  var wrap = null, canvas = null, ctx = null, type = "", W = 0, H = 0, DPR = 1, particles = [], puffSprite = null;
  var resizeObs = null, io = null, resizeTimer = 0;
  function prefersReduce() { return !!(reduceMq && reduceMq.matches); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function mobileMode() { return window.innerWidth < 720 || !!(coarseMq && coarseMq.matches); }
  function particleTarget() { var cap = mobileMode() ? 12 : 28, ratio = type === "spa" ? 0.5 : type === "dust" ? 0.85 : 1; return Math.max(mobileMode() ? 6 : 10, Math.round(cap * ratio)); }
  function detectAmbient() {
    var rootEl = doc.documentElement, body = doc.body;
    var raw = ((rootEl && rootEl.getAttribute("data-motion-ambient")) || (body && body.getAttribute("data-motion-ambient")) || "").trim().toLowerCase();
    if (raw === "off" || raw === "none" || raw === "false") return "";
    if (TYPES[raw]) return raw;
    var page = (location.pathname.split("/").pop() || "").toLowerCase(), home = "";
    try { home = (new URLSearchParams(location.search).get("home") || "").toLowerCase(); } catch (e) {}
    if (page === "design.html") return "dust";
    if (page.indexOf("tour") === 0) return (home === "hokuto" || home === "iiyama") ? "snow" : "dust";
    if (page === "portal.html" || page === "index.html" || page === "") return "leaves";
    return "";
  }
  function pickHost() {
    var page = (location.pathname.split("/").pop() || "").toLowerCase(), isTourPage = page.indexOf("tour") === 0;
    var stage = doc.querySelector(".st-stage");
    if (stage) return { el: stage, cls: "hb-ambient--stage", prepend: false };
    if (isTourPage && doc.getElementById("scene")) return { el: doc.body, cls: "hb-ambient--tour", prepend: true };
    var hero = doc.querySelector(".hero");
    if (!isTourPage && hero) return { el: hero, cls: "hb-ambient--hero", prepend: true };
    if (isTourPage) return { el: doc.body, cls: "hb-ambient--tour", prepend: true };
    return { el: doc.body, cls: "hb-ambient--page", prepend: true };
  }
  function buildLayer(host) {
    var is3d = host.cls === "hb-ambient--stage" || host.cls === "hb-ambient--tour";
    wrap = doc.createElement("div"); wrap.className = "hb-ambient " + host.cls + (is3d ? " hb-ambient--particles" : "");
    wrap.setAttribute("data-hb-ambient", type); wrap.setAttribute("aria-hidden", "true");
    /* 3D pages already carry their own grain, sheen and glow in motion-3d.css.
       Keep only the drifting particle canvas there to avoid stacked overlays and
       heavy blurred paint over the WebGL scene. */
    if (!is3d) {
      var aurora = doc.createElement("div"); aurora.className = "hb-aurora";
      for (var i = 0; i < 3; i++) aurora.appendChild(doc.createElement("span"));
      wrap.appendChild(aurora);
      var sweep = doc.createElement("div"); sweep.className = "hb-light-sweep"; wrap.appendChild(sweep);
      var grain = doc.createElement("div"); grain.className = "hb-grain-drift"; wrap.appendChild(grain);
    }
    canvas = doc.createElement("canvas"); canvas.className = "hb-petal-canvas"; canvas.setAttribute("aria-hidden", "true");
    wrap.appendChild(canvas);
    if (host.prepend) host.el.insertBefore(wrap, host.el.firstChild); else host.el.appendChild(wrap);
  }
  function makePuffSprite() {
    var c = doc.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext && c.getContext("2d"); if (!g) return null;
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(.45, "rgba(255,255,255,.2)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
  }
  function makeParticle() {
    var x = rand(0, W || 1), y = rand(0, H || 1);
    if (type === "leaves") {
      var c = pick([[208,132,64],[184,94,54],[222,171,96],[92,127,196],[156,186,226]]);
      return { shape: Math.random() < 0.42 ? "petal" : "leaf", x: x, y: y, size: rand(3.6, 8.6), vy: rand(8, 20), vx: rand(5, 15),
        sway: rand(7, 24), phase: rand(0, TAU), phaseSpd: rand(.45, 1.05), rot: rand(0, TAU), spin: rand(-.9, .9),
        alpha: rand(.34, .64), fill: "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")" };
    }
    if (type === "snow") {
      return { shape: "dot", x: x, y: y, size: rand(1.2, 3.4), vy: rand(14, 34), vx: rand(-6, 6), sway: rand(8, 20),
        phase: rand(0, TAU), phaseSpd: rand(.5, 1.05), alpha: rand(.28, .68), fill: "rgb(232,242,255)" };
    }
    if (type === "spa") {
      return { shape: "puff", x: x, y: y, size: rand(18, 44), vy: rand(-20, -8), vx: rand(-4, 4), sway: rand(6, 18),
        phase: rand(0, TAU), phaseSpd: rand(.3, .7), alpha: rand(.05, .11), fill: "rgb(238,244,252)" };
    }
    var dc = pick([[255,224,176],[226,236,255],[255,206,150]]);
    return { shape: "dot", x: x, y: y, size: rand(1.1, 3.0), vy: rand(5, 14) * (Math.random() < .5 ? -1 : 1),
      vx: rand(2, 8) * (Math.random() < .5 ? -1 : 1), sway: rand(4, 14), phase: rand(0, TAU), phaseSpd: rand(.35, .9),
      pulseSpd: rand(.5, 1.4), alpha: rand(.18, .46), fill: "rgb(" + dc[0] + "," + dc[1] + "," + dc[2] + ")" };
  }
  function seedParticles(n) { particles = []; for (var i = 0; i < n; i++) particles.push(makeParticle()); }
  function edgeFade(x, y, f) { var m = Math.min(f, Math.max(10, Math.min(W, H) * 0.22)), a = Math.min(x, W - x, y, H - y) / m; return a <= 0 ? 0 : a >= 1 ? 1 : a; }
  function drawLeaf(p, fade) {
    var s = p.size;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha * fade; ctx.fillStyle = p.fill; ctx.beginPath();
    if (p.shape === "petal") { ctx.ellipse(0, 0, s * 0.62, s * 0.95, 0, 0, TAU); ctx.fill(); }
    else {
      ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .78, -s * .56, s * .86, s * .34, 0, s);
      ctx.bezierCurveTo(-s * .86, s * .34, -s * .78, -s * .56, 0, -s); ctx.fill();
      ctx.globalAlpha = p.alpha * fade * 0.42; ctx.strokeStyle = "rgba(255,246,232,1)"; ctx.lineWidth = Math.max(0.6, s * 0.085);
      ctx.beginPath(); ctx.moveTo(0, -s * .72); ctx.lineTo(0, s * .72); ctx.stroke();
    }
    ctx.restore();
  }
  function drawDust(p, fade, time) {
    var a = p.alpha * fade * (0.62 + 0.38 * Math.sin(time * p.pulseSpd + p.phase)); ctx.fillStyle = p.fill;
    ctx.globalAlpha = a * 0.28; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.7, 0, TAU); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
  }
  function drawSnow(p, fade) {
    var a = p.alpha * fade; ctx.fillStyle = p.fill;
    ctx.globalAlpha = a * 0.25; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.2, 0, TAU); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
  }
  function drawPuff(p, fade) {
    if (!puffSprite) return;
    var s = p.size * 2.4; ctx.globalAlpha = p.alpha * fade * (0.72 + 0.28 * Math.sin(p.phase));
    ctx.drawImage(puffSprite, p.x - s / 2, p.y - s / 2, s, s);
  }
  function drawFrame(dt, time) {
    if (!ctx || !W || !H) return;
    ctx.clearRect(0, 0, W, H);
    var falling = type === "leaves" || type === "snow";
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.phase += p.phaseSpd * dt;
      p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.6) * dt;
      p.y += p.vy * dt;
      if (p.rot !== undefined) p.rot += p.spin * dt;
      if (falling) {
        if (p.y > H + 22) { p.y = -22; p.x = rand(0, W); }
        if (p.x < -36) p.x = W + 36; else if (p.x > W + 36) p.x = -36;
      } else {
        if (p.y < -36) p.y = H + 36; else if (p.y > H + 36) p.y = -36;
        if (p.x < -36) p.x = W + 36; else if (p.x > W + 36) p.x = -36;
      }
      var fade = edgeFade(p.x, p.y, falling ? 24 : 34);
      if (fade <= 0.01) continue;
      if (type === "leaves") drawLeaf(p, fade);
      else if (type === "spa") drawPuff(p, fade);
      else if (type === "snow") drawSnow(p, fade);
      else drawDust(p, fade, time);
    }
    ctx.globalAlpha = 1;
  }
  function resize() {
    if (!wrap || !canvas) return;
    var rect = wrap.getBoundingClientRect();
    var w = Math.round(rect.width || wrap.clientWidth || window.innerWidth || 1), h = Math.round(rect.height || wrap.clientHeight || window.innerHeight || 1);
    if (w < 2 || h < 2) return;
    var nextDpr = Math.min(window.devicePixelRatio || 1, mobileMode() ? 1 : 1.5);
    if (w === W && h === H && nextDpr === DPR) return;
    W = w; H = h; DPR = nextDpr;
    canvas.width = Math.max(1, Math.round(W * DPR)); canvas.height = Math.max(1, Math.round(H * DPR));
    if (ctx) ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var max = particleTarget();
    if (!particles.length) seedParticles(max);
    else {
      if (particles.length > max) particles.length = max;
      else while (particles.length < max) particles.push(makeParticle());
      for (var i = 0; i < particles.length; i++) {
        particles[i].x = Math.min(Math.max(particles[i].x, -36), W + 36);
        particles[i].y = Math.min(Math.max(particles[i].y, -36), H + 36);
      }
    }
    if (ctx && particles.length) drawFrame(0, performance.now() / 1000);
  }
  function tick(ts) {
    if (!running) return;
    rafId = requestAnimationFrame(tick);
    if (prefersReduce() || doc.hidden || !visible) return;
    if (!lastTs) lastTs = ts;
    var dt = (ts - lastTs) / 1000; lastTs = ts;
    if (dt < 0) dt = 0; if (dt > 0.06) dt = 0.06;
    drawFrame(dt, ts / 1000);
  }
  function syncRun() {
    var should = mounted && !!ctx && !prefersReduce() && !doc.hidden && visible;
    if (should && !running) {
      if (!W || !H) resize();
      running = true; lastTs = 0; rafId = requestAnimationFrame(tick);
    } else if (!should && running) {
      running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0;
    }
  }
  function onWinResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 100); }
  function init() {
    if (mounted || prefersReduce() || !doc.body) return;
    type = detectAmbient();
    if (!type || doc.querySelector(".hb-ambient[data-hb-ambient]")) return;
    var page = (location.pathname.split("/").pop() || "").toLowerCase();
    if (page.indexOf("tour") === 0 && (window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4)) return;
    var host = pickHost(); if (!host || !host.el) return;
    buildLayer(host); mounted = true;
    ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) { canvas.style.display = "none"; return; }
    if (type === "spa") puffSprite = makePuffSprite();
    resize(); requestAnimationFrame(resize);
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) if (entries[i].target === wrap) visible = entries[i].isIntersecting;
        syncRun();
      }, { threshold: 0.01 });
      io.observe(wrap);
    }
    if (window.ResizeObserver) { resizeObs = new ResizeObserver(function () { resize(); }); resizeObs.observe(wrap); }
    window.addEventListener("resize", onWinResize, { passive: true });
    window.addEventListener("orientationchange", onWinResize, { passive: true });
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden) { lastTs = 0; resize(); } syncRun(); });
    setTimeout(resize, 180); syncRun();
  }
  function onReduceChange() {
    if (prefersReduce()) { syncRun(); return; }
    if (!mounted) { init(); return; }
    resize(); syncRun();
  }
  if (reduceMq) {
    if (reduceMq.addEventListener) reduceMq.addEventListener("change", onReduceChange);
    else if (reduceMq.addListener) reduceMq.addListener(onReduceChange);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();

;
/* Universal HomeBridge micro-interaction hooks.
   Adds focus/press/change feedback, smooth non-FAQ accordions and subtle block reveals.
   Plain IIFE, defensive, no preventDefault outside the accordion summary itself. */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__hbUI) return;
  window.__hbUI = true;

  var docEl = document.documentElement;
  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce = !!(reduceMq && reduceMq.matches);
  function onReduceChange(e) {
    reduce = e.matches;
    if (reduce) {
      var bodies = document.querySelectorAll(".hb-details-body");
      for (var i = 0; i < bodies.length; i++) {
        try { if (bodies[i].getAnimations) bodies[i].getAnimations().forEach(function (a) { a.cancel(); }); } catch (err) {}
        bodies[i].style.height = "";
        bodies[i].style.opacity = "";
        bodies[i].style.overflow = "";
      }
    }
  }
  if (reduceMq && reduceMq.addEventListener) {
    reduceMq.addEventListener("change", onReduceChange);
  } else if (reduceMq && reduceMq.addListener) {
    reduceMq.addListener(onReduceChange);
  }
  function isReduced() { return reduce; }
  function canAnimate() {
    return !isReduced() && typeof Element !== "undefined" && typeof Element.prototype.animate === "function";
  }

  if (docEl) docEl.classList.add("hb-ui-on");

  /* ---------- focus state on fields ---------- */
  function fieldHost(el) {
    if (!el || !el.closest) return null;
    return el.closest(".field, .search-wrap");
  }
  document.addEventListener("focusin", function (e) {
    var host = fieldHost(e.target);
    if (host) host.classList.add("hb-field-focus");
  }, true);
  document.addEventListener("focusout", function (e) {
    var host = fieldHost(e.target);
    if (!host) return;
    if (e.relatedTarget && host.contains(e.relatedTarget)) return;
    host.classList.remove("hb-field-focus");
  }, true);

  /* ---------- press feedback ---------- */
  var PRESS_SEL = "button:not(:disabled), .btn, [role=\"button\"], summary, .st-card, .st-preset";
  var pressTimers = new WeakMap();
  document.addEventListener("pointerdown", function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    if (!e.target || !e.target.closest) return;
    var el = e.target.closest(PRESS_SEL);
    if (!el || el.disabled) return;
    if (el instanceof SVGElement) return;
    if (el.id === "scene") return;
    var rect = el.getBoundingClientRect();
    el.style.setProperty("--hb-px", Math.round(e.clientX - rect.left) + "px");
    el.style.setProperty("--hb-py", Math.round(e.clientY - rect.top) + "px");
    if (isReduced()) return;
    var old = pressTimers.get(el);
    if (old) clearTimeout(old);
    el.classList.remove("hb-ui-press");
    /* restart the animation without forcing layout across the whole page */
    void el.offsetWidth;
    el.classList.add("hb-ui-press");
    pressTimers.set(el, setTimeout(function () {
      el.classList.remove("hb-ui-press");
      pressTimers.delete(el);
    }, 230));
  }, { passive: true });

  /* ---------- input / select change glow ---------- */
  var changeTimers = new WeakMap();
  function flashChanged(el) {
    if (!el || !el.classList) return;
    var old = changeTimers.get(el);
    if (old) clearTimeout(old);
    /* Keep one pulse alive while a range slider is dragged: no reflow per input tick. */
    if (!el.classList.contains("hb-ui-changed")) {
      void el.offsetWidth;
      el.classList.add("hb-ui-changed");
    }
    changeTimers.set(el, setTimeout(function () {
      el.classList.remove("hb-ui-changed");
      changeTimers.delete(el);
    }, el.type === "range" ? 420 : 480));
  }
  function isChangedControl(el) {
    if (!el || !el.tagName) return false;
    var tag = el.tagName.toLowerCase();
    if (tag === "select") return true;
    if (tag !== "input") return false;
    var type = (el.type || "text").toLowerCase();
    return type === "range" || type === "checkbox" || type === "radio";
  }
  document.addEventListener("change", function (e) {
    if (isChangedControl(e.target) && !isReduced()) flashChanged(e.target);
  }, true);
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || el.tagName !== "INPUT" || (el.type || "").toLowerCase() !== "range") return;
    if (!isReduced()) flashChanged(el);
  }, true);

  /* ---------- non-FAQ accordions: smooth height via WAAPI ---------- */
  var detailsState = new WeakMap();
  var SKIP_SUMMARY_SEL = ".faq-list details > summary, .faq-list summary";

  function directWrapper(details) {
    if (!details || !details.children) return null;
    for (var i = 0; i < details.children.length; i++) {
      var c = details.children[i];
      if (c.classList && c.classList.contains("hb-details-body")) return c;
    }
    return null;
  }

  function ensureBody(details) {
    var wrapper = directWrapper(details);
    if (wrapper) return wrapper;
    wrapper = document.createElement("div");
    wrapper.className = "hb-details-body";
    var nodes = [];
    for (var i = 0; i < details.childNodes.length; i++) {
      var n = details.childNodes[i];
      if (n.nodeType === 1 && n.tagName === "SUMMARY") continue;
      nodes.push(n);
    }
    for (var j = 0; j < nodes.length; j++) wrapper.appendChild(nodes[j]);
    details.appendChild(wrapper);
    wrapper.style.height = "";
    wrapper.style.opacity = "";
    wrapper.style.overflow = "";
    return wrapper;
  }

  function clearBody(wrapper) {
    if (!wrapper) return;
    wrapper.style.height = "";
    wrapper.style.opacity = "";
    wrapper.style.overflow = "";
  }

  function animateDetails(details, summary, e) {
    if (isReduced() || !canAnimate()) return false; /* let native toggle handle it */
    var state = detailsState.get(details) || {};
    if (state.anim) {
      try { state.anim.cancel(); } catch (err) {}
      if (state.closing) {
        /* finish the interrupted close so the next click opens cleanly */
        details.open = false;
        clearBody(state.wrapper);
        summary.setAttribute("aria-expanded", "false");
      } else {
        clearBody(state.wrapper);
      }
      state.anim = null;
      state.closing = false;
    }
    var wrapper;
    try {
      wrapper = state.wrapper || ensureBody(details);
    } catch (err) {
      return false; /* let native toggle handle it if wrapping fails */
    }
    if (!wrapper || typeof wrapper.animate !== "function") return false;
    state.wrapper = wrapper;
    wrapper.style.overflow = "hidden";
    var curOpen = details.open;
    e.preventDefault();

    if (curOpen) {
      var startH = wrapper.getBoundingClientRect().height;
      wrapper.style.height = startH + "px";
      wrapper.style.opacity = "1";
      var anim;
      try {
        anim = wrapper.animate([
          { height: startH + "px", opacity: 1 },
          { height: "0px", opacity: 0 }
        ], { duration: 210, easing: "cubic-bezier(.3,.1,.3,1)" });
      } catch (err) {
        clearBody(wrapper);
        details.open = false;
        summary.setAttribute("aria-expanded", "false");
        return true;
      }
      state.anim = anim;
      state.closing = true;
      detailsState.set(details, state);
      summary.setAttribute("aria-expanded", "true");
      anim.finished.then(function () {
        if (state.anim !== anim) return;
        details.open = false;
        clearBody(wrapper);
        summary.setAttribute("aria-expanded", "false");
        state.anim = null;
        state.closing = false;
      }).catch(function () {
        if (state.anim === anim) {
          clearBody(wrapper);
          state.anim = null;
          state.closing = false;
        }
      });
      return true;
    }

    details.open = true;
    wrapper.style.height = "0px";
    wrapper.style.opacity = "0";
    var target = wrapper.scrollHeight;
    var openAnim;
    try {
      openAnim = wrapper.animate([
        { height: "0px", opacity: 0 },
        { height: target + "px", opacity: 1 }
      ], { duration: 290, easing: "cubic-bezier(.2,.7,.2,1)" });
    } catch (err) {
      clearBody(wrapper);
      summary.setAttribute("aria-expanded", "true");
      return true;
    }
    state.anim = openAnim;
    state.closing = false;
    detailsState.set(details, state);
    summary.setAttribute("aria-expanded", "true");
    openAnim.finished.then(function () {
      if (state.anim !== openAnim) return;
      clearBody(wrapper);
      state.anim = null;
      state.closing = false;
    }).catch(function () {
      if (state.anim === openAnim) {
        clearBody(wrapper);
        state.anim = null;
        state.closing = false;
      }
    });
    return true;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || (e.button !== undefined && e.button !== 0)) return;
    var summary = e.target && e.target.closest ? e.target.closest("summary") : null;
    if (!summary) return;
    var details = summary.parentElement;
    if (!details || !details.tagName || details.tagName.toLowerCase() !== "details") return;
    if (summary.matches(SKIP_SUMMARY_SEL) || details.closest(".faq-list")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (isReduced() || !canAnimate()) return; /* native toggle */
    var handled = false;
    try { handled = animateDetails(details, summary, e); } catch (err) { handled = false; }
    if (handled) e.stopPropagation();
  }, true);

  /* Keep aria-expanded in sync for native toggles (reduced motion, programmatic) */
  document.addEventListener("toggle", function (e) {
    var d = e.target;
    if (!d || !d.tagName || d.tagName.toLowerCase() !== "details") return;
    if (d.closest && d.closest(".faq-list")) return;
    var summary = null;
    for (var i = 0; i < d.children.length; i++) {
      if (d.children[i].tagName === "SUMMARY") { summary = d.children[i]; break; }
    }
    if (!summary) return;
    summary.setAttribute("aria-expanded", d.open ? "true" : "false");
    if (d.open && !detailsState.get(d)) {
      var w = directWrapper(d);
      if (w) clearBody(w);
    }
  }, true);

  /* initial aria state for accordions that remain native (reduced motion) */
  var initSummaries = document.querySelectorAll("details > summary");
  for (var s = 0; s < initSummaries.length; s++) {
    var d = initSummaries[s].parentElement;
    if (d && d.tagName === "DETAILS" && !d.closest(".faq-list")) {
      if (!directWrapper(d)) {
        initSummaries[s].setAttribute("aria-expanded", d.open ? "true" : "false");
      }
    }
  }

  /* ---------- subtle reveal for filter / control blocks ---------- */
  var REVEAL_SEL = ".filter-panel, .results-bar, .search-form, .panel-controls, .st-finish, .st-light";
  var seen = new WeakSet();
  var revealObserver = null;

  function isPinnedArea(el) {
    return !!(el && el.closest && el.closest(".process-jack, .proof-jack, #processStage, #proofStage"));
  }

  function revealElement(el) {
    if (!el || seen.has(el) || isPinnedArea(el)) return;
    seen.add(el);
    el.classList.add("hb-ui-in");
    if (!canAnimate()) return;
    try {
      el.animate([
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" }
      ], { duration: 360, easing: "cubic-bezier(.2,.7,.2,1)" });
    } catch (err) {}
  }

  if ("IntersectionObserver" in window) {
    revealObserver = new window.IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          revealElement(entries[i].target);
          revealObserver.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  }

  function matchesReveal(el) {
    return !!(el && el.matches && el.matches(REVEAL_SEL));
  }
  function registerTree(root) {
    if (!root || root.nodeType !== 1) return;
    if (matchesReveal(root)) {
      if (revealObserver) revealObserver.observe(root);
      else revealElement(root);
    }
    if (root.querySelectorAll) {
      var nodes = root.querySelectorAll(REVEAL_SEL);
      for (var i = 0; i < nodes.length; i++) {
        if (revealObserver) revealObserver.observe(nodes[i]);
        else revealElement(nodes[i]);
      }
    }
  }
  function scan(root) {
    var nodes = (root || document).querySelectorAll(REVEAL_SEL);
    for (var i = 0; i < nodes.length; i++) {
      if (seen.has(nodes[i])) continue;
      if (revealObserver) revealObserver.observe(nodes[i]);
      else revealElement(nodes[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { scan(document); });
  } else {
    scan(document);
  }

  if ("MutationObserver" in window) {
    var mo = new window.MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1) registerTree(added[j]);
        }
      }
    });
    var startObserver = function () {
      if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) startObserver();
    else document.addEventListener("DOMContentLoaded", startObserver);
  }

  window.HBUI = { refresh: function () { scan(document); } };
})();

;
/*
  HomeBridge — kinetic typography
  Splits static major headings into word spans and plays a staggered WAAPI entrance.
  Skips reduced motion (no DOM changes), WAAPI-less browsers, dynamic text nodes,
  portal-motion-owned headings (.hero-title / .browse-title h1 / .list-hero h1)
  and any heading already processed by another module.
*/
(function () {
  "use strict";
  if (window.__hbTypo) return;
  window.__hbTypo = true;

  var docEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var SELECTOR = [
    ".faq-main h2",
    ".contact-card h3",
    ".matcher-copy h2",
    ".st-ld-main h2",
    ".st-title h1",
    ".st-panel-head h2",
    ".panel h2",
    ".ld-main h2",
    ".top-title h1"
  ].join(",");
  var SKIP_PORTAL = ".hero-title, .browse-title, .list-hero";
  var SKIP_CONTAINERS = "#drawer, #detailModal, #bookModal, #shortlistModal, #toast, #stepDetail, #panelBody, #matchResult, #grid, #bookBody, #shortlistBody, #inspector";
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1, TEXTAREA: 1, CODE: 1, PRE: 1, IMG: 1, VIDEO: 1, AUDIO: 1, IFRAME: 1, OBJECT: 1, EMBED: 1 };
  var DYNAMIC_IDS = {
    capT: 1, capS: 1, stopNow: 1, tourTitle: 1, panelTitle: 1, inspName: 1,
    roomChipText: 1, resultCount: 1, savedCount: 1, pieceCount: 1, formCount: 1,
    stepCounter: 1, proofCounter: 1, budgetOut: 1, ldPct: 1, ldNote: 1
  };

  function prefersReduced() {
    return !!(mqReduce && mqReduce.matches);
  }

  function canAnimate() {
    return !prefersReduced() &&
      typeof Element !== "undefined" &&
      typeof Element.prototype.animate === "function" &&
      typeof window.requestAnimationFrame === "function";
  }

  function all(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }

  function isEligible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id && DYNAMIC_IDS[el.id]) return false;
    if (el.closest && el.closest(SKIP_PORTAL)) return false;
    if (el.closest && el.closest(SKIP_CONTAINERS)) return false;
    if (el.closest && el.closest("[data-no-typo], [contenteditable]")) return false;
    if (el.isContentEditable) return false;
    if (el.dataset.hbTypo === "1" || el.dataset.hbSplit === "1" || el.dataset.hbWordsDone === "1" || el.dataset.hbTypoPlayed === "1") return false;
    if (el.querySelector(".hb-word, .hb-tword, [data-hb-word]")) return false;
    if (!el.textContent || !el.textContent.trim()) return false;
    return true;
  }

  function splitWords(root) {
    var words = [];
    function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (child) {
        if (child.nodeType === 3) {
          var text = child.nodeValue || "";
          if (!text.trim()) return;
          var frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            var outer = document.createElement("span");
            outer.className = "hb-tword";
            var inner = document.createElement("span");
            inner.className = "hb-tword-i";
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            words.push(inner);
          });
          if (child.parentNode === node) node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          if (SKIP_TAGS[child.tagName]) return;
          /* Keep <em> accents as one atomic animated chunk. Gradient-clipped
             italic text stays visible and moves with its own background. */
          if (child.tagName === "EM" && child.textContent && child.textContent.trim()) {
            if (child.parentNode === node && !child.querySelector(".hb-tword, .hb-word")) {
              var emOuter = document.createElement("span");
              emOuter.className = "hb-tword hb-tword--em";
              var emInner = document.createElement("span");
              emInner.className = "hb-tword-i";
              node.insertBefore(emOuter, child);
              emInner.appendChild(child);
              emOuter.appendChild(emInner);
              words.push(emInner);
            }
            return;
          }
          walk(child);
        }
      });
    }
    walk(root);
    return words;
  }

  function boot() {
    if (!canAnimate()) return;
    docEl.classList.add("hb-typo-on");

    var roots = all(SELECTOR).filter(isEligible);
    if (!roots.length) return;

    var width = window.innerWidth || (docEl && docEl.clientWidth) || 1024;
    var lowPower = width <= 640 || (typeof navigator !== "undefined" && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    var blurFrom = lowPower ? "blur(2px)" : "blur(6px)";
    var items = [];

    roots.forEach(function (el) {
      var words = splitWords(el);
      el.dataset.hbTypo = "1";
      if (words.length) items.push({ el: el, words: words });
    });
    if (!items.length) return;

    function play(item) {
      if (item.el.dataset.hbTypoPlayed === "1") return;
      item.el.dataset.hbTypoPlayed = "1";
      item.words.forEach(function (word, i) {
        var anim;
        var delay = Math.min(i * 22, 330);
        var duration = 460;
        var durationTotal = delay + duration + 180;
        var settled = false;
        function settle() {
          if (settled) return;
          settled = true;
          try { anim.cancel(); } catch (err) {}
          try {
            word.style.opacity = "";
            word.style.transform = "";
            word.style.filter = "";
          } catch (err) {}
        }
        try {
          anim = word.animate([
            { opacity: 0, transform: "translateY(0.42em)", filter: blurFrom },
            { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }
          ], {
            duration: duration,
            delay: delay,
            easing: EASE,
            fill: "backwards"
          });
        } catch (err) {
          try {
            word.style.opacity = "";
            word.style.transform = "";
            word.style.filter = "";
          } catch (e2) {}
          return;
        }
        if (anim) {
          anim.onfinish = settle;
          anim.oncancel = settle;
          /* Safety net: never leave a word stuck transparent if finish is missed. */
          window.setTimeout(function () {
            if (settled) return;
            try {
              if (anim.playState !== "finished") anim.finish();
            } catch (err) {}
            settle();
          }, durationTotal);
        }
      });
    }

    function inView(el) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || (docEl && docEl.clientHeight) || 800;
      return r.width > 0 && r.height > 0 && r.top < vh * 0.94 && r.bottom > 0;
    }

    /* Headings in the fixed studio header sit behind the loader. Wait for the
       studio-ready reveal so the entrance is actually seen, with a fallback. */
    function scheduleStudioTopPlay(item) {
      var done = false;
      var obs = null;
      function go() {
        if (done) return;
        done = true;
        if (obs) { try { obs.disconnect(); } catch (err) {} }
        window.setTimeout(function () { play(item); }, 120);
      }
      if (docEl.classList.contains("studio-ready")) { go(); return; }
      if ("MutationObserver" in window) {
        obs = new MutationObserver(function () {
          if (docEl.classList.contains("studio-ready")) go();
        });
        obs.observe(docEl, { attributes: true, attributeFilter: ["class"] });
      }
      window.setTimeout(go, 9000);
    }

    var waiting = [];
    items.forEach(function (item) {
      if (item.el.closest && item.el.closest(".st-top")) { scheduleStudioTopPlay(item); return; }
      if (inView(item.el)) play(item);
      else waiting.push(item);
    });
    if (!waiting.length) return;

    if (!("IntersectionObserver" in window)) {
      waiting.forEach(play);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        for (var i = 0; i < waiting.length; i++) {
          if (waiting[i].el === entry.target) {
            play(waiting[i]);
            break;
          }
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

    waiting.forEach(function (item) { observer.observe(item.el); });
  }

  function scheduleBoot() {
    var run = function () {
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(function () { window.setTimeout(boot, 0); });
      } else {
        window.setTimeout(boot, 0);
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", run, { once: true });
    } else {
      run();
    }
  }

  scheduleBoot();
})();

;
/* HomeBridge 3D overlay motion: mounts the cinematic layer on the studio and tour pages.
   Non-blocking: no preventDefault, no stopPropagation, pointer-events stay on the page UI. */
(function () {
  "use strict";
  if (window.__hb3dMotion) return;
  window.__hb3dMotion = true;

  var doc = document;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : { matches: false };
  var mode = null;
  var layer = null;
  var revealed = false;
  var timers = {};

  function reduce() { return !!mqReduce.matches; }
  function isFine() { return !!mqFine.matches; }

  function detectMode() {
    var body = doc.body;
    if (!body) return null;
    var hint = String(body.getAttribute("data-motion-3d") || body.getAttribute("data-motion3d") || "").toLowerCase();
    if (hint === "off") return null;
    var auto = (!hint || hint === "on" || hint === "auto");
    var studio = hint === "studio" || (auto && !!doc.getElementById("studioApp"));
    if (studio) {
      var stage = doc.querySelector(".st-stage");
      if (hint === "studio" || stage) return { kind: "studio", mount: stage || body };
    }
    var tourEls = !!(doc.getElementById("scene") && doc.getElementById("loader") &&
      (doc.getElementById("stops") || doc.getElementById("tourTitle") || doc.querySelector(".panel-controls")));
    /* Tour pages keep their own lighter caption/panel motion (motion-tour.css).
       Never mount this cinematic layer on tours: its glow, sheen and shot
       flashes sit over the 3D rooms and read as flicker. */
    if (hint === "tour" || (auto && !studio && tourEls)) return null;
    return null;
  }

  function buildLayer() {
    var el = doc.createElement("div");
    el.className = "hb-3d-layer " + (mode.kind === "studio" ? "hb-3d-layer--studio" : "hb-3d-layer--tour");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="hb-3d-glow"></div>' +
      '<div class="hb-3d-sheen"></div>' +
      '<div class="hb-3d-grain"></div>' +
      '<div class="hb-3d-iris"></div>' +
      '<div class="hb-3d-bars"><i></i><i></i></div>' +
      '<div class="hb-3d-flash"></div>' +
      '<div class="hb-3d-shutter"></div>';
    if (mode.kind === "studio") mode.mount.appendChild(el);
    else mode.mount.insertBefore(el, mode.mount.firstChild);
    return el;
  }

  function pulseClass(cls, ms) {
    if (!layer || reduce()) return;
    layer.classList.remove(cls);
    void layer.offsetWidth;
    layer.classList.add(cls);
    clearTimeout(timers[cls]);
    timers[cls] = setTimeout(function () { layer.classList.remove(cls); }, ms);
  }

  function reveal() {
    if (!layer || revealed || reduce()) return;
    revealed = true;
    pulseClass("hb-cinema-in", 1450);
  }

  function watchReady() {
    if (mode.kind === "studio") {
      var root = doc.documentElement;
      if (root.classList.contains("studio-ready")) { reveal(); return; }
      var moStudio = new MutationObserver(function () {
        if (root.classList.contains("studio-ready")) { reveal(); moStudio.disconnect(); }
      });
      moStudio.observe(root, { attributes: true, attributeFilter: ["class"] });
    } else {
      var body = doc.body;
      if (body.classList.contains("live")) { reveal(); return; }
      var moTour = new MutationObserver(function () {
        if (body.classList.contains("live")) { reveal(); moTour.disconnect(); }
      });
      moTour.observe(body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  var lastShot = 0;
  var shotTimer = null;
  function shotPulse() {
    if (!layer || reduce()) return;
    var now = Date.now();
    if (now - lastShot < 140) return;
    lastShot = now;
    clearTimeout(shotTimer);
    layer.classList.remove("hb-shot-pulse");
    void layer.offsetWidth;
    layer.classList.add("hb-shot-pulse");
    shotTimer = setTimeout(function () { layer.classList.remove("hb-shot-pulse"); }, 840);
  }

  var tx = 0, ty = 0, cx = 0, cy = 0, rafId = 0;
  function setVars(x, y) {
    if (!layer) return;
    layer.style.setProperty("--hb-3d-x", x.toFixed(4));
    layer.style.setProperty("--hb-3d-y", y.toFixed(4));
  }
  function tick() {
    rafId = 0;
    if (!layer || reduce() || doc.hidden || !isFine()) return;
    cx += (tx - cx) * 0.085;
    cy += (ty - cy) * 0.085;
    setVars(cx, cy);
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) rafId = requestAnimationFrame(tick);
  }
  function kick() {
    if (!rafId && !reduce() && !doc.hidden && isFine()) rafId = requestAnimationFrame(tick);
  }
  function onPointerMove(e) {
    if (reduce() || doc.hidden || !isFine()) return;
    var w = window.innerWidth || 1, h = window.innerHeight || 1;
    tx = Math.max(-1, Math.min(1, (e.clientX / w) * 2 - 1));
    ty = Math.max(-1, Math.min(1, (e.clientY / h) * 2 - 1));
    kick();
  }
  function resetPointer() {
    tx = 0; ty = 0;
    kick();
  }

  function syncMotionPref() {
    if (!layer) return;
    if (reduce()) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      tx = ty = cx = cy = 0;
      setVars(0, 0);
      for (var k in timers) {
        if (Object.prototype.hasOwnProperty.call(timers, k)) clearTimeout(timers[k]);
      }
      timers = {};
      layer.classList.remove("hb-cinema-in", "hb-shot-pulse", "hb-cam-pulse", "hb-play-tap", "hb-shutter");
      return;
    }
    if (!revealed) {
      if (mode.kind === "studio" && doc.documentElement.classList.contains("studio-ready")) reveal();
      else if (mode.kind === "tour" && doc.body.classList.contains("live")) reveal();
    }
    kick();
  }

  function bind() {
    doc.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest("#exportBtn")) pulseClass("hb-shutter", 760);
      if (t.closest("[data-cam]")) pulseClass("hb-cam-pulse", 640);
      if (t.closest("#play")) pulseClass("hb-play-tap", 560);
    }, false);

    doc.addEventListener("hb:shotchange", shotPulse, false);
    if (mode.kind === "tour") {
      var capT = doc.getElementById("capT");
      var stopNow = doc.getElementById("stopNow");
      if (capT || stopNow) {
        var moCap = new MutationObserver(function () {
          if (doc.body.classList.contains("live")) shotPulse();
        });
        if (capT) moCap.observe(capT, { childList: true, characterData: true, subtree: true });
        if (stopNow) moCap.observe(stopNow, { childList: true, characterData: true, subtree: true });
      }
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    doc.documentElement.addEventListener("pointerleave", resetPointer, false);
    window.addEventListener("blur", resetPointer, false);
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        kick();
      }
    });
    if (mqReduce.addEventListener) mqReduce.addEventListener("change", syncMotionPref);
    else if (mqReduce.addListener) mqReduce.addListener(syncMotionPref);
    if (mqFine.addEventListener) {
      mqFine.addEventListener("change", function () { if (!mqFine.matches) resetPointer(); });
    } else if (mqFine.addListener) {
      mqFine.addListener(function () { if (!mqFine.matches) resetPointer(); });
    }
  }

  function init() {
    mode = detectMode();
    if (!mode) return;
    layer = buildLayer();
    window.HB3D = {
      layer: layer,
      shot: shotPulse,
      pulse: pulseClass,
      kind: mode.kind
    };
    watchReady();
    bind();
    if (!reduce()) kick();
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();

;
/* Tour UI motion hooks for tour.html and tour-house.html.
   Additive only: observes tour-engine / tour.html DOM updates and layers
   WAAPI + class-based motion on top. Never blocks events or tour playback. */
(function () {
  "use strict";

  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function prefersReduce() { return !!(reduceMq && reduceMq.matches); }
  function canAnimate(el) { return !!(el && !prefersReduce() && typeof el.animate === "function"); }
  function animate(el, frames, opts) {
    if (!canAnimate(el)) return null;
    try { return el.animate(frames, opts); } catch (e) { return null; }
  }
  function restartClass(el, cls, ms) {
    if (!el || prefersReduce()) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    if (!el.__hbTourTimers) el.__hbTourTimers = {};
    if (el.__hbTourTimers[cls]) clearTimeout(el.__hbTourTimers[cls]);
    el.__hbTourTimers[cls] = setTimeout(function () {
      el.classList.remove(cls);
      el.__hbTourTimers[cls] = 0;
    }, ms);
  }

  var capT, capS, stopNow, panel, stopsEl, playBtn, scrub, scene, loader, ldPct;
  var liveHandled = false;
  var interacted = false;
  var currentStop = null;
  var prevText = { capT: null, capS: null, stopNow: null };
  var prevPlayLabel = null;
  var scrubTimer = 0, scrubHeld = false;
  var seenStops = typeof WeakSet === "function" ? new WeakSet() : null;
  var shotPulseAt = 0;

  /* ---------- live entrance ---------- */
  function handleLive() {
    if (liveHandled) return;
    liveHandled = true;
    var body = document.body;
    if (body) body.classList.add("hb-tour-live");
    if (stopsEl) currentStop = stopsEl.querySelector('button[aria-current="true"]');

    if (!prefersReduce()) {
      /* Stop buttons are animated by CSS (body.live .stops button + nth-child
         delays), so they are left out here to avoid two transforms fighting. */
      var groups = [
        { els: document.querySelectorAll(".top > *"), delay: 50, step: 45 },
        { els: document.querySelectorAll(".panel-copy > *"), delay: 140, step: 55 },
        { els: document.querySelectorAll(".panel-controls > *"), delay: 230, step: 55 }
      ];
      for (var g = 0; g < groups.length; g++) {
        var els = groups[g].els;
        for (var i = 0; i < els.length; i++) {
          animate(els[i], [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ], {
            duration: 460,
            delay: groups[g].delay + i * groups[g].step,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards"
          });
        }
      }
    }
    runLoaderExit();
  }

  /* ---------- captions and shots ---------- */
  function triggerShotPulse() {
    if (!liveHandled) return;
    var now = "now" in performance ? performance.now() : Date.now();
    if (now - shotPulseAt < 140) return;
    shotPulseAt = now;
    pulsePanel();
  }

  function checkCaption(el, key) {
    if (!el) return;
    var txt = el.textContent;
    if (txt === prevText[key]) return;
    prevText[key] = txt;
    /* Pre-live caption writes happen behind the loader; do not start motion
       for a caption the visitor has not seen yet. */
    if (!liveHandled) return;
    restartClass(el, "hb-cap-swap", 900);
    if (key === "capT") triggerShotPulse();
  }

  function pulsePanel() {
    if (!panel || !canAnimate(panel)) return;
    var base = "";
    try { base = getComputedStyle(panel).boxShadow || ""; } catch (e) { base = ""; }
    if (!base || base === "none") base = "0 28px 70px rgba(0,0,0,.5), inset 0 1px 0 rgba(238,244,252,.14)";
    /* Same number/type of shadow layers in both keyframes so the browser can
       interpolate the glow smoothly. */
    var baseShadow = base + ", 0 0 0 1px rgba(158,200,255,0), 0 0 38px rgba(158,200,255,0)";
    var glowShadow = base + ", 0 0 0 1px rgba(158,200,255,.4), 0 0 38px rgba(158,200,255,.16)";
    animate(panel, [
      { boxShadow: baseShadow },
      { boxShadow: glowShadow, offset: 0.38 },
      { boxShadow: baseShadow }
    ], { duration: 640, easing: "ease-out" });
  }

  function bindCaption(el, key) {
    if (!el) return;
    prevText[key] = el.textContent;
    var mo = new MutationObserver(function () { checkCaption(el, key); });
    mo.observe(el, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- stops rail ---------- */
  /* The shared engine owns horizontal centring of the active stop
     (stopsEl.scrollTo with smooth behaviour). We only add pop feedback so two
     scroll animations never fight over stopsEl.scrollLeft. */
  function popStop(btn) {
    if (!btn || !canAnimate(btn)) return;
    var num = btn.querySelector("i");
    if (num) {
      animate(num, [
        { transform: "scale(1)" },
        { transform: "scale(1.3)", offset: 0.42 },
        { transform: "scale(1)" }
      ], { duration: 380, easing: "cubic-bezier(.2,.7,.2,1)" });
    }
    animate(btn, [
      { transform: "scale(1)" },
      { transform: "scale(1.045)", offset: 0.4 },
      { transform: "scale(1)" }
    ], { duration: 340, easing: "ease-out" });
  }

  function animateStops(list) {
    if (!list || !list.length || prefersReduce()) return;
    for (var i = 0; i < list.length; i++) {
      animate(list[i], [
        { opacity: 0, transform: "translateY(6px) scale(.96)" },
        { opacity: 1, transform: "translateY(0) scale(1)" }
      ], {
        duration: 340,
        delay: Math.min(i * 26, 220),
        easing: "cubic-bezier(.2,.7,.2,1)",
        fill: "backwards"
      });
    }
  }

  function observeStops() {
    if (!stopsEl) return;
    Array.prototype.forEach.call(stopsEl.querySelectorAll("button"), function (b) {
      if (seenStops) seenStops.add(b);
      if (b.getAttribute("aria-current") === "true") currentStop = b;
    });

    var childMo = new MutationObserver(function (muts) {
      var added = [];
      for (var m = 0; m < muts.length; m++) {
        if (muts[m].type !== "childList") continue;
        var nodes = muts[m].addedNodes;
        for (var n = 0; n < nodes.length; n++) {
          var node = nodes[n];
          if (!node || node.nodeType !== 1) continue;
          if (node.tagName === "BUTTON") {
            if (!seenStops || !seenStops.has(node)) added.push(node);
          } else if (node.querySelectorAll) {
            Array.prototype.forEach.call(node.querySelectorAll("button"), function (b) {
              if (!seenStops || !seenStops.has(b)) added.push(b);
            });
          }
        }
      }
      if (!added.length) return;
      for (var a = 0; a < added.length; a++) { if (seenStops) seenStops.add(added[a]); }
      animateStops(added);
      if (liveHandled) {
        requestAnimationFrame(function () {
          var cur = stopsEl.querySelector('button[aria-current="true"]');
          if (!cur) return;
          if (cur !== currentStop) { currentStop = cur; popStop(cur); }
        });
      }
    });
    childMo.observe(stopsEl, { childList: true });

    var attrMo = new MutationObserver(function (muts) {
      for (var m = 0; m < muts.length; m++) {
        var mut = muts[m];
        if (mut.type !== "attributes" || mut.attributeName !== "aria-current") continue;
        var btn = mut.target;
        if (!btn || btn.nodeType !== 1) continue;
        if (btn.getAttribute("aria-current") !== "true") continue;
        if (btn === currentStop) continue;
        currentStop = btn;
        if (!liveHandled) continue;
        popStop(btn);
      }
    });
    attrMo.observe(stopsEl, { attributes: true, attributeFilter: ["aria-current"], subtree: true });
  }

  /* ---------- play button ---------- */
  function observePlay() {
    if (!playBtn) return;
    prevPlayLabel = playBtn.getAttribute("aria-label");
    var mo = new MutationObserver(function () {
      var label = playBtn.getAttribute("aria-label");
      if (label === prevPlayLabel) return;
      prevPlayLabel = label;
      restartClass(playBtn, "hb-play-pulse", 520);
      var svg = playBtn.querySelector("svg");
      if (svg) {
        animate(svg, [
          { transform: "scale(.55) rotate(-24deg)", opacity: 0.35 },
          { transform: "scale(1.06) rotate(3deg)", opacity: 1, offset: 0.7 },
          { transform: "scale(1) rotate(0deg)", opacity: 1 }
        ], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    });
    mo.observe(playBtn, { attributes: true, attributeFilter: ["aria-label"] });

    playBtn.addEventListener("click", function () {
      var controls = panel && panel.querySelector(".panel-controls");
      if (controls) {
        animate(controls, [
          { transform: "scale(1)" },
          { transform: "scale(.994)", offset: 0.45 },
          { transform: "scale(1)" }
        ], { duration: 240, easing: "ease-out" });
      }
    }, { passive: true });
  }

  /* ---------- scrubber ---------- */
  function updateScrubPct() {
    if (!scrub) return;
    var min = isFinite(+scrub.min) ? +scrub.min : 0;
    var max = isFinite(+scrub.max) ? +scrub.max : 100;
    var val = +scrub.value;
    var pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    pct = Math.max(0, Math.min(100, pct));
    scrub.style.setProperty("--hb-p", pct.toFixed(2) + "%");
  }
  function markScrub(held) {
    if (!scrub) return;
    scrub.classList.add("is-scrubbing");
    if (scrubTimer) { clearTimeout(scrubTimer); scrubTimer = 0; }
    if (!held) {
      scrubTimer = setTimeout(function () {
        scrub.classList.remove("is-scrubbing");
        scrubTimer = 0;
      }, 190);
    }
  }
  function endScrub() {
    if (!scrub || !scrubHeld) return;
    scrubHeld = false;
    markScrub(false);
  }
  function initScrub() {
    if (!scrub) return;
    updateScrubPct();
    scrub.addEventListener("input", function () {
      updateScrubPct();
      markScrub(scrubHeld);
    }, { passive: true });
    scrub.addEventListener("pointerdown", function () {
      scrubHeld = true;
      markScrub(true);
    }, { passive: true });
    scrub.addEventListener("change", function () {
      updateScrubPct();
      if (!scrubHeld) markScrub(false);
    }, { passive: true });
    scrub.addEventListener("blur", function () {
      scrubHeld = false;
      if (scrubTimer) { clearTimeout(scrubTimer); scrubTimer = 0; }
      scrub.classList.remove("is-scrubbing");
    });
    window.addEventListener("pointerup", endScrub, { passive: true });
    window.addEventListener("pointercancel", endScrub, { passive: true });
  }

  /* ---------- loader ---------- */
  function runLoaderExit() {
    if (!loader) return;
    loader.classList.add("hb-ld-exit");
    loader.style.pointerEvents = "none";
    if (prefersReduce() || typeof document.createElement !== "function") {
      loader.classList.remove("hb-ld-exit", "hb-ld-active");
      loader.style.pointerEvents = "";
      return;
    }
    var sweep = document.createElement("i");
    sweep.className = "hb-ld-sweep";
    sweep.setAttribute("aria-hidden", "true");
    sweep.style.cssText = "position:absolute;inset:0;z-index:7;pointer-events:none;background:linear-gradient(105deg,transparent 32%,rgba(158,200,255,.22) 50%,rgba(255,255,255,.12) 56%,transparent 68%);transform:translateX(-100%);";
    loader.appendChild(sweep);
    function removeSweep() {
      if (sweep && sweep.parentNode) sweep.parentNode.removeChild(sweep);
      loader.classList.remove("hb-ld-exit");
    }
    if (canAnimate(sweep)) {
      var a = animate(sweep, [
        { transform: "translateX(-100%)" },
        { transform: "translateX(100%)" }
      ], { duration: 650, easing: "cubic-bezier(.3,.1,.3,1)" });
      if (a && a.finished && a.finished.then) a.finished.then(removeSweep, removeSweep);
      else setTimeout(removeSweep, 760);
    } else {
      setTimeout(removeSweep, 0);
    }
    setTimeout(function () { loader.classList.remove("hb-ld-active"); }, 760);
  }

  function initLoader() {
    loader = document.getElementById("loader");
    ldPct = document.getElementById("ldPct");
    if (loader) loader.classList.add("hb-ld-active");
    if (ldPct) {
      var prevPct = ldPct.textContent;
      var mo = new MutationObserver(function () {
        if (ldPct.textContent === prevPct) return;
        prevPct = ldPct.textContent;
        animate(ldPct, [
          { opacity: 0.5, filter: "brightness(1.7)" },
          { opacity: 1, filter: "brightness(1)" }
        ], { duration: 280, easing: "ease-out" });
      });
      mo.observe(ldPct, { childList: true, characterData: true, subtree: true });
    }
    var fill = document.getElementById("ldFill");
    if (fill) {
      var fillMo = new MutationObserver(function () {
        if (loader) loader.classList.add("hb-ld-active");
      });
      fillMo.observe(fill, { attributes: true, attributeFilter: ["style"] });
    }
  }

  /* ---------- interaction hint + stop press feedback ---------- */
  function initSceneInteraction() {
    scene = document.getElementById("scene");
    if (scene) {
      scene.addEventListener("pointerdown", function () {
        if (interacted) return;
        interacted = true;
        if (panel) panel.classList.add("has-interacted");
        var keys = document.querySelector(".panel-keys");
        if (keys) {
          keys.classList.add("has-interacted");
          animate(keys, [
            { opacity: 1 },
            { opacity: 0.58 }
          ], { duration: 600, easing: "ease-out", fill: "forwards" });
        }
      }, { passive: true, once: true });
    }
    if (stopsEl) {
      stopsEl.addEventListener("pointerdown", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("button") : null;
        if (!btn || btn.disabled) return;
        animate(btn, [
          { transform: "scale(1)" },
          { transform: "scale(.93)" },
          { transform: "scale(1.02)" },
          { transform: "scale(1)" }
        ], { duration: 300, easing: "ease-out" });
      }, { passive: true });
    }
  }

  function init() {
    if (!document.body) return;
    /* No full-screen sheen layer: shot changes stay in the caption panel. */
    panel = document.querySelector(".panel");
    capT = document.getElementById("capT");
    capS = document.getElementById("capS");
    stopNow = document.getElementById("stopNow");
    stopsEl = document.getElementById("stops");
    playBtn = document.getElementById("play");
    scrub = document.getElementById("scrub");

    bindCaption(capT, "capT");
    bindCaption(capS, "capS");
    bindCaption(stopNow, "stopNow");
    /* Shared tour-engine dispatches hb:shotchange; tour.html's inline engine
       does not, so the caption observer above also triggers the same pulse. */
    document.addEventListener("hb:shotchange", function () {
      if (liveHandled) triggerShotPulse();
    });

    observeStops();
    observePlay();
    initScrub();
    initLoader();
    initSceneInteraction();

    var bodyMo = new MutationObserver(function () {
      if (!document.body.classList.contains("live") || liveHandled) return;
      handleLive();
    });
    bodyMo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    if (document.body.classList.contains("live")) handleLive();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

;
