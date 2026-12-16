/* HomeBridge portal — WAAPI motion for dynamically rendered UI (cards, modals, forms, toast).
   Add-on only: observes DOM rendered by portal.js. No app logic, timers, focus or default actions change. */
(function () {
  "use strict";
  if (window.__hbPortalCards) return;
  window.__hbPortalCards = true;

  var EASE = "cubic-bezier(.2,.7,.2,1)", EASE_OUT = "cubic-bezier(.22,.61,.36,1)";
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var hasWAAPI = typeof Element !== "undefined" && typeof Element.prototype.animate === "function";
  var hasIndiv = typeof CSS !== "undefined" && typeof CSS.supports === "function" &&
    CSS.supports("translate", "0 1px") && CSS.supports("scale", "1.01") && CSS.supports("rotate", "1deg");
  var hasMO = typeof MutationObserver !== "undefined";
  function reduced() { return !!(mqReduce && mqReduce.matches); }
  function finePointer() { return !!(mqFine && mqFine.matches); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function arr(l) { return Array.prototype.slice.call(l || []); }
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  /* Safe animation entry point: no-op on reduced motion, missing WAAPI, or detached nodes. */
  function anim(el, frames, opts) {
    if (!el || !hasWAAPI || reduced() || !el.animate) return null;
    if ("isConnected" in el && !el.isConnected) return null;
    try { return el.animate(frames, Object.assign({ duration: 380, easing: EASE, fill: "backwards" }, opts || {})); }
    catch (err) { return null; }
  }
  /* motion-portal.css already animates many modal/card/toast children. Skip our
     WAAPI duplicate on those nodes so opacity/translate are not animated twice. */
  function cssDrives(el) {
    if (!el || !window.getComputedStyle) return false;
    try {
      var cs = window.getComputedStyle(el);
      if (!cs || !cs.animationName || cs.animationName === "none") return false;
      var dur = parseFloat(cs.animationDuration) || 0;
      return dur > 0.02;
    } catch (err) { return false; }
  }
  function animUnlessCss(el, frames, opts) {
    if (cssDrives(el)) return null;
    return anim(el, frames, opts);
  }
  /* Individual transform properties compose with existing CSS transforms; fallback is opacity only. */
  function rise(y, scaleFrom, opacityFrom) {
    var o = opacityFrom == null ? 0 : opacityFrom;
    if (!hasIndiv) return [{ opacity: o }, { opacity: 1 }];
    var a = { opacity: o }, b = { opacity: 1 };
    scaleFrom = scaleFrom == null ? 1 : scaleFrom;
    if (y) { a.translate = "0 " + y + "px"; b.translate = "0 0"; }
    if (scaleFrom !== 1) { a.scale = String(scaleFrom); b.scale = "1"; }
    return [a, b];
  }
  function popFrames(high) {
    high = high || 1.08;
    if (hasIndiv) return [{ scale: "1", opacity: 1 }, { scale: String(high), opacity: 0.88, offset: 0.36 }, { scale: "1", opacity: 1 }];
    return [{ opacity: 1 }, { opacity: 0.68, offset: 0.36 }, { opacity: 1 }];
  }
  function pop(el, high, duration) { return anim(el, popFrames(high), { duration: duration || 280, easing: EASE }); }
  function flash(el, high, duration) {
    if (!el) return null;
    var frames = hasIndiv
      ? [{ opacity: 0.35, scale: "0.55" }, { opacity: 1, scale: String(high || 1.2), offset: 0.58 }, { opacity: 1, scale: "1" }]
      : [{ opacity: 0.35 }, { opacity: 1 }];
    return anim(el, frames, { duration: duration || 340, easing: EASE, fill: "backwards" });
  }

  /* Ring-and-dots burst at a clicked save button. */
  function burst(x, y, strong) {
    if (reduced() || !hasWAAPI || !document.body) return;
    var wrap = document.createElement("span");
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.cssText = "position:fixed;left:" + Math.round(x) + "px;top:" + Math.round(y) + "px;width:0;height:0;pointer-events:none;z-index:300;";
    var ring = document.createElement("i");
    ring.style.cssText = "position:absolute;left:-14px;top:-14px;width:28px;height:28px;border:2px solid var(--cobalt,#1747d1);border-radius:50%;opacity:.85;";
    wrap.appendChild(ring);
    var dots = [];
    if (strong) for (var i = 0; i < 6; i++) {
      var dot = document.createElement("i");
      dot.style.cssText = "position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:var(--cobalt,#1747d1);";
      wrap.appendChild(dot); dots.push(dot);
    }
    document.body.appendChild(wrap);
    var any = false, last = anim(ring, hasIndiv
      ? [{ opacity: 0.8, scale: "0.45" }, { opacity: 0, scale: "1.75" }]
      : [{ opacity: 0.8 }, { opacity: 0 }], { duration: 440, easing: EASE_OUT, fill: "forwards" });
    if (last) any = true;
    for (var j = 0; j < dots.length; j++) {
      var ang = (Math.PI * 2 * j) / dots.length - Math.PI / 2, dist = 24 + (j % 2) * 10;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      var a = anim(dots[j], hasIndiv
        ? [{ opacity: 1, translate: "0 0", scale: "1" }, { opacity: 0, translate: dx.toFixed(1) + "px " + dy.toFixed(1) + "px", scale: "0.4" }]
        : [{ opacity: 1 }, { opacity: 0 }], { duration: 430, easing: EASE_OUT, fill: "forwards" });
      if (a) { any = true; last = a; }
    }
    var remove = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    if (!any) { remove(); return; }
    if (last && last.finished && typeof last.finished.then === "function") last.finished.then(remove, remove);
    window.setTimeout(remove, 700);
  }

  function celebrateSave(btn, savedNow) {
    if (!btn) return;
    var r = btn.getBoundingClientRect ? btn.getBoundingClientRect() : null;
    if (r && r.width && r.height) burst(r.left + r.width / 2, r.top + r.height / 2, savedNow);
    if (hasIndiv) {
      anim(btn, savedNow
        ? [{ scale: "1" }, { scale: "0.86", offset: 0.28 }, { scale: "1.16", offset: 0.62 }, { scale: "1" }]
        : [{ scale: "1" }, { scale: "0.9", offset: 0.4 }, { scale: "1" }],
        { duration: savedNow ? 380 : 250, easing: EASE });
    } else anim(btn, [{ opacity: 1 }, { opacity: 0.62, offset: 0.35 }, { opacity: 1 }], { duration: 250, easing: EASE });
    var svg = btn.querySelector("svg");
    if (svg && hasIndiv) {
      anim(svg, savedNow
        ? [{ scale: "1", rotate: "0deg" }, { scale: "1.35", rotate: "-12deg", offset: 0.45 }, { scale: "1", rotate: "0deg" }]
        : [{ scale: "1" }, { scale: "0.82", offset: 0.4 }, { scale: "1" }],
        { duration: savedNow ? 420 : 250, easing: EASE });
    }
  }

  /* ---- 1. Listing grid cards, view swap, hover tilt variables ---- */
  var seenCards = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  var swapNext = false, swapTimer = 0, swapClassTimer = 0;

  function resetTilt(card) {
    if (!card || !card.style) return;
    card.style.setProperty("--hb-rx", "0deg"); card.style.setProperty("--hb-ry", "0deg");
    card.style.setProperty("--hb-mx", "50%"); card.style.setProperty("--hb-my", "50%");
  }

  function runCardEntrance(cards, swap, force) {
    if (!cards || !cards.length) return;
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card || !card.classList || !card.classList.contains("listing-card")) continue;
      if (seenCards && !force && seenCards.has(card)) continue;
      if (seenCards) seenCards.add(card);
      card.classList.add("hb-pc-card");
      var idx = Math.min(shown, 9); // stagger capped at 10 cards
      var delay = (swap ? 10 : 24) + idx * 24;
      /* portal.css runs cardIn on every new .listing-card; use WAAPI only as a fallback. */
      animUnlessCss(card, rise(14, swap ? 0.97 : 0.985, 0), { duration: 380, delay: delay, easing: EASE });
      var media = card.querySelector(".listing-media");
      if (media) anim(media, [{ opacity: 0.55 }, { opacity: 1 }], { duration: 420, delay: delay + 20, easing: EASE_OUT, fill: "backwards" });
      shown++;
    }
  }

  function onGridMutations(muts) {
    var grid = $("#grid");
    if (!grid) return;
    var added = [];
    muts.forEach(function (m) {
      arr(m.addedNodes).forEach(function (n) {
        if (!n || n.nodeType !== 1) return;
        if (n.classList && n.classList.contains("listing-card")) added.push(n);
        else if (n.querySelectorAll) added = added.concat($$(".listing-card", n));
        if (n.classList && n.classList.contains("empty-grid")) animUnlessCss(n, rise(10, 0.98, 0), { duration: 320, easing: EASE });
      });
    });
    var swap = swapNext;
    swapNext = false;
    if (swap) {
      grid.classList.add("hb-layout-swap");
      window.clearTimeout(swapClassTimer);
      swapClassTimer = window.setTimeout(function () { grid.classList.remove("hb-layout-swap"); }, 900);
    }
    if (added.length) runCardEntrance(added, swap, false);
    else if (swap) runCardEntrance($$(".listing-card", grid), true, true);
  }

  function initGrid() {
    var grid = $("#grid");
    if (!grid) return;
    var tiltedCard = null;
    grid.addEventListener("pointermove", function (e) {
      if (!finePointer() || reduced() || e.pointerType === "touch") return;
      var card = e.target && e.target.closest ? e.target.closest(".listing-card") : null;
      if (!card || !grid.contains(card)) return;
      if (tiltedCard && tiltedCard !== card) resetTilt(tiltedCard);
      tiltedCard = card;
      var r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--hb-mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--hb-my", (py * 100).toFixed(1) + "%");
      card.style.setProperty("--hb-ry", ((px - 0.5) * 6).toFixed(2) + "deg");
      card.style.setProperty("--hb-rx", ((0.5 - py) * 6).toFixed(2) + "deg");
    }, { passive: true });
    grid.addEventListener("pointerleave", function () {
      if (tiltedCard) { resetTilt(tiltedCard); tiltedCard = null; }
      $$(".hb-pc-card", grid).forEach(resetTilt);
    }, { passive: true });
    if (hasMO) new MutationObserver(onGridMutations).observe(grid, { childList: true });
    // portal.js renders the first grid before this module loads, so animate existing cards now.
    var initial = $$(".listing-card", grid);
    if (initial.length) runCardEntrance(initial, false, false);
  }

  /* ---- 2. Compare button (saved/result count pulses are owned by motion-data-viz.js and motion-portal.js) ---- */
  function watchCounts() {
    if (!hasMO) return;
    var compareBtn = $("#compareBtn");
    if (compareBtn) new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !compareBtn.hidden) {
          pop(compareBtn, 1.06, 320);
          flash(compareBtn.querySelector("span"), 1.25, 360);
        }
      }
    }).observe(compareBtn, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
  }

  /* ---- 3. Shortlist modal + compare table ---- */
  var shortlistRaf = 0;
  function animateShortlist() {
    var modal = $("#shortlistModal");
    if (!modal || modal.hidden || reduced()) return;
    animUnlessCss(modal.querySelector(".modal-backdrop"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    var body = $("#shortlistBody");
    if (!body) return;
    arr(body.children).forEach(function (el, i) {
      animUnlessCss(el, rise(14, 0.99, 0), { duration: 420, delay: 30 + Math.min(i, 10) * 26, easing: EASE, fill: "backwards" });
    });
    $$(".compare-table tbody tr", body).slice(0, 10).forEach(function (row, i) {
      anim(row, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 120 + i * 22, easing: "ease-out" });
    });
    $$(".best-tag", body).forEach(function (tag) {
      anim(tag, hasIndiv
        ? [{ opacity: 0, scale: "0.6" }, { opacity: 1, scale: "1.12", offset: 0.6 }, { opacity: 1, scale: "1" }]
        : [{ opacity: 0 }, { opacity: 1 }], { duration: 340, delay: 420, easing: EASE });
    });
  }
  function scheduleShortlistAnim() {
    if (shortlistRaf) return;
    shortlistRaf = window.requestAnimationFrame(function () { shortlistRaf = 0; animateShortlist(); });
  }
  function initShortlistMotion() {
    var modal = $("#shortlistModal");
    if (!modal) return;
    if (!hasMO) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !modal.hidden) scheduleShortlistAnim();
      }
    }).observe(modal, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
    var body = $("#shortlistBody");
    if (body) new MutationObserver(function () { if (!modal.hidden) scheduleShortlistAnim(); }).observe(body, { childList: true });
  }

  /* ---- 4. Detail drawer (opens, or swaps content while open) ---- */
  var drawerRaf = 0, drawerMutationAt = 0;
  function animateDrawer() {
    var modal = $("#detailModal"), drawer = $("#drawer");
    if (!modal || modal.hidden || !drawer || reduced()) return;
    animUnlessCss(modal.querySelector(".modal-backdrop"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    var hero = drawer.querySelector(".drawer-hero");
    if (hero) {
      anim(hero, [{ opacity: 0.65 }, { opacity: 1 }], { duration: 340, easing: EASE });
      var heroImg = hero.querySelector("img");
      if (heroImg) anim(heroImg, rise(0, 1.045, 0.82), { duration: 640, easing: EASE_OUT });
      $$(".drawer-hero-top > *", hero).forEach(function (el, i) {
        anim(el, rise(8, 1, 0), { duration: 320, delay: 30 + i * 40, easing: EASE });
      });
    }
    var content = drawer.querySelector(".drawer-content");
    if (!content) return;
    arr(content.children).forEach(function (el, i) {
      animUnlessCss(el, rise(14, 0.992, 0), { duration: 420, delay: 30 + Math.min(i, 10) * 22, easing: EASE, fill: "backwards" });
    });
    $$(".drawer-specs > div", drawer).slice(0, 4).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 320, delay: 100 + i * 45, easing: EASE });
    });
    $$(".drawer-actions > *", drawer).slice(0, 4).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 320, delay: 130 + i * 40, easing: EASE });
    });
    $$(".works-list li, .similar-card", drawer).slice(0, 8).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 300, delay: 160 + i * 28, easing: EASE });
    });
  }
  function scheduleDrawerAnim() {
    if (drawerRaf) return;
    drawerRaf = window.requestAnimationFrame(function () { drawerRaf = 0; animateDrawer(); });
  }
  function initDrawerMotion() {
    var modal = $("#detailModal"), drawer = $("#drawer");
    if (!modal || !drawer) return;
    if (hasMO) {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.attributeName === "hidden" && m.oldValue !== null && !modal.hidden) scheduleDrawerAnim();
        }
      }).observe(modal, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
      // Watch full replacements of #drawer or .drawer-content, but ignore small button text swaps.
      new MutationObserver(function (muts) {
        var hit = false;
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          if (t === drawer || (t.classList && (t.classList.contains("drawer-content") || t.classList.contains("drawer-tabs")))) hit = true;
        }
        if (!hit) return;
        drawerMutationAt = nowMs();
        if (!modal.hidden) scheduleDrawerAnim();
      }).observe(drawer, { childList: true, subtree: true });
    }
    // Tab-like controls that swap inner panels: replay content animation if no DOM mutation already handled it.
    drawer.addEventListener("click", function (e) {
      var tab = e.target && e.target.closest ? e.target.closest('[role="tab"], [data-drawer-tab], .drawer-tab') : null;
      if (!tab) return;
      window.setTimeout(function () { if (!modal.hidden && nowMs() - drawerMutationAt > 140) scheduleDrawerAnim(); }, 70);
    });
  }

  /* ---- 5. Booking modal, form fields, success state ---- */
  var bookRaf = 0;
  function animateBook() {
    var modal = $("#bookModal"), panel = modal && modal.querySelector(".book-panel"), body = $("#bookBody");
    if (!modal || modal.hidden || !panel || !body || reduced()) return;
    animUnlessCss(modal.querySelector(".modal-backdrop"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    var success = body.querySelector(".book-success");
    if (success) {
      var mark = success.querySelector(".success-mark");
      if (mark) {
        animUnlessCss(mark, hasIndiv
          ? [{ opacity: 0, scale: "0.3", rotate: "-22deg" }, { opacity: 1, scale: "1.14", rotate: "4deg", offset: 0.62 }, { opacity: 1, scale: "1", rotate: "0deg" }]
          : [{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: EASE, fill: "backwards" });
      }
      arr(success.children).forEach(function (el, i) {
        if (el === mark || el.classList.contains("success-mark")) return;
        animUnlessCss(el, rise(12, 0.99, 0), { duration: 380, delay: 60 + Math.min(i, 8) * 30, easing: EASE, fill: "backwards" });
      });
      $$(".book-summary > div", success).slice(0, 10).forEach(function (el, i) {
        anim(el, rise(8, 1, 0), { duration: 300, delay: 200 + i * 28, easing: EASE });
      });
      return;
    }
    var head = arr(body.children), headCount = 0;
    head.forEach(function (el) {
      if (el.tagName === "FORM") return;
      animUnlessCss(el, rise(12, 0.992, 0), { duration: 380, delay: 20 + Math.min(headCount, 4) * 28, easing: EASE, fill: "backwards" });
      headCount++;
    });
    var form = body.querySelector("#bookForm");
    if (!form) return;
    var base = 80 + Math.min(headCount, 4) * 24;
    anim(form, rise(14, 1, 0), { duration: 400, delay: base, easing: EASE });
    var fields = $$(".field", form).slice(0, 10);
    fields.forEach(function (el, i) {
      animUnlessCss(el, rise(10, 1, 0), { duration: 320, delay: base + 40 + Math.min(i, 7) * 20, easing: EASE });
    });
    var row = form.querySelector(".book-submit-row");
    if (row) animUnlessCss(row, rise(8, 1, 0), { duration: 320, delay: base + 90 + Math.min(fields.length, 7) * 20, easing: EASE });
  }
  function scheduleBookAnim() {
    if (bookRaf) return;
    bookRaf = window.requestAnimationFrame(function () { bookRaf = 0; animateBook(); });
  }
  function initBookMotion() {
    var modal = $("#bookModal");
    if (!modal || !hasMO) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !modal.hidden) scheduleBookAnim();
      }
    }).observe(modal, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
    var body = $("#bookBody");
    if (body) new MutationObserver(function () { if (!modal.hidden) scheduleBookAnim(); }).observe(body, { childList: true });
  }

  /* ---- 6. Match finder result ---- */
  var matchRaf = 0;
  function animateMatch() {
    var root = $("#matchResult");
    if (!root || !root.firstElementChild || reduced()) return;
    if (hasIndiv) anim(root, [{ scale: "0.985" }, { scale: "1" }], { duration: 340, easing: EASE });
    arr(root.children).forEach(function (el, i) {
      animUnlessCss(el, rise(14, 0.985, 0), { duration: 420, delay: i * 55, easing: EASE });
    });
    var body = root.querySelector(".match-result-body");
    if (body) arr(body.children).forEach(function (el, i) {
      anim(el, rise(12, 1, 0), { duration: 360, delay: 100 + i * 32, easing: EASE });
    });
    var empty = root.querySelector(".match-empty");
    if (empty) arr(empty.children).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 320, delay: 40 + i * 32, easing: EASE });
    });
  }
  function scheduleMatchAnim() {
    if (matchRaf) return;
    matchRaf = window.requestAnimationFrame(function () { matchRaf = 0; animateMatch(); });
  }
  function initMatchMotion() {
    var root = $("#matchResult");
    if (!root) return;
    if (hasMO) new MutationObserver(scheduleMatchAnim).observe(root, { childList: true });
    if (root.firstElementChild) scheduleMatchAnim();
  }

  /* ---- 7. Toast ---- */
  var toastRaf = 0;
  function animateToast() {
    var toast = $("#toast");
    if (!toast || toast.hidden || reduced()) return;
    animUnlessCss(toast, hasIndiv
      ? [{ opacity: 0, translate: "0 16px", scale: "0.96" }, { opacity: 1, translate: "0 0", scale: "1" }]
      : [{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: EASE });
    arr(toast.children).forEach(function (el, i) {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 40 + i * 40, easing: "ease-out" });
    });
  }
  function scheduleToastAnim() {
    if (toastRaf) return;
    toastRaf = window.requestAnimationFrame(function () { toastRaf = 0; animateToast(); });
  }
  function initToastMotion() {
    var toast = $("#toast");
    if (!toast || !hasMO) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !toast.hidden) scheduleToastAnim();
      }
    }).observe(toast, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
    new MutationObserver(function () { if (!toast.hidden) scheduleToastAnim(); }).observe(toast, { childList: true });
  }

  /* ---- 8. Delegated click feedback ---- */
  function initClicks() {
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement);
      if (!t || !t.closest) return;
      // View-mode switch: portal.js replaces #grid during this click; flag it for the observer.
      if (t.closest("[data-view-mode]")) {
        swapNext = true;
        window.clearTimeout(swapTimer);
        swapTimer = window.setTimeout(function () { swapNext = false; }, 220);
        return;
      }
      var heart = t.closest(".save-btn, [data-save], [data-drawer-save], #savedBtn");
      if (heart) {
        if (heart.id === "savedBtn") pop(heart, 1.05, 260);
        else celebrateSave(heart, heart.getAttribute("aria-pressed") === "true");
        return;
      }
      var btn = t.closest(".hero-caption-btn, [data-open-shortlist], #compareBtn");
      if (btn) { pop(btn, 1.06, 280); return; }
      /* Match chips already get motion-portal.css hbPChipPop on aria-pressed=true. */
      var reset = t.closest("#matchReset, [data-match-reset], #surpriseBtn");
      if (reset) { pop(reset, 1.06, 280); }
    });
  }

  function init() {
    if (window.__hbPortalCardsInit) return;
    window.__hbPortalCardsInit = true;
    initGrid();
    watchCounts();
    initShortlistMotion();
    initDrawerMotion();
    initBookMotion();
    initMatchMotion();
    initToastMotion();
    initClicks();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
