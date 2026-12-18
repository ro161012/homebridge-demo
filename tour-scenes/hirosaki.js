/* Hirosaki, Aomori — sample L-shaped thatched magariya farmhouse in apple country.
   Demo tour for HomeBridge. Parts, finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["hirosaki"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, light and distant Aomori landscape ---------- */
  sky("#88b6dc", "#cbdee6", "#eef0df", { fog: "#dce7e6", fogNear: 32, fogFar: 140 });
  light.hemi("#d6e8f6", "#6f5a3f", 0.56);
  light.dir("#ffe3b8", 2.05, 10, 13, 9, { tx: 0, ty: 0.8, tz: 0, size: 16, map: 1024 });

  const hillMat = mat("#6d8874", { map: textures.grass({ photo: "leaves", base: "#6d8874", dark: "#4f6a58", light: "#8aa38e", rx: 6, ry: 6 }), roughness: 0.96 });
  const hillMat2 = mat("#7d9685", { map: textures.grass({ photo: "leaves", base: "#7d9685", dark: "#5d7666", light: "#9ab09f", rx: 6, ry: 6 }), roughness: 0.96 });
  const farHill = mat("#637b74", { map: textures.grass({ photo: "leaves", base: "#637b74", dark: "#475e58", light: "#7e968e", rx: 4, ry: 4 }), roughness: 0.95 });
  const farHill2 = mat("#6d857c", { map: textures.grass({ photo: "leaves", base: "#6d857c", dark: "#506862", light: "#88a098", rx: 4, ry: 4 }), roughness: 0.95 });
  sphere(24, hillMat, -30, 1.4, -46, { sx: 1.3, sy: 0.28, sz: 0.78, seg: 20, cast: false, receive: false });
  sphere(25, hillMat2, 22, 1.8, -52, { sx: 1.32, sy: 0.3, sz: 0.8, seg: 20, cast: false, receive: false });
  cyl(2.6, 22, 15, 20, farHill, -24, 9.6, -82, { cast: false, receive: false });
  cyl(2.4, 18, 12, 20, farHill2, 5, 7.8, -84, { cast: false, receive: false });

  /* ---------- shared materials ---------- */
  const plaster = mat("#efe6d2", { map: textures.plaster({ base: "#efe6d2", rx: 2, ry: 1, seed: 12 }), roughness: 0.93 });
  const plasterIn = mat("#e7ddc8", { map: textures.plaster({ base: "#e7ddc8", rx: 2, ry: 1, seed: 15 }), roughness: 0.95 });
  const darkWood = mat("#4c3726", { map: textures.wood({ photo: "wood", base: "#4c3726", dark: "#2c1e14", light: "#6f533b", rx: 2, ry: 1 }), roughness: 0.86 });
  const midWood = mat("#7d5b3b", { map: textures.wood({ photo: "wood", base: "#7d5b3b", dark: "#5a4028", light: "#9c7750", planks: 4, rx: 2, ry: 1 }), roughness: 0.8 });
  const floorWood = mat("#9a7b58", { map: textures.wood({ photo: "oakfloor", base: "#9a7b58", dark: "#755a3f", light: "#b89670", planks: 7, rx: 3, ry: 3 }), roughness: 0.72 });
  const deckWood = mat("#7d6248", { map: textures.wood({ photo: "plank", base: "#7d6248", dark: "#5a4530", light: "#987a5c", planks: 8, rx: 3, ry: 1 }), roughness: 0.82 });
  const ceilingWood = mat("#7a5f45", { map: textures.wood({ photo: "plank", base: "#7a5f45", dark: "#523b29", light: "#977655", planks: 9, rx: 4, ry: 3 }), roughness: 0.9 });
  const thatchMat = mat("#a98a58", { map: textures.thatch({ base: "#a98a58", dark: "#6f5737", light: "#c9ae7e", rx: 8, ry: 3 }), roughness: 0.97 });
  const ridgeMat = mat("#6b5438", { map: textures.thatch({ base: "#6b5438", dark: "#3e3020", light: "#8d7350", rx: 6, ry: 2 }), roughness: 0.96 });
  const stoneMat = mat("#8e8c82", { map: textures.stone({ base: "#8e8c82", dark: "#615f58", light: "#aeaba0", rx: 2, ry: 2 }), roughness: 0.94 });
  const capMat = mat("#a9a69b", { map: textures.stone({ photo: "stonefloor", base: "#a9a69b", dark: "#85827a", light: "#c7c4b8", rx: 4, ry: 1 }), roughness: 0.9 });
  const grassMat = mat("#6f8b4d", { map: textures.grass({ base: "#6f8b4d", dark: "#4c6737", light: "#90aa63", rx: 18, ry: 18, seed: 8 }), roughness: 0.97 });
  const gravelMat = mat("#b4ad9d", { map: textures.gravel({ base: "#b4ad9d", dark: "#8c8577", light: "#d0c9ba", rx: 3, ry: 3 }), roughness: 0.96 });
  const tatamiMat = mat("#b0aa7b", { map: textures.tatami({ base: "#b0aa7b", dark: "#7d7a55", rx: 2, ry: 2.5 }), roughness: 0.95 });
  const shojiMat = basic("#f2ead7", { map: textures.shoji({ paper: "#f3ecd9", frame: "#574132", cols: 4, rows: 5 }), side: "double" });
  const glassMat = mat("#cfe0e6", { transparent: true, opacity: 0.28, roughness: 0.15, side: "double", depthWrite: false });
  const earthMat = mat("#98866b", { map: textures.gravel({ photo: "doma", base: "#98866b", dark: "#6f5f4a", light: "#b8a58a", rx: 4, ry: 3 }), roughness: 0.97 });
  const entryTile = mat("#cfc8b8", { map: textures.tile({ photo: "walltile", base: "#cfc8b8", dark: "#a9a293", light: "#e6e0d2", rx: 3, ry: 2 }), roughness: 0.72 });
  const bathTile = mat("#e6e0d3", { map: textures.tile({ photo: "walltile", base: "#e6e0d3", dark: "#c2baa8", light: "#f4f0e6", rx: 3, ry: 2 }), roughness: 0.5 });
  const kitchenTile = mat("#efece4", { map: textures.tile({ photo: "walltile", base: "#efece4", dark: "#cfc9bc", light: "#faf8f2", rx: 3, ry: 2 }), roughness: 0.5 });
  const bathTrim = mat("#52616b", { map: textures.tile({ photo: "walltile", base: "#52616b", dark: "#3a464e", light: "#6f808c", rx: 2, ry: 1 }), roughness: 0.4 });
  const metal = mat("#9aa2a5", { map: textures.stone({ photo: "metal", base: "#9aa2a5", dark: "#7a8285", light: "#c2c9cc", rx: 2, ry: 1 }), roughness: 0.35, metalness: 0.6 });
  const iron = mat("#2e3032", { map: textures.stone({ photo: "metal", base: "#2e3032", dark: "#1c1e20", light: "#4a4d50", rx: 2, ry: 1 }), roughness: 0.5, metalness: 0.35 });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 2, ry: 2 }), roughness: 0.5 });
  const ceramic = mat("#445a4a", { map: textures.stone({ photo: "stonefloor", base: "#445a4a", dark: "#33463a", light: "#5d7565", rx: 1, ry: 1 }), roughness: 0.35 });
  const ashMat = mat("#8a8882", { map: textures.gravel({ photo: "ash", base: "#8a8882", dark: "#66645f", light: "#a8a6a0", rx: 2, ry: 2 }), roughness: 0.95 });
  const barkMat = mat("#5a4736", { map: textures.wood({ photo: "bark", base: "#5a4736", dark: "#3a2c20", light: "#7a624a", rx: 2, ry: 2 }), roughness: 0.9 });
  const appleLeaf = mat("#4d7440", { map: textures.grass({ photo: "leaves", base: "#4d7440", dark: "#355a2c", light: "#6f9455", rx: 2, ry: 2 }), roughness: 0.92 });
  const appleLeaf2 = mat("#5f844d", { map: textures.grass({ photo: "leaves", base: "#5f844d", dark: "#446637", light: "#82a468", rx: 2, ry: 2 }), roughness: 0.92 });
  const appleMat = mat("#b8382b", { map: textures.plaster({ base: "#b8382b", rx: 1, ry: 1 }), roughness: 0.55 });
  const strawMat = mat("#c6a65e", { map: textures.thatch({ base: "#c6a65e", dark: "#9a7d3e", light: "#e0c47e", rx: 2, ry: 2 }), roughness: 0.95 });
  const drawerWood = mat("#9a714c", { map: textures.wood({ photo: "wood", base: "#9a714c", dark: "#73512f", light: "#b98d63", rx: 1, ry: 1 }), roughness: 0.7 });
  const counterMat = mat("#8f8d84", { map: textures.stone({ photo: "stonefloor", base: "#8f8d84", dark: "#6f6d66", light: "#b0aea6", rx: 3, ry: 1 }), roughness: 0.45, metalness: 0.2 });
  const bathBucket = mat("#c9b28f", { map: textures.wood({ photo: "plank", base: "#c9b28f", dark: "#9c8462", light: "#e0cba8", rx: 1, ry: 1 }), roughness: 0.6 });
  const indigo = mat("#3b4c63", { map: textures.fabric({ base: "#3b4c63", dark: "#263346", light: "#556a84", rx: 3, ry: 3 }), roughness: 0.93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 3, ry: 3 }), roughness: 0.93 });
  const lampPaper = mat("#fff0d2", { map: textures.plaster({ photo: "paper", base: "#fff0d2", rx: 1, ry: 1 }), emissive: "#ffd9a0", emissiveIntensity: 0.86, roughness: 0.8 });
  const frosted = mat("#e8f2f2", { transparent: true, opacity: 0.72, roughness: 0.4, emissive: "#e8f4f4", emissiveIntensity: 0.35, side: "double" });
  const viewTex = tex(256, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#8fbbe0"); gr.addColorStop(.5, "#d5e6ea"); gr.addColorStop(.58, "#c9d6bc"); gr.addColorStop(1, "#7d965c"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(104,128,112,.55)"; g.beginPath(); g.moveTo(0, h * .56); g.quadraticCurveTo(w * .22, h * .42, w * .45, h * .54); g.quadraticCurveTo(w * .72, h * .40, w, h * .55); g.lineTo(w, h * .62); g.lineTo(0, h * .62); g.fill();
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "rgba(76,110,58,.42)" : "rgba(140,166,96,.32)"; g.fillRect(0, h * .60 + i * h * .045, w, h * .022); }
    for (let i = 0; i < 22; i++) { const x = (i * 47 + 11) % w; g.fillStyle = "rgba(74,104,56,.55)"; g.beginPath(); g.arc(x, h * .66 + (i % 4) * 9, 5 + (i % 3) * 2, 0, 7); g.fill(); }
    g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(0, h * .12, w, h * .06);
  }, { wrap: false });

  /* ---------- helpers ---------- */
  const WH = 2.65, WT = 0.14;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || plaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || plaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- grounds: grass, gravel path, stone wall and gate ---------- */
  plane(90, 90, grassMat, 0, -0.03, 0, { rx: -Math.PI / 2, cast: false });
  plane(2.35, 10.4, gravelMat, -4.85, 0.004, 8.35, { rx: -Math.PI / 2, cast: false });
  plane(3.8, 1.25, gravelMat, 0, 0.005, 4.9, { rx: -Math.PI / 2, cast: false });
  box(0.16, 0.16, 9.6, stoneMat, -6.1, 0.06, 8.4, { cast: false });
  box(0.16, 0.16, 9.6, stoneMat, -3.6, 0.06, 8.4, { cast: false });
  box(7.6, 0.62, 0.42, stoneMat, -9.9, 0.31, 13.4, { cast: false });
  box(7.6, 0.1, 0.5, capMat, -9.9, 0.66, 13.4, { cast: false });
  box(7.6, 0.62, 0.42, stoneMat, 2.2, 0.31, 13.4, { cast: false });
  box(7.6, 0.1, 0.5, capMat, 2.2, 0.66, 13.4, { cast: false });
  [[-6.16, 13.45], [-3.54, 13.45]].forEach(([x, z]) => {
    box(0.22, 2.15, 0.22, darkWood, x, 1.04, z);
    box(0.3, 0.14, 0.3, stoneMat, x, 0.05, z, { cast: false });
  });
  box(2.9, 0.14, 0.2, darkWood, -4.85, 2.15, 13.45);
  box(2.4, 0.08, 0.34, thatchMat, -4.85, 2.3, 13.45);
  [-5.62, -4.08].forEach((x, i) => box(1.25, 1.45, 0.07, midWood, x, 0.74, 13.54 - i * 0.05, { ry: i ? -0.22 : 0.22 }));
  [-5.9, -4.85, -3.8].forEach(x => box(1.0, 0.06, 0.7, stoneMat, x, 0.035, 12.5, { cast: false }));
  [[-4.85, 10.9], [-4.85, 9.4], [-4.85, 7.9], [-4.85, 6.4], [-4.85, 5.0]].forEach(([x, z]) => box(1.05, 0.055, 0.62, stoneMat, x + ((z * 7) % 3 - 1) * 0.18, 0.025, z, { ry: (z * 1.7) % 0.4 - 0.2, cast: false }));
  /* stone lantern, bamboo fence and low shrubs along the front */
  box(0.42, 0.12, 0.42, capMat, -7.1, 0.03, 5.6, { cast: false });
  cyl(0.09, 0.12, 0.95, 10, stoneMat, -7.1, 0.56, 5.6);
  box(0.36, 0.08, 0.36, capMat, -7.1, 1.08, 5.6, { cast: false });
  box(0.24, 0.28, 0.24, lampPaper, -7.1, 1.27, 5.6, { cast: false });
  [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]].forEach(([dx, dz]) => box(0.035, 0.3, 0.035, stoneMat, -7.1 + dx, 1.27, 5.6 + dz, { cast: false }));
  cyl(0.02, 0.34, 0.2, 4, capMat, -7.1, 1.52, 5.6, { ry: Math.PI / 4, cast: false });
  sphere(0.06, capMat, -7.1, 1.66, 5.6, { seg: 8, cast: false });
  const bambooMat = mat("#b8a06a", { map: textures.wood({ photo: "bamboo", base: "#b8a06a", dark: "#8f7848", light: "#d4bd88", rx: 1, ry: 3 }), roughness: 0.7 });
  [5.6, 7.0, 8.4, 9.8, 11.2].forEach(z => cyl(0.035, 0.04, 0.95, 8, bambooMat, -6.35, 0.44, z, { cast: false }));
  [0.35, 0.62, 0.86].forEach(y => cyl(0.028, 0.028, 5.7, 6, bambooMat, -6.35, y, 8.4, { rx: Math.PI / 2, cast: false }));
  [[-5.95, 3.75, 0.36], [-3.95, 3.75, 0.34], [2.55, 3.7, 0.4], [3.35, 3.75, 0.46], [4.15, 3.7, 0.38]].forEach(([x, z, r], i) =>
    sphere(r, i % 2 ? appleLeaf : appleLeaf2, x, r * 0.55 - 0.03, z, { sx: 1.25, sy: 0.72, sz: 1.0, seg: 8, cast: false }));

  /* ---------- apple orchard and background trees ---------- */
  function appleTree(x, z, s) {
    cyl(0.12 * s, 0.19 * s, 1.9 * s, 8, barkMat, x, 0.95 * s, z);
    [[-0.35, 2.35, 0.1, 0.95], [0.45, 2.5, -0.15, 0.9], [0.05, 2.95, 0.1, 1.0], [-0.55, 2.85, -0.3, 0.75], [0.55, 2.95, 0.35, 0.72]].forEach(([dx, y, dz, r], i) => {
      sphere(r * s, i % 2 ? appleLeaf : appleLeaf2, x + dx * s, y * s, z + dz * s, { sx: 1.1, sy: 0.82, sz: 1.02, seg: 9 });
    });
    [[-0.72, 2.35, 0.46], [0.52, 2.3, 0.55], [0.82, 2.7, -0.15], [-0.15, 2.12, 0.78], [-0.62, 2.92, -0.5], [0.3, 3.1, 0.3], [0.12, 2.55, -0.86], [-1.0, 2.75, 0.05], [0.7, 2.15, -0.52]].forEach(([dx, y, dz]) =>
      sphere(0.085 * s, appleMat, x + dx * s, y * s, z + dz * s, { seg: 8, cast: false }));
  }
  appleTree(-9.2, 6.0, 1.05);
  appleTree(-8.4, 9.6, 1.0);
  appleTree(-11.0, 10.2, 1.12);
  appleTree(10.8, 5.6, 1.0);
  appleTree(11.8, 9.0, 1.08);
  appleTree(10.8, 12.6, 0.95);
  appleTree(12.4, 2.2, 0.95);
  function simpleTree(x, z, h, tone) {
    cyl(0.16, 0.24, h * 0.45, 8, barkMat, x, h * 0.225, z, { cast: false, receive: false });
    [[0, h * 0.58, 0, h * 0.28], [h * 0.14, h * 0.7, 0, h * 0.22], [-h * 0.16, h * 0.74, 0.05, h * 0.2], [0, h * 0.88, 0, h * 0.19]].forEach(([dx, y, dz, r], i) =>
      sphere(r, (i + tone) % 2 ? appleLeaf : appleLeaf2, x + dx, y, z + dz, { sy: 0.95, seg: 9, cast: false, receive: false }));
  }
  simpleTree(-13.5, -3.5, 6.4, 0);
  simpleTree(-11.2, -9.4, 7.2, 1);
  simpleTree(10.2, -8.2, 6.8, 0);
  simpleTree(14.2, -4.2, 5.8, 1);
  simpleTree(-4.2, -14.5, 8.0, 1);
  simpleTree(3.8, -15.5, 7.4, 0);

  /* ---------- outer walls (L-shaped plan: main wing + rear stable wing) ---------- */
  /* main wing front wall z = 3.2: entry door, wide shoji opening, bath window wall */
  wallX(-5.8, -5.4, 3.2, 0, WH, WT);
  wallX(-5.4, -4.3, 3.2, 2.06, WH, WT);
  wallX(-4.3, -1.4, 3.2, 0, WH, WT);
  wallX(-1.4, 1.4, 3.2, 2.18, WH, WT);
  wallX(1.4, 2.42, 3.2, 0, WH, WT);
  wallX(2.42, 3.48, 3.2, 0, 1.38, WT);
  wallX(2.42, 3.48, 3.2, 2.06, WH, WT);
  wallX(3.48, 4.2, 3.2, 0, WH, WT);
  /* main wing back wall z = -3.2: doorway to stable wing */
  wallX(-5.8, -4.6, -3.2, 0, WH, WT);
  wallX(-4.6, -3.5, -3.2, 2.06, WH, WT);
  wallX(-3.5, 4.2, -3.2, 0, WH, WT);
  /* main wing side walls (east wall opens around the kitchen window) */
  wallZ(-3.2, -2.42, 4.2, 0, WH, WT);
  wallZ(-2.42, -1.08, 4.2, 0, 1.2, WT);
  wallZ(-2.42, -1.08, 4.2, 2.16, WH, WT);
  wallZ(-1.08, 3.2, 4.2, 0, WH, WT);
  wallZ(-3.2, 3.2, -5.8, 0, WH, WT);
  /* stable wing walls */
  const SH = 2.35;
  wallZ(-7.8, -3.2, -5.8, 0, SH, WT);
  wallZ(-7.8, -3.2, -1.8, 0, SH, WT);
  wallX(-5.8, -5.1, -7.8, 0, SH, WT);
  wallX(-5.1, -2.6, -7.8, 2.02, SH, WT);
  wallX(-2.6, -1.8, -7.8, 0, SH, WT);

  /* stone foundation strips, corner posts and wall plates */
  box(9.8, 0.3, 0.24, stoneMat, -0.8, 0.15, 3.26, { cast: false });
  box(9.8, 0.3, 0.24, stoneMat, -0.8, 0.15, -3.26, { cast: false });
  box(0.24, 0.3, 6.2, stoneMat, 4.26, 0.15, 0, { cast: false });
  box(0.24, 0.3, 6.2, stoneMat, -5.86, 0.15, 0, { cast: false });
  box(0.24, 0.28, 4.4, stoneMat, -5.86, 0.14, -5.5, { cast: false });
  box(0.24, 0.28, 4.4, stoneMat, -1.74, 0.14, -5.5, { cast: false });
  [[-5.8, 3.2], [4.2, 3.2], [-5.8, -3.2], [4.2, -3.2], [-5.8, -7.8], [-1.8, -7.8]].forEach(([x, z], i) =>
    box(0.2, i > 3 ? SH + 0.06 : WH + 0.06, 0.2, darkWood, x, (i > 3 ? SH : WH) / 2, z));
  box(10.1, 0.17, 0.18, darkWood, -0.8, 2.66, 3.2);
  box(10.1, 0.17, 0.18, darkWood, -0.8, 2.66, -3.2);
  box(0.18, 0.17, 6.4, darkWood, 4.2, 2.66, 0);
  box(0.18, 0.17, 6.4, darkWood, -5.8, 2.66, 0);
  box(0.18, 0.15, 4.6, darkWood, -5.8, 2.36, -5.5);
  box(0.18, 0.15, 4.6, darkWood, -1.8, 2.36, -5.5);
  box(0.18, 0.15, 4.1, darkWood, -3.8, 2.36, -7.8);

  /* ---------- thatched magariya roofs ---------- */
  box(12.3, 0.38, 4.55, thatchMat, -0.8, 3.78, 2.06, { rx: 0.38 });
  box(12.3, 0.38, 4.55, thatchMat, -0.8, 3.78, -2.06, { rx: -0.38 });
  cyl(0.23, 0.23, 12.5, 10, ridgeMat, -0.8, 4.68, 0, { rz: Math.PI / 2 });
  [-4.5, -2.4, -0.8, 0.9, 2.9].forEach(x => {
    box(0.9, 0.13, 0.18, darkWood, x, 4.94, 0);
    cyl(0.07, 0.07, 0.72, 8, ridgeMat, x - 0.46, 4.9, 0.16, { rz: 0.75 });
    cyl(0.07, 0.07, 0.72, 8, ridgeMat, x + 0.46, 4.9, 0.16, { rz: -0.75 });
  });
  /* gable ends of main wing */
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.2, 0); gableShape.lineTo(3.2, 0); gableShape.lineTo(0, 1.95); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#e9dfc9", { side: "double", map: textures.plaster({ base: "#e9dfc9", seed: 22 }), roughness: 0.93 });
  [-5.8, 4.2].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 2.65, 0); g.rotation.y = Math.PI / 2;
    g.castShadow = true; g.receiveShadow = true;
    ctx.scene.add(g);
    box(0.14, 2.1, 0.16, darkWood, x + (x < 0 ? -0.06 : 0.06), 3.55, 0);
    box(0.13, 0.14, 2.3, darkWood, x + (x < 0 ? -0.06 : 0.06), 3.05, 0);
  });
  /* exposed rafters under the front eave */
  for (let x = -5.3; x <= 3.9; x += 0.86) {
    box(0.085, 0.1, 0.85, darkWood, x, 2.94, 3.58, { rx: 0.38, cast: false });
  }
  /* stable wing roof (ridge runs front-to-back) */
  box(2.85, 0.34, 5.45, thatchMat, -4.98, 2.86, -5.95, { rz: 0.54 });
  box(2.85, 0.34, 5.45, thatchMat, -2.62, 2.86, -5.95, { rz: -0.54 });
  cyl(0.2, 0.2, 5.55, 10, ridgeMat, -3.8, 3.64, -5.95, { rx: Math.PI / 2 });
  [-7.2, -5.4, -3.6].forEach(z => {
    box(0.16, 0.13, 0.85, darkWood, -3.8, 3.86, z);
    cyl(0.06, 0.06, 0.68, 8, ridgeMat, -3.6, 3.82, z, { rx: 0.75 });
    cyl(0.06, 0.06, 0.68, 8, ridgeMat, -4.0, 3.82, z, { rx: -0.75 });
  });
  const sgShape = new T.Shape();
  sgShape.moveTo(-2.0, 0); sgShape.lineTo(2.0, 0); sgShape.lineTo(0, 1.28); sgShape.closePath();
  const sg = new T.Mesh(new T.ShapeGeometry(sgShape), gableMat);
  sg.position.set(-3.8, 2.35, -7.8); sg.castShadow = true; sg.receiveShadow = true;
  ctx.scene.add(sg);
  /* thatch eave rolls, fascia, gutters, downpipes, bargeboards and gable vents */
  cyl(0.16, 0.16, 12.4, 10, thatchMat, -0.8, 2.95, 4.16, { rz: Math.PI / 2, cast: false });
  cyl(0.16, 0.16, 12.4, 10, thatchMat, -0.8, 2.95, -4.16, { rz: Math.PI / 2, cast: false });
  box(12.4, 0.16, 0.08, darkWood, -0.8, 2.84, 4.19, { cast: false });
  box(12.4, 0.16, 0.08, darkWood, -0.8, 2.84, -4.19, { cast: false });
  cyl(0.07, 0.07, 12.4, 8, metal, -0.8, 2.76, 4.25, { rz: Math.PI / 2, cast: false });
  cyl(0.045, 0.045, 2.74, 8, metal, -5.95, 1.37, 4.27, { cast: false });
  cyl(0.045, 0.045, 2.74, 8, metal, 4.35, 1.37, 4.27, { cast: false });
  [-6.86, 5.26].forEach(x => {
    box(0.1, 0.2, 4.62, darkWood, x, 3.78, 2.06, { rx: 0.38, cast: false });
    box(0.1, 0.2, 4.62, darkWood, x, 3.78, -2.06, { rx: -0.38, cast: false });
  });
  [-5.82, 4.22].forEach((x, side) => {
    const s = side ? 1 : -1;
    box(0.04, 0.5, 0.66, darkWood, x, 3.35, 0, { cast: false });
    [3.2, 3.3, 3.4, 3.5].forEach(y => box(0.02, 0.04, 0.56, midWood, x + s * 0.025, y, 0, { cast: false }));
  });
  /* stable wing eave rolls and fascia */
  cyl(0.14, 0.14, 5.5, 10, thatchMat, -6.2, 2.14, -5.95, { rx: Math.PI / 2, cast: false });
  cyl(0.14, 0.14, 5.5, 10, thatchMat, -1.4, 2.14, -5.95, { rx: Math.PI / 2, cast: false });
  box(0.08, 0.14, 5.5, darkWood, -6.24, 2.04, -5.95, { cast: false });
  box(0.08, 0.14, 5.5, darkWood, -1.36, 2.04, -5.95, { cast: false });

  /* ---------- interior floors and ceiling ---------- */
  plane(9.9, 6.3, floorWood, -0.8, 0.11, 0, { rx: -Math.PI / 2 });
  plane(3.9, 4.5, earthMat, -3.8, 0.03, -5.5, { rx: -Math.PI / 2 });
  plane(3.25, 4.55, tatamiMat, -3.85, 0.124, -0.78, { rx: -Math.PI / 2 });
  plane(1.55, 1.62, entryTile, -4.98, 0.122, 2.34, { rx: -Math.PI / 2 });
  plane(2.25, 2.8, bathTile, 3.0, 0.122, 1.7, { rx: -Math.PI / 2 });
  box(9.9, 0.08, 6.3, ceilingWood, -0.8, 2.64, 0);
  [-1.7, 0.2, 1.75].forEach(z => box(9.7, 0.16, 0.16, darkWood, -0.8, 2.53, z));
  box(0.18, 2.42, 0.18, darkWood, -2.2, 1.32, -3.1);
  box(0.18, 2.42, 0.18, darkWood, -2.2, 1.32, 3.1);
  box(0.18, 2.42, 0.18, darkWood, 1.8, 1.32, -3.1);
  box(0.18, 2.42, 0.18, darkWood, 1.8, 1.32, 3.1);

  /* ---------- interior partitions and doors ---------- */
  /* west partition x = -2.2 with doorway z -0.8..0.4 */
  wallZ(-3.2, -0.8, -2.2, 0.11, 2.5, 0.12, plasterIn);
  wallZ(0.4, 3.2, -2.2, 0.11, 2.5, 0.12, plasterIn);
  wallZ(-0.8, 0.4, -2.2, 2.08, 2.5, 0.12, plasterIn);
  [[-0.82], [0.42]].forEach(([z]) => box(0.16, 2.08, 0.09, darkWood, -2.2, 1.13, z));
  box(0.16, 0.09, 1.32, darkWood, -2.2, 2.13, -0.2);
  box(0.05, 1.95, 0.76, indigo, -2.12, 1.13, 0.82);
  box(0.07, 0.06, 0.8, darkWood, -2.12, 2.11, 0.82);
  box(0.07, 0.06, 0.8, darkWood, -2.12, 0.15, 0.82);
  /* east partition x = 1.8 with kitchen doorway z -1.9..-0.7 and bath doorway z 1.5..2.4 */
  wallZ(-3.2, -1.9, 1.8, 0.11, 2.5, 0.12, plasterIn);
  wallZ(-0.7, 1.5, 1.8, 0.11, 2.5, 0.12, plasterIn);
  wallZ(2.4, 3.2, 1.8, 0.11, 2.5, 0.12, plasterIn);
  wallZ(-1.9, -0.7, 1.8, 2.08, 2.5, 0.12, plasterIn);
  wallZ(1.5, 2.4, 1.8, 2.08, 2.5, 0.12, plasterIn);
  [[-1.91], [-0.68], [1.48], [2.42]].forEach(([z]) => box(0.16, 2.08, 0.09, darkWood, 1.8, 1.13, z));
  box(0.16, 0.09, 1.3, darkWood, 1.8, 2.13, -1.3);
  box(0.16, 0.09, 1.0, darkWood, 1.8, 2.13, 1.95);
  /* kitchen / bath partition z = 0.2 */
  wallX(1.8, 4.2, 0.2, 0.11, 2.5, 0.12, plasterIn);

  /* ---------- windows, sliding doors and entrance ---------- */
  /* half-open shoji at the living room front opening */
  [-1.05, -0.37].forEach(x => {
    box(0.66, 2.02, 0.045, shojiMat, x, 1.14, 3.14);
    box(0.05, 2.06, 0.07, darkWood, x - 0.34, 1.14, 3.15);
    box(0.05, 2.06, 0.07, darkWood, x + 0.34, 1.14, 3.15);
  });
  box(1.44, 0.08, 0.1, darkWood, -0.7, 2.2, 3.16);
  box(1.44, 0.07, 0.12, darkWood, -0.7, 0.12, 3.16);
  /* front entry door */
  box(1.02, 1.92, 0.075, midWood, -4.85, 1.07, 3.13);
  [-5.22, -5.04, -4.86, -4.68, -4.5].forEach(x => box(0.045, 1.85, 0.035, darkWood, x, 1.07, 3.085));
  box(0.1, 0.08, 0.14, iron, -4.42, 1.08, 3.07);
  box(1.28, 0.16, 0.8, stoneMat, -4.85, 0.06, 3.62, { cast: false });
  /* shoji window on the tatami room west wall */
  plane(1.55, 1.16, shojiMat, -5.72, 1.56, 0.35, { ry: Math.PI / 2 });
  box(0.1, 0.08, 1.7, darkWood, -5.68, 2.17, 0.35);
  box(0.1, 0.08, 1.7, darkWood, -5.68, 0.95, 0.35);
  box(0.1, 1.28, 0.07, darkWood, -5.68, 1.56, -0.5);
  box(0.1, 1.28, 0.07, darkWood, -5.68, 1.56, 1.2);
  /* kitchen window over the east side, and bath frosted window */
  plane(1.22, 0.9, glassMat, 4.125, 1.68, -1.75, { ry: -Math.PI / 2 });
  box(0.09, 0.07, 1.36, darkWood, 4.11, 2.16, -1.75);
  box(0.09, 0.07, 1.36, darkWood, 4.11, 1.2, -1.75);
  box(0.09, 1.0, 0.07, darkWood, 4.11, 1.68, -2.42);
  box(0.09, 1.0, 0.07, darkWood, 4.11, 1.68, -1.08);
  box(0.05, 0.9, 0.05, darkWood, 4.09, 1.68, -1.75);
  box(0.05, 0.05, 1.2, darkWood, 4.095, 1.68, -1.75);
  plane(1.34, 1.0, basic("#ffffff", { map: viewTex, fog: false }), 4.31, 1.68, -1.75, { ry: -Math.PI / 2 });
  plane(0.88, 0.62, frosted, 2.95, 1.72, 3.115);
  plane(1.06, 0.72, basic("#ffffff", { map: viewTex, fog: false }), 2.95, 1.72, 3.32, { ry: Math.PI });
  box(1.02, 0.07, 0.1, darkWood, 2.95, 2.06, 3.12);
  box(1.02, 0.07, 0.1, darkWood, 2.95, 1.38, 3.12);
  box(0.07, 0.68, 0.1, darkWood, 2.42, 1.72, 3.12);
  box(0.07, 0.68, 0.1, darkWood, 3.48, 1.72, 3.12);
  /* stable bay doorway, track and parked sliding door */
  box(0.16, 2.1, 0.1, darkWood, -4.62, 1.05, -3.21);
  box(0.16, 2.1, 0.1, darkWood, -3.48, 1.05, -3.21);
  box(1.3, 0.12, 0.12, darkWood, -4.05, 2.09, -3.2);
  plane(1.02, 1.94, shojiMat, -4.05, 1.05, -3.27);
  box(3.6, 0.1, 0.12, darkWood, -3.85, 2.1, -7.72);
  box(1.08, 1.95, 0.075, darkWood, -2.24, 1.03, -7.73);
  [-2.62, -2.37, -2.12, -1.87].forEach(x => box(0.045, 1.86, 0.035, midWood, x, 1.03, -7.68));

  /* ---------- engawa deck and step ---------- */
  box(3.9, 0.11, 1.2, deckWood, 0, 0.085, 3.79);
  box(3.84, 0.09, 1.26, darkWood, 0, 0.02, 3.79, { cast: false });
  [[-1.75, 4.3], [1.75, 4.3]].forEach(([x, z]) => {
    cyl(0.075, 0.085, 2.56, 8, darkWood, x, 1.38, z);
    box(0.26, 0.1, 0.26, stoneMat, x, 0.05, z, { cast: false });
  });
  box(3.8, 0.1, 0.12, darkWood, 0, 2.62, 4.3);
  box(1.35, 0.1, 0.55, stoneMat, 0, 0.05, 4.72, { cast: false });
  /* timber cladding on the bath bay and a rain-shutter box beside the shoji */
  box(2.76, 0.72, 0.04, deckWood, 2.8, 0.56, 3.27, { cast: false });
  [1.6, 2.08, 2.56, 3.04, 3.52, 4.0].forEach(x => box(0.04, 0.72, 0.02, darkWood, x, 0.56, 3.3, { cast: false }));
  box(0.26, 2.08, 0.2, deckWood, 1.58, 1.18, 3.38);
  [0.3, 0.7, 1.1, 1.5, 1.9].forEach(y => box(0.28, 0.035, 0.02, darkWood, 1.58, y, 3.49, { cast: false }));

  /* ---------- genkan and vine/umbrella corner ---------- */
  box(0.42, 0.92, 1.05, midWood, -5.48, 0.58, 2.42);
  box(0.46, 0.05, 1.1, darkWood, -5.47, 1.06, 2.42);
  [[-5.49, 2.02], [-5.49, 2.42], [-5.49, 2.82]].forEach(([x, z]) => {
    box(0.03, 0.74, 0.32, drawerWood, x + 0.215, 0.6, z);
    box(0.03, 0.03, 0.12, iron, x + 0.24, 0.64, z);
  });
  cyl(0.13, 0.11, 0.5, 12, ceramic, -5.32, 0.36, 3.0);
  cyl(0.018, 0.018, 0.86, 6, darkWood, -5.27, 0.76, 3.02, { rz: 0.12 });
  cyl(0.018, 0.018, 0.8, 6, darkWood, -5.36, 0.74, 3.0, { rz: -0.08 });
  sphere(0.05, midWood, -5.2, 1.08, 3.02);

  /* ---------- living room with sunken irori ---------- */
  const ix = 0.1, iz = -0.6;
  box(1.2, 0.09, 0.1, darkWood, ix, 0.2, iz - 0.56);
  box(1.2, 0.09, 0.1, darkWood, ix, 0.2, iz + 0.56);
  box(0.1, 0.09, 1.02, darkWood, ix - 0.55, 0.2, iz);
  box(0.1, 0.09, 1.02, darkWood, ix + 0.55, 0.2, iz);
  box(0.95, 0.035, 0.95, ashMat, ix, 0.165, iz, { cast: false });
  [[-0.18, -0.14], [0.2, 0.12], [-0.08, 0.22], [0.15, -0.2]].forEach(([dx, dz], i) =>
    box(0.16, 0.06, 0.1, iron, ix + dx, 0.21, iz + dz, { ry: i * 0.8 }));
  const flameMat = mat("#ff8a2a", { emissive: "#ff5a00", emissiveIntensity: 1.15, roughness: 0.6 });
  const flameA = cyl(0.02, 0.1, 0.3, 8, flameMat, ix - 0.04, 0.3, iz, { cast: false });
  const flameB = cyl(0.015, 0.075, 0.24, 8, flameMat, ix + 0.1, 0.27, iz + 0.05, { cast: false });
  /* hanging iron kettle */
  cyl(0.022, 0.022, 1.1, 6, iron, ix, 2.03, iz);
  box(0.36, 0.05, 0.05, darkWood, ix, 2.56, iz);
  const kettle = sphere(0.17, iron, ix, 1.42, iz, { sy: 0.8, seg: 14 });
  cyl(0.035, 0.055, 0.2, 8, iron, ix + 0.19, 1.46, iz, { rz: -1.0 });
  cyl(0.018, 0.018, 0.34, 6, darkWood, ix, 1.61, iz, { rz: Math.PI / 2 });
  cyl(0.012, 0.012, 0.32, 6, iron, ix - 0.16, 1.56, iz);
  cyl(0.012, 0.012, 0.32, 6, iron, ix + 0.16, 1.56, iz);
  /* cushions around the hearth */
  rbox(0.56, 0.08, 0.56, 0.04, indigo, -0.82, 0.27, iz, { ry: 0.1 });
  rbox(0.56, 0.08, 0.56, 0.04, ochre, 1.02, 0.27, iz, { ry: -0.14 });
  rbox(0.56, 0.08, 0.56, 0.04, mat("#6f7f8f", { map: textures.fabric({ base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 3, ry: 3 }), roughness: 0.93 }), ix, 0.27, 0.32, { ry: 0.32 });
  rbox(0.56, 0.08, 0.56, 0.04, indigo, ix, 0.27, -1.52, { ry: -0.18 });
  /* low tansu and tea set along the back wall */
  box(1.65, 0.92, 0.46, midWood, 0.75, 0.57, -2.9);
  box(1.74, 0.06, 0.5, darkWood, 0.75, 1.06, -2.9);
  [0.35, 0.56, 0.77].forEach(y => {
    box(1.48, 0.17, 0.03, drawerWood, 0.75, y, -2.66);
    box(0.16, 0.025, 0.03, iron, 0.75, y, -2.64);
  });
  cyl(0.08, 0.1, 0.22, 12, ceramic, 1.32, 1.2, -2.9);
  [[-0.05, 1.38, -2.9], [0.05, 1.44, -2.86], [0, 1.5, -2.92]].forEach(([dx, y, z], i) =>
    sphere(0.07, i % 2 ? appleLeaf : appleLeaf2, 1.32 + dx, y, z, { sy: 1.15, seg: 8 }));
  box(0.7, 1.14, 0.03, darkWood, 1.38, 1.8, -3.115);
  plane(0.58, 1.0, mat("#e8ddc4", { map: textures.plaster({ photo: "paper", base: "#e8ddc4", rx: 1, ry: 1 }), roughness: 0.92 }), 1.38, 1.8, -3.095);
  /* paper floor lamp on the living side */
  box(0.36, 0.72, 0.36, lampPaper, -1.72, 0.53, -2.68);
  box(0.42, 0.06, 0.42, darkWood, -1.72, 0.14, -2.68);
  [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(([dx, dz]) => box(0.03, 0.74, 0.03, darkWood, -1.72 + dx, 0.53, -2.68 + dz, { cast: false }));
  box(0.42, 0.05, 0.42, darkWood, -1.72, 0.92, -2.68, { cast: false });
  /* hearth light */
  const fireLight = light.point("#ffb266", 0.95, ix, 1.05, iz, { distance: 7.5, decay: 1.35 });

  /* ---------- west tatami room ---------- */
  /* tokonoma alcove scroll and low shelf on the west wall */
  const scrollMat = mat("#ffffff", { roughness: 0.95, map: tex(96, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#f3ecdc"); gr.addColorStop(.5, "#eae1cc"); gr.addColorStop(1, "#e2d8c0"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(120,104,78,.05)" : "rgba(255,252,240,.08)"; g.fillRect((i * 37) % w, (i * 53) % h, 1 + (i % 3), 1); }
    g.strokeStyle = "rgba(43,42,39,.82)"; g.lineWidth = 4; g.lineCap = "round"; g.beginPath(); g.arc(w / 2, h * 0.38, 16, 0.5, 5.8); g.stroke();
    g.strokeStyle = "rgba(43,42,39,.55)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(w * .34, h * .62); g.quadraticCurveTo(w * .46, h * .56, w * .58, h * .62); g.stroke();
    g.fillStyle = "#8c3a2d"; g.fillRect(w * .70, h * .44, 6, 6);
    g.fillStyle = "rgba(43,42,39,.8)"; g.fillRect(w * .34, h * .78, w * .32, 2.2);
  }, { wrap: false }) });
  plane(0.5, 1.05, scrollMat, -5.71, 1.64, -2.2, { ry: Math.PI / 2 });
  box(0.05, 0.05, 0.62, darkWood, -5.69, 2.2, -2.2);
  box(0.05, 0.05, 0.62, darkWood, -5.69, 1.08, -2.2);
  box(0.34, 0.42, 1.15, midWood, -5.57, 0.33, -2.2);
  box(0.38, 0.05, 1.22, darkWood, -5.56, 0.56, -2.2);
  cyl(0.07, 0.09, 0.24, 12, ceramic, -5.55, 0.71, -2.2);
  [[-5.5, 0.98, -2.27], [-5.46, 1.12, -2.15], [-5.56, 1.04, -2.1]].forEach(([x, y, z], i) =>
    sphere(0.14, i % 2 ? appleLeaf : appleLeaf2, x, y, z, { sx: 0.9, sy: 1.1, seg: 8 }));
  /* tansu chest against the east partition */
  box(0.42, 1.05, 1.3, midWood, -2.5, 0.64, -1.8);
  box(0.46, 0.06, 1.38, darkWood, -2.5, 1.19, -1.8);
  [0.34, 0.58, 0.82, 1.02].forEach((y, i) => {
    box(0.03, 0.16, 1.08, drawerWood, -2.72, y, -1.8);
    box(0.03, 0.025, 0.15, iron, -2.74, y, -1.8 - 0.32 + (i % 2) * 0.64);
  });
  /* low table, teapot, tray and cushions */
  rbox(1.45, 0.075, 0.85, 0.025, midWood, -3.85, 0.48, -0.55, { ry: 0.03 });
  [[-0.58, -0.3], [0.58, -0.3], [-0.58, 0.3], [0.58, 0.3]].forEach(([dx, dz]) =>
    box(0.085, 0.34, 0.085, darkWood, -3.85 + dx, 0.28, -0.55 + dz));
  box(1.2, 0.07, 0.04, darkWood, -3.85, 0.41, -0.55 - 0.3, { ry: 0.03 });
  box(1.2, 0.07, 0.04, darkWood, -3.85, 0.41, -0.55 + 0.3, { ry: 0.03 });
  box(0.04, 0.07, 0.56, darkWood, -3.85 - 0.58, 0.41, -0.55, { ry: 0.03 });
  box(0.04, 0.07, 0.56, darkWood, -3.85 + 0.58, 0.41, -0.55, { ry: 0.03 });
  box(0.52, 0.03, 0.34, iron, -3.7, 0.54, -0.55);
  sphere(0.085, ceramic, -3.78, 0.62, -0.58, { sy: 0.82, seg: 12 });
  cyl(0.025, 0.03, 0.055, 8, ceramic, -3.78, 0.705, -0.58);
  cyl(0.014, 0.018, 0.12, 6, ceramic, -3.68, 0.64, -0.56, { rz: -1.0 });
  cyl(0.04, 0.034, 0.065, 10, white, -3.46, 0.58, -0.5);
  cyl(0.04, 0.034, 0.065, 10, white, -3.37, 0.58, -0.62);
  rbox(0.56, 0.08, 0.56, 0.04, indigo, -3.85, 0.27, 0.42, { ry: 0.2 });
  rbox(0.56, 0.08, 0.56, 0.04, ochre, -3.85, 0.27, -1.52, { ry: -0.2 });
  /* folding screen in the corner */
  box(0.06, 1.7, 0.82, mat("#d8cdb6", { map: textures.plaster({ base: "#d8cdb6", rx: 1, ry: 2, seed: 31 }), roughness: 0.9 }), -5.62, 0.96, 2.38, { ry: 0.35 });
  box(0.06, 1.7, 0.82, mat("#d8cdb6", { map: textures.plaster({ base: "#d8cdb6", rx: 1, ry: 2, seed: 31 }), roughness: 0.9 }), -5.36, 0.96, 2.84, { ry: -0.35 });
  /* paper pendant over the tatami room */
  cyl(0.012, 0.012, 0.36, 6, iron, -3.8, 2.44, 0.2);
  cyl(0.16, 0.25, 0.25, 16, lampPaper, -3.8, 2.12, 0.2);

  /* ---------- kitchen (new counter, sink and apple bowl) ---------- */
  box(2.26, 0.82, 0.55, midWood, 3.02, 0.52, -2.93);
  box(2.34, 0.06, 0.62, counterMat, 3.02, 0.96, -2.92);
  box(2.26, 0.62, 0.03, kitchenTile, 3.02, 1.3, -3.115);
  [2.28, 2.78, 3.28, 3.78].forEach(x => {
    box(0.45, 0.17, 0.03, drawerWood, x, 0.74, -2.64);
    box(0.45, 0.17, 0.03, drawerWood, x, 0.52, -2.64);
    box(0.16, 0.025, 0.03, iron, x, 0.74, -2.62);
    box(0.16, 0.025, 0.03, iron, x, 0.52, -2.62);
  });
  box(0.54, 0.035, 0.4, metal, 3.48, 1.01, -2.92, { cast: false });
  box(0.46, 0.025, 0.32, iron, 3.48, 1.0, -2.92, { cast: false });
  cyl(0.022, 0.022, 0.3, 8, metal, 3.48, 1.16, -3.12);
  cyl(0.018, 0.018, 0.2, 8, metal, 3.48, 1.3, -3.03, { rx: Math.PI / 2 });
  box(0.56, 0.03, 0.42, iron, 2.34, 1.005, -2.92, { cast: false });
  cyl(0.16, 0.14, 0.18, 14, metal, 2.34, 1.11, -2.92);
  cyl(0.17, 0.17, 0.025, 14, iron, 2.34, 1.21, -2.92);
  box(0.4, 0.035, 0.28, deckWood, 4.03, 0.985, -2.92);
  sphere(0.075, appleLeaf2, 4.03, 1.06, -2.92, { sy: 0.7, seg: 8 });
  box(1.2, 0.06, 0.3, midWood, 2.55, 1.72, -3.05);
  [2.1, 2.45, 2.8, 3.05].forEach((x, i) => cyl(0.055, 0.05, 0.16, 10, i % 2 ? ceramic : white, x, 1.83, -3.04));
  /* bowl of Hirosaki apples on the counter */
  cyl(0.24, 0.16, 0.12, 14, ceramic, 4.02, 1.05, -2.62);
  [[-0.08, 0.12, 0], [0.08, 0.12, 0.03], [0, 0.17, -0.05], [-0.03, 0.2, 0.05], [0.11, 0.18, -0.04]].forEach(([dx, dy, dz]) =>
    sphere(0.08, appleMat, 4.02 + dx, 1.11 + dy, -2.62 + dz, { seg: 10 }));
  /* range hood, duct and dish rack */
  box(0.72, 0.16, 0.5, darkWood, 2.34, 1.98, -2.92);
  box(0.3, 0.56, 0.28, metal, 2.34, 2.34, -3.02);
  rbox(0.36, 0.03, 0.26, 0.01, metal, 2.82, 0.995, -2.95, { cast: false });
  [2.7, 2.78, 2.86, 2.94].forEach(x => cyl(0.07, 0.07, 0.012, 12, white, x, 1.07, -2.95, { rx: Math.PI / 2, cast: false }));
  /* pantry cupboard along the east wall */
  box(0.55, 1.9, 1.1, midWood, 3.9, 1.06, -0.82);
  box(0.6, 0.07, 1.18, darkWood, 3.9, 2.02, -0.82);
  box(0.04, 1.7, 0.5, drawerWood, 3.61, 1.06, -1.1);
  box(0.04, 1.7, 0.5, drawerWood, 3.61, 1.06, -0.55);
  box(0.03, 0.22, 0.03, darkWood, 3.585, 1.12, -0.94);
  box(0.03, 0.22, 0.03, darkWood, 3.585, 1.12, -0.72);
  /* hanging paper lamp and kitchen point light */
  cyl(0.012, 0.012, 0.3, 6, iron, 2.95, 2.48, -1.35);
  cyl(0.17, 0.24, 0.22, 16, lampPaper, 2.95, 2.22, -1.35);
  const kitchenLight = light.point("#ffe0b8", 0.5, 2.95, 2.15, -1.5, { distance: 5.5, decay: 1.35 });

  /* ---------- rebuilt bath (south-east bay) ---------- */
  box(2.26, 1.62, 0.03, bathTile, 3.0, 1.26, 0.27);
  box(2.28, 0.26, 0.04, bathTrim, 3.0, 1.32, 0.28, { cast: false });
  box(0.03, 1.58, 2.9, bathTile, 4.13, 1.25, 1.7);
  rbox(0.94, 0.6, 1.52, 0.1, white, 3.62, 0.42, 2.26);
  plane(0.8, 1.36, mat("#eef6f4", { map: textures.water({ base: "#6a8f8d", light: "#a9c4c0", dark: "#557b7b", rx: 2, ry: 1, seed: 14 }), roughness: 0.2, metalness: 0.1 }), 3.62, 0.725, 2.26, { rx: -Math.PI / 2, cast: false });
  [3.17, 4.07].forEach(x => box(0.032, 0.04, 1.6, white, x, 0.74, 2.26));
  [1.52, 3.0].forEach(z => box(0.9, 0.04, 0.032, white, 3.62, 0.74, z));
  cyl(0.022, 0.022, 1.1, 8, metal, 4.08, 1.42, 1.4);
  cyl(0.08, 0.08, 0.04, 12, metal, 4.0, 1.92, 1.48, { rz: 0.5 });
  rbox(0.4, 0.26, 0.32, 0.03, white, 2.4, 0.25, 2.85);
  cyl(0.15, 0.12, 0.24, 12, bathBucket, 2.8, 0.24, 2.8);
  cyl(0.13, 0.1, 0.09, 12, white, 2.4, 0.425, 2.85);
  /* mirror and shelf on the bath's east wall, facing the doorway */
  rbox(0.16, 0.05, 0.7, 0.02, midWood, 4.04, 1.42, 2.1);
  box(0.03, 0.6, 0.6, darkWood, 4.115, 1.62, 2.1);
  plane(0.52, 0.52, mat("#dcecf0", { roughness: 0.08, metalness: 0.75 }), 4.095, 1.62, 2.1, { ry: -Math.PI / 2 });
  box(0.12, 0.04, 0.45, white, 4.04, 1.465, 2.1);
  cyl(0.028, 0.028, 0.13, 8, ceramic, 4.04, 1.51, 1.9);
  cyl(0.025, 0.025, 0.12, 8, mat("#6d8ea2", { map: textures.plaster({ base: "#6d8ea2", rx: 1, ry: 1 }), roughness: 0.45 }), 4.04, 1.505, 2.3);
  /* bath mat and towel on a rail */
  rbox(0.55, 0.025, 0.4, 0.01, mat("#c9c2b2", { map: textures.fabric({ base: "#c9c2b2", dark: "#a79f8d", light: "#e2dccd", rx: 2, ry: 2 }), roughness: 0.95 }), 3.62, 0.14, 1.25);
  cyl(0.018, 0.018, 0.62, 8, metal, 2.42, 1.24, 2.95, { rz: Math.PI / 2 });
  box(0.3, 0.42, 0.04, mat("#e6e0d2", { map: textures.fabric({ base: "#e6e0d2", dark: "#c4bca8", light: "#f6f2e8", rx: 2, ry: 2 }), roughness: 0.95 }), 2.42, 1.02, 2.95);

  /* ---------- stable wing: earthen floor, stall, hay loft and tools ---------- */
  /* stall posts and rails along the west side */
  [-7.3, -6.45, -5.6, -4.75, -3.9].forEach(z => box(0.14, 1.75, 0.14, darkWood, -4.32, 0.9, z));
  box(0.09, 0.12, 3.6, midWood, -4.32, 1.12, -5.6);
  box(0.09, 0.12, 3.6, midWood, -4.32, 0.62, -5.6);
  box(0.08, 0.1, 3.6, midWood, -5.72, 1.2, -5.6);
  box(0.08, 0.1, 3.6, midWood, -5.72, 0.56, -5.6);
  /* hay bales and feed bucket in the stall */
  rbox(0.86, 0.5, 0.62, 0.06, strawMat, -5.1, 0.28, -6.75);
  rbox(0.78, 0.46, 0.56, 0.06, strawMat, -5.05, 0.76, -6.8, { ry: 0.1 });
  rbox(0.8, 0.46, 0.58, 0.06, strawMat, -5.1, 0.28, -5.95, { ry: -0.06 });
  [-5.38, -4.82].forEach(x => box(0.035, 0.52, 0.64, darkWood, x, 0.28, -6.75, { cast: false }));
  [-5.32, -4.78].forEach(x => box(0.035, 0.48, 0.58, darkWood, x, 0.76, -6.8, { cast: false }));
  cyl(0.19, 0.15, 0.3, 12, midWood, -5.1, 0.18, -4.7);
  cyl(0.16, 0.16, 0.04, 12, mat("#7a8a7a", { map: textures.water({ base: "#7a8a7a", light: "#a9b8a4", dark: "#5a6a5c", rx: 1, ry: 1 }), roughness: 0.2, metalness: 0.1 }), -5.1, 0.34, -4.7);
  /* hay loft platform over the rear of the stable */
  box(3.55, 0.09, 2.05, midWood, -3.8, 2.02, -6.65);
  box(3.55, 0.13, 0.14, darkWood, -3.8, 1.94, -5.62);
  [-5.62, -3.8, -1.98].forEach(x => box(0.13, 2.02, 0.13, darkWood, x, 1.0, -5.62));
  rbox(1.15, 0.52, 0.9, 0.06, strawMat, -4.85, 2.32, -6.95, { ry: 0.12 });
  rbox(0.9, 0.42, 0.75, 0.06, strawMat, -3.55, 2.28, -7.0, { ry: -0.15 });
  /* ladder up to the loft */
  [-5.55, -5.25].forEach(x => box(0.07, 2.2, 0.07, midWood, x, 1.08, -4.4, { rx: -0.16 }));
  for (let y = 0.35; y <= 1.95; y += 0.32) box(0.44, 0.055, 0.055, midWood, -5.4, y, -4.25 - (y - 0.35) * 0.16);
  /* tool rack and broom on the east wall */
  box(0.45, 0.07, 0.1, midWood, -2.04, 1.66, -4.35);
  box(0.45, 0.07, 0.1, midWood, -2.04, 1.66, -5.05);
  cyl(0.022, 0.022, 1.4, 6, midWood, -2.05, 0.82, -4.55, { rz: 0.08 });
  cyl(0.1, 0.03, 0.38, 8, strawMat, -2.08, 0.2, -4.7);
  box(0.05, 1.35, 0.06, midWood, -2.04, 0.92, -4.95);
  box(0.22, 0.16, 0.05, iron, -2.04, 1.58, -4.95);
  rbox(0.45, 0.3, 0.7, 0.04, deckWood, -2.15, 0.18, -6.1);
  cyl(0.13, 0.13, 0.55, 10, darkWood, -2.1, 0.305, -6.85);
  /* stable lantern and point light */
  const stableLight = light.point("#ffd39a", 0.42, -3.7, 2.15, -5.2, { distance: 5.5, decay: 1.3 });
  box(0.3, 0.46, 0.3, lampPaper, -3.82, 2.16, -5.2);
  box(0.36, 0.05, 0.36, darkWood, -3.82, 1.91, -5.2);
  box(0.36, 0.05, 0.36, darkWood, -3.82, 2.41, -5.2);
  [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].forEach(([dx, dz]) => box(0.03, 0.48, 0.03, darkWood, -3.82 + dx, 2.16, -5.2 + dz, { cast: false }));
  cyl(0.02, 0.02, 0.25, 6, iron, -3.82, 2.56, -5.2);
  /* slatted vent on the stable west wall */
  box(0.04, 0.6, 0.8, darkWood, -5.71, 1.75, -5.5, { cast: false });
  [1.52, 1.64, 1.76, 1.88, 2.0].forEach(y => box(0.02, 0.04, 0.72, midWood, -5.685, y, -5.5, { cast: false }));

  /* ---------- exterior props: apple crates, woodpile, stepping stones ---------- */
  box(0.62, 0.32, 0.44, midWood, 1.18, 0.33, 3.72);
  box(0.56, 0.04, 0.4, darkWood, 1.18, 0.15, 3.72);
  [[-0.2, 0.46, 0], [0, 0.46, 0.08], [0.2, 0.46, -0.03], [-0.1, 0.52, -0.05], [0.1, 0.52, 0.06]].forEach(([dx, y, dz]) =>
    sphere(0.08, appleMat, 1.18 + dx, y, 3.72 + dz, { seg: 8 }));
  cyl(0.22, 0.17, 0.26, 12, strawMat, -1.25, 0.27, 3.66);
  [[-0.05, 0.4], [0.07, 0.4], [0, 0.46]].forEach(([dx, y]) => sphere(0.075, appleMat, -1.25 + dx, y, 3.66, { seg: 8 }));
  /* stacked firewood along the east wall (ends face out, rows sit on the ground) */
  [0.06, 0.24, 0.42, 0.6, 0.78].forEach((y, r) => {
    [-0.18, 0, 0.18].forEach((zOff) => {
      cyl(0.085, 0.085, 0.9, 8, barkMat, 4.76, y, 0.95 + zOff + (r % 2) * 0.09, { rz: Math.PI / 2 });
    });
  });
  /* slatted apple crates and a low garden bench by the engawa */
  [0.24, 0.33, 0.42].forEach(y => {
    box(0.64, 0.035, 0.02, darkWood, 1.18, y, 3.945, { cast: false });
    box(0.02, 0.035, 0.46, darkWood, 1.495, y, 3.72, { cast: false });
    box(0.02, 0.035, 0.46, darkWood, 0.865, y, 3.72, { cast: false });
  });
  box(1.2, 0.07, 0.36, deckWood, 2.9, 0.42, 4.5);
  [[2.4, 4.5], [3.4, 4.5]].forEach(([x, z]) => box(0.09, 0.42, 0.3, darkWood, x, 0.21, z));

  /* ---------- subtle fire, steam and orchard motion ---------- */
  const steamMat = () => basic("#f3efe4", { transparent: true, opacity: 0.1, depthWrite: false });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(0.12, steamMat(), ix, 1.6, iz, { seg: 8, cast: false, receive: false });
    steam.push({ m: sp, ph: i / 4 });
  }
  let ambientClock = 0;
  ctx.onFrame((now, time, dt) => {
    if (reduce) return;
    ambientClock += dt;
    const t = ambientClock;
    flameA.scale.set(0.8 + Math.sin(now * 0.011) * 0.08, 1.3 + Math.sin(now * 0.015 + 0.6) * 0.16, 0.8);
    flameB.scale.set(0.8 + Math.cos(now * 0.013) * 0.07, 1.2 + Math.cos(now * 0.017 + 0.4) * 0.14, 0.8);
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * 0.16 + s.ph) % 1 + 1) % 1;
      s.m.position.set(ix + 0.13 + Math.sin(p * 6.283 + i * 1.7) * 0.07 + p * 0.05, 1.58 + p * 0.72, iz - 0.04 + Math.cos(p * 5.1 + i) * 0.05);
      const sc = 0.16 + p * 0.42;
      s.m.scale.set(sc, sc * 0.9, sc);
      s.m.material.opacity = Math.min(0.13, p * 0.5) * (1 - p) * (1 - p) * 1.6;
    }
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Arrival",
        title: "Apple-country farmhouse in Hirosaki",
        text: "A long thatched magariya stands among apple trees, its L-shaped roof joining the main house to the old stable wing.",
        eye: V(7.4, 1.78, 12.0), look: V(-0.8, 1.7, 1.6), hold: 3.4
      },
      {
        key: "Doma",
        title: "Stable bay and earthen floor",
        text: "The stable bay keeps its packed earth floor, timber stall rails, hay bales and a loft ladder beneath the rear thatch.",
        eye: V(-2.72, 1.62, -6.22), look: V(-4.75, 1.0, -4.75), hold: 3.1, travel: 4.8,
        via: [V(8.2, 1.8, 9.0), V(-8.8, 1.8, 8.8), V(-8.7, 1.8, -8.9), V(-4.1, 1.65, -8.55)]
      },
      {
        key: "Irori",
        title: "Sunken hearth in the living room",
        text: "An iron kettle hangs over the sunken irori, ringed by cushions, dark beams and wide timber boards in this living room.",
        eye: V(-0.72, 1.58, 2.5), look: V(0.1, 0.85, -0.55), hold: 3.2, travel: 4.8,
        via: [V(-4.1, 1.6, -4.05), V(-4.05, 1.58, -2.6), V(-2.2, 1.58, -0.2), V(-1.4, 1.58, 0.9)]
      },
      {
        key: "Tatami",
        title: "Tatami room with tansu and alcove",
        text: "Tatami mats, a low table with tea and an old tansu chest sit beside shoji that soften the orchard light.",
        eye: V(-4.9, 1.58, 0.72), look: V(-3.45, 0.82, -1.25), hold: 3.1, travel: 4.6,
        via: [V(-2.2, 1.58, -0.2), V(-2.9, 1.58, -0.35)]
      },
      {
        key: "Kitchen",
        title: "Kitchen with a new counter and sink",
        text: "The kitchen pairs a new steel sink and tiled backsplash with timber cabinets and a bowl of local apples.",
        eye: V(2.58, 1.58, -0.42), look: V(3.55, 1.0, -2.72), hold: 3.1, travel: 4.8,
        via: [V(-2.2, 1.58, -0.2), V(-0.5, 1.58, -0.45), V(1.25, 1.58, -1.3)]
      },
      {
        key: "Orchard",
        title: "Back out to the apple garden",
        text: "The tour ends at the engawa and apple crates, with rows of orchard trees and the thatched roof behind.",
        eye: V(5.0, 1.7, 8.5), look: V(0.3, 1.32, 4.25), hold: 3.3, travel: 4.8,
        via: [V(1.25, 1.58, -1.3), V(0.15, 1.6, 1.0), V(0.55, 1.66, 3.0), V(0.85, 1.7, 4.65)]
      }
    ]
  };
};
