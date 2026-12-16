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
