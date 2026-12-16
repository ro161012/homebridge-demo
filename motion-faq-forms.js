/*
  HomeBridge — FAQ + owner form motion
  - Smooth FAQ accordion via WAAPI height animation on .faq-list details (native fallback).
  - Owner form step entrance, step indicator, progress count, photo drop, thumbnails,
    error shake and success reveal.
  - Listen-only on portal.js controls: no preventDefault outside the FAQ summary toggle,
    no changes to form state, timers, focus, or submission.
*/
(function () {
  "use strict";
  if (window.__hbFaqForms) return;
  window.__hbFaqForms = true;

  var docEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var EASE = "cubic-bezier(.2,.7,.2,1)";

  function reduced() {
    return !!(mqReduce && mqReduce.matches);
  }
  function hasWAAPI() {
    return typeof Element !== "undefined" && Element.prototype && typeof Element.prototype.animate === "function";
  }
  function canAnimate() {
    return !reduced() && hasWAAPI();
  }
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function on(el, type, fn, opts) {
    if (el && el.addEventListener) el.addEventListener(type, fn, opts || false);
  }
  function childWithClass(parent, cls) {
    if (!parent) return null;
    for (var i = 0; i < parent.children.length; i++) {
      var c = parent.children[i];
      if (c.classList && c.classList.contains(cls)) return c;
    }
    return null;
  }
  function directSummary(details) {
    if (!details) return null;
    for (var i = 0; i < details.children.length; i++) {
      if (details.children[i].tagName === "SUMMARY") return details.children[i];
    }
    return null;
  }

  if (docEl) docEl.classList.add("hb-ff-on");

  /* ---------------- shared WAAPI helpers ---------------- */
  var activeAnims = new WeakMap();
  var bumpTimers = new WeakMap();

  function stopAnim(el) {
    var a = activeAnims.get(el);
    if (a) {
      try { a.cancel(); } catch (e) {}
      activeAnims["delete"](el);
    }
  }
  function play(el, keyframes, options) {
    if (!el || !canAnimate()) return null;
    stopAnim(el);
    try {
      var anim = el.animate(keyframes, options);
      activeAnims.set(el, anim);
      anim.addEventListener("finish", function () {
        if (activeAnims.get(el) === anim) activeAnims["delete"](el);
      });
      return anim;
    } catch (e) {
      return null;
    }
  }
  function bumpClass(el, cls, ms) {
    if (!el || reduced()) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    var prev = bumpTimers.get(el);
    if (prev) clearTimeout(prev);
    bumpTimers.set(el, setTimeout(function () { el.classList.remove(cls); }, ms || 440));
  }

  /* ============================================================
     FAQ accordion
     ============================================================ */
  var faqStates = new WeakMap();

  function initFaqAria() {
    $$(".faq-list details").forEach(function (details) {
      var summary = directSummary(details);
      if (summary) summary.setAttribute("aria-expanded", details.open ? "true" : "false");
    });
  }

  function syncFaqAria(e) {
    var d = e && e.target;
    if (!d || !d.tagName || d.tagName !== "DETAILS") return;
    if (!d.closest || !d.closest(".faq-list")) return;
    var summary = directSummary(d);
    if (!summary) return;
    summary.setAttribute("aria-expanded", d.open ? "true" : "false");
  }

  function clearFaqInline(answer) {
    if (!answer || !answer.style) return;
    answer.style.removeProperty("height");
    answer.style.removeProperty("overflow");
    answer.style.removeProperty("padding-bottom");
    answer.style.removeProperty("opacity");
  }

  function padBottomOf(answer) {
    try {
      var v = window.getComputedStyle(answer).paddingBottom;
      return v || "0px";
    } catch (e) {
      return "0px";
    }
  }

  function toggleFaq(details, summary, answer) {
    if (!details || !summary || !answer || !canAnimate()) return;
    var state = faqStates.get(details);
    if (!state) {
      state = { anim: null, phase: "idle", timer: 0 };
      faqStates.set(details, state);
    }

    var curH = 0;
    var hadAnim = false;
    if (state.anim) {
      hadAnim = true;
      try { curH = answer.getBoundingClientRect().height || 0; } catch (e) { curH = 0; }
    }
    var willOpen = state.phase === "closing" ? true : !details.open;

    // Stop any running animation before reversing or starting a new one.
    if (state.anim) {
      var old = state.anim;
      state.anim = null;
      try { old.cancel(); } catch (e) {}
    }
    if (state.timer) {
      clearTimeout(state.timer);
      state.timer = 0;
    }
    clearFaqInline(answer);

    var pb = padBottomOf(answer);
    var pbNum = parseFloat(pb);
    if (!isFinite(pbNum) || pbNum < 0) pbNum = 0;

    function finishOpen(anim) {
      if (state.anim !== anim) return;
      if (state.timer) { clearTimeout(state.timer); state.timer = 0; }
      state.anim = null;
      state.phase = "idle";
      details.open = true;
      clearFaqInline(answer);
      details.classList.remove("hb-ff-acc-busy");
      summary.setAttribute("aria-expanded", "true");
      try { anim.cancel(); } catch (e) {}
    }
    function finishClose(anim) {
      if (state.anim !== anim) return;
      if (state.timer) { clearTimeout(state.timer); state.timer = 0; }
      state.anim = null;
      state.phase = "idle";
      details.open = false;
      clearFaqInline(answer);
      details.classList.remove("hb-ff-acc-busy");
      summary.setAttribute("aria-expanded", "false");
      try { anim.cancel(); } catch (e) {}
    }

    if (willOpen) {
      details.open = true;
      var targetH = answer.scrollHeight || 0;
      if (targetH < 1) {
        try { targetH = answer.getBoundingClientRect().height || 0; } catch (e) {}
      }
      var startH = hadAnim && curH > 0 ? Math.min(curH, targetH) : 0;
      var startPad = Math.max(0, Math.min(pbNum, startH));

      answer.style.overflow = "hidden";
      answer.style.height = startH + "px";
      answer.style.paddingBottom = startPad + "px";
      answer.style.opacity = startH > 0 ? "1" : "0";
      summary.setAttribute("aria-expanded", "true");
      details.classList.add("hb-ff-acc-busy");
      state.phase = "opening";

      var animOpen;
      try {
        animOpen = answer.animate(
          [
            { height: startH + "px", paddingBottom: startPad + "px", opacity: startH > 0 ? 1 : 0 },
            { height: targetH + "px", paddingBottom: pb, opacity: 1 }
          ],
          { duration: 320, easing: EASE, fill: "both" }
        );
      } catch (e) {
        clearFaqInline(answer);
        details.classList.remove("hb-ff-acc-busy");
        state.phase = "idle";
        return;
      }
      state.anim = animOpen;
      animOpen.addEventListener("finish", function () { finishOpen(animOpen); });
      state.timer = setTimeout(function () { finishOpen(animOpen); }, 540);
    } else {
      if (!details.open) {
        clearFaqInline(answer);
        details.classList.remove("hb-ff-acc-busy");
        state.phase = "idle";
        summary.setAttribute("aria-expanded", "false");
        return;
      }
      var naturalH = 0;
      try { naturalH = answer.getBoundingClientRect().height || answer.scrollHeight || 0; } catch (e) { naturalH = answer.scrollHeight || 0; }
      var startH2 = hadAnim ? Math.max(0, curH) : naturalH;
      var startPad2 = Math.max(0, Math.min(pbNum, startH2));

      answer.style.overflow = "hidden";
      answer.style.height = startH2 + "px";
      answer.style.paddingBottom = startPad2 + "px";
      answer.style.opacity = "1";
      summary.setAttribute("aria-expanded", "false");
      details.classList.add("hb-ff-acc-busy");
      state.phase = "closing";

      var animClose;
      try {
        animClose = answer.animate(
          [
            { height: startH2 + "px", paddingBottom: startPad2 + "px", opacity: 1 },
            { height: "0px", paddingBottom: "0px", opacity: 0 }
          ],
          { duration: 270, easing: "cubic-bezier(.4,0,.2,1)", fill: "both" }
        );
      } catch (e) {
        details.open = false;
        clearFaqInline(answer);
        details.classList.remove("hb-ff-acc-busy");
        state.phase = "idle";
        return;
      }
      state.anim = animClose;
      animClose.addEventListener("finish", function () { finishClose(animClose); });
      state.timer = setTimeout(function () { finishClose(animClose); }, 500);
    }
  }

  function onFaqClick(e) {
    if (!canAnimate()) return;
    if (!e || e.defaultPrevented) return;
    if (typeof e.button === "number" && e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target;
    if (!target || !target.closest) return;
    var summary = target.closest("summary");
    if (!summary) return;
    var details = summary.parentElement;
    if (!details || !details.tagName || details.tagName.toLowerCase() !== "details") return;
    if (!details.closest || !details.closest(".faq-list")) return;
    var interactive = target.closest("a, button, input, select, textarea");
    if (interactive && interactive !== summary) return;
    var answer = childWithClass(details, "faq-answer") || details.querySelector(".faq-answer");
    if (!answer) return;
    e.preventDefault();
    toggleFaq(details, summary, answer);
  }

  function initFaq() {
    initFaqAria();
    on(document, "click", onFaqClick, true);
    // Capturing on document catches the non-bubbling toggle event for native/reduced-motion opens.
    on(document, "toggle", syncFaqAria, true);
  }

  /* ============================================================
     Owner form
     ============================================================ */
  function pageNodes(page) {
    var out = [];
    function add(el) {
      if (!el || el.nodeType !== 1) return;
      if (el.tagName === "LEGEND" || el.hidden) return;
      if (el.classList && el.classList.contains("sr-only")) return;
      out.push(el);
    }
    if (!page) return out;
    Array.prototype.forEach.call(page.children, function (child) {
      if (child.tagName === "LEGEND" || child.hidden) return;
      if (child.classList && child.classList.contains("form-grid")) {
        var fields = Array.prototype.filter.call(child.children, function (c) {
          return c.classList && c.classList.contains("field");
        });
        if (fields.length) fields.forEach(add);
        else add(child);
      } else if (child.id === "review") {
        Array.prototype.forEach.call(child.children, add);
      } else if (child.classList && child.classList.contains("thumbs")) {
        if (child.children.length) add(child);
      } else {
        add(child);
      }
    });
    return out;
  }

  function animateFormPage(page) {
    if (!canAnimate() || !page || page.hidden) return;
    var nodes = pageNodes(page);
    nodes.forEach(function (el, i) {
      play(
        el,
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        {
          duration: 340,
          delay: Math.min(i * 34, 240),
          easing: EASE,
          fill: "backwards"
        }
      );
    });
  }

  function initOwnerForm() {
    var form = $("#ownerForm");
    if (!form) return;

    if ("MutationObserver" in window) {
      var pageState = new WeakMap();
      $$(".form-page", form).forEach(function (p) { pageState.set(p, !p.hidden); });
      var mo = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var rec = records[i];
          if (rec.attributeName !== "hidden") continue;
          var page = rec.target;
          if (!page || !page.classList || !page.classList.contains("form-page")) continue;
          var nowVisible = !page.hidden;
          var wasVisible = pageState.get(page);
          pageState.set(page, nowVisible);
          if (nowVisible && wasVisible === false) animateFormPage(page);
        }
      });
      mo.observe(form, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
    }

    // Active step indicator pop
    var steps = $("#formSteps");
    if (steps && "MutationObserver" in window) {
      var stepState = new WeakMap();
      $$("li", steps).forEach(function (li) { stepState.set(li, li.classList.contains("is-current")); });
      var stepMo = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var li = records[i].target;
          if (!li || li.tagName !== "LI") continue;
          var isCur = li.classList.contains("is-current");
          var wasCur = stepState.get(li);
          stepState.set(li, isCur);
          if (isCur && wasCur !== true) {
            play(
              li,
              [
                { opacity: .55, transform: "translateY(3px)" },
                { opacity: 1, transform: "none" }
              ],
              { duration: 300, easing: EASE }
            );
          }
        }
      });
      stepMo.observe(steps, { subtree: true, attributes: true, attributeFilter: ["class"] });
    }

    // Form count bump
    var formCount = $("#formCount");
    if (formCount && "MutationObserver" in window) {
      var countMo = new MutationObserver(function () {
        bumpClass(formCount, "hb-ff-bump", 420);
      });
      countMo.observe(formCount, { childList: true, characterData: true, subtree: true });
    }

    // Photo drop zone + new thumbnails
    var drop = $("#drop");
    function dropBounce() {
      if (drop) bumpClass(drop, "hb-ff-drop-bump", 460);
    }
    if (drop) {
      on(drop, "drop", function () { setTimeout(dropBounce, 0); });
    }
    var photos = $("#oPhotos");
    if (photos) on(photos, "change", function () { dropBounce(); });

    var thumbs = $("#thumbs");
    if (thumbs && "MutationObserver" in window) {
      var thumbMo = new MutationObserver(function (records) {
        if (!canAnimate()) return;
        var added = [];
        for (var i = 0; i < records.length; i++) {
          var nodes = records[i].addedNodes;
          for (var j = 0; j < nodes.length; j++) {
            var n = nodes[j];
            if (n && n.nodeType === 1 && n.classList && n.classList.contains("thumb")) added.push(n);
          }
        }
        added.forEach(function (el, idx) {
          // motion-portal.css already animates .thumbs .thumb; only run WAAPI if CSS does not.
          var cssDriven = false;
          try {
            var an = window.getComputedStyle ? window.getComputedStyle(el).animationName : "none";
            cssDriven = !!an && an !== "none" && an.indexOf("hbPThumbIn") !== -1;
          } catch (e) { cssDriven = false; }
          if (cssDriven) return;
          play(
            el,
            [
              { opacity: 0, transform: "translateY(8px) scale(.86)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ],
            {
              duration: 320,
              delay: Math.min(idx * 38, 160),
              easing: EASE,
              fill: "backwards"
            }
          );
        });
      });
      thumbMo.observe(thumbs, { childList: true });
    }
  }

  /* ---------------- error message shake ---------------- */
  var errorShakeAt = 0;

  function initFormError() {
    var err = $("#formError");
    if (!err) return;

    function shake() {
      if (reduced()) return;
      var text = (err.textContent || "").trim();
      if (!text) return;
      var now = Date.now();
      if (now - errorShakeAt < 90) return;
      errorShakeAt = now;
      err.classList.remove("hb-ff-shake");
      void err.offsetWidth;
      err.classList.add("hb-ff-shake");
      var prev = bumpTimers.get(err);
      if (prev) clearTimeout(prev);
      bumpTimers.set(err, setTimeout(function () { err.classList.remove("hb-ff-shake"); }, 480));
    }

    if ("MutationObserver" in window) {
      var mo = new MutationObserver(function () { shake(); });
      mo.observe(err, { childList: true, characterData: true, subtree: true });
    }

    // Re-shake when the same validation error is triggered again without a DOM change.
    var next = $("#formNext");
    on(next, "click", function () {
      window.setTimeout(function () {
        if ((err.textContent || "").trim() && Date.now() - errorShakeAt >= 90) shake();
      }, 30);
    });
  }

  /* ---------------- success reveal ---------------- */
  function initFormSuccess() {
    var box = $("#formSuccess");
    if (!box) return;
    var lastSuccessAt = 0;
    var successTimer = 0;

    function clearSuccessAnim() {
      box.classList.remove("hb-ff-success-in");
      if (successTimer) { clearTimeout(successTimer); successTimer = 0; }
      Array.prototype.forEach.call(box.children, function (el) {
        if (el.nodeType === 1) stopAnim(el);
      });
    }

    function animateSuccess() {
      if (box.hidden || !box.classList.contains("form-success")) return;
      if (!box.children.length) return;
      var now = Date.now();
      if (now - lastSuccessAt < 140) return;
      lastSuccessAt = now;
      if (!canAnimate()) return;

      box.classList.remove("hb-ff-success-in");
      void box.offsetWidth;
      box.classList.add("hb-ff-success-in");

      var kids = Array.prototype.filter.call(box.children, function (el) {
        return el.nodeType === 1 && !(el.classList && el.classList.contains("success-mark"));
      });
      kids.forEach(function (el, i) {
        play(
          el,
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          {
            duration: 380,
            delay: 70 + Math.min(i * 55, 330),
            easing: EASE,
            fill: "backwards"
          }
        );
      });

      if (successTimer) clearTimeout(successTimer);
      successTimer = window.setTimeout(function () {
        box.classList.remove("hb-ff-success-in");
        successTimer = 0;
      }, 1150);
    }

    if ("MutationObserver" in window) {
      var mo = new MutationObserver(function () {
        if (box.hidden) {
          clearSuccessAnim();
          return;
        }
        animateSuccess();
      });
      // Watch visibility and injected success markup only (never our own class changes).
      mo.observe(box, { attributes: true, attributeFilter: ["hidden"], childList: true });
    }

    // If the form is reset while success is open, clean up any classes/timers.
    on(document, "click", function (e) {
      var reset = e.target && e.target.closest ? e.target.closest("[data-reset-owner]") : null;
      if (reset) window.setTimeout(clearSuccessAnim, 0);
    });
  }

  /* ---------------- field focus states ---------------- */
  function fieldOf(target) {
    if (!target || !target.tagName || !target.closest) return null;
    var tag = target.tagName;
    if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") return null;
    return target.closest(".field");
  }
  function initFieldFocus() {
    on(document, "focusin", function (e) {
      var f = fieldOf(e.target);
      if (f) f.classList.add("hb-ff-field-focus");
    }, true);
    on(document, "focusout", function (e) {
      var f = fieldOf(e.target);
      if (f) f.classList.remove("hb-ff-field-focus");
    }, true);
  }

  /* ---------------- submit press feedback ---------------- */
  var PRESS_SEL = "#formNext, #formBack, #bookSubmit, .book-submit, #ownerForm button[type='submit'], .book-submit-row button[type='submit']";
  function initPress() {
    on(document, "click", function (e) {
      if (!canAnimate()) return;
      var t = e.target && e.target.closest ? e.target.closest(PRESS_SEL) : null;
      if (!t || t.disabled) return;
      play(
        t,
        [
          { transform: "scale(.96)" },
          { transform: "scale(1)" }
        ],
        { duration: 170, easing: EASE }
      );
    });
  }

  /* ---------------- lifecycle ---------------- */
  function init() {
    initFaq();
    initOwnerForm();
    initFormError();
    initFormSuccess();
    initFieldFocus();
    initPress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.HBFaqForms = {
    reduce: reduced,
    refresh: initFaqAria
  };
})();
