/* Shared 3D walkthrough engine for the HomeBridge sample homes.
   Loads tour-scenes/<home>.js, builds the scene, and runs the 20-second tour.
   Scene files register: window.HB_TOUR_SCENES[id] = function(ctx) { ... return { shots, fov? }; } */
(function () {
  "use strict";
  const params = new URLSearchParams(location.search);
  const id = (params.get("home") || "").toLowerCase();
  const bootStart = performance.now();
  const SHORT = {
    shimanto: "Rice-field farmhouse, Shimanto",
    kozagawa: "River-view house, Kozagawa",
    iiyama: "Snow-country house, Iiyama",
    hokuto: "Fuji-view townhouse, Hokuto",
    minamikyushu: "Tea-field house, Minamikyushu"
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
    if (!id || !data) { fail("This sample tour was not found."); return; }

    document.title = `3D walkthrough: ${data.title} | HomeBridge demo`;
    const h1 = document.getElementById("tourTitle");
    if (h1) h1.textContent = SHORT[id] || data.title;
    const book = document.getElementById("tourBook");
    if (book) book.href = `portal.html?book=${encodeURIComponent(id)}#browse`;
    const canvasEl = document.getElementById("scene");
    if (canvasEl) canvasEl.setAttribute("aria-label", `3D walkthrough of ${data.title} in ${data.town}, ${data.pref}. Sample tour.`);

    if (!window.THREE) { fail(); return; }

    const load = document.createElement("script");
    load.src = `tour-scenes/${id}.js`;
    load.onerror = () => fail("The 3D tour scene could not load.");
    load.onload = () => {
      const build = window.HB_TOUR_SCENES && window.HB_TOUR_SCENES[id];
      if (typeof build !== "function") { fail("The 3D tour scene is missing."); return; }
      /* Paint the UI first, then build the 3D scene. */
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => start(build, data), 0)));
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
      const LOW_POWER = matchMedia("(max-width: 760px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || softwareGL();
      let renderer;
      try {
        renderer = new T.WebGLRenderer({ canvas, antialias: !LOW_POWER, powerPreference: LOW_POWER ? "default" : "high-performance" });
      } catch (e) { fail(); throw e; }
      renderer.shadowMap.enabled = !LOW_POWER;
      renderer.shadowMap.type = T.PCFShadowMap;
      renderer.outputEncoding = T.sRGBEncoding;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      const MAX_ANISO = Math.min(LOW_POWER ? 2 : 4, renderer.capabilities.getMaxAnisotropy());

      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(60, 1, 0.07, 220);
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

      /* ---------- procedural texture shortcuts (fast, no photo downloads) ---------- */
      const textures = {
        wood(o = {}) {
          const base = o.base || "#8a5a3b", dark = o.dark || "#5a3a24", light = o.light || "#a06c48";
          const rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 11);
          return canvasTex(cvs(128, 128, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            const planks = o.planks || 6, pw = w / planks;
            for (let i = 0; i < planks; i++) {
              g.fillStyle = r() > .5 ? light : base; g.globalAlpha = .28 + r() * .32;
              g.fillRect(i * pw, 0, pw, h); g.globalAlpha = 1;
              g.fillStyle = dark; g.fillRect(Math.round(i * pw), 0, 1.5, h);
              for (let k = 0; k < 5; k++) {
                g.strokeStyle = dark; g.globalAlpha = .12 + r() * .12; g.lineWidth = 1;
                const x = i * pw + 3 + r() * (pw - 6);
                g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + r() * 3 - 1.5, h * .35, x + r() * 3 - 1.5, h * .7, x, h); g.stroke();
              }
              g.globalAlpha = 1;
              if (o.endJoints !== false && r() > .4) { g.fillStyle = dark; g.globalAlpha = .5; g.fillRect(i * pw, Math.round((.2 + r() * .6) * h), pw, 1); g.globalAlpha = 1; }
            }
          }), { rx, ry, rotation: o.rotation || 0 });
        },
        tatami(o = {}) {
          const base = o.base || "#a9a271", dark = o.dark || "#6d6a47", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 19);
          return canvasTex(cvs(128, 128, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y += 2) { g.fillStyle = y % 4 ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.06)"; g.fillRect(0, y, w, 1); }
            for (let i = 0; i < 180; i++) { g.fillStyle = r() > .5 ? "rgba(60,55,30,.14)" : "rgba(235,225,170,.14)"; g.fillRect(r() * w, r() * h, 1, 3 + r() * 4); }
            g.strokeStyle = dark; g.lineWidth = 7; g.strokeRect(0, 0, w, h);
            g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 1; g.strokeRect(4, 4, w - 8, h - 8);
          }), { rx, ry, rotation: o.rotation || 0 });
        },
        plaster(o = {}) {
          const base = o.base || "#e7e0d2", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 23);
          return canvasTex(cvs(64, 64, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 90; i++) { g.fillStyle = r() > .5 ? "rgba(90,75,55,.08)" : "rgba(255,255,255,.12)"; g.beginPath(); g.arc(r() * w, r() * h, .6 + r() * 2.2, 0, 7); g.fill(); }
          }), { rx, ry });
        },
        thatch(o = {}) {
          const base = o.base || "#9b7b4a", dark = o.dark || "#6d5532", light = o.light || "#b9955f", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 29);
          return canvasTex(cvs(64, 64, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 190; i++) {
              g.strokeStyle = r() > .55 ? dark : light; g.globalAlpha = .25 + r() * .35; g.lineWidth = .8 + r();
              const y = r() * h; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + r() * 2 - 1); g.stroke();
            }
            g.globalAlpha = 1;
          }), { rx, ry });
        },
        tile(o = {}) {
          const base = o.base || "#4b5560", dark = o.dark || "#2f3840", light = o.light || "#74808c", rx = o.rx || 2, ry = o.ry || 2;
          return canvasTex(cvs(64, 64, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let y = 0; y < h; y += 8) {
              g.fillStyle = dark; g.fillRect(0, y + 6, w, 2);
              g.fillStyle = light; g.globalAlpha = .35; g.fillRect(0, y + 1, w, 1); g.globalAlpha = 1;
              for (let x = (Math.floor(y / 8) % 2) * 8; x < w; x += 16) { g.fillStyle = dark; g.globalAlpha = .55; g.fillRect(x, y, 1.5, 8); g.globalAlpha = 1; }
            }
          }), { rx, ry });
        },
        stone(o = {}) {
          const base = o.base || "#8f8b80", dark = o.dark || "#625f57", light = o.light || "#aba79b", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 31);
          return canvasTex(cvs(64, 64, (g, w, h) => {
            g.fillStyle = dark; g.fillRect(0, 0, w, h);
            for (let row = 0; row < 4; row++) {
              const off = row % 2 ? -10 : 0;
              for (let col = 0; col < 3; col++) {
                g.fillStyle = r() > .4 ? base : light;
                const x = col * 24 + off + 2, y = row * 16 + 2;
                g.beginPath(); g.roundRect ? g.roundRect(x, y, 20, 12, 4) : g.rect(x, y, 20, 12); g.fill();
              }
            }
          }), { rx, ry });
        },
        grass(o = {}) {
          const base = o.base || "#6e8a4c", dark = o.dark || "#4d6a36", light = o.light || "#8da85f", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 37);
          return canvasTex(cvs(64, 64, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            noise(g, w, h, r, 260, [dark, light, base], .5);
          }), { rx, ry });
        },
        gravel(o = {}) {
          const base = o.base || "#b9b2a4", dark = o.dark || "#8e877a", light = o.light || "#d8d2c6", rx = o.rx || 2, ry = o.ry || 2, r = rng(o.seed || 41);
          return canvasTex(cvs(64, 64, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 240; i++) { g.fillStyle = r() > .5 ? dark : light; g.beginPath(); g.arc(r() * w, r() * h, .5 + r() * 1.4, 0, 7); g.fill(); }
          }), { rx, ry });
        },
        water(o = {}) {
          const base = o.base || "#4e8c86", light = o.light || "#9ed0c8", dark = o.dark || "#376c69", rx = o.rx || 1, ry = o.ry || 1, r = rng(o.seed || 43);
          return canvasTex(cvs(128, 128, (g, w, h) => {
            g.fillStyle = base; g.fillRect(0, 0, w, h);
            for (let i = 0; i < 46; i++) {
              g.strokeStyle = r() > .45 ? light : dark; g.globalAlpha = .2 + r() * .3; g.lineWidth = 1 + r();
              const x = r() * w, y = r() * h, len = 12 + r() * 38;
              g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * .33, y - 2, x + len * .66, y + 2, x + len, y); g.stroke();
            }
            g.globalAlpha = 1;
          }), { rx, ry });
        },
        shoji(o = {}) {
          const paper = o.paper || "#f4eedf", frame = o.frame || "#60452f", cols = o.cols || 4, rows = o.rows || 5;
          return canvasTex(cvs(128, 128, (g, w, h) => {
            g.fillStyle = paper; g.fillRect(0, 0, w, h);
            g.fillStyle = "rgba(255,255,255,.28)"; g.fillRect(8, 8, w - 16, h - 16);
            g.fillStyle = frame;
            for (let i = 1; i < cols; i++) g.fillRect(Math.round(i * w / cols) - 1, 0, 2, h);
            for (let j = 1; j < rows; j++) g.fillRect(0, Math.round(j * h / rows) - 1, w, 2);
            g.fillRect(0, 0, w, 7); g.fillRect(0, h - 7, w, 7); g.fillRect(0, 0, 7, h); g.fillRect(w - 7, 0, 7, h);
          }), { rx: o.rx || 1, ry: o.ry || 1, wrap: false });
        }
      };

      /* ---------- scene context handed to each house scene ---------- */
      const updates = [];
      const ctx = {
        T, scene, camera, renderer, LOW_POWER, MAX_ANISO, textures, data,
        V: (x, y, z) => new T.Vector3(x, y, z),
        tex: (w, h, draw, opts) => canvasTex(cvs(w, h, draw), opts),
        mat(color, o = {}) {
          const m = new T.MeshStandardMaterial({
            color: color || "#cccccc",
            roughness: o.roughness ?? .86,
            metalness: o.metalness ?? 0,
            map: o.map || null,
            emissive: o.emissive || "#000000",
            emissiveIntensity: o.emissiveIntensity ?? 1,
            transparent: !!o.transparent,
            opacity: o.opacity ?? 1,
            flatShading: !!o.flat,
            side: o.side === "double" ? T.DoubleSide : (o.side === "back" ? T.BackSide : T.FrontSide),
            depthWrite: o.depthWrite !== false
          });
          if (o.emissiveMap && o.map) m.emissiveMap = o.map;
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
          const c = cvs(8, 256, (g, w, h) => {
            const gr = g.createLinearGradient(0, 0, 0, h);
            gr.addColorStop(0, top); gr.addColorStop(.55, mid || top); gr.addColorStop(1, bottom || mid || top);
            g.fillStyle = gr; g.fillRect(0, 0, w, h);
          });
          const t = canvasTex(c, { wrap: false });
          t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
          scene.background = t;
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
            const l = new T.DirectionalLight(color || "#fff1d8", intensity);
            l.position.set(x, y, z);
            l.target.position.set(o.tx ?? 0, o.ty ?? 0, o.tz ?? 0);
            scene.add(l.target);
            const on = o.shadow !== false && !LOW_POWER;
            l.castShadow = on;
            if (on) {
              const s = o.size || 14;
              l.shadow.mapSize.set(o.map || 1024, o.map || 1024);
              l.shadow.camera.left = -s; l.shadow.camera.right = s;
              l.shadow.camera.top = s; l.shadow.camera.bottom = -s;
              l.shadow.camera.near = o.near ?? .5; l.shadow.camera.far = o.far ?? 70;
              l.shadow.bias = -0.0006;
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

      let built = null;
      try { built = build(ctx) || {}; }
      catch (e) { console.error("Tour scene build failed", e); fail("The 3D tour scene could not be built."); return; }
      if (!scene.background) ctx.sky("#a9c7de", "#d7e5ec", "#e9e3d2", { fog: "#dce7ea", fogNear: 26, fogFar: 140 });

      const rawShots = Array.isArray(built.shots) ? built.shots : [];
      const vec = p => p && p.isVector3 ? p.clone() : new T.Vector3(p[0], p[1], p[2]);
      const shots = rawShots.map(s => ({
        key: s.key || "Stop",
        title: s.title || s.key || "Sample stop",
        text: s.text || "",
        eye: vec(s.eye || [0, 1.6, 5]),
        look: vec(s.look || [0, 1.2, 0]),
        hold: s.hold ?? 3.1,
        travel: s.travel ?? 4.2,
        via: Array.isArray(s.via) ? s.via.map(vec) : [],
        lookVia: Array.isArray(s.lookVia) ? s.lookVia.map(vec) : []
      }));
      if (shots.length < 2) { fail("This tour has no stops yet."); return; }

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
      let time = 0, playing = !reduce, last = performance.now();
      let yaw = 0, pitch = 0, instant = true;
      const smoothLook = new T.Vector3(), smoothPos = new T.Vector3();
      const capT = document.getElementById("capT"), capS = document.getElementById("capS"), stopNow = document.getElementById("stopNow");
      const playBtn = document.getElementById("play"), scrub = document.getElementById("scrub"), stopsEl = document.getElementById("stops");
      stopsEl.innerHTML = shots.map((s, i) => `<button type="button" data-i="${i}"><i aria-hidden="true">${String(i + 1).padStart(2, "0")}</i><span>${String(s.key).replace(/[<>&]/g, "")}</span></button>`).join("");
      const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg>';
      const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>';
      let shownIdx = -1;
      function caption(st) {
        const idx = st.i;
        if (idx !== shownIdx) {
          const first = shownIdx === -1;
          shownIdx = idx;
          capT.textContent = shots[idx].title;
          capS.textContent = shots[idx].text;
          if (stopNow) stopNow.textContent = `Stop ${idx + 1} of ${shots.length}`;
          const active = [...stopsEl.children].find(b => +b.dataset.i === idx);
          if (active && stopsEl.scrollWidth > stopsEl.clientWidth + 2) {
            const left = active.getBoundingClientRect().left - stopsEl.getBoundingClientRect().left + stopsEl.scrollLeft - 8;
            stopsEl.scrollTo({ left, behavior: first || reduce ? "auto" : "smooth" });
          }
        }
        [...stopsEl.children].forEach(b => b.setAttribute("aria-current", String(+b.dataset.i === idx)));
      }
      function setPlaying(v) {
        playing = v;
        playBtn.innerHTML = v ? pauseIcon : playIcon;
        playBtn.setAttribute("aria-label", v ? "Pause" : "Play");
      }
      setPlaying(playing);
      playBtn.addEventListener("click", () => {
        if (!playing && time >= TOTAL - .01) { time = 0; instant = true; }
        setPlaying(!playing);
      });
      stopsEl.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        const i = +b.dataset.i;
        time = shots[i].arrive + .004;
        yaw = pitch = 0; instant = true;
        if (!reduce) setPlaying(true);
      });
      scrub.addEventListener("input", () => {
        time = scrub.value / 1000 * TOTAL;
        yaw = pitch = 0; instant = true; setPlaying(false);
      });
      document.addEventListener("keydown", e => {
        if (e.key === " " && e.target === document.body) { e.preventDefault(); playBtn.click(); }
      });
      let drag = null;
      canvas.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, yaw, pitch }; canvas.setPointerCapture(e.pointerId); });
      canvas.addEventListener("pointermove", e => {
        if (!drag) return;
        yaw = drag.yaw - (e.clientX - drag.x) * .004;
        pitch = Math.max(-.6, Math.min(.6, drag.pitch - (e.clientY - drag.y) * .004));
      });
      canvas.addEventListener("pointerup", () => drag = null);
      canvas.addEventListener("pointercancel", () => drag = null);

      const baseFov = built.fov || 60;
      function resize() {
        const w = innerWidth, h = innerHeight;
        const maxPixels = LOW_POWER ? 1280 * 720 : 1920 * 1080;
        const capped = Math.min(Math.min(devicePixelRatio || 1, 1), Math.sqrt(maxPixels / Math.max(1, w * h)));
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
      let live = false, lastDraw = 0, updateErr = false;
      function frame(now) {
        requestAnimationFrame(frame);
        if (live) {
          if (now - lastDraw < 1000 / 64) return;
          lastDraw = now;
        } else { lastDraw = now; last = now; }
        const rawDt = Math.max(0, (now - last) / 1000);
        const dt = Math.min(.25, rawDt); last = now;
        if (playing) {
          time += rawDt * PLAY_SPEED;
          if (time >= TOTAL) { time = TOTAL; setPlaying(false); }
          yaw *= Math.exp(-dt * 1.8); pitch *= Math.exp(-dt * 1.8);
        }
        const st = sample(time);
        if (instant) { smoothLook.copy(st.look); smoothPos.copy(st.pos); instant = false; }
        else { smoothLook.lerp(st.look, 1 - Math.exp(-dt * 5.5)); smoothPos.lerp(st.pos, 1 - Math.exp(-dt * 12)); }
        camera.position.copy(smoothPos);
        camera.lookAt(smoothLook);
        camera.rotation.y += yaw;
        camera.rotation.x += pitch;
        if (document.activeElement !== scrub) scrub.value = Math.round(time / TOTAL * 1000);
        caption(st);
        if (!updateErr) {
          try { for (const fn of updates) fn(now, time, dt); }
          catch (e) { updateErr = true; console.error("Tour update failed", e); }
        }
        renderer.render(scene, camera);
        if (!live) {
          live = true;
          document.body.classList.add("live");
          if (location.search.includes("debug")) {
            window.__tourReadyMs = Math.round(performance.now() - bootStart);
            window.__tourLiveAt = Math.round(performance.now());
          }
        }
      }
      if (location.search.includes("debug")) {
        window.__tour = { renderer, scene, camera, ctx };
        window.__tourHome = id;
        window.__tourShots = shots.length;
        window.__tourBuildMs = Math.round(performance.now() - bootStart);
      }
      frame(performance.now());
    } catch (e) {
      console.error("Tour start failed", e);
      fail();
    }
  }

  window.HBtour = { boot };
})();
