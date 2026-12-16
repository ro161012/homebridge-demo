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
