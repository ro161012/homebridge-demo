/* Shared 3D walkthrough engine for the HomeBridge sample homes.
   Loads tour-scenes/<home>.js, builds the scene, and runs the 20-second tour.
   Scene files register: window.HB_TOUR_SCENES[id] = function(ctx) { ... return { shots, fov? }; } */
(function () {
  "use strict";
  const params = new URLSearchParams(location.search);
  const id = (params.get("home") || "").toLowerCase();
  const bootStart = performance.now();
  const SHORT = {
    shimanto: "Shimanto farmhouse",
    kozagawa: "Koza River house",
    iiyama: "Iiyama thatched house",
    hokuto: "Hokuto townhouse",
    minamikyushu: "Minamikyushu tea-field house"
  };

  function fail(message) {
    const f = document.getElementById("fail");
    if (!f) return;
    if (message) {
      const p = f.querySelector("p");
      if (p) p.innerHTML = message + ' <a href="portal.html#browse">Back to homes</a>';
    }
    f.style.display = "grid";
  }

  function boot() {
    const data = ((window.HB && window.HB.listings) || []).find(h => h.id === id);
    if (!id || !data) { fail("This home could not be found."); return; }

    document.title = `3D walkthrough: ${data.title} | HomeBridge demo`;
    const h1 = document.getElementById("tourTitle");
    if (h1) h1.textContent = SHORT[id] || data.short || data.title;
    const book = document.getElementById("tourBook");
    if (book) book.href = `portal.html?book=${encodeURIComponent(id)}#browse`;
    const studio = document.getElementById("tourStudio") || document.querySelector(".tour-studio");
    if (studio) {
      studio.href = `design.html?home=${encodeURIComponent(id)}`;
      studio.textContent = "Customize";
    }
    const canvasEl = document.getElementById("scene");
    if (canvasEl) canvasEl.setAttribute("aria-label", `3D walkthrough of ${data.title} in ${data.town}, ${data.pref}.`);

    if (!window.THREE) { fail(); return; }
    if (window.__hbLoad) window.__hbLoad(22, "Loading");

    const load = document.createElement("script");
          load.src = `tour-scenes/${id}.js?v=20261218a`;
    load.onerror = () => fail("The tour files could not load.");
    load.onload = () => {
      const build = window.HB_TOUR_SCENES && window.HB_TOUR_SCENES[id];
      if (typeof build !== "function") { fail("This walkthrough is not ready yet."); return; }
      if (window.__hbLoad) window.__hbLoad(52, "Building");
      start(build, data);
    };
    document.head.appendChild(load);
  }

  function start(build, data) {
    try {
      const T = THREE;
      const canvas = document.getElementById("scene");
      function softwareGL() {
        try {
          const probe = document.createElement("canvas");
          const gl = probe.getContext("webgl") || probe.getContext("experimental-webgl");
          if (!gl) return false;
          const ext = gl.getExtension("WEBGL_debug_renderer_info");
          const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          return /swiftshader|llvmpipe|software|swangle|basic render/i.test(String(name));
        } catch { return false; }
      }
      const SOFTWARE_GL = softwareGL();
      const glOK = window.HBSoftRenderer ? window.HBSoftRenderer.canUseWebGL() : true;
      let LOW_POWER = matchMedia("(max-width: 760px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || SOFTWARE_GL || !glOK;
      let renderer = null;
      if (glOK) {
        try {
          renderer = new T.WebGLRenderer({ canvas, antialias: !SOFTWARE_GL, powerPreference: LOW_POWER ? "default" : "high-performance" });
        } catch (e) {
          console.warn("Tour WebGL unavailable, using the Canvas 2D fallback", e);
          renderer = null;
        }
      }
      if (!renderer) {
        if (!window.HBSoftRenderer) { fail(); return; }
        try {
          renderer = window.HBSoftRenderer.create(T, canvas, { label: "tour" });
        } catch (e2) {
          console.error("Tour fallback renderer unavailable", e2); fail(); return;
        }
        LOW_POWER = true;
      }
      const SOFTWARE = SOFTWARE_GL || !!renderer.isSoftRenderer;
      renderer.shadowMap.enabled = !SOFTWARE;
      renderer.shadowMap.type = LOW_POWER ? T.PCFShadowMap : T.PCFSoftShadowMap;
      renderer.outputEncoding = T.sRGBEncoding;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      const MAX_ANISO = Math.min(LOW_POWER ? 4 : 8, renderer.capabilities.getMaxAnisotropy());

      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(60, 1, 0.12, 180);
      camera.rotation.order = "YXZ";

      function cvs(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; }
      function canvasTex(c, { srgb = true, rx = 1, ry = 1, wrap = true, rotation = 0 } = {}) {
        const t = new T.CanvasTexture(c);
        if (srgb) t.encoding = T.sRGBEncoding;
        t.wrapS = t.wrapT = wrap ? T.RepeatWrapping : T.ClampToEdgeWrapping;
        t.repeat.set(rx, ry);
        if (rotation) { t.center.set(.5, .5); t.rotation = rotation; }
        t.anisotropy = MAX_ANISO;
        return t;
      }
      function rng(seed) { let s = (seed || 7) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
      function noise(g, w, h, r, count, colors, alpha) {
        g.globalAlpha = alpha;
        for (let i = 0; i < count; i++) {
          g.fillStyle = colors[Math.floor(r() * colors.length)];
          g.fillRect(r() * w, r() * h, 1 + r() * 2, 2 + r() * 6);
        }
        g.globalAlpha = 1;
      }

      /* ---------- natural texture helpers: photo PBR scans replace the fast canvas base ---------- */
      function canvasMean(c) {
        try {
          const s = document.createElement("canvas"); s.width = s.height = 16;
          const g = s.getContext("2d", { willReadFrequently: true }); g.drawImage(c, 0, 0, 16, 16);
          const d = g.getImageData(0, 0, 16, 16).data; let r = 0, g2 = 0, b = 0;
          for (let i = 0; i < d.length; i += 4) { r += d[i]; g2 += d[i + 1]; b += d[i + 2]; }
          const n = d.length / 4; return [r / n / 255, g2 / n / 255, b / n / 255];
        } catch { return [.5, .5, .5]; }
      }
      const lum = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
      const photoMats = new Map(), photoLoads = new Map(), waterAnims = [];
      let photoApplied = 0, photoLoaded = 0;
      function photoTag(tex, key) {
        if (!key) return tex;
        tex.userData = tex.userData || {};
        tex.userData.hbPhoto = { key, mean: canvasMean(tex.image) };
        return tex;
      }
      const NORMAL_SCALE = { wood: .7, plank: .85, tatami: .45, plaster: .32, thatch: 1.0, tile: .55, stone: .85, grass: .65, gravel: .8, doma: .65, table: .7, lacquer: .4, fabric: .5, bamboo: .5, moss: .6, raked: .7, ash: .8, paper: .25, walltile: .4, kawara: .72, bark: .9, leaves: .55, metal: .35, stonefloor: .6, mossyrock: .85 };
      function requestPhoto(key) {
        if (photoLoads.has(key)) return photoLoads.get(key);
        const rec = { ready: false, diffuse: null, normal: null, rough: null, mean: null, dims: null };
        photoLoads.set(key, rec);
        const base = `assets/textures-hi/${key}/`, fallbackBase = `assets/textures-opt/${key}/`, texVersion = "?v=20261218a";
        const preImgs = window.__hbTexImg || (window.__hbTexImg = {});
        const loadOne = (file, srgb) => new Promise(resolve => {
          const url = base + file + texVersion, fallback = fallbackBase + file;
          let settled = false;
          function finish(img) {
            if (settled) return; settled = true;
            photoLoaded++;
            if (window.__tourPhotos) window.__tourPhotos.loaded = photoLoaded;
            let mean = null;
            if (srgb) {
              try {
                const s = document.createElement("canvas"); s.width = s.height = 24;
                const g = s.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, 24, 24);
                const d = g.getImageData(0, 0, 24, 24).data; let r = 0, gg = 0, b = 0;
                for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; }
                const n = d.length / 4; mean = [r / n / 255, gg / n / 255, b / n / 255];
              } catch { mean = [.5, .5, .5]; }
            }
            (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => {
              const t = new T.Texture(img);
              if (srgb) t.encoding = T.sRGBEncoding;
              t.wrapS = t.wrapT = T.RepeatWrapping;
              t.anisotropy = MAX_ANISO;
              t.needsUpdate = true;
              resolve({ tex: t, mean });
            });
          }
          function useImage(img) {
            const ok = () => finish(img);
            const bad = () => {
              const alt = new Image(); alt.decoding = "async";
              alt.onload = () => finish(alt); alt.onerror = () => resolve(null);
              alt.src = fallback;
            };
            if (img.complete) { if (img.naturalWidth > 0) ok(); else bad(); }
            else { img.addEventListener("load", ok, { once: true }); img.addEventListener("error", bad, { once: true }); }
          }
          let img = preImgs[url];
          if (!img) {
            img = new Image(); img.decoding = "async";
            if ("fetchPriority" in img) img.fetchPriority = srgb ? "high" : "auto";
            preImgs[url] = img; img.src = url;
          }
          useImage(img);
        });
        Promise.all([loadOne("diffuse.webp", true), loadOne("normal.webp", false), loadOne("rough.webp", false)]).then(([diffuse, normal, rough]) => {
          if (!diffuse) {
            rec.ready = true; rec.failed = true;
            if (window.__tourPhotos) window.__tourPhotos.failed = (window.__tourPhotos.failed || 0) + 1;
            return;
          }
          rec.diffuse = diffuse.tex; rec.mean = diffuse.mean; rec.normal = normal ? normal.tex : null; rec.rough = rough ? rough.tex : null;
          rec.dims = {
            diffuse: [diffuse.tex.image.naturalWidth, diffuse.tex.image.naturalHeight],
            normal: normal ? [normal.tex.image.naturalWidth, normal.tex.image.naturalHeight] : null,
            rough: rough ? [rough.tex.image.naturalWidth, rough.tex.image.naturalHeight] : null
          };
          rec.ready = true;
          applyPhotoKey(key);
        });
        return rec;
      }
      function clonePhoto(src, ref) {
        const t = src.clone();
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.repeat.copy(ref.repeat); t.center.copy(ref.center); t.offset.copy(ref.offset); t.rotation = ref.rotation;
        t.anisotropy = MAX_ANISO; t.needsUpdate = true;
        return t;
      }
      let cleanPlaster = null;
      function applyPhotoKey(key) {
        const rec = photoLoads.get(key), list = photoMats.get(key);
        if (!rec || !rec.ready || rec.failed || !list) return;
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          if (item.done) continue; item.done = true;
          const m = item.mat, ref = item.tex, orig = item.orig;
          if (key === "plaster") {
            if (!cleanPlaster) {
              cleanPlaster = canvasTex(cvs(256, 256, (g, w, h) => {
                g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, w, h);
                const r = rng(811);
                for (let i = 0; i < 1100; i++) { g.fillStyle = r() > .5 ? "rgba(255,255,250,.10)" : "rgba(120,108,90,.05)"; g.beginPath(); g.arc(r() * w, r() * h, .6 + r() * 2.2, 0, 7); g.fill(); }
                for (let i = 0; i < 26; i++) { const y = r() * h; g.strokeStyle = r() > .5 ? "rgba(255,253,242,.09)" : "rgba(125,110,88,.045)"; g.lineWidth = 5 + r() * 10; g.beginPath(); g.moveTo(-10, y); g.quadraticCurveTo(w * .5, y - 8 + r() * 16, w + 10, y + (r() - .5) * 8); g.stroke(); }
              }), { rx: 1, ry: 1 });
              cleanPlaster.wrapS = cleanPlaster.wrapT = T.RepeatWrapping;
            }
            const pOff = (i * 37 + key.length * 11) % 97 / 97;
            m.map = clonePhoto(cleanPlaster, ref);
            if (rec.normal) { const nt = clonePhoto(rec.normal, ref); nt.wrapS = nt.wrapT = T.MirroredRepeatWrapping; nt.offset.set(pOff, (pOff * .618) % 1); m.normalMap = nt; m.normalScale = new T.Vector2(.32, .32); }
            if (rec.rough) { const rt = clonePhoto(rec.rough, ref); rt.wrapS = rt.wrapT = T.MirroredRepeatWrapping; rt.offset.set(pOff, (pOff * .618) % 1); m.roughnessMap = rt; m.roughness = Math.min(1, (m.roughness ?? .86) * 1.04); }
            m.needsUpdate = true; photoApplied++;
            if (window.__tourPhotos) window.__tourPhotos.applied = photoApplied;
            continue;
          }
          m.map = clonePhoto(enhancePhoto(rec, key), ref);
          if (rec.normal) { m.normalMap = clonePhoto(rec.normal, ref); const s = NORMAL_SCALE[key] ?? .6; m.normalScale = new T.Vector2(s, s); }
          if (rec.rough) { m.roughnessMap = clonePhoto(rec.rough, ref); m.roughness = Math.min(1, (m.roughness ?? .86) * 1.08); }
          const refLum = Math.max(.05, lum(ref.userData.hbPhoto.mean)), pHue = Math.max(.05, lum(rec.mean));
          const target = Math.max(.035, lum(orig) * refLum);
          const gain = Math.max(.22, Math.min(2.1, target / pHue));
          const mx = Math.max(orig[0], orig[1], orig[2], .001), keep = key === "thatch" ? .45 : key === "fabric" ? .3 : key === "grass" ? .4 : key === "plaster" ? .12 : key === "kawara" ? .1 : key === "metal" ? .08 : key === "stonefloor" ? .14 : key === "bark" ? .35 : key === "leaves" ? .45 : key === "mossyrock" ? .3 : .22;
          m.color.setRGB(
            Math.min(2.2, gain * (1 - keep + keep * orig[0] / mx)),
            Math.min(2.2, gain * (1 - keep + keep * orig[1] / mx)),
            Math.min(2.2, gain * (1 - keep + keep * orig[2] / mx))
          );
          if (key === "plaster") { m.color.setRGB(m.color.r, m.color.g * .965, m.color.b * .905); }
          if (key === "plaster") {
            [m.map, m.normalMap, m.roughnessMap].forEach(t => { if (t) { t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.needsUpdate = true; } });
          }
          if (key !== "tatami" && key !== "shoji") {
            const h = (i * 53 + key.length * 29 + 17) % 101;
            const ox = h / 101, oy = ((h * 37) % 101) / 101;
            m.map.offset.set(ox, oy);
            if (m.normalMap) m.normalMap.offset.set(ox, oy);
            if (m.roughnessMap) m.roughnessMap.offset.set(ox, oy);
          }
          m.needsUpdate = true;
          photoApplied++;
          if (window.__tourPhotos) window.__tourPhotos.applied = photoApplied;
        }
      }
      function registerPhotoMat(m, map) {
        const info = map && map.userData && map.userData.hbPhoto;
        if (!info) return m;
        if (!photoMats.has(info.key)) photoMats.set(info.key, []);
        photoMats.get(info.key).push({ mat: m, tex: map, orig: [m.color.r, m.color.g, m.color.b], done: false });
        return m;
      }
      let microTex = null, lightTex = null;
      function plainDetail(m, o) {
        const info = (o.map && o.map.userData && o.map.userData.hbPhoto) || null;
        if (o.map && !info) return;
        if (o.transparent) return;
        const rough = o.roughness ?? .86;
        if (rough < .3) return;
        if (!microTex) {
          microTex = canvasTex(cvs(96, 96, (g, w, h) => {
            g.fillStyle = "#e2e2e2"; g.fillRect(0, 0, w, h);
            const r = rng(303);
            for (let i = 0; i < 160; i++) { g.fillStyle = r() > .5 ? "rgba(255,255,255,.10)" : "rgba(80,80,80,.08)"; g.fillRect(r() * w, r() * h, 1 + r() * 5, 1 + r() * 1.5); }
            for (let i = 0; i < 18; i++) { const x = r() * w, y = r() * h, rad = 8 + r() * 20; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,255,255,.10)" : "rgba(70,70,70,.08)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
          }), { srgb: false });
        }
        m.roughnessMap = microTex;
        m.roughness = Math.min(1, rough * 1.07);
        const c = m.color, lumc = .2126 * c.r + .7152 * c.g + .0722 * c.b;
        if (lumc > .6) {
          if (!lightTex) {
            lightTex = canvasTex(cvs(128, 128, (g, w, h) => {
              g.fillStyle = "#f8f7f3"; g.fillRect(0, 0, w, h);
              const r = rng(307);
              for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, rad = 16 + r() * 30; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,254,248,.06)" : "rgba(150,140,124,.03)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
              for (let i = 0; i < 60; i++) { g.fillStyle = r() > .5 ? "rgba(120,110,96,.025)" : "rgba(255,255,250,.045)"; g.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 1.5); }
            }), { rx: 1, ry: 1 });
          }
          m.map = lightTex;
          m.color.setRGB(Math.min(1, c.r * 1.0), Math.min(1, c.g * .965), Math.min(1, c.b * .915));
        }
        m.needsUpdate = true;
      }
      function applyFoliage(m) {
        const c = m.color;
        if (!(c.g > c.r * 1.08 && c.g > c.b * 1.04 && c.g < .95 && c.r < .75)) return;
        m.map = photoTag(textures.grass({ base: "#e9e6c8", dark: "#b4c09a", light: "#ffffff", rx: 3, ry: 3, seed: 71 }), "grass");
        m.flatShading = false;
        m.needsUpdate = true;
      }
      function enhancePhoto(rec, key) {
        if (rec.enhanced) return rec.enhanced;
        const img = rec.diffuse.image, W = 512;
        const c = document.createElement("canvas"); c.width = c.height = W;
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0, W, W);
        const r = rng(key.length * 131 + 7);
        if (key === "plaster") {
          for (let i = 0; i < 18; i++) { const x = r() * W, y = r() * W, rad = 38 + r() * 110; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,250,238,.018)" : "rgba(122,104,80,.012)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
          for (let i = 0; i < 12; i++) { const y = r() * W; g.strokeStyle = r() > .5 ? "rgba(255,253,244,.020)" : "rgba(120,100,74,.014)"; g.lineWidth = 4 + r() * 9; g.beginPath(); g.moveTo(-20, y); g.bezierCurveTo(W * .3, y - 20 - r() * 20, W * .7, y + 20 + r() * 20, W + 20, y + (r() - .5) * 30); g.stroke(); }
          for (let i = 0; i < 420; i++) { g.fillStyle = r() > .5 ? "rgba(86,72,54,.022)" : "rgba(255,255,248,.028)"; g.beginPath(); g.arc(r() * W, r() * W, .5 + r() * 1.6, 0, 7); g.fill(); }
          for (let i = 0; i < 4; i++) { const x = r() * W; const gr = g.createLinearGradient(x, 0, x + 18, W); gr.addColorStop(0, "rgba(100,86,64,.014)"); gr.addColorStop(.55, "rgba(100,86,64,.007)"); gr.addColorStop(1, "rgba(100,86,64,0)"); g.fillStyle = gr; g.fillRect(x, 0, 16 + r() * 26, W); }
        } else if (key === "tatami") {
          for (let y = 0; y < W; y += 4) { g.fillStyle = y % 8 ? "rgba(40,36,14,.10)" : "rgba(250,240,196,.09)"; g.fillRect(0, y, W, 1.6); }
          for (let x = 0; x < W; x += 5) { g.fillStyle = ((x / 5) | 0) % 2 ? "rgba(40,35,14,.035)" : "rgba(255,248,220,.035)"; g.fillRect(x, 0, 1.6, W); }
          for (let i = 0; i < 620; i++) { g.fillStyle = r() > .5 ? "rgba(52,46,20,.15)" : "rgba(240,230,176,.13)"; g.fillRect(r() * W, r() * W, 1.5, 4 + r() * 9); }
          g.globalAlpha = .72; g.fillStyle = "#20251c"; g.fillRect(0, 0, W, 17); g.fillRect(0, W - 17, W, 17); g.fillRect(0, 0, 17, W); g.fillRect(W - 17, 0, 17, W); g.globalAlpha = 1;
          g.strokeStyle = "rgba(236,224,180,.24)"; g.lineWidth = 2; g.strokeRect(18, 18, W - 36, W - 36);
          g.strokeStyle = "rgba(10,12,9,.30)"; g.lineWidth = 1.2;
          for (let k = 0; k < 64; k++) { const t = 4 + k * 8; g.beginPath(); g.moveTo(4, t); g.lineTo(12, t + 5); g.stroke(); g.beginPath(); g.moveTo(W - 4, t); g.lineTo(W - 12, t + 5); g.stroke(); }
        } else if (key === "fabric") {
          for (let y = 0; y < W; y += 4) { g.fillStyle = y % 8 ? "rgba(30,38,52,.10)" : "rgba(255,255,255,.07)"; g.fillRect(0, y, W, 1.5); }
          for (let x = 0; x < W; x += 4) { g.fillStyle = ((x / 4) | 0) % 2 ? "rgba(255,255,255,.06)" : "rgba(28,34,46,.07)"; g.fillRect(x, 0, 1.5, W); }
          for (let i = 0; i < 280; i++) { g.fillStyle = r() > .5 ? "rgba(255,255,255,.12)" : "rgba(20,26,38,.10)"; g.fillRect(r() * W, r() * W, 3 + r() * 14, 1.2); }
        } else if (key === "stone") {
          for (let i = 0; i < 22; i++) { const x = r() * W, y = r() * W, rad = 18 + r() * 72; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .35 ? "rgba(66,78,52,.16)" : "rgba(34,32,28,.14)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
          for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(20,18,14,.10)" : "rgba(240,236,222,.08)"; g.beginPath(); g.arc(r() * W, r() * W, .5 + r() * 2, 0, 7); g.fill(); }
        } else if (key === "tile") {
          for (let i = 0; i < 160; i++) { g.fillStyle = r() > .5 ? "rgba(40,36,28,.08)" : "rgba(255,255,246,.07)"; g.beginPath(); g.arc(r() * W, r() * W, .5 + r() * 1.8, 0, 7); g.fill(); }
        } else if (key === "thatch") {
          for (let i = 0; i < 300; i++) { const x = r() * W, y = r() * W, len = 20 + r() * 70; g.strokeStyle = r() > .5 ? "rgba(48,34,18,.12)" : "rgba(238,214,160,.12)"; g.lineWidth = 1 + r() * 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + len * .2, y + len); g.stroke(); }
        }
        const t = new T.CanvasTexture(c);
        t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = MAX_ANISO; t.needsUpdate = true;
        rec.enhanced = t;
        return t;
      }

      /* ---------- natural texture presets: richer procedural base, then photo scans ---------- */
      const textures = {
        wood(o = {}) {
          const base = o.base || "#8a5a3b", dark = o.dark || "#5a3a24", light = o.light || "#a06c48";
          const rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 11), planks = o.planks || 0;
          const c = cvs(160, 160, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            const n = planks || 1, pw = w / n;
            for (let i = 0; i < n; i++) {
              const x0 = i * pw;
              if (r() > .45) { g.fillStyle = light; g.globalAlpha = .10 + r() * .14; g.fillRect(x0, 0, pw, h); g.globalAlpha = 1; }
              for (let k = 0; k < (planks ? 7 : 24); k++) {
                const x = x0 + 1 + r() * Math.max(1, pw - 2), wob = (r() - .5) * (planks ? 2.4 : 5);
                g.strokeStyle = r() > .62 ? dark : light; g.globalAlpha = .07 + r() * .14; g.lineWidth = .6 + r() * .9;
                g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + wob, h * .33, x - wob, h * .66, x + wob * .45, h); g.stroke();
              }
              for (let k = 0; k < 16; k++) { g.fillStyle = dark; g.globalAlpha = .05 + r() * .09; g.fillRect(x0 + r() * pw, r() * h, .8, 2 + r() * 5); }
              g.globalAlpha = 1;
              if (planks) {
                g.fillStyle = dark; g.globalAlpha = .5; g.fillRect(Math.round(x0), 0, 1.2, h); g.globalAlpha = 1;
                if (r() > .35) { g.fillStyle = light; g.globalAlpha = .16; g.fillRect(Math.round(x0) + 1.2, 0, 1, h); g.globalAlpha = 1; }
                if (o.endJoints !== false && r() > .52) { g.fillStyle = dark; g.globalAlpha = .42; g.fillRect(x0, Math.round((.2 + r() * .6) * h), pw, 1.2); g.globalAlpha = 1; }
              }
            }
            for (let k = 0; k < (planks ? 1 : 2); k++) {
              const kx = w * (.2 + r() * .6), ky = h * (.2 + r() * .6), rad = 5 + r() * 4;
              const kg = g.createRadialGradient(kx, ky, 0, kx, ky, rad * 1.8);
              kg.addColorStop(0, "rgba(38,24,14,.55)"); kg.addColorStop(.45, "rgba(50,32,18,.25)"); kg.addColorStop(1, "rgba(50,32,18,0)");
              g.fillStyle = kg; g.beginPath(); g.ellipse(kx, ky, rad * 1.7, rad, .4, 0, 7); g.fill();
            }
          });
          return photoTag(canvasTex(c, { rx, ry, rotation: o.rotation || 0 }), o.photo === undefined ? (o.planks ? "plank" : "wood") : o.photo);
        },
        tatami(o = {}) {
          const base = o.base || "#a9a271", dark = o.dark || "#6d6a47", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 19);
          const c = cvs(192, 192, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y += 3) { g.fillStyle = y % 6 ? "rgba(42,38,16,.10)" : "rgba(255,247,210,.08)"; g.fillRect(0, y, w, 1.2); }
            for (let x = 0; x < w; x += 4) { g.fillStyle = (x / 4 | 0) % 2 ? "rgba(40,35,14,.035)" : "rgba(255,248,220,.03)"; g.fillRect(x, 0, 1.4, h); }
            for (let i = 0; i < 420; i++) { g.fillStyle = r() > .5 ? "rgba(55,50,24,.16)" : "rgba(238,228,172,.14)"; g.fillRect(r() * w, r() * h, 1.2, 3 + r() * 7); }
            for (let i = 0; i < 6; i++) { const cx = r() * w, cy = r() * h, rad = 24 + r() * 40; const rg = g.createRadialGradient(cx, cy, 0, cx, cy, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,246,200,.10)" : "rgba(60,55,25,.08)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); }
            g.lineWidth = 9; g.strokeStyle = dark; g.globalAlpha = .92; g.strokeRect(4.5, 4.5, w - 9, h - 9); g.globalAlpha = 1;
            g.lineWidth = 1.5; g.strokeStyle = "rgba(235,220,175,.25)"; g.strokeRect(10, 10, w - 20, h - 20);
          });
          return photoTag(canvasTex(c, { rx, ry, rotation: o.rotation || 0 }), o.photo === undefined ? "tatami" : o.photo);
        },
        plaster(o = {}) {
          const base = o.base || "#e7e0d2", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 23);
          const c = cvs(192, 192, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 18; i++) { const x = r() * w, y = r() * h, rad = 20 + r() * 44; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,252,240,.14)" : "rgba(110,92,68,.09)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
            for (let i = 0; i < 10; i++) { const y = r() * h; g.strokeStyle = "rgba(255,252,242,.10)"; g.lineWidth = 2 + r() * 3; g.beginPath(); g.arc(r() * w - 20, y, 40 + r() * 50, -.5, .5); g.stroke(); }
            for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(95,80,60,.10)" : "rgba(255,255,250,.16)"; g.beginPath(); g.arc(r() * w, r() * h, .4 + r() * 1.4, 0, 7); g.fill(); }
            for (let i = 0; i < 5; i++) { const x = r() * w; const gr = g.createLinearGradient(x, 0, x + 12, h); gr.addColorStop(0, "rgba(120,100,75,0)"); gr.addColorStop(.5, "rgba(120,100,75,.05)"); gr.addColorStop(1, "rgba(120,100,75,0)"); g.fillStyle = gr; g.fillRect(x, 0, 12 + r() * 22, h); }
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? "plaster" : o.photo);
        },
        thatch(o = {}) {
          const base = o.base || "#9b7b4a", dark = o.dark || "#6d5532", light = o.light || "#b9955f", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 29);
          const c = cvs(192, 192, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 6; i++) { const y = (i + r() * .4) * h / 6; const gr = g.createLinearGradient(0, y, 0, y + h / 9); gr.addColorStop(0, "rgba(30,20,10,.30)"); gr.addColorStop(.35, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(255,235,190,.06)"); g.fillStyle = gr; g.fillRect(0, y, w, h / 9); }
            for (let i = 0; i < 520; i++) {
              const y = r() * h, len = 16 + r() * 60, x = r() * w, slope = (r() - .5) * 5, sag = (r() - .5) * 3;
              g.strokeStyle = r() > .52 ? dark : light; g.globalAlpha = .18 + r() * .34; g.lineWidth = .6 + r() * 1.1;
              for (const ox of [0, -w]) { g.beginPath(); g.moveTo(x + ox, y); g.quadraticCurveTo(x + ox + len * .5, y + slope * .5 + sag, x + ox + len, y + slope); g.stroke(); }
            }
            for (let i = 0; i < 70; i++) { g.fillStyle = r() > .5 ? dark : light; g.globalAlpha = .14 + r() * .2; g.fillRect(r() * w, r() * h, 1, 4 + r() * 7); }
            g.globalAlpha = 1;
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? "thatch" : o.photo);
        },
        tile(o = {}) {
          const base = o.base || "#4b5560", dark = o.dark || "#2f3840", light = o.light || "#74808c", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 47);
          const c = cvs(256, 256, (g, w, h) => {
            const rows = 10, cols = 7, rh = h / rows, cw = w / cols;
            g.fillStyle = dark; g.fillRect(0, 0, w, h);
            for (let row = 0; row < rows; row++) {
              const y = row * rh;
              for (let col = -1; col <= cols; col++) {
                const x = col * cw + (row % 2 ? cw * .5 : 0), tone = .86 + r() * .2;
                const gr = g.createLinearGradient(x, 0, x + cw, 0);
                gr.addColorStop(0, "rgba(0,0,0,.36)"); gr.addColorStop(.16, light); gr.addColorStop(.42, base); gr.addColorStop(.82, dark); gr.addColorStop(1, "rgba(0,0,0,.46)");
                g.fillStyle = gr; g.globalAlpha = tone; g.fillRect(x + 1.2, y + 1, cw - 2.4, rh - 1.6); g.globalAlpha = 1;
                g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(x + cw * .17, y + 1.6, cw * .24, 1.1);
              }
              g.fillStyle = "rgba(0,0,0,.30)"; g.fillRect(0, y + rh - 1.6, w, 1.8);
              g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(0, y, w, 1.6);
            }
            for (let i = 0; i < 200; i++) { g.fillStyle = r() > .52 ? "rgba(20,24,22,.16)" : "rgba(235,238,226,.09)"; g.beginPath(); g.arc(r() * w, r() * h, .5 + r() * 2.2, 0, 7); g.fill(); }
            for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h, rad = 12 + r() * 28; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .4 ? "rgba(62,74,52,.20)" : "rgba(160,150,124,.12)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? (o.scan || "tile") : o.photo);
        },
        stone(o = {}) {
          const base = o.base || "#8f8b80", dark = o.dark || "#625f57", light = o.light || "#aba79b", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 31);
          const c = cvs(192, 192, (g, w, h) => {
            g.fillStyle = dark; g.fillRect(0, 0, w, h);
            const rows = 4, rh = h / rows;
            for (let row = 0; row < rows; row++) {
              let x = -(row % 2 ? .28 : .05) * w;
              while (x < w) {
                const bw = w * (.22 + r() * .22), y = row * rh, col = r() > .45 ? base : (r() > .5 ? light : dark);
                const px = x + 2.2, py = y + 2.2, pw = Math.max(8, bw - 4.4), ph = rh - 4.4;
                g.fillStyle = col; g.globalAlpha = .82 + r() * .18;
                g.beginPath(); if (g.roundRect) g.roundRect(px, py, pw, ph, 3 + r() * 3); else g.rect(px, py, pw, ph); g.fill(); g.globalAlpha = 1;
                g.strokeStyle = "rgba(255,255,250,.16)"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(px + 2, py + 1.2); g.lineTo(px + pw - 2, py + 1.2); g.stroke();
                g.strokeStyle = "rgba(20,18,15,.30)"; g.beginPath(); g.moveTo(px + 2, py + ph - 1.2); g.lineTo(px + pw - 2, py + ph - 1.2); g.stroke();
                for (let k = 0; k < 10; k++) { g.fillStyle = r() > .5 ? "rgba(30,28,24,.14)" : "rgba(255,250,238,.12)"; g.beginPath(); g.arc(px + r() * pw, py + r() * ph, .5 + r() * 1.3, 0, 7); g.fill(); }
                x += bw;
              }
            }
            for (let i = 0; i < 6; i++) { const cx = r() * w, cy = r() * h, rad = 18 + r() * 32; const rg = g.createRadialGradient(cx, cy, 0, cx, cy, rad); rg.addColorStop(0, r() > .5 ? "rgba(58,74,46,.16)" : "rgba(40,36,30,.12)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); }
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? "stone" : o.photo);
        },
        grass(o = {}) {
          const base = o.base || "#6e8a4c", dark = o.dark || "#4d6a36", light = o.light || "#8da85f", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 37);
          const c = cvs(192, 192, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, rad = 22 + r() * 48; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(30,58,28,.22)" : "rgba(160,180,92,.16)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
            for (let i = 0; i < 1400; i++) {
              const x = r() * w, y = r() * h, len = 2 + r() * 5, lean = (r() - .5) * 3;
              g.strokeStyle = r() > .55 ? dark : light; g.globalAlpha = .16 + r() * .3; g.lineWidth = .6 + r() * .8;
              g.beginPath(); g.moveTo(x, y); g.lineTo(x + lean, y - len); g.stroke();
            }
            for (let i = 0; i < 90; i++) { g.fillStyle = "rgba(206,194,126,.20)"; g.fillRect(r() * w, r() * h, 1, 2 + r() * 2); }
            g.globalAlpha = 1;
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? "grass" : o.photo);
        },
        gravel(o = {}) {
          const base = o.base || "#b9b2a4", dark = o.dark || "#8e877a", light = o.light || "#d8d2c6", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 41);
          const c = cvs(192, 192, (g, w, h) => {
            g.fillStyle = dark; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 620; i++) {
              const x = r() * w, y = r() * h, rx2 = .8 + r() * 2.6, ry2 = .6 + r() * 1.8;
              g.fillStyle = r() > .45 ? base : (r() > .5 ? light : dark); g.globalAlpha = .55 + r() * .4;
              g.beginPath(); g.ellipse(x, y, rx2, ry2, r() * 3, 0, 7); g.fill();
              if (r() > .6) { g.fillStyle = "rgba(255,255,250,.35)"; g.fillRect(x - rx2 * .4, y - ry2 * .4, 1, 1); }
            }
            g.globalAlpha = 1;
            for (let i = 0; i < 8; i++) { const x = r() * w, y = r() * h, rad = 22 + r() * 40; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, "rgba(20,16,12,.18)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? "gravel" : o.photo);
        },
        water(o = {}) {
          const base = o.base || "#4e8c86", light = o.light || "#9ed0c8", dark = o.dark || "#376c69", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 43);
          const c = cvs(256, 256, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 22; i++) { const x = r() * w, y = r() * h, rad = 26 + r() * 64; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,255,245,.10)" : "rgba(10,38,42,.16)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
            for (let i = 0; i < 100; i++) {
              const x = r() * w, y = r() * h, len = 12 + r() * 46, amp = .5 + r() * 1.6;
              g.strokeStyle = r() > .48 ? light : dark; g.globalAlpha = .06 + r() * .13; g.lineWidth = .5 + r() * .9;
              for (const ox of [0, -w]) { g.beginPath(); g.moveTo(x + ox, y); g.bezierCurveTo(x + ox + len * .3, y - amp, x + ox + len * .65, y + amp, x + ox + len, y + (r() - .5) * 2); g.stroke(); }
            }
            for (let i = 0; i < 120; i++) { g.fillStyle = "rgba(240,255,250,.22)"; g.fillRect(r() * w, r() * h, 1 + r() * 3, .8); }
            g.globalAlpha = 1;
          });
          const t = canvasTex(c, { rx, ry });
          waterAnims.push({ t, phase: r() * 6.28, sx: (o.sx ?? 1) * .012, sy: .0035 });
          return t;
        },
        shoji(o = {}) {
          const paper = o.paper || "#f4eedf", frame = o.frame || "#60452f", cols = o.cols || 4, rows = o.rows || 5, r = rng(o.seed || 53);
          const c = cvs(256, 192, (g, w, h) => {
            g.fillStyle = paper; g.fillRect(0, 0, w, h);
            const glow = g.createLinearGradient(0, 0, 0, h); glow.addColorStop(0, "rgba(255,252,240,.20)"); glow.addColorStop(.55, "rgba(255,248,228,.05)"); glow.addColorStop(1, "rgba(190,170,140,.10)"); g.fillStyle = glow; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 5; i++) { const x = r() * w, y = r() * h, rad = 20 + r() * 36; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, "rgba(255,255,246,.10)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
            for (let i = 0; i < 70; i++) { g.strokeStyle = r() > .5 ? "rgba(150,132,102,.075)" : "rgba(255,255,248,.12)"; g.lineWidth = .5; const x = r() * w, y = r() * h, len = 2 + r() * 5, a = r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke(); }
            const bar = (x, y, bw, bh) => {
              g.fillStyle = "rgba(35,24,15,.38)"; g.fillRect(x + 1.6, y + 1.8, bw, bh);
              g.fillStyle = frame; g.fillRect(x, y, bw, bh);
              g.fillStyle = "rgba(255,235,200,.16)"; g.fillRect(x + .6, y + .6, bw - 1.2, Math.min(1.4, bh * .25));
              for (let k = 0; k < Math.max(1, Math.round(Math.max(bw, bh) / 14)); k++) { g.fillStyle = "rgba(30,20,12,.20)"; if (bw > bh) g.fillRect(x + r() * bw, y + r() * bh, 4 + r() * 9, .7); else g.fillRect(x + r() * bw, y + r() * bh, .7, 4 + r() * 9); }
            };
            for (let i = 1; i < cols; i++) bar(Math.round(i * w / cols) - 1.6, 0, 3.2, h);
            for (let j = 1; j < rows; j++) bar(0, Math.round(j * h / rows) - 1.6, w, 3.2);
            bar(0, 0, w, 11); bar(0, h - 11, w, 11); bar(0, 0, 11, h); bar(w - 11, 0, 11, h);
            g.fillStyle = "rgba(92,72,46,.10)"; g.fillRect(0, 0, w, h);
          });
          return canvasTex(c, { rx: o.rx || 1, ry: o.ry || 1, wrap: false });
        },
        fabric(o = {}) {
          const base = o.base || "#8f9bab", dark = o.dark || "#6d7a8c", light = o.light || "#b7c2cf", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 61);
          const c = cvs(128, 128, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y += 3) { g.fillStyle = y % 6 ? "rgba(0,0,0,.10)" : "rgba(255,255,255,.09)"; g.fillRect(0, y, w, 1.3); }
            for (let x = 0; x < w; x += 3) { g.fillStyle = ((x / 3) | 0) % 2 ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.08)"; g.fillRect(x, 0, 1.3, h); }
            for (let i = 0; i < 90; i++) { g.fillStyle = r() > .5 ? light : dark; g.globalAlpha = .16 + r() * .18; g.fillRect(r() * w, r() * h, 4 + r() * 12, 1); }
            g.globalAlpha = 1;
          });
          return photoTag(canvasTex(c, { rx, ry }), o.photo === undefined ? "fabric" : o.photo);
        }
      };

      /* ---------- scene context handed to each house scene ---------- */
      const updates = [];
      const ctx = {
        T, scene, camera, renderer, LOW_POWER, MAX_ANISO, textures, data,
        V: (x, y, z) => new T.Vector3(x, y, z),
        tex: (w, h, draw, opts) => canvasTex(cvs(w, h, draw), opts),
        mat(color, o = {}) {
          const rough = o.roughness ?? .86, metal = o.metalness ?? 0;
          const m = new T.MeshStandardMaterial({
            color: color || "#cccccc",
            roughness: rough,
            metalness: metal,
            map: o.map || null,
            emissive: o.emissive || "#000000",
            emissiveIntensity: o.emissiveIntensity ?? 1,
            transparent: !!o.transparent,
            opacity: o.opacity ?? 1,
            flatShading: !!o.flat,
            side: o.side === "double" ? T.DoubleSide : (o.side === "back" ? T.BackSide : T.FrontSide),
            depthWrite: o.depthWrite !== false
          });
          m.envMapIntensity = o.envMapIntensity ?? (metal > .25 ? .9 : Math.max(.14, Math.min(.58, .48 - (rough - .25) * .48)));
          if (o.emissiveMap && o.map) m.emissiveMap = o.map;
          if (!o.map && (o.flat || (o.roughness ?? .86) >= .9)) applyFoliage(m);
          registerPhotoMat(m, m.map);
          if (!m.map) plainDetail(m, o);
          return m;
        },
        basic(color, o = {}) {
          return new T.MeshBasicMaterial({ color: color || "#ffffff", map: o.map || null, transparent: !!o.transparent, opacity: o.opacity ?? 1, side: o.side === "double" ? T.DoubleSide : T.FrontSide, depthWrite: o.depthWrite !== false, fog: o.fog !== false });
        },
        add(mesh, o = {}) {
          mesh.castShadow = o.cast !== false;
          mesh.receiveShadow = o.receive !== false;
          if (o.name) mesh.name = o.name;
          scene.add(mesh);
          return mesh;
        },
        box(w, h, d, mat, x = 0, y = 0, z = 0, o = {}) {
          const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
          m.position.set(x, y, z);
          if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
          return ctx.add(m, { ...o, cast: o.cast !== false, receive: o.receive !== false });
        },
        rbox(w, h, d, r, mat, x = 0, y = 0, z = 0, o = {}) {
          const geo = T.RoundedBoxGeometry ? new T.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.05, h / 2.05, d / 2.05)) : new T.BoxGeometry(w, h, d);
          const m = new T.Mesh(geo, mat);
          m.position.set(x, y, z);
          if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
          return ctx.add(m, { ...o, cast: o.cast !== false, receive: o.receive !== false });
        },
        cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0, o = {}) {
          const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 16), mat);
          m.position.set(x, y, z);
          if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
          return ctx.add(m, { ...o, cast: o.cast !== false, receive: o.receive !== false });
        },
        sphere(r, mat, x = 0, y = 0, z = 0, o = {}) {
          const m = new T.Mesh(new T.SphereGeometry(r, o.seg || 16, o.seg ? Math.max(6, Math.round(o.seg * .7)) : 12), mat);
          m.position.set(x, y, z);
          if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
          return ctx.add(m, { ...o, cast: o.cast !== false, receive: o.receive !== false });
        },
        plane(w, h, mat, x = 0, y = 0, z = 0, o = {}) {
          const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
          m.position.set(x, y, z);
          m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
          return ctx.add(m, { ...o, cast: !!o.cast, receive: o.receive !== false });
        },
        sky(top, mid, bottom, o = {}) {
          const r = rng(97);
          const c = cvs(512, 256, (g, w, h) => {
            const gr = g.createLinearGradient(0, 0, 0, h);
            gr.addColorStop(0, top); gr.addColorStop(.40, top); gr.addColorStop(.475, mid || top); gr.addColorStop(.495, bottom || mid || top); gr.addColorStop(.508, bottom || mid || top); gr.addColorStop(1, o.ground || "#8e9884");
            g.fillStyle = gr; g.fillRect(0, 0, w, h);
            const hz = g.createLinearGradient(0, h * .42, 0, h * .56);
            hz.addColorStop(0, "rgba(255,255,255,0)"); hz.addColorStop(.6, "rgba(255,250,235,.14)"); hz.addColorStop(1, "rgba(255,250,235,0)");
            g.fillStyle = hz; g.fillRect(0, h * .42, w, h * .14);
            for (let i = 0; i < 9; i++) {
              const cx = r() * w, cy = h * (.29 + r() * .17), cs = .55 + r() * 1.05, n = 3 + Math.floor(r() * 4);
              for (let k = 0; k < n; k++) {
                const x = cx + (r() - .5) * 84 * cs, y = cy + (r() - .5) * 11 * cs, rx = 22 * cs * (.6 + r() * .8), ry = 5.5 * cs * (.6 + r() * .7), a = .24 + r() * .18;
                for (const ox of [0, -w, w]) {
                  g.save(); g.translate(x + ox, y); g.scale(1, ry / rx);
                  const rg = g.createRadialGradient(0, 0, 1, 0, 0, rx);
                  rg.addColorStop(0, `rgba(255,252,246,${a})`); rg.addColorStop(.5, "rgba(246,244,238,.10)"); rg.addColorStop(1, "rgba(255,255,255,0)");
                  g.fillStyle = rg; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore();
                }
              }
              for (let k = 0; k < 2; k++) {
                const x = cx + (r() - .5) * 60 * cs, y = cy + 6 * cs + (r() - .5) * 4, rx = 28 * cs, ry = 5 * cs;
                for (const ox of [0, -w, w]) { g.save(); g.translate(x + ox, y); g.scale(1, ry / rx); const sg = g.createRadialGradient(0, 0, 1, 0, 0, rx); sg.addColorStop(0, "rgba(118,134,148,.13)"); sg.addColorStop(1, "rgba(118,134,148,0)"); g.fillStyle = sg; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); }
              }
            }
            for (let i = 0; i < 6; i++) {
              const cx = r() * w, cy = h * (.12 + r() * .13), len = 60 + r() * 110, w2 = r();
              g.strokeStyle = `rgba(255,255,255,${.06 + r() * .06})`; g.lineWidth = 1.5 + r() * 3;
              g.beginPath(); g.moveTo(cx, cy); g.bezierCurveTo(cx + len * .3, cy - 4, cx + len * .7, cy + 4, cx + len, cy + w2 * 3); g.stroke();
            }
          });
          const t = canvasTex(c, { wrap: false });
          if (T.EquirectangularReflectionMapping) { t.mapping = T.EquirectangularReflectionMapping; t.wrapS = T.RepeatWrapping; t.wrapT = T.ClampToEdgeWrapping; t.needsUpdate = true; }
          scene.background = t;
          scene.userData.skyColors = { top, mid: mid || top, bottom: bottom || mid || top };
          if (o.fog) scene.fog = new T.Fog(o.fog, o.fogNear ?? 28, o.fogFar ?? 150);
        },
        light: {
          hemi(skyColor, groundColor, intensity = .6) {
            const l = new T.HemisphereLight(skyColor || "#cfe3f2", groundColor || "#6b6250", intensity);
            scene.add(l); return l;
          },
          amb(color, intensity = .3) {
            const l = new T.AmbientLight(color || "#ffffff", intensity);
            scene.add(l); return l;
          },
          dir(color, intensity, x = 8, y = 12, z = 6, o = {}) {
            const unshadowed = o.shadow !== false && SOFTWARE;
            const l = new T.DirectionalLight(color || "#fff1d8", unshadowed ? intensity * .8 : intensity);
            l.position.set(x, y, z);
            l.target.position.set(o.tx ?? 0, o.ty ?? 0, o.tz ?? 0);
            scene.add(l.target);
            const on = o.shadow !== false && !SOFTWARE;
            l.castShadow = on;
            if (on) {
              const s = o.size || 14;
              const ms = LOW_POWER ? 1024 : 2048;
              l.shadow.mapSize.set(ms, ms);
              l.shadow.camera.left = -s; l.shadow.camera.right = s;
              l.shadow.camera.top = s; l.shadow.camera.bottom = -s;
              l.shadow.camera.near = o.near ?? .5; l.shadow.camera.far = o.far ?? 70;
              l.shadow.camera.updateProjectionMatrix();
              l.shadow.bias = -0.0004;
              l.shadow.normalBias = 0.022;
              l.shadow.radius = 2;
            }
            scene.add(l); return l;
          },
          point(color, intensity, x, y, z, o = {}) {
            const l = new T.PointLight(color || "#ffd8a6", intensity, o.distance ?? 12, o.decay ?? 1.2);
            l.position.set(x, y, z);
            scene.add(l); return l;
          }
        },
        onFrame(fn) { if (typeof fn === "function") updates.push(fn); }
      };

      /* Soft image-based ambient: sky above, warm horizon, dark earth bounce. */
      function buildEnvironment() {
        if (!T.PMREMGenerator || (renderer && renderer.isSoftRenderer)) return;
        try {
          const C = scene.userData.skyColors || { top: "#9cc0dd", mid: "#d3e2e8", bottom: "#ece7d8" };
          const c = cvs(256, 128, (g, w, h) => {
            const gr = g.createLinearGradient(0, 0, 0, h);
            gr.addColorStop(0, C.top); gr.addColorStop(.3, C.mid); gr.addColorStop(.46, C.bottom);
            gr.addColorStop(.5, "#d8ccb6"); gr.addColorStop(.55, "#746c5b"); gr.addColorStop(1, "#34302a");
            g.fillStyle = gr; g.fillRect(0, 0, w, h);
            const rg = g.createRadialGradient(w * .24, h * .45, 2, w * .24, h * .45, w * .23);
            rg.addColorStop(0, "rgba(255,240,208,.95)"); rg.addColorStop(.35, "rgba(255,236,198,.45)"); rg.addColorStop(1, "rgba(255,232,190,0)");
            g.fillStyle = rg; g.fillRect(0, 0, w, h);
          });
          const envTex = canvasTex(c, { wrap: false });
          envTex.mapping = T.EquirectangularReflectionMapping;
          const pm = new T.PMREMGenerator(renderer);
          const rt = pm.fromEquirectangular(envTex);
          scene.environment = rt.texture;
          scene.userData.envRT = rt;
          pm.dispose(); envTex.dispose();
        } catch (err) { /* environment map is optional */ }
      }

      let built = null;
      try { built = build(ctx) || {}; }
      catch (e) { console.error("Tour scene build failed", e); fail("This walkthrough could not start."); return; }
      if (!scene.background) ctx.sky("#a9c7de", "#d7e5ec", "#e9e3d2", { fog: "#dce7ea", fogNear: 26, fogFar: 140 });
      if (built.exposure) renderer.toneMappingExposure = built.exposure;
      buildEnvironment();
      if (location.search.includes("debug")) window.__tourPhotos = { loaded: 0, applied: 0, total: photoMats.size };
      for (const key of photoMats.keys()) requestPhoto(key);

      const rawShots = Array.isArray(built.shots) ? built.shots : [];
      const vec = p => p && p.isVector3 ? p.clone() : new T.Vector3(p[0], p[1], p[2]);
      const shots = rawShots.map(s => ({
        key: s.key || "Stop",
        title: s.title || s.key || "Stop",
        text: s.text || "",
        eye: vec(s.eye || [0, 1.6, 5]),
        look: vec(s.look || [0, 1.2, 0]),
        hold: s.hold ?? 3.1,
        travel: s.travel ?? 4.2,
        via: Array.isArray(s.via) ? s.via.map(vec) : [],
        lookVia: Array.isArray(s.lookVia) ? s.lookVia.map(vec) : []
      }));
      if (shots.length < 2) { fail("This walkthrough has no stops yet."); return; }

      /* ---------- camera path and timeline ---------- */
      const PUSH = .16;
      const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);
      const legs = shots.map((s, i) => {
        if (!i) return null;
        const prev = shots[i - 1];
        const dir = prev.look.clone().sub(prev.eye).normalize();
        const from = prev.eye.clone().addScaledVector(dir, PUSH);
        const lookPts = [prev.look.clone(), ...s.lookVia, s.look.clone()];
        return {
          pos: new T.CatmullRomCurve3([from, ...s.via, s.eye.clone()], false, "centripetal"),
          look: lookPts.length > 2 ? new T.CatmullRomCurve3(lookPts, false, "centripetal") : null
        };
      });
      let clock = 0;
      shots.forEach((s, i) => {
        if (!i) { s.travelStart = 0; s.arrive = 0; s.leave = s.hold; clock = s.leave; }
        else { s.travelStart = clock; s.arrive = clock + s.travel; s.leave = s.arrive + s.hold; clock = s.leave; }
      });
      const TOTAL = clock;
      const TOUR_SECONDS = 22;
      const PLAY_SPEED = Math.max(1, TOTAL / TOUR_SECONDS);

      function sample(time) {
        time = Math.max(0, Math.min(TOTAL, time));
        let i = 0;
        for (let k = 1; k < shots.length; k++) { if (time >= shots[k].travelStart) i = k; else break; }
        const s = shots[i];
        if (i > 0 && time < s.arrive) {
          const e = smooth(Math.max(0, Math.min(1, (time - s.travelStart) / s.travel)));
          return {
            pos: legs[i].pos.getPointAt(e),
            look: legs[i].look ? legs[i].look.getPoint(e) : shots[i - 1].look.clone().lerp(s.look, e),
            i, travelling: true
          };
        }
        const h = Math.min(1, (time - s.arrive) / s.hold);
        const dir = s.look.clone().sub(s.eye).normalize();
        return { pos: s.eye.clone().addScaledVector(dir, PUSH * smooth(h)), look: s.look.clone(), i, travelling: false };
      }

      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let time = 0, playing = !reduce, last = performance.now(), animClock = 0;
      let yaw = 0, pitch = 0, yawGoal = 0, pitchGoal = 0, instant = true;
      const smoothLook = new T.Vector3(), smoothPos = new T.Vector3();
      const FWD = new T.Vector3(0, 0, -1), glideDir = new T.Vector3(), glideQ = new T.Quaternion(), glideToQ = new T.Quaternion();
      let glide = null;
      function beginGlide(fixedDur) {
        const st = sample(time);
        const fromDir = smoothLook.clone().sub(smoothPos);
        if (fromDir.lengthSq() < 1e-8) fromDir.copy(FWD); else fromDir.normalize();
        const toDir = st.look.clone().sub(st.pos);
        if (toDir.lengthSq() < 1e-8) toDir.copy(FWD); else toDir.normalize();
        const dist = smoothPos.distanceTo(st.pos);
        glide = {
          start: performance.now(),
          dur: (fixedDur || Math.min(2.0, Math.max(.7, .6 + dist * .085))) * 1000,
          fromPos: smoothPos.clone(),
          fromQ: new T.Quaternion().setFromUnitVectors(FWD, fromDir),
          fromYaw: yaw, fromPitch: pitch
        };
      }
      const capT = document.getElementById("capT"), capS = document.getElementById("capS"), stopNow = document.getElementById("stopNow");
      const playBtn = document.getElementById("play"), scrub = document.getElementById("scrub"), stopsEl = document.getElementById("stops");
      stopsEl.innerHTML = shots.map((s, i) => `<button type="button" data-i="${i}" aria-current="false"><span>${String(s.key).replace(/[<>&]/g, "")}</span></button>`).join("");
      const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.25 19 12 7.5 18.75V5.25Z" fill="currentColor"/></svg>';
      const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h3.75v14H6.5zM13.75 5h3.75v14h-3.75z" fill="currentColor"/></svg>';
      let shownIdx = -1;
      function caption(st) {
        const idx = st.i;
        if (idx !== shownIdx) {
          const first = shownIdx === -1;
          shownIdx = idx;
          capT.textContent = shots[idx].title;
          capS.textContent = shots[idx].text;
          if (stopNow) stopNow.textContent = `Stop ${String(idx + 1).padStart(2, "0")} / ${String(shots.length).padStart(2, "0")}`;
          const active = [...stopsEl.children].find(b => +b.dataset.i === idx);
          if (active && stopsEl.scrollWidth > stopsEl.clientWidth + 2) {
            const left = active.getBoundingClientRect().left - stopsEl.getBoundingClientRect().left + stopsEl.scrollLeft - 8;
            stopsEl.scrollTo({ left, behavior: first || reduce ? "auto" : "smooth" });
          }
          [...stopsEl.children].forEach(b => b.setAttribute("aria-current", String(+b.dataset.i === idx)));
          try { document.dispatchEvent(new CustomEvent("hb:shotchange", { detail: { index: idx, count: shots.length, key: shots[idx].key } })); } catch (e) { /* CustomEvent unavailable */ }
        }
      }
      function setPlaying(v) {
        playing = v;
        playBtn.innerHTML = v ? pauseIcon : playIcon;
        playBtn.setAttribute("aria-label", v ? "Pause tour" : "Play tour");
      }
      setPlaying(playing);
      playBtn.addEventListener("click", () => {
        if (!playing && time >= TOTAL - .01) {
          time = 0;
          if (reduce) { yaw = yawGoal = pitch = pitchGoal = 0; instant = true; }
          else beginGlide();
        }
        setPlaying(!playing);
      });
      stopsEl.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        const i = +b.dataset.i;
        time = shots[i].arrive + .004;
        if (reduce) { yaw = yawGoal = pitch = pitchGoal = 0; instant = true; }
        else { beginGlide(); setPlaying(true); }
      });
      scrub.addEventListener("input", () => {
        glide = null;
        time = scrub.value / 1000 * TOTAL;
        yaw = yawGoal = pitch = pitchGoal = 0; instant = true; setPlaying(false);
      });
      document.addEventListener("keydown", e => {
        if (e.key === " " && e.target === document.body) { e.preventDefault(); playBtn.click(); }
      });
      let drag = null;
      canvas.addEventListener("pointerdown", e => {
        if (glide) { glide = null; yawGoal = yaw; pitchGoal = pitch; }
        drag = { x: e.clientX, y: e.clientY, yaw: yawGoal, pitch: pitchGoal };
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener("pointermove", e => {
        if (!drag) return;
        yawGoal = drag.yaw - (e.clientX - drag.x) * .004;
        pitchGoal = Math.max(-.6, Math.min(.6, drag.pitch - (e.clientY - drag.y) * .004));
      });
      canvas.addEventListener("pointerup", () => drag = null);
      canvas.addEventListener("pointercancel", () => drag = null);

      const baseFov = built.fov || 60;
      function resize() {
        const w = innerWidth, h = innerHeight;
        const maxPixels = LOW_POWER ? 1400 * 850 : 1920 * 1080;
        const dprCap = SOFTWARE ? 1 : (LOW_POWER ? 1.75 : 1.5);
        const capped = Math.min(Math.min(devicePixelRatio || 1, dprCap), Math.sqrt(maxPixels / Math.max(1, w * h)));
        renderer.setPixelRatio(Math.max(.55, capped));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w < 640 ? baseFov + 9 : baseFov;
        camera.updateProjectionMatrix();
      }
      addEventListener("resize", resize); resize();

      /* All shadow casters and lights are static, so render shadow maps once. */
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = renderer.shadowMap.enabled;
      let live = false, updateErr = false, rafOn = 0, scrubPct = -1, photoWaitStart = 0;
      const photosPending = () => { for (const r of photoLoads.values()) if (!r.ready) return true; return false; };
      function frame(now) {
        rafOn = 0;
        if (!live) {
          if (!photoWaitStart) photoWaitStart = now;
          if (now - photoWaitStart < 4000 && photosPending()) { rafOn = requestAnimationFrame(frame); return; }
        }
        if (!live) last = now;
        const rawDt = Math.min(.12, Math.max(0, (now - last) / 1000));
        const dt = Math.min(.25, rawDt); last = now; animClock += rawDt;
        if (playing) {
          time += rawDt * PLAY_SPEED;
          if (time >= TOTAL) { time = TOTAL; setPlaying(false); }
          yawGoal *= Math.exp(-dt * 1.8); pitchGoal *= Math.exp(-dt * 1.8);
        }
        const st = sample(time);
        if (instant) {
          smoothLook.copy(st.look); smoothPos.copy(st.pos);
          yaw = yawGoal; pitch = pitchGoal;
          instant = false; glide = null;
        } else if (glide) {
          const k = Math.min(1, Math.max(0, (now - glide.start) / glide.dur));
          const e = smooth(k);
          smoothPos.lerpVectors(glide.fromPos, st.pos, e);
          glideDir.copy(st.look).sub(st.pos);
          if (glideDir.lengthSq() < 1e-8) glideDir.copy(FWD); else glideDir.normalize();
          glideToQ.setFromUnitVectors(FWD, glideDir);
          glideQ.copy(glide.fromQ).slerp(glideToQ, e);
          glideDir.copy(FWD).applyQuaternion(glideQ);
          smoothLook.copy(smoothPos).add(glideDir);
          yaw = glide.fromYaw * (1 - e); pitch = glide.fromPitch * (1 - e);
          yawGoal = yaw; pitchGoal = pitch;
          if (k >= 1) { glide = null; smoothPos.copy(st.pos); smoothLook.copy(st.look); yaw = yawGoal = pitch = pitchGoal = 0; }
        } else {
          smoothLook.lerp(st.look, 1 - Math.exp(-dt * 5.5));
          smoothPos.lerp(st.pos, 1 - Math.exp(-dt * 12));
          const yk = 1 - Math.exp(-dt * 22);
          yaw += (yawGoal - yaw) * yk;
          pitch += (pitchGoal - pitch) * yk;
        }
        const peek = window.__tourPeekView;
        if (peek) { smoothPos.fromArray(peek.e); smoothLook.fromArray(peek.l); }
        camera.position.copy(smoothPos);
        const drift = !reduce && !drag && playing && !peek;
        if (drift) {
          camera.position.y += Math.sin(animClock * 0.55) * 0.006;
          camera.position.x += Math.sin(animClock * 0.37 + 1.2) * 0.004;
        }
        camera.lookAt(smoothLook);
        camera.rotation.y += yaw;
        camera.rotation.x += pitch;
        if (drift) camera.rotation.z += Math.sin(animClock * 0.31) * 0.0012;
        if (document.activeElement !== scrub) { const sv = Math.round(time / TOTAL * 1000); if (+scrub.value !== sv) scrub.value = sv; }
        const pct = Math.round(time / TOTAL * 1000) / 10;
        if (pct !== scrubPct) { scrubPct = pct; scrub.style.setProperty("--hb-p", pct.toFixed(1) + "%"); }
        caption(st);
        if (!updateErr) {
          try { for (const fn of updates) fn(now, time, dt); }
          catch (e) { updateErr = true; console.error("Tour update failed", e); }
        }
        if (!reduce) for (const wv of waterAnims) { wv.t.offset.x = (animClock * wv.sx) % 1; wv.t.offset.y = Math.sin(animClock * .55 + wv.phase) * wv.sy; }
        renderer.render(scene, camera);
        if (!live) {
          live = true;
          if (window.__hbLoad) window.__hbLoad(100, "Ready");
          document.body.classList.add("live", "hb-tour-ready");
          try { document.dispatchEvent(new CustomEvent("hb:tourlive")); } catch (e) { /* CustomEvent unavailable */ }
          if (location.search.includes("debug")) {
            window.__tourReadyMs = Math.round(performance.now() - bootStart);
            window.__tourLiveAt = Math.round(performance.now());
          }
        }
        if (!document.hidden) rafOn = requestAnimationFrame(frame);
      }
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) return;
        last = performance.now();
        if (!rafOn) rafOn = requestAnimationFrame(frame);
      });
      if (location.search.includes("debug")) {
        window.__tour = { renderer, scene, camera, ctx };
        window.__tourPhotoLoads = photoLoads;
        window.__tourHome = id;
        window.__tourShots = shots.length;
        window.__tourBuildMs = Math.round(performance.now() - bootStart);
        window.__tourTotal = TOTAL;
        window.__tourShotsData = shots;
        window.__tourSetCamera = (t, yawOff, pitchOff) => {
          const st = sample(Math.max(0, Math.min(TOTAL, t)));
          camera.position.copy(st.pos);
          camera.lookAt(st.look);
          if (yawOff) camera.rotation.y += yawOff;
          if (pitchOff) camera.rotation.x += pitchOff;
          camera.updateMatrixWorld();
          return { i: st.i, travelling: st.travelling };
        };
        window.__tourRender = (t) => { window.__tourSetCamera(t || 0); renderer.render(scene, camera); };
      }
      frame(performance.now());
    } catch (e) {
      console.error("Tour start failed", e);
      fail();
    }
  }

  window.HBtour = { boot };
})();
