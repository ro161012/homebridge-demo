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
