/*
  HomeBridge — kinetic typography
  Splits static major headings into word spans and plays a staggered WAAPI entrance.
  Skips reduced motion (no DOM changes), WAAPI-less browsers, dynamic text nodes,
  portal-motion-owned headings (.hero-title / .browse-title h1 / .list-hero h1)
  and any heading already processed by another module.
*/
(function () {
  "use strict";
  if (window.__hbTypo) return;
  window.__hbTypo = true;

  var docEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var SELECTOR = [
    ".faq-main h2",
    ".contact-card h3",
    ".matcher-copy h2",
    ".st-ld-main h2",
    ".st-title h1",
    ".st-panel-head h2",
    ".panel h2",
    ".ld-main h2",
    ".top-title h1"
  ].join(",");
  var SKIP_PORTAL = ".hero-title, .browse-title, .list-hero";
  var SKIP_CONTAINERS = "#drawer, #detailModal, #bookModal, #shortlistModal, #toast, #stepDetail, #panelBody, #matchResult, #grid, #bookBody, #shortlistBody, #inspector";
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1, TEXTAREA: 1, CODE: 1, PRE: 1, IMG: 1, VIDEO: 1, AUDIO: 1, IFRAME: 1, OBJECT: 1, EMBED: 1 };
  var DYNAMIC_IDS = {
    capT: 1, capS: 1, stopNow: 1, tourTitle: 1, panelTitle: 1, inspName: 1,
    roomChipText: 1, resultCount: 1, savedCount: 1, pieceCount: 1, formCount: 1,
    stepCounter: 1, proofCounter: 1, budgetOut: 1, ldPct: 1, ldNote: 1
  };

  function prefersReduced() {
    return !!(mqReduce && mqReduce.matches);
  }

  function canAnimate() {
    return !prefersReduced() &&
      typeof Element !== "undefined" &&
      typeof Element.prototype.animate === "function" &&
      typeof window.requestAnimationFrame === "function";
  }

  function all(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }

  function isEligible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id && DYNAMIC_IDS[el.id]) return false;
    if (el.closest && el.closest(SKIP_PORTAL)) return false;
    if (el.closest && el.closest(SKIP_CONTAINERS)) return false;
    if (el.closest && el.closest("[data-no-typo], [contenteditable]")) return false;
    if (el.isContentEditable) return false;
    if (el.dataset.hbTypo === "1" || el.dataset.hbSplit === "1" || el.dataset.hbWordsDone === "1" || el.dataset.hbTypoPlayed === "1") return false;
    if (el.querySelector(".hb-word, .hb-tword, [data-hb-word]")) return false;
    if (!el.textContent || !el.textContent.trim()) return false;
    return true;
  }

  function splitWords(root) {
    var words = [];
    function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (child) {
        if (child.nodeType === 3) {
          var text = child.nodeValue || "";
          if (!text.trim()) return;
          var frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            var outer = document.createElement("span");
            outer.className = "hb-tword";
            var inner = document.createElement("span");
            inner.className = "hb-tword-i";
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            words.push(inner);
          });
          if (child.parentNode === node) node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          if (SKIP_TAGS[child.tagName]) return;
          /* Keep <em> accents as one atomic animated chunk. Gradient-clipped
             italic text stays visible and moves with its own background. */
          if (child.tagName === "EM" && child.textContent && child.textContent.trim()) {
            if (child.parentNode === node && !child.querySelector(".hb-tword, .hb-word")) {
              var emOuter = document.createElement("span");
              emOuter.className = "hb-tword hb-tword--em";
              var emInner = document.createElement("span");
              emInner.className = "hb-tword-i";
              node.insertBefore(emOuter, child);
              emInner.appendChild(child);
              emOuter.appendChild(emInner);
              words.push(emInner);
            }
            return;
          }
          walk(child);
        }
      });
    }
    walk(root);
    return words;
  }

  function boot() {
    if (!canAnimate()) return;
    docEl.classList.add("hb-typo-on");

    var roots = all(SELECTOR).filter(isEligible);
    if (!roots.length) return;

    var width = window.innerWidth || (docEl && docEl.clientWidth) || 1024;
    var lowPower = width <= 640 || (typeof navigator !== "undefined" && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    var blurFrom = lowPower ? "blur(2px)" : "blur(6px)";
    var items = [];

    roots.forEach(function (el) {
      var words = splitWords(el);
      el.dataset.hbTypo = "1";
      if (words.length) items.push({ el: el, words: words });
    });
    if (!items.length) return;

    function play(item) {
      if (item.el.dataset.hbTypoPlayed === "1") return;
      item.el.dataset.hbTypoPlayed = "1";
      item.words.forEach(function (word, i) {
        var anim;
        var delay = Math.min(i * 22, 330);
        var duration = 460;
        var durationTotal = delay + duration + 180;
        var settled = false;
        function settle() {
          if (settled) return;
          settled = true;
          try { anim.cancel(); } catch (err) {}
          try {
            word.style.opacity = "";
            word.style.transform = "";
            word.style.filter = "";
          } catch (err) {}
        }
        try {
          anim = word.animate([
            { opacity: 0, transform: "translateY(0.42em)", filter: blurFrom },
            { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }
          ], {
            duration: duration,
            delay: delay,
            easing: EASE,
            fill: "backwards"
          });
        } catch (err) {
          try {
            word.style.opacity = "";
            word.style.transform = "";
            word.style.filter = "";
          } catch (e2) {}
          return;
        }
        if (anim) {
          anim.onfinish = settle;
          anim.oncancel = settle;
          /* Safety net: never leave a word stuck transparent if finish is missed. */
          window.setTimeout(function () {
            if (settled) return;
            try {
              if (anim.playState !== "finished") anim.finish();
            } catch (err) {}
            settle();
          }, durationTotal);
        }
      });
    }

    function inView(el) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || (docEl && docEl.clientHeight) || 800;
      return r.width > 0 && r.height > 0 && r.top < vh * 0.94 && r.bottom > 0;
    }

    /* Headings in the fixed studio header sit behind the loader. Wait for the
       studio-ready reveal so the entrance is actually seen, with a fallback. */
    function scheduleStudioTopPlay(item) {
      var done = false;
      var obs = null;
      function go() {
        if (done) return;
        done = true;
        if (obs) { try { obs.disconnect(); } catch (err) {} }
        window.setTimeout(function () { play(item); }, 120);
      }
      if (docEl.classList.contains("studio-ready")) { go(); return; }
      if ("MutationObserver" in window) {
        obs = new MutationObserver(function () {
          if (docEl.classList.contains("studio-ready")) go();
        });
        obs.observe(docEl, { attributes: true, attributeFilter: ["class"] });
      }
      window.setTimeout(go, 9000);
    }

    var waiting = [];
    items.forEach(function (item) {
      if (item.el.closest && item.el.closest(".st-top")) { scheduleStudioTopPlay(item); return; }
      if (inView(item.el)) play(item);
      else waiting.push(item);
    });
    if (!waiting.length) return;

    if (!("IntersectionObserver" in window)) {
      waiting.forEach(play);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        for (var i = 0; i < waiting.length; i++) {
          if (waiting[i].el === entry.target) {
            play(waiting[i]);
            break;
          }
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

    waiting.forEach(function (item) { observer.observe(item.el); });
  }

  function scheduleBoot() {
    var run = function () {
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(function () { window.setTimeout(boot, 0); });
      } else {
        window.setTimeout(boot, 0);
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", run, { once: true });
    } else {
      run();
    }
  }

  scheduleBoot();
})();
