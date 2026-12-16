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
    if (document.body) restartClass(document.body, "hb-shot-change", 1050);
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
    /* Fixed overlay used by body.hb-shot-change (motion-tour.css). */
    if (!document.querySelector(".hb-tour-sheen")) {
      var sheen = document.createElement("div");
      sheen.className = "hb-tour-sheen";
      sheen.setAttribute("aria-hidden", "true");
      document.body.appendChild(sheen);
    }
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
