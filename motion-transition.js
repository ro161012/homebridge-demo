/* HomeBridge page + in-page view transitions.
   Plain IIFE. Injects #hbCurtain and #hbNavBar, intercepts cross-page links,
   reveals bfcache restores safely, and animates portal view intros. */
(function () {
  "use strict";

  var doc = document;
  var REDUCE_MQ = "(prefers-reduced-motion: reduce)";
  var NAV_KEY = "hb-nav-leaving";
  var NAV_FRESH_MS = 15000;
  var LEAVE_MS = 370;
  var ENTER_CLEANUP_MS = 600;
  var MARKUP = '<div class="hb-curtain-panel hb-curtain-panel--sky" data-panel="sky"></div>' +
    '<div class="hb-curtain-panel hb-curtain-panel--cobalt" data-panel="cobalt"></div>' +
    '<div class="hb-curtain-panel hb-curtain-panel--navy" data-panel="navy"></div>' +
    '<div class="hb-curtain-center" aria-hidden="true">' +
    '<span class="hb-curtain-mark"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M2.8 11.7 12 4.2l9.2 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M5.6 10.5V20h12.8v-9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M9.4 20c.6-3 4.6-3 5.2 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '</svg></span><span class="hb-curtain-word">HomeBridge</span>' +
    '<span class="hb-curtain-line" aria-hidden="true"></span></div>';

  var curtain = null, navBar = null;
  var leaving = false, navigated = false, booted = false;
  var entranceTimer = 0, navTimer = 0, safetyTimer = 0, navBarTimer = 0;
  var entranceFallback = 0, abortTimer = 0;
  var enterRafA = 0, enterRafB = 0, lastView = "", lastViewAt = 0;

  function prefersReduced() {
    try {
      return !!(window.matchMedia && window.matchMedia(REDUCE_MQ).matches);
    } catch (err) {
      return false;
    }
  }

  /* Only play the full entrance curtain when we arrived from an internal
     transition. Direct loads and deep links must show content immediately. */
  function markLeavingNav() {
    try {
      window.sessionStorage.setItem(NAV_KEY, String(Date.now()));
    } catch (err) { /* storage can be blocked; entrance is skipped then */ }
  }
  function clearLeavingNav() {
    try { window.sessionStorage.removeItem(NAV_KEY); } catch (err) {}
  }
  function consumeLeavingNav() {
    try {
      var raw = window.sessionStorage.getItem(NAV_KEY);
      window.sessionStorage.removeItem(NAV_KEY);
      if (!raw) return false;
      var stamp = Number(raw);
      if (!isFinite(stamp)) return false;
      var age = Date.now() - stamp;
      return age >= 0 && age < NAV_FRESH_MS;
    } catch (err) {
      return false;
    }
  }

  function now() {
    return (window.performance && typeof window.performance.now === "function")
      ? window.performance.now()
      : Date.now();
  }

  function inject() {
    if (curtain && navBar) return;
    if (!doc.body) return;
    curtain = doc.getElementById("hbCurtain");
    if (!curtain) {
      curtain = doc.createElement("div");
      curtain.id = "hbCurtain";
      curtain.className = "hb-curtain";
      curtain.setAttribute("aria-hidden", "true");
      curtain.innerHTML = MARKUP;
      doc.body.appendChild(curtain);
    }

    navBar = doc.getElementById("hbNavBar");
    if (!navBar) {
      navBar = doc.createElement("div");
      navBar.id = "hbNavBar";
      navBar.className = "hb-navbar";
      navBar.setAttribute("aria-hidden", "true");
      doc.body.appendChild(navBar);
    }
  }
  function showNavBar(duration) {
    if (!navBar) return;
    window.clearTimeout(navBarTimer);
    navBar.classList.remove("is-on");
    // Restart the CSS animation cleanly.
    void navBar.offsetWidth;
    navBar.classList.add("is-on");
    navBarTimer = window.setTimeout(function () {
      navBar.classList.remove("is-on");
    }, duration || 1050);
  }

  function clearEntranceTimers() {
    window.clearTimeout(entranceTimer);
    window.clearTimeout(entranceFallback);
    entranceFallback = 0;
    if (enterRafA) window.cancelAnimationFrame(enterRafA);
    if (enterRafB) window.cancelAnimationFrame(enterRafB);
    enterRafA = 0;
    enterRafB = 0;
  }

  function finishEntrance() {
    clearEntranceTimers();
    if (!curtain || leaving) return;
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
  }

  function beginEntrance() {
    if (!curtain || leaving || prefersReduced()) return;
    clearEntranceTimers();

    // Start fully covered with no transition, then play the reveal.
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
    void curtain.offsetWidth;
    curtain.classList.add("is-active", "is-entering");
    void curtain.offsetWidth;

    // Even if rAF is suspended (background tab, headless), never stay covered.
    entranceFallback = window.setTimeout(finishEntrance, 950);

    enterRafA = window.requestAnimationFrame(function () {
      enterRafA = 0;
      enterRafB = window.requestAnimationFrame(function () {
        enterRafB = 0;
        if (!curtain || leaving || !curtain.classList.contains("is-entering")) return;
        curtain.classList.remove("is-entering");
        curtain.classList.add("is-leaving");
        showNavBar();
        entranceTimer = window.setTimeout(finishEntrance, ENTER_CLEANUP_MS);
      });
    });
  }

  function resetCurtain() {
    clearEntranceTimers();
    window.clearTimeout(entranceTimer);
    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    window.clearTimeout(navBarTimer);
    window.clearTimeout(abortTimer);
    abortTimer = 0;
    entranceFallback = 0;
    leaving = false;
    navigated = false;
    clearLeavingNav();
    if (curtain) curtain.classList.remove("is-active", "is-leaving", "is-entering");
    if (navBar) navBar.classList.remove("is-on");
  }

  function beginLeave(url) {
    if (!curtain || leaving) return;
    leaving = true;
    navigated = false;
    markLeavingNav();
    clearEntranceTimers();
    exitCleanup();

    // Normalise to the hidden default (no transition), then animate in.
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
    void curtain.offsetWidth;
    curtain.classList.add("is-active");
    void curtain.offsetWidth;
    showNavBar(1250);

    function go() {
      if (navigated) return;
      navigated = true;
      try {
        window.location.assign(url);
      } catch (err) {
        window.location.href = url;
      }
    }

    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    navTimer = window.setTimeout(go, LEAVE_MS);
    // Safety nets: retry navigation, then lift the curtain if the browser
    // blocked or cancelled the navigation so the page is never trapped.
    safetyTimer = window.setTimeout(go, LEAVE_MS + 900);
    window.clearTimeout(abortTimer);
    abortTimer = window.setTimeout(function () {
      abortTimer = 0;
      resetCurtain();
    }, LEAVE_MS + 1800);
  }

  // Separate helper keeps timer cleanup explicit when leaving starts.
  function exitCleanup() {
    window.clearTimeout(entranceTimer);
    window.clearTimeout(entranceFallback);
    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    window.clearTimeout(abortTimer);
    entranceFallback = 0;
    abortTimer = 0;
  }

  function isTransitionableLink(link) {
    if (!link || link.nodeType !== 1) return null;
    if (link.target && link.target !== "_self") return null;
    if (link.hasAttribute("download")) return null;
    if (link.hasAttribute("data-no-transition") || link.closest("[data-no-transition]")) return null;
    var raw = (link.getAttribute("href") || "").trim();
    if (!raw || raw.charAt(0) === "#") return null;
    if (/^(mailto|tel|javascript|blob|data):/i.test(raw)) return null;
    var url;
    try {
      url = new URL(raw, window.location.href);
    } catch (err) {
      return null;
    }
    if (url.origin !== window.location.origin) return null;
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.pathname === window.location.pathname) return null;
    if (curtain && curtain.contains(link)) return null;
    return url;
  }

  function onClick(e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target;
    if (!target || typeof target.closest !== "function") return;
    var link = target.closest("a[href]");
    if (!link) return;

    var url = isTransitionableLink(link);
    if (!url) return;

    if (leaving) {
      // A second click while the curtain is down must not trigger a second navigation.
      e.preventDefault();
      return;
    }
    if (prefersReduced()) return;

    e.preventDefault();
    beginLeave(url.href);
  }

  function findSection(view, section) {
    if (section) return section;
    var sections = doc.querySelectorAll("section[data-section]");
    var visible = null;
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (s.hidden) continue;
      if (!visible) visible = s;
      if (view && s.dataset.section === view) return s;
    }
    return visible;
  }

  function revealView(view, section) {
    if (prefersReduced()) return;
    var sec = findSection(view, section);
    if (!sec || sec.hidden) return;
    if (sec.closest(".process-jack, .proof-jack")) return;

    var key = view || sec.dataset.section || "";
    var stamp = now();
    if (key === lastView && Math.abs(stamp - lastViewAt) < 450) return;
    lastView = key;
    lastViewAt = stamp;

    var candidates = sec.querySelectorAll(".browse-head, .list-hero-grid > *, .hero-copy > *");
    var targets = [];
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el || el.hidden) continue;
      if (el.closest(".process-jack, .proof-jack, #processStage, #proofStage")) continue;
      if (targets.indexOf(el) !== -1) continue;
      if (!el.getClientRects || !el.getClientRects().length) continue;
      if (typeof el.animate !== "function") continue;
      targets.push(el);
      if (targets.length >= 8) break;
    }
    if (!targets.length) return;

    for (var j = 0; j < targets.length; j++) {
      try {
        targets[j].animate(
          [
            { opacity: 0, transform: "translate3d(0, 12px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 420,
            delay: Math.min(j, 6) * 45,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards"
          }
        );
      } catch (err) { /* animation is an enhancement */ }
    }
  }

  function setupViewObserver() {
    if (!("MutationObserver" in window)) return;
    var sections = doc.querySelectorAll("section[data-section]");
    if (!sections.length) return;
    var hiddenState = new WeakMap();
    for (var i = 0; i < sections.length; i++) {
      hiddenState.set(sections[i], !!sections[i].hidden);
    }
    var mo = new MutationObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        var sec = entries[k].target;
        var wasHidden = hiddenState.get(sec);
        var isHidden = !!sec.hidden;
        hiddenState.set(sec, isHidden);
        if (wasHidden && !isHidden) revealView(sec.dataset.section || "", sec);
      }
    });
    for (var n = 0; n < sections.length; n++) {
      mo.observe(sections[n], { attributes: true, attributeFilter: ["hidden"] });
    }
  }

  function init() {
    if (booted) return;
    booted = true;
    var arrivedFromNav = consumeLeavingNav();
    if (prefersReduced() || !doc.body) return;

    inject();
    if (!curtain) return;

    // Seed the current view so the initial page reveal (curtain + page CSS)
    // is not doubled by an immediate hb:viewchange intro.
    var hashView = (window.location.hash || "").replace(/^#/, "");
    lastView = (hashView === "browse" || hashView === "list") ? hashView : "how";
    lastViewAt = now();

    window.addEventListener("click", onClick, false);
    doc.addEventListener("hb:viewchange", function (e) {
      revealView(e && e.detail && e.detail.view ? e.detail.view : "", null);
    });
    setupViewObserver();

    window.addEventListener("pageshow", function (e) {
      if (e.persisted) {
        // Restored from bfcache: no overlay, no leave guards, page fully interactive.
        resetCurtain();
      }
    });

    if (arrivedFromNav) {
      beginEntrance();
    } else {
      // Direct load or deep link: keep the page visible immediately.
      finishEntrance();
    }
  }

  // Expose a small API for integrations/tests without leaking internals.
  window.HBTransition = {
    revealView: revealView,
    reset: resetCurtain
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
