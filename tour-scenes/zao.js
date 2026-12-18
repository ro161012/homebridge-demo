/* Zao, Miyagi — sample thatched farmhouse near the hot springs (124 m², 5 rooms).
   Snow-belt demo scene: heavy snow roof, irori hearth, hot-spring bath, tatami room, storehouse and snowy lane. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["zao"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const narrow = (window.innerWidth || 1024) < 700;

  sky("#7ea4c7", "#d3e0e7", "#f2ede2", { fog: "#e2e8ec", fogNear: 30, fogFar: 115 });
  light.hemi("#d8e7f4", "#8d897e", 0.62);
  light.dir("#ffe3bd", 1.65, -10, 13, 10, { tx: 0, ty: 1.5, tz: 0, size: 18, map: 1024 });

  /* ---------- materials and procedural textures ---------- */
  const snow = mat("#f2f6f9", { map: textures.plaster({ base: "#f2f6f9", seed: 3, rx: 2, ry: 2 }), roughness: 0.94 });
  const snowGroundTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#e6eef4"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      g.fillStyle = i % 3 ? "rgba(255,255,255,.35)" : "rgba(150,170,188,.16)";
      g.beginPath(); g.ellipse((i * 41) % w, (i * 29) % h, 10 + (i % 5) * 4, 3 + (i % 3) * 2, 0, 0, 7); g.fill();
    }
    for (let i = 0; i < 160; i++) { g.fillStyle = "rgba(255,255,255,.45)"; g.fillRect((i * 37) % w, (i * 53) % h, 2, 2); }
  }, { rx: 16, ry: 16 });
  const snowGround = mat("#ffffff", { map: snowGroundTex, roughness: 0.93 });
  const snowRoofTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#f2f6fa"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      g.fillStyle = i % 2 ? "rgba(255,255,255,.55)" : "rgba(158,178,196,.18)";
      g.beginPath(); g.ellipse((i * 47) % w, (i * 31) % h, 14 + (i % 4) * 6, 4 + (i % 3) * 2, (i % 5) * .3, 0, 7); g.fill();
    }
  }, { rx: 5, ry: 2 });
  const snowRoofMat = mat("#ffffff", { map: snowRoofTex, roughness: 0.92 });
  const laneMat = mat("#ffffff", {
    map: tex(128, 128, (g, w, h) => {
      g.fillStyle = "#c9d3db"; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(255,255,255,.6)"; g.fillRect(0, 0, w, 24); g.fillRect(0, h - 24, w, 24);
      g.fillStyle = "rgba(92,106,118,.35)"; g.fillRect(0, 44, w, 10); g.fillRect(0, 78, w, 10);
      for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.4)" : "rgba(110,124,136,.15)"; g.fillRect((i * 37) % w, (i * 23) % h, 8 + (i % 5) * 4, 2); }
    }, { rx: 11, ry: 2 }), roughness: 0.9
  });
  const extPlaster = mat("#e9e2d4", { map: textures.plaster({ base: "#e9e2d4", seed: 15, rx: 3, ry: 1 }), roughness: 0.92 });
  const intPlaster = mat("#e6e0d3", { map: textures.plaster({ base: "#e6e0d3", seed: 21, rx: 2, ry: 1 }), roughness: 0.95 });
  const kuraPlaster = mat("#ede9df", { map: textures.plaster({ base: "#ede9df", seed: 33, rx: 2, ry: 1 }), roughness: 0.93 });
  const darkWood = mat("#4c3a2b", { map: textures.wood({ base: "#4c3a2b", dark: "#30241a", light: "#68523d", planks: 4, rx: 2, ry: 1, seed: 4 }), roughness: 0.82 });
  const midWood = mat("#866245", { map: textures.wood({ base: "#866245", dark: "#624631", light: "#a47d5c", planks: 5, rx: 2, ry: 1, seed: 7 }), roughness: 0.78 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#ad845c", dark: "#846241", light: "#c6a077", planks: 8, rx: 4, ry: 3, seed: 12, rotation: M / 2 }), roughness: 0.7 });
  const ceilingWood = mat("#7d6048", { map: textures.wood({ base: "#7d6048", dark: "#5d4533", light: "#9a7a5c", planks: 8, rx: 5, ry: 4, seed: 9 }), roughness: 0.86 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#8f7755", dark: "#5f4c34", light: "#b09870", rx: 6, ry: 3, seed: 2 }), roughness: 0.95 });
  const roofTile = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4d565e", dark: "#313940", light: "#727d86", rx: 3, ry: 2 }), roughness: 0.76 });
  const stoneMat = mat("#8b8880", { map: textures.stone({ base: "#8b8880", dark: "#66635c", light: "#aaa69c", rx: 2, ry: 2 }), roughness: 0.93 });
  const genkanStone = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8d8b84", dark: "#68665f", light: "#adaaa2", rx: 2, ry: 1 }), roughness: 0.9 });
  const tatamiLive = mat("#ffffff", { map: textures.tatami({ base: "#b5ad7e", dark: "#77734d", rx: 4, ry: 5 }), roughness: 0.95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f2e6", frame: "#4f3b2b" }), roughness: 0.9, emissive: "#fff0d2", emissiveIntensity: 0.18, side: "double" });
  const scrollMat = basic("#ffffff", {
    map: tex(96, 144, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#efe7d3"); bg.addColorStop(.55, "#e4d9bf"); bg.addColorStop(1, "#d8ccae");
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { g.strokeStyle = i % 2 ? "rgba(255,252,240,.20)" : "rgba(140,124,92,.12)"; g.lineWidth = 1; g.beginPath(); g.moveTo((i * 17) % w, 0); g.lineTo((i * 17) % w + (i % 3 - 1) * 2, h); g.stroke(); }
      g.fillStyle = "#b9ac8a"; g.fillRect(0, 0, w, 11); g.fillRect(0, h - 11, w, 11);
      g.fillStyle = "rgba(190,182,160,.6)"; g.fillRect(0, 11, w, 2); g.fillRect(0, h - 13, w, 2);
      g.fillStyle = "rgba(86,98,94,.30)"; g.beginPath(); g.moveTo(4, h - 26); g.quadraticCurveTo(24, h - 62, 42, h - 48); g.quadraticCurveTo(60, h - 36, 92, h - 72); g.lineTo(92, h - 26); g.closePath(); g.fill();
      g.fillStyle = "rgba(54,60,58,.55)"; g.beginPath(); g.moveTo(8, h - 22); g.quadraticCurveTo(26, h - 52, 44, h - 42); g.quadraticCurveTo(64, h - 32, 90, h - 60); g.lineTo(90, h - 22); g.closePath(); g.fill();
      g.strokeStyle = "rgba(40,38,32,.8)"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(14, 42); g.quadraticCurveTo(22, 32, 30, 42); g.moveTo(16, 52); g.lineTo(28, 52); g.stroke();
      g.fillStyle = "rgba(165,58,44,.8)"; g.fillRect(72, 30, 9, 9);
    }, { wrap: false })
  });
  const snowViewTex = tex(96, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fbcd4"); gr.addColorStop(0.55, "#dbe7ee"); gr.addColorStop(1, "#f4f7f9");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(60,74,84,.35)";
    for (let i = 0; i < 7; i++) { const x = i * 16 + 4; g.beginPath(); g.moveTo(x, h - 14); g.lineTo(x + 6, h - 28); g.lineTo(x + 12, h - 14); g.closePath(); g.fill(); }
    g.fillStyle = "rgba(255,255,255,.75)";
    for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 29) % w, (i * 17) % h, 1.2, 0, 7); g.fill(); }
  }, { wrap: false });
  const windowViewMat = mat("#ffffff", { map: snowViewTex, roughness: 0.85, emissive: "#d9e7f2", emissiveIntensity: 0.22 });
  const bathWindowMat = basic("#ffffff", { map: snowViewTex });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#b9c9cd", dark: "#83969c", light: "#dbe6e8", rx: 3, ry: 4 }), roughness: 0.45 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#9aa8ac", dark: "#74848a", light: "#bcc7ca", rx: 2, ry: 4 }), roughness: 0.6 });
  const tubWood = mat("#ffffff", { map: textures.wood({ base: "#b48253", dark: "#8a5f39", light: "#cfa070", planks: 9, rx: 2, ry: 1, seed: 14 }), roughness: 0.62 });
  const bathWater = mat("#79b2b4", { map: textures.water({ base: "#79b2b4", dark: "#4f8a8e", light: "#c2e4e4", rx: 2, ry: 2 }), roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.9, depthWrite: false });
  const iron = mat("#2e3134", { map: textures.stone({ photo: "metal", base: "#2e3134", dark: "#1c2023", light: "#4b5054", rx: 1, ry: 1 }), roughness: 0.45, metalness: 0.6 });
  const steel = mat("#b4bbc0", { map: textures.stone({ photo: "metal", base: "#b4bbc0", dark: "#8d959b", light: "#d9dee1", rx: 1, ry: 1 }), roughness: 0.32, metalness: 0.65 });
  const darkMetal = mat("#3b3f43", { map: textures.stone({ photo: "metal", base: "#3b3f43", dark: "#25282b", light: "#585d62", rx: 1, ry: 1 }), roughness: 0.5, metalness: 0.4 });
  const white = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", seed: 41, rx: 2, ry: 1 }), roughness: 0.5 });
  const counterMat = mat("#d9d2c2", { map: textures.stone({ photo: "stonefloor", base: "#d9d2c2", dark: "#b4ac9c", light: "#efe9dc", rx: 2, ry: 1 }), roughness: 0.55 });
  const counterDark = mat("#bdb4a2", { map: textures.stone({ photo: "stonefloor", base: "#bdb4a2", dark: "#9a9181", light: "#d6cebd", rx: 2, ry: 1 }), roughness: 0.6 });
  const worktopMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#b9b6ad", dark: "#99958b", light: "#d0cdc5", rx: 2, ry: 1 }), roughness: 0.62 });
  const fridgeMat = mat("#eeeee9", { map: textures.plaster({ base: "#eeeee9", seed: 43, rx: 1, ry: 1 }), roughness: 0.38, metalness: 0.15 });
  const ceramic = mat("#5d6d70", { map: textures.stone({ photo: "stonefloor", base: "#5d6d70", dark: "#405054", light: "#7e9094", rx: 1, ry: 1 }), roughness: 0.32 });
  const iceMat = mat("#d9e9f2", { map: textures.plaster({ base: "#d9e9f2", seed: 45, rx: 1, ry: 2 }), roughness: 0.2, metalness: 0.05 });
  const barkMat = mat("#5a4737", { map: textures.wood({ photo: "bark", base: "#5a4737", dark: "#3b2c20", light: "#7c6450", rx: 1, ry: 2 }), roughness: 0.9 });
  const pineMat = mat("#3f5b44", { map: textures.grass({ photo: "leaves", base: "#3f5b44", dark: "#263d2f", light: "#56755a", rx: 3, ry: 3 }), roughness: 0.95 });
  const hillMat = mat("#7f96aa", { map: textures.plaster({ base: "#7f96aa", seed: 51, rx: 2, ry: 2 }), roughness: 0.96 });
  const hillMat2 = mat("#8ea4b6", { map: textures.plaster({ base: "#8ea4b6", seed: 53, rx: 2, ry: 2 }), roughness: 0.96 });
  const norenMat = mat("#3d4e68", { map: textures.fabric({ base: "#3d4e68", dark: "#2a374e", light: "#546885", rx: 2, ry: 2 }), roughness: 0.94, side: "double" });
  const zabuA = mat("#3f4f68", { map: textures.fabric({ base: "#3f4f68", dark: "#2b374d", light: "#566885", rx: 2, ry: 2 }), roughness: 0.93 });
  const zabuB = mat("#9a5a3e", { map: textures.fabric({ base: "#9a5a3e", dark: "#70402c", light: "#b57659", rx: 2, ry: 2 }), roughness: 0.93 });
  const ochre = mat("#b28a4f", { map: textures.fabric({ base: "#b28a4f", dark: "#8c6a39", light: "#d0aa6c", rx: 2, ry: 2 }), roughness: 0.93 });
  const ashMat = mat("#4c4a47", { map: textures.stone({ photo: "ash", base: "#4c4a47", dark: "#2f2e2c", light: "#6b6863", rx: 2, ry: 2 }), roughness: 0.98 });
  const windowGlow = basic("#ffe7bd", { side: "double" });
  const lanternPane = basic("#ffdf9f");
  const specks = [basic("#ff8d3f"), basic("#ffb14f"), basic("#ff6e2e"), basic("#ffcf6a")];

  /* ---------- snowy ground, lane, path and hills ---------- */
  plane(100, 100, snowGround, 0, -0.03, 2, { rx: -M / 2, cast: false });
  box(36, 0.04, 4.6, laneMat, 0, 0.004, 8.2, { cast: false });
  for (let i = 0; i < 9; i++) {
    const x = -11 + i * 2.75;
    sphere(0.7, snow, x, 0.14, 5.75, { sx: 1.7, sy: 0.42, sz: 0.8, seg: 9, cast: false });
    sphere(0.7, snow, x + 0.8, 0.15, 10.65, { sx: 1.8, sy: 0.45, sz: 0.85, seg: 9, cast: false });
  }
  [[2.72, 5.9], [2.66, 4.95], [2.74, 4.1], [2.7, 3.58]].forEach(([x, z], i) => {
    cyl(0.44 + (i % 2) * 0.05, 0.47 + (i % 2) * 0.05, 0.08, 11, stoneMat, x, 0.025, z, { cast: false });
  });
  sphere(30, hillMat, -24, 4.6, -44, { sx: 1.45, sy: 0.42, sz: 0.72, seg: 22, cast: false, receive: false });
  sphere(26, hillMat2, 15, 4.0, -48, { sx: 1.5, sy: 0.4, sz: 0.75, seg: 22, cast: false, receive: false });
  sphere(24, mat("#93a8ba", { map: textures.plaster({ base: "#93a8ba", seed: 55, rx: 2, ry: 2 }), roughness: 0.96 }), 42, 3.2, -40, { sx: 1.35, sy: 0.38, sz: 0.7, seg: 22, cast: false, receive: false });
  sphere(19, mat("#6f8499", { map: textures.plaster({ base: "#6f8499", seed: 57, rx: 2, ry: 2 }), roughness: 0.96 }), -48, 2.8, -36, { sx: 1.25, sy: 0.4, sz: 0.7, seg: 20, cast: false, receive: false });

  /* ---------- main house shell ---------- */
  box(10.16, 2.7, 0.16, extPlaster, 0, 1.35, -3.28);
  box(0.16, 2.7, 6.4, extPlaster, -5.0, 1.35, 0);
  box(0.16, 2.7, 6.4, extPlaster, 5.0, 1.35, 0);
  box(6.7, 2.7, 0.16, extPlaster, -1.57, 1.35, 3.28);
  box(1.3, 2.7, 0.16, extPlaster, 4.27, 1.35, 3.28);
  box(1.52, 0.55, 0.16, extPlaster, 2.7, 2.425, 3.28);
  box(10.3, 0.26, 0.3, stoneMat, 0, 0.13, 3.34, { cast: false });
  box(10.3, 0.26, 0.3, stoneMat, 0, 0.13, -3.34, { cast: false });
  box(0.3, 0.26, 6.38, stoneMat, -5.04, 0.13, 0, { cast: false });
  box(0.3, 0.26, 6.38, stoneMat, 5.04, 0.13, 0, { cast: false });
  box(1.95, 0.16, 0.8, stoneMat, 2.7, 0.08, 3.9, { cast: false });
  box(1.55, 0.1, 0.55, stoneMat, 2.7, 0.05, 4.58, { cast: false });

  /* exterior posts, beams and sills */
  [-4.95, -2.5, -0.05, 1.86, 3.54, 4.95].forEach(x => box(0.16, 2.7, 0.12, darkWood, x, 1.35, 3.39));
  box(10.24, 0.2, 0.14, darkWood, 0, 2.6, 3.44);
  box(10.24, 0.14, 0.14, darkWood, 0, 0.27, 3.44);
  [-4.95, -1.7, 1.7, 4.95].forEach(x => box(0.16, 2.7, 0.12, darkWood, x, 1.35, -3.39));
  box(10.24, 0.2, 0.14, darkWood, 0, 2.6, -3.44);
  [-3.2, -1.05, 1.05, 3.2].forEach(z => {
    box(0.12, 2.7, 0.16, darkWood, -5.09, 1.35, z);
    box(0.12, 2.7, 0.16, darkWood, 5.09, 1.35, z);
  });
  box(0.14, 0.2, 6.76, darkWood, -5.09, 2.59, 0);
  box(0.14, 0.2, 6.76, darkWood, 5.09, 2.59, 0);

  /* gables, heavy thatched roof with deep snow */
  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 2.7); gShape.lineTo(3.55, 2.7); gShape.lineTo(0, 5.72); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  const gableMat = mat("#e9e2d4", { map: textures.plaster({ base: "#e9e2d4", seed: 15, rx: 1, ry: 1 }), roughness: 0.92, side: "double" });
  [-5.02, 5.02].forEach(x => {
    const gm = new T.Mesh(gGeo, gableMat);
    gm.rotation.y = M / 2; gm.position.set(x, 0, 0);
    ctx.add(gm, { cast: false });
  });
  box(12.9, 0.4, 5.75, thatchMat, 0, 4.47, 2.22, { rx: 0.68 });
  box(12.9, 0.4, 5.75, thatchMat, 0, 4.47, -2.22, { rx: -0.68 });
  box(12.75, 0.24, 5.58, snowRoofMat, 0, 4.8, 2.16, { rx: 0.68, cast: false });
  box(12.75, 0.24, 5.58, snowRoofMat, 0, 4.8, -2.16, { rx: -0.68, cast: false });
  rbox(12.9, 0.36, 0.95, 0.16, snow, 0, 6.52, 0, { cast: false });
  rbox(12.85, 0.3, 0.85, 0.14, snow, 0, 2.94, 4.3, { cast: false });
  rbox(12.85, 0.3, 0.85, 0.14, snow, 0, 2.94, -4.3, { cast: false });
  box(12.9, 0.15, 0.16, darkWood, 0, 2.62, 4.44, { cast: false });
  box(12.9, 0.15, 0.16, darkWood, 0, 2.62, -4.44, { cast: false });
  box(0.26, 0.22, 0.3, darkWood, -6.42, 6.34, 0);
  box(0.26, 0.22, 0.3, darkWood, 6.42, 6.34, 0);
  [-5.6, -4.5, -3.2, -2.4, -1.1, -0.3, 0.9, 2.2, 3.3, 4.7, 5.7].forEach((x, i) => {
    const len = [0.42, 0.28, 0.5, 0.34, 0.26, 0.46, 0.3, 0.38, 0.24, 0.5, 0.32][i];
    cyl(0, 0.045, len, 5, iceMat, x + (i % 2 ? 0.06 : -0.04), 2.84 - len / 2, 4.48 + (i % 2 ? 0.05 : 0), { cast: false });
  });
  /* ridge end caps, eave rafters, gutters and downpipes */
  box(0.36, 0.3, 0.5, darkWood, -6.46, 6.16, 0, { cast: false });
  box(0.36, 0.3, 0.5, darkWood, 6.46, 6.16, 0, { cast: false });
  for (let i = 0; i < 13; i++) {
    const x = -6 + i;
    box(0.09, 0.13, 0.8, darkWood, x, 2.5, 4.24, { cast: false });
    box(0.09, 0.13, 0.8, darkWood, x, 2.5, -4.24, { cast: false });
  }
  box(12.94, 0.11, 0.13, darkMetal, 0, 2.4, 4.66, { cast: false });
  box(12.94, 0.11, 0.13, darkMetal, 0, 2.4, -4.66, { cast: false });
  cyl(0.05, 0.05, 2.18, 8, darkMetal, 6.3, 1.31, 4.64, { cast: false });
  cyl(0.05, 0.05, 2.18, 8, darkMetal, -6.3, 1.31, -4.64, { cast: false });

  /* shoji facade panels and sliding entrance */
  function shojiPanel(x, y, z, w, h) {
    box(w, h, 0.035, shojiMat, x, y, z, { cast: false });
    box(w + 0.09, 0.07, 0.065, darkWood, x, y + h / 2, z + 0.012, { cast: false });
    box(w + 0.09, 0.07, 0.065, darkWood, x, y - h / 2, z + 0.012, { cast: false });
    box(0.07, h + 0.09, 0.065, darkWood, x - w / 2, y, z + 0.012, { cast: false });
    box(0.07, h + 0.09, 0.065, darkWood, x + w / 2, y, z + 0.012, { cast: false });
  }
  shojiPanel(-3.55, 1.62, 3.385, 1.92, 1.56);
  shojiPanel(-1.25, 1.62, 3.385, 1.58, 1.56);
  shojiPanel(4.25, 1.7, 3.385, 0.92, 0.92);
  box(2.04, 0.06, 0.2, darkWood, -3.55, 0.775, 3.42, { cast: false });
  box(1.7, 0.06, 0.2, darkWood, -1.25, 0.775, 3.42, { cast: false });
  box(1.04, 0.06, 0.2, darkWood, 4.25, 1.17, 3.42, { cast: false });
  box(0.16, 2.3, 0.2, darkWood, 1.86, 1.15, 3.36);
  box(0.16, 2.3, 0.2, darkWood, 3.54, 1.15, 3.36);
  box(1.52, 0.16, 0.2, darkWood, 2.7, 2.24, 3.36);
  function doorPanel(x) {
    box(0.46, 2.08, 0.055, shojiMat, x, 1.1, 3.42, { cast: false });
    box(0.52, 0.08, 0.085, darkWood, x, 2.14, 3.43);
    box(0.52, 0.08, 0.085, darkWood, x, 0.08, 3.43);
    box(0.075, 2.16, 0.085, darkWood, x - 0.23, 1.1, 3.43);
    box(0.075, 2.16, 0.085, darkWood, x + 0.23, 1.1, 3.43);
  }
  doorPanel(2.1); doorPanel(3.3);

  /* ---------- interior floors, ceiling and beams ---------- */
  box(9.86, 0.08, 6.44, floorWood, 0, 0.02, 0, { cast: false });
  box(4.65, 0.07, 5.9, tatamiLive, -2.45, 0.075, -0.04, { cast: false });
  box(4.45, 0.07, 1.7, genkanStone, 2.43, 0.035, 2.33, { cast: false });
  box(4.45, 0.11, 0.12, darkWood, 2.43, 0.055, 1.42, { cast: false });
  box(9.86, 0.08, 6.44, ceilingWood, 0, 2.78, 0, { cast: false });
  [-2.4, -0.9, 0.6, 2.1].forEach(z => box(9.86, 0.16, 0.16, darkWood, 0, 2.66, z, { cast: false }));
  box(0.17, 0.18, 6.44, darkWood, 0.09, 2.55, 0, { cast: false });
  box(9.86, 0.18, 0.16, darkWood, 0, 2.6, -0.75, { cast: false });
  [[-4.88, -3.12], [4.88, -3.12], [-4.88, 3.12], [4.88, 3.12]].forEach(([x, z]) => box(0.18, 2.7, 0.18, darkWood, x, 1.35, z));
  box(0.16, 2.7, 0.16, darkWood, 0.08, 1.35, -1.28);

  /* partial shoji screen between the kitchen and living room */
  box(0.055, 1.95, 1.72, shojiMat, 0.08, 1.09, -2.14, { cast: false });
  box(0.09, 0.1, 1.84, darkWood, 0.08, 2.11, -2.14, { cast: false });
  box(0.09, 0.12, 1.84, darkWood, 0.08, 0.15, -2.14, { cast: false });
  box(0.09, 2.1, 0.1, darkWood, 0.08, 1.08, -1.32, { cast: false });

  /* ---------- tatami living room and sunken irori ---------- */
  box(2.1, 1.6, 0.035, shojiMat, -1.15, 1.68, -3.18, { cast: false });
  box(2.2, 0.08, 0.08, darkWood, -1.15, 2.5, -3.14, { cast: false });
  box(0.52, 1.4, 0.025, scrollMat, -3.95, 1.68, -3.165, { cast: false });
  box(0.56, 0.06, 0.06, darkWood, -3.95, 2.4, -3.15, { cast: false });
  box(0.56, 0.06, 0.06, darkWood, -3.95, 0.96, -3.15, { cast: false });
  box(0.52, 0.08, 0.34, midWood, -3.95, 0.15, -2.92, { cast: false });
  cyl(0.09, 0.13, 0.32, 12, ceramic, -3.95, 0.35, -2.92);
  cyl(0.018, 0.022, 0.62, 6, barkMat, -3.86, 0.76, -2.91, { rz: -0.25 });
  [[-3.66, 1.02, -2.9], [-3.99, 1.06, -2.88], [-3.8, 1.15, -2.92]].forEach(([x, y, z]) => sphere(0.055, mat("#b0412f", { map: textures.plaster({ base: "#b0412f", seed: 47, rx: 1, ry: 1 }), roughness: 0.7 }), x, y, z, { cast: false }));

  const iroriX = -2.35, iroriZ = -0.75;
  box(1.55, 0.16, 0.24, darkWood, iroriX, 0.21, iroriZ - 0.68);
  box(1.55, 0.16, 0.24, darkWood, iroriX, 0.21, iroriZ + 0.68);
  box(0.24, 0.16, 1.16, darkWood, iroriX - 0.68, 0.21, iroriZ);
  box(0.24, 0.16, 1.16, darkWood, iroriX + 0.68, 0.21, iroriZ);
  box(1.16, 0.04, 1.16, ashMat, iroriX, 0.14, iroriZ, { cast: false });
  [[-0.18, 0.25, 0.04, 0], [0.12, 0.25, -0.08, 1], [0.02, 0.25, 0.2, 2], [-0.1, 0.25, -0.22, 3], [0.22, 0.25, 0.14, 1]].forEach(([dx, y, dz, c]) => {
    sphere(0.055 + (c % 2) * 0.015, specks[c], iroriX + dx, y, iroriZ + dz, { sy: 0.55, seg: 8, cast: false });
  });
  [[-0.3, 0.24, -0.1, 0.55, 0.2], [0.18, 0.24, 0.15, 0.45, -0.5], [0, 0.25, 0.28, 0.4, 0.9]].forEach(([dx, y, dz, len, ry]) => {
    cyl(0.045, 0.05, len, 7, barkMat, iroriX + dx, y, iroriZ + dz, { rx: M / 2, ry, cast: false });
  });
  const flames = [];
  [[-0.14, 0.06, 0.1], [0.06, -0.08, 0.16], [0.1, 0.12, 0.12], [-0.02, 0.02, 0.09]].forEach(([dx, dz, h], i) => {
    const f = cyl(0, 0.065, h, 7, basic("#ffcf7a", { transparent: true, opacity: 0.85, side: "double", depthWrite: false }), iroriX + dx, 0.28 + h / 2, iroriZ + dz, { cast: false });
    flames.push({ m: f, h, ph: i * 1.7 });
  });
  cyl(0.012, 0.012, 0.95, 6, iron, iroriX, 2.11, iroriZ, { cast: false });
  const hd = new T.Mesh(new T.TorusGeometry(0.23, 0.022, 6, 16, M), iron);
  hd.position.set(iroriX, 1.42, iroriZ); ctx.add(hd, { cast: false });
  cyl(0.2, 0.24, 0.24, 16, iron, iroriX, 1.29, iroriZ);
  cyl(0.13, 0.18, 0.07, 14, iron, iroriX, 1.435, iroriZ);
  sphere(0.035, iron, iroriX, 1.49, iroriZ, { cast: false });
  cyl(0.032, 0.055, 0.34, 8, iron, iroriX + 0.31, 1.33, iroriZ, { rz: -0.9 });
  rbox(0.58, 0.09, 0.58, 0.04, zabuA, iroriX - 1.05, 0.16, iroriZ + 0.18, { cast: false });
  rbox(0.58, 0.09, 0.58, 0.04, zabuB, iroriX + 1.05, 0.16, iroriZ - 0.1, { cast: false });
  rbox(0.58, 0.09, 0.58, 0.04, zabuA, iroriX + 0.1, 0.16, iroriZ + 1.05, { cast: false });
  rbox(0.58, 0.09, 0.58, 0.04, zabuB, iroriX - 0.08, 0.16, iroriZ - 1.08, { cast: false });
  const tray = cyl(0.36, 0.36, 0.035, 16, darkWood, -0.55, 0.145, 0.95, { cast: false });
  const teapot = sphere(0.11, ceramic, -0.62, 0.24, 0.93, { sy: 0.8, seg: 12 });
  cyl(0.018, 0.03, 0.16, 7, ceramic, -0.49, 0.25, 0.93, { rz: -1.05 });
  [[-0.38, 0.955], [-0.55, 1.08], [-0.74, 1.07]].forEach(([x, z]) => cyl(0.045, 0.038, 0.065, 10, white, x, 0.195, z, { cast: false }));

  /* tansu chest, lamp and low writing table */
  rbox(0.46, 1.06, 1.32, 0.025, midWood, -4.63, 0.65, 0.9);
  box(0.5, 0.07, 1.4, darkWood, -4.62, 1.2, 0.9);
  [0.5, 0.75, 1.0].forEach(y => {
    box(0.03, 0.21, 1.16, counterDark, -4.39, y, 0.9, { cast: false });
    box(0.05, 0.035, 0.28, iron, -4.37, y, 0.9, { cast: false });
  });
  box(0.38, 0.05, 0.42, darkWood, -4.62, 0.33, 1.16);
  const lampBase = cyl(0.07, 0.1, 0.26, 12, ceramic, -4.62, 1.37, 0.6);
  const lampShade = cyl(0.13, 0.2, 0.22, 14, mat("#efe4cb", { map: textures.plaster({ base: "#efe4cb", seed: 49, photo: "paper", rx: 2, ry: 1 }), roughness: 0.9, emissive: "#ffd9a0", emissiveIntensity: 0.4 }), -4.62, 1.64, 0.6);
  const livingBulb = sphere(0.045, basic("#fff0cc"), -4.62, 1.54, 0.6, { cast: false });
  rbox(1.5, 0.07, 0.62, 0.025, midWood, -1.15, 0.45, 1.95);
  [[-1.78, 1.7], [-0.52, 1.7], [-1.78, 2.2], [-0.52, 2.2]].forEach(([x, z]) => rbox(0.07, 0.34, 0.07, 0.015, darkWood, x, 0.24, z));
  [0, 1].forEach(row => [-0.14, 0, 0.14].forEach((dz, k) => {
    if (row && k === 2) return;
    cyl(0.05, 0.05, 0.5, 7, barkMat, -3.36 + (row ? 0.09 : 0), 0.165 + row * 0.09, 0.95 + dz, { rx: M / 2, cast: false });
  }));
  box(0.42, 0.03, 0.32, white, -1.35, 0.5, 1.92, { ry: 0.2 });
  box(0.06, 0.02, 0.22, iron, -1.32, 0.525, 1.92, { ry: 0.2 });
  box(0.3, 0.05, 0.38, basic("#e8dfc9"), -0.9, 0.51, 1.98, { ry: -0.15 });

  /* ---------- kitchen ---------- */
  rbox(1.8, 0.82, 0.62, 0.02, counterMat, 1.25, 0.49, -2.86);
  rbox(1.88, 0.06, 0.68, 0.02, worktopMat, 1.25, 0.93, -2.85);
  box(1.7, 0.1, 0.56, counterDark, 1.25, 0.11, -2.88, { cast: false });
  [0.62, 1.25, 1.88].forEach((x, i) => {
    rbox(0.56, 0.68, 0.035, 0.02, i === 1 ? counterDark : counterMat, x, 0.52, -2.53, { cast: false });
    box(0.18, 0.035, 0.035, steel, x, 0.72, -2.5, { cast: false });
  });
  box(0.52, 0.03, 0.42, steel, 0.8, 0.965, -2.85, { cast: false });
  box(0.44, 0.02, 0.34, darkMetal, 0.8, 0.975, -2.85, { cast: false });
  cyl(0.022, 0.022, 0.34, 8, steel, 0.8, 1.13, -3.02, { cast: false });
  box(0.05, 0.045, 0.28, steel, 0.8, 1.29, -2.9, { cast: false });
  cyl(0.016, 0.016, 0.12, 6, steel, 0.93, 1.08, -3.02, { rz: M / 2, cast: false });
  box(0.48, 0.03, 0.46, darkMetal, 1.66, 0.97, -2.83, { cast: false });
  cyl(0.095, 0.095, 0.022, 16, iron, 1.54, 0.996, -2.83, { cast: false });
  cyl(0.095, 0.095, 0.022, 16, iron, 1.78, 0.996, -2.83, { cast: false });
  cyl(0.135, 0.12, 0.16, 14, mat("#6e7b82", { map: textures.stone({ photo: "metal", base: "#6e7b82", dark: "#4c585f", light: "#9aa7ae", rx: 1, ry: 1 }), roughness: 0.35, metalness: 0.45 }), 1.54, 1.09, -2.82);
  cyl(0.145, 0.145, 0.025, 14, darkMetal, 1.54, 1.18, -2.82, { cast: false });
  sphere(0.04, darkMetal, 1.54, 1.21, -2.82, { cast: false });
  cyl(0.15, 0.12, 0.07, 14, iron, 1.79, 1.035, -2.82);
  cyl(0.025, 0.025, 0.34, 7, darkWood, 1.97, 1.04, -2.82, { rz: -1.35, cast: false });
  box(1.75, 0.045, 0.3, midWood, 1.25, 1.98, -3.07, { cast: false });
  box(1.55, 0.04, 0.26, midWood, 1.3, 1.55, -3.08, { cast: false });
  [[0.62, 1.98, 0.13, "#c98b4b"], [0.85, 1.98, 0.11, "#6c7b58"], [1.06, 1.98, 0.14, "#b4573f"], [1.85, 1.98, 0.12, "#8d6e4f"]].forEach(([x, y, r, c]) => {
    cyl(0.055, 0.06, 0.15, 10, mat(c, { map: textures.stone({ photo: "stonefloor", base: c, dark: "#7a6a52", light: "#eadfc8", rx: 1, ry: 1 }), roughness: 0.5 }), x, y + 0.075, -3.07);
  });
  [1.35, 1.55, 1.72].forEach((x, i) => { cyl(0.075, 0.06, 0.07, 12, white, x, 2.04 + i * 0.06, -3.06, { cast: false }); });
  [0.95, 1.12, 1.3].forEach(x => { cyl(0.012, 0.012, 0.3, 6, steel, x, 1.38, -2.98, { cast: false }); sphere(0.045, steel, x, 1.23, -2.98, { sy: 0.5, cast: false }); });
  box(1.44, 1.04, 0.07, darkWood, 1.25, 1.72, -3.16, { cast: false });
  box(1.28, 0.88, 0.03, windowViewMat, 1.25, 1.72, -3.11, { cast: false });
  box(0.04, 0.88, 0.055, darkWood, 1.25, 1.72, -3.09, { cast: false });
  box(1.28, 0.04, 0.055, darkWood, 1.25, 1.72, -3.09, { cast: false });
  rbox(0.6, 1.58, 0.64, 0.05, fridgeMat, 2.43, 0.85, -2.76);
  box(0.025, 0.02, 0.6, counterDark, 2.11, 1.0, -2.76, { cast: false });
  box(0.035, 0.42, 0.045, steel, 2.09, 1.15, -2.56, { cast: false });
  box(0.035, 0.28, 0.045, steel, 2.09, 1.15, -2.94, { cast: false });
  rbox(0.74, 0.16, 0.56, 0.04, steel, 1.62, 2.2, -2.92, { cast: false });
  box(0.58, 0.08, 0.44, darkMetal, 1.62, 2.13, -2.94, { cast: false });
  cyl(0.07, 0.07, 0.42, 10, darkMetal, 1.62, 2.5, -3.06, { cast: false });
  rbox(0.34, 0.025, 0.22, 0.01, midWood, 1.12, 0.975, -2.78, { cast: false });

  /* ---------- hot-spring bath ---------- */
  box(0.12, 2.7, 2.42, intPlaster, 2.78, 1.35, -1.99);
  box(2.34, 2.7, 0.12, intPlaster, 3.89, 1.35, 0.44);
  box(0.16, 0.18, 1.24, darkWood, 2.78, 2.55, -0.2);
  [-0.56, -0.2, 0.16].forEach((z, i) => box(0.025, 0.56 + (i === 1 ? 0.04 : 0), 0.35, norenMat, 2.76, 2.16, z, { cast: false }));
  box(2.05, 0.08, 3.45, bathFloor, 3.86, 0.05, -1.37, { cast: false });
  box(2.02, 2.05, 0.04, bathTile, 3.88, 1.16, -3.18, { cast: false });
  box(0.04, 2.05, 3.4, bathTile, 4.9, 1.16, -1.42, { cast: false });
  box(0.04, 2.05, 2.18, bathTile, 2.85, 1.16, -1.95, { cast: false });
  box(2.0, 2.05, 0.04, bathTile, 3.87, 1.16, 0.37, { cast: false });
  cyl(0.8, 0.72, 0.78, 22, tubWood, 4.0, 0.42, -1.95);
  const rim = new T.Mesh(new T.TorusGeometry(0.76, 0.06, 8, 24), tubWood);
  rim.rotation.x = M / 2; rim.position.set(4.0, 0.84, -1.95); ctx.add(rim, { cast: false });
  const bathWaterMesh = cyl(0.68, 0.68, 0.035, 22, bathWater, 4.0, 0.815, -1.95, { cast: false });
  [[3.18, 0.12, -2.48, 0.28], [4.73, 0.13, -1.25, 0.24], [3.32, 0.15, -1.3, 0.22], [4.64, 0.11, -2.6, 0.2]].forEach(([x, y, z, r]) => {
    sphere(r, stoneMat, x, y, z, { sx: 1.25, sy: 0.7, sz: 1.05, seg: 10 });
  });
  cyl(0.04, 0.04, 0.9, 8, mat("#a8a86a", { map: textures.wood({ photo: "bamboo", base: "#a8a86a", dark: "#6f7045", light: "#c9c98a", rx: 2, ry: 1 }), roughness: 0.8 }), 4.52, 1.06, -2.52, { rz: M / 2, cast: false });
  cyl(0.22, 0.19, 0.3, 14, tubWood, 3.05, 0.19, -2.32);
  box(0.46, 0.055, 0.32, tubWood, 3.05, 0.31, -2.86);
  [[2.86, -2.72], [3.24, -2.72], [2.86, -3.0], [3.24, -3.0]].forEach(([x, z]) => box(0.05, 0.26, 0.05, darkWood, x, 0.16, z));
  rbox(0.3, 0.055, 0.22, 0.02, white, 3.05, 0.365, -2.86, { cast: false });
  box(0.92, 0.72, 0.06, darkWood, 3.95, 1.95, -3.125, { cast: false });
  box(0.78, 0.58, 0.03, bathWindowMat, 3.95, 1.95, -3.075, { cast: false });
  box(0.03, 0.58, 0.05, darkWood, 3.95, 1.95, -3.055, { cast: false });
  box(0.78, 0.03, 0.05, darkWood, 3.95, 1.95, -3.055, { cast: false });
  [[0.3, 0.77], [0.66, 0.8]].forEach(([y, r]) => {
    const hoop = new T.Mesh(new T.TorusGeometry(r, 0.024, 6, 24), iron);
    hoop.rotation.x = M / 2; hoop.position.set(4.0, y, -1.95); ctx.add(hoop, { cast: false });
  });
  rbox(0.52, 0.025, 0.34, 0.01, mat("#3d4e68", { map: textures.fabric({ base: "#3d4e68", dark: "#2a374e", light: "#546885", rx: 2, ry: 2 }), roughness: 0.94 }), 3.06, 0.1025, -1.25, { cast: false });
  cyl(0.028, 0.028, 0.66, 8, steel, 3.12, 0.42, -1.95, { cast: false });
  cyl(0.025, 0.025, 0.22, 8, steel, 3.22, 0.74, -1.95, { rz: M / 2, cast: false });
  box(0.74, 0.04, 0.16, midWood, 3.1, 1.32, -3.08, { cast: false });
  cyl(0.045, 0.05, 0.2, 10, ceramic, 2.94, 1.44, -3.08, { cast: false });
  cyl(0.04, 0.045, 0.15, 10, white, 3.14, 1.415, -3.08, { cast: false });
  cyl(0.03, 0.035, 0.17, 10, white, 3.3, 1.425, -3.08, { cast: false });

  /* ---------- genkan entry and noren ---------- */
  rbox(1.3, 0.07, 0.44, 0.025, midWood, 4.35, 0.5, 2.3);
  [[3.78, 2.12], [4.92, 2.12], [3.78, 2.48], [4.92, 2.48]].forEach(([x, z]) => box(0.08, 0.46, 0.08, darkWood, x, 0.29, z));
  rbox(0.96, 0.07, 0.36, 0.03, zabuA, 4.3, 0.57, 2.3, { cast: false });
  rbox(0.34, 0.1, 0.3, 0.03, ochre, 3.86, 0.64, 2.32, { cast: false });
  rbox(0.36, 0.64, 0.72, 0.03, midWood, 4.72, 0.38, 1.72);
  cyl(0.11, 0.12, 0.42, 12, darkMetal, 3.98, 0.28, 2.98);
  cyl(0.018, 0.02, 0.8, 6, norenMat, 3.95, 0.47, 2.97, { rz: 0.09 });
  cyl(0.018, 0.02, 0.74, 6, ochre, 4.02, 0.44, 3.0, { rz: -0.07 });
  box(0.035, 0.2, 0.22, counterDark, 4.53, 0.42, 1.56, { cast: false });
  box(0.035, 0.2, 0.22, counterDark, 4.53, 0.42, 1.84, { cast: false });
  cyl(0.14, 0.11, 0.5, 12, ceramic, 3.68, 0.31, 2.96);
  [0.58, 0.62].forEach((h, i) => {
    cyl(0.018, 0.018, h, 6, mat(i ? "#7a4a3a" : "#2f4d6d", { map: textures.fabric({ base: i ? "#7a4a3a" : "#2f4d6d", dark: i ? "#593126" : "#1e3652", light: i ? "#9c6957" : "#4c6c8e", rx: 1, ry: 1 }), roughness: 0.7 }), 3.64 + i * 0.08, 0.42 + h / 2, 2.93 + i * 0.04, { rz: i ? -0.1 : 0.08 });
  });
  [[3.3, 0.09, 2.86], [3.44, 0.09, 2.86]].forEach(([x, y, z]) => rbox(0.11, 0.06, 0.28, 0.025, mat("#8c4f3b", { map: textures.fabric({ base: "#8c4f3b", dark: "#633322", light: "#b0705a", rx: 1, ry: 1 }), roughness: 0.85 }), x, y, z, { cast: false }));
  [[3.04, 0.09, 2.36], [3.18, 0.09, 2.36]].forEach(([x, y, z]) => rbox(0.11, 0.06, 0.28, 0.025, mat("#3e4a55", { map: textures.fabric({ base: "#3e4a55", dark: "#28313b", light: "#5b6b7a", rx: 1, ry: 1 }), roughness: 0.88 }), x, y, z, { cast: false }));
  box(2.2, 0.06, 0.06, darkWood, 2.04, 2.42, 1.48);
  [[1.14, 0.52], [1.58, 0.57], [2.02, 0.5], [2.46, 0.58], [2.9, 0.52]].forEach(([x, h]) => {
    box(0.41, h, 0.025, norenMat, x, 2.39 - h / 2, 1.48, { cast: false });
  });
  box(0.06, 0.08, 1.05, midWood, 4.86, 1.62, 2.55);
  [[2.3, 2.45], [2.62, 2.55], [2.94, 2.45]].forEach(([z]) => cyl(0.025, 0.025, 0.14, 6, iron, 4.83, 1.56, z, { rz: M / 2, cast: false }));
  rbox(0.16, 0.8, 0.44, 0.07, mat("#556778", { map: textures.fabric({ base: "#556778", dark: "#3d4e5e", light: "#728596", rx: 2, ry: 2 }), roughness: 0.94 }), 4.68, 1.16, 2.62, { cast: false });

  /* ---------- storehouse, garden and snow details ---------- */
  box(3.15, 0.32, 4.05, stoneMat, 8.2, 0.16, -1.8, { cast: false });
  box(2.9, 2.5, 3.8, kuraPlaster, 8.2, 1.6, -1.8);
  box(2.96, 0.55, 3.86, darkWood, 8.2, 0.56, -1.8);
  box(2.96, 0.14, 3.86, darkWood, 8.2, 2.83, -1.8);
  box(2.45, 0.16, 4.75, roofTile, 7.31, 3.37, -1.8, { rz: 0.52 });
  box(2.45, 0.16, 4.75, roofTile, 9.09, 3.37, -1.8, { rz: -0.52 });
  box(2.32, 0.18, 4.62, snowRoofMat, 7.3, 3.62, -1.8, { rz: 0.52, cast: false });
  box(2.32, 0.18, 4.62, snowRoofMat, 9.1, 3.62, -1.8, { rz: -0.52, cast: false });
  rbox(0.62, 0.22, 4.86, 0.08, snow, 8.2, 4.0, -1.8, { cast: false });
  box(1.25, 1.92, 0.09, darkWood, 8.2, 1.12, 0.13);
  box(1.35, 0.12, 0.12, midWood, 8.2, 2.12, 0.14);
  box(0.9, 0.62, 0.07, darkWood, 8.2, 2.35, 0.135, { cast: false });
  box(0.76, 0.48, 0.04, basic("#2f353a"), 8.2, 2.35, 0.17, { cast: false });
  box(0.12, 1.96, 0.14, darkWood, 7.5, 1.3, 0.16);
  box(0.12, 1.96, 0.14, darkWood, 8.9, 1.3, 0.16);
  rbox(1.5, 0.09, 0.36, 0.025, stoneMat, 8.2, 0.365, 0.38, { cast: false });
  [7.2, 9.2].forEach(x => { cyl(0.05, 0.055, 1.0, 5, iceMat, x, 2.66, 0.42, { cast: false }); });
  cyl(0.32, 0.26, 0.18, 12, stoneMat, 6.1, 0.09, 1.9);
  box(0.24, 1.0, 0.24, stoneMat, 6.1, 0.64, 1.9);
  box(0.08, 0.42, 0.08, stoneMat, 5.92, 1.36, 1.72);
  box(0.08, 0.42, 0.08, stoneMat, 6.28, 1.36, 1.72);
  box(0.08, 0.42, 0.08, stoneMat, 5.92, 1.36, 2.08);
  box(0.08, 0.42, 0.08, stoneMat, 6.28, 1.36, 2.08);
  box(0.3, 0.3, 0.3, basic("#ffd898"), 6.1, 1.36, 1.9, { cast: false });
  box(0.2, 0.26, 0.025, lanternPane, 6.1, 1.36, 2.14, { cast: false });
  box(0.025, 0.26, 0.2, lanternPane, 5.86, 1.36, 1.9, { cast: false });
  box(0.025, 0.26, 0.2, lanternPane, 6.34, 1.36, 1.9, { cast: false });
  box(0.74, 0.15, 0.74, stoneMat, 6.1, 1.645, 1.9);
  rbox(0.74, 0.16, 0.74, 0.07, snow, 6.1, 1.78, 1.9, { cast: false });
  cyl(0.55, 0.58, 0.26, 16, stoneMat, 5.75, 0.13, 0.55, { cast: false });
  cyl(0.43, 0.43, 0.03, 16, bathWater, 5.75, 0.265, 0.55, { cast: false });

  /* snow-capped pines and firs around the grounds */
  function snowyPine(x, z, h, s) {
    cyl(0.1 * s, 0.17 * s, h * 0.55, 7, barkMat, x, h * 0.275, z, { cast: false });
    for (let k = 0; k < 4; k++) {
      const rr = (1.45 - k * 0.27) * s, yy = h * (0.34 + k * 0.17), len = h * 0.24 * (1 - k * 0.1);
      cyl(0, rr, len, 9, pineMat, x, yy, z, { cast: false });
      cyl(0, rr * 0.72, len * 0.36, 9, snow, x, yy + len * 0.38, z, { cast: false });
    }
  }
  snowyPine(-7.7, -2.4, 6.2, 1.15);
  snowyPine(-6.9, 3.2, 4.8, 0.95);
  snowyPine(6.35, 4.4, 5.0, 0.95);
  snowyPine(11.2, -4.8, 6.4, 1.15);
  snowyPine(-10.2, 0.9, 6.6, 1.2);
  snowyPine(0.6, -8.4, 6.8, 1.1);
  snowyPine(-4.2, -9.2, 5.6, 1.0);
  snowyPine(5.6, -9.6, 6.0, 1.05);

  /* low snow drifts along the house and lane */
  [-4.1, -2.7, -1.2, 0.6, 4.3].forEach((x, i) => sphere(0.62, snow, x, 0.17, 3.72 + (i % 2) * 0.12, { sx: 1.35, sy: 0.5, sz: 0.7, seg: 9, cast: false }));
  [-4.2, -1.8, 1.0, 3.8].forEach((x, i) => sphere(0.66, snow, x, 0.17, -3.74, { sx: 1.4, sy: 0.5, sz: 0.72, seg: 9, cast: false }));
  sphere(0.7, snow, 9.6, 0.2, 0.08, { sx: 1.25, sy: 0.55, sz: 0.8, seg: 9, cast: false });
  sphere(0.7, snow, 6.9, 0.2, 0.08, { sx: 1.3, sy: 0.55, sz: 0.8, seg: 9, cast: false });

  /* front fence with a cleared opening for the stone path */
  function fenceRun(x0, x1, z) {
    const n = Math.max(2, Math.round((x1 - x0) / 1.1));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      box(0.12, 0.92, 0.12, darkWood, x, 0.46, z);
      box(0.18, 0.12, 0.18, snow, x, 0.96, z, { cast: false });
    }
    box(x1 - x0, 0.09, 0.07, midWood, (x0 + x1) / 2, 0.68, z);
    box(x1 - x0, 0.09, 0.07, midWood, (x0 + x1) / 2, 0.36, z);
    box(x1 - x0, 0.07, 0.2, snow, (x0 + x1) / 2, 0.77, z, { cast: false });
  }
  fenceRun(-8.0, 1.25, 5.55);
  fenceRun(4.25, 8.2, 5.55);
  cyl(0.07, 0.08, 1.7, 7, midWood, 1.55, 0.85, 5.55);
  box(0.28, 0.06, 0.06, midWood, 1.72, 1.5, 5.55);
  sphere(0.16, snow, 1.55, 1.75, 5.55, { sy: 0.6, seg: 9, cast: false });

  /* ---------- lights ---------- */
  const iroriLight = light.point("#ffb469", 1.05, iroriX, 1.5, iroriZ, { distance: 6.8, decay: 1.2 });
  const kitchenLight = light.point("#ffe2bd", 0.58, 1.25, 2.35, -1.7, { distance: 5.8, decay: 1.2 });
  const bathLight = light.point("#ffd9b0", 0.68, 3.9, 2.3, -1.8, { distance: 4.8, decay: 1.2 });
  const genkanLight = light.point("#ffe7c4", 0.44, 2.7, 2.4, 2.2, { distance: 5.2, decay: 1.2 });
  box(0.5, 0.035, 0.5, windowGlow, -2.35, 2.61, -0.75, { cast: false });
  box(0.36, 0.035, 0.36, windowGlow, 1.3, 2.66, -1.9, { cast: false });
  box(0.3, 0.035, 0.3, windowGlow, 3.9, 2.66, -1.8, { cast: false });
  box(0.3, 0.035, 0.3, windowGlow, 2.7, 2.68, 2.2, { cast: false });

  /* ---------- steam, flames, drifting snow ---------- */
  function addSteam(x, y, z, r, rise, spread) {
    const m = new T.Mesh(new T.SphereGeometry(r, 8, 6), basic("#f5f9fc", { transparent: true, opacity: 0.12, depthWrite: false }));
    m.position.set(x, y, z); ctx.add(m, { cast: false, receive: false });
    return { m, x, y, z, r, rise, spread, ph: (x * 0.7 + z * 0.3) % 1 };
  }
  const steam = [];
  for (let i = 0; i < 4; i++) steam.push(addSteam(iroriX + 0.02 + (i - 1.5) * 0.08, 1.72 + i * 0.06, iroriZ + (i % 2 ? 0.06 : -0.04), 0.09 + i * 0.015, 0.0, 0.1));
  const kettleSteam = [];
  for (let i = 0; i < 4; i++) {
    const m = new T.Mesh(new T.SphereGeometry(0.085, 8, 6), basic("#f5f9fc", { transparent: true, opacity: 0.16, depthWrite: false }));
    m.position.set(iroriX + 0.28 + i * 0.05, 1.55 + i * 0.22, iroriZ); ctx.add(m, { cast: false, receive: false });
    kettleSteam.push({ m, ph: i / 4 });
  }
  const bathSteam = [];
  for (let i = 0; i < 5; i++) {
    const m = new T.Mesh(new T.SphereGeometry(0.16 + (i % 2) * 0.04, 8, 6), basic("#f5f9fc", { transparent: true, opacity: 0.14, depthWrite: false }));
    m.position.set(3.8 + (i - 2) * 0.16, 1.02 + i * 0.16, -1.95 + (i % 2 ? 0.18 : -0.14)); ctx.add(m, { cast: false, receive: false });
    bathSteam.push({ m, ph: i / 5, x: 3.8 + (i - 2) * 0.16, z: -1.95 + (i % 2 ? 0.18 : -0.14) });
  }
  const basinSteam = [];
  for (let i = 0; i < 3; i++) {
    const m = new T.Mesh(new T.SphereGeometry(0.13, 8, 6), basic("#eef5fa", { transparent: true, opacity: 0.12, depthWrite: false }));
    m.position.set(5.75 + (i - 1) * 0.16, 0.42 + i * 0.2, 0.55 + (i % 2 ? 0.1 : -0.08)); ctx.add(m, { cast: false, receive: false });
    basinSteam.push({ m, ph: i / 3, x: 5.75 + (i - 1) * 0.16, z: 0.55 + (i % 2 ? 0.1 : -0.08) });
  }
  let snowFall = null, snowFallBase = null;
  if (!reduce) {
    const count = narrow ? 45 : 80;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -11 + ((i * 73) % 97) / 97 * 22;
      pos[i * 3 + 1] = 0.2 + ((i * 41) % 100) / 100 * 6.4;
      pos[i * 3 + 2] = 4.5 + ((i * 29) % 100) / 100 * 8.5;
    }
    const sg = new T.BufferGeometry(); sg.setAttribute("position", new T.BufferAttribute(pos, 3));
    const sm = new T.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: 0.78, depthWrite: false, sizeAttenuation: true });
    snowFall = new T.Points(sg, sm); snowFall.frustumCulled = false;
    ctx.scene.add(snowFall);
    snowFallBase = Array.from(pos);
  }

  ctx.onFrame((now) => {
    if (reduce) { iroriLight.intensity = 1.05; return; }
    const t = now * 0.001;
    flames.forEach((f, i) => {
      f.m.scale.y = 1 + Math.sin(t * 4.2 + i * 2.1) * 0.16;
      f.m.scale.x = f.m.scale.z = 1 + Math.sin(t * 3.1 + i) * 0.08;
      f.m.rotation.y = t * 0.4 + i;
    });
    iroriLight.intensity = 1.05;
    kettleSteam.forEach((s, i) => {
      const p = ((t * 0.22 + s.ph) % 1 + 1) % 1;
      s.m.position.set(iroriX + 0.28 + Math.sin(p * 5 + i) * 0.06 + p * 0.08, 1.55 + p * 0.78, iroriZ + Math.cos(p * 4 + i) * 0.05);
      const sc = 0.6 + p * 1.7; s.m.scale.set(sc, sc, sc);
      s.m.material.opacity = Math.sin(p * M) * 0.15;
    });
    bathSteam.forEach((s, i) => {
      const p = ((t * 0.16 + s.ph) % 1 + 1) % 1;
      s.m.position.set(s.x + Math.sin(p * 4 + i) * 0.12, 1.02 + p * 1.18, s.z + Math.cos(p * 3.4 + i) * 0.1);
      const sc = 0.65 + p * 1.8; s.m.scale.set(sc, sc * 0.9, sc);
      s.m.material.opacity = Math.sin(p * M) * 0.18;
    });
    basinSteam.forEach((s, i) => {
      const p = ((t * 0.2 + s.ph) % 1 + 1) % 1;
      s.m.position.set(s.x + Math.sin(p * 4.5 + i) * 0.1, 0.42 + p * 0.95, s.z + Math.cos(p * 3.2 + i) * 0.08);
      const sc = 0.6 + p * 1.6; s.m.scale.set(sc, sc * 0.9, sc);
      s.m.material.opacity = Math.sin(p * M) * 0.13;
    });
    bathWaterMesh.scale.set(1 + Math.sin(t * 1.6) * 0.006, 1, 1 + Math.cos(t * 1.3) * 0.006);
    if (snowFall) {
      const arr = snowFall.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const b = snowFallBase;
        arr[i + 1] = b[i + 1] - ((t * 0.38 + (i % 17) * 0.11) % 6.2);
        if (arr[i + 1] < 0.05) arr[i + 1] += 6.2;
        arr[i] = b[i] + Math.sin(t * 0.7 + i * 0.37) * 0.22;
        arr[i + 2] = b[i + 2] + Math.cos(t * 0.5 + i * 0.23) * 0.12;
      }
      snowFall.geometry.attributes.position.needsUpdate = true;
    }
  });

  return {
    fov: 60,
    exposure: 1.0,
    shots: [
      {
        key: "Arrival", title: "A snow-belt farmhouse in Zao",
        text: "This farmhouse sits in the snowy Zao hills, with a heavy thatched roof, a storehouse and a lane cleared through winter snow.",
        eye: V(-8.8, 1.78, 9.3), look: V(0.2, 2.55, 0.6), hold: 3.4
      },
      {
        key: "Genkan", title: "Genkan: stone floor and timber step",
        text: "A stone genkan, bench and indigo noren mark the entrance of this home, with the new kitchen just beyond the step.",
        eye: V(2.7, 1.66, 2.55), look: V(1.6, 0.86, -0.5), hold: 3.0, travel: 5.2,
        via: [V(-8.0, 1.78, 10.3), V(-4.8, 1.77, 9.1), V(-1.6, 1.75, 8.0), V(0.8, 1.72, 7.6), V(2.7, 1.68, 6.2), V(2.7, 1.66, 4.2)],
        lookVia: [V(0.8, 2.2, 1.2), V(2.7, 1.5, 3.0), V(2.3, 1.0, 1.2)]
      },
      {
        key: "Irori", title: "Tatami room around the sunken hearth",
        text: "Tatami mats, dark beams and a sunken irori define the living room; an iron kettle hangs above the glowing coals in this room.",
        eye: V(0.2, 1.6, 1.65), look: V(-2.35, 0.62, -0.75), hold: 3.2, travel: 4.6,
        via: [V(2.05, 1.64, 2.08), V(1.25, 1.62, 1.9)],
        lookVia: [V(0.6, 1.1, -0.2)]
      },
      {
        key: "Kitchen", title: "A compact new kitchen at the back",
        text: "The renovation adds a bright kitchen with a grey worktop, steel sink, two burners and open shelves beside a window facing the snow.",
        eye: V(0.42, 1.58, 0.45), look: V(1.45, 0.98, -2.8), hold: 3.0, travel: 4.0,
        via: [V(0.9, 1.6, 1.42), V(0.74, 1.58, 0.95)],
        lookVia: [V(1.2, 1.1, -1.6)]
      },
      {
        key: "Bath", title: "Hot-spring bath behind a noren",
        text: "A cedar hot-spring tub steams in a tiled room at the back, with a bucket, stool and a frosted window onto the snowy garden.",
        eye: V(1.66, 1.6, 0.36), look: V(3.95, 0.82, -1.7), hold: 3.1, travel: 4.2,
        via: [V(0.68, 1.58, 0.4), V(1.1, 1.6, 0.3)],
        lookVia: [V(2.5, 1.2, -1.0)]
      },
      {
        key: "Storehouse", title: "Snowy lane and the old storehouse",
        text: "Outside, a plaster storehouse and snow-capped lantern stand beside the lane, where the home's hot-spring steam drifts across the garden.",
        eye: V(4.7, 1.7, 4.9), look: V(7.6, 1.5, -1.1), hold: 3.3, travel: 5.0,
        via: [V(1.5, 1.62, 1.2), V(2.1, 1.66, 2.2), V(2.7, 1.68, 3.2), V(2.75, 1.7, 4.9), V(3.9, 1.72, 5.4)],
        lookVia: [V(1.8, 1.2, 0.0), V(3.0, 1.4, 3.4), V(6.2, 1.5, 1.4)]
      }
    ]
  };
};
