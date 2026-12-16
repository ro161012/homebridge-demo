/* HomeBridge — data & visualisation motion hooks.
   Count-ups for static figures, pulse feedback for dynamic values, stepped
   blueprint route, gantt reveal, list staggers and form progress pulse.
   Plain IIFE, defensive, no preventDefault, never rewrites JS-owned values. */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__hbDataVizLoaded) return;
  window.__hbDataVizLoaded = true;

  var rootEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce = !!(mqReduce && mqReduce.matches);
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var activeCounts = new Map();
  var pulseTimers = new WeakMap();
  var boundPulse = new WeakSet();
  var seen = new WeakSet();
  var waiters = new Map();
  var observers = [];
  var io = null;
  var barTimer = 0;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function now() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function canAnimate() {
    return !reduce && typeof Element !== "undefined" && Element.prototype &&
      typeof Element.prototype.animate === "function";
  }
  function raf(fn) {
    if (typeof window.requestAnimationFrame === "function") return window.requestAnimationFrame(fn);
    return window.setTimeout(function () { fn(now()); }, 16);
  }
  function cancelRaf(id) {
    if (typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(id);
    else window.clearTimeout(id);
  }

  /* ---------------- numeric parsing / formatting ---------------- */
  function parseNumeric(str) {
    if (typeof str !== "string") return null;
    var m = /^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(str);
    if (!m) return null;
    var raw = m[2];
    var num = parseFloat(raw.replace(/,/g, ""));
    if (!isFinite(num)) return null;
    var dec = raw.indexOf(".") !== -1 ? raw.split(".")[1].length : 0;
    return { prefix: m[1], num: num, suffix: m[3], dec: dec, group: raw.indexOf(",") !== -1 };
  }

  function formatNumeric(value, dec, group) {
    var s = Number(value).toFixed(dec);
    if (group) {
      var parts = s.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      s = parts.join(".");
    }
    return s;
  }

  function primaryTextNode(el) {
    if (!el) return null;
    if (el.nodeType === 3) return /\d/.test(el.nodeValue || "") ? el : null;
    if (typeof document.createTreeWalker !== "function") return null;
    var walker = document.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && /\d/.test(node.nodeValue)) return node;
    }
    return null;
  }

  /* ---------------- count-up ---------------- */
  function countNode(node, duration, delay) {
    if (!node || reduce || typeof window.requestAnimationFrame !== "function") return;
    if (activeCounts.has(node)) return;
    var original = node.nodeValue;
    var parsed = parseNumeric(original);
    if (!parsed) return;

    /* Hold the element's current width so growing digits cannot shift nearby layout. */
    var host = node.parentElement;
    var prevMinWidth = null;
    if (host && host.style) {
      try {
        var hostW = host.getBoundingClientRect().width;
        if (hostW > 0) {
          prevMinWidth = host.style.minWidth;
          host.style.minWidth = hostW.toFixed(1) + "px";
        }
      } catch (e) { prevMinWidth = null; }
    }
    function releaseHost() {
      if (host && host.style && prevMinWidth !== null) {
        host.style.minWidth = prevMinWidth;
        prevMinWidth = null;
      }
    }

    var startTs = null;
    var rafId = 0;
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      if (rafId) cancelRaf(rafId);
      rafId = 0;
      if (node.nodeValue !== original) node.nodeValue = original;
      releaseHost();
      activeCounts.delete(node);
    }

    function step(ts) {
      if (done) return;
      if (startTs === null) startTs = ts;
      var elapsed = ts - startTs - delay;
      if (elapsed < 0) {
        rafId = raf(step);
        return;
      }
      var p = Math.min(1, elapsed / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = parsed.num * eased;
      node.nodeValue = parsed.prefix + formatNumeric(value, parsed.dec, parsed.group) + parsed.suffix;
      if (p < 1) {
        rafId = raf(step);
      } else {
        done = true;
        rafId = 0;
        node.nodeValue = original;
        releaseHost();
        activeCounts.delete(node);
      }
    }

    activeCounts.set(node, { finish: finish });
    /* Start from zero immediately so delayed rows/totals do not flash the final value first. */
    node.nodeValue = parsed.prefix + formatNumeric(0, parsed.dec, parsed.group) + parsed.suffix;
    rafId = raf(step);
  }

  /* ---------------- visibility helper ---------------- */
  function ensureIO() {
    if (io || !("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var cb = waiters.get(entry.target);
        if (!cb) return;
        waiters.delete(entry.target);
        try { io.unobserve(entry.target); } catch (e) {}
        try { cb(entry.target); } catch (e) {}
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  }

  function onceVisible(el, cb) {
    if (!el || seen.has(el)) return;
    seen.add(el);
    if (!("IntersectionObserver" in window)) {
      try { cb(el); } catch (e) {}
      return;
    }
    ensureIO();
    waiters.set(el, cb);
    io.observe(el);
  }

  /* ---------------- WAAPI list stagger ---------------- */
  function staggerChildren(list, step, duration) {
    if (!list || reduce || !canAnimate()) return;
    var items = [];
    for (var i = 0; i < list.children.length; i++) {
      if (list.children[i].tagName === "LI") items.push(list.children[i]);
    }
    items.forEach(function (el, idx) {
      try {
        el.animate(
          [
            { opacity: 0, transform: "translateY(10px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ],
          { duration: duration || 400, delay: idx * (step || 55), easing: EASE, fill: "backwards" }
        );
      } catch (e) {}
    });
  }

  /* ---------------- static count-ups ---------------- */
  function initCountUps() {
    var stats = $(".browse-stats");
    if (stats) {
      onceVisible(stats, function () {
        if (reduce) return;
        $$("dd", stats).forEach(function (dd, idx) {
          var node = primaryTextNode(dd);
          if (node) countNode(node, 780, idx * 85);
        });
      });
    }

    var heroPrice = $(".hero-price");
    if (heroPrice) {
      onceVisible(heroPrice, function () {
        if (reduce) return;
        var node = primaryTextNode(heroPrice);
        if (node) countNode(node, 820, 180);
      });
    }

    var ledger = $(".ledger-visual");
    if (ledger) {
      onceVisible(ledger, function () {
        if (reduce) return;
        var rows = $$("dl > div", ledger);
        if (canAnimate()) {
          rows.forEach(function (row, idx) {
            try {
              row.animate(
                [
                  { opacity: 0, transform: "translateY(12px)" },
                  { opacity: 1, transform: "translateY(0px)" }
                ],
                { duration: 420, delay: idx * 70, easing: EASE, fill: "backwards" }
              );
            } catch (e) {}
          });
        }
        $$("dl dd", ledger).forEach(function (dd, idx) {
          var node = primaryTextNode(dd);
          if (node) countNode(node, 760, 80 + idx * 90);
        });
        var total = $(".ledger-total b", ledger);
        if (total) {
          var totalNode = primaryTextNode(total);
          if (totalNode) countNode(totalNode, 900, 340);
        }
      });
    }

    var schedule = $(".schedule-visual") || $(".schedule-head");
    if (schedule) {
      onceVisible(schedule, function () {
        if (reduce) return;
        var head = $(".schedule-head b", schedule);
        if (!head) return;
        var node = primaryTextNode(head);
        if (node) countNode(node, 700, 80);
      });
    }
  }

  /* ---------------- gantt reveal ---------------- */
  function initGantt() {
    var gantt = $(".gantt");
    var blocks = $$(".gantt-block");
    if (!gantt || !blocks.length) return;
    blocks.forEach(function (block, idx) {
      block.style.setProperty("--hb-dv-i", String(idx));
      block.style.setProperty("--hb-dv-delay", (idx * 110) + "ms");
    });
    onceVisible(gantt, function () {
      blocks.forEach(function (block) { block.classList.add("is-in"); });
    });
  }

  /* ---------------- blueprint nodes ----------------
     portal.css owns the continuous scroll-driven stroke draw via
     --process-p on .bp-route. Only node state classes are updated here. */
  function initBlueprint() {
    var stage = $("#processStage");
    if (!stage) return;
    var nodes = $$(".bp-node");

    function apply() {
      var raw = parseInt(stage.getAttribute("data-step") || "0", 10);
      if (!isFinite(raw)) raw = 0;
      var count = nodes.length || 5;
      var step = Math.max(0, Math.min(count - 1, raw));
      nodes.forEach(function (node, idx) {
        node.classList.toggle("is-passed", idx <= step);
        node.classList.toggle("is-current", idx === step);
      });
    }

    apply();
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(apply);
      mo.observe(stage, { attributes: true, attributeFilter: ["data-step"] });
      observers.push(mo);
    }
  }

  /* ---------------- coord list + owner steps stagger ---------------- */
  function initStaggers() {
    var coord = $(".coord-list");
    if (coord) onceVisible(coord, function () { staggerChildren(coord, 55, 400); });
    var ownerSteps = $(".owner-steps");
    if (ownerSteps) onceVisible(ownerSteps, function () { staggerChildren(ownerSteps, 60, 400); });
  }

  /* ---------------- dynamic value pulses ---------------- */
  function pulseDesignCount(el) {
    if (!el || reduce) return;
    if (typeof el.animate === "function") {
      try {
        el.animate(
          [
            { boxShadow: "0 0 0 0 rgba(158,200,255,.55)", borderColor: "rgba(158,200,255,.9)" },
            { boxShadow: "0 0 0 7px rgba(158,200,255,0)", borderColor: "rgba(216,232,250,.16)" }
          ],
          { duration: 440, easing: "ease-out" }
        );
      } catch (e) {}
    }
  }

  function pulseEl(el) {
    if (!el || reduce) return;
    if (el.id === "pieceCount" || (el.closest && el.closest(".st-count"))) {
      pulseDesignCount(el.closest ? (el.closest(".st-count") || el) : el);
      return;
    }
    el.classList.remove("hb-dv-pop");
    /* restart the keyframe */
    void el.offsetWidth;
    el.classList.add("hb-dv-pop");
    var old = pulseTimers.get(el);
    if (old) window.clearTimeout(old);
    pulseTimers.set(el, window.setTimeout(function () {
      el.classList.remove("hb-dv-pop");
    }, 520));
  }

  function bindPulse(el) {
    if (!el || el.nodeType !== 1 || boundPulse.has(el)) return;
    boundPulse.add(el);
    if (typeof MutationObserver === "undefined") return;
    var mo = new MutationObserver(function () { pulseEl(el); });
    mo.observe(el, { childList: true, characterData: true, subtree: true });
    observers.push(mo);
  }

  function scanAdded(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.matches && node.matches(".price")) {
      bindPulse(node);
      if (node.classList.contains("fee")) pulseEl(node);
    }
    if (node.querySelectorAll) {
      $$(".price", node).forEach(function (el) {
        bindPulse(el);
        if (el.classList.contains("fee")) pulseEl(el);
      });
    }
  }

  function initPulses() {
    var ids = ["#budgetOut", "#stepCounter", "#proofCounter", "#formCount", "#savedCount", "#resultCount", "#ldPct", "#pieceCount"];
    ids.forEach(function (sel) {
      var el = $(sel);
      if (el) bindPulse(el);
    });
    $$(".price").forEach(bindPulse);

    var fBudget = $("#fBudget");
    if (fBudget) {
      fBudget.addEventListener("input", function () {
        pulseEl($("#budgetOut"));
      }, { passive: true });
    }

    var bar = $("#formProgressBar");
    if (bar && typeof MutationObserver !== "undefined") {
      var barMo = new MutationObserver(function () {
        if (reduce) return;
        bar.classList.remove("hb-dv-bar-pulse");
        void bar.offsetWidth;
        bar.classList.add("hb-dv-bar-pulse");
        if (barTimer) window.clearTimeout(barTimer);
        barTimer = window.setTimeout(function () {
          bar.classList.remove("hb-dv-bar-pulse");
        }, 620);
      });
      barMo.observe(bar, { attributes: true, attributeFilter: ["style"] });
      observers.push(barMo);
    }

    if (typeof MutationObserver !== "undefined" && document.body) {
      var bodyMo = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          if (!m.addedNodes) return;
          for (var i = 0; i < m.addedNodes.length; i++) scanAdded(m.addedNodes[i]);
        });
      });
      bodyMo.observe(document.body, { childList: true, subtree: true });
      observers.push(bodyMo);
    }
  }

  /* ---------------- reduced-motion changes ---------------- */
  function applyReduce(next) {
    reduce = !!next;
    if (reduce) {
      rootEl.classList.remove("hb-dv-on");
      activeCounts.forEach(function (info) { info.finish(); });
      activeCounts.clear();
      if (barTimer) { window.clearTimeout(barTimer); barTimer = 0; }
      var bar = $("#formProgressBar");
      if (bar) bar.classList.remove("hb-dv-bar-pulse");
    } else {
      rootEl.classList.add("hb-dv-on");
    }
  }

  if (mqReduce) {
    if (typeof mqReduce.addEventListener === "function") {
      mqReduce.addEventListener("change", function (e) { applyReduce(e.matches); });
    } else if (typeof mqReduce.addListener === "function") {
      mqReduce.addListener(function (e) { applyReduce(e.matches); });
    }
  }

  /* ---------------- init ---------------- */
  function init() {
    if (!document.body) return;
    initBlueprint();
    initCountUps();
    initGantt();
    initStaggers();
    initPulses();
    /* Arm gantt hiding only after observers are wired, so bars cannot stick hidden. */
    if (!reduce) rootEl.classList.add("hb-dv-on");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
