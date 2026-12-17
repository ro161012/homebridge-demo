/* HomeBridge Interior Studio — catalog of 20 preset 3D pieces.
   window.HBStudioCatalog = { init, items, byId, groups, thumbs, build, onThumb, startThumbnails, ready }.
   Each builder returns { group, mainMats, onColor?, lamp? }. Origin sits on the floor at the piece's centre;
   the front of each piece faces +z. Wall pieces mount with the wall at z = 0 and extend toward +z. */
(function () {
  "use strict";

  const TAU = Math.PI * 2;
  let T = null, K = null, ENV = null, LOW = false, inited = false;
  const caches = {};
  const thumbs = {};
  const thumbCbs = [];
  let items = [], byId = {}, groups = {};

  /* ---------- color helpers ---------- */
  function hexRgb(hex) {
    const n = parseInt(String(hex || "#888888").replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbHex(r, g, b) {
    const c = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    return "#" + c(r) + c(g) + c(b);
  }
  function mixHex(a, b, t) {
    const A = hexRgb(a), B = hexRgb(b);
    return rgbHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  function shade(hex, f) { return mixHex(hex, f < 0 ? "#000000" : "#ffffff", Math.abs(f)); }
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }

  /* ---------- geometry helpers ---------- */
  function mesh(parent, geo, mat, x, y, z, o) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (o) {
      if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
      if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
      m.castShadow = o.cast !== false;
      m.receiveShadow = o.receive !== false;
    } else {
      m.castShadow = true; m.receiveShadow = true;
    }
    if (o && o.name) m.name = o.name;
    parent.add(m);
    return m;
  }
  function box(parent, w, h, d, mat, x, y, z, o) { return mesh(parent, new T.BoxGeometry(w, h, d), mat, x, y, z, o); }
  function rbox(parent, w, h, d, rad, mat, x, y, z, o) {
    const r = Math.min(rad, w / 2.05, h / 2.05, d / 2.05);
    const geo = T.RoundedBoxGeometry ? new T.RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d);
    return mesh(parent, geo, mat, x, y, z, o);
  }
  function cyl(parent, rt, rb, h, seg, mat, x, y, z, o) { return mesh(parent, new T.CylinderGeometry(rt, rb, h, seg || 16), mat, x, y, z, o); }
  function sph(parent, r, mat, x, y, z, o) {
    const seg = (o && o.seg) || 14;
    return mesh(parent, new T.SphereGeometry(r, seg, Math.max(6, Math.round(seg * 0.7))), mat, x, y, z, o);
  }
  function torus(parent, R, r, mat, x, y, z, o) {
    const geo = new T.TorusGeometry(R, r, (o && o.rs) || 8, (o && o.ts) || 26, (o && o.arc) || TAU);
    return mesh(parent, geo, mat, x, y, z, o);
  }
  function tube(parent, mat, a, b, ra, rb, seg) {
    const va = new T.Vector3(a[0], a[1], a[2]), vb = new T.Vector3(b[0], b[1], b[2]);
    const dir = vb.clone().sub(va), len = dir.length();
    const m = new T.Mesh(new T.CylinderGeometry(rb, ra, len, seg || 7), mat);
    m.position.copy(va).add(vb).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function lathe(parent, pts, seg, mat, x, y, z, o) {
    const geo = new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), seg || 26);
    return mesh(parent, geo, mat, x, y, z, o);
  }
  function plane(parent, w, h, mat, x, y, z, o) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    if (o) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.receiveShadow = !(o && o.receive === false);
    m.castShadow = !!(o && o.cast);
    parent.add(m);
    return m;
  }
  function grp(parent, x, y, z) {
    const g = new T.Group();
    g.position.set(x || 0, y || 0, z || 0);
    if (parent) parent.add(g);
    return g;
  }

  /* ---------- material helpers ---------- */
  function std(opts = {}) {
    const m = new T.MeshStandardMaterial({
      color: new T.Color(opts.color || "#ffffff"),
      roughness: opts.roughness ?? 0.8,
      metalness: opts.metalness ?? 0,
      map: opts.map || null,
      normalMap: opts.normalMap || null,
      roughnessMap: opts.roughnessMap || null,
      bumpMap: opts.bumpMap || null,
      bumpScale: opts.bumpScale ?? 0.01,
      emissive: new T.Color(opts.emissive || "#000000"),
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      side: opts.side === "double" ? T.DoubleSide : T.FrontSide,
      alphaTest: opts.alphaTest || 0,
      depthWrite: opts.depthWrite !== false
    });
    m.envMapIntensity = opts.envMapIntensity ?? 0.55;
    if (opts.normalMap && opts.normalScale != null) m.normalScale.set(opts.normalScale, opts.normalScale);
    return m;
  }
  function woodMat(hex, repeat, rough, key) {
    return K.pbr(key || "wood", {
      color: hex, repeat: repeat || [1.2, 1.2], roughness: rough ?? 0.56,
      normalScale: 0.45, envMapIntensity: 0.55
    });
  }
  function fabricMat(hex, repeat) {
    return K.pbr("linen", {
      neutral: true, color: hex, repeat: repeat || [2, 2], roughness: 0.96,
      normalScale: 0.45, envMapIntensity: 0.14
    });
  }
  function ceramicMat(hex, rough, repeat) {
    return K.pbr("plaster", {
      color: hex, repeat: repeat || [1.2, 1], roughness: rough ?? 0.3,
      normalScale: 0.14, envMapIntensity: 0.9
    });
  }
  function paperMat(hex, repeat, emissiveIntensity) {
    return K.pbr("paper", {
      neutral: true, color: hex, repeat: repeat || [1.4, 2.2], roughness: 0.9,
      normalScale: 0.2, envMapIntensity: 0.18, emissive: "#ffbf75",
      emissiveIntensity: emissiveIntensity ?? 1.0
    });
  }
  function metalMat(hex, rough, metal) {
    return K.mat({ color: hex, roughness: rough ?? 0.38, metalness: metal ?? 0.72, envMapIntensity: 0.95 });
  }
  function rattanMat(rx, ry, tint) {
    const x = rx || 3, y = ry || 2;
    return std({
      map: repTex(cachedTex("rattan", rattanCanvas), x, y),
      bumpMap: repTex(cachedBump("rattan", rattanCanvas), x, y),
      bumpScale: 0.02,
      color: tint || "#e6c18d", roughness: 0.8, envMapIntensity: 0.3
    });
  }

  function cachedTex(key, make) {
    if (!caches["tex:" + key]) caches["tex:" + key] = K.texFromCanvas(make(), { wrap: false });
    return caches["tex:" + key];
  }
  function cachedBump(key, make) {
    if (!caches["bump:" + key]) caches["bump:" + key] = K.texFromCanvas(make(), { wrap: false, srgb: false });
    return caches["bump:" + key];
  }
  function repTex(base, rx, ry) {
    const t = base.clone();
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return t;
  }

  /* ---------- foliage cards ---------- */
  function foliageMat(palette, seed, count, spread, opts = {}) {
    const tex = K.makeTex(512, 512, (g, w, h) => {
      g.scale(2, 2); w = 256; h = 256;
      const r = rng(seed);
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < count; i++) {
        const a = r() * TAU, rad = Math.pow(r(), 0.6) * spread;
        const x = w / 2 + Math.cos(a) * rad, y = h / 2 + Math.sin(a) * rad * 0.94;
        const len = (opts.min || 8) + r() * ((opts.max || 20) - (opts.min || 8));
        const wid = len * (0.34 + r() * 0.24);
        const col = palette[Math.floor(r() * palette.length)];
        g.save();
        g.translate(x, y);
        g.rotate(a + (r() - 0.5) * 2.2);
        g.globalAlpha = 0.84 + r() * 0.16;
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(-len, 0);
        g.quadraticCurveTo(0, -wid, len, 0);
        g.quadraticCurveTo(0, wid, -len, 0);
        g.fill();
        g.globalAlpha = 0.34;
        g.strokeStyle = r() > 0.5 ? "rgba(255,246,220,.55)" : "rgba(20,26,14,.55)";
        g.lineWidth = 1;
        g.beginPath(); g.moveTo(-len * 0.82, 0); g.lineTo(len * 0.82, 0); g.stroke();
        g.restore();
      }
    }, { wrap: false });
    return std({ map: tex, alphaTest: 0.36, side: "double", roughness: 0.86, envMapIntensity: 0.3 });
  }
  function addCards(parent, mat, points, seed, opts = {}) {
    const r = rng(seed);
    points.forEach(p => {
      const count = p.count || 2;
      for (let i = 0; i < count; i++) {
        const size = (p.size || 0.8) * (0.84 + r() * 0.32);
        const m = plane(parent, size, size, mat, 0, 0, 0);
        m.position.set(
          p.x + (r() - 0.5) * (p.spread || 0.4),
          p.y + (r() - 0.5) * (p.spread || 0.4) * 0.7,
          p.z + (r() - 0.5) * (p.spread || 0.4)
        );
        if (opts.face) m.rotation.set((r() - 0.5) * 0.2, (r() - 0.5) * 0.6, (r() - 0.5) * 0.14);
        else m.rotation.set((r() - 0.5) * 0.6, r() * TAU, (r() - 0.5) * 0.5);
        m.castShadow = opts.cast !== false;
        m.receiveShadow = false;
      }
    });
  }

  /* ---------- procedural canvases for soft-furnishing patterns ---------- */
  function rattanCanvas() {
    return K.makeCanvas(512, 512, (g, w, h) => {
      g.scale(4, 4); w = 128; h = 128;
      const r = rng(31), n = 8, c = w / n;
      g.fillStyle = "#6f5032"; g.fillRect(0, 0, w, h);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = i * c, y = j * c, over = (i + j) % 2 === 0;
        const gx = g.createLinearGradient(x, y, x + c, y + c);
        if (over) { gx.addColorStop(0, "#c0945d"); gx.addColorStop(0.45, "#eccb96"); gx.addColorStop(1, "#a67a49"); }
        else { gx.addColorStop(0, "#a17546"); gx.addColorStop(0.5, "#d4a973"); gx.addColorStop(1, "#8d653c"); }
        g.fillStyle = gx; g.fillRect(x + 0.8, y + 0.8, c - 1.6, c - 1.6);
        if (over) {
          g.fillStyle = "rgba(58,34,14,.30)"; g.fillRect(x, y, 1.6, c); g.fillRect(x + c - 1.6, y, 1.6, c);
          g.fillStyle = "rgba(255,244,214,.26)"; g.fillRect(x + 2.2, y + 2, 2, c - 4);
          for (let k = 0; k < 5; k++) { g.fillStyle = r() > 0.5 ? "rgba(255,240,205,.16)" : "rgba(60,36,16,.16)"; g.fillRect(x + 4 + k * 7 + r() * 2, y + 3, 0.7, c - 6); }
        } else {
          g.fillStyle = "rgba(58,34,14,.28)"; g.fillRect(x, y, c, 1.6); g.fillRect(x, y + c - 1.6, c, 1.6);
          g.fillStyle = "rgba(255,244,214,.22)"; g.fillRect(x + 2, y + 2.2, c - 4, 2);
          for (let k = 0; k < 5; k++) { g.fillStyle = r() > 0.5 ? "rgba(255,240,205,.14)" : "rgba(60,36,16,.15)"; g.fillRect(x + 3, y + 4 + k * 7 + r() * 2, c - 6, 0.7); }
        }
        g.fillStyle = "rgba(255,246,222,.35)"; g.fillRect(x + 2, y + 2, c - 4, 1.2);
      }
    });
  }

  function mirrorCanvas() {
    return K.makeCanvas(512, 512, (g, w, h) => {
      g.scale(2, 2); w = 256; h = 256;
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#a9c4de"); gr.addColorStop(0.34, "#e7d8bd"); gr.addColorStop(0.58, "#cfa878");
      gr.addColorStop(0.72, "#8d6a4a"); gr.addColorStop(1, "#5b4331");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(255,250,235,.58)"; g.fillRect(40, 54, 92, 96);
      g.fillStyle = "rgba(126,158,118,.55)"; g.fillRect(46, 90, 80, 54);
      g.strokeStyle = "rgba(70,50,35,.55)"; g.lineWidth = 5;
      g.strokeRect(40, 54, 92, 96); g.beginPath(); g.moveTo(86, 54); g.lineTo(86, 150); g.stroke();
      const rg = g.createRadialGradient(186, 150, 2, 186, 150, 60);
      rg.addColorStop(0, "rgba(255,205,135,.75)"); rg.addColorStop(1, "rgba(255,205,135,0)");
      g.fillStyle = rg; g.fillRect(120, 84, 130, 130);
      const sh = g.createLinearGradient(0, 0, w, h);
      sh.addColorStop(0, "rgba(255,255,255,.3)"); sh.addColorStop(0.35, "rgba(255,255,255,0)");
      sh.addColorStop(0.62, "rgba(255,255,255,.15)"); sh.addColorStop(0.75, "rgba(255,255,255,0)");
      g.fillStyle = sh; g.fillRect(0, 0, w, h);
      /* reflected shoji panel and garden foliage */
      g.fillStyle = "rgba(248,238,220,.42)"; g.fillRect(150, 76, 58, 82);
      g.strokeStyle = "rgba(72,52,36,.5)"; g.lineWidth = 2.6; g.strokeRect(150, 76, 58, 82);
      for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(150 + i * 19.3, 76); g.lineTo(150 + i * 19.3, 158); g.stroke(); }
      for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(150, 76 + j * 20.5); g.lineTo(208, 76 + j * 20.5); g.stroke(); }
      g.fillStyle = "rgba(120,150,114,.42)"; g.beginPath(); g.ellipse(182, 140, 25, 15, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(40,58,44,.32)"; g.beginPath(); g.ellipse(196, 128, 17, 10, -0.3, 0, TAU); g.fill();
      /* faint diagonal sheen and dust */
      g.save(); g.globalAlpha = 0.16; g.strokeStyle = "#ffffff"; g.lineWidth = 13;
      g.beginPath(); g.moveTo(-8, 150); g.lineTo(170, 42); g.stroke();
      g.globalAlpha = 0.1; g.lineWidth = 5; g.beginPath(); g.moveTo(70, 250); g.lineTo(250, 140); g.stroke(); g.restore();
      for (let i = 0; i < 260; i++) {
        const r = rng(5 + i);
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,.05)" : "rgba(20,14,10,.05)";
        g.fillRect(r() * w, r() * h, 1.2, 1.2);
      }
      const vg = g.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.55);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(20,14,10,.42)");
      g.fillStyle = vg; g.fillRect(0, 0, w, h);
    });
  }

  function artCanvas() {
    return K.makeCanvas(1280, 920, (g, w, h) => {
      g.scale(2, 2); w = 640; h = 460;
      const r = rng(77);
      g.fillStyle = "#efe6d3"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 420; i++) {
        g.strokeStyle = r() > 0.5 ? "rgba(255,252,240,.35)" : "rgba(150,130,100,.12)";
        g.lineWidth = 0.7;
        const x = r() * w, y = r() * h, len = 6 + r() * 18, a = r() * TAU;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
      }
      g.strokeStyle = "rgba(120,100,75,.26)"; g.lineWidth = 2; g.strokeRect(30, 26, w - 60, h - 52);
      g.strokeStyle = "rgba(120,100,75,.14)"; g.lineWidth = 1; g.strokeRect(38, 34, w - 76, h - 68);
      const mountain = (px, py, pw, ph, tone) => {
        g.beginPath(); g.moveTo(px, py + ph);
        g.quadraticCurveTo(px + pw * 0.28, py + ph * 0.1, px + pw * 0.48, py + ph * 0.34);
        g.quadraticCurveTo(px + pw * 0.62, py - ph * 0.08, px + pw, py + ph * 0.72);
        g.lineTo(px + pw, py + ph); g.closePath();
        const gr = g.createLinearGradient(0, py, 0, py + ph);
        gr.addColorStop(0, tone); gr.addColorStop(1, "rgba(40,45,50,0)");
        g.fillStyle = gr; g.fill();
      };
      mountain(84, 188, 300, 150, "rgba(55,62,68,.72)");
      mountain(252, 230, 280, 120, "rgba(70,78,84,.5)");
      const mg = g.createLinearGradient(0, 262, 0, 350);
      mg.addColorStop(0, "rgba(239,230,211,0)"); mg.addColorStop(0.6, "rgba(239,230,211,.8)"); mg.addColorStop(1, "rgba(239,230,211,0)");
      g.fillStyle = mg; g.fillRect(40, 262, w - 80, 92);
      const sg = g.createRadialGradient(470, 118, 4, 470, 118, 46);
      sg.addColorStop(0, "rgba(178,74,54,.85)"); sg.addColorStop(0.7, "rgba(178,74,54,.62)"); sg.addColorStop(1, "rgba(178,74,54,0)");
      g.fillStyle = sg; g.beginPath(); g.arc(470, 118, 46, 0, TAU); g.fill();
      const stalk = (xb, xt, yb, yt, thick, alpha) => {
        g.strokeStyle = "rgba(28,30,32," + alpha + ")"; g.lineCap = "round";
        const N = 7;
        for (let i = 0; i < N; i++) {
          const t0 = i / N, t1 = (i + 0.9) / N;
          const x0 = xb + (xt - xb) * t0, y0 = yb + (yt - yb) * t0;
          const x1 = xb + (xt - xb) * t1, y1 = yb + (yt - yb) * t1;
          g.lineWidth = Math.max(2.5, thick * (1 - t0 * 0.5));
          g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        }
      };
      const leaf = (x, y, ang, len, wid, alpha) => {
        g.save(); g.translate(x, y); g.rotate(ang);
        g.fillStyle = "rgba(28,30,32," + alpha + ")";
        g.beginPath(); g.moveTo(0, 0);
        g.quadraticCurveTo(len * 0.5, -wid, len, 0);
        g.quadraticCurveTo(len * 0.5, wid, 0, 0);
        g.fill(); g.restore();
      };
      stalk(128, 168, 392, 78, 13, 0.88);
      stalk(196, 194, 396, 110, 10, 0.7);
      stalk(246, 286, 392, 150, 9, 0.62);
      const leaves = [
        [166, 128, -0.5, 58, 10, 0.85], [168, 136, 0.42, 54, 9, 0.8], [160, 196, -0.62, 62, 10, 0.82],
        [166, 206, 0.3, 50, 8, 0.75], [152, 262, 0.55, 56, 9, 0.8], [150, 274, -0.34, 50, 8, 0.72],
        [194, 170, 0.5, 50, 8, 0.7], [196, 236, -0.42, 48, 8, 0.68], [198, 248, 0.46, 46, 7, 0.65],
        [270, 200, -0.36, 56, 9, 0.66], [276, 190, 0.44, 48, 8, 0.6], [286, 262, 0.36, 50, 8, 0.58],
        [126, 300, -0.4, 52, 9, 0.74], [128, 312, 0.4, 46, 8, 0.68]
      ];
      leaves.forEach(l => leaf(l[0], l[1], l[2], l[3], l[4], l[5]));
      g.strokeStyle = "rgba(35,38,42,.5)"; g.lineWidth = 4; g.lineCap = "round";
      g.beginPath(); g.moveTo(350, 388); g.quadraticCurveTo(430, 374, 520, 392); g.stroke();
      g.beginPath(); g.moveTo(380, 402); g.quadraticCurveTo(460, 392, 540, 404); g.stroke();
      g.fillStyle = "#a53c2d"; g.fillRect(548, 362, 38, 38);
      g.strokeStyle = "rgba(246,236,220,.88)"; g.lineWidth = 3.4;
      g.strokeRect(555, 369, 10, 10); g.beginPath(); g.moveTo(555, 382); g.lineTo(565, 369); g.stroke();
      g.strokeRect(571, 380, 8, 12);
      /* fine paper grain and ink bloom */
      for (let i = 0; i < 900; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,252,240,.10)" : "rgba(120,100,74,.07)";
        g.fillRect(r() * w, r() * h, 1 + r() * 1.4, 0.8 + r());
      }
      const bloom = g.createRadialGradient(180, 250, 4, 180, 250, 120);
      bloom.addColorStop(0, "rgba(246,238,222,.22)"); bloom.addColorStop(1, "rgba(246,238,222,0)");
      g.fillStyle = bloom; g.fillRect(60, 130, 240, 240);
    });
  }

  /* ---------- hanging ink scroll painting ---------- */
  function scrollCanvas() {
    return K.makeTex(512, 1024, (g, w, h) => {
      g.scale(2, 2); w = 256; h = 512;
      const r = rng(131);
      g.fillStyle = "#f2ead8"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 620; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,252,240,.15)" : "rgba(140,118,86,.08)";
        g.fillRect(r() * w, r() * h, 1 + r() * 1.8, 0.8 + r() * 1.3);
      }
      const wash = g.createRadialGradient(128, 170, 8, 128, 170, 150);
      wash.addColorStop(0, "rgba(255,252,242,.22)"); wash.addColorStop(1, "rgba(255,252,242,0)");
      g.fillStyle = wash; g.fillRect(0, 0, w, 340);
      /* brushed enso circle */
      g.strokeStyle = "rgba(30,31,34,.86)"; g.lineCap = "round";
      g.lineWidth = 15;
      g.beginPath(); g.arc(128, 170, 66, -0.32, Math.PI * 1.66); g.stroke();
      g.globalAlpha = 0.66; g.lineWidth = 5;
      g.beginPath(); g.arc(128, 170, 48, 0.42, Math.PI * 1.28); g.stroke();
      g.globalAlpha = 1;
      /* ink bamboo stems and leaves below the circle */
      const stems = [[86, 448, 270, 8], [176, 448, 296, 6], [140, 448, 336, 5]];
      stems.forEach(s => {
        const [sx, y0, y1, lw] = s;
        g.strokeStyle = "rgba(34,36,38,.78)"; g.lineWidth = lw;
        for (let y = y0; y > y1; y -= 48) {
          g.beginPath(); g.moveTo(sx + (r() - 0.5) * 5, y); g.lineTo(sx + (r() - 0.5) * 7, y - 42); g.stroke();
        }
      });
      const leaf = (x, y, ang, len, wid) => {
        g.save(); g.translate(x, y); g.rotate(ang);
        g.fillStyle = "rgba(28,30,32,.82)";
        g.beginPath(); g.moveTo(0, 0);
        g.quadraticCurveTo(len * 0.5, -wid, len, 0);
        g.quadraticCurveTo(len * 0.5, wid, 0, 0);
        g.fill(); g.restore();
      };
      [[88, 300, -0.55, 54, 9], [92, 330, 2.5, 48, 8], [176, 322, -0.45, 56, 9], [180, 352, 2.6, 46, 8],
       [142, 372, -0.62, 50, 8], [144, 396, 2.45, 44, 7], [88, 366, 0.5, 50, 8], [178, 388, 0.42, 48, 8]].forEach(l => leaf(l[0], l[1], l[2], l[3], l[4]));
      /* red seal */
      g.fillStyle = "#a53c2d"; g.fillRect(198, 412, 30, 30);
      g.strokeStyle = "rgba(246,236,220,.88)"; g.lineWidth = 2.6;
      g.strokeRect(203, 417, 8, 9); g.beginPath(); g.moveTo(203, 429); g.lineTo(211, 417); g.stroke();
      g.strokeRect(215, 426, 8, 11);
    }, { wrap: false });
  }

  /* ---------- byobu screen painting ---------- */
  const SCREEN_PALETTES = {
    gold: { bg0: "#d9b56b", bg1: "#b88e49", leaf: "#3a493b", leaf2: "#65765a", trunk: "#4b3828", mist: "rgba(246,231,196,.5)", accent: "#b64c36" },
    mist: { bg0: "#ccd4d8", bg1: "#93a3ad", leaf: "#2f4254", leaf2: "#587184", trunk: "#3a3a3c", mist: "rgba(240,244,246,.58)", accent: "#8c3a30" },
    rose: { bg0: "#e3bba4", bg1: "#bd846e", leaf: "#4b5343", leaf2: "#7d826a", trunk: "#4a352c", mist: "rgba(250,226,210,.5)", accent: "#8f3d33" }
  };
  function screenCanvas(key) {
    const p = SCREEN_PALETTES[key] || SCREEN_PALETTES.gold;
    return K.makeCanvas(2048, 1280, (g, w, h) => {
      g.scale(2, 2); w = 1024; h = 640;
      const r = rng(key === "gold" ? 11 : key === "mist" ? 23 : 37);
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, p.bg0); gr.addColorStop(1, p.bg1);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      /* leaf squares and flecks */
      for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) {
        g.fillStyle = r() > 0.5 ? "rgba(255,244,208,.08)" : "rgba(60,40,20,.06)";
        g.fillRect(x, y, 32, 32);
        g.strokeStyle = "rgba(70,50,25,.1)"; g.lineWidth = 0.8; g.strokeRect(x + 0.5, y + 0.5, 31, 31);
      }
      for (let i = 0; i < 620; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,238,190,.10)" : "rgba(88,58,22,.07)";
        const s = 2 + r() * 8;
        g.fillRect(r() * w, r() * h, s, s * (0.5 + r() * 0.8));
      }
      /* far hills */
      const hill = (base, amp, alpha) => {
        g.beginPath(); g.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) g.lineTo(x, base + Math.sin(x * 0.006 + base) * amp + Math.sin(x * 0.019) * amp * 0.4);
        g.lineTo(w, h); g.closePath();
        g.fillStyle = "rgba(40,46,44," + alpha + ")"; g.fill();
      };
      hill(400, 38, 0.22); hill(470, 26, 0.3);
      /* mist bands */
      const mist = (x, y, bw, bh) => {
        g.save(); g.fillStyle = p.mist;
        g.beginPath(); g.ellipse(x, y, bw, bh, 0, 0, TAU); g.fill(); g.restore();
      };
      mist(260, 420, 280, 34); mist(700, 360, 330, 30); mist(520, 520, 360, 30); mist(120, 300, 150, 22);
      /* pine trees */
      const pad = (x, y, s, alpha) => {
        for (let i = 0; i < 16; i++) {
          const a = r() * TAU, rad = r() * s;
          g.fillStyle = i % 3 === 0 ? p.leaf2 : p.leaf;
          g.globalAlpha = alpha * (0.6 + r() * 0.4);
          g.beginPath();
          g.ellipse(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.42, s * 0.36, s * 0.15, (r() - 0.5) * 0.6, 0, TAU);
          g.fill();
        }
        g.globalAlpha = 1;
      };
      const pine = (bx, by, tx, ty, bend, thick, pads) => {
        g.strokeStyle = p.trunk; g.lineCap = "round"; g.lineJoin = "round";
        g.lineWidth = thick;
        g.beginPath(); g.moveTo(bx, by);
        g.bezierCurveTo(bx + bend, by - (by - ty) * 0.35, tx - bend * 0.4, by - (by - ty) * 0.72, tx, ty);
        g.stroke();
        g.lineWidth = thick * 0.55;
        pads.forEach(pd => {
          g.beginPath(); g.moveTo(tx + (pd[0] - tx) * 0.4, ty + (pd[1] - ty) * 0.45);
          g.quadraticCurveTo(pd[0] * 0.6 + tx * 0.4, pd[1] - 26, pd[0], pd[1] + 12); g.stroke();
          pad(pd[0], pd[1], pd[2], 0.92);
        });
      };
      pine(330, 640, 410, 300, 70, 26, [[300, 330, 86], [430, 268, 96], [560, 318, 88], [660, 250, 74], [242, 262, 64]]);
      pine(760, 640, 720, 390, -40, 18, [[690, 400, 70], [830, 350, 78], [770, 300, 62]]);
      /* stream lines */
      g.strokeStyle = "rgba(255,248,230,.34)"; g.lineWidth = 4; g.lineCap = "round";
      for (let i = 0; i < 5; i++) {
        g.beginPath(); g.moveTo(60 + i * 24, 560 + i * 12);
        g.bezierCurveTo(260, 540 + i * 10, 520, 580 + i * 8, 880 - i * 20, 552 + i * 10);
        g.stroke();
      }
      /* seal and birds */
      g.fillStyle = p.accent; g.fillRect(930, 560, 34, 34);
      g.strokeStyle = "rgba(250,238,218,.85)"; g.lineWidth = 3; g.strokeRect(937, 567, 20, 20);
      g.strokeStyle = "rgba(40,42,44,.6)"; g.lineWidth = 3;
      [[190, 150], [240, 178], [600, 130]].forEach(b => {
        g.beginPath(); g.moveTo(b[0] - 18, b[1] + 6); g.quadraticCurveTo(b[0] - 6, b[1] - 10, b[0], b[1]);
        g.quadraticCurveTo(b[0] + 6, b[1] - 10, b[0] + 18, b[1] + 6); g.stroke();
      });
    });
  }
  function screenPanelTex(key, i) {
    const ck = "screen:" + key + ":" + i;
    if (!caches[ck]) {
      const base = cachedTex("screen:" + key, () => screenCanvas(key));
      const t = base.clone();
      t.wrapS = t.wrapT = T.ClampToEdgeWrapping;
      t.repeat.set(0.25, 1);
      t.offset.x = i * 0.25;
      t.needsUpdate = true;
      caches[ck] = t;
    }
    return caches[ck];
  }

  /* ---------- kilim rug patterns ---------- */
  const KILIM = {
    oat: { name: "Oat kilim", hex: "#dccdb2", bg: "#dccdb2", dark: "#6f5b45", cream: "#f4ebd9", accent: "#a3553e", band: "#8b9a7f", fringe: "#e8dcc6" },
    rust: { name: "Rust kilim", hex: "#b05a43", bg: "#b05a43", dark: "#5b2c25", cream: "#f0dfc6", accent: "#dba862", band: "#7a3a30", fringe: "#ecd9bd" },
    indigo: { name: "Indigo kilim", hex: "#3a5073", bg: "#3a5073", dark: "#1e2c47", cream: "#eadbc0", accent: "#b9583f", band: "#6e8b8a", fringe: "#dccdb3" },
    moss: { name: "Moss kilim", hex: "#7c8863", bg: "#7c8863", dark: "#43503a", cream: "#eee2c8", accent: "#b8694b", band: "#4f5c44", fringe: "#e4d8bc" },
    onyx: { name: "Onyx kilim", hex: "#423e3b", bg: "#423e3b", dark: "#1f1d1c", cream: "#cdbb9c", accent: "#9a7a56", band: "#62707a", fringe: "#b7a88e" }
  };
  function kilimCanvas(key) {
    const p = KILIM[key] || KILIM.oat;
    return K.makeCanvas(1280, 896, (g, w, h) => {
      g.scale(2, 2); w = 640; h = 448;
      const r = rng(53);
      g.fillStyle = p.bg; g.fillRect(0, 0, w, h);
      const dia = (cx, cy, rx, ry, col) => {
        g.fillStyle = col; g.beginPath();
        g.moveTo(cx, cy - ry); g.lineTo(cx + rx, cy); g.lineTo(cx, cy + ry); g.lineTo(cx - rx, cy);
        g.closePath(); g.fill();
      };
      /* border frame */
      g.strokeStyle = p.dark; g.lineWidth = 14; g.strokeRect(11, 11, w - 22, h - 22);
      g.strokeStyle = p.cream; g.lineWidth = 3; g.strokeRect(24, 24, w - 48, h - 48);
      g.strokeStyle = p.accent; g.lineWidth = 2; g.strokeRect(31, 31, w - 62, h - 62);
      const stripeBand = (y, bh, bg, fg, step) => {
        g.fillStyle = bg; g.fillRect(36, y, w - 72, bh);
        for (let x = 36 + step / 2; x < w - 36; x += step) dia(x, y + bh / 2, step * 0.42, bh * 0.42, fg);
        g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(36, y + bh, w - 72, 2);
        g.fillRect(36, y - 2, w - 72, 2);
      };
      const zigBand = (y, bh, bg, fg) => {
        g.fillStyle = bg; g.fillRect(36, y, w - 72, bh);
        g.fillStyle = fg; g.beginPath();
        for (let x = 36; x <= w - 36; x += 20) {
          g.moveTo(x, y + bh - 2); g.lineTo(x + 10, y + 4); g.lineTo(x + 20, y + bh - 2);
        }
        g.fill();
        g.fillStyle = "rgba(0,0,0,.1)"; g.fillRect(36, y + bh, w - 72, 2);
      };
      /* upper woven bands */
      stripeBand(42, 30, p.dark, p.cream, 26);
      g.fillStyle = p.band; g.fillRect(36, 76, w - 72, 9);
      zigBand(89, 26, p.cream, p.accent);
      stripeBand(119, 18, p.band, p.cream, 22);
      /* central field */
      const cy = 224;
      g.fillStyle = p.dark; g.fillRect(36, 143, w - 72, 162);
      g.fillStyle = p.band; g.fillRect(36, 149, w - 72, 150);
      const ladder = (cx) => {
        dia(cx, cy, 96, 72, p.dark); dia(cx, cy, 84, 61, p.cream);
        dia(cx, cy, 68, 48, p.accent); dia(cx, cy, 52, 36, p.dark);
        dia(cx, cy, 38, 26, p.cream); dia(cx, cy, 22, 15, p.band);
        dia(cx, cy, 9, 6, p.cream);
      };
      [126, 320, 514].forEach(ladder);
      [223, 417].forEach(cx => {
        dia(cx, cy, 22, 26, p.cream); dia(cx, cy, 13, 15, p.accent); dia(cx, cy, 5, 6, p.dark);
        dia(cx, cy - 56, 8, 8, p.cream); dia(cx, cy + 56, 8, 8, p.cream);
      });
      /* lower woven bands (mirrored) */
      stripeBand(311, 18, p.band, p.cream, 22);
      zigBand(333, 26, p.cream, p.accent);
      g.fillStyle = p.band; g.fillRect(36, 363, w - 72, 9);
      stripeBand(376, 30, p.dark, p.cream, 26);
      /* weave texture */
      for (let y = 0; y < h; y += 3) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.07)";
        g.fillRect(0, y, w, 1.2);
      }
      for (let i = 0; i < 1700; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)";
        g.fillRect(r() * w, r() * h, 2 + r() * 4, 1);
      }
      /* finer wool threads for close views */
      for (let x = 0; x < w; x += 6) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.045)";
        g.fillRect(x, 0, 1, h);
      }
    });
  }
  function kilimTex(key) { return cachedTex("kilim:" + key, () => kilimCanvas(key)); }
  function kilimBump(key) { return cachedBump("kilim:" + key, () => kilimCanvas(key)); }

  /* ---------- woven wall hanging patterns ---------- */
  const HANGINGS = {
    oat: { name: "Oat weave", hex: "#d6c5a6", bg: "#d6c5a6", dark: "#7c6951", accent: "#a55a43", cream: "#f1e7d4", fringe: "#dccdb2" },
    rust: { name: "Rust weave", hex: "#a9543e", bg: "#a9543e", dark: "#5c2f27", accent: "#e6c391", cream: "#f3e4cb", fringe: "#b9644a" },
    indigo: { name: "Indigo weave", hex: "#33496a", bg: "#33496a", dark: "#1f2d47", accent: "#c9a36a", cream: "#ecdfc9", fringe: "#3f5878" },
    sage: { name: "Sage weave", hex: "#7f8d72", bg: "#7f8d72", dark: "#4c5a44", accent: "#e6d6b6", cream: "#f0e8d8", fringe: "#8f9c82" },
    rose: { name: "Rose weave", hex: "#c58e86", bg: "#c58e86", dark: "#7c4f4e", accent: "#efd7b8", cream: "#f7ebe0", fringe: "#cfa09a" }
  };
  function hangingCanvas(key) {
    const p = HANGINGS[key] || HANGINGS.oat;
    return K.makeCanvas(1024, 1280, (g, w, h) => {
      g.scale(2, 2); w = 512; h = 640;
      const r = rng(67);
      g.clearRect(0, 0, w, h);
      const x0 = 46, x1 = w - 46, y0 = 26, y1 = 462;
      const dia = (cx, cy, rx, ry, col) => {
        g.fillStyle = col; g.beginPath();
        g.moveTo(cx, cy - ry); g.lineTo(cx + rx, cy); g.lineTo(cx, cy + ry); g.lineTo(cx - rx, cy);
        g.closePath(); g.fill();
      };
      /* woven body */
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, shade(p.bg, 0.08)); gr.addColorStop(1, shade(p.bg, -0.1));
      g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
      /* top and bottom hems */
      g.fillStyle = p.dark; g.fillRect(x0, y0, x1 - x0, 22);
      g.fillStyle = p.cream; g.fillRect(x0, y0 + 22, x1 - x0, 6);
      g.fillStyle = p.dark; g.fillRect(x0, y1 - 26, x1 - x0, 26);
      g.fillStyle = p.accent; g.fillRect(x0, y1 - 34, x1 - x0, 6);
      /* bands */
      g.fillStyle = p.cream; g.fillRect(x0, 62, x1 - x0, 44);
      for (let x = x0 + 26; x < x1; x += 44) dia(x, 84, 18, 17, p.accent);
      g.fillStyle = p.dark; g.fillRect(x0, 112, x1 - x0, 14);
      for (let x = x0 + 12; x < x1; x += 22) dia(x, 119, 6, 5, p.cream);
      /* centre field */
      g.fillStyle = p.dark; g.fillRect(x0, 134, x1 - x0, 250);
      g.fillStyle = p.bg; g.fillRect(x0 + 10, 144, x1 - x0 - 20, 230);
      dia(256, 259, 138, 106, p.dark); dia(256, 259, 120, 91, p.cream);
      dia(256, 259, 100, 75, p.accent); dia(256, 259, 78, 58, p.dark);
      dia(256, 259, 56, 41, p.cream); dia(256, 259, 32, 23, p.accent); dia(256, 259, 12, 9, p.dark);
      [[x0 + 44, 190], [x0 + 44, 328], [x1 - 44, 190], [x1 - 44, 328]].forEach(c => {
        dia(c[0], c[1], 18, 20, p.accent); dia(c[0], c[1], 8, 9, p.cream);
      });
      /* lower bands */
      g.fillStyle = p.dark; g.fillRect(x0, 394, x1 - x0, 14);
      for (let x = x0 + 12; x < x1; x += 22) dia(x, 401, 6, 5, p.cream);
      g.fillStyle = p.cream; g.fillRect(x0, 412, x1 - x0, 40);
      for (let x = x0 + 26; x < x1; x += 44) dia(x, 432, 18, 15, p.accent);
      /* weave texture */
      for (let y = y0; y < y1; y += 4) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)";
        g.fillRect(x0, y, x1 - x0, 1.5);
      }
      for (let x = x0; x < x1; x += 5) {
        g.fillStyle = "rgba(0,0,0,.05)"; g.fillRect(x, y0, 1, y1 - y0);
      }
      /* fringe */
      g.lineCap = "round";
      for (let x = x0 + 6, i = 0; x < x1 - 2; x += 10, i++) {
        const len = 92 + Math.floor(r() * 62);
        g.strokeStyle = i % 3 === 0 ? p.cream : i % 3 === 1 ? p.fringe : p.accent;
        g.lineWidth = 5.2;
        g.beginPath(); g.moveTo(x, y1 - 1);
        g.quadraticCurveTo(x + (r() - 0.5) * 10, y1 + len * 0.5, x + (r() - 0.5) * 16, y1 + len);
        g.stroke();
        g.fillStyle = shade(p.fringe, -0.18); g.fillRect(x - 4, y1 - 2, 8, 13);
      }
    });
  }
  function hangingTex(key) { return cachedTex("hang:" + key, () => hangingCanvas(key)); }
  function hangingBump(key) { return cachedBump("hang:" + key, () => hangingCanvas(key)); }

  /* ---------- color sets ---------- */
  const RUG_COLORS = ["oat", "rust", "indigo", "moss", "onyx"].map(k => ({ name: KILIM[k].name, hex: KILIM[k].hex, key: k, ui: KILIM[k].bg }));
  const HANGING_COLORS = ["oat", "rust", "indigo", "sage", "rose"].map(k => ({ name: HANGINGS[k].name, hex: HANGINGS[k].hex, key: k, ui: HANGINGS[k].bg }));
  const SCREEN_COLORS = [
    { name: "Gold leaf", hex: "#c9a45c", key: "gold", ui: "#c9a45c" },
    { name: "Silver mist", hex: "#a9b5bc", key: "mist", ui: "#a9b5bc" },
    { name: "Blush lacquer", hex: "#d2a28f", key: "rose", ui: "#d2a28f" }
  ];
  const COLS = {
    linen: [
      { name: "Oat linen", hex: "#b7a68a" }, { name: "Flax", hex: "#a18a66" }, { name: "Sage", hex: "#6c7a63" },
      { name: "Terracotta", hex: "#92482f" }, { name: "Indigo", hex: "#2c3f58" }, { name: "Charcoal", hex: "#37383c" }
    ],
    chair: [
      { name: "Oat", hex: "#b7a78c" }, { name: "Sage", hex: "#6f7d67" }, { name: "Rust", hex: "#8e4630" },
      { name: "Indigo", hex: "#2e415a" }, { name: "Charcoal", hex: "#393a3e" }
    ],
    zabu: [
      { name: "Indigo", hex: "#2c3f58" }, { name: "Moss", hex: "#576849" }, { name: "Clay", hex: "#914a34" },
      { name: "Mustard", hex: "#a6782f" }, { name: "Charcoal", hex: "#37383c" }
    ],
    pouf: [
      { name: "Oat", hex: "#b6a68b" }, { name: "Sage", hex: "#6d7b65" }, { name: "Rust", hex: "#8c4530" },
      { name: "Indigo", hex: "#2c3f58" }, { name: "Charcoal", hex: "#38393d" }
    ],
    lowtable: [
      { name: "Natural oak", hex: "#f0d2a6", ui: "#d2a878" }, { name: "Smoked oak", hex: "#bfa593", ui: "#9c8474" },
      { name: "Walnut", hex: "#946f56", ui: "#7d5a41" }, { name: "Ebony", hex: "#cfc4bb", ui: "#35302c", key: "lacquer" }
    ],
    teatable: [
      { name: "Walnut", hex: "#9a7155", ui: "#7f5a41" }, { name: "Oak", hex: "#efd0a4", ui: "#d2a878" },
      { name: "Black lacquer", hex: "#d4c9bf", ui: "#2f2b28", key: "lacquer" }, { name: "Cherry", hex: "#b46a4f", ui: "#8f4b33" }
    ],
    side: [
      { name: "Cream glaze", hex: "#eae2d2" }, { name: "Celadon", hex: "#9fb7a6" }, { name: "Terracotta", hex: "#b86b52" },
      { name: "Charcoal", hex: "#454749" }, { name: "Cobalt", hex: "#2f4f8a" }
    ],
    tansu: [
      { name: "Walnut", hex: "#98715a", ui: "#805b43" }, { name: "Oak", hex: "#eccb9d", ui: "#cfa273" },
      { name: "Black lacquer", hex: "#d2c8be", ui: "#2f2c29", key: "lacquer" }, { name: "Red lacquer", hex: "#a1503c", ui: "#823829", key: "lacquer" }
    ],
    shelf: [
      { name: "Oak", hex: "#f0d2a6", ui: "#d2a878" }, { name: "Walnut", hex: "#946e54", ui: "#7d5a41" },
      { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" }, { name: "Chalk", hex: "#f6efe3", ui: "#efe7da" }
    ],
    plant: [
      { name: "Terracotta", hex: "#c07a5e", ui: "#b86b52" }, { name: "Cream", hex: "#ece3d2" },
      { name: "Slate", hex: "#5d6873" }, { name: "Moss", hex: "#87967c" }
    ],
    bonsai: [
      { name: "Charcoal", hex: "#474b4f" }, { name: "Cream", hex: "#e7dfce" },
      { name: "Cobalt", hex: "#33558f" }, { name: "Clay", hex: "#b56a52" }
    ],
    ikebana: [
      { name: "Celadon", hex: "#a3bcae" }, { name: "Indigo", hex: "#31496b" }, { name: "Cream", hex: "#e9e1d1" },
      { name: "Rust", hex: "#ab5a41" }, { name: "Charcoal", hex: "#404347" }
    ],
    andon: [
      { name: "Natural oak", hex: "#f0d2a6", ui: "#d2a878" }, { name: "Walnut", hex: "#946e54", ui: "#7d5a41" },
      { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" }
    ],
    pendant: [
      { name: "Rice paper", hex: "#e6d7ba" }, { name: "Charcoal", hex: "#4a4d52", ui: "#3f4246" }, { name: "Terracotta", hex: "#9c543e" },
      { name: "Sage", hex: "#7c8c76" }, { name: "Indigo", hex: "#344863" }, { name: "Blush", hex: "#bd8c80" }
    ],
    mirror: [
      { name: "Oak", hex: "#f0d2a6", ui: "#d2a878" }, { name: "Walnut", hex: "#946e54", ui: "#7d5a41" },
      { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" }, { name: "Brass", hex: "#c79a52", ui: "#b58a45", key: "metal" }
    ],
    art: [
      { name: "Walnut", hex: "#946e54", ui: "#7d5a41" }, { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" },
      { name: "Oak", hex: "#f0d2a6", ui: "#d2a878" }, { name: "Chalk", hex: "#f6efe3", ui: "#efe7da" }
    ],
    wallshelf: [
      { name: "Oak", hex: "#f0d2a6", ui: "#d2a878" }, { name: "Walnut", hex: "#946e54", ui: "#7d5a41" },
      { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" }, { name: "Chalk", hex: "#f6efe3", ui: "#efe7da" }
    ],
    dining: [
      { name: "Oak", hex: "#efd0a4", ui: "#d2a878" }, { name: "Walnut", hex: "#946e54", ui: "#7d5a41" },
      { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" }, { name: "Cherry", hex: "#b46a4f", ui: "#8f4b33" }
    ],
    bench: [
      { name: "Oak", hex: "#efd0a4", ui: "#d2a878" }, { name: "Walnut", hex: "#946e54", ui: "#7d5a41" },
      { name: "Cedar", hex: "#d9ae7e", ui: "#b18354" }, { name: "Black lacquer", hex: "#d0c6bc", ui: "#2f2c29", key: "lacquer" }
    ],
    kotatsu: [
      { name: "Indigo quilt", hex: "#3b4f6e", ui: "#33465f" }, { name: "Madder quilt", hex: "#9a4a3a", ui: "#843c2d" },
      { name: "Moss quilt", hex: "#647553", ui: "#556446" }, { name: "Oat quilt", hex: "#c6b08a", ui: "#ad9873" },
      { name: "Charcoal quilt", hex: "#44464b", ui: "#383a3e" }
    ],
    kitchen: [
      { name: "Cream cabinet", hex: "#e8dfcf", ui: "#d9cfbe" }, { name: "Sage cabinet", hex: "#8d9c84", ui: "#7a8a71" },
      { name: "Walnut cabinet", hex: "#8f6a50", ui: "#76543c" }, { name: "Charcoal cabinet", hex: "#4a4c50", ui: "#3a3c40" }
    ],
    stove: [
      { name: "Black iron", hex: "#2c2d30", ui: "#26272a" }, { name: "Cream enamel", hex: "#ddd3c0", ui: "#c7baa4" },
      { name: "Forest enamel", hex: "#3f5346", ui: "#34463b" }, { name: "Brick red", hex: "#8a4434", ui: "#73382b" }
    ],
    irori: [
      { name: "Charred oak", hex: "#6f5846", ui: "#5b4738" }, { name: "Black lacquer", hex: "#3d3834", ui: "#2f2b28" },
      { name: "Cedar", hex: "#b98c5c", ui: "#9a7248" }, { name: "Stone grey", hex: "#7d7c77", ui: "#66655f" }
    ],
    scroll: [
      { name: "Gold brocade", hex: "#c7a05a", ui: "#b58f4d" }, { name: "Indigo brocade", hex: "#3e5674", ui: "#344962" },
      { name: "Sage brocade", hex: "#819072", ui: "#6f7e62" }, { name: "Rose brocade", hex: "#b8847a", ui: "#a37369" }
    ],
    rug: RUG_COLORS,
    hanging: HANGING_COLORS,
    screen: SCREEN_COLORS
  };
  function woodFor(col, repeat, rough) {
    const key = (col && col.key) || "wood";
    return woodMat(col.hex, repeat, key === "lacquer" ? Math.min(rough ?? 0.5, 0.34) : (rough ?? 0.56), key);
  }


  function applyWood(mat, col, repeat, rough) {
    const key = (col && col.key) || "wood";
    const r = repeat || [1.2, 1.2];
    mat.color.set(col.hex);
    mat.map = K.texFor(key, "diffuse", { repeat: r });
    mat.normalMap = K.texFor(key, "normal", { repeat: r });
    mat.roughnessMap = K.texFor(key, "rough", { repeat: r });
    mat.roughness = key === "lacquer" ? Math.min(rough ?? 0.5, 0.34) : (rough ?? 0.56);
    if (mat.normalScale) mat.normalScale.set(0.45, 0.45);
    mat.needsUpdate = true;
  }

  /* ---------- builders: seating ---------- */
  function buildSofa(col) {
    const g = new T.Group();
    const main = fabricMat(col.hex, [2, 2]);
    const seats = fabricMat(shade(col.hex, 0.05), [2, 2]);
    const arms = fabricMat(shade(col.hex, -0.05), [2, 2]);
    const accent = fabricMat(mixHex(col.hex, "#262a31", 0.36), [1.8, 1.8]);
    const cream = fabricMat("#dccfb9", [1.8, 1.8]);
    const legM = woodMat("#b18e68", [1, 1], 0.6);
    [[-0.86, 0.32], [0.86, 0.32], [-0.86, -0.3], [0.86, -0.3]].forEach(p => cyl(g, 0.026, 0.034, 0.13, 10, legM, p[0], 0.065, p[1]));
    rbox(g, 1.96, 0.17, 0.82, 0.06, main, 0, 0.24, 0.02);
    rbox(g, 1.94, 0.56, 0.17, 0.07, main, 0, 0.64, -0.36, { rx: -0.07 });
    rbox(g, 0.17, 0.4, 0.84, 0.075, arms, -0.965, 0.4, 0.02);
    rbox(g, 0.17, 0.4, 0.84, 0.075, arms, 0.965, 0.4, 0.02);
    rbox(g, 0.93, 0.19, 0.74, 0.08, seats, -0.48, 0.415, 0.06);
    rbox(g, 0.93, 0.19, 0.74, 0.08, seats, 0.48, 0.415, 0.06);
    rbox(g, 0.9, 0.44, 0.17, 0.08, seats, -0.47, 0.65, -0.235, { rx: -0.14 });
    rbox(g, 0.9, 0.44, 0.17, 0.08, seats, 0.47, 0.65, -0.235, { rx: -0.14 });
    rbox(g, 0.4, 0.38, 0.14, 0.06, cream, -0.55, 0.655, -0.06, { ry: 0.28, rz: 0.12, rx: -0.22 });
    rbox(g, 0.38, 0.36, 0.13, 0.06, accent, 0.54, 0.645, -0.07, { ry: -0.3, rz: -0.14, rx: -0.24 });
    /* folded throw on the right seat, draping over the front edge */
    rbox(g, 0.5, 0.035, 0.7, 0.015, cream, 0.58, 0.525, 0.08, { ry: 0.04 });
    rbox(g, 0.5, 0.3, 0.035, 0.015, cream, 0.6, 0.37, 0.452, { ry: 0.02 });
    const mainMats = [main, seats, arms];
    const onColor = (mats, c) => {
      const base = c.hex;
      mats[0].color.set(base); mats[1].color.set(shade(base, 0.05)); mats[2].color.set(shade(base, -0.05));
      accent.color.set(mixHex(base, "#262a31", 0.36));
    };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildLounge(col) {
    const g = new T.Group();
    const frame = woodMat("#e2bd8c", [1, 1], 0.52);
    const cushion = fabricMat(col.hex, [1.6, 1.6]);
    const cushion2 = fabricMat(shade(col.hex, 0.05), [1.6, 1.6]);
    [-1, 1].forEach(s => {
      const x = s * 0.32;
      tube(g, frame, [x, 0, 0.34], [x, 0.62, 0.27], 0.024, 0.022, 8);
      tube(g, frame, [x, 0, -0.36], [x, 0.72, -0.42], 0.026, 0.022, 8);
      tube(g, frame, [x, 0.62, 0.27], [x, 0.72, -0.42], 0.022, 0.022, 8);
      tube(g, frame, [x, 0.25, 0.31], [x, 0.25, -0.37], 0.02, 0.02, 8);
      tube(g, frame, [x, 0.365, 0.31], [x, 0.365, -0.37], 0.018, 0.018, 8);
    });
    tube(g, frame, [-0.32, 0.25, -0.37], [0.32, 0.25, -0.37], 0.02, 0.02, 8);
    tube(g, frame, [-0.32, 0.365, 0.31], [0.32, 0.365, 0.31], 0.02, 0.02, 8);
    tube(g, frame, [-0.32, 0.58, -0.4], [0.32, 0.58, -0.4], 0.02, 0.02, 8);
    rbox(g, 0.59, 0.14, 0.6, 0.06, cushion, 0, 0.425, 0.01, { rx: 0.05 });
    rbox(g, 0.59, 0.42, 0.14, 0.065, cushion2, 0, 0.57, -0.26, { rx: -0.18 });
    rbox(g, 0.4, 0.26, 0.11, 0.05, cushion, 0, 0.62, -0.14, { rx: -0.18, rz: 0.05 });
    const mainMats = [cushion, cushion2];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); mats[1].color.set(shade(c.hex, 0.05)); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildZabuton(col) {
    const g = new T.Group();
    const m = fabricMat(col.hex, [1.2, 1.2]);
    const m2 = fabricMat(shade(col.hex, -0.05), [1.2, 1.2]);
    const thread = std({ color: shade(col.hex, 0.32), roughness: 0.9, envMapIntensity: 0.25 });
    [-1, 1].forEach((s, i) => {
      const x = s * 0.36;
      rbox(g, 0.6, 0.115, 0.6, 0.055, i === 0 ? m : m2, x, 0.062, 0);
      rbox(g, 0.612, 0.024, 0.612, 0.01, thread, x, 0.03, 0);
      cyl(g, 0.022, 0.026, 0.02, 10, thread, x, 0.123, 0);
      [[-0.27, -0.27], [0.27, -0.27], [-0.27, 0.27], [0.27, 0.27]].forEach(c => {
        rbox(g, 0.04, 0.04, 0.04, 0.014, thread, x + c[0] + Math.sign(c[0]) * 0.025, 0.03, c[1] + Math.sign(c[1]) * 0.025);
      });
    });
    const mainMats = [m, m2, thread];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); mats[1].color.set(shade(c.hex, -0.05)); mats[2].color.set(shade(c.hex, 0.32)); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildPouf(col) {
    const g = new T.Group();
    const rattan = rattanMat(4, 2, "#e9c794");
    const trim = woodMat("#c9a06b", [1, 1], 0.6);
    const cushion = fabricMat(col.hex, [1.5, 1.5]);
    cyl(g, 0.3, 0.335, 0.38, 26, rattan, 0, 0.21, 0);
    torus(g, 0.325, 0.022, trim, 0, 0.028, 0, { rx: Math.PI / 2, ts: 30 });
    torus(g, 0.302, 0.024, trim, 0, 0.4, 0, { rx: Math.PI / 2, ts: 30 });
    cyl(g, 0.29, 0.3, 0.1, 26, cushion, 0, 0.45, 0);
    torus(g, 0.255, 0.042, cushion, 0, 0.5, 0, { rx: Math.PI / 2, rs: 10, ts: 30 });
    cyl(g, 0.025, 0.03, 0.014, 12, std({ color: shade(col.hex, -0.2), roughness: 0.85 }), 0, 0.512, 0);
    const mainMats = [cushion];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* ---------- builders: tables ---------- */
  function buildLowtable(col) {
    const g = new T.Group();
    const REP = [1.3, 1];
    const wood = woodFor(col, REP, 0.55);
    rbox(g, 1.24, 0.055, 0.7, 0.022, wood, 0, 0.375, 0);
    box(g, 1.08, 0.055, 0.56, wood, 0, 0.335, 0);
    [[-0.52, -0.27], [0.52, -0.27], [-0.52, 0.27], [0.52, 0.27]].forEach(p => rbox(g, 0.06, 0.33, 0.06, 0.014, wood, p[0], 0.165, p[1]));
    tube(g, wood, [-0.52, 0.12, -0.27], [0.52, 0.12, -0.27], 0.014, 0.014, 6);
    tube(g, wood, [-0.52, 0.12, 0.27], [0.52, 0.12, 0.27], 0.014, 0.014, 6);
    /* tea tray and cast-iron pot */
    const lacquer = K.mat({ color: "#2c2927", roughness: 0.32, metalness: 0.04, envMapIntensity: 0.9 });
    rbox(g, 0.42, 0.018, 0.26, 0.012, lacquer, 0.18, 0.412, 0.02);
    const iron = metalMat("#2b2d30", 0.5, 0.6);
    const potG = grp(g, 0.09, 0.42, 0.0);
    sph(potG, 0.08, iron, 0, 0.072, 0, { sy: 0.82, seg: 16 });
    cyl(potG, 0.055, 0.062, 0.02, 14, iron, 0, 0.136, 0);
    sph(potG, 0.014, iron, 0, 0.152, 0, { seg: 8 });
    tube(potG, iron, [0.062, 0.072, 0], [0.13, 0.12, 0], 0.022, 0.011, 8);
    torus(potG, 0.07, 0.008, iron, 0, 0.148, 0, { arc: Math.PI, ts: 18 });
    const clay = ceramicMat("#e7ddca", 0.3, [1, 1]);
    const tea = K.mat({ color: "#8a5a2a", roughness: 0.2, envMapIntensity: 0.6 });
    [[0.25, 0.075], [0.31, -0.03]].forEach(c => {
      cyl(g, 0.042, 0.03, 0.06, 14, clay, c[0], 0.451, c[1]);
      cyl(g, 0.035, 0.035, 0.004, 14, tea, c[0], 0.483, c[1]);
    });
    const mainMats = [wood];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.55);
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildTeatable(col) {
    const g = new T.Group();
    const REP = [1.1, 1.1];
    const wood = woodFor(col, REP, 0.5);
    cyl(g, 0.46, 0.46, 0.045, 34, wood, 0, 0.515, 0);
    torus(g, 0.448, 0.022, wood, 0, 0.515, 0, { rx: Math.PI / 2, ts: 38 });
    lathe(g, [[0.27, 0], [0.27, 0.035], [0.17, 0.06], [0.085, 0.12], [0.07, 0.3], [0.085, 0.44], [0.15, 0.49], [0.2, 0.495]], 28, wood, 0, 0, 0);
    torus(g, 0.255, 0.022, wood, 0, 0.035, 0, { rx: Math.PI / 2, ts: 30 });
    /* celadon bowl with fruit */
    const bowl = K.pbr("plaster", { color: "#9fb7a6", repeat: [1, 1], roughness: 0.26, normalScale: 0.12, envMapIntensity: 0.9, side: "double" });
    lathe(g, [[0.05, 0], [0.1, 0.018], [0.142, 0.07], [0.15, 0.085]], 22, bowl, 0.06, 0.538, 0.03);
    sph(g, 0.036, std({ color: "#da8f3d", roughness: 0.55, envMapIntensity: 0.5 }), 0.02, 0.605, 0.04, { seg: 12 });
    sph(g, 0.034, std({ color: "#cbb04a", roughness: 0.55, envMapIntensity: 0.5 }), 0.09, 0.6, 0.0, { seg: 12 });
    sph(g, 0.032, std({ color: "#c47a35", roughness: 0.55, envMapIntensity: 0.5 }), 0.07, 0.605, 0.085, { seg: 12 });
    /* small stack of books */
    rbox(g, 0.22, 0.03, 0.16, 0.008, K.mat({ color: "#3e4c61", roughness: 0.75 }), -0.2, 0.553, 0.06, { ry: 0.32 });
    rbox(g, 0.2, 0.028, 0.145, 0.008, K.mat({ color: "#e6dcc6", roughness: 0.8 }), -0.2, 0.583, 0.06, { ry: 0.12 });
    const mainMats = [wood];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.5);
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildSidetable(col) {
    const g = new T.Group();
    const glaze = ceramicMat(col.hex, 0.26, [1.4, 1.2]);
    const topGlaze = ceramicMat(shade(col.hex, 0.14), 0.22, [1, 1]);
    lathe(g, [[0, 0], [0.24, 0], [0.255, 0.015], [0.29, 0.16], [0.3, 0.24], [0.29, 0.33], [0.255, 0.455], [0.24, 0.47], [0, 0.47]], 32, glaze, 0, 0, 0);
    [0.05, 0.235, 0.42].forEach(y => torus(g, y === 0.235 ? 0.298 : 0.28, 0.011, glaze, 0, y, 0, { rx: Math.PI / 2, ts: 34 }));
    cyl(g, 0.226, 0.226, 0.012, 30, topGlaze, 0, 0.478, 0);
    rbox(g, 0.24, 0.034, 0.17, 0.01, K.mat({ color: "#33465e", roughness: 0.72 }), 0, 0.5, 0, { ry: 0.25 });
    rbox(g, 0.2, 0.03, 0.15, 0.01, K.mat({ color: "#e6dcc6", roughness: 0.8 }), 0.0, 0.531, 0, { ry: -0.12 });
    cyl(g, 0.036, 0.028, 0.055, 14, ceramicMat("#e9e1d1", 0.3, [1, 1]), 0.03, 0.574, 0.01);
    const mainMats = [glaze, topGlaze];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); mats[1].color.set(shade(c.hex, 0.14)); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* ---------- builders: storage ---------- */
  function buildTansu(col) {
    const g = new T.Group();
    const REP = [1.3, 1];
    const REP2 = [1.2, 0.8];
    const wood = woodFor(col, REP, 0.5);
    const darkCol = { hex: shade(col.hex, -0.08), key: col.key };
    const wood2 = woodFor(darkCol, REP2, 0.52);
    const iron = metalMat("#2d2f33", 0.42, 0.68);
    box(g, 1.16, 0.1, 0.38, wood2, 0, 0.05, 0);
    rbox(g, 1.3, 0.8, 0.46, 0.02, wood, 0, 0.5, 0);
    rbox(g, 1.36, 0.05, 0.5, 0.018, wood, 0, 0.925, 0);
    const rows = [
      { y: 0.815, h: 0.12, wide: false }, { y: 0.675, h: 0.14, wide: false },
      { y: 0.525, h: 0.14, wide: true }, { y: 0.37, h: 0.15, wide: false }, { y: 0.21, h: 0.15, wide: true }
    ];
    rows.forEach((row, ri) => {
      const list = row.wide ? [{ x: 0, w: 1.18 }] : [{ x: -0.305, w: 0.58 }, { x: 0.305, w: 0.58 }];
      list.forEach(d => {
        const face = ri % 2 === 0 ? wood : wood2;
        rbox(g, d.w, row.h, 0.03, 0.012, face, d.x, row.y, 0.238);
        const pulls = row.wide ? [-0.3, 0.3] : [0];
        pulls.forEach(px => {
          rbox(g, 0.065, 0.055, 0.012, 0.006, iron, d.x + px, row.y + 0.018, 0.258, { cast: false });
          torus(g, 0.032, 0.0075, iron, d.x + px, row.y - 0.006, 0.268, { ts: 16, rs: 6, cast: false });
        });
      });
    });
    /* top: bud vase with a sprig, and two books */
    const glaze = K.pbr("plaster", { color: "#8ea99b", repeat: [1, 1], roughness: 0.24, normalScale: 0.12, envMapIntensity: 0.9 });
    lathe(g, [[0.05, 0], [0.085, 0.04], [0.092, 0.13], [0.06, 0.22], [0.044, 0.27], [0.052, 0.29]], 18, glaze, -0.4, 0.95, 0.02);
    const twig = K.mat({ color: "#5f4a38", roughness: 0.85 });
    tube(g, twig, [-0.4, 1.2, 0.02], [-0.46, 1.42, 0.0], 0.008, 0.004, 5);
    tube(g, twig, [-0.42, 1.3, 0.01], [-0.33, 1.45, -0.04], 0.006, 0.003, 5);
    const sprig = foliageMat(["#7c8a63", "#93a178", "#68785a", "#a7b38e"], 83, 60, 100, { min: 9, max: 17 });
    addCards(g, sprig, [{ x: -0.46, y: 1.43, z: 0.0, size: 0.24, spread: 0.1, count: 2 }, { x: -0.33, y: 1.46, z: -0.04, size: 0.22, spread: 0.1, count: 2 }], 9);
    rbox(g, 0.27, 0.035, 0.19, 0.008, K.mat({ color: "#34455c", roughness: 0.75 }), 0.36, 0.968, 0.02, { ry: -0.2 });
    rbox(g, 0.23, 0.03, 0.165, 0.008, K.mat({ color: "#e6dcc6", roughness: 0.8 }), 0.37, 1.001, 0.02, { ry: 0.08 });
    const mainMats = [wood, wood2];
    const onColor = (mats, c) => {
      applyWood(mats[0], c, REP, 0.5);
      applyWood(mats[1], { hex: shade(c.hex, -0.08), key: c.key }, REP2, 0.52);
    };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildShelf(col) {
    const g = new T.Group();
    const REP = [1.2, 1];
    const wood = woodFor(col, REP, 0.55);
    const darkCol = { hex: shade(col.hex, -0.09), key: col.key };
    const wood2 = woodFor(darkCol, [1, 1], 0.6);
    [[-0.6, -0.145], [0.6, -0.145], [-0.6, 0.145], [0.6, 0.145]].forEach(p => rbox(g, 0.05, 1.44, 0.05, 0.012, wood, p[0], 0.74, p[1]));
    rbox(g, 1.16, 1.4, 0.022, 0.008, wood2, 0, 0.75, -0.165);
    [0.22, 0.58, 0.94, 1.28].forEach(y => rbox(g, 1.17, 0.035, 0.32, 0.008, wood, 0, y, 0));
    rbox(g, 1.28, 0.05, 0.4, 0.014, wood, 0, 1.49, 0);
    const bookCols = ["#3f5068", "#a65a43", "#d9c9a8", "#4f5e4c", "#7a5a41", "#b08b4a", "#6c7a88"];
    const bookMat = c => K.mat({ color: c, roughness: 0.78 });
    /* bottom shelf: basket + flat book stack */
    const basket = rattanMat(3, 1.3, "#dcb37c");
    rbox(g, 0.44, 0.25, 0.28, 0.04, basket, -0.3, 0.365, 0.01);
    rbox(g, 0.47, 0.045, 0.3, 0.02, rattanMat(3, 0.5, "#c99e68"), -0.3, 0.495, 0.01);
    rbox(g, 0.12, 0.06, 0.015, 0.006, woodMat("#8c6a48", [0.4, 0.4], 0.7), -0.3, 0.4, 0.155, { cast: false });
    [[0.3, 0.255, 0.28, 0.21, -0.1, 0], [0.31, 0.29, 0.25, 0.185, 0.14, 1], [0.29, 0.322, 0.23, 0.17, -0.04, 2]].forEach(b => {
      rbox(g, b[2], 0.034, b[3], 0.008, bookMat(bookCols[b[5]]), b[0], b[1], 0.01, { ry: b[4] });
    });
    /* second shelf: upright books + vase */
    let bx = -0.47;
    [[0.048, 0.27, 0], [0.036, 0.24, 1], [0.056, 0.3, 4], [0.04, 0.25, 2], [0.05, 0.28, 3], [0.042, 0.23, 5]].forEach(b => {
      rbox(g, b[0], b[1], 0.19, 0.006, bookMat(bookCols[b[2]]), bx + b[0] / 2, 0.598 + b[1] / 2, 0.02);
      bx += b[0] + 0.004;
    });
    const celadon = ceramicMat("#93aa9c", 0.28, [1, 1]);
    lathe(g, [[0.04, 0], [0.075, 0.04], [0.09, 0.11], [0.07, 0.18], [0.038, 0.24], [0.048, 0.26]], 18, celadon, 0.34, 0.598, 0.02);
    /* third shelf: small plant + books + bowl */
    const pot = ceramicMat("#ece3d2", 0.7, [1, 1]);
    cyl(g, 0.085, 0.065, 0.12, 16, pot, 0.3, 1.018, 0.02);
    cyl(g, 0.07, 0.07, 0.012, 16, K.mat({ color: "#3a2c20", roughness: 1 }), 0.3, 1.078, 0.02, { cast: false });
    const sprig = foliageMat(["#6f8258", "#85986b", "#5d7049", "#99aa7e"], 71, 75, 100, { min: 9, max: 19 });
    addCards(g, sprig, [{ x: 0.3, y: 1.2, z: 0.02, size: 0.32, spread: 0.18, count: 3 }, { x: 0.22, y: 1.14, z: 0.06, size: 0.24, spread: 0.12, count: 2 }, { x: 0.38, y: 1.13, z: -0.02, size: 0.22, spread: 0.12, count: 2 }], 13);
    rbox(g, 0.32, 0.036, 0.22, 0.009, bookMat(bookCols[6]), -0.3, 0.978, 0.02, { ry: 0.1 });
    rbox(g, 0.28, 0.032, 0.2, 0.009, bookMat(bookCols[1]), -0.29, 1.012, 0.02, { ry: -0.08 });
    const bowlB = ceramicMat("#b86b52", 0.34, [1, 1]);
    cyl(g, 0.1, 0.06, 0.06, 18, bowlB, 0.02, 0.988, 0.02);
    /* top shelf: wooden box + leaning books */
    cyl(g, 0.125, 0.125, 0.055, 22, wood2, 0.33, 1.325, 0.02);
    cyl(g, 0.132, 0.132, 0.016, 22, wood, 0.33, 1.36, 0.02);
    rbox(g, 0.05, 0.25, 0.18, 0.007, bookMat(bookCols[3]), -0.36, 1.425, 0.02, { rz: -0.16 });
    rbox(g, 0.045, 0.23, 0.17, 0.007, bookMat(bookCols[2]), -0.29, 1.415, 0.02, { rz: 0.03 });
    rbox(g, 0.04, 0.22, 0.16, 0.007, bookMat(bookCols[0]), -0.23, 1.408, 0.04, { rz: 0.12 });
    /* trailing plant on top */
    cyl(g, 0.08, 0.062, 0.11, 16, ceramicMat("#dfd2bc", 0.7, [1, 1]), -0.05, 1.57, 0.0);
    const trail = foliageMat(["#5f7a53", "#7a9569", "#8ea77c", "#4c6645"], 97, 85, 102, { min: 8, max: 18 });
    addCards(g, trail, [{ x: -0.05, y: 1.68, z: 0.0, size: 0.26, spread: 0.14, count: 2 }, { x: 0.04, y: 1.6, z: 0.11, size: 0.24, spread: 0.12, count: 2 }, { x: -0.14, y: 1.56, z: 0.11, size: 0.22, spread: 0.12, count: 2 }], 19);
    const mainMats = [wood, wood2];
    const onColor = (mats, c) => {
      applyWood(mats[0], c, REP, 0.55);
      applyWood(mats[1], { hex: shade(c.hex, -0.09), key: c.key }, [1, 1], 0.6);
    };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* ---------- builders: greenery and ceramics ---------- */
  function buildPlant(col) {
    const g = new T.Group();
    const potMat = K.pbr("plaster", { color: col.hex, repeat: [1.4, 1], roughness: 0.82, normalScale: 0.3, envMapIntensity: 0.32 });
    const soil = K.mat({ color: "#3a2c20", roughness: 1 });
    const bark = K.pbr("plank", { color: "#b6a18b", repeat: [1, 2], roughness: 0.9, normalScale: 0.5, envMapIntensity: 0.25, rotation: Math.PI / 2 });
    cyl(g, 0.25, 0.275, 0.035, 22, potMat, 0, 0.018, 0);
    lathe(g, [[0.19, 0.03], [0.25, 0.09], [0.285, 0.3], [0.295, 0.39], [0.32, 0.4], [0.32, 0.428], [0, 0.428]], 26, potMat, 0, 0, 0);
    cyl(g, 0.283, 0.283, 0.02, 22, soil, 0, 0.432, 0);
    tube(g, bark, [0, 0.43, 0], [0.04, 0.72, 0.02], 0.05, 0.04, 8);
    tube(g, bark, [0.04, 0.72, 0.02], [-0.02, 0.98, 0], 0.04, 0.032, 8);
    tube(g, bark, [-0.02, 0.98, 0], [0.03, 1.2, -0.02], 0.032, 0.02, 8);
    tube(g, bark, [0.02, 0.92, 0.01], [0.22, 1.12, 0.08], 0.028, 0.016, 7);
    tube(g, bark, [0.22, 1.12, 0.08], [0.36, 1.28, 0.04], 0.016, 0.008, 6);
    tube(g, bark, [-0.01, 0.98, 0], [-0.2, 1.18, -0.06], 0.028, 0.016, 7);
    tube(g, bark, [-0.2, 1.18, -0.06], [-0.35, 1.34, -0.02], 0.016, 0.008, 6);
    tube(g, bark, [0.03, 1.14, -0.02], [0.1, 1.4, -0.08], 0.022, 0.012, 7);
    tube(g, bark, [0.1, 1.4, -0.08], [0.06, 1.58, -0.04], 0.012, 0.006, 6);
    tube(g, bark, [0.02, 0.98, 0], [-0.06, 1.22, 0.16], 0.022, 0.012, 7);
    tube(g, bark, [-0.06, 1.22, 0.16], [-0.16, 1.42, 0.24], 0.012, 0.006, 6);
    tube(g, bark, [0.24, 1.14, 0.06], [0.3, 1.4, 0.16], 0.014, 0.007, 6);
    const leaf = foliageMat(["#7c8a63", "#93a178", "#68785a", "#a7b38e", "#5e6e50"], 31, 150, 104, { min: 9, max: 20 });
    addCards(g, leaf, [
      { x: 0.36, y: 1.29, z: 0.04, size: 0.62, spread: 0.34, count: 3 },
      { x: -0.35, y: 1.35, z: -0.02, size: 0.66, spread: 0.36, count: 3 },
      { x: 0.06, y: 1.59, z: -0.04, size: 0.62, spread: 0.34, count: 3 },
      { x: -0.16, y: 1.43, z: 0.24, size: 0.58, spread: 0.32, count: 3 },
      { x: 0.3, y: 1.42, z: 0.16, size: 0.56, spread: 0.3, count: 2 },
      { x: 0, y: 1.2, z: 0, size: 0.6, spread: 0.4, count: 2 },
      { x: -0.12, y: 1.08, z: -0.18, size: 0.5, spread: 0.3, count: 2 }
    ], 37);
    const mainMats = [potMat];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildBonsai(col) {
    const g = new T.Group();
    const potMat = ceramicMat(col.hex, 0.34, [1, 1]);
    const soil = K.mat({ color: "#3a2c20", roughness: 1 });
    const bark = K.pbr("plank", { color: "#9b8572", repeat: [1, 1], roughness: 0.9, normalScale: 0.5, envMapIntensity: 0.25 });
    [[-0.2, -0.13], [0.2, -0.13], [-0.2, 0.13], [0.2, 0.13]].forEach(p => rbox(g, 0.07, 0.035, 0.05, 0.01, potMat, p[0], 0.018, p[1]));
    rbox(g, 0.52, 0.11, 0.36, 0.02, potMat, 0, 0.085, 0);
    rbox(g, 0.56, 0.036, 0.4, 0.015, potMat, 0, 0.143, 0);
    rbox(g, 0.47, 0.03, 0.31, 0.01, soil, 0, 0.16, 0);
    tube(g, bark, [0.02, 0.16, 0], [-0.07, 0.3, 0.03], 0.05, 0.036, 8);
    tube(g, bark, [-0.07, 0.3, 0.03], [0.03, 0.44, 0], 0.036, 0.028, 8);
    tube(g, bark, [0.03, 0.44, 0], [-0.02, 0.58, -0.02], 0.028, 0.016, 7);
    tube(g, bark, [-0.05, 0.3, 0.03], [-0.22, 0.4, 0.06], 0.03, 0.016, 7);
    tube(g, bark, [-0.22, 0.4, 0.06], [-0.35, 0.48, 0.04], 0.016, 0.008, 6);
    tube(g, bark, [0.02, 0.42, 0], [0.2, 0.5, 0.06], 0.026, 0.014, 7);
    tube(g, bark, [0.2, 0.5, 0.06], [0.35, 0.57, 0.04], 0.014, 0.007, 6);
    tube(g, bark, [0, 0.5, -0.01], [-0.04, 0.62, 0.05], 0.02, 0.011, 6);
    tube(g, bark, [-0.04, 0.62, 0.05], [0.05, 0.73, 0.02], 0.011, 0.006, 6);
    tube(g, bark, [0, 0.38, 0], [0, 0.48, -0.2], 0.024, 0.013, 7);
    tube(g, bark, [0, 0.48, -0.2], [-0.06, 0.57, -0.33], 0.013, 0.007, 6);
    const leaf = foliageMat(["#b5452f", "#cf6a33", "#dd9440", "#9c3a2b", "#c87a3a", "#6f824c"], 61, 150, 104, { min: 9, max: 20 });
    addCards(g, leaf, [
      { x: -0.33, y: 0.52, z: 0.04, size: 0.36, spread: 0.16, count: 3 },
      { x: 0.33, y: 0.6, z: 0.04, size: 0.38, spread: 0.17, count: 3 },
      { x: 0.04, y: 0.77, z: 0.02, size: 0.36, spread: 0.16, count: 3 },
      { x: 0.18, y: 0.52, z: -0.24, size: 0.34, spread: 0.15, count: 2 },
      { x: -0.06, y: 0.6, z: -0.33, size: 0.34, spread: 0.16, count: 3 },
      { x: -0.14, y: 0.42, z: 0.15, size: 0.28, spread: 0.13, count: 2 },
      { x: 0.42, y: 0.43, z: -0.06, size: 0.26, spread: 0.12, count: 2 }
    ], 41);
    const mainMats = [potMat];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildIkebana(col) {
    const g = new T.Group();
    const glaze = K.pbr("plaster", { color: col.hex, repeat: [1.2, 1.6], roughness: 0.24, normalScale: 0.14, envMapIntensity: 0.95 });
    lathe(g, [[0.115, 0], [0.16, 0.03], [0.195, 0.2], [0.18, 0.38], [0.105, 0.5], [0.082, 0.57], [0.105, 0.61], [0.098, 0.622], [0, 0.622]], 28, glaze, 0, 0, 0);
    [0.2, 0.31].forEach(y => torus(g, y === 0.2 ? 0.196 : 0.187, 0.008, glaze, 0, y, 0, { rx: Math.PI / 2, ts: 30 }));
    torus(g, 0.088, 0.013, glaze, 0, 0.572, 0, { rx: Math.PI / 2, ts: 24 });
    const twig = K.mat({ color: "#4b3b2f", roughness: 0.86, envMapIntensity: 0.3 });
    tube(g, twig, [0, 0.56, 0], [-0.12, 0.95, 0.02], 0.02, 0.013, 6);
    tube(g, twig, [-0.12, 0.95, 0.02], [-0.28, 1.28, 0], 0.013, 0.007, 6);
    tube(g, twig, [-0.28, 1.28, 0], [-0.37, 1.47, 0.02], 0.007, 0.003, 5);
    tube(g, twig, [-0.2, 1.13, 0.01], [-0.43, 1.24, 0.1], 0.007, 0.003, 5);
    tube(g, twig, [0, 0.56, 0], [0.1, 0.9, -0.03], 0.017, 0.011, 6);
    tube(g, twig, [0.1, 0.9, -0.03], [0.26, 1.16, -0.06], 0.011, 0.006, 6);
    tube(g, twig, [0.26, 1.16, -0.06], [0.41, 1.31, -0.08], 0.006, 0.003, 5);
    tube(g, twig, [0.18, 1.05, -0.045], [0.25, 1.27, -0.14], 0.006, 0.003, 5);
    tube(g, twig, [0, 0.58, 0.02], [0.02, 0.96, 0.12], 0.015, 0.008, 6);
    tube(g, twig, [0.02, 0.96, 0.12], [-0.04, 1.26, 0.2], 0.008, 0.004, 5);
    tube(g, twig, [0.01, 0.9, 0.1], [0.18, 1.1, 0.2], 0.007, 0.003, 5);
    const bloom = foliageMat(["#e9b7b9", "#f4d6d2", "#d78e98", "#f7ebe1", "#7f9466", "#617a55"], 43, 95, 96, { min: 6, max: 15 });
    addCards(g, bloom, [
      { x: -0.37, y: 1.47, z: 0.02, size: 0.34, spread: 0.16, count: 3 },
      { x: -0.43, y: 1.24, z: 0.1, size: 0.3, spread: 0.14, count: 2 },
      { x: -0.26, y: 1.3, z: 0, size: 0.28, spread: 0.14, count: 2 },
      { x: 0.41, y: 1.31, z: -0.08, size: 0.34, spread: 0.16, count: 3 },
      { x: 0.25, y: 1.27, z: -0.14, size: 0.3, spread: 0.14, count: 2 },
      { x: -0.04, y: 1.26, z: 0.2, size: 0.32, spread: 0.15, count: 3 },
      { x: 0.18, y: 1.1, z: 0.2, size: 0.28, spread: 0.13, count: 2 }
    ], 47);
    const mainMats = [glaze];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* ---------- builders: lighting ---------- */
  function buildAndon(col) {
    const g = new T.Group();
    const REP = [1, 1];
    const frame = woodFor(col, REP, 0.55);
    const shade = paperMat("#f3e7cf", [1.5, 2.4], 1.0);
    [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].forEach(p => rbox(g, 0.036, 1.12, 0.036, 0.01, frame, p[0], 0.56, p[1]));
    [0.36, 1.04].forEach(y => {
      rbox(g, 0.42, 0.03, 0.03, 0.008, frame, 0, y, 0.19);
      rbox(g, 0.42, 0.03, 0.03, 0.008, frame, 0, y, -0.19);
      rbox(g, 0.03, 0.03, 0.42, 0.008, frame, 0.19, y, 0);
      rbox(g, 0.03, 0.03, 0.42, 0.008, frame, -0.19, y, 0);
    });
    [0.58, 0.82].forEach(y => {
      rbox(g, 0.37, 0.014, 0.012, 0.004, frame, 0, y, 0.19, { cast: false });
      rbox(g, 0.37, 0.014, 0.012, 0.004, frame, 0, y, -0.19, { cast: false });
      rbox(g, 0.012, 0.014, 0.37, 0.004, frame, 0.19, y, 0, { cast: false });
      rbox(g, 0.012, 0.014, 0.37, 0.004, frame, -0.19, y, 0, { cast: false });
    });
    rbox(g, 0.47, 0.035, 0.47, 0.01, frame, 0, 1.135, 0);
    rbox(g, 0.3, 0.022, 0.3, 0.008, frame, 0, 1.16, 0);
    rbox(g, 0.365, 0.64, 0.365, 0.03, shade, 0, 0.7, 0);
    rbox(g, 0.3, 0.02, 0.3, 0.008, frame, 0, 1.184, 0);
    const mainMats = [frame];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.55);
    const lamp = { base: 1.35, emissive: 1.05, distance: 6.5, y: 0.74, color: "#ffb45f", mats: [shade] };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor, lamp };
  }

  function buildPendant(col) {
    const g = new T.Group();
    const shade = paperMat(col.hex, [2.4, 1.1], 1.0);
    shade.side = T.DoubleSide; shade.needsUpdate = true;
    const frame = woodMat("#6b5645", [1, 1], 0.6);
    const cord = K.mat({ color: "#2c2a28", roughness: 0.7 });
    const profile = [[0.035, 1.86], [0.13, 1.875], [0.25, 1.93], [0.34, 2.02], [0.375, 2.14], [0.35, 2.26], [0.27, 2.35], [0.17, 2.4], [0.06, 2.42]];
    lathe(g, profile, 32, shade, 0, 0, 0);
    [[0.255, 1.93], [0.344, 2.02], [0.379, 2.14], [0.354, 2.26], [0.274, 2.35], [0.174, 2.4]].forEach(rp => {
      torus(g, rp[0], 0.0075, frame, 0, rp[1], 0, { rx: Math.PI / 2, ts: 32, rs: 6 });
    });
    cyl(g, 0.06, 0.075, 0.035, 16, frame, 0, 2.43, 0);
    cyl(g, 0.009, 0.009, 0.42, 8, cord, 0, 2.635, 0, { cast: false });
    cyl(g, 0.07, 0.08, 0.03, 16, frame, 0, 2.845, 0, { cast: false });
    const mainMats = [shade];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    const lamp = { base: 1.55, emissive: 1.1, distance: 7, y: 2.02, color: "#ffbf78", mats: [shade] };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor, lamp };
  }

  /* ---------- builders: rugs and screens ---------- */
  function buildRug(col) {
    const g = new T.Group();
    const key = (col && col.key) || "oat";
    const pal = KILIM[key] || KILIM.oat;
    const mat = std({ map: kilimTex(key), bumpMap: kilimBump(key), bumpScale: 0.012, roughness: 0.95, envMapIntensity: 0.16 });
    const fringeMat = std({ color: pal.fringe, roughness: 0.95, envMapIntensity: 0.12 });
    box(g, 2.4, 0.014, 1.66, mat, 0, 0.008, 0, { cast: false });
    for (let s = -1; s <= 1; s += 2) {
      for (let z = -0.78; z <= 0.781; z += 0.078) {
        box(g, 0.085, 0.006, 0.032, fringeMat, s * 1.235, 0.0045, z, { cast: false });
      }
    }
    const mainMats = [mat, fringeMat];
    const onColor = (mats, c) => {
      const k = (c && c.key) || "oat";
      const p = KILIM[k] || KILIM.oat;
      mats[0].map = kilimTex(k); mats[0].bumpMap = kilimBump(k); mats[0].needsUpdate = true;
      mats[1].color.set(p.fringe);
    };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildScreen(col) {
    const g = new T.Group();
    const key = (col && col.key) || "gold";
    const lacquer = K.mat({ color: "#221f1e", roughness: 0.3, metalness: 0.05, envMapIntensity: 0.9 });
    const gold = metalMat("#b58d4d", 0.42, 0.45);
    const panelMats = [];
    const ang = 0.4, pw = 0.62, ph = 1.6;
    for (let i = 0; i < 4; i++) {
      const pg = grp(g, (i - 1.5) * pw * Math.cos(ang), 0, 0);
      pg.rotation.y = (i % 2 === 0 ? 1 : -1) * ang;
      const pm = std({ map: screenPanelTex(key, i), roughness: 0.5, metalness: 0.16, envMapIntensity: 0.75, side: "double" });
      panelMats.push(pm);
      plane(pg, pw - 0.034, 1.45, pm, 0, 0.825, 0.006, { receive: false, cast: true });
      /* lacquer frame and thin gold slip */
      rbox(pg, pw, 0.05, 0.04, 0.008, lacquer, 0, 1.575, 0);
      rbox(pg, pw, 0.07, 0.045, 0.008, lacquer, 0, 0.045, 0);
      rbox(pg, 0.028, 1.58, 0.04, 0.006, lacquer, -pw / 2 + 0.014, 0.8, 0);
      rbox(pg, 0.028, 1.58, 0.04, 0.006, lacquer, pw / 2 - 0.014, 0.8, 0);
      box(pg, pw - 0.06, 0.012, 0.014, gold, 0, 1.545, 0.024, { cast: false });
      box(pg, pw - 0.06, 0.012, 0.014, gold, 0, 0.086, 0.024, { cast: false });
      box(pg, 0.05, 0.02, 0.1, lacquer, -pw / 2 + 0.06, 0.01, 0, { cast: false });
      box(pg, 0.05, 0.02, 0.1, lacquer, pw / 2 - 0.06, 0.01, 0, { cast: false });
    }
    const mainMats = panelMats;
    const onColor = (mats, c) => {
      const k = (c && c.key) || "gold";
      for (let i = 0; i < 4; i++) { mats[i].map = screenPanelTex(k, i); mats[i].needsUpdate = true; }
    };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* ---------- builders: wall decor ---------- */
  function buildMirror(col) {
    const g = new T.Group();
    const frame = col.key === "metal" ? metalMat(col.hex, 0.28, 0.82) : woodFor(col, [1, 1], 0.55);
    const dark = K.mat({ color: "#352b23", roughness: 0.6 });
    const mg = grp(g, 0, 1.55, 0);
    torus(mg, 0.4, 0.034, frame, 0, 0, 0.035, { ts: 46, rs: 10 });
    cyl(mg, 0.385, 0.385, 0.028, 40, dark, 0, 0, 0.02, { rx: Math.PI / 2, cast: false });
    const mirrorMat = std({ map: cachedTex("mirror", mirrorCanvas), roughness: 0.06, metalness: 0.42, envMapIntensity: 1.7 });
    const disc = new T.Mesh(new T.CircleGeometry(0.373, 44), mirrorMat);
    disc.position.set(0, 0, 0.048); mg.add(disc);
    torus(mg, 0.376, 0.011, goldOrBrass(), 0, 0, 0.05, { ts: 40, rs: 6, cast: false });
    const cord = K.mat({ color: "#4d3a2b", roughness: 0.8 });
    tube(g, cord, [-0.1, 1.92, 0.02], [0, 2.11, 0.015], 0.008, 0.008, 5);
    tube(g, cord, [0.1, 1.92, 0.02], [0, 2.11, 0.015], 0.008, 0.008, 5);
    sph(g, 0.022, goldOrBrass(), 0, 2.115, 0.025, { seg: 10 });
    const mainMats = [frame];
    const onColor = (mats, c) => {
      const f = mats[0];
      if (c.key === "metal") {
        f.map = null; f.normalMap = null; f.roughnessMap = null;
        f.color.set(c.hex); f.roughness = 0.28; f.metalness = 0.82; f.needsUpdate = true;
      } else {
        f.metalness = 0; applyWood(f, c, [1, 1], 0.55);
      }
    };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }
  function goldOrBrass() { return metalMat("#b99252", 0.3, 0.78); }

  function buildArt(col) {
    const g = new T.Group();
    const frame = woodFor(col, [1, 1], 0.55);
    const matBoard = K.mat({ color: "#f3ecdf", roughness: 0.9 });
    const ag = grp(g, 0, 1.56, 0);
    rbox(ag, 0.92, 0.048, 0.04, 0.01, frame, 0, 0.316, 0.02);
    rbox(ag, 0.92, 0.048, 0.04, 0.01, frame, 0, -0.316, 0.02);
    rbox(ag, 0.048, 0.6, 0.04, 0.01, frame, -0.436, 0, 0.02);
    rbox(ag, 0.048, 0.6, 0.04, 0.01, frame, 0.436, 0, 0.02);
    const back = box(ag, 0.86, 0.62, 0.016, matBoard, 0, 0, 0.012, { cast: false });
    back.receiveShadow = false;
    const painting = std({ map: cachedTex("art", artCanvas), roughness: 0.88, envMapIntensity: 0.2 });
    plane(ag, 0.8, 0.575, painting, 0, 0, 0.022, { receive: false });
    const cord = K.mat({ color: "#4d3a2b", roughness: 0.8 });
    tube(g, cord, [-0.24, 1.88, 0.012], [0, 2.07, 0.01], 0.006, 0.006, 4);
    tube(g, cord, [0.24, 1.88, 0.012], [0, 2.07, 0.01], 0.006, 0.006, 4);
    sph(g, 0.018, metalMat("#8a7658", 0.4, 0.6), 0, 2.075, 0.016, { seg: 8 });
    const mainMats = [frame];
    const onColor = (mats, c) => applyWood(mats[0], c, [1, 1], 0.55);
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildHanging(col) {
    const g = new T.Group();
    const key = (col && col.key) || "oat";
    const body = std({ map: hangingTex(key), bumpMap: hangingBump(key), bumpScale: 0.008, alphaTest: 0.36, side: "double", roughness: 0.92, envMapIntensity: 0.2 });
    const rod = woodMat("#b08a64", [1, 1], 0.6);
    const knob = woodMat("#8a6848", [1, 1], 0.6);
    const hanging = plane(g, 0.74, 0.925, body, 0, 1.432, 0.034, { receive: false });
    cyl(g, 0.018, 0.018, 0.84, 12, rod, 0, 1.9, 0.036, { rz: Math.PI / 2 });
    sph(g, 0.032, knob, -0.435, 1.9, 0.036, { seg: 10 });
    sph(g, 0.032, knob, 0.435, 1.9, 0.036, { seg: 10 });
    const cord = K.mat({ color: "#4d3a2b", roughness: 0.8 });
    tube(g, cord, [-0.3, 1.91, 0.03], [0, 2.16, 0.014], 0.007, 0.007, 5);
    tube(g, cord, [0.3, 1.91, 0.03], [0, 2.16, 0.014], 0.007, 0.007, 5);
    sph(g, 0.02, metalMat("#8a7658", 0.4, 0.6), 0, 2.165, 0.02, { seg: 8 });
    const mainMats = [body];
    const onColor = (mats, c) => {
      mats[0].map = hangingTex((c && c.key) || "oat"); mats[0].bumpMap = hangingBump((c && c.key) || "oat"); mats[0].needsUpdate = true;
    };
    hanging.renderOrder = 2;
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildWallshelf(col) {
    const g = new T.Group();
    const REP = [1.2, 1];
    const wood = woodFor(col, REP, 0.55);
    rbox(g, 0.9, 0.045, 0.22, 0.012, wood, 0, 1.4, 0.11);
    rbox(g, 0.05, 0.12, 0.16, 0.01, wood, -0.32, 1.325, 0.085);
    rbox(g, 0.05, 0.12, 0.16, 0.01, wood, 0.32, 1.325, 0.085);
    const base = 1.4225;
    const glaze = K.pbr("plaster", { color: "#9fb7a7", repeat: [1, 1], roughness: 0.24, normalScale: 0.12, envMapIntensity: 0.9 });
    lathe(g, [[0.04, 0], [0.075, 0.035], [0.088, 0.11], [0.062, 0.19], [0.036, 0.24], [0.046, 0.262]], 18, glaze, -0.28, base, 0.11);
    const twig = K.mat({ color: "#5f4a38", roughness: 0.85 });
    tube(g, twig, [-0.28, base + 0.24, 0.11], [-0.33, base + 0.44, 0.08], 0.007, 0.003, 5);
    tube(g, twig, [-0.285, base + 0.3, 0.1], [-0.21, base + 0.42, 0.13], 0.006, 0.003, 5);
    const sprig = foliageMat(["#7c8a63", "#93a178", "#68785a", "#a7b38e", "#e9b7b9"], 89, 60, 100, { min: 8, max: 16 });
    addCards(g, sprig, [
      { x: -0.33, y: base + 0.45, z: 0.08, size: 0.2, spread: 0.09, count: 2 },
      { x: -0.21, y: base + 0.43, z: 0.13, size: 0.2, spread: 0.09, count: 2 }
    ], 11);
    rbox(g, 0.26, 0.032, 0.18, 0.008, K.mat({ color: "#34455c", roughness: 0.75 }), 0.27, base + 0.016, 0.11, { ry: 0.12 });
    rbox(g, 0.23, 0.03, 0.16, 0.008, K.mat({ color: "#e6dcc6", roughness: 0.8 }), 0.275, base + 0.047, 0.11, { ry: -0.1 });
    rbox(g, 0.2, 0.028, 0.14, 0.008, K.mat({ color: "#a65a43", roughness: 0.78 }), 0.27, base + 0.076, 0.11, { ry: 0.04 });
    lathe(g, [[0.035, 0], [0.058, 0.02], [0.07, 0.07], [0.062, 0.075], [0.05, 0.03], [0.03, 0.012]], 18, K.pbr("plaster", { color: "#e9e1d1", repeat: [1, 1], roughness: 0.28, normalScale: 0.12, envMapIntensity: 0.85, side: "double" }), 0.03, base, 0.1);
    const mainMats = [wood];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.55);
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* ---------- builders: dining and hearth pieces ---------- */
  function buildDiningTable(col) {
    const g = new T.Group();
    const REP = [1.3, 1];
    const wood = woodFor(col, REP, 0.52);
    rbox(g, 1.56, 0.065, 0.82, 0.022, wood, 0, 0.74, 0);
    box(g, 1.34, 0.06, 0.64, wood, 0, 0.695, 0);
    [[-0.68, -0.32], [0.68, -0.32], [-0.68, 0.32], [0.68, 0.32]].forEach(p => rbox(g, 0.085, 0.72, 0.085, 0.018, wood, p[0], 0.36, p[1]));
    tube(g, wood, [-0.68, 0.2, -0.32], [0.68, 0.2, -0.32], 0.022, 0.022, 6);
    tube(g, wood, [-0.68, 0.2, 0.32], [0.68, 0.2, 0.32], 0.022, 0.022, 6);
    tube(g, wood, [-0.68, 0.52, -0.32], [0.68, 0.52, -0.32], 0.018, 0.018, 6);
    const bowl = ceramicMat("#9fb7a6", 0.3, [1, 1]);
    lathe(g, [[0.05, 0], [0.11, 0.025], [0.16, 0.08], [0.17, 0.095]], 22, bowl, -0.12, 0.775, 0.02);
    sph(g, 0.04, std({ color: "#da8f3d", roughness: 0.55, envMapIntensity: 0.5 }), -0.16, 0.855, 0, { seg: 12 });
    sph(g, 0.038, std({ color: "#cbb04a", roughness: 0.55, envMapIntensity: 0.5 }), -0.08, 0.855, 0.03, { seg: 12 });
    sph(g, 0.036, std({ color: "#c47a35", roughness: 0.55, envMapIntensity: 0.5 }), -0.12, 0.86, 0.08, { seg: 12 });
    rbox(g, 0.32, 0.035, 0.22, 0.008, K.mat({ color: "#3e4c61", roughness: 0.75 }), 0.4, 0.79, 0.02, { ry: -0.18 });
    rbox(g, 0.28, 0.03, 0.2, 0.008, K.mat({ color: "#e6dcc6", roughness: 0.8 }), 0.41, 0.823, 0.02, { ry: 0.1 });
    const mainMats = [wood];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.52);
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildBench(col) {
    const g = new T.Group();
    const REP = [1.2, 1];
    const wood = woodFor(col, REP, 0.55);
    const cushion = fabricMat("#d8c8ab", [1.2, 1.2]);
    rbox(g, 1.32, 0.055, 0.42, 0.018, wood, 0, 0.42, 0);
    rbox(g, 1.22, 0.035, 0.34, 0.012, wood, 0, 0.455, 0.01);
    [-0.52, 0.52].forEach(x => {
      rbox(g, 0.06, 0.4, 0.36, 0.014, wood, x, 0.2, 0);
      rbox(g, 0.075, 0.04, 0.44, 0.012, wood, x, 0.02, 0);
    });
    tube(g, wood, [-0.52, 0.16, 0], [0.52, 0.16, 0], 0.018, 0.018, 6);
    rbox(g, 0.46, 0.06, 0.32, 0.03, cushion, -0.28, 0.505, 0, { ry: 0.04 });
    const mainMats = [wood];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.55);
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildKotatsu(col) {
    const g = new T.Group();
    const wood = woodFor({ hex: "#9a7155", key: "wood" }, [1.1, 1], 0.52);
    const quilt = fabricMat(col.hex, [2, 2]);
    const quilt2 = fabricMat(shade(col.hex, -0.08), [2, 2]);
    rbox(g, 1.16, 0.045, 0.84, 0.03, quilt, 0, 0.37, 0);
    rbox(g, 1.16, 0.2, 0.035, 0.02, quilt, 0, 0.27, 0.42, { rx: 0.06 });
    rbox(g, 1.16, 0.2, 0.035, 0.02, quilt, 0, 0.27, -0.42, { rx: -0.06 });
    rbox(g, 0.035, 0.2, 0.84, 0.02, quilt2, -0.58, 0.27, 0);
    rbox(g, 0.035, 0.2, 0.84, 0.02, quilt2, 0.58, 0.27, 0);
    rbox(g, 0.94, 0.045, 0.62, 0.018, wood, 0, 0.42, 0);
    [[-0.42, -0.25], [0.42, -0.25], [-0.42, 0.25], [0.42, 0.25]].forEach(p => rbox(g, 0.05, 0.34, 0.05, 0.012, wood, p[0], 0.18, p[1]));
    const clay = ceramicMat("#e7ddca", 0.3, [1, 1]);
    sph(g, 0.082, clay, 0.15, 0.51, 0, { sy: 0.82, seg: 16 });
    cyl(g, 0.055, 0.064, 0.02, 14, clay, 0.15, 0.575, 0);
    sph(g, 0.016, clay, 0.15, 0.593, 0, { seg: 8 });
    tube(g, clay, [0.215, 0.51, 0], [0.29, 0.56, 0], 0.022, 0.011, 8);
    torus(g, 0.07, 0.009, clay, 0.15, 0.588, 0, { arc: Math.PI, ts: 18 });
    [[-0.2, 0.06], [-0.28, -0.06]].forEach(c => {
      cyl(g, 0.04, 0.03, 0.055, 14, clay, c[0], 0.472, c[1]);
      cyl(g, 0.034, 0.034, 0.004, 14, K.mat({ color: "#8a5a2a", roughness: 0.2 }), c[0], 0.502, c[1]);
    });
    const mainMats = [quilt, quilt2];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); mats[1].color.set(shade(c.hex, -0.08)); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildKitchen(col) {
    const g = new T.Group();
    const cab = K.pbr("plaster", { color: col.hex, repeat: [1.5, 1.1], roughness: 0.56, normalScale: 0.25, envMapIntensity: 0.55 });
    const door = std({ color: shade(col.hex, 0.06), roughness: 0.58, envMapIntensity: 0.5 });
    const top = woodFor({ hex: "#c39a6c", key: "wood" }, [1.4, 1], 0.5);
    const plinth = K.mat({ color: "#2f2e2b", roughness: 0.82 });
    const steel = metalMat("#b8bdc2", 0.3, 0.78);
    const dark = K.mat({ color: "#25272a", roughness: 0.28, metalness: 0.3, envMapIntensity: 0.7 });
    const seam = K.mat({ color: shade(col.hex, -0.22), roughness: 0.62 });
    box(g, 1.8, 0.1, 0.56, plinth, 0, 0.05, 0);
    rbox(g, 1.86, 0.76, 0.64, 0.02, cab, 0, 0.48, 0);
    [-0.62, 0, 0.62].forEach(x => {
      rbox(g, 0.595, 0.7, 0.024, 0.008, door, x, 0.48, 0.322, { cast: false });
      rbox(g, 0.2, 0.022, 0.028, 0.008, steel, x, 0.72, 0.348, { cast: false });
    });
    [-0.31, 0.31].forEach(x => box(g, 0.012, 0.7, 0.014, seam, x, 0.48, 0.33, { cast: false }));
    rbox(g, 1.96, 0.06, 0.7, 0.018, top, 0, 0.89, 0.01);
    /* sink and tap */
    box(g, 0.58, 0.014, 0.44, steel, -0.48, 0.924, 0.01, { cast: false });
    box(g, 0.49, 0.016, 0.35, K.mat({ color: "#6d7378", roughness: 0.32, metalness: 0.65 }), -0.48, 0.928, 0.01, { cast: false });
    tube(g, steel, [-0.48, 0.92, -0.18], [-0.48, 1.15, -0.18], 0.018, 0.018, 8);
    tube(g, steel, [-0.48, 1.15, -0.18], [-0.48, 1.15, -0.05], 0.018, 0.014, 8);
    tube(g, steel, [-0.48, 1.15, -0.05], [-0.48, 1.08, -0.02], 0.014, 0.012, 8);
    /* cooktop, pot and jars */
    box(g, 0.64, 0.014, 0.44, dark, 0.47, 0.926, 0.01, { cast: false });
    [0.3, 0.65].forEach(x => {
      torus(g, 0.105, 0.012, steel, x, 0.937, 0.06, { rx: Math.PI / 2, ts: 24, cast: false });
      torus(g, 0.065, 0.008, steel, x, 0.939, 0.06, { rx: Math.PI / 2, ts: 20, cast: false });
    });
    const iron = metalMat("#2b2d30", 0.5, 0.6);
    cyl(g, 0.105, 0.095, 0.13, 18, iron, 0.3, 0.99, 0.02);
    cyl(g, 0.112, 0.112, 0.018, 18, steel, 0.3, 1.064, 0.02);
    sph(g, 0.022, iron, 0.3, 1.086, 0.02, { seg: 8 });
    tube(g, iron, [0.195, 1.0, 0.02], [0.075, 1.045, 0.02], 0.03, 0.016, 8);
    const clay = ceramicMat("#e7ddca", 0.3, [1, 1]);
    cyl(g, 0.045, 0.042, 0.14, 14, clay, -0.04, 0.99, -0.18);
    cyl(g, 0.035, 0.035, 0.02, 14, top, -0.04, 1.07, -0.18, { cast: false });
    cyl(g, 0.045, 0.042, 0.11, 14, ceramicMat("#9fb7a6", 0.3, [1, 1]), 0.09, 0.975, -0.19);
    const mainMats = [cab, door];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); mats[1].color.set(shade(c.hex, 0.06)); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  function buildWoodstove(col) {
    const g = new T.Group();
    const body = K.mat({ color: col.hex, roughness: 0.38, metalness: 0.34, envMapIntensity: 0.8 });
    const iron = metalMat("#25272a", 0.5, 0.6);
    const pad = K.pbr("stone", { color: "#b6a996", repeat: [1.2, 1], roughness: 0.9, normalScale: 0.5, envMapIntensity: 0.3 });
    const fire = K.mat({ color: "#ff9a3c", emissive: "#ff7a1f", emissiveIntensity: 1.4, roughness: 0.4 });
    rbox(g, 1.1, 0.07, 0.86, 0.025, pad, 0, 0.035, 0.03);
    [[-0.36, -0.26], [0.36, -0.26], [-0.36, 0.3], [0.36, 0.3]].forEach(p => cyl(g, 0.04, 0.046, 0.09, 10, iron, p[0], 0.105, p[1]));
    rbox(g, 0.74, 0.7, 0.58, 0.05, body, 0, 0.51, 0);
    rbox(g, 0.82, 0.045, 0.64, 0.018, iron, 0, 0.885, 0);
    rbox(g, 0.52, 0.44, 0.03, 0.03, iron, 0, 0.47, 0.295, { cast: false });
    rbox(g, 0.37, 0.29, 0.024, 0.02, fire, 0, 0.47, 0.312, { cast: false });
    box(g, 0.28, 0.026, 0.012, K.mat({ color: "#2a1a12", roughness: 0.9 }), 0, 0.365, 0.326, { cast: false });
    rbox(g, 0.05, 0.075, 0.05, 0.012, iron, 0.29, 0.47, 0.33, { cast: false });
    cyl(g, 0.085, 0.085, 1.92, 16, iron, -0.1, 1.88, -0.06);
    cyl(g, 0.115, 0.115, 0.07, 16, iron, -0.1, 0.95, -0.06);
    const brass = metalMat("#c0a46a", 0.35, 0.7);
    sph(g, 0.13, brass, 0.15, 1.03, 0, { sy: 0.74, seg: 16 });
    cyl(g, 0.058, 0.075, 0.035, 14, brass, 0.15, 1.135, 0);
    sph(g, 0.024, brass, 0.15, 1.166, 0, { seg: 8 });
    tube(g, brass, [0.26, 1.04, 0], [0.39, 1.1, 0], 0.028, 0.014, 8);
    torus(g, 0.11, 0.012, iron, 0.15, 1.15, 0, { arc: Math.PI, ts: 18 });
    const mainMats = [body];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    const lamp = { base: 0.75, emissive: 1.25, distance: 4.2, y: 0.52, color: "#ff8a3a", mats: [fire] };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor, lamp };
  }

  function buildIrori(col) {
    const g = new T.Group();
    const REP = [1.1, 1];
    const wood = woodFor(col, REP, 0.58);
    const stone = K.pbr("stone", { color: "#8f8b84", repeat: [1, 1], roughness: 0.88, normalScale: 0.6, envMapIntensity: 0.3 });
    const ash = std({ color: "#b8b2a6", roughness: 1, envMapIntensity: 0.15 });
    const charMat = K.mat({ color: "#2a211b", roughness: 0.9 });
    const ember = K.mat({ color: "#ff9b3d", emissive: "#ff6a1a", emissiveIntensity: 1.5, roughness: 0.5 });
    const iron = metalMat("#2b2d30", 0.45, 0.68);
    rbox(g, 1.2, 0.075, 1.2, 0.02, wood, 0, 0.038, 0);
    rbox(g, 0.94, 0.085, 0.94, 0.015, stone, 0, 0.036, 0);
    rbox(g, 0.82, 0.03, 0.82, 0.01, ash, 0, 0.085, 0, { cast: false });
    tube(g, charMat, [-0.3, 0.11, -0.12], [0.28, 0.13, 0.06], 0.055, 0.05, 8);
    tube(g, charMat, [-0.24, 0.12, 0.22], [0.3, 0.13, -0.14], 0.05, 0.048, 8);
    [[-0.1, 0.14, 0.02], [0.08, 0.145, -0.02], [0, 0.152, 0.06], [0.16, 0.14, 0.08], [-0.16, 0.14, -0.06]].forEach(p => sph(g, 0.045, ember, p[0], p[1], p[2], { seg: 10 }));
    [[-0.34, 0.2], [0.34, 0.2], [0, -0.36]].forEach(p => tube(g, iron, [p[0], 0.1, p[1]], [0, 1.0, 0], 0.022, 0.018, 7));
    torus(g, 0.07, 0.014, iron, 0, 0.985, 0, { ts: 18 });
    tube(g, iron, [0, 0.965, 0], [0, 0.82, 0], 0.014, 0.014, 6);
    sph(g, 0.16, iron, 0, 0.66, 0, { sy: 0.78, seg: 16 });
    cyl(g, 0.09, 0.1, 0.03, 14, iron, 0, 0.79, 0);
    sph(g, 0.028, iron, 0, 0.818, 0, { seg: 8 });
    tube(g, iron, [0.1, 0.7, 0], [0.24, 0.78, 0], 0.035, 0.018, 8);
    torus(g, 0.13, 0.014, iron, 0, 0.81, 0, { arc: Math.PI, ts: 18 });
    const mainMats = [wood];
    const onColor = (mats, c) => applyWood(mats[0], c, REP, 0.58);
    const lamp = { base: 1.55, emissive: 1.45, distance: 5.6, y: 0.35, color: "#ff8a3a", mats: [ember] };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor, lamp };
  }

  function buildScroll(col) {
    const g = new T.Group();
    const cloth = std({ color: col.hex, roughness: 0.76, envMapIntensity: 0.3 });
    const paper = std({ map: cachedTex("scroll", scrollCanvas), roughness: 0.9, envMapIntensity: 0.2 });
    const rod = woodMat("#3a2d23", [1, 1], 0.55);
    const cord = K.mat({ color: "#4d3a2b", roughness: 0.8 });
    const ag = grp(g, 0, 1.48, 0);
    box(ag, 0.62, 1.16, 0.012, cloth, 0, 0.02, 0.014, { cast: false });
    const p = plane(ag, 0.46, 0.86, paper, 0, 0.04, 0.024, { receive: false });
    p.castShadow = false;
    cyl(ag, 0.026, 0.026, 0.72, 12, rod, 0, 0.58, 0.03, { rz: Math.PI / 2 });
    cyl(ag, 0.032, 0.032, 0.76, 12, rod, 0, -0.56, 0.03, { rz: Math.PI / 2 });
    [[-0.39, 0.58], [0.39, 0.58], [-0.4, -0.56], [0.4, -0.56]].forEach(c => sph(ag, 0.04, rod, c[0], c[1], 0.03, { seg: 10 }));
    tube(g, cord, [-0.2, 2.05, 0.012], [0, 2.14, 0.012], 0.007, 0.007, 5);
    tube(g, cord, [0.2, 2.05, 0.012], [0, 2.14, 0.012], 0.007, 0.007, 5);
    sph(g, 0.02, metalMat("#8a7658", 0.4, 0.6), 0, 2.146, 0.016, { seg: 8 });
    const mainMats = [cloth];
    const onColor = (mats, c) => { mats[0].color.set(c.hex); };
    g.userData.mainMats = mainMats; g.userData.onColor = onColor;
    return { group: g, mainMats, onColor };
  }

  /* __DEFS__ */

  /* ---------- catalog definitions ---------- */
  const DEFS = [
    { id: "sofa", name: "Low linen sofa", sub: "Deep seat · 6 linen colors", cat: "furniture", group: "Seating", r: 0.86, layer: "floor", colors: COLS.linen, build: buildSofa },
    { id: "lounge", name: "Oak lounge chair", sub: "Curved oak frame · 5 colors", cat: "furniture", group: "Seating", r: 0.56, layer: "floor", colors: COLS.chair, build: buildLounge },
    { id: "zabuton", name: "Zabuton cushion pair", sub: "Floor seating for two", cat: "furniture", group: "Seating", r: 0.52, layer: "floor", colors: COLS.zabu, build: buildZabuton },
    { id: "pouf", name: "Rattan pouf", sub: "Woven rattan · cushion top", cat: "furniture", group: "Seating", r: 0.36, layer: "floor", colors: COLS.pouf, build: buildPouf },
    { id: "bench", name: "Oak dining bench", sub: "Solid seat · 4 finishes", cat: "furniture", group: "Seating", r: 0.6, layer: "floor", colors: COLS.bench, build: buildBench },
    { id: "lowtable", name: "Oak low table", sub: "Tea tray & cast-iron pot", cat: "furniture", group: "Tables", r: 0.55, layer: "floor", colors: COLS.lowtable, build: buildLowtable },
    { id: "teatable", name: "Round tea table", sub: "Pedestal base · fruit bowl", cat: "furniture", group: "Tables", r: 0.46, layer: "floor", colors: COLS.teatable, build: buildTeatable },
    { id: "sidetable", name: "Ceramic side table", sub: "Glazed ceramic drum · books", cat: "furniture", group: "Tables", r: 0.34, layer: "floor", colors: COLS.side, build: buildSidetable },
    { id: "diningtable", name: "Oak dining table", sub: "Seats four · 4 finishes", cat: "furniture", group: "Tables", r: 0.88, layer: "floor", colors: COLS.dining, build: buildDiningTable },
    { id: "kotatsu", name: "Kotatsu table", sub: "Quilt & top · 5 quilt colors", cat: "furniture", group: "Tables", r: 0.72, layer: "floor", colors: COLS.kotatsu, build: buildKotatsu },
    { id: "tansu", name: "Tansu chest", sub: "Five drawers · iron pulls", cat: "furniture", group: "Storage", r: 0.64, layer: "floor", colors: COLS.tansu, build: buildTansu },
    { id: "shelf", name: "Open shelf", sub: "Books, basket & ceramics", cat: "furniture", group: "Storage", r: 0.6, layer: "floor", colors: COLS.shelf, build: buildShelf },
    { id: "kitchen", name: "Compact kitchen counter", sub: "Sink, cooktop & cupboards", cat: "furniture", group: "Kitchen & hearth", r: 0.92, layer: "floor", colors: COLS.kitchen, build: buildKitchen },
    { id: "woodstove", name: "Cast-iron wood stove", sub: "Glass door, flue & kettle", cat: "furniture", group: "Kitchen & hearth", r: 0.68, layer: "floor", colors: COLS.stove, build: buildWoodstove },
    { id: "irori", name: "Sunken irori hearth", sub: "Glowing embers · hanging kettle", cat: "furniture", group: "Kitchen & hearth", r: 0.8, layer: "floor", colors: COLS.irori, build: buildIrori },
    { id: "plant", name: "Potted olive tree", sub: "Olive tree · 1.9 m tall", cat: "decor", group: "Greenery & ceramics", r: 0.48, layer: "floor", colors: COLS.plant, build: buildPlant },
    { id: "bonsai", name: "Maple bonsai", sub: "Japanese maple · shallow tray", cat: "decor", group: "Greenery & ceramics", r: 0.36, layer: "floor", colors: COLS.bonsai, build: buildBonsai },
    { id: "ikebana", name: "Ikebana arrangement", sub: "Blossom stems in a tall vase", cat: "decor", group: "Greenery & ceramics", r: 0.28, layer: "floor", colors: COLS.ikebana, build: buildIkebana },
    { id: "andon", name: "Andon floor lamp", sub: "Washi shade · floor standing", cat: "decor", group: "Lighting", r: 0.3, layer: "floor", colors: COLS.andon, build: buildAndon },
    { id: "pendant", name: "Paper pendant lamp", sub: "Washi shade · ceiling hung", cat: "decor", group: "Lighting", r: 0.3, layer: "ceiling", colors: COLS.pendant, build: buildPendant },
    { id: "rug", name: "Woven kilim rug", sub: "Flat weave · 5 patterns", cat: "decor", group: "Rugs & screens", r: 1.1, layer: "rug", max: 1, colors: COLS.rug, build: buildRug },
    { id: "screen", name: "Folding byobu screen", sub: "Four hinged panels · painted silk", cat: "decor", group: "Rugs & screens", r: 0.9, layer: "floor", colors: COLS.screen, build: buildScreen },
    { id: "art", name: "Framed sumi-e painting", sub: "Ink landscape · framed wall piece", cat: "walls", group: "Wall decor", w: 0.92, layer: "wall", colors: COLS.art, build: buildArt },
    { id: "mirror", name: "Round wall mirror", sub: "Round glass · wall piece", cat: "walls", group: "Wall decor", w: 0.84, layer: "wall", colors: COLS.mirror, build: buildMirror },
    { id: "hanging", name: "Woven wall hanging", sub: "Woven textile · wall piece", cat: "walls", group: "Wall decor", w: 0.8, layer: "wall", colors: COLS.hanging, build: buildHanging },
    { id: "wallshelf", name: "Floating wall shelf", sub: "Oak ledge with ceramics · wall piece", cat: "walls", group: "Wall decor", w: 0.9, layer: "wall", colors: COLS.wallshelf, build: buildWallshelf },
    { id: "scroll", name: "Hanging ink scroll", sub: "Brocade mount · wall piece", cat: "walls", group: "Wall decor", w: 0.62, layer: "wall", colors: COLS.scroll, build: buildScroll }
  ];
  const GROUP_ORDER = {
    furniture: ["Seating", "Tables", "Storage", "Kitchen & hearth"],
    decor: ["Greenery & ceramics", "Lighting", "Rugs & screens"],
    walls: ["Wall decor"]
  };

  function clampIdx(v, n) { v = v | 0; return Math.max(0, Math.min(n - 1, v)); }

  const HB_MOTION_BY_ID = {
    plant: { type: "sway", amp: 0.018, speed: 1.1 },
    bonsai: { type: "sway", amp: 0.018, speed: 1.1 },
    ikebana: { type: "sway", amp: 0.018, speed: 1.1 },
    andon: { type: "flicker", amp: 0.08, speed: 1.8 },
    pendant: { type: "flicker", amp: 0.08, speed: 1.8 },
    woodstove: { type: "flicker", amp: 0.12, speed: 2.3 },
    irori: { type: "flicker", amp: 0.13, speed: 2.5 }
  };

  function build(id, ci) {
    const def = byId[id];
    if (!def || !inited) return null;
    const cidx = clampIdx(ci == null ? 0 : ci, def.colors.length);
    const col = def.colors[cidx];
    const res = def.build(col);
    const g = res.group;
    g.name = "piece-" + id;
    g.userData.defId = id;
    g.userData.colorIdx = cidx;
    g.userData.mainMats = res.mainMats || [];
    g.userData.onColor = res.onColor || null;
    g.userData.lamp = res.lamp || null;
    const motion = HB_MOTION_BY_ID[id];
    if (motion && !(motion.type === "sway" && (def.layer === "wall" || def.layer === "ceiling"))) {
      g.userData.hbMotion = Object.assign({}, motion);
    }
    return res;
  }

  function disposeGroup(g) {
    if (!g) return;
    const mats = new Set(), geos = new Set();
    g.traverse(o => {
      if (o.geometry) geos.add(o.geometry);
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m) mats.add(m); });
    });
    geos.forEach(geo => { try { geo.dispose(); } catch (e) { /* ignore */ } });
    mats.forEach(m => { try { m.dispose(); } catch (e) { /* ignore */ } });
  }

  /* ---------- thumbnail renderer ---------- */
  const thumbState = { started: false, total: 0, done: 0, failed: 0, finished: false };
  let thumb = null;

  function ensureThumb() {
    if (thumb) return thumb;
    const W = LOW ? 220 : 300, H = LOW ? 165 : 225;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    let r = null;
    const canGL = !window.HBSoftRenderer || window.HBSoftRenderer.canUseWebGL();
    if (canGL) {
      try {
        r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "low-power" });
      } catch (e) { r = null; }
    }
    if (!r) {
      if (!window.HBSoftRenderer) throw new Error("No renderer available for thumbnails");
      r = window.HBSoftRenderer.create(T, cv, { alpha: true, label: "thumb", lightGain: 1.0, envFill: 0.2 });
    }
    r.setPixelRatio(1);
    r.setSize(W, H, false);
    r.outputEncoding = T.sRGBEncoding;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.07;
    r.shadowMap.enabled = true;
    r.shadowMap.type = LOW ? T.PCFShadowMap : T.PCFSoftShadowMap;
    r.setClearColor(0x000000, 0);
    const sc = new T.Scene();
    if (ENV) sc.environment = ENV;
    const hemi = new T.HemisphereLight("#f5f0e6", "#655a4e", 0.55); sc.add(hemi);
    const keyL = new T.DirectionalLight("#fff2df", 2.4);
    keyL.castShadow = true;
    keyL.shadow.mapSize.set(512, 512);
    keyL.shadow.bias = -0.001;
    sc.add(keyL); sc.add(keyL.target);
    const rim = new T.DirectionalLight("#cfe2ff", 1.05); sc.add(rim);
    const fill = new T.DirectionalLight("#ffe6c9", 0.5); sc.add(fill);
    const ground = new T.Mesh(new T.CircleGeometry(3.4, 40), new T.ShadowMaterial({ opacity: 0.32 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);
    const cam = new T.PerspectiveCamera(26, W / H, 0.05, 40);
    thumb = { r, sc, cam, keyL, rim, fill, hemi, ground, cv, W, H };
    return thumb;
  }

  function renderThumb(def) {
    const t = ensureThumb();
    const res = build(def.id, 0);
    const g = res.group;
    t.sc.add(g);
    g.updateMatrixWorld(true);
    const bb = new T.Box3().setFromObject(g);
    const size = bb.getSize(new T.Vector3());
    const ctr = bb.getCenter(new T.Vector3());
    const layer = def.layer || "floor";
    const onFloor = layer === "floor" || layer === "rug";
    const flat = onFloor && size.y < Math.max(size.x, size.z) * 0.38;
    if (onFloor) g.position.set(-ctr.x, -bb.min.y, -ctr.z);
    else g.position.set(-ctr.x, -ctr.y, -ctr.z);
    g.updateMatrixWorld(true);
    const targetY = onFloor ? size.y * 0.5 : 0;
    const radius = Math.max(0.18, 0.5 * Math.hypot(size.x, size.y, size.z));
    const fovR = (t.cam.fov * Math.PI) / 180;
    const dist = (radius / Math.sin(fovR / 2)) * 0.96;
    let dir;
    if (layer === "wall") dir = new T.Vector3(0.36, 0.22, 1);
    else if (layer === "ceiling") dir = new T.Vector3(0.34, 0.06, 1);
    else if (flat) dir = new T.Vector3(0.3, 1.0, 0.72);
    else dir = new T.Vector3(0.56, 0.46, 1);
    dir.normalize();
    const target = new T.Vector3(0, targetY, 0);
    t.cam.position.copy(target).addScaledVector(dir, dist);
    t.cam.near = 0.05; t.cam.far = dist + radius * 4 + 6;
    t.cam.updateProjectionMatrix();
    t.cam.lookAt(target);
    t.ground.visible = onFloor;
    t.ground.position.y = layer === "rug" ? -0.004 : 0.002;
    const ext = Math.max(0.8, Math.min(3.2, Math.max(size.x, size.y, size.z) * 0.8 + 0.45));
    const sh = t.keyL.shadow.camera;
    sh.left = -ext; sh.right = ext; sh.top = ext; sh.bottom = -ext; sh.near = 0.2; sh.far = 18; sh.updateProjectionMatrix();
    t.keyL.target.position.set(0, onFloor ? Math.min(targetY, 0.7) : 0, 0);
    t.keyL.target.updateMatrixWorld();
    t.keyL.position.set(2.5, 4.1, 3.2).add(t.keyL.target.position);
    t.rim.position.set(-2.8, 2.6, -2.0);
    t.fill.position.set(-1.6, 1.2, 2.8);
    t.r.render(t.sc, t.cam);
    thumbs[def.id] = t.cv.toDataURL("image/png");
    t.sc.remove(g);
    disposeGroup(g);
    return thumbs[def.id];
  }

  function emitThumb(id) {
    const url = thumbs[id] || null;
    for (let i = 0; i < thumbCbs.length; i++) {
      try { thumbCbs[i](id, url); } catch (e) { console.warn("Thumbnail callback skipped", e); }
    }
  }

  function startThumbnails(onlyIds) {
    if (!inited || thumbState.started) return;
    thumbState.started = true;
    let queue = items;
    if (Array.isArray(onlyIds) && onlyIds.length) {
      const wanted = new Set(onlyIds);
      queue = items.filter(d => wanted.has(d.id));
    }
    thumbState.total = queue.length;
    let idx = 0;
    const step = () => {
      if (idx >= queue.length) {
        thumbState.finished = true;
        if (thumb) {
          try { thumb.r.dispose(); } catch (e) { /* ignore */ }
          try { thumb.r.forceContextLoss(); } catch (e) { /* ignore */ }
          try { thumb.ground.geometry.dispose(); thumb.ground.material.dispose(); } catch (e) { /* ignore */ }
          thumb = null;
        }
        return;
      }
      const def = queue[idx++];
      try {
        renderThumb(def);
        thumbState.done++;
      } catch (e) {
        thumbState.failed++;
        console.warn("Thumbnail skipped for " + def.id, e);
      }
      emitThumb(def.id);
      window.setTimeout(step, LOW ? 40 : 10);
    };
    window.setTimeout(step, 25);
  }

  function onThumb(cb) {
    if (typeof cb !== "function") return;
    thumbCbs.push(cb);
    Object.keys(thumbs).forEach(id => { try { cb(id, thumbs[id]); } catch (e) { /* ignore */ } });
  }

  function init(kit, opts) {
    if (inited) return api;
    T = window.THREE;
    K = kit;
    ENV = (opts && opts.env) || null;
    LOW = !!(opts && opts.low);
    items = DEFS.map(d => Object.assign({}, d));
    byId = {};
    items.forEach(d => { byId[d.id] = d; });
    groups = {};
    Object.keys(GROUP_ORDER).forEach(cat => {
      groups[cat] = GROUP_ORDER[cat].map(label => ({ label, items: items.filter(d => d.cat === cat && d.group === label) }));
    });
    inited = true;
    return api;
  }

  const api = {
    init, build, dispose: disposeGroup, onThumb, startThumbnails,
    get items() { return items; },
    get byId() { return byId; },
    get groups() { return groups; },
    get ready() { return inited && thumbState.finished; },
    get thumbState() { return thumbState; },
    thumbs
  };
  window.HBStudioCatalog = api;
})();
