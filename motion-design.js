/* HomeBridge Interior Studio — runtime UI motion layer.
   Adds WAAPI state animations around the existing studio app without touching
   its logic, events, timers, focus handling or 3D canvas. */
(function () {
  "use strict";

  const docEl = document.documentElement;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const EASE = "cubic-bezier(.2,.8,.2,1)";
  const timers = new WeakMap();

  let panelBody = null;
  let pieceCount = null;
  let roomChipText = null;
  let inspector = null;
  let inspName = null;
  let placeText = null;
  let undoBtn = null;

  let studioReadyAnimated = false;
  let lastPanelMutatedAt = -1e9;
  let panelBgTimer = 0;
  let chipTextWas = "";
  let inspNameWas = "";
  let placeTextWas = "";
  let undoWasDisabled = true;

  function isReduced() {
    return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function isStudioReady() {
    return docEl.classList.contains("studio-ready");
  }

  function safeAnimate(el, frames, options) {
    if (!el || typeof el.animate !== "function" || isReduced() || document.hidden) return null;
    const opts = Object.assign({ easing: EASE, fill: "none" }, options || {});
    try {
      return el.animate(frames, opts);
    } catch (err) {
      return null;
    }
  }

  function flashClass(el, cls, ms) {
    if (!el) return;
    const prev = timers.get(el);
    if (prev) window.clearTimeout(prev);
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    const id = window.setTimeout(() => {
      el.classList.remove(cls);
      timers.delete(el);
    }, ms);
    timers.set(el, id);
  }

  function entryFrames(dy, scale) {
    const from = "translateY(" + dy + "px)" + (scale ? " scale(" + scale + ")" : "");
    const to = "translateY(0px)" + (scale ? " scale(1)" : "");
    return [
      { opacity: 0, transform: from },
      { opacity: 1, transform: to }
    ];
  }

  function pop(el, scale, duration) {
    if (!el || el.disabled) return;
    safeAnimate(el, [
      { transform: "scale(1)" },
      { transform: "scale(" + scale + ")", offset: 0.4 },
      { transform: "scale(1.012)", offset: 0.72 },
      { transform: "scale(1)" }
    ], { duration: duration || 240, easing: EASE });
  }

  function pulseText(el) {
    /* CSS keyframes hbDTextPulse own this pulse; only toggle the hook class. */
    if (!el || isReduced()) return;
    flashClass(el, "hb-d-text", 560);
  }

  function observeText(el, fn) {
    if (!el || typeof window.MutationObserver !== "function") return;
    const obs = new window.MutationObserver(() => fn(el.textContent || ""));
    obs.observe(el, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- catalog panel swaps and card staggers ---------- */
  function animatePanelContent(scope, opts) {
    if (!scope || isReduced() || document.hidden) return;
    opts = opts || {};
    const quick = !!opts.quick;
    const baseDelay = opts.baseDelay != null ? opts.baseDelay : (quick ? 10 : 26);
    const stagger = quick ? 14 : 20;
    const maxDelayIndex = 11; /* 20ms steps, capped at 12 items */

    $$(".st-group", scope).slice(0, 8).forEach((group, i) => {
      safeAnimate(group, entryFrames(quick ? 7 : 10, 0), {
        duration: quick ? 290 : 350,
        delay: baseDelay + Math.min(i, 5) * 22,
        fill: "backwards"
      });
    });

    const items = $$(".st-card, .st-preset, .st-finish, .st-light", scope);
    items.slice(0, 48).forEach((el, i) => {
      const capped = Math.min(i, maxDelayIndex);
      safeAnimate(el, entryFrames(quick ? 8 : 12, 0.985), {
        duration: 300 + (i % 3) * 20,
        delay: baseDelay + 26 + capped * stagger,
        fill: "backwards"
      });
    });
  }

  /* ---------- counts, chip and text pulses ---------- */
  function bumpCount() {
    /* CSS keyframes hbDBump own this bump; only toggle the hook class. */
    if (!pieceCount || isReduced()) return;
    flashClass(pieceCount, "is-bump", 520);
  }

  /* ---------- panels: toast, inspector, placement bar, undo ---------- */
  function animateInspector() {
    if (!inspector || isReduced() || document.hidden) return;
    const head = $(".st-insp-head", inspector);
    safeAnimate(head, entryFrames(8, 0), { duration: 340, delay: 10, fill: "backwards" });

    const colors = $$("#inspColors .st-color", inspector);
    colors.forEach((el, i) => {
      safeAnimate(el, [
        { opacity: 0, transform: "translateY(6px) scale(0.82)" },
        { opacity: 1, transform: "translateY(0px) scale(1)" }
      ], { duration: 300, delay: 44 + Math.min(i, 8) * 24, fill: "backwards" });
    });

    const actions = $$(".st-insp-actions button", inspector).filter(el => !el.hidden);
    actions.forEach((el, i) => {
      safeAnimate(el, entryFrames(6, 0), {
        duration: 300,
        delay: 86 + i * 26,
        fill: "backwards"
      });
    });

    const hint = $(".st-insp-hint", inspector);
    safeAnimate(hint, entryFrames(6, 0), {
      duration: 320,
      delay: 132 + Math.min(colors.length, 8) * 12,
      fill: "backwards"
    });
  }

  function ringPulse(el) {
    if (!el || isReduced() || document.hidden) return;
    safeAnimate(el, [
      { boxShadow: "0 0 0 0 rgba(158,200,255,.55)", transform: "scale(1)" },
      { boxShadow: "0 0 0 9px rgba(158,200,255,0)", transform: "scale(1.045)", offset: 0.45 },
      { boxShadow: "0 0 0 0 rgba(158,200,255,0)", transform: "scale(1)" }
    ], { duration: 620, easing: EASE });
  }

  /* ---------- studio ready entrance ---------- */
  function onStudioReady() {
    if (studioReadyAnimated) return;
    studioReadyAnimated = true;
    /* Top bar buttons/title and panel/dock containers are already animated by
       CSS. JS only adds inner stagger for panel heading, tabs and dock pill. */
    window.requestAnimationFrame(() => {
      const head = $(".st-panel-head");
      safeAnimate(head, entryFrames(8, 0), { duration: 440, delay: 175, fill: "backwards" });
      const tabs = $(".st-tabs");
      safeAnimate(tabs, entryFrames(8, 0), { duration: 440, delay: 215, fill: "backwards" });
      const dock = $(".st-dock");
      safeAnimate(dock, entryFrames(10, 0), { duration: 460, delay: 310, fill: "backwards" });
    });
  }

  /* ---------- event hooks (delegated, non-blocking) ---------- */
  function bindClicks() {
    /* Capture: pop buttons before app handlers hide or close anything. */
    document.addEventListener("click", e => {
      const target = e.target && typeof e.target.closest === "function" ? e.target : null;
      if (!target) return;
      const btn = target.closest(".st-btn, .st-mini-btn, .st-icon-btn, .st-viewbar button, .st-zoom button");
      if (btn && !btn.disabled) pop(btn, 0.94, 220);
    }, true);

    document.addEventListener("click", e => {
      const target = e.target && typeof e.target.closest === "function" ? e.target : null;
      if (!target) return;

      /* Surprise: dice svg spins to 180deg and back, cards restagger. */
      const surprise = target.closest("#surpriseBtn");
      if (surprise) {
        const svg = surprise.querySelector("svg");
        safeAnimate(svg, [
          { transform: "rotate(0deg) scale(1)" },
          { transform: "rotate(180deg) scale(1.08)", offset: 0.52 },
          { transform: "rotate(0deg) scale(1)" }
        ], { duration: 560, easing: EASE });
        const clickedAt = performance.now();
        window.clearTimeout(panelBgTimer);
        panelBgTimer = window.setTimeout(() => {
          if (!panelBody || lastPanelMutatedAt > clickedAt) return;
          animatePanelContent(panelBody, { quick: true, baseDelay: 28 });
        }, 130);
        return;
      }

      if (panelBody && panelBody.contains(target)) {
        const addBtn = target.closest("[data-add]");
        if (addBtn) {
          pop(addBtn, 0.955, 300);
          const plus = addBtn.querySelector(".st-card-plus");
          safeAnimate(plus, [
            { transform: "rotate(0deg) scale(1)" },
            { transform: "rotate(90deg) scale(1.18)", offset: 0.45 },
            { transform: "rotate(0deg) scale(1)" }
          ], { duration: 420, easing: EASE });
          return;
        }

        const presetBtn = target.closest("[data-preset]");
        if (presetBtn) {
          pop(presetBtn, 0.972, 340);
          const clickedAt = performance.now();
          window.clearTimeout(panelBgTimer);
          panelBgTimer = window.setTimeout(() => {
            if (!panelBody || lastPanelMutatedAt > clickedAt) return;
            animatePanelContent(panelBody, { quick: true, baseDelay: 20 });
          }, 120);
          return;
        }

        const finishBtn = target.closest("[data-wall], [data-floor], [data-light]");
        if (finishBtn) {
          pop(finishBtn, 0.95, 280);
          return;
        }
      }

      if (inspector && inspector.contains(target)) {
        const colorBtn = target.closest(".st-color");
        if (colorBtn) pop(colorBtn, 0.9, 280);
      }
    });
  }

  function bindObservers() {
    /* Panel body swaps */
    if (panelBody && typeof window.MutationObserver === "function") {
      const panelObs = new window.MutationObserver(mutations => {
        let changed = false;
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (m.type === "childList" && (m.addedNodes.length || m.removedNodes.length)) {
            changed = true;
            break;
          }
        }
        if (!changed) return;
        /* New DOM plays its CSS card/group entrance; cancel any pending JS
           restagger so a preset/surprise click cannot animate twice. */
        lastPanelMutatedAt = performance.now();
        if (panelBgTimer) { window.clearTimeout(panelBgTimer); panelBgTimer = 0; }
      });
      panelObs.observe(panelBody, { childList: true });
    }

    /* Piece count: class bump + roll */
    observeText(pieceCount, () => {
      if (!isStudioReady()) return;
      bumpCount();
    });

    /* Room chip text pulse */
    observeText(roomChipText, text => {
      if (text === chipTextWas) return;
      chipTextWas = text;
      if (!isStudioReady()) return;
      pulseText(roomChipText);
    });

    /* Toast and placement bar entries are owned by CSS keyframes (hbDToastIn /
       hbDPlaceIn), which restart automatically when [hidden] is removed. */

    /* Inspector enters when hidden is removed */
    if (inspector && typeof window.MutationObserver === "function") {
      let inspHiddenWas = inspector.hidden;
      const inspObs = new window.MutationObserver(() => {
        const hidden = inspector.hidden;
        if (inspHiddenWas && !hidden) animateInspector();
        inspHiddenWas = hidden;
      });
      inspObs.observe(inspector, { attributes: true, attributeFilter: ["hidden"] });
    }

    /* Selected piece name pulse */
    observeText(inspName, text => {
      if (text === inspNameWas) return;
      inspNameWas = text;
      if (!isStudioReady() || !inspector || inspector.hidden) return;
      pulseText(inspName);
    });

    /* Placement text flicker */
    observeText(placeText, text => {
      if (text === placeTextWas) return;
      placeTextWas = text;
      if (!isStudioReady()) return;
      safeAnimate(placeText, [
        { opacity: 0.35 },
        { opacity: 1 }
      ], { duration: 200, easing: "ease-out" });
    });

    /* Undo becomes available: ring pulse */
    if (undoBtn && typeof window.MutationObserver === "function") {
      undoWasDisabled = undoBtn.disabled;
      const undoObs = new window.MutationObserver(() => {
        const disabled = undoBtn.disabled;
        if (undoWasDisabled && !disabled && isStudioReady()) ringPulse(undoBtn);
        undoWasDisabled = disabled;
      });
      undoObs.observe(undoBtn, { attributes: true, attributeFilter: ["disabled"] });
    }

    /* Studio ready reveal */
    if (typeof window.MutationObserver === "function") {
      const readyObs = new window.MutationObserver(() => {
        if (isStudioReady()) onStudioReady();
      });
      readyObs.observe(docEl, { attributes: true, attributeFilter: ["class"] });
    }
    if (isStudioReady()) onStudioReady();
  }

  function init() {
    panelBody = $("#panelBody");
    pieceCount = $("#pieceCount");
    roomChipText = $("#roomChipText");
    inspector = $("#inspector");
    inspName = $("#inspName");
    placeText = $("#placeText");
    undoBtn = $("#undoBtn");

    chipTextWas = roomChipText ? (roomChipText.textContent || "") : "";
    inspNameWas = inspName ? (inspName.textContent || "") : "";
    placeTextWas = placeText ? (placeText.textContent || "") : "";

    bindClicks();
    bindObservers();

    window.HBStudioMotion = {
      refresh(root) {
        animatePanelContent(root || panelBody, { quick: false });
      },
      pop
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
