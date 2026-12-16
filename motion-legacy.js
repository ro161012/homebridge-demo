/* HomeBridge legacy motion script.
   Pairs with motion-legacy.css. Runs only on legacy pages:
   - tour-opt.html (old standalone tour, marked by #loading + #scene + #stops)
   - legacy homepage/browse/list markup (old .band + #route app, marked by #fBudgetOut or .nav a[data-view] + #scrim)
   Modern portal.html, design.html, tour.html and tour-house.html are left alone. */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;

  var docEl = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce = !!(mq && mq.matches);
  if (mq) {
    var onMq = function (e) { reduce = e.matches; };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function direct(root, sel) {
    if (!root || !root.children) return [];
    return Array.prototype.filter.call(root.children, function (el) {
      return el.matches ? el.matches(sel) : false;
    });
  }
  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function reflow(el) { return el && el.offsetWidth; }
  function restartClass(el, cls, hold) {
    if (!el) return;
    el.classList.remove(cls);
    reflow(el);
    el.classList.add(cls);
    if (hold) window.setTimeout(function () { el.classList.remove(cls); }, hold);
  }
  function isLegacyTour() {
    return !!(document.getElementById("loading") && document.getElementById("scene") &&
      !document.querySelector(".st-app") && !document.getElementById("loader"));
  }
  function isLegacyMain() {
    if (document.querySelector(".st-app") || document.querySelector(".site-header") ||
        document.getElementById("view-how") || document.querySelector(".process-jack") ||
        document.getElementById("studioApp")) return false;
    if (document.getElementById("fBudgetOut")) return true;
    if (document.getElementById("scrim") && document.querySelector(".nav a[data-view]")) return true;
    return !!(document.getElementById("route") && document.getElementById("stepDetail") &&
      !document.querySelector(".process-jack") && document.querySelector(".band"));
  }

  function bindPressFeedback() {
    if (typeof document.addEventListener !== "function") return;
    var selector = ".btn, button, .listing-card, .card, summary, #stops button";
    var pressedEl = null;
    var pressTimer = 0;
    function release(target) {
      if (target && target.classList) target.classList.remove("hb-leg-pressed");
    }
    function releaseAll() {
      if (pressedEl) release(pressedEl);
      pressedEl = null;
      if (pressTimer) { window.clearTimeout(pressTimer); pressTimer = 0; }
    }
    document.addEventListener("pointerdown", function (e) {
      releaseAll();
      var target = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (!target || target.disabled || target.getAttribute("aria-disabled") === "true") return;
      target.classList.add("hb-leg-pressed");
      pressedEl = target;
      // Safety net if pointerup is lost (new touch, browser gesture, etc.).
      pressTimer = window.setTimeout(releaseAll, 600);
      if (!reduce && typeof e.clientX === "number" && typeof e.clientY === "number") {
        var ping = document.createElement("span");
        ping.className = "hb-leg-ping";
        ping.setAttribute("aria-hidden", "true");
        ping.style.left = e.clientX + "px";
        ping.style.top = e.clientY + "px";
        document.body.appendChild(ping);
        var kill = function () { if (ping.parentNode) ping.parentNode.removeChild(ping); };
        ping.addEventListener("animationend", kill, { once: true });
        window.setTimeout(kill, 700);
      }
    }, { passive: true });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (type) {
      document.addEventListener(type, releaseAll, { passive: true });
    });
    window.addEventListener("blur", releaseAll);
  }

  /* =========================================================
     OLD STANDALONE TOUR (tour-opt.html)
     ========================================================= */
  function initLegacyTour() {
    docEl.classList.add("hb-legacy-tour");

    var loading = document.getElementById("loading");
    var loadingBox = loading && (loading.firstElementChild || loading);
    if (loadingBox && !$(".hb-leg-loadbar", loadingBox)) {
      var bar = document.createElement("span");
      bar.className = "hb-leg-loadbar";
      bar.setAttribute("aria-hidden", "true");
      bar.innerHTML = "<i></i>";
      loadingBox.appendChild(bar);
    }

    var panel = document.querySelector(".panel");
    var hint = null;
    if (panel) {
      hint = $(".hb-leg-hint", panel);
      if (!hint) {
        hint = document.createElement("span");
        hint.className = "hb-leg-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "Drag to look around";
        panel.appendChild(hint);
      }
    }

    var interacted = false;
    function syncLive() {
      var live = document.body.classList.contains("live");
      docEl.classList.toggle("hb-leg-live", live);
      if (hint) {
        hint.classList.toggle("is-ready", live && !interacted);
        hint.classList.toggle("is-hidden", live && interacted);
      }
    }
    if (window.MutationObserver) {
      new MutationObserver(syncLive).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
    syncLive();

    /* Stop pills: stagger index + active-state pop */
    var stopsEl = document.getElementById("stops");
    function decorateStops() {
      if (!stopsEl) return;
      $$("button", stopsEl).forEach(function (btn, i) {
        btn.style.setProperty("--hb-leg-i", String(Math.min(i, 8)));
      });
    }
    decorateStops();
    if (stopsEl && window.MutationObserver) {
      new MutationObserver(function () { decorateStops(); })
        .observe(stopsEl, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] });
    }

    /* Caption swaps */
    var capT = document.getElementById("capT");
    var capS = document.getElementById("capS");
    function swapCaption(el) { restartClass(el, "hb-leg-cap-swap"); }
    if (window.MutationObserver && (capT || capS)) {
      var capObserver = new MutationObserver(function (records) {
        var T = false, S = false;
        records.forEach(function (r) {
          var t = r.target && r.target.nodeType === 1 ? r.target : (r.target && r.target.parentNode);
          if (capT && (t === capT || (capT.contains && capT.contains(t)))) T = true;
          if (capS && (t === capS || (capS.contains && capS.contains(t)))) S = true;
        });
        if (T) swapCaption(capT);
        if (S) swapCaption(capS);
      });
      if (capT) capObserver.observe(capT, { childList: true, characterData: true, subtree: true });
      if (capS) capObserver.observe(capS, { childList: true, characterData: true, subtree: true });
    }

    /* Scrubber state */
    var scrub = document.getElementById("scrub");
    if (scrub) {
      var scrubOn = function () { scrub.classList.add("hb-leg-scrubbing"); };
      var scrubOff = function () { scrub.classList.remove("hb-leg-scrubbing"); };
      scrub.addEventListener("pointerdown", scrubOn, { passive: true });
      scrub.addEventListener("input", scrubOn, { passive: true });
      scrub.addEventListener("change", scrubOff, { passive: true });
      ["pointerup", "pointercancel", "blur"].forEach(function (t) { scrub.addEventListener(t, scrubOff, { passive: true }); });
    }

    /* First drag hides the hint */
    var scene = document.getElementById("scene");
    if (scene) {
      scene.addEventListener("pointerdown", function () {
        interacted = true;
        if (hint) { hint.classList.remove("is-ready"); hint.classList.add("is-hidden"); }
      }, { passive: true, once: true });
    }

    /* Play button pop */
    var playBtn = document.getElementById("play");
    if (playBtn) {
      playBtn.addEventListener("click", function () { restartClass(playBtn, "hb-leg-pressed", 160); });
    }
  }

  /* =========================================================
     LEGACY APP MARKUP (old home, browse, list views)
     ========================================================= */
  function initLegacyMain() {
    docEl.classList.add("hb-legacy-main");

    /* Scroll reveal for broad section blocks */
    var armed = [];
    function arm(el, i) {
      if (!el || el.nodeType !== 1 || el.classList.contains("hb-leg-arm")) return;
      el.classList.add("hb-leg-arm");
      el.style.setProperty("--hb-leg-i", String(Math.min(i || 0, 8)));
      armed.push(el);
    }
    if (!reduce) {
      $$(".band").forEach(function (band) {
        var wraps = direct(band, ".wrap");
        var wrap = wraps.length ? wraps[0] : null;
        var kids = wrap ? direct(wrap, "*") : direct(band, "*");
        kids.forEach(function (el, i) { arm(el, i); });
      });
      $$(".detail-grid > *").forEach(function (el, i) { arm(el, i); });
    }
    function revealAll() {
      armed.forEach(function (el) { el.classList.add("hb-leg-in"); });
      armed = [];
    }
    if (armed.length) {
      if (reduce || !("IntersectionObserver" in window)) {
        revealAll();
      } else {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("hb-leg-in");
            io.unobserve(entry.target);
          });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
        armed.forEach(function (el) { io.observe(el); });
        // Safety fallback: never leave in-view content hidden if the observer misses.
        window.setTimeout(function () {
          armed.forEach(function (el) {
            if (el.classList.contains("hb-leg-in")) return;
            if (el.closest && el.closest("[hidden]")) return;
            var r = el.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) {
              el.classList.add("hb-leg-in");
              try { io.unobserve(el); } catch (e) {}
            }
          });
        }, 1200);
      }
    }
    if (mq) {
      var recheck = function (e) {
        reduce = e.matches;
        if (reduce) revealAll();
      };
      if (mq.addEventListener) mq.addEventListener("change", recheck);
      else if (mq.addListener) mq.addListener(recheck);
    }

    /* New listing cards: stagger in */
    var grid = document.getElementById("grid");
    function decorateCards(root) {
      $$(".card, .listing-card", root || document).forEach(function (card, i) {
        if (!card.classList.contains("hb-leg-new")) {
          card.style.setProperty("--hb-leg-i", String(Math.min(i, 8)));
          card.classList.add("hb-leg-new");
        }
      });
    }
    if (grid) {
      decorateCards(grid);
      if (window.MutationObserver) {
        new MutationObserver(function () { decorateCards(grid); }).observe(grid, { childList: true });
      }
    }

    /* Drawer / scrim open animation */
    var scrim = document.getElementById("scrim");
    var drawer = document.getElementById("drawer");
    function syncDrawer() {
      if (!scrim || !drawer) return;
      var open = !scrim.hidden;
      if (open) {
        direct(drawer, "*").forEach(function (el, i) { el.style.setProperty("--hb-leg-i", String(Math.min(i, 10))); });
        restartClass(scrim, "hb-leg-anim-in");
        restartClass(drawer, "hb-leg-anim-in");
      } else {
        scrim.classList.remove("hb-leg-anim-in");
        drawer.classList.remove("hb-leg-anim-in");
      }
    }
    if (scrim && drawer && window.MutationObserver) {
      new MutationObserver(syncDrawer).observe(scrim, { attributes: true, attributeFilter: ["hidden"] });
      syncDrawer();
    }

    /* Step detail and review swaps */
    ["stepDetail", "review"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !window.MutationObserver) return;
      new MutationObserver(function () { restartClass(el, "hb-leg-swap"); }).observe(el, { childList: true });
    });

    /* Route step indexes for stable hover/transition rhythm */
    var routeEl = document.getElementById("route");
    if (routeEl && window.MutationObserver) {
      var markSteps = function () {
        $$(".step", routeEl).forEach(function (btn, i) { btn.style.setProperty("--hb-leg-i", String(Math.min(i, 8))); });
      };
      markSteps();
      new MutationObserver(markSteps).observe(routeEl, { childList: true });
    }
  }

  onReady(function () {
    var tour = isLegacyTour();
    var main = !tour && isLegacyMain();
    if (!tour && !main) return;
    docEl.classList.add("hb-legacy-on");
    bindPressFeedback();
    if (tour) initLegacyTour();
    if (main) initLegacyMain();
    window.HBLegacyMotion = { tour: tour, main: main };
  });
})();
