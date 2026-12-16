/* Cursor enhancement: soft halo, lagging ring, click burst. Native cursors stay intact. */
(function () {
  "use strict";

  var docEl = document.documentElement;
  if (!docEl || !window.matchMedia || !window.PointerEvent) return;

  var fineMQ = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  var INTERACTIVE = [
    "a",
    "button",
    "summary",
    "[role='button']",
    ".st-card",
    ".st-preset",
    ".listing-card",
    ".stops button",
    ".st-finish",
    ".st-light",
    ".st-color",
    ".check-pill",
    ".checks label",
    "input[type='range']",
    "select",
    ".hero-photo",
    ".drop"
  ].join(",");

  var TEXT_INPUT = [
    "input:not([type='range']):not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):not([type='reset'])",
    "textarea",
    "[contenteditable='true']",
    "[contenteditable='']"
  ].join(",");

  var GLOW_SIZE = 190;
  var RING_SIZE = 26;
  var MAX_BURSTS = 6;

  var active = false;
  var inside = false;
  var down = false;
  var hovering = false;
  var textMode = false;
  var rafId = 0;
  var tx = 0, ty = 0;
  var gx = 0, gy = 0;
  var rx = 0, ry = 0;
  var ringScale = 1;

  var glow = null;
  var ring = null;
  var bursts = [];

  function onMQChange() {
    if (fineMQ.matches && !reduceMQ.matches) activate();
    else deactivate();
  }

  function addMQListener(mq, fn) {
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
  }

  function targetInfo(target) {
    var out = { interactive: null, text: false };
    if (!target || target.nodeType !== 1 || !target.closest) return out;
    try {
      out.text = !!target.closest(TEXT_INPUT);
      if (!out.text) {
        var hit = target.closest(INTERACTIVE);
        if (hit) {
          var disabled = hit.disabled === true || hit.getAttribute("aria-disabled") === "true";
          if (!disabled) out.interactive = hit;
        }
      }
    } catch (e) {
      out.interactive = null;
      out.text = false;
    }
    return out;
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function hideAll() {
    inside = false;
    stopLoop();
    setVisible(false);
    setHover(false);
    setTextMode(false);
    setDown(false);
  }

  function setVisible(on) {
    if (!glow || !ring) return;
    glow.classList.toggle("is-visible", !!on);
    ring.classList.toggle("is-visible", !!on);
  }

  function setHover(on) {
    hovering = !!on;
    if (!glow || !ring) return;
    glow.classList.toggle("is-hover", hovering);
    ring.classList.toggle("is-hover", hovering);
    ensureLoop();
  }

  function setTextMode(on) {
    textMode = !!on;
    if (!glow || !ring) return;
    glow.classList.toggle("is-text", textMode);
    ring.classList.toggle("is-text", textMode);
  }

  function setDown(on) {
    down = !!on;
    if (ring) ring.classList.toggle("is-down", down);
    ensureLoop();
  }

  function render() {
    if (!glow || !ring) return;
    glow.style.transform = "translate3d(" + (gx - GLOW_SIZE / 2).toFixed(2) + "px," + (gy - GLOW_SIZE / 2).toFixed(2) + "px,0)";
    ring.style.transform = "translate3d(" + (rx - RING_SIZE / 2).toFixed(2) + "px," + (ry - RING_SIZE / 2).toFixed(2) + "px,0) scale(" + ringScale.toFixed(3) + ")";
  }

  function loop() {
    rafId = 0;
    if (!active || !glow || !ring || document.hidden) return;

    var dgx = tx - gx, dgy = ty - gy;
    var drx = tx - rx, dry = ty - ry;
    var scaleTarget = down ? 0.82 : (hovering && !textMode ? 1.55 : 1);
    var ds = scaleTarget - ringScale;

    gx += dgx * 0.14;
    gy += dgy * 0.14;
    rx += drx * 0.28;
    ry += dry * 0.28;
    ringScale += ds * 0.22;

    var settled =
      Math.abs(tx - gx) + Math.abs(ty - gy) < 0.08 &&
      Math.abs(tx - rx) + Math.abs(ty - ry) < 0.08 &&
      Math.abs(scaleTarget - ringScale) < 0.004;

    if (settled) {
      gx = tx; gy = ty;
      rx = tx; ry = ty;
      ringScale = scaleTarget;
    }

    render();

    if (!settled) rafId = requestAnimationFrame(loop);
  }

  function ensureLoop() {
    if (!active || rafId || document.hidden || !inside) return;
    rafId = requestAnimationFrame(loop);
  }

  function burst(x, y) {
    if (!active || reduceMQ.matches || bursts.length >= MAX_BURSTS) return;

    var b = document.createElement("span");
    b.className = "hb-cursor-burst";
    b.setAttribute("aria-hidden", "true");
    b.style.left = (x - 14) + "px";
    b.style.top = (y - 14) + "px";
    document.body.appendChild(b);
    bursts.push(b);

    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      var idx = bursts.indexOf(b);
      if (idx > -1) bursts.splice(idx, 1);
      if (b.parentNode) b.parentNode.removeChild(b);
    }

    if (typeof b.animate === "function") {
      var anim = b.animate(
        [
          { transform: "scale(.4)", opacity: 0.82 },
          { transform: "scale(1.75)", opacity: 0 }
        ],
        { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }
      );
      anim.onfinish = cleanup;
      anim.oncancel = cleanup;
      setTimeout(cleanup, 900);
    } else {
      b.classList.add("is-css");
      setTimeout(cleanup, 500);
    }
  }

  var handlers = {
    pointermove: function (e) {
      if (!active || e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;

      if (!inside) {
        inside = true;
        gx = rx = tx;
        gy = ry = ty;
        render();
        setVisible(true);
      }

      var info = targetInfo(e.target);
      setTextMode(info.text);
      setHover(!!info.interactive && !info.text);
      ensureLoop();
    },
    pointerdown: function (e) {
      if (!active || e.pointerType === "touch") return;
      if (e.pointerType === "mouse" && typeof e.button === "number" && e.button !== 0) return;
      setDown(true);
      var info = targetInfo(e.target);
      if (info.interactive && !info.text) burst(e.clientX, e.clientY);
    },
    pointerup: function (e) {
      if (!active || e.pointerType === "touch") return;
      setDown(false);
    },
    pointercancel: function () {
      if (active) setDown(false);
    },
    pointerleave: function (e) {
      if (e && e.pointerType === "touch") return;
      hideAll();
    },
    pointerout: function (e) {
      if (e && e.pointerType === "touch") return;
      /* relatedTarget is null when the pointer leaves the window/document. */
      if (!e.relatedTarget) hideAll();
    },
    blur: function () {
      hideAll();
    },
    visibilitychange: function () {
      if (document.hidden) hideAll();
    }
  };

  function bind() {
    document.addEventListener("pointermove", handlers.pointermove, { passive: true });
    document.addEventListener("pointerdown", handlers.pointerdown, { passive: true });
    document.addEventListener("pointerup", handlers.pointerup, { passive: true });
    document.addEventListener("pointercancel", handlers.pointercancel, { passive: true });
    document.addEventListener("pointerout", handlers.pointerout, { passive: true });
    docEl.addEventListener("pointerleave", handlers.pointerleave, { passive: true });
    window.addEventListener("blur", handlers.blur, { passive: true });
    document.addEventListener("visibilitychange", handlers.visibilitychange, { passive: true });
  }

  function unbind() {
    document.removeEventListener("pointermove", handlers.pointermove);
    document.removeEventListener("pointerdown", handlers.pointerdown);
    document.removeEventListener("pointerup", handlers.pointerup);
    document.removeEventListener("pointercancel", handlers.pointercancel);
    document.removeEventListener("pointerout", handlers.pointerout);
    docEl.removeEventListener("pointerleave", handlers.pointerleave);
    window.removeEventListener("blur", handlers.blur);
    document.removeEventListener("visibilitychange", handlers.visibilitychange);
  }

  function clearBursts() {
    for (var i = 0; i < bursts.length; i++) {
      if (bursts[i].parentNode) bursts[i].parentNode.removeChild(bursts[i]);
    }
    bursts.length = 0;
  }

  function activate() {
    if (active || !document.body || !fineMQ.matches || reduceMQ.matches) return;
    if (!glow) {
      glow = document.createElement("div");
      glow.className = "hb-cursor-glow";
      glow.setAttribute("aria-hidden", "true");
    }
    if (!ring) {
      ring = document.createElement("div");
      ring.className = "hb-cursor-ring";
      ring.setAttribute("aria-hidden", "true");
    }
    /* Clear stale state from an earlier activation before re-attaching. */
    glow.classList.remove("is-visible", "is-hover", "is-text");
    ring.classList.remove("is-visible", "is-hover", "is-text", "is-down");
    glow.style.transform = "";
    ring.style.transform = "";
    if (!glow.parentNode) document.body.appendChild(glow);
    if (!ring.parentNode) document.body.appendChild(ring);
    active = true;
    docEl.classList.add("hb-cursor-on");
    inside = false;
    down = false;
    hovering = false;
    textMode = false;
    ringScale = 1;
    stopLoop();
    bind();
  }

  function deactivate() {
    if (!active) return;
    active = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    unbind();
    clearBursts();
    inside = false;
    down = false;
    hovering = false;
    textMode = false;
    if (glow && glow.parentNode) glow.parentNode.removeChild(glow);
    if (ring && ring.parentNode) ring.parentNode.removeChild(ring);
    docEl.classList.remove("hb-cursor-on");
  }

  function init() {
    addMQListener(fineMQ, onMQChange);
    addMQListener(reduceMQ, onMQChange);
    if (fineMQ.matches && !reduceMQ.matches) activate();
  }

  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init, { once: true });

  window.HBCursor = { activate: activate, deactivate: deactivate };
})();
