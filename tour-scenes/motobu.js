/* Motobu, Okinawa — invented island house with a walled coral garden.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["motobu"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky, sea light and tropical sun */
  sky("#3f95cf", "#a9dbe9", "#f1e9d4", { fog: "#cfe5e6", fogNear: 34, fogFar: 135 });
  light.hemi("#e8f5ff", "#9b8a68", 0.62);
  light.dir("#fff1d0", 1.95, -9.5, 13.5, 8.5, { tx: 0, ty: 1, tz: 0, size: 18, map: 1024 });

  /* Coral plaster, island timber and red Ryukyu tiles */
  const coralPlaster = mat("#efe8d5", { map: textures.plaster({ base: "#efe8d5", seed: 12, rx: 2, ry: 1 }), roughness: .94 });
  const intPlaster = mat("#f3ecd9", { map: textures.plaster({ base: "#f3ecd9", seed: 6, rx: 1, ry: 1 }), roughness: .95 });
  const timber = mat("#5a3d2a", { map: textures.wood({ base: "#5a3d2a", dark: "#3b2619", light: "#7c583d", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const timberDark = mat("#38261b", { roughness: .8 });
  const deckWood = mat("#ffffff", { map: textures.wood({ base: "#9a6b45", dark: "#6e472c", light: "#bd8c62", planks: 9, rx: 1, ry: 4, seed: 4 }), roughness: .74 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#b98a5f", dark: "#8b6342", light: "#d5a97c", planks: 8, rx: 3, ry: 3, seed: 7 }), roughness: .68 });
  const ceilingWood = mat("#ffffff", { map: textures.wood({ base: "#a9815c", dark: "#7e5b3e", light: "#c9a17a", planks: 10, rx: 4, ry: 3, seed: 9 }), roughness: .86 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#bbb384", dark: "#807b54", rx: 2, ry: 2 }), roughness: .95 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: false, base: "#a64a35", dark: "#702f27", light: "#c87158", rx: 5, ry: 2 }), roughness: .78 });
  const ridgeMat = mat("#7b3328", { roughness: .74 });
  const coralStone = mat("#ffffff", { map: textures.stone({ base: "#ddd2ba", dark: "#b5a88f", light: "#f1e7d2", rx: 2, ry: 2 }), roughness: .96 });
  const coralLight = mat("#e9dfca", { roughness: .96 });
  const coralShade = mat("#d5c8b0", { roughness: .96 });
  const coralWarm = mat("#dfd2b8", { roughness: .96 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#9e9a90", dark: "#757269", light: "#c3bdb0", rx: 2, ry: 2 }), roughness: .94 });
  const sandMat = mat("#ffffff", { map: textures.gravel({ base: "#dfd0ae", dark: "#c0ae89", light: "#f2e6c8", rx: 12, ry: 12 }), roughness: .97 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#6f8b4d", dark: "#4d6837", light: "#92ab68", rx: 12, ry: 10, seed: 8 }), roughness: .97 });
  const seaTex = textures.water({ base: "#2b8298", light: "#8fc9cf", dark: "#185468", rx: 5, ry: 4, seed: 5 });
  const seaMat = mat("#ffffff", { map: seaTex, roughness: .18, metalness: .15 });
  const hillMat = mat("#537a5e", { roughness: .96 });
  const kitchenTileMat = mat("#ffffff", { map: tex(96, 96, (g, w, h) => {
    g.fillStyle = "#e4ddca"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b9b09a"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 24; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
  }, { rx: 4, ry: 4 }), roughness: .62 });
  const bathTileMat = mat("#ffffff", { map: tex(96, 96, (g, w, h) => {
    g.fillStyle = "#d9e2da"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#a9b9ae"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 24; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.16)"; for (let i = 0; i < 12; i++) g.fillRect((i * 31) % w, (i * 17) % h, 6, 6);
  }, { rx: 3, ry: 3 }), roughness: .42 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f8f3e5", frame: "#5a402e" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .2, side: "double" });
  const glassMat = mat("#cfe2e4", { transparent: true, opacity: .28, roughness: .12, side: "double" });
  const steel = mat("#b3bcc0", { roughness: .32, metalness: .65 });
  const white = mat("#f3f0e8", { roughness: .52 });
  const cream = mat("#e7dfcd", { roughness: .8 });
  const dark = mat("#2f3233", { roughness: .58 });
  const indigo = mat("#31556a", { map: textures.fabric({ photo: false, base: "#31556a", dark: "#203c4d", light: "#4b7187", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#c28f4c", { map: textures.fabric({ photo: false, base: "#c28f4c", dark: "#966a34", light: "#dbb273", rx: 3, ry: 3 }), roughness: .93 });
  const foliageDark = mat("#2f5d3f", { roughness: .94 });
  const foliageMid = mat("#3f7650", { roughness: .94 });
  const foliageLight = mat("#5c9162", { roughness: .94 });
  const barkMat = mat("#6b5744", { roughness: .92 });
  const flowerRed = mat("#c94237", { roughness: .7 });
  const flowerPink = mat("#d96a9b", { roughness: .7 });
  const flowerWhite = mat("#f6f0da", { roughness: .75 });
  const waterMat = mat("#7fc3c8", { transparent: true, opacity: .72, roughness: .12, metalness: .1 });

  /* A painted island view for the kitchen window and a scroll for the living room */
  const viewTex = tex(128, 96, (g, w, h) => {
    const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, "#5faedc"); sk.addColorStop(.52, "#c6e6ed"); sk.addColorStop(.53, "#3e98ad"); sk.addColorStop(1, "#8ac7c8");
    g.fillStyle = sk; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(49,94,66,.85)"; g.beginPath(); g.ellipse(26, 58, 34, 13, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(108, 55, 26, 9, 0, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 7; i++) g.fillRect(i * 19 + 4, 74 + (i % 2) * 6, 14, 2);
    g.fillStyle = "rgba(58,60,50,.7)"; g.beginPath(); g.arc(40, 40, 9, 0, 7); g.fill();
  }, { rx: 1, ry: 1 });
  const viewMat = mat("#ffffff", { map: viewTex, roughness: .72, emissive: "#ffedcc", emissiveIntensity: .14 });
  const scrollTex = tex(96, 160, (g, w, h) => {
    g.fillStyle = "#f0e5ce"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#6f563a"; g.lineWidth = 3; g.strokeRect(5, 5, w - 10, h - 10);
    g.strokeStyle = "#4b3a29"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(46, 118); g.quadraticCurveTo(52, 82, 38, 55); g.quadraticCurveTo(58, 68, 66, 46); g.stroke();
    g.fillStyle = "#3f6e49"; [[42, 86, 13, 6, .6], [56, 72, 12, 5, -.6], [34, 60, 11, 5, .9]].forEach(([x, y, rx, ry, r]) => { g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fill(); });
    g.fillStyle = "#c94237"; for (let i = 0; i < 5; i++) { const a = i * 1.26; g.beginPath(); g.ellipse(58 + Math.cos(a) * 7, 42 + Math.sin(a) * 7, 6, 4, a, 0, 7); g.fill(); }
    g.fillStyle = "#f3c34e"; g.beginPath(); g.arc(58, 42, 3, 0, 7); g.fill();
    g.fillStyle = "rgba(60,52,42,.55)"; g.fillRect(70, 106, 4, 18); g.fillRect(77, 102, 4, 22);
  }, { rx: 1, ry: 1 });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9 });

  /* ---------- ground, sea, headlands and sandy garden ---------- */
  plane(130, 104, sandMat, 0, -0.03, 10, { rx: -M / 2 });
  plane(160, 64, seaMat, 0, -0.42, 56, { rx: -M / 2, cast: false });
  sphere(11, hillMat, -22, 4.0, 38, { sx: 1.5, sy: .62, sz: .9, seg: 18, cast: false, receive: false });
  sphere(9, mat("#4b7057", { roughness: .96 }), 19, 2.6, 43, { sx: 1.2, sy: .48, sz: .8, seg: 16, cast: false, receive: false });
  plane(30, 12, grassMat, -18, -0.015, 3, { rx: -M / 2, cast: false });
  plane(22, 11, grassMat, 17, -0.015, 2, { rx: -M / 2, cast: false });

  /* Coral-stone garden wall with an open gate */
  const wallSeg = (x, z, w, d) => {
    box(w, 1.12, d, coralStone, x, .56, z, { cast: false });
    box(w + .08, .12, d + .08, coralLight, x, 1.17, z, { cast: false });
  };
  wallSeg(-3.85, 9.0, 10.7, .38);
  wallSeg(6.1, 9.0, 6.2, .38);
  wallSeg(-9.0, 5.7, .38, 6.6);
  wallSeg(9.0, 5.7, .38, 6.6);
  for (let i = 0; i < 34; i++) {
    const x = -9.1 + i * .55, m = i % 3 === 0 ? coralShade : (i % 3 === 1 ? coralWarm : coralLight);
    if (x > 1.45 && x < 3.05) continue;
    const w = .42 + (i % 4) * .06, h = .28 + (i % 3) * .07;
    box(w, h, .11, m, x + ((i % 3) - 1) * .04, .32 + (i % 2) * .46, 9.22, { rz: ((i % 5) - 2) * .04, cast: false });
  }
  for (let i = 0; i < 16; i++) {
    const z = 2.9 + i * .4, m = i % 2 ? coralLight : coralWarm;
    box(.12, .3 + (i % 3) * .06, .38, m, -8.78, .3 + (i % 2) * .44, z, { cast: false });
    box(.12, .3 + ((i + 1) % 3) * .06, .38, i % 2 ? coralShade : coralLight, 8.78, .3 + ((i + 1) % 2) * .44, z, { cast: false });
  }
  [1.42, 3.08].forEach((x, i) => {
    box(.46, 1.62, .54, coralStone, x, .81, 9.0);
    box(.58, .12, .66, coralLight, x, 1.67, 9.0);
    box(.08, .86, .58, timber, x, 2.16, 9.0);
  });
  box(2.05, .14, .72, roofMat, 2.25, 2.62, 9.0, { rx: .06 });
  box(.46, .06, .7, timberDark, 1.64, 2.14, 9.0);
  box(.46, .06, .7, timberDark, 2.86, 2.14, 9.0);
  const gatePanel = new T.Group();
  gatePanel.position.set(3.12, 0, 9.12);
  const gp = new T.Mesh(new T.BoxGeometry(1.25, 1.35, .07), timber);
  gp.position.set(.62, .74, 0); gatePanel.add(gp);
  for (let i = 0; i < 4; i++) {
    const bar = new T.Mesh(new T.BoxGeometry(1.15, .07, .1), timberDark);
    bar.position.set(.62, .34 + i * .25, 0); gatePanel.add(bar);
  }
  gatePanel.rotation.y = -.62;
  ctx.scene.add(gatePanel);

  /* Stepping stones from the gate to the veranda and the entry */
  [[2.25, 8.45, .46], [2.02, 7.72, .4], [1.72, 7.02, .44], [1.86, 6.3, .38], [2.2, 5.62, .42], [2.16, 5.02, .4], [3.35, 5.2, .34], [3.55, 4.5, .36]].forEach(([x, z, r], i) => {
    cyl(r, r + .03, .09, 10, i % 2 ? stoneMat : coralStone, x, .035, z, { cast: false });
  });
  box(1.7, .14, .52, stoneMat, 2.16, .07, 4.7, { cast: false });
  box(1.15, .12, .7, stoneMat, 3.55, .06, 3.72, { cast: false });

  /* Stone lantern beside the path */
  (function lantern(x, z) {
    cyl(.34, .4, .16, 8, stoneMat, x, .08, z);
    cyl(.12, .15, .78, 8, stoneMat, x, .53, z);
    box(.46, .1, .46, stoneMat, x, .97, z);
    box(.32, .32, .32, mat("#dfd4b8", { roughness: .8, emissive: "#ffe6a8", emissiveIntensity: .22 }), x, 1.16, z);
    box(.56, .08, .56, stoneMat, x, 1.36, z);
    cyl(.14, .34, .2, 6, stoneMat, x, 1.5, z);
    sphere(.1, stoneMat, x, 1.65, z, { seg: 8 });
  })(-1.15, 6.5);

  /* Shade trees, frangipani and low island planting */
  function shadeTree(x, z, h, tone) {
    cyl(.18, .3, h * .56, 8, barkMat, x, h * .28, z);
    [[.8, .5, .7, 1.4, .5], [-.7, .62, -.5, 1.3, -.4], [.15, .75, .65, 1.5, .2], [-.25, .78, -.7, 1.25, -.7]].forEach(([ox, oy, oz, len, rz], i) => {
      cyl(.06, .13, len, 6, barkMat, x + ox, h * oy, z + oz, { rz: rz, rx: i * .35 - .4 });
    });
    const tops = [[0, .82, 0, 1.55], [-1.1, .78, .35, 1.25], [1.15, .8, -.2, 1.3], [.4, .86, 1.05, 1.15], [-.45, .92, -.95, 1.1], [.9, .94, .75, 1.0], [-1.2, .9, -.6, .95]];
    tops.forEach(([ox, oy, oz, r], i) => {
      const m = tone === 0 ? (i % 3 === 0 ? foliageDark : i % 3 === 1 ? foliageMid : foliageLight) : (i % 2 ? foliageMid : foliageDark);
      sphere(r, m, x + ox, h * oy + .25, z + oz, { sx: 1.15, sy: .72, sz: 1.05, seg: 12, cast: false, receive: false });
    });
  }
  shadeTree(-5.9, 7.1, 5.2, 0);
  shadeTree(5.7, 6.7, 5.6, 1);
  shadeTree(-11.2, 2.0, 4.4, 1);
  /* frangipani by the gate */
  cyl(.08, .13, 1.8, 7, barkMat, 4.6, .9, 8.2);
  [[.5, 2.2, 7.9, .42], [4.1, 2.5, 8.4, .38], [4.8, 1.5, 8.0, .35], [4.3, 2.9, 7.8, .3]].forEach(([x, y, z, r], i) => {
    sphere(r, i % 2 ? foliageMid : foliageLight, x, y, z, { sx: 1.2, sy: .7, sz: 1.1, seg: 9, cast: false });
    for (let k = 0; k < 4; k++) sphere(.075, k % 2 ? flowerWhite : mat("#f4d98a", { roughness: .7 }), x + Math.cos(k * 1.6 + i) * r * .7, y + .1 + (k % 2) * .1, z + Math.sin(k * 1.6 + i) * r * .62, { seg: 6, cast: false });
  });
  /* bougainvillea spilling over a corner of the coral wall */
  [[-7.4, 1.35, 9.0], [-6.7, 1.5, 8.95], [-6.0, 1.3, 9.0], [-7.0, 1.7, 9.0], [-6.5, 1.85, 9.03], [-7.8, 1.5, 8.95]].forEach(([x, y, z], i) => {
    sphere(.34, i % 2 ? foliageDark : foliageMid, x, y, z, { sx: 1.2, sy: .8, sz: .8, seg: 8, cast: false });
    sphere(.16, flowerPink, x + .12, y + .16, z + .12, { seg: 7, cast: false });
  });
  /* cycad and pots along the veranda edge */
  [[-4.7, 5.0], [1.3, 5.15], [4.8, 4.6]].forEach(([x, z], i) => {
    cyl(.16, .2, .9, 7, barkMat, x, .45, z);
    for (let k = 0; k < 7; k++) {
      const a = k * (M * 2 / 7) + i * .5;
      box(1.25, .04, .26, k % 2 ? foliageMid : foliageLight, x + Math.cos(a) * .62, .96 + (k % 2) * .05, z + Math.sin(a) * .62, { ry: -a, rz: .26, cast: false });
    }
  });
  [[-1.9, 5.75, .5], [-2.9, 6.1, .36], [0.4, 6.9, .44], [4.3, 5.4, .5], [6.7, 8.25, .55], [-8.2, 8.2, .5]].forEach(([x, z, r], i) => {
    sphere(r, i % 2 ? foliageDark : foliageMid, x, r * .66, z, { sx: 1.2, sy: .72, sz: 1.05, seg: 9, cast: false });
    if (i % 3 === 0) sphere(.12, flowerWhite, x + .15, r * 1.15, z + .2, { seg: 7, cast: false });
  });

  /* ---------- house plinth, exterior walls and sliding front ---------- */
  box(9.95, .18, 6.75, coralStone, 0, .09, 0, { receive: true });
  const wallH = 2.6, wallY = .18 + wallH / 2;
  box(.16, wallH, 6.4, coralPlaster, -4.8, wallY, 0, { receive: true });
  box(.16, wallH, 6.4, coralPlaster, 4.8, wallY, 0, { receive: true });
  box(9.6, wallH, .16, coralPlaster, 0, wallY, -3.2, { receive: true });
  /* front wall: solid right side, open sliding bay on the left, header beam across */
  box(.55, wallH, .16, coralPlaster, -4.525, wallY, 3.2, { receive: true });
  box(3.45, wallH, .16, coralPlaster, 3.075, wallY, 3.2, { receive: true });
  box(5.6, .42, .16, coralPlaster, -1.45, .18 + wallH - .21, 3.2);
  box(.2, wallH, .2, timber, -4.72, wallY, 3.2);
  box(.2, wallH, .2, timber, 1.42, wallY, 3.2);
  box(.2, wallH, .2, timber, 4.72, wallY, 3.2);
  box(5.58, .14, .2, timberDark, -1.45, 2.37, 3.15);
  box(5.45, .05, .16, timberDark, -1.45, .205, 3.16, { cast: false });
  /* two shoji panels slide open to the left; wide opening at the right leads to the veranda */
  [-3.5, -2.08].forEach(x => {
    box(1.36, 2.12, .06, shojiMat, x, 1.27, 3.13, { cast: false });
    box(1.42, .07, .09, timber, x, 2.35, 3.14);
    box(1.42, .08, .09, timber, x, .2, 3.14);
    box(.07, 2.18, .09, timber, x - .69, 1.27, 3.14);
    box(.07, 2.18, .09, timber, x + .69, 1.27, 3.14);
  });
  /* front entrance door in the solid wall */
  box(1.14, 2.12, .08, timber, 3.55, 1.24, 3.13);
  box(.62, .78, .04, basic("#d8e8e8"), 3.55, 1.62, 3.08, { cast: false });
  box(.05, .26, .08, steel, 4.02, 1.16, 3.05);
  box(.1, 2.2, .1, timberDark, 2.95, 1.27, 3.16);
  box(.1, 2.2, .1, timberDark, 4.15, 1.27, 3.16);
  box(1.3, .12, .1, timberDark, 3.55, 2.34, 3.16);
  /* side and back windows seen from inside */
  [-.9, .9].forEach(z => {
    plane(1.62, 1.42, shojiMat, -4.69, 1.68, z, { ry: M / 2 });
    box(.08, 1.56, .09, timber, -4.66, 1.68, z - .84);
    box(.08, 1.56, .09, timber, -4.66, 1.68, z + .84);
    box(.08, .09, 1.72, timber, -4.66, 2.44, z);
    box(.08, .09, 1.72, timber, -4.66, .92, z);
  });
  box(1.5, 1.0, .04, viewMat, 2.3, 1.88, -3.1, { cast: false });
  box(1.62, .08, .08, timber, 2.3, 2.42, -3.08);
  box(1.62, .08, .08, timber, 2.3, 1.34, -3.08);
  box(.08, 1.0, .08, timber, 1.53, 1.88, -3.08);
  box(.08, 1.0, .08, timber, 3.07, 1.88, -3.08);
  box(.06, 1.0, .08, timber, 2.3, 1.88, -3.08);
  box(1.0, .52, .04, basic("#d3e8ee"), 4.69, 2.0, .5, { ry: -M / 2, cast: false });
  box(.08, .6, .04, timber, 4.66, 2.0, -.02);
  box(.08, .6, .04, timber, 4.66, 2.0, 1.02);

  /* red tiled gable roof with deep eaves */
  const slope = .395;
  box(10.9, .16, 4.78, roofMat, 0, 3.585, 2.075, { rx: slope, cast: false });
  box(10.9, .16, 4.78, roofMat, 0, 3.585, -2.075, { rx: -slope, cast: false });
  box(11.12, .2, .42, ridgeMat, 0, 4.6, 0, { cast: false });
  [-5.5, 5.5].forEach(x => { box(.2, .3, .5, ridgeMat, x, 4.62, 0, { cast: false }); });
  for (let i = -5; i <= 5; i++) {
    const x = i * .98;
    box(.1, .075, 4.68, ridgeMat, x, 3.655, 2.075, { rx: slope, cast: false });
    box(.1, .075, 4.68, ridgeMat, x, 3.655, -2.075, { rx: -slope, cast: false });
  }
  box(10.92, .13, .14, timberDark, 0, 2.72, 4.34);
  box(10.92, .13, .14, timberDark, 0, 2.72, -4.34);
  const gShape = new T.Shape();
  gShape.moveTo(-3.2, 2.78); gShape.lineTo(3.2, 2.78); gShape.lineTo(0, 4.44); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-4.79, 4.79].forEach(x => {
    const m = new T.Mesh(gGeo, mat("#efe8d5", { map: textures.plaster({ base: "#efe8d5", seed: 15, rx: 1, ry: 1 }), roughness: .94, side: "double" }));
    m.rotation.y = M / 2; m.position.x = x; ctx.scene.add(m);
    box(.06, .42, .62, timberDark, x + (x > 0 ? .02 : -.02), 3.45, 0, { cast: false });
  });

  /* veranda deck, posts and deep shaded eaves */
  box(7.3, .14, 1.2, deckWood, -1.55, .1, 3.77, { receive: true });
  box(7.34, .1, .1, timberDark, -1.55, .09, 4.37);
  [-5.05, -1.85, 1.95].forEach(x => {
    box(.16, 2.56, .16, timber, x, 1.38, 4.22);
    box(.24, .12, .24, stoneMat, x, .06, 4.22);
  });
  box(7.3, .16, .18, timberDark, -1.55, 2.6, 4.24);
  box(.12, 2.5, 1.06, timber, -5.06, 1.4, 3.72);
  /* veranda tea tray, cushions and potted hibiscus */
  box(1.02, .07, .6, deckWood, -3.1, .285, 3.73);
  cyl(.1, .12, .2, 12, mat("#3a4a44", { roughness: .36 }), -3.25, .43, 3.71);
  cyl(.04, .045, .1, 10, white, -2.9, .38, 3.68);
  cyl(.04, .045, .1, 10, white, -2.77, .38, 3.78);
  rbox(.58, .09, .58, .04, indigo, -2.05, .215, 3.72);
  rbox(.58, .09, .58, .04, ochre, -4.05, .215, 3.72);
  [[-4.62, 3.45], [1.55, 3.45]].forEach(([x, z], i) => {
    cyl(.24, .3, .34, 10, mat(i ? "#a86547" : "#7b8a7a", { roughness: .8 }), x, .28, z);
    cyl(.04, .05, .8, 6, barkMat, x, .82, z);
    sphere(.38, foliageMid, x, 1.16, z, { sx: 1.05, sy: .85, sz: 1, seg: 9, cast: false });
    sphere(.32, foliageLight, x + .16, 1.3, z - .08, { sx: 1.05, sy: .8, sz: 1, seg: 9, cast: false });
    for (let k = 0; k < 4; k++) sphere(.09, flowerRed, x + Math.cos(k * 1.7 + i) * .27, 1.25 + (k % 2) * .12, z + Math.sin(k * 1.7 + i) * .25, { seg: 8, cast: false });
  });

  /* ---------- floors, ceiling and interior partitions ---------- */
  box(5.5, .12, 6.0, tatamiMat, -1.98, .12, 0, { receive: true });
  box(3.79, .12, 6.0, floorWood, 2.815, .12, 0, { receive: true });
  box(2.08, .025, 1.75, bathTileMat, 3.61, .195, .485, { cast: false });
  [-2, 0, 2].forEach(z => box(5.34, .012, .035, mat("#4f523a", { roughness: .9 }), -1.98, .187, z, { cast: false }));
  box(.035, .012, 5.9, mat("#4f523a", { roughness: .9 }), -1.98, .187, 0, { cast: false });
  box(9.4, .08, 6.32, ceilingWood, 0, 2.72, 0, { cast: false });
  [-2.35, -1.2, 0, 1.2, 2.35].forEach(z => box(9.42, .14, .16, timberDark, 0, 2.6, z, { cast: false }));
  box(.12, 2.45, 2.87, intPlaster, .85, 1.405, -1.685, { receive: true });
  box(.12, 2.45, 1.77, intPlaster, .85, 1.405, 2.235, { receive: true });
  box(.18, .12, 4.7, timberDark, .85, 2.58, -.35, { cast: false });
  box(.16, 2.45, .16, timber, .85, 1.405, -.25);
  box(.16, 2.45, .16, timber, .85, 1.405, 1.35);
  box(2.22, 2.45, .12, intPlaster, 3.61, 1.405, -.45, { receive: true });
  box(2.22, 2.45, .12, intPlaster, 3.61, 1.405, 1.42, { receive: true });
  box(.12, 2.45, .53, intPlaster, 2.5, 1.405, -.185, { receive: true });
  box(.12, 2.45, .42, intPlaster, 2.5, 1.405, 1.21, { receive: true });
  box(.12, .55, .92, intPlaster, 2.5, 2.36, .54);
  box(.16, 2.45, .16, timber, 2.5, 1.405, .08);
  box(.16, 2.45, .16, timber, 2.5, 1.405, 1.0);
  /* tiled walls inside the bath */
  box(1.98, 2.05, .04, bathTileMat, 3.6, 1.24, -.37, { cast: false });
  box(1.98, 2.05, .04, bathTileMat, 3.6, 1.24, 1.35, { cast: false });
  box(.04, 2.05, 1.68, bathTileMat, 2.59, 1.24, .49, { cast: false });
  box(.04, 2.05, 1.68, bathTileMat, 4.64, 1.24, .49, { cast: false });

  /* ---------- tatami living room ---------- */
  const lowTable = mat("#6c442b", { roughness: .66 });
  box(1.5, .08, .86, lowTable, -1.65, .57, .4);
  [[-.6, -.32], [.6, -.32], [-.6, .32], [.6, .32]].forEach(([dx, dz]) => box(.08, .34, .08, lowTable, -1.65 + dx, .36, .4 + dz));
  box(.34, .04, .24, dark, -1.8, .63, .35);
  cyl(.085, .1, .16, 12, mat("#303b3a", { roughness: .35, metalness: .2 }), -1.92, .71, .35);
  cyl(.035, .04, .08, 10, white, -1.6, .65, .32);
  cyl(.035, .04, .08, 10, white, -1.5, .65, .44);
  rbox(.62, .09, .62, .045, indigo, -2.55, .23, .4);
  rbox(.62, .09, .62, .045, ochre, -.75, .23, .4);
  rbox(.62, .09, .62, .045, indigo, -1.65, .23, 1.22);
  rbox(.62, .09, .62, .045, ochre, -1.65, .23, -.42);
  /* tansu chest along the back-left wall */
  const chestWood = mat("#ffffff", { map: textures.wood({ base: "#6d4a30", dark: "#49301f", light: "#8d6646", planks: 5, rx: 2, ry: 1 }), roughness: .72 });
  box(1.45, .82, .5, chestWood, -3.95, .59, -1.9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    box(.62, .2, .04, mat(r % 2 ? "#7f5a3d" : "#745035", { roughness: .72 }), -4.28 + c * .66, .35 + r * .25, -1.63);
    box(.16, .025, .035, dark, -4.28 + c * .66, .35 + r * .25, -1.6);
  }
  /* wall scroll, shelf and andon floor lamp */
  plane(.62, 1.04, scrollMat, -2.55, 1.72, -3.09);
  box(.72, .05, .06, timberDark, -2.55, 2.28, -3.07);
  box(.72, .05, .06, timberDark, -2.55, 1.16, -3.07);
  box(.9, .06, .26, lowTable, -3.5, 1.32, -2.95);
  cyl(.1, .12, .22, 10, mat("#41605a", { roughness: .4 }), -3.75, 1.48, -2.95);
  cyl(.06, .08, .16, 8, mat("#d8c39a", { roughness: .5 }), -3.25, 1.44, -2.95);
  box(.34, .5, .34, mat("#eee3c8", { roughness: .8, emissive: "#ffdca0", emissiveIntensity: .35 }), -4.2, 1.0, 1.9);
  box(.4, .05, .4, timberDark, -4.2, 1.28, 1.9);
  box(.4, .05, .4, timberDark, -4.2, .72, 1.9);
  const fan = new T.Group(); fan.position.set(-1.75, 2.42, .1);
  const fanHub = new T.Mesh(new T.CylinderGeometry(.09, .11, .14, 12), timberDark); fan.add(fanHub);
  for (let k = 0; k < 3; k++) {
    const blade = new T.Mesh(new T.BoxGeometry(1.15, .035, .19), lowTable);
    blade.position.set(Math.cos(k * 2.094) * .62, -.04, Math.sin(k * 2.094) * .62);
    blade.rotation.y = -k * 2.094; fan.add(blade);
  }
  ctx.scene.add(fan);

  /* ---------- renewed kitchen and dining corner ---------- */
  box(3.15, .82, .6, cream, 2.72, .59, -2.82, { receive: true });
  box(3.22, .06, .64, mat("#d8d2c2", { roughness: .38 }), 2.72, 1.03, -2.8);
  box(.62, .03, .4, steel, 2.05, 1.07, -2.82);
  box(.5, .02, .3, mat("#59666b", { roughness: .25, metalness: .4 }), 2.05, 1.088, -2.82);
  cyl(.022, .022, .34, 8, steel, 2.05, 1.24, -3.0, { rx: -.4 });
  box(.56, .025, .42, dark, 3.38, 1.07, -2.82);
  [3.22, 3.54].forEach(x => cyl(.11, .11, .025, 12, mat("#42484a", { roughness: .3 }), x, 1.095, -2.82));
  box(.72, .25, .07, cream, 2.9, 1.55, -3.06);
  [2.7, 2.95, 3.2].forEach((x, i) => cyl(.07, .08, .16, 8, i % 2 ? mat("#d99b5a", { roughness: .55 }) : mat("#7fa08e", { roughness: .4 }), x, 1.76, -3.0));
  box(3.1, .06, .5, deckWood, 2.72, 1.16, -2.74);
  box(.76, 1.76, .7, white, 4.28, 1.06, -1.25, { receive: true });
  box(.04, 1.66, .66, mat("#dfe2df", { roughness: .45 }), 4.28, 1.06, -.89);
  box(.04, .34, .04, steel, 4.02, 1.3, -.87);
  rbox(1.18, .07, .82, .04, deckWood, 2.08, .82, -.95);
  [[-.48, -.3], [.48, -.3], [-.48, .3], [.48, .3]].forEach(([dx, dz]) => cyl(.035, .045, .6, 8, timberDark, 2.08 + dx, .52, -.95 + dz));
  cyl(.3, .32, .45, 10, deckWood, 2.08, .405, -.95);
  cyl(.09, .11, .15, 10, mat("#3b514c", { roughness: .4 }), 2.1, .96, -.95);
  [1.4, 2.76].forEach(x => { cyl(.2, .22, .06, 10, timberDark, x, .26, -1.5); cyl(.05, .06, .42, 8, timberDark, x, .48, -1.5); });
  cyl(.012, .012, .7, 6, dark, 2.08, 2.3, -.95, { cast: false });
  const pendShade = cyl(.16, .26, .24, 12, mat("#d5b37d", { roughness: .8 }), 2.08, 2.0, -.95);
  box(3.0, .05, .28, deckWood, 2.72, 2.22, -2.98);
  [2.2, 2.85, 3.5].forEach((x, i) => cyl(.08, .09, .18, 8, i % 2 ? mat("#d8c59d", { roughness: .6 }) : mat("#b8c7b5", { roughness: .5 }), x, 2.33, -2.98));
  /* small shelf on the right wall */
  box(.28, .05, 1.0, deckWood, 4.52, 1.72, -2.3);
  [ -2.65, -2.3, -1.95 ].forEach((z, i) => cyl(.07, .08, .16, 8, i % 2 ? mat("#cc9a5f", { roughness: .6 }) : mat("#d9d4c3", { roughness: .6 }), 4.5, 1.83, z));

  /* ---------- rebuilt bath ---------- */
  const tubWood = mat("#ffffff", { map: textures.wood({ base: "#b68758", dark: "#825d3d", light: "#d6aa7c", planks: 6, rx: 2, ry: 1, seed: 8 }), roughness: .68 });
  rbox(1.28, .66, .96, .07, tubWood, 3.94, .54, .48);
  plane(1.04, .72, waterMat, 3.94, .873, .48, { rx: -M / 2, cast: false });
  box(.1, .07, .98, timberDark, 3.33, .88, .48);
  box(1.3, .07, .1, timberDark, 3.94, .88, .01);
  cyl(.02, .02, .42, 6, steel, 3.35, 1.1, -.28, { rx: .9 });
  cyl(.03, .04, .12, 8, steel, 3.38, 1.03, -.03, { rx: .8 });
  /* compact washing machine and mirror beside the tub */
  box(.58, .86, .58, white, 2.88, .65, -.04, { receive: true });
  box(.54, .12, .05, mat("#e1e4e1", { roughness: .5 }), 2.88, 1.0, .26);
  cyl(.2, .2, .03, 16, mat("#6a7d84", { roughness: .25, metalness: .3 }), 2.88, .6, .258, { rx: M / 2 });
  box(.28, .2, .04, dark, 2.88, 1.0, .275);
  plane(.56, .66, mat("#d7e4e2", { roughness: .16, metalness: .35 }), 2.88, 1.5, -.34);
  box(.64, .05, .05, timberDark, 2.88, 1.86, -.31);
  box(.64, .05, .05, timberDark, 2.88, 1.14, -.31);
  /* wooden stool, bucket and towel shelf */
  box(.4, .06, .28, deckWood, 3.58, .32, 1.2);
  [[-.15, -.09], [.15, -.09], [-.15, .09], [.15, .09]].forEach(([dx, dz]) => box(.05, .2, .05, deckWood, 3.58 + dx, .22, 1.2 + dz));
  cyl(.14, .11, .26, 12, mat("#9fb6ad", { roughness: .5 }), 4.15, .34, 1.18);
  box(.5, .05, .05, timberDark, 3.2, 1.62, -.31);
  plane(.42, .34, mat("#f3eee0", { roughness: .9 }), 3.2, 1.42, -.34);

  /* ---------- entry corner by the front door ---------- */
  box(1.05, .88, .36, deckWood, 4.05, .62, 2.86, { receive: true });
  box(.5, .05, .32, deckWood, 4.05, 1.08, 2.86);
  box(.05, .18, .04, steel, 3.76, .72, 2.67);
  box(.05, .18, .04, steel, 4.34, .72, 2.67);
  rbox(.52, .09, .52, .04, mat("#8a5a3a", { roughness: .8 }), 3.55, .225, 2.8);
  plane(.46, .66, mat("#d7e4e2", { roughness: .16, metalness: .35 }), 4.66, 1.55, 2.45, { ry: -M / 2 });
  box(.05, .75, .05, timberDark, 4.63, 1.55, 2.18);
  box(.05, .75, .05, timberDark, 4.63, 1.55, 2.72);
  cyl(.22, .3, .3, 10, mat("#b18a55", { roughness: .9 }), 2.95, .33, 2.72);
  /* island wall decoration by the entry */
  plane(.66, .5, mat("#ffffff", { map: viewTex, roughness: .8 }), 4.67, 1.72, 1.9, { ry: -M / 2 });
  box(.06, .58, .74, timber, 4.65, 1.72, 1.9);

  /* warm interior lights */
  const livingLamp = light.point("#ffd9a6", .52, -1.9, 2.05, .3, { distance: 8, decay: 1.2 });
  const kitchenLamp = light.point("#ffe0b5", .56, 2.08, 1.84, -.95, { distance: 7, decay: 1.2 });
  const verandaLamp = light.point("#ffd8a2", .4, -3.2, 2.1, 3.72, { distance: 6, decay: 1.3 });

  /* kettle steam puffs */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const s = sphere(.055, basic("#ffffff", { transparent: true, opacity: .2 }), -1.92, .84 + i * .12, .35, { seg: 6, cast: false });
    s.userData.ph = i * .33; steam.push(s);
  }

  ctx.onFrame((now) => {
    if (reduceMotion) { fan.rotation.y = 0; return; }
    const t = now * .001;
    fan.rotation.y = t * 1.25;
    seaTex.offset.x = (seaTex.offset.x + .0007) % 1;
    seaTex.offset.y = .02 + Math.sin(t * .3) * .015;
    livingLamp.intensity = .51 + Math.sin(t * 1.7) * .025;
    kitchenLamp.intensity = .55 + Math.sin(t * 1.3 + 1) * .025;
    verandaLamp.intensity = .4 + Math.sin(t * 1.1 + 2) * .02;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * .28 + s.userData.ph) % 1 + 1) % 1;
      s.position.y = .86 + p * .55;
      s.position.x = -1.92 + Math.sin(p * 6.28 + i) * .07;
      const sc = .55 + p * 1.35; s.scale.set(sc, sc, sc);
      s.material.opacity = Math.sin(Math.PI * p) * .18;
    }
  });

  return {
    fov: 62,
    shots: [
      {
        key: "Arrival", title: "A walled island house in Motobu",
        text: "Red Ryukyu tiles and pale coral walls sit behind a low garden wall in this sample Motobu house near the sea.",
        eye: V(2.3, 1.85, 11.2), look: V(-0.4, 2.0, 1.6), hold: 3.2
      },
      {
        key: "Garden", title: "Sandy garden and coral wall",
        text: "Coral stone walls enclose a sandy garden with shade trees, stepping stones and a stone lantern beside the gate.",
        eye: V(-3.4, 1.72, 7.8), look: V(1.6, 1.15, 5.2), hold: 3.1, travel: 5.2,
        via: [V(2.25, 1.78, 9.0), V(1.65, 1.74, 8.15)]
      },
      {
        key: "Veranda", title: "Shady veranda under deep eaves",
        text: "The timber veranda stays cool under wide eaves, with cushions, tea and potted hibiscus beside sliding open shoji screens.",
        eye: V(0.95, 1.68, 4.02), look: V(-2.35, 1.0, 3.1), hold: 3.0, travel: 4.0
      },
      {
        key: "Living", title: "Tatami living room in sea light",
        text: "New tatami mats cover the living room, with a low table, indigo cushions, a tansu chest and a scroll on the wall.",
        eye: V(-3.9, 1.72, 2.1), look: V(-0.9, .95, -1.0), hold: 3.1, travel: 4.6
      },
      {
        key: "Kitchen", title: "Renewed kitchen for island cooking",
        text: "A compact new kitchen pairs pale cabinets and a steel sink with open shelves, a fridge and a small dining table.",
        eye: V(1.6, 1.72, -.55), look: V(3.1, .95, -2.5), hold: 3.0, travel: 4.2
      },
      {
        key: "Bath", title: "Tiled bath with a deep soaking tub",
        text: "The rebuilt bath has pale tile, a deep timber soaking tub, a wooden stool and a mirror beside the washing machine.",
        eye: V(2.95, 1.68, 1.15), look: V(4.0, .72, .1), hold: 3.1, travel: 4.0
      }
    ]
  };
};
