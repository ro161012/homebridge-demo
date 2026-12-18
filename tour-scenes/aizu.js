/* Aizu-Wakamatsu, Fukushima — invented 1928 long thatched farmhouse (134 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["aizu"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, tex, sky, light } = ctx;
  const PI = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function wallX(x0, x1, z, y0, y1, t, m) { return box(x1 - x0, y1 - y0, t, m, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { return box(t, y1 - y0, z1 - z0, m, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- sky, light and Aizu hills ---------- */
  sky("#7fa8cf", "#c7d9e4", "#efe4cc", { fog: "#dfe4da", fogNear: 30, fogFar: 120 });
  light.hemi("#d6e4f2", "#665f48", 0.52);
  const sun = light.dir("#ffe1b4", 2.05, -13, 14, 11, { tx: -1.0, ty: 0.8, tz: -1.5, size: 18, map: 1024 });
  const hillMatA = mat("#6d8468", { map: textures.grass({ base: "#6d8468", dark: "#4f6650", light: "#8a9f84", rx: 7, ry: 4, seed: 3 }), roughness: .97 });
  const hillMatB = mat("#5e765e", { map: textures.grass({ base: "#5e765e", dark: "#425a44", light: "#7b927b", rx: 7, ry: 4, seed: 4 }), roughness: .97 });
  const hillMatC = mat("#7f9479", { map: textures.grass({ base: "#7f9479", dark: "#5f765b", light: "#9bb095", rx: 7, ry: 4, seed: 5 }), roughness: .97 });
  sphere(34, hillMatA, -34, 1.2, -58, { sx: 1.25, sy: 0.24, sz: 0.7, seg: 22, cast: false, receive: false });
  sphere(38, hillMatB, 2, 2.0, -68, { sx: 1.3, sy: 0.27, sz: 0.75, seg: 22, cast: false, receive: false });
  sphere(30, hillMatC, 40, 1.0, -54, { sx: 1.15, sy: 0.22, sz: 0.65, seg: 22, cast: false, receive: false });

  /* ---------- materials ---------- */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 7, rx: 3, ry: 1 }), roughness: .93 });
  const intPlaster = mat("#f5efe1", { map: textures.plaster({ base: "#f5efe1", seed: 11, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#8a7663", { map: textures.wood({ photo: "wood", base: "#4c3524", dark: "#2c1e14", light: "#6b4c35", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#b09a80", { map: textures.wood({ photo: "wood", base: "#8b6746", dark: "#664a31", light: "#a98560", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const paleWood = mat("#d6c8b2", { map: textures.wood({ photo: "wood", base: "#c59d6c", dark: "#9c764b", light: "#ddb98c", planks: 4, rx: 2, ry: 1, seed: 12 }), roughness: .7 });
  const floorWood = mat("#cbb89e", { map: textures.wood({ photo: "wood", base: "#b18457", dark: "#8a603c", light: "#cfa274", planks: 7, rx: 3, ry: 3, seed: 14 }), roughness: .72 });
  const engawaWood = mat("#c2ad92", { map: textures.wood({ photo: "wood", base: "#9c7753", dark: "#72563a", light: "#b8936c", planks: 9, rx: 5, ry: 1, seed: 15 }), roughness: .78 });
  const ceilWood = mat("#b8a288", { map: textures.wood({ photo: "wood", base: "#8a6848", dark: "#654a32", light: "#a7845f", planks: 10, rx: 8, ry: 3, seed: 44 }), roughness: .88 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#a88350", dark: "#6a5130", light: "#c6a268", rx: 6, ry: 2, seed: 29 }), roughness: .96 });
  const thatchDark = mat("#ffffff", { map: textures.thatch({ base: "#7f633e", dark: "#4e3b24", light: "#9c7d50", rx: 4, ry: 2, seed: 31 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#ada87a", dark: "#6f6b49", rx: 3, ry: 2.6, seed: 19 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#9a9688", dark: "#6d6a5f", light: "#b8b4a6", rx: 2, ry: 2 }), roughness: .93 });
  const stoneDark = mat("#ffffff", { map: textures.stone({ base: "#817d72", dark: "#5d5a52", light: "#9f9b8f", rx: 1, ry: 1 }), roughness: .95 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7f8f5e", dark: "#5d6c46", light: "#9ba97a", rx: 22, ry: 20, seed: 8 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bdb5a2", dark: "#938c7d", light: "#d8d1c2", rx: 4, ry: 3 }), roughness: .95 });
  const streamTex = textures.water({ base: "#3f615c", light: "#8ca9a0", dark: "#263f3d", rx: 9, ry: 1, seed: 13 });
  const streamWater = mat("#ffffff", { map: streamTex, roughness: .16, metalness: .18 });
  const pondTex = textures.water({ base: "#345851", light: "#7ea297", dark: "#1d3532", rx: 2, ry: 2, seed: 17 });
  const pondWater = mat("#ffffff", { map: pondTex, roughness: .14, metalness: .18 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ paper: "#f4eedf", frame: "#5a4130", cols: 4, rows: 5 }), roughness: .9, emissive: "#ffe6be", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e6", { transparent: true, opacity: .16, roughness: .12, metalness: .05, side: "double", depthWrite: false });
  const frosted = mat("#e8f2f2", { transparent: true, opacity: .72, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .3, side: "double", depthWrite: false });
  const tileBSS = mat("#ffffff", { map: textures.plaster({ photo: "walltile", base: "#eef0e8", rx: 2, ry: .7 }), roughness: .48 });
  const bathTile = mat("#ffffff", { map: textures.plaster({ photo: "walltile", base: "#e8ece6", rx: 2, ry: 2 }), roughness: .48 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#c9cdc7", dark: "#a7afa7", light: "#e0e4de", rx: 2, ry: 2 }), roughness: .72 });
  const inkMat = mat("#2c2f30", { map: textures.stone({ photo: "metal", base: "#2c2f30", dark: "#1a1c1d", light: "#454a4c", rx: 1, ry: 1 }), roughness: .42, metalness: .55 });
  const ironMat = mat("#333638", { map: textures.stone({ photo: "metal", base: "#333638", dark: "#1f2123", light: "#4c5053", rx: 2, ry: 2 }), roughness: .44, metalness: .5 });
  const steel = mat("#b4bbc0", { map: textures.stone({ photo: "metal", base: "#b4bbc0", dark: "#8d9498", light: "#d6dde0", rx: 2, ry: 2 }), roughness: .34, metalness: .62 });
  const white = mat("#f2efe8", { map: textures.plaster({ base: "#f2efe8", rx: 1, ry: 1 }), roughness: .55 });
  const ceramic = mat("#445a50", { roughness: .34 });
  const indigo = mat("#ffffff", { map: textures.fabric({ photo: "linen", base: "#3c4f68", dark: "#28374c", light: "#566b87", rx: 2, ry: 2 }), roughness: .93 });
  const ochre = mat("#ffffff", { map: textures.fabric({ photo: "fabric", base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 2, ry: 2 }), roughness: .93 });
  const hinoki = mat("#ffffff", { map: textures.wood({ photo: "wood", base: "#d8b784", dark: "#b58e59", light: "#ecd1a4", planks: 10, rx: 2, ry: 1, seed: 24 }), roughness: .55 });
  const hinokiDark = mat("#b08c5c", { map: textures.wood({ photo: "wood", base: "#b08c5c", dark: "#8a6a42", light: "#d0ab7a", rx: 1, ry: 1 }), roughness: .6 });
  const ceramicWhite = mat("#e9e4d8", { map: textures.plaster({ base: "#e9e4d8", rx: 1, ry: 1 }), roughness: .35 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8a8a80", dark: "#5f6058", light: "#b0b0a4", rx: 1, ry: 1 }), roughness: .95 });
  const scrollTex = tex(96, 160, (g, w, h) => {
    g.fillStyle = "#efe5cf"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#c9b58f"; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "rgba(40,42,38,.68)";
    g.beginPath(); g.moveTo(16, 118); g.quadraticCurveTo(34, 82, 55, 98); g.quadraticCurveTo(72, 108, 80, 74); g.lineTo(80, 132); g.lineTo(16, 132); g.closePath(); g.fill();
    g.fillStyle = "rgba(45,48,40,.55)"; g.beginPath(); g.moveTo(30, 42); g.quadraticCurveTo(46, 62, 62, 38); g.lineTo(62, 48); g.quadraticCurveTo(46, 70, 30, 52); g.closePath(); g.fill();
    g.fillStyle = "rgba(126,36,24,.62)"; g.fillRect(66, 24, 9, 12);
  }, { wrap: false });
  const fusumaTex = tex(128, 192, (g, w, h) => {
    g.fillStyle = "#e6dcc5"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#4b3727"; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = "rgba(64,74,62,.28)";
    for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(78 + i * 7, 82 + i * 12, 20, 9, -0.5, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(60,48,36,.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(12, 150); g.quadraticCurveTo(60, 110, 116, 54); g.stroke();
    g.fillStyle = "rgba(160,64,36,.5)"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(34 + i * 22, 128 - i * 18, 5, 0, 7); g.fill(); }
  }, { wrap: false });
  const fusumaMat = mat("#ffffff", { map: fusumaTex, roughness: .92, side: "double" });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9 });

  /* ---------- ground, stream, pond and garden ---------- */
  plane(120, 110, grassMat, 0, -0.03, 4, { rx: -PI / 2 });
  plane(52, 2.15, streamWater, 0, 0.035, 6.1, { rx: -PI / 2 });
  for (let i = 0; i < 26; i++) {
    const x = -18.75 + i * 1.5;
    const s1 = .2 + ((i * 7) % 5) * .05, s2 = .2 + ((i * 5 + 2) % 5) * .05;
    sphere(s1, rockMat, x + ((i % 3) - 1) * .18, .04, 4.95 + (i % 2) * .04, { sx: 1.35, sy: .58, seg: 7, cast: false, receive: false });
    sphere(s2, rockMat, x + ((i % 4) - 1.5) * .16, .04, 7.27 - (i % 2) * .03, { sx: 1.28, sy: .55, seg: 7, cast: false, receive: false });
  }
  const bridgeX = 2.8;
  box(1.3, .12, 3.05, engawaWood, bridgeX, .36, 6.1);
  box(.11, .17, 3.05, darkWood, bridgeX - .61, .5, 6.1);
  box(.11, .17, 3.05, darkWood, bridgeX + .61, .5, 6.1);
  [[-0.61, 4.82], [0.61, 4.82], [-0.61, 7.38], [0.61, 7.38]].forEach(([dx, z]) => {
    cyl(.05, .06, .86, 8, darkWood, bridgeX + dx, .77, z);
    box(.08, .75, .08, darkWood, bridgeX + dx, .78, z);
  });
  box(.07, .07, 2.72, midWood, bridgeX - .61, 1.18, 6.1);
  box(.07, .07, 2.72, midWood, bridgeX + .61, 1.18, 6.1);
  for (let i = 0; i < 6; i++) box(1.26, .012, .03, darkWood, bridgeX, .423, 4.72 + i * .55, { cast: false });
  [[-0.61, 6.1], [0.61, 6.1]].forEach(([dx, z]) => box(.07, .78, .07, darkWood, bridgeX + dx, .81, z));
  box(.9, .2, .56, stoneMat, 3.4, .1, 2.55, { cast: false });
  [[2.85, 4.35], [3.12, 3.7], [3.32, 3.05], [3.42, 2.55]].forEach(([x, z], i) => {
    cyl(.34 + (i % 2) * .07, .4 + (i % 2) * .06, .075, 10, i % 2 ? stoneMat : stoneDark, x, .03, z, { cast: false });
  });
  /* pond beside the stream */
  plane(4.55, 2.25, pondWater, -4.6, 0.042, 8.30, { rx: -PI / 2 });
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * PI * 2;
    const s = .2 + ((i * 7) % 5) * .045;
    sphere(s, rockMat, -4.6 + Math.cos(a) * 2.34, .05 + s * .16, 8.05 + Math.sin(a) * 1.45, { sx: 1.25, sy: .62, seg: 7, cast: false, receive: false });
  }
  const koi = [];
  [[.5, -1.25, .28, 0], [-.7, .6, -.22, 2.1], [.1, 1.1, .3, 4.0]].forEach(([ox, oz, sp, ph], i) => {
    const k = sphere(.105, mat(i === 1 ? "#f0ebe0" : "#d9632f", { roughness: .5 }), -4.6 + ox, .07, 8.05 + oz, { sx: 1.75, sy: .45, sz: .8, seg: 10, cast: false, receive: false });
    koi.push({ m: k, ox, oz, sp, ph });
  });
  [[-5.8, 8.5, .22], [-4.2, 8.7, .18], [-3.4, 7.9, .2], [-5.1, 7.55, .17], [-3.9, 8.2, .15]].forEach(([x, z, r]) => {
    cyl(r, r, .014, 10, mat("#5f7a4a", { map: textures.grass({ base: "#5f7a4a", dark: "#3f5a32", light: "#7e9a66", rx: 1, ry: 1 }), roughness: .85 }), x, .062, z, { cast: false, receive: false });
  });
  for (let i = 0; i < 9; i++) {
    const bx = -6.6 + (i % 3) * .14 + i * .03, bz = 6.85 + Math.floor(i / 3) * .08;
    cyl(.012, .022, .72 + (i % 3) * .16, 5, mat("#6f7f4a", { map: textures.grass({ base: "#6f7f4a", dark: "#4f5f32", light: "#8f9f66", rx: 1, ry: 1 }), roughness: .93 }), bx, .42, bz, { rx: ((i % 3) - 1) * .1, rz: ((i % 2) - .5) * .08, cast: false, receive: false });
  }
  /* stone lantern near the pond */
  box(.66, .1, .66, stoneMat, -7.35, .05, 6.25, { cast: false });
  cyl(.28, .34, .2, 10, stoneMat, -7.35, .1, 6.25);
  cyl(.11, .14, .95, 8, stoneMat, -7.35, .67, 6.25);
  box(.46, .12, .46, stoneMat, -7.35, 1.2, 6.25);
  const lantern = box(.32, .34, .32, mat("#fff0cf", { map: textures.plaster({ photo: "paper", base: "#fff0cf", rx: 1, ry: 1 }), emissive: "#ffd08a", emissiveIntensity: .65, roughness: .8 }), -7.35, 1.44, 6.25);
  cyl(.05, .46, .28, 4, stoneDark, -7.35, 1.73, 6.25, { ry: PI / 4 });
  sphere(.085, stoneMat, -7.35, 1.91, 6.25, { seg: 8 });

  /* ---------- trees, hedges, fields and neighbours ---------- */
  const barkMat = mat("#5b4637", { map: textures.wood({ photo: "bark", base: "#5b4637", dark: "#3d2f25", light: "#7a6250", rx: 2, ry: 2 }), roughness: .9 });
  const leafMats = [
    mat("#3f6542", { map: textures.grass({ base: "#3f6542", dark: "#2c4a30", light: "#5a805c", rx: 2, ry: 2, seed: 6 }), roughness: .95 }),
    mat("#4d7650", { map: textures.grass({ base: "#4d7650", dark: "#365a3a", light: "#6b946e", rx: 2, ry: 2, seed: 7 }), roughness: .95 }),
    mat("#34583a", { map: textures.grass({ base: "#34583a", dark: "#243f2a", light: "#4c7352", rx: 2, ry: 2, seed: 8 }), roughness: .95 })
  ];
  function cedar(x, z, h, tone) {
    cyl(.1, .15, h * .46, 7, barkMat, x, h * .23, z, { cast: false, receive: false });
    cyl(.17, .22, h * .08, 7, barkMat, x, h * .04, z, { cast: false, receive: false });
    for (let k = 0; k < 5; k++) {
      const r = h * (.25 - k * .043), ch = h * (.3 - k * .04), yy = h * (.4 + k * .13);
      cyl(0, r, ch, 9, leafMats[(tone + k) % 3], x + ((k % 2) ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, h * .05, h * .14, 8, leafMats[tone % 3], x, h * .92, z, { cast: false, receive: false });
  }
  [[-16, -14, 7.2, 0], [-11, -17, 6.4, 1], [-5, -18, 7.8, 2], [2, -16, 6.6, 0], [8, -18, 7.4, 1], [15, -15, 6.8, 2], [21, -9, 7.0, 0], [-21, -8, 6.2, 2], [-13, 2, 5.6, 1], [17, 2, 6.0, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  /* autumn maple west of the house */
  const mapleLeaves = [];
  cyl(.19, .27, 2.5, 8, barkMat, -8.3, 1.25, 3.35);
  [[.6, 1.15, 1.6], [-.55, 1.25, -1.5], [.1, 1.3, .5]].forEach(([dx, dy, rz], i) => cyl(.07, .11, 1.7, 6, barkMat, -8.3 + dx * .7, 2.25 + dy * .5, 3.35 + dx * .4, { rz, ry: i * 1.6 }));
    const mapleMats = [
    mat("#b3472b", { map: textures.grass({ photo: false, base: "#b3472b", dark: "#7e2f1c", light: "#d97a3a", rx: 2, ry: 2, seed: 11 }), roughness: .92 }),
    mat("#c96a2f", { map: textures.grass({ photo: false, base: "#c96a2f", dark: "#8f4a1e", light: "#e59a52", rx: 2, ry: 2, seed: 12 }), roughness: .92 }),
    mat("#d39a3f", { map: textures.grass({ photo: false, base: "#d39a3f", dark: "#9c6e28", light: "#ecc06a", rx: 2, ry: 2, seed: 13 }), roughness: .92 }),
    mat("#9b3a27", { map: textures.grass({ photo: false, base: "#9b3a27", dark: "#6c2618", light: "#c25c42", rx: 2, ry: 2, seed: 14 }), roughness: .92 })
  ];
  for (let i = 0; i < 12; i++) {
    const a = i * 2.1, r = .35 + (i % 4) * .28;
    const mx = -8.3 + Math.cos(a) * r, my = 3.15 + (i % 5) * .3, mz = 3.35 + Math.sin(a) * r * .85;
    const s = sphere(.55 + (i % 3) * .13, mapleMats[i % 4], mx, my, mz, { sy: .72, seg: 10, cast: false, receive: false });
    mapleLeaves.push({ m: s, x: mx, y: my, ph: i * 1.17 });
  }
  for (let i = 12; i < 16; i++) {
    const a = i * 2.1, r = .3 + (i % 3) * .22;
    const mx = -8.3 + Math.cos(a) * r, my = 3.45 + (i % 4) * .26, mz = 3.35 + Math.sin(a) * r * .85;
    const s = sphere(.42 + (i % 2) * .1, mapleMats[i % 4], mx, my, mz, { sy: .72, seg: 9, cast: false, receive: false });
    mapleLeaves.push({ m: s, x: mx, y: my, ph: i * 1.17 });
  }
  /* persimmon tree east of the garden */
  const persimmonLeaves = [];
  cyl(.11, .16, 2.3, 8, barkMat, 8.6, 1.15, 2.85);
  [[.45, .9, 1.15], [-.4, .95, -1.1], [.1, .85, .3]].forEach(([dx, dy, rz]) => cyl(.04, .07, 1.25, 6, barkMat, 8.6 + dx * .6, 2.05 + dy * .4, 2.85 + dx * .35, { rz }));
  for (let i = 0; i < 7; i++) {
    const a = i * 1.8, r = .3 + (i % 3) * .25, mx = 8.6 + Math.cos(a) * r, my = 2.85 + (i % 4) * .22, mz = 2.85 + Math.sin(a) * r * .8;
    const s = sphere(.42 + (i % 2) * .12, mat(i % 2 ? "#7b7446" : "#8d864f", { map: textures.grass({ photo: false, base: i % 2 ? "#7b7446" : "#8d864f", dark: i % 2 ? "#5a5532" : "#69633a", light: i % 2 ? "#9c945e" : "#aaa26a", rx: 2, ry: 2, seed: 15 + i }), roughness: .93 }), mx, my, mz, { sy: .75, seg: 9, cast: false, receive: false });
    persimmonLeaves.push({ m: s, x: mx, y: my, ph: i * 1.4 });
  }
  for (let i = 7; i < 10; i++) {
    const a = i * 1.8, r = .28 + (i % 3) * .2, mx = 8.6 + Math.cos(a) * r, my = 3.1 + (i % 3) * .2, mz = 2.85 + Math.sin(a) * r * .8;
    const s = sphere(.34 + (i % 2) * .1, mat(i % 2 ? "#7b7446" : "#8d864f", { map: textures.grass({ photo: false, base: i % 2 ? "#7b7446" : "#8d864f", dark: i % 2 ? "#5a5532" : "#69633a", light: i % 2 ? "#9c945e" : "#aaa26a", rx: 2, ry: 2, seed: 20 + i }), roughness: .93 }), mx, my, mz, { sy: .75, seg: 9, cast: false, receive: false });
    persimmonLeaves.push({ m: s, x: mx, y: my, ph: i * 1.4 });
  }
  [[8.25, 2.9, 2.55], [8.95, 2.5, 2.75], [8.5, 3.35, 2.4], [9.1, 3.05, 2.55], [8.1, 2.45, 2.75]].forEach(([x, y, z]) => sphere(.085, mat("#e2872f", { roughness: .7 }), x, y, z, { seg: 8, cast: false }));
  /* low shrubs along the garden edge */
  [[-9.2, 1.4, .48], [-6.4, 2.0, .42], [6.6, 1.5, .5], [9.6, 1.1, .55], [-1.6, 3.2, .36], [1.2, 3.4, .32], [5.4, 3.0, .4]].forEach(([x, z, s], i) => {
    sphere(s, leafMats[i % 3], x, s * .78, z, { sx: 1.25, sy: .86, sz: 1.05, seg: 9, cast: false, receive: false });
  });
  /* timber fence along the west boundary and simple thatched shed */
  const fenceMat = mat("#ffffff", { map: textures.wood({ photo: "wood", base: "#8b6b4b", dark: "#6a5037", light: "#a58563", planks: 6, rx: 6, ry: 1, seed: 52 }), roughness: .88 });
  for (let i = 0; i < 5; i++) box(.07, 1.45, 2.1, fenceMat, -11.4, .72, -4.8 + i * 2.25, { cast: false });
  for (let i = 0; i < 4; i++) cyl(.07, .08, 1.7, 8, darkWood, -11.42, .85, -6.2 + i * 3.0);
  box(.06, .09, 9.2, fenceMat, -11.36, .55, -0.3, { cast: false });
  box(.06, .09, 9.2, fenceMat, -11.36, 1.15, -0.3, { cast: false });
  box(3.6, 2.3, 3.1, extPlaster, 11.0, 1.15, -6.8);
  box(4.4, .24, 4.0, thatchDark, 11.0, 2.45, -6.8, { rx: -0.22 });
  box(1.1, 1.7, .08, darkWood, 10.5, .88, -5.22);
  box(.7, .55, .06, darkWood, 11.9, 1.35, -5.22);
  box(.56, .42, .04, mat("#cfe0e6", { roughness: .2, metalness: .1 }), 11.9, 1.35, -5.18);
  [[-7.9, 7.6, .34], [-2.1, 9.3, .3], [1.1, 5.1, .26]].forEach(([x, z, s]) => sphere(s, rockMat, x, s * .45, z, { sx: 1.3, sy: .7, seg: 8, cast: false, receive: false }));
  /* gravel path from the bridge to the engawa and parking pad */
  box(2.2, .03, 3.1, gravelMat, 3.0, .005, 3.1, { cast: false });
  box(4.8, .03, 2.8, gravelMat, 8.7, .006, 1.9, { cast: false });

  /* ---------- house shell, thatched roof and engawa ---------- */
  box(13.4, .16, 5.9, stoneMat, -1.5, .08, -2.1, { cast: false });
  for (const x of [-6.6, -3.4, -0.2, 3.0]) box(.55, .12, .03, inkMat, x, .075, .86, { cast: false });
  wallX(-8.0, 5.0, -4.78, 0.15, 3.22, .14, extPlaster);
  wallZ(-4.71, 0.6, -7.93, 0.15, 3.22, .14, extPlaster);
  wallZ(-4.71, -2.95, 4.93, 0.15, 3.22, .14, extPlaster);
  wallZ(-2.02, 0.6, 4.93, 0.15, 3.22, .14, extPlaster);
  wallZ(-2.95, -2.02, 4.93, 2.05, 3.22, .14, extPlaster);
  /* timber frame */
  [[-7.9, 0.64], [-4.9, 0.64], [-1.95, 0.64], [1.65, 0.64], [4.9, 0.64], [-7.9, -4.72], [-4.9, -4.72], [-1.95, -4.72], [1.65, -4.72], [4.9, -4.72]].forEach(([x, z]) => box(.19, 3.15, .19, darkWood, x, 1.65, z));
  box(13.1, .2, .22, darkWood, -1.5, 2.95, 0.64);
  box(13.1, .17, .18, darkWood, -1.5, 3.12, -4.7);
  box(.18, 3.1, .2, darkWood, -7.87, 1.66, -2.1);
  box(.18, 3.1, .2, darkWood, 4.86, 1.66, -2.1);
  box(13.1, .16, .18, darkWood, -1.5, 0.24, -4.72);
  /* thatched gable roof: two thick slopes, ridge cap and layered eaves */
  box(15.6, .3, 6.4, thatchMat, -1.5, 4.6, 0.25, { rx: 0.717 });
  box(15.6, .3, 6.4, thatchMat, -1.5, 4.6, -4.45, { rx: -0.717 });
  box(15.75, .2, .45, thatchDark, -1.5, 2.5, 2.62);
  box(15.75, .2, .45, thatchDark, -1.5, 2.5, -6.58);
  cyl(.28, .28, 15.8, 12, thatchDark, -1.5, 6.73, -2.1, { rz: PI / 2 });
  cyl(.15, .15, 15.9, 10, thatchDark, -1.5, 6.86, -2.44, { rz: PI / 2 });
  cyl(.15, .15, 15.9, 10, thatchDark, -1.5, 6.86, -1.76, { rz: PI / 2 });
  [-8.2, -4.9, -1.5, 1.9, 5.2].forEach(x => box(.2, .18, 2.2, darkWood, x, 7.0, -2.1));
  cyl(.045, .045, 15.7, 6, midWood, -1.5, 7.12, -2.25, { rz: PI / 2 });
  cyl(.045, .045, 15.7, 6, midWood, -1.5, 7.12, -1.95, { rz: PI / 2 });
  /* eave rafters under the front slope and bargeboards on both gables */
  for (let i = 0; i < 12; i++) box(.085, .1, 1.9, darkWood, -8.4 + i * 1.25, 2.96, 1.72, { rx: 0.717, cast: false });
  [-9.22, 6.22].forEach(x => {
    box(.12, .2, 6.5, darkWood, x, 4.58, 0.25, { rx: 0.717, cast: false });
    box(.12, .2, 6.5, darkWood, x, 4.58, -4.45, { rx: -0.717, cast: false });
  });
  /* plaster gable ends with dark timber */
  const gableShape = new T.Shape();
  gableShape.moveTo(-2.7, 0); gableShape.lineTo(2.7, 0); gableShape.lineTo(2.7, 1.1); gableShape.lineTo(0, 3.52); gableShape.lineTo(-2.7, 1.1); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 5 }), side: "double" });
  [-7.97, 4.97].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 3.18, -2.1); g.rotation.y = PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
    box(.12, 2.95, .16, darkWood, x + (x < 0 ? -.07 : .07), 4.75, -2.1);
    box(.12, .16, 5.0, darkWood, x + (x < 0 ? -.07 : .07), 4.25, -2.1);
  });
  /* engawa deck, posts, steps and front eave beam */
  box(13.2, .16, 1.55, engawaWood, -1.5, .10, 1.48);
  [-7.6, -4.3, -0.9, 2.5, 4.62].forEach(x => {
    cyl(.07, .08, 2.34, 8, darkWood, x, 1.25, 2.2);
    box(.26, .08, .26, stoneMat, x, .14, 2.2, { cast: false });
  });
  box(12.6, .14, .16, darkWood, -1.5, 2.38, 2.2);
  box(12.9, .08, .12, midWood, -1.5, .13, 2.24);
  /* low bench and cushions on the engawa, plus a step stone */
  rbox(1.5, .07, .44, .025, midWood, -3.3, .40, 1.55);
  [[-3.95, 1.38], [-2.65, 1.38], [-3.95, 1.72], [-2.65, 1.72]].forEach(([x, z]) => box(.07, .22, .07, darkWood, x, .29, z));
  rbox(.5, .07, .4, .03, indigo, -3.65, .47, 1.55);
  rbox(.5, .07, .4, .03, ochre, -2.95, .47, 1.55);
  box(.95, .12, .5, stoneMat, 0.2, .06, 2.62, { cast: false });
  /* front shoji panels: west room closed, centre open, kitchen glass */
  for (let i = 0; i < 6; i++) plane(.88, 2.28, shojiMat, -7.36 + i * .97, 1.43, 0.64);
  box(5.8, .08, .1, darkWood, -4.93, 0.23, 0.64);
  box(5.8, .08, .1, darkWood, -4.93, 2.62, 0.64);
  plane(.82, 2.28, shojiMat, -1.53, 1.43, 0.67);
  plane(.82, 2.28, shojiMat, 1.27, 1.43, 0.67);
  box(3.48, .08, .1, darkWood, -0.15, 2.62, 0.66);
  /* kitchen sliding glass panels with timber frames */
  function glassPanel(cx, w) {
    plane(w - .12, 2.04, glassMat, cx, 1.43, 0.67);
    box(w, .09, .08, darkWood, cx, 2.58, 0.66);
    box(w, .12, .08, darkWood, cx, 0.31, 0.66);
    box(.08, 2.28, .08, darkWood, cx - w / 2 + .04, 1.43, 0.66);
    box(.08, 2.28, .08, darkWood, cx + w / 2 - .04, 1.43, 0.66);
    box(.045, 2.04, .07, darkWood, cx, 1.43, 0.66);
  }
  glassPanel(2.22, .84);
  glassPanel(3.17, .96);
  glassPanel(4.17, .9);
  /* upper wall strip above the front panels */
  box(12.9, .42, .14, intPlaster, -1.5, 2.86, 0.57);
  /* small side and back windows */
  plane(.95, .78, shojiMat, -7.84, 1.9, -2.8, { ry: PI / 2 });
  box(.08, .07, 1.07, darkWood, -7.82, 2.32, -2.8);
  box(.08, .07, 1.07, darkWood, -7.82, 1.48, -2.8);
  plane(1.25, .86, shojiMat, -3.1, 1.98, -4.7);
  box(1.38, .07, .08, darkWood, -3.1, 2.44, -4.67);
  box(1.38, .07, .08, darkWood, -3.1, 1.52, -4.67);
  plane(1.05, .66, frosted, 3.1, 1.94, -4.7);
  box(1.2, .07, .09, darkWood, 3.1, 2.3, -4.66);
  box(1.2, .07, .09, darkWood, 3.1, 1.58, -4.66);

  /* ---------- interior floors, ceiling, partitions ---------- */
  plane(5.72, 5.04, tatamiMat, -4.93, .168, -2.1, { rx: -PI / 2 });
  plane(3.42, 5.04, floorWood, -0.15, .168, -2.1, { rx: -PI / 2 });
  plane(3.16, 5.04, floorWood, 3.32, .168, -2.1, { rx: -PI / 2 });
  box(12.9, .1, 5.35, ceilWood, -1.5, 3.12, -2.1, { cast: false });
  [[-6.55, 3.03], [-3.45, 3.03], [-0.15, 3.03], [3.2, 3.03]].forEach(([x, y]) => box(.17, .18, 5.28, darkWood, x, y, -2.1));
  [[-3.6, 3.01], [-0.55, 3.01]].forEach(([z, y]) => box(12.85, .18, .17, darkWood, -1.5, y, z));
  wallZ(-4.71, -1.4, -1.95, 0.16, 3.12, .14, intPlaster);
  wallZ(-1.4, 0.6, -1.95, 2.62, 3.12, .14, intPlaster);
  box(.2, .17, 2.0, darkWood, -1.95, 2.62, -0.4);
  wallZ(-4.71, -1.35, 1.65, 0.16, 3.12, .14, intPlaster);
  wallZ(-1.35, 0.6, 1.65, 2.62, 3.12, .14, intPlaster);
  box(.2, .17, 1.95, darkWood, 1.65, 2.62, -0.37);
  [[-1.95, -4.7], [-1.95, 0.52], [1.65, -4.7], [1.65, 0.52]].forEach(([x, z]) => box(.2, 2.9, .2, darkWood, x, 1.6, z));
  for (let i = 0; i < 3; i++) plane(.84, 2.08, fusumaMat, -2.03, 1.26, -4.15 + i * 1.02, { ry: -PI / 2 });

  /* ---------- west tatami room ---------- */
  box(2.2, .14, .76, midWood, -5.2, .24, -4.33);
  box(2.2, 2.1, .07, midWood, -5.2, 1.35, -4.67);
  plane(.68, 1.22, scrollMat, -5.2, 1.8, -4.62);
  cyl(.07, .09, .13, 10, darkWood, -5.2, 1.1, -4.62);
  cyl(.07, .1, .3, 12, ceramic, -4.55, .45, -4.33);
  [[-4.55, .72, -4.33, .28, .55], [-4.48, .8, -4.33, -.25, .5], [-4.63, .78, -4.29, .05, -.5]].forEach(([x, y, z, rz, rx]) => cyl(.012, .018, .62, 5, darkWood, x, y, z, { rz, rx }));
  [[-4.48, .96, -4.25], [-4.62, 1.02, -4.35], [-4.53, 1.08, -4.28]].forEach(([x, y, z]) => sphere(.045, mat("#b5453a", { roughness: .7 }), x, y, z, { seg: 7, cast: false }));
  box(1.55, .08, .9, darkWood, -4.5, .44, -2.05);
  [[-5.18, -2.42], [-3.82, -2.42], [-5.18, -1.68], [-3.82, -1.68]].forEach(([x, z]) => box(.075, .3, .075, darkWood, x, .28, z));
  box(.55, .025, .32, midWood, -4.5, .492, -2.05);
  sphere(.105, ceramic, -4.6, .6, -2.05, { sy: .8, seg: 12 });
  cyl(.035, .05, .05, 10, ceramic, -4.6, .705, -2.05);
  cyl(.018, .025, .14, 6, ceramic, -4.44, .62, -2.0, { rz: -.9 });
  [[-4.2, -2.12], [-4.28, -1.94], [-4.15, -2.36]].forEach(([x, z]) => cyl(.04, .032, .055, 9, ceramicWhite, x, .515, z));
  const zabu = [[-4.5, -1.22, indigo], [-4.5, -2.88, ochre], [-3.3, -2.05, ochre], [-5.7, -2.05, indigo]];
  zabu.forEach(([x, z, m]) => rbox(.62, .085, .62, .035, m, x, .215, z));
  /* andon floor lamp */
  box(.36, .06, .36, darkWood, -7.15, .27, -3.95);
  [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]].forEach(([dx, dz]) => box(.035, .62, .035, darkWood, -7.15 + dx, .58, -3.95 + dz));
  box(.28, .5, .28, mat("#fff3dd", { map: textures.plaster({ photo: "paper", base: "#fff3dd", rx: 1, ry: 1 }), emissive: "#ffcf8a", emissiveIntensity: .7, roughness: .85 }), -7.15, .76, -3.95);
  box(.38, .05, .38, darkWood, -7.15, 1.08, -3.95);
  /* tansu chest on the west wall */
  box(.5, 1.0, 1.2, midWood, -7.52, .66, -1.7);
  [[-7.25, .45], [-7.25, .66], [-7.25, .87]].forEach(([x, y], i) => { box(.04, .17, 1.02, paleWood, x, y, -1.7); cyl(.025, .025, .03, 8, ironMat, x + .025, y, -1.7, { rz: PI / 2 }); });
  cyl(.11, .1, .3, 10, ceramicWhite, -7.55, 1.31, -1.35);
  sphere(.14, mat("#5c7a55", { map: textures.grass({ base: "#5c7a55", dark: "#3f5a3a", light: "#7c9a74", rx: 1, ry: 1 }), roughness: .9 }), -7.55, 1.56, -1.35, { seg: 8, cast: false });

  /* ---------- centre room with sunken irori ---------- */
  box(1.58, .12, .16, darkWood, -0.15, .22, -2.74);
  box(1.58, .12, .16, darkWood, -0.15, .22, -1.26);
  box(.16, .12, 1.32, darkWood, -0.86, .22, -2.0);
  box(.16, .12, 1.32, darkWood, 0.56, .22, -2.0);
  box(1.14, .05, 1.14, mat("#a8a397", { map: textures.gravel({ photo: "ash", base: "#a8a397", dark: "#7d7a72", light: "#c9c5ba", rx: 1, ry: 1 }), roughness: .95 }), -0.15, .245, -2.0, { cast: false });
  box(1.36, .06, .1, darkWood, -0.15, .30, -2.64);
  box(1.36, .06, .1, darkWood, -0.15, .30, -1.36);
  box(.1, .06, 1.18, darkWood, -0.78, .30, -2.0);
  box(.1, .06, 1.18, darkWood, 0.48, .30, -2.0);
  [[-0.42, -2.2, .1], [0.08, -1.86, .12], [-0.12, -2.28, .09], [0.25, -2.18, .11], [-0.5, -1.88, .1], [-0.02, -2.04, .13]].forEach(([x, z, s], i) => rbox(s, .09, s * .85, .04, inkMat, x, .3, z, { ry: i * .7 }));
  const flameMat = mat("#d94a10", { emissive: "#ff4a06", emissiveIntensity: .38, roughness: .6, transparent: true, opacity: .9, depthWrite: false });
  const flames = [[-0.28, -2.02, .26], [-0.03, -2.08, .32], [0.18, -1.96, .24], [-0.08, -1.89, .22]].map(([x, z, h], i) => {
    const f = cyl(0, .055, h, 6, flameMat, x, .36 + h / 2, z, { cast: false, receive: false });
    return { m: f, h, ph: i * 1.6 };
  });
  const emberMat = mat("#e26224", { emissive: "#ff5a10", emissiveIntensity: 1.3, roughness: .7 });
  [[-0.33, -1.95], [0.05, -2.16], [0.22, -1.9], [-0.13, -2.11]].forEach(([x, z]) => rbox(.12, .06, .1, .025, emberMat, x, .3, z));
  cyl(.17, .14, .2, 14, ironMat, -0.15, .66, -2.0);
  cyl(.125, .125, .035, 12, ironMat, -0.15, .775, -2.0);
  sphere(.032, ironMat, -0.15, .805, -2.0, { seg: 8 });
  box(.04, .28, .04, ironMat, -0.3, .92, -2.0);
  box(.04, .28, .04, ironMat, 0.0, .92, -2.0);
  box(.34, .04, .04, ironMat, -0.15, 1.07, -2.0);
  cyl(.035, .035, 1.25, 6, midWood, -0.15, 1.96, -2.0, { rz: PI / 2 });
  cyl(.028, .028, 1.16, 6, darkWood, -0.15, 2.56, -2.0);
  cyl(.015, .015, .86, 6, ironMat, -0.15, 1.52, -2.0);
  [[-1.05, -2.0, indigo], [0.75, -2.0, ochre], [-0.15, -2.94, ochre], [0.55, -1.1, indigo]].forEach(([x, z, m]) => rbox(.6, .085, .6, .035, m, x, .212, z));
  /* back shelf, jars and hanging persimmons */
  box(1.85, .85, .45, midWood, -0.25, .6, -4.47);
  [[-0.25, .48], [-0.25, .7]].forEach(([x, y]) => { box(.62, .16, .04, paleWood, x - .42, y, -4.23); box(.62, .16, .04, paleWood, x + .12, y, -4.23); });
  box(2.2, .07, .28, darkWood, -0.25, 1.82, -4.56);
  [[-1.05, .46, .22], [-.55, .34, .19], [.05, .4, .2], [.55, .3, .16]].forEach(([x, h, r]) => cyl(r * .55, r * .7, h, 11, x > 0 ? ceramicWhite : ceramic, x, 1.855 + h / 2, -4.54));
  box(.72, .06, .45, darkWood, 1.2, .58, -3.35);
  [[0.95, -3.55], [1.45, -3.55], [0.95, -3.15], [1.45, -3.15]].forEach(([x, z]) => box(.06, .4, .06, darkWood, x, .38, z));
  box(.32, .05, .24, midWood, 1.15, .64, -3.35);
  for (let i = 0; i < 4; i++) {
    const px = -0.85 + i * .42, py = 2.48 - (i % 2) * .06;
    cyl(.008, .008, .26, 5, inkMat, px, py + .13, -4.38, { cast: false });
    sphere(.062, mat("#e08a35", { roughness: .65 }), px, py, -4.38, { sy: .85, seg: 8, cast: false });
  }

  /* ---------- kitchen ---------- */
  box(2.42, .82, .62, mat("#e6e0d3", { map: textures.plaster({ base: "#e6e0d3", rx: 1, ry: 1 }), roughness: .72 }), 3.08, .57, -4.42);
  box(2.6, .085, .7, mat("#b9b4a8", { map: textures.stone({ photo: "stonefloor", base: "#b9b4a8", dark: "#969288", light: "#d6d1c6", rx: 2, ry: 1 }), roughness: .55 }), 3.08, 1.0225, -4.4);
  box(1.5, .55, .04, tileBSS, 3.1, 1.37, -4.66);
  box(.62, .05, .4, steel, 2.88, 1.06, -4.4);
  box(.54, .04, .32, inkMat, 2.88, 1.075, -4.4, { cast: false });
  cyl(.025, .03, .32, 8, steel, 2.88, 1.23, -4.62);
  box(.26, .045, .055, steel, 2.79, 1.39, -4.57);
  cyl(.022, .022, .13, 8, steel, 2.69, 1.34, -4.57);
  [[2.15, 0.48], [2.75, 0.48], [3.35, 0.48], [3.95, 0.48]].forEach(([x, y]) => {
    box(.52, .62, .035, white, x, .55, -4.0925);
    box(.14, .025, .04, steel, x, .6, -4.065);
  });
  box(.5, .07, .32, darkWood, 4.05, 1.09, -4.4);
  cyl(.15, .13, .17, 12, steel, 4.1, 1.21, -4.4);
  cyl(.16, .16, .025, 12, steel, 4.1, 1.315, -4.4);
  box(2.25, .06, .28, midWood, 3.1, 1.72, -4.55);
  box(2.25, .06, .28, midWood, 3.1, 2.12, -4.55);
  [[2.3, 1.75, .17, ceramicWhite], [2.62, 1.75, .14, ceramic], [3.85, 1.75, .15, ceramic], [4.15, 1.75, .18, ceramicWhite]].forEach(([x, y, r, m]) => cyl(r * .6, r * .78, .28, 10, m, x, y + .14, -4.54));
  [[2.25, 2.15], [2.52, 2.15], [2.78, 2.15], [3.72, 2.15], [4.02, 2.15], [4.32, 2.15]].forEach(([x, y], i) => cyl(.11, .09, .035, 12, i % 2 ? ceramicWhite : ceramic, x, y + .025, -4.54));
  rbox(.64, 1.48, .64, .04, mat("#e9e7e1", { map: textures.plaster({ base: "#e9e7e1", rx: 1, ry: 1 }), roughness: .45 }), 4.56, .908, -3.5);
  box(.03, 1.3, .5, mat("#c9c7c0", { map: textures.plaster({ base: "#c9c7c0", rx: 1, ry: 1 }), roughness: .5 }), 4.24, .9, -3.5);
  box(.04, .4, .05, steel, 4.21, 1.12, -3.28);
  box(2.42, .1, .06, darkWood, 3.08, .21, -4.1, { cast: false });
  box(.62, .12, .46, steel, 4.05, 1.95, -4.5);
  box(.22, 1.0, .22, steel, 4.05, 2.55, -4.55);
  box(.5, .03, .34, paleWood, 3.95, 1.075, -4.42);
  /* dining table, stools and pendant */
  box(1.45, .07, .82, paleWood, 2.85, .74, -1.35);
  [[2.2, -1.66], [3.5, -1.66], [2.2, -1.04], [3.5, -1.04]].forEach(([x, z]) => box(.075, .58, .075, paleWood, x, .45, z));
  [[2.25, -1.35], [3.48, -1.35], [2.85, -2.0]].forEach(([x, z]) => cyl(.19, .17, .43, 12, midWood, x, .385, z));
  sphere(.13, ceramicWhite, 2.7, .84, -1.35, { sy: .42, seg: 12 });
  [[2.55, -1.26], [2.86, -1.42], [3.1, -1.24]].forEach(([x, z], i) => cyl(.075, .06, .045, 10, i % 2 ? ceramic : ceramicWhite, x, .8, z));
  cyl(.055, .07, .13, 10, ceramic, 3.05, .84, -1.52);
  cyl(.01, .01, .56, 6, inkMat, 2.85, 2.78, -1.35);
  cyl(.3, .1, .22, 16, mat("#fff0d2", { map: textures.plaster({ photo: "paper", base: "#fff0d2", rx: 1, ry: 1 }), emissive: "#ffcf8a", emissiveIntensity: .45, roughness: .8 }), 2.85, 2.42, -1.35);
  /* noren at the bath doorway */
  box(.05, .05, .95, darkWood, 4.84, 2.14, -2.485);
  [[-2.66, indigo], [-2.5, indigo], [-2.34, indigo]].forEach(([z, m]) => plane(.15, .42, m, 4.81, 1.88, z, { ry: -PI / 2 }));

  /* ---------- bath annex ---------- */
  box(2.1, .14, 3.05, stoneMat, 6.03, .072, -2.75, { cast: false });
  plane(1.95, 2.9, bathFloor, 6.03, .15, -2.75, { rx: -PI / 2 });
  wallX(5.0, 7.05, -4.25, .1, 2.62, .12, intPlaster);
  wallZ(-4.25, -1.25, 7.0, .1, 2.62, .12, intPlaster);
  wallX(5.15, 7.05, -1.25, .1, 2.62, .12, intPlaster);
  box(2.1, .08, 3.05, ceilWood, 6.03, 2.59, -2.75, { cast: false });
  box(1.95, .96, .06, bathTile, 6.0, 1.05, -4.16);
  box(.06, .96, 2.7, bathTile, 6.92, 1.05, -2.75);
  box(2.0, .07, .09, darkWood, 6.0, 1.57, -4.15);
  box(.09, .07, 2.8, darkWood, 6.9, 1.57, -2.75);
  /* cedar soaking tub: open top with visible water and a rim ring */
  cyl(.67, .6, .64, 20, hinoki, 6.28, .47, -3.35);
  const bathWater = mat("#ffffff", { map: textures.water({ base: "#4c7770", light: "#9cbcb2", dark: "#2c514c", rx: 1, ry: 1, seed: 21 }), roughness: .1, metalness: .2 });
  cyl(.6, .6, .02, 20, bathWater, 6.28, .805, -3.35, { cast: false });
  const tubRim = new T.Mesh(new T.TorusGeometry(.64, .045, 8, 28), hinokiDark);
  tubRim.rotation.x = PI / 2; tubRim.position.set(6.28, .83, -3.35); tubRim.castShadow = true; tubRim.receiveShadow = true; ctx.scene.add(tubRim);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * PI * 2;
    box(.022, .58, .05, hinokiDark, 6.28 + Math.sin(a) * .635, .47, -3.35 + Math.cos(a) * .635, { ry: a, cast: false });
  }
  cyl(.68, .68, .04, 20, darkWood, 6.28, .34, -3.35, { cast: false });
  /* washing stool, bucket and tap */
  box(.44, .06, .32, hinoki, 5.48, .356, -3.72);
  [[5.32, -3.84], [5.64, -3.84], [5.32, -3.6], [5.64, -3.6]].forEach(([x, z]) => box(.05, .18, .05, hinokiDark, x, .236, z));
  cyl(.17, .13, .21, 12, hinoki, 5.5, .255, -3.28);
  box(.42, .045, .06, steel, 5.55, 1.08, -4.1);
  cyl(.025, .03, .24, 8, steel, 5.4, .98, -4.08);
  cyl(.025, .025, .18, 8, steel, 5.6, .96, -4.09);
  [[5.78, .13, ceramicWhite], [5.95, .15, ceramic]].forEach(([x, r, m]) => { cyl(r * .7, r, .24, 10, m, x, .98, -4.06); cyl(.025, .025, .08, 6, inkMat, x, 1.14, -4.06); });
  plane(.86, .58, frosted, 6.92, 1.86, -2.3, { ry: -PI / 2 });
  box(.08, .06, 1.0, darkWood, 6.9, 2.18, -2.3);
  box(.08, .06, 1.0, darkWood, 6.9, 1.54, -2.3);
  box(.03, .52, .42, mat("#cfe0e6", { roughness: .08, metalness: .85 }), 6.9, 1.78, -3.55);
  box(.14, .04, .5, midWood, 6.86, 1.55, -3.55);
  cyl(.035, .045, .16, 8, ceramicWhite, 6.84, 1.65, -3.68);
  cyl(.03, .04, .14, 8, ceramic, 6.84, 1.64, -3.44);
  box(.84, .06, .06, midWood, 5.8, 1.22, -1.33);
  box(.5, .62, .05, mat("#c9d8dd", { map: textures.fabric({ photo: "linen", base: "#c9d8dd", dark: "#9fb4bb", light: "#e2eef1", rx: 1, ry: 1 }), roughness: .9 }), 5.75, .9, -1.38);
  rbox(.52, .22, .4, .06, mat("#c9b995", { map: textures.fabric({ photo: "fabric", base: "#c9b995", dark: "#a39472", light: "#e0d3b4", rx: 1, ry: 1 }), roughness: .93 }), 5.4, .25, -1.85);
  /* annex roof and posts */
  box(2.45, .2, 3.55, thatchDark, 6.12, 2.86, -2.75, { rz: -0.3 });
  [[6.95, -4.15], [6.95, -1.35]].forEach(([x, z]) => cyl(.07, .08, 2.65, 8, darkWood, x, 1.35, z));

  /* ---------- interior lights ---------- */
  const iroriLight = light.point("#ffb266", 0.95, -0.15, 1.8, -2.0, { distance: 8, decay: 1.3 });
  const andonLight = light.point("#ffd39a", 0.5, -6.75, 1.2, -3.75, { distance: 6, decay: 1.35 });
  const kitchenLight = light.point("#ffe4c0", 0.55, 2.9, 2.1, -1.7, { distance: 7.5, decay: 1.3 });
  const bathLight = light.point("#e6f0f2", 0.45, 6.02, 2.1, -2.6, { distance: 5, decay: 1.3 });

  /* ---------- gentle animation ---------- */
  ctx.onFrame(now => {
    if (reduce) { flames.forEach(f => { f.m.scale.y = 1; }); return; }
    const t = now * 0.001;
    flames.forEach((f, i) => {
      const k = 1 + Math.sin(t * 5.2 + f.ph) * 0.16 + Math.sin(t * 8.7 + i) * 0.06;
      f.m.scale.y = k;
      f.m.scale.x = f.m.scale.z = 1 + Math.sin(t * 4.1 + f.ph * 1.3) * 0.08;
    });
    koi.forEach(k => {
      const a = t * k.sp + k.ph, r = 1.0;
      k.m.position.set(-4.6 + Math.cos(a) * r, .075 + Math.sin(t * 1.8 + k.ph) * .012, 8.05 + Math.sin(a) * 0.62);
      k.m.rotation.y = -a;
    });
    mapleLeaves.forEach(l => { l.m.position.x = l.x + Math.sin(t * 0.8 + l.ph) * .035; l.m.position.y = l.y + Math.cos(t * 1.05 + l.ph) * .022; });
    persimmonLeaves.forEach(l => { l.m.position.x = l.x + Math.sin(t * 0.9 + l.ph) * .028; l.m.position.y = l.y + Math.cos(t * 1.1 + l.ph) * .02; });
  });

  return {
    fov: 61,
    exposure: 0.96,
    shots: [
      { key: "Arrival", title: "A long thatched farmhouse in Aizu", text: "The farmhouse stretches beside its garden stream, with a long thatched roof, deep engawa and the Aizu hills behind.", eye: V(10.8, 1.95, 8.8), look: V(-1.0, 2.6, -1.6), hold: 3.4, travel: 7.2,
        via: [V(6.6, 1.9, 9.0), V(3.15, 1.78, 7.6), V(2.8, 1.7, 5.8), V(2.9, 1.62, 4.0), V(3.6, 1.58, 2.4)], lookVia: [V(1.5, 1.8, 4.0), V(-0.8, 2.0, 0.5)] },
      { key: "Engawa", title: "Engawa and the garden stream", text: "From the wide timber veranda, the garden stream runs past a small pond, stone lantern and maples turning red in autumn.", eye: V(4.15, 1.56, 1.55), look: V(-3.4, 1.05, 3.2), hold: 3.2, travel: 4.6,
        via: [V(3.0, 1.58, 1.55), V(1.6, 1.6, 1.45), V(0.55, 1.62, 1.25)], lookVia: [V(-0.5, 1.3, 2.4)] },
      { key: "Irori", title: "Irori hearth at the centre", text: "A sunken irori fills the central room, with a hanging kettle above the embers and dark posts framing the timber ceiling.", eye: V(0.25, 1.62, 1.2), look: V(-0.2, 0.85, -2.2), hold: 3.2, travel: 5.0,
        via: [V(-0.6, 1.62, 0.6), V(-1.15, 1.62, 0.1), V(-1.75, 1.62, -0.55), V(-2.25, 1.62, -0.62)], lookVia: [V(-1.3, 1.15, -0.9), V(-2.4, 1.05, -1.8)] },
      { key: "Tatami", title: "Tatami room with a quiet alcove", text: "New tatami mats cover the west room, where a low table and cushions sit beside a scroll alcove and soft shoji screens.", eye: V(-2.45, 1.62, -0.55), look: V(-4.9, 1.05, -2.75), hold: 3.2, travel: 5.4,
        via: [V(-1.75, 1.62, -0.9), V(-0.95, 1.62, -0.6), V(-0.15, 1.62, -0.55), V(0.85, 1.62, -0.7), V(1.65, 1.62, -0.75), V(2.2, 1.62, 0.05)], lookVia: [V(-1.1, 1.1, -1.2), V(0.9, 1.15, -1.4), V(2.8, 1.1, -1.9)] },
      { key: "Kitchen", title: "Rebuilt kitchen with garden light", text: "The kitchen has new counters, a tiled backsplash and shelves, with a small dining table beside the sliding garden doors.", eye: V(2.45, 1.62, 0.35), look: V(4.15, 1.02, -3.35), hold: 3.1, travel: 5.0,
        via: [V(3.1, 1.62, -0.2), V(3.8, 1.62, -1.35), V(4.35, 1.62, -2.45), V(4.85, 1.6, -2.5), V(5.3, 1.6, -2.42)], lookVia: [V(3.9, 1.1, -1.6), V(4.9, 1.05, -2.2)] },
      { key: "Bath", title: "Compact bath with a wooden tub", text: "A rebuilt bath sits off the kitchen, with a cedar tub, tiled floor and a small window facing the garden stream.", eye: V(5.62, 1.58, -2.28), look: V(6.35, 0.72, -3.32), hold: 3.2 }
    ]
  };
};
