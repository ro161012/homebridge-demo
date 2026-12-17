/*
  HomeBridge — ambient particle + atmosphere mount.
  Mounts one pointer-events:none layer per page based on data-motion-ambient
  (leaves | snow | dust | spa | off) or page-name inference.
*/
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined" || !window.requestAnimationFrame) return;
  var doc = document, TAU = Math.PI * 2, TYPES = { leaves: 1, snow: 1, dust: 1, spa: 1 };
  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var coarseMq = window.matchMedia ? window.matchMedia("(pointer: coarse)") : null;
  var mounted = false, running = false, visible = true, rafId = 0, lastTs = 0;
  var wrap = null, canvas = null, ctx = null, type = "", W = 0, H = 0, DPR = 1, particles = [], puffSprite = null;
  var resizeObs = null, io = null, resizeTimer = 0;
  function prefersReduce() { return !!(reduceMq && reduceMq.matches); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function mobileMode() { return window.innerWidth < 720 || !!(coarseMq && coarseMq.matches); }
  function particleTarget() { var cap = mobileMode() ? 12 : 28, ratio = type === "spa" ? 0.5 : type === "dust" ? 0.85 : 1; return Math.max(mobileMode() ? 6 : 10, Math.round(cap * ratio)); }
  function detectAmbient() {
    var rootEl = doc.documentElement, body = doc.body;
    var raw = ((rootEl && rootEl.getAttribute("data-motion-ambient")) || (body && body.getAttribute("data-motion-ambient")) || "").trim().toLowerCase();
    if (raw === "off" || raw === "none" || raw === "false") return "";
    if (TYPES[raw]) return raw;
    var page = (location.pathname.split("/").pop() || "").toLowerCase(), home = "";
    try { home = (new URLSearchParams(location.search).get("home") || "").toLowerCase(); } catch (e) {}
    if (page === "design.html") return "dust";
    if (page.indexOf("tour") === 0) return (home === "hokuto" || home === "iiyama") ? "snow" : "dust";
    if (page === "portal.html" || page === "index.html" || page === "") return "leaves";
    return "";
  }
  function pickHost() {
    var page = (location.pathname.split("/").pop() || "").toLowerCase(), isTourPage = page.indexOf("tour") === 0;
    var stage = doc.querySelector(".st-stage");
    if (stage) return { el: stage, cls: "hb-ambient--stage", prepend: false };
    if (isTourPage && doc.getElementById("scene")) return { el: doc.body, cls: "hb-ambient--tour", prepend: true };
    var hero = doc.querySelector(".hero");
    if (!isTourPage && hero) return { el: hero, cls: "hb-ambient--hero", prepend: true };
    if (isTourPage) return { el: doc.body, cls: "hb-ambient--tour", prepend: true };
    return { el: doc.body, cls: "hb-ambient--page", prepend: true };
  }
  function buildLayer(host) {
    var is3d = host.cls === "hb-ambient--stage" || host.cls === "hb-ambient--tour";
    wrap = doc.createElement("div"); wrap.className = "hb-ambient " + host.cls + (is3d ? " hb-ambient--particles" : "");
    wrap.setAttribute("data-hb-ambient", type); wrap.setAttribute("aria-hidden", "true");
    /* 3D pages already carry their own grain, sheen and glow in motion-3d.css.
       Keep only the drifting particle canvas there to avoid stacked overlays and
       heavy blurred paint over the WebGL scene. */
    if (!is3d) {
      var aurora = doc.createElement("div"); aurora.className = "hb-aurora";
      for (var i = 0; i < 3; i++) aurora.appendChild(doc.createElement("span"));
      wrap.appendChild(aurora);
      var sweep = doc.createElement("div"); sweep.className = "hb-light-sweep"; wrap.appendChild(sweep);
      var grain = doc.createElement("div"); grain.className = "hb-grain-drift"; wrap.appendChild(grain);
    }
    canvas = doc.createElement("canvas"); canvas.className = "hb-petal-canvas"; canvas.setAttribute("aria-hidden", "true");
    wrap.appendChild(canvas);
    if (host.prepend) host.el.insertBefore(wrap, host.el.firstChild); else host.el.appendChild(wrap);
  }
  function makePuffSprite() {
    var c = doc.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext && c.getContext("2d"); if (!g) return null;
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(.45, "rgba(255,255,255,.2)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
  }
  function makeParticle() {
    var x = rand(0, W || 1), y = rand(0, H || 1);
    if (type === "leaves") {
      var c = pick([[208,132,64],[184,94,54],[222,171,96],[92,127,196],[156,186,226]]);
      return { shape: Math.random() < 0.42 ? "petal" : "leaf", x: x, y: y, size: rand(3.6, 8.6), vy: rand(8, 20), vx: rand(5, 15),
        sway: rand(7, 24), phase: rand(0, TAU), phaseSpd: rand(.45, 1.05), rot: rand(0, TAU), spin: rand(-.9, .9),
        alpha: rand(.34, .64), fill: "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")" };
    }
    if (type === "snow") {
      return { shape: "dot", x: x, y: y, size: rand(1.2, 3.4), vy: rand(14, 34), vx: rand(-6, 6), sway: rand(8, 20),
        phase: rand(0, TAU), phaseSpd: rand(.5, 1.05), alpha: rand(.28, .68), fill: "rgb(232,242,255)" };
    }
    if (type === "spa") {
      return { shape: "puff", x: x, y: y, size: rand(18, 44), vy: rand(-20, -8), vx: rand(-4, 4), sway: rand(6, 18),
        phase: rand(0, TAU), phaseSpd: rand(.3, .7), alpha: rand(.05, .11), fill: "rgb(238,244,252)" };
    }
    var dc = pick([[255,224,176],[226,236,255],[255,206,150]]);
    return { shape: "dot", x: x, y: y, size: rand(1.1, 3.0), vy: rand(5, 14) * (Math.random() < .5 ? -1 : 1),
      vx: rand(2, 8) * (Math.random() < .5 ? -1 : 1), sway: rand(4, 14), phase: rand(0, TAU), phaseSpd: rand(.35, .9),
      pulseSpd: rand(.5, 1.4), alpha: rand(.18, .46), fill: "rgb(" + dc[0] + "," + dc[1] + "," + dc[2] + ")" };
  }
  function seedParticles(n) { particles = []; for (var i = 0; i < n; i++) particles.push(makeParticle()); }
  function edgeFade(x, y, f) { var m = Math.min(f, Math.max(10, Math.min(W, H) * 0.22)), a = Math.min(x, W - x, y, H - y) / m; return a <= 0 ? 0 : a >= 1 ? 1 : a; }
  function drawLeaf(p, fade) {
    var s = p.size;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha * fade; ctx.fillStyle = p.fill; ctx.beginPath();
    if (p.shape === "petal") { ctx.ellipse(0, 0, s * 0.62, s * 0.95, 0, 0, TAU); ctx.fill(); }
    else {
      ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .78, -s * .56, s * .86, s * .34, 0, s);
      ctx.bezierCurveTo(-s * .86, s * .34, -s * .78, -s * .56, 0, -s); ctx.fill();
      ctx.globalAlpha = p.alpha * fade * 0.42; ctx.strokeStyle = "rgba(255,246,232,1)"; ctx.lineWidth = Math.max(0.6, s * 0.085);
      ctx.beginPath(); ctx.moveTo(0, -s * .72); ctx.lineTo(0, s * .72); ctx.stroke();
    }
    ctx.restore();
  }
  function drawDust(p, fade, time) {
    var a = p.alpha * fade * (0.62 + 0.38 * Math.sin(time * p.pulseSpd + p.phase)); ctx.fillStyle = p.fill;
    ctx.globalAlpha = a * 0.28; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.7, 0, TAU); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
  }
  function drawSnow(p, fade) {
    var a = p.alpha * fade; ctx.fillStyle = p.fill;
    ctx.globalAlpha = a * 0.25; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.2, 0, TAU); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
  }
  function drawPuff(p, fade) {
    if (!puffSprite) return;
    var s = p.size * 2.4; ctx.globalAlpha = p.alpha * fade * (0.72 + 0.28 * Math.sin(p.phase));
    ctx.drawImage(puffSprite, p.x - s / 2, p.y - s / 2, s, s);
  }
  function drawFrame(dt, time) {
    if (!ctx || !W || !H) return;
    ctx.clearRect(0, 0, W, H);
    var falling = type === "leaves" || type === "snow";
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.phase += p.phaseSpd * dt;
      p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.6) * dt;
      p.y += p.vy * dt;
      if (p.rot !== undefined) p.rot += p.spin * dt;
      if (falling) {
        if (p.y > H + 22) { p.y = -22; p.x = rand(0, W); }
        if (p.x < -36) p.x = W + 36; else if (p.x > W + 36) p.x = -36;
      } else {
        if (p.y < -36) p.y = H + 36; else if (p.y > H + 36) p.y = -36;
        if (p.x < -36) p.x = W + 36; else if (p.x > W + 36) p.x = -36;
      }
      var fade = edgeFade(p.x, p.y, falling ? 24 : 34);
      if (fade <= 0.01) continue;
      if (type === "leaves") drawLeaf(p, fade);
      else if (type === "spa") drawPuff(p, fade);
      else if (type === "snow") drawSnow(p, fade);
      else drawDust(p, fade, time);
    }
    ctx.globalAlpha = 1;
  }
  function resize() {
    if (!wrap || !canvas) return;
    var rect = wrap.getBoundingClientRect();
    var w = Math.round(rect.width || wrap.clientWidth || window.innerWidth || 1), h = Math.round(rect.height || wrap.clientHeight || window.innerHeight || 1);
    if (w < 2 || h < 2) return;
    var nextDpr = Math.min(window.devicePixelRatio || 1, mobileMode() ? 1 : 1.5);
    if (w === W && h === H && nextDpr === DPR) return;
    W = w; H = h; DPR = nextDpr;
    canvas.width = Math.max(1, Math.round(W * DPR)); canvas.height = Math.max(1, Math.round(H * DPR));
    if (ctx) ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var max = particleTarget();
    if (!particles.length) seedParticles(max);
    else {
      if (particles.length > max) particles.length = max;
      else while (particles.length < max) particles.push(makeParticle());
      for (var i = 0; i < particles.length; i++) {
        particles[i].x = Math.min(Math.max(particles[i].x, -36), W + 36);
        particles[i].y = Math.min(Math.max(particles[i].y, -36), H + 36);
      }
    }
    if (ctx && particles.length) drawFrame(0, performance.now() / 1000);
  }
  function tick(ts) {
    if (!running) return;
    rafId = requestAnimationFrame(tick);
    if (prefersReduce() || doc.hidden || !visible) return;
    if (!lastTs) lastTs = ts;
    var dt = (ts - lastTs) / 1000; lastTs = ts;
    if (dt < 0) dt = 0; if (dt > 0.06) dt = 0.06;
    drawFrame(dt, ts / 1000);
  }
  function syncRun() {
    var should = mounted && !!ctx && !prefersReduce() && !doc.hidden && visible;
    if (should && !running) {
      if (!W || !H) resize();
      running = true; lastTs = 0; rafId = requestAnimationFrame(tick);
    } else if (!should && running) {
      running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0;
    }
  }
  function onWinResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 100); }
  function init() {
    if (mounted || prefersReduce() || !doc.body) return;
    type = detectAmbient();
    if (!type || doc.querySelector(".hb-ambient[data-hb-ambient]")) return;
    var page = (location.pathname.split("/").pop() || "").toLowerCase();
    if (page.indexOf("tour") === 0 && (window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4)) return;
    var host = pickHost(); if (!host || !host.el) return;
    buildLayer(host); mounted = true;
    ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) { canvas.style.display = "none"; return; }
    if (type === "spa") puffSprite = makePuffSprite();
    resize(); requestAnimationFrame(resize);
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) if (entries[i].target === wrap) visible = entries[i].isIntersecting;
        syncRun();
      }, { threshold: 0.01 });
      io.observe(wrap);
    }
    if (window.ResizeObserver) { resizeObs = new ResizeObserver(function () { resize(); }); resizeObs.observe(wrap); }
    window.addEventListener("resize", onWinResize, { passive: true });
    window.addEventListener("orientationchange", onWinResize, { passive: true });
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden) { lastTs = 0; resize(); } syncRun(); });
    setTimeout(resize, 180); syncRun();
  }
  function onReduceChange() {
    if (prefersReduce()) { syncRun(); return; }
    if (!mounted) { init(); return; }
    resize(); syncRun();
  }
  if (reduceMq) {
    if (reduceMq.addEventListener) reduceMq.addEventListener("change", onReduceChange);
    else if (reduceMq.addListener) reduceMq.addListener(onReduceChange);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
