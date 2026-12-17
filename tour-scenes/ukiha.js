/* Ukiha, Fukuoka — invented tiled orchard farmhouse (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["ukiha"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const M = Math.PI;

  /* ---------- sky, Chikugo hills and light ---------- */
  sky("#8fb8d8", "#dbe5dc", "#f3e8d0", { fog: "#dde5db", fogNear: 34, fogFar: 120 });
  light.hemi("#dceaf4", "#77705a", 0.56);
  light.dir("#ffe3b9", 2.05, -11, 11.5, 9, { tx: 0, ty: 1, tz: 0, size: 17, map: 1024 });
  const hillMat = mat("#728a58", { roughness: .97 });
  const hillMat2 = mat("#86995f", { roughness: .97 });
  sphere(46, hillMat, -44, 4.0, -68, { sx: 1.2, sy: .34, sz: .8, seg: 22, cast: false, receive: false });
  sphere(50, hillMat2, 38, 5.5, -74, { sx: 1.25, sy: .36, sz: .82, seg: 22, cast: false, receive: false });
  sphere(32, mat("#8ba0ac", { roughness: .97 }), 8, 4.0, -98, { sx: 1.4, sy: .34, sz: .7, seg: 20, cast: false, receive: false });
  /* terraced orchard rows on the near hillside */
  for (let i = 0; i < 5; i++) {
    box(30, .14, 1.3, i % 2 ? hillMat2 : hillMat, 22, .3 + i * .55, -24 - i * 4.2, { cast: false, ry: -.06 });
  }

  /* ---------- shared materials and procedural textures ---------- */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const inPlaster = mat("#eee7d7", { map: textures.plaster({ base: "#eee7d7", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const darkWood = mat("#4c3a2d", { map: textures.wood({ base: "#4c3a2d", dark: "#30241b", light: "#68523f", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#8b6748", { map: textures.wood({ base: "#8b6748", dark: "#644a36", light: "#aa8560", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const floorWood = mat("#b98f63", { map: textures.wood({ base: "#b98f63", dark: "#906b47", light: "#cfa97c", planks: 7, rx: 3, ry: 3, seed: 4 }), roughness: .68 });
  const ceilWood = mat("#a68763", { map: textures.wood({ base: "#a68763", dark: "#806549", light: "#bfa17b", planks: 8, rx: 4, ry: 3, seed: 9 }), roughness: .86 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: false, base: "#515c66", dark: "#313b43", light: "#7e8b96", rx: 6, ry: 2 }), roughness: .7 });
  const ridgeMat = mat("#3b454e", { roughness: .55 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#969185", dark: "#6b665c", light: "#b7b1a4", rx: 2, ry: 2 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7c9457", dark: "#5d7740", light: "#9bb173", rx: 26, ry: 26, seed: 5 }), roughness: .96 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bdb6a7", dark: "#989083", light: "#dad4c7", rx: 5, ry: 3 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 3, base: "#b6ae7e", dark: "#7a7650" }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5c4130" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe2e6", { transparent: true, opacity: .28, depthWrite: false, side: "double", fog: false });
  const frostedMat = mat("#eaf2f0", { transparent: true, opacity: .74, roughness: .42, emissive: "#eef5f2", emissiveIntensity: .2, side: "double" });
  const indigo = mat("#3f5068", { map: textures.fabric({ photo: false, base: "#3f5068", dark: "#2c3a50", light: "#586c87", rx: 3, ry: 3 }), roughness: .93 });
  const rust = mat("#b06a45", { map: textures.fabric({ photo: false, base: "#b06a45", dark: "#8a4c2d", light: "#c98c65", rx: 3, ry: 3 }), roughness: .94 });
  const ink = mat("#2e3032", { roughness: .5, metalness: .25 });
  const steel = mat("#b8c0c3", { roughness: .32, metalness: .65 });
  const white = mat("#f3f0e8", { roughness: .55 });
  const ceramic = mat("#6b7b72", { roughness: .35 });
  const straw = mat("#c9ad72", { roughness: .95 });
  const bathGrid = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#e6ded0"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#bcb2a0"; g.lineWidth = 1.4;
    for (let i = 0; i <= 2; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(3, 3, 24, 2);
  }, { rx: 3, ry: 2 });
  const bathTile = mat("#ffffff", { map: bathGrid, roughness: .5 });
  const earthTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#7e6a52"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 170; i++) { g.fillStyle = i % 3 ? "rgba(48,36,24,.22)" : "rgba(210,190,158,.15)"; g.fillRect((i * 17) % w, (i * 29) % h, 2, 2); }
  }, { rx: 4, ry: 3 });
  const domaMat = mat("#ffffff", { map: earthTex, roughness: .98 });
  const scrollTex = tex(128, 192, (g, w, h) => {
    g.fillStyle = "#efe5cf"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#b7ad98"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 10, w, 10);
    g.strokeStyle = "rgba(52,48,42,.78)"; g.lineWidth = 5; g.beginPath(); g.moveTo(14, 150); g.quadraticCurveTo(46, 80, 74, 128); g.quadraticCurveTo(92, 92, 116, 140); g.stroke();
    g.lineWidth = 2.5; g.beginPath(); g.moveTo(24, 162); g.quadraticCurveTo(58, 142, 108, 166); g.stroke();
    g.fillStyle = "#b44734"; g.fillRect(98, 164, 14, 14);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .95 });

  /* ---------- orchard, garden, lane and storehouse ---------- */
  plane(220, 220, grassMat, 0, -0.04, 0, { rx: -M / 2, cast: false });
  box(2.2, .04, 8.6, gravelMat, -4.4, .014, 6.9, { cast: false });
  box(22, .04, 2.2, gravelMat, 0, .012, 11.8, { cast: false });
  box(2.2, .11, .9, stoneMat, -4.12, .055, 3.08, { cast: false });
  box(1.3, .07, .62, stoneMat, -4.12, .05, 2.15, { cast: false });
  for (let i = 0; i < 8; i++) sphere(.42, stoneMat, 3.3 + i * .82, .22, 4.25, { sx: 1.15, sy: .68, sz: .9, seg: 9, cast: false });
  for (let i = 0; i < 5; i++) box(.1, 1.04, .1, midWood, 10.8, .5, 2 + i * 2, { cast: false });
  box(.07, .09, 8, midWood, 10.8, .84, 6, { cast: false });
  box(.07, .09, 8, midWood, 10.8, .46, 6, { cast: false });

  const leafMats = [mat("#4d7447", { roughness: .95 }), mat("#5c844e", { roughness: .95 }), mat("#6d9255", { roughness: .95 })];
  const trunkMat = mat("#5d4736", { roughness: .92 });
  const fruitMat = mat("#e39a33", { roughness: .65 });
  const sway = [];
  function fruitTree(x, z, h, t, fruit) {
    cyl(.1, .16, h * .46, 7, trunkMat, x, h * .23, z, { cast: false, receive: false });
    for (let k = 0; k < 4; k++) {
      const rr = h * .25 * (1 - k * .1);
      const m = sphere(rr, leafMats[(t + k) % 3], x + ((k % 3) - 1) * h * .075, h * (.56 + k * .105), z + ((k % 2) ? h * .055 : -h * .05), { sy: .82, seg: 10, cast: false, receive: false });
      if (k === 0 && sway.length < 5) sway.push({ m, x: m.position.x, z: m.position.z, ph: t * 1.3 });
    }
    if (fruit) for (let k = 0; k < 7; k++) {
      const a = k * 1.9 + t;
      sphere(.075, fruitMat, x + Math.cos(a) * h * .13, h * (.54 + (k % 3) * .065), z + Math.sin(a) * h * .11, { seg: 6, cast: false, receive: false });
    }
  }
  fruitTree(3.8, 7.2, 3.4, 0, true);
  fruitTree(-1.4, 8.1, 3.1, 1, true);
  fruitTree(6.6, 5.6, 3.5, 2, true);
  fruitTree(8.6, 9.0, 3.2, 0, true);
  fruitTree(1.0, 11.3, 3.3, 1, false);
  fruitTree(8.2, 1.3, 3.3, 2, true);
  fruitTree(8.8, -3.2, 3.0, 1, false);
  fruitTree(-9.2, 2.0, 3.2, 0, true);
  fruitTree(-7.9, -7.2, 3.1, 2, false);
  fruitTree(-1.6, -7.2, 3.4, 1, false);
  fruitTree(4.4, -7.4, 3.2, 0, true);
  fruitTree(10.5, 13.0, 3.4, 2, true);
  function cedar(x, z, h, t) {
    cyl(.11, .16, h * .5, 7, trunkMat, x, h * .25, z, { cast: false, receive: false });
    for (let k = 0; k < 4; k++) cyl(0, h * .2 * (1 - k * .18), h * .24, 9, leafMats[(t + k) % 3], x, h * (.36 + k * .15), z, { cast: false, receive: false });
  }
  [[-13, -10, 6.4, 0], [-9.5, -11.5, 7.0, 1], [-5.8, -10.4, 6.2, 2], [-1.8, -12, 7.2, 0], [2.2, -10.8, 6.5, 1], [6.4, -11.6, 7.0, 2], [10.6, -10.2, 6.3, 0], [14.5, -11, 6.8, 1]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  /* white storehouse (kura) at the back left */
  box(3.5, .55, 3.1, stoneMat, -8.7, .27, -3.9, { cast: false });
  box(3.2, 2.25, 2.8, extPlaster, -8.7, 1.67, -3.9);
  box(4.0, .14, 1.95, roofMat, -8.7, 3.25, -4.72, { rx: .42 });
  box(4.0, .14, 1.95, roofMat, -8.7, 3.25, -3.08, { rx: -.42 });
  cyl(.12, .12, 4.1, 8, ridgeMat, -8.7, 3.63, -3.9, { rz: M / 2 });
  box(.9, 1.65, .08, darkWood, -8.35, 1.1, -2.46);
  box(.6, .52, .08, basic("#b9cdd6"), -9.4, 1.95, -2.46, { cast: false });
  box(1.05, .09, .13, darkWood, -8.35, 1.95, -2.44);

  /* garden lantern and stepping stones by the veranda */
  cyl(.22, .28, .22, 10, stoneMat, 4.4, .11, 4.9);
  cyl(.1, .12, .85, 8, stoneMat, 4.4, .6, 4.9);
  box(.34, .28, .34, stoneMat, 4.4, 1.16, 4.9);
  box(.5, .08, .5, stoneMat, 4.4, 1.34, 4.9);
  sphere(.08, stoneMat, 4.4, 1.43, 4.9, { seg: 8, cast: false });
  sphere(.085, basic("#ffe5b0"), 4.4, 1.16, 4.74, { seg: 8, cast: false });
  [[.7, 4.3], [1.25, 4.8], [1.85, 5.25], [2.5, 5.65]].forEach(([x, z], i) => box(.62, .055, .44, stoneMat, x, .03, z, { ry: i * .18, cast: false }));

  /* ---------- house shell: walls, tiled roof and engawa ---------- */
  const H = 2.75, ET = .14;
  function wallX(x0, x1, z, y0, y1, t, m) { return box(x1 - x0, y1 - y0, t || ET, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { return box(t || ET, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  /* front wall z = 2.6: doma door, living shoji window, guest shoji window */
  wallX(-5.2, -4.9, 2.6, 0, H);
  wallX(-4.9, -3.35, 2.6, 2.15, H);
  wallX(-3.35, -1.95, 2.6, 0, H);
  wallX(-1.95, .35, 2.6, 0, .85);
  wallX(-1.95, .35, 2.6, 2.2, H);
  wallX(.35, 1.3, 2.6, 0, H);
  wallX(1.3, 3.1, 2.6, 0, .8);
  wallX(1.3, 3.1, 2.6, 2.2, H);
  wallX(3.1, 5.2, 2.6, 0, H);
  /* back wall z = -4: kitchen window and frosted bath window */
  wallX(-5.2, 1.2, -4, 0, H);
  wallX(1.2, 2.7, -4, 0, 1.05);
  wallX(1.2, 2.7, -4, 2.1, H);
  wallX(2.7, 4.0, -4, 0, H);
  wallX(4.0, 4.8, -4, 0, 1.55);
  wallX(4.0, 4.8, -4, 2.2, H);
  wallX(4.8, 5.2, -4, 0, H);
  wallZ(-4, 2.6, -5.2, 0, H);
  wallZ(-4, 2.6, 5.2, 0, H);
  /* interior partitions: doma / living (x = -2.6) */
  wallZ(-4, .1, -2.6, 0, H, .12, inPlaster);
  wallZ(.1, 2.0, -2.6, 2.15, H, .12, inPlaster);
  wallZ(2.0, 2.6, -2.6, 0, H, .12, inPlaster);
  /* living / kitchen and tatami (x = .9) */
  wallZ(-4, -2.2, .9, 0, H, .12, inPlaster);
  wallZ(-2.2, -1.0, .9, 2.1, H, .12, inPlaster);
  wallZ(-1.0, .4, .9, 0, H, .12, inPlaster);
  wallZ(.4, 2.0, .9, 2.1, H, .12, inPlaster);
  wallZ(2.0, 2.6, .9, 0, H, .12, inPlaster);
  /* kitchen / tatami (z = -.9) */
  wallX(.9, 1.0, -.9, 0, H, .12, inPlaster);
  wallX(1.0, 2.2, -.9, 2.1, H, .12, inPlaster);
  wallX(2.2, 3.6, -.9, 0, H, .12, inPlaster);
  /* kitchen / hall (x = 3.6) and hall / storage (z = .9) */
  wallZ(-4, -2.3, 3.6, 0, H, .12, inPlaster);
  wallZ(-2.3, -1.3, 3.6, 2.1, H, .12, inPlaster);
  wallZ(-1.3, 2.6, 3.6, 0, H, .12, inPlaster);
  wallX(3.6, 5.2, .9, 0, H, .12, inPlaster);
  /* bath / hall wall (z = -2.4) with door */
  wallX(3.6, 4.0, -2.4, 0, H, .12, inPlaster);
  wallX(4.0, 4.9, -2.4, 2.05, H, .12, inPlaster);
  wallX(4.9, 5.2, -2.4, 0, H, .12, inPlaster);
  /* corner posts, wall posts and overhead beams */
  [[-5.2, -4], [-5.2, 2.6], [5.2, -4], [5.2, 2.6], [-2.6, -4], [-2.6, 2.6], [.9, -4], [.9, 2.6], [3.6, -4], [3.6, 2.6]].forEach(([x, z]) => box(.2, 2.8, .2, darkWood, x, 1.4, z));
  box(10.6, .16, .18, darkWood, 0, 2.78, 2.62);
  box(10.6, .16, .18, darkWood, 0, 2.78, -4.02);
  box(.18, .16, 6.7, darkWood, -5.23, 2.78, -.7);
  box(.18, .16, 6.7, darkWood, 5.23, 2.78, -.7);
  [-2.6, -.9, .9].forEach(z => box(10.3, .14, .14, darkWood, 0, 2.63, z));
  box(.16, .16, 6.4, darkWood, -2.6, 2.6, -.7);
  box(.14, .14, 6.4, darkWood, .9, 2.6, -.7);
  box(.14, .14, 6.4, darkWood, 3.6, 2.6, -.7);
  /* ceilings */
  box(2.5, .06, 6.45, ceilWood, -3.9, 2.73, -.7, { cast: false });
  box(3.4, .06, 6.45, ceilWood, -.85, 2.73, -.7, { cast: false });
  box(2.6, .06, 3.0, ceilWood, 2.25, 2.73, -2.45, { cast: false });
  box(2.6, .06, 3.4, ceilWood, 2.25, 2.73, .85, { cast: false });
  box(1.5, .06, 6.45, ceilWood, 4.4, 2.73, -.7, { cast: false });
  /* main gable roof with dark kawara tiles */
  box(11.9, .17, 4.55, roofMat, 0, 3.63, 1.25, { rx: .421 });
  box(11.9, .17, 4.55, roofMat, 0, 3.63, -2.65, { rx: -.421 });
  cyl(.16, .16, 12.0, 10, ridgeMat, 0, 4.55, -.7, { rz: M / 2 });
  [-5.95, 5.95].forEach(x => box(.34, .42, .65, ridgeMat, x, 4.64, -.7));
  [-5.88, 5.88].forEach(x => cyl(.07, .07, .62, 8, ridgeMat, x, 4.59, -.7, { rz: M / 2 }));
  box(12.0, .13, .14, darkWood, 0, 2.7, 3.26);
  box(12.0, .13, .14, darkWood, 0, 2.7, -4.66);
  const gs = new T.Shape();
  gs.moveTo(-3.8, 0); gs.lineTo(3.8, 0); gs.lineTo(0, 1.8); gs.closePath();
  const gg = new T.ShapeGeometry(gs);
  const gableMat = mat("#f0e8d8", { side: "double", map: textures.plaster({ base: "#f0e8d8", rx: 2, ry: 1 }) });
  [-5.21, 5.21].forEach(x => { const m = new T.Mesh(gg, gableMat); m.position.set(x, 2.76, -.7); m.rotation.y = M / 2; m.castShadow = true; m.receiveShadow = true; ctx.scene.add(m); });
  /* engawa deck, lean-to roof and posts along the front */
  box(6.32, .11, 1.32, midWood, .5, .30, 3.28);
  box(6.72, .09, 1.58, roofMat, .5, 2.44, 3.3, { rx: .16 });
  box(6.62, .04, 1.48, ceilWood, .5, 2.39, 3.3, { rx: .16, cast: false });
  box(6.4, .1, .1, darkWood, .5, 2.23, 3.9);
  [-2.55, .5, 3.55].forEach(x => {
    cyl(.06, .07, 2.3, 8, darkWood, x, 1.16, 3.88);
    box(.24, .1, .24, stoneMat, x, .05, 3.88, { cast: false });
  });
  /* shoji windows and frames (front) */
  plane(2.3, 1.35, shojiMat, -.8, 1.525, 2.6);
  box(2.44, .09, .14, darkWood, -.8, 2.22, 2.56);
  box(2.44, .09, .14, darkWood, -.8, .83, 2.56);
  box(.1, 1.42, .14, darkWood, -1.98, 1.525, 2.56);
  box(.1, 1.42, .14, darkWood, .38, 1.525, 2.56);
  box(.05, .95, .06, darkWood, -.8, 1.35, 2.53);
  [1.62, 2.2, 2.78].forEach(x => plane(.56, 1.36, shojiMat, x, 1.5, 2.6));
  [1.32, 1.9, 2.5, 3.08].forEach(x => box(.07, 1.46, .14, darkWood, x, 1.5, 2.56));
  box(1.86, .09, .14, darkWood, 2.2, 2.2, 2.56);
  box(1.86, .09, .14, darkWood, 2.2, .8, 2.56);
  /* kitchen glass window and frosted bath window (back) */
  plane(1.5, .95, glassMat, 1.95, 1.575, -4);
  box(1.62, .07, .14, darkWood, 1.95, 2.11, -3.96);
  box(1.62, .07, .14, darkWood, 1.95, 1.04, -3.96);
  box(.07, 1.02, .14, darkWood, 1.19, 1.575, -3.96);
  box(.07, 1.02, .14, darkWood, 2.71, 1.575, -3.96);
  box(.05, .95, .06, darkWood, 1.95, 1.575, -3.93);
  plane(.8, .6, frostedMat, 4.4, 1.875, -4);
  box(.9, .07, .14, darkWood, 4.4, 2.2, -3.96);
  box(.9, .07, .14, darkWood, 4.4, 1.55, -3.96);
  box(.07, .66, .14, darkWood, 3.98, 1.875, -3.96);
  box(.07, .66, .14, darkWood, 4.82, 1.875, -3.96);
  /* parked sliding front door at the doma entry */
  box(.8, 2.06, .06, darkWood, -3.76, 1.08, 2.58);
  box(.64, 1.72, .07, glassMat, -3.76, 1.08, 2.58, { cast: false });
  box(.08, 2.12, .15, darkWood, -4.92, 1.08, 2.57);
  box(.08, 2.12, .15, darkWood, -3.34, 1.08, 2.57);
  box(1.66, .09, .15, darkWood, -4.13, 2.15, 2.57);

  /* ---------- floors, thresholds and interior doors ---------- */
  plane(2.4, 6.4, domaMat, -3.9, .012, -.7, { rx: -M / 2, cast: false });
  plane(3.4, 6.4, tatamiMat, -.85, .022, -.7, { rx: -M / 2, cast: false });
  plane(2.6, 3.0, floorWood, 2.25, .022, -2.45, { rx: -M / 2, cast: false });
  plane(2.6, 3.4, tatamiMat, 2.25, .022, .85, { rx: -M / 2, cast: false });
  plane(1.45, 3.3, floorWood, 4.4, .022, -.75, { rx: -M / 2, cast: false });
  plane(1.45, 1.6, bathTile, 4.4, .022, -3.2, { rx: -M / 2, cast: false });
  plane(1.45, 1.6, floorWood, 4.4, .022, 1.78, { rx: -M / 2, cast: false });
  box(.16, .04, 1.9, midWood, -2.6, .03, 1.05, { cast: false });
  box(.16, .04, 1.2, midWood, .9, .03, -1.6, { cast: false });
  box(.16, .04, 1.6, midWood, .9, .03, 1.2, { cast: false });
  box(1.2, .04, .16, midWood, 1.6, .03, -.9, { cast: false });
  box(.16, .04, 1.0, midWood, 3.6, .03, -1.8, { cast: false });
  box(.9, .04, .16, midWood, 4.45, .03, -2.4, { cast: false });
  /* door frames */
  [[-2.6, .1], [-2.6, 2.0], [.9, -2.2], [.9, -1.0], [.9, .4], [.9, 2.0], [1.0, -.9], [2.2, -.9], [3.6, -2.3], [3.6, -1.3], [4.0, -2.4], [4.9, -2.4]].forEach(([x, z]) => box(.15, 2.12, .15, darkWood, x, 1.06, z));
  /* parked sliding door into guest room and hall door */
  box(.05, 2.0, .8, darkWood, .84, 1.04, 1.55);
  box(.06, 1.78, .66, glassMat, .84, 1.04, 1.55, { cast: false });
  box(.05, 2.0, .78, darkWood, .84, 1.04, -1.95);
  box(.06, 1.78, .64, glassMat, .84, 1.04, -1.95, { cast: false });
  box(.5, 2.02, .06, darkWood, 1.93, 1.04, -.92);
  box(.38, 1.8, .07, glassMat, 1.93, 1.04, -.92, { cast: false });
  box(.82, 2.02, .06, midWood, 4.4, 1.04, .86);
  box(.06, .16, .14, ink, 4.05, 1.02, .82);

  /* ---------- doma: earth floor, tools, baskets and firewood ---------- */
  box(.34, .72, 1.15, midWood, -4.92, .42, 1.35);
  for (let i = 0; i < 3; i++) box(.36, .035, 1.1, darkWood, -4.91, .25 + i * .2, 1.35, { cast: false });
  [[1.05, .1], [1.45, -.08], [1.82, .18]].forEach(([z, ry]) => { box(.2, .09, .38, ink, -4.62, .12, z, { ry }); box(.19, .05, .2, midWood, -4.62, .16, z, { ry }); });
  rbox(.52, .4, .34, .04, midWood, -4.42, .2, .35);
  cyl(.05, .05, 1.55, 6, midWood, -5.05, 1.0, -.15, { rz: .06 });
  box(.34, .04, .2, ink, -5.0, .42, .06, { ry: .18 });
  cyl(.05, .05, 1.5, 6, midWood, -5.02, .98, -.72, { rz: -.05 });
  box(.3, .04, .22, ink, -4.99, .4, -.6, { ry: -.2 });
  [[-4.65, -1.2, .26], [-4.12, -1.35, .22], [-4.42, -2.05, .3]].forEach(([x, z, s]) => {
    cyl(s * .82, s, s * .72, 12, straw, x, .04 + s * .36, z);
    cyl(s * .78, s * .78, .03, 12, mat("#8d6c46", { roughness: .9 }), x, .05 + s * .72, z, { cast: false });
  });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cyl(.065, .065, .7, 7, midWood, -4.5, .09 + r * .13, -3.55 + c * .145, { rz: M / 2 });
  box(1.35, .06, .32, midWood, -3.42, 1.46, -3.78);
  [[-3.95, 1.76, .16, ceramic], [-3.42, 1.73, .13, white], [-2.95, 1.74, .14, mat("#a7603f", { roughness: .6 })]].forEach(([x, y, r, m]) => {
    cyl(r * .8, r, r * 1.8, 12, m, x, y, -3.78);
  });
  box(1.35, .06, .32, midWood, -3.42, .72, -3.78);
  box(.56, .4, .38, midWood, -3.72, .22, -3.64);
  box(.46, .32, .34, mat("#7b6a52", { roughness: .92 }), -3.0, .18, -3.58);
  cyl(.03, .03, .7, 6, ink, -3.72, 2.28, .6, { rx: 0 });
  sphere(.13, basic("#ffe5b8"), -3.72, 2.22, .6, { seg: 12, cast: false });

  /* ---------- living room: tatami, irori-style hearth, table and alcove ---------- */
  box(1.22, .09, 1.22, darkWood, -.9, .065, -.9);
  box(.96, .04, .96, mat("#a8a39a", { roughness: .96 }), -.9, .105, -.9, { cast: false });
  [[-.9, -.9, .15], [-1.05, -.74, .1], [-.72, -1.02, .11], [-1.0, -1.05, .08]].forEach(([x, z, r]) => box(r, .035, r, mat("#3b3834", { roughness: .8 }), x, .13, z, { ry: x * 2 }));
  box(.16, .03, .16, mat("#d2572e", { roughness: .6, emissive: "#ff6a26", emissiveIntensity: 1.1 }), -.86, .135, -.94, { cast: false });
  cyl(.12, .16, .22, 14, ink, -.9, .32, -.9);
  sphere(.15, ink, -.9, .45, -.9, { sy: .6, seg: 14 });
  cyl(.035, .035, .06, 10, ink, -.9, .54, -.9);
  cyl(.045, .045, 1.15, 8, darkWood, -.9, 2.05, -.9);
  cyl(.014, .014, .62, 6, ink, -.9, 1.22, -.9);
  cyl(.03, .05, .13, 8, ink, -.9, .9, -.9);
  /* low table and tea set */
  box(.98, .07, .68, midWood, -1.6, .415, .5);
  [[-2.02, .2], [-1.18, .2], [-2.02, .8], [-1.18, .8]].forEach(([x, z]) => box(.07, .36, .07, darkWood, x, .2, z));
  rbox(.42, .03, .26, .02, darkWood, -1.6, .465, .5);
  sphere(.075, ceramic, -1.69, .54, .5, { sy: .86, seg: 10 });
  cyl(.025, .03, .07, 8, ceramic, -1.52, .53, .42);
  cyl(.025, .03, .07, 8, ceramic, -1.48, .53, .58);
  rbox(.55, .07, .55, .04, rust, -2.2, .065, .5);
  rbox(.55, .07, .55, .04, indigo, -1.0, .065, .5);
  /* tansu chest, alcove, scroll and vase */
  box(1.22, .13, .52, midWood, -1.78, .085, -3.68);
  plane(.52, 1.25, scrollMat, -1.78, 1.58, -3.925);
  cyl(.09, .12, .32, 12, ceramic, -1.95, 1.24, -3.66);
  cyl(.02, .03, .55, 6, darkWood, -1.92, 1.62, -3.66, { rz: -.16 });
  sphere(.07, leafMats[1], -1.82, 1.88, -3.66, { seg: 8, cast: false });
  sphere(.06, mat("#d9a54c", { roughness: .7 }), -1.76, 1.79, -3.65, { seg: 7, cast: false });
  box(.42, .9, .9, darkWood, .55, .46, -3.18);
  for (let i = 0; i < 3; i++) {
    box(.03, .22, .76, midWood, .32, .2 + i * .29, -3.18, { cast: false });
    box(.03, .035, .16, ink, .305, .2 + i * .29, -3.18, { cast: false });
  }
  sphere(.16, basic("#ffe6bb"), -.9, 2.2, -.9, { seg: 12, cast: false });

  /* ---------- kitchen: new counter, sink, stove, shelves and fridge ---------- */
  box(2.15, .82, .56, white, 2.15, .43, -3.6);
  box(2.25, .06, .64, mat("#d7d2c7", { roughness: .38 }), 2.15, .87, -3.58);
  [[1.34, -.155], [1.8, -.155], [2.48, -.155], [2.94, -.155]].forEach(([x]) => box(.44, .68, .03, mat("#e6e2d8", { roughness: .5 }), x, .44, -3.31, { cast: false }));
  [1.52, 1.98, 2.66, 3.1].forEach(x => cyl(.018, .018, .2, 6, steel, x, .63, -3.28, { rz: 0 }));
  box(.52, .025, .38, steel, 1.55, .905, -3.58, { cast: false });
  box(.4, .02, .28, mat("#7f8b8d", { roughness: .4, metalness: .4 }), 1.55, .9, -3.58, { cast: false });
  cyl(.022, .022, .26, 8, steel, 1.55, 1.03, -3.82);
  box(.045, .04, .26, steel, 1.55, 1.16, -3.7);
  box(.6, .025, .42, ink, 2.72, .91, -3.58, { cast: false });
  cyl(.11, .11, .02, 14, steel, 2.56, .935, -3.58);
  cyl(.11, .11, .02, 14, steel, 2.88, .935, -3.58);
  cyl(.15, .16, .17, 14, ceramic, 2.56, 1.02, -3.58);
  cyl(.13, .13, .015, 14, ink, 2.56, 1.12, -3.58, { cast: false });
  box(.6, 1.5, .6, white, 3.22, .78, -3.52);
  box(.03, .42, .04, ink, 2.9, 1.02, -3.36);
  box(.03, .06, .3, ink, 2.91, .62, -3.52);
  box(1.08, .05, .3, midWood, 1.85, 1.95, -3.77);
  for (let i = 0; i < 4; i++) cyl(.115, .115, .02, 14, white, 1.45 + i * .14, 2.08, -3.82, { rx: M / 2 });
  cyl(.085, .075, .24, 12, mat("#a85c3f", { roughness: .6 }), 2.12, 2.09, -3.78);
  cyl(.065, .06, .18, 12, ceramic, 2.32, 2.06, -3.76);
  box(.5, .05, .28, midWood, 2.98, 1.83, -3.78);
  cyl(.07, .06, .19, 12, mat("#d6c49d", { roughness: .7 }), 2.86, 1.96, -3.78);
  cyl(.07, .06, .16, 12, ceramic, 3.05, 1.94, -3.78);
  box(1.0, .06, .62, floorWood, 2.35, .84, -2.35);
  [[1.9, -2.62], [2.8, -2.62], [1.9, -2.08], [2.8, -2.08]].forEach(([x, z]) => box(.07, .8, .07, darkWood, x, .43, z));
  cyl(.17, .11, .11, 14, ceramic, 2.2, .93, -2.35);
  [[2.12, .99, -2.3], [2.24, 1.0, -2.41], [2.28, .99, -2.29], [2.16, 1.0, -2.42]].forEach(([x, y, z]) => sphere(.055, fruitMat, x, y, z, { seg: 8, cast: false }));
  cyl(.025, .025, .85, 6, ink, 2.25, 2.3, -2.4);
  sphere(.12, basic("#ffe5b8"), 2.25, 2.2, -2.4, { seg: 12, cast: false });

  /* ---------- tatami guest room: low table, cushions, futon and scroll ---------- */
  box(.95, .07, .65, midWood, 2.25, .415, .55);
  [[1.83, .3], [2.67, .3], [1.83, .8], [2.67, .8]].forEach(([x, z]) => box(.07, .36, .07, darkWood, x, .2, z));
  rbox(.42, .03, .28, .02, darkWood, 2.25, .465, .55);
  sphere(.07, ceramic, 2.34, .54, .55, { sy: .86, seg: 10 });
  cyl(.024, .028, .065, 8, ceramic, 2.16, .53, .47);
  cyl(.024, .028, .065, 8, ceramic, 2.14, .53, .63);
  rbox(.55, .07, .55, .04, indigo, 1.52, .065, .55);
  rbox(.55, .07, .55, .04, rust, 2.96, .065, .55);
  rbox(.86, .14, .62, .05, indigo, 3.02, .09, 1.7);
  rbox(.82, .1, .58, .04, white, 3.02, .21, 1.7);
  rbox(.34, .08, .22, .03, rust, 3.02, .3, 1.58);
  box(.34, .82, .92, darkWood, 3.36, .43, -.15);
  [.55, .22].forEach(y => box(.03, .27, .74, midWood, 3.19, y, -.15, { cast: false }));
  [.55, .22].forEach(y => box(.035, .035, .18, ink, 3.17, y, -.15, { cast: false }));
  plane(.52, .92, scrollMat, 2.88, 1.62, -.83);
  cyl(.022, .022, .75, 6, ink, 2.25, 2.35, .85);
  sphere(.15, basic("#ffe6bb"), 2.25, 2.24, .85, { seg: 12, cast: false });

  /* ---------- bath: tiled walls, cedar tub, stool, mirror and shelf ---------- */
  box(1.34, 2.24, .03, bathTile, 4.4, 1.22, -3.92, { cast: false });
  box(.03, 2.24, 1.5, bathTile, 5.13, 1.22, -3.2, { cast: false });
  box(1.34, 2.24, .03, bathTile, 4.4, 1.22, -2.47, { cast: false });
  rbox(1.15, .66, .78, .07, midWood, 4.5, .35, -3.35);
  box(1.0, .02, .62, mat("#6f9497", { roughness: .12, metalness: .18 }), 4.5, .655, -3.35, { cast: false });
  box(1.19, .05, .82, darkWood, 4.5, .69, -3.35, { cast: false });
  box(1.17, .035, .8, mat("#7d5c40", { roughness: .7 }), 4.5, .63, -3.35, { cast: false });
  box(.38, .32, .28, midWood, 3.95, .18, -2.95);
  cyl(.14, .12, .22, 12, mat("#d4c5a5", { roughness: .85 }), 3.95, .13, -2.65);
  box(.04, .04, .22, steel, 3.96, 1.05, -2.54);
  box(.05, .05, .12, steel, 3.96, 1.14, -2.58);
  box(.44, .58, .035, mat("#d7e5e8", { roughness: .1, metalness: .35 }), 3.95, 1.58, -2.475, { cast: false });
  box(.5, .63, .025, darkWood, 3.95, 1.58, -2.495, { cast: false });
  box(.16, .05, .7, midWood, 5.02, 1.25, -3.2);
  [[5.0, 1.4, -3.42, .045, "#c7d4cc"], [5.02, 1.38, -3.22, .04, "#d4b58d"], [5.0, 1.42, -3.0, .05, "#9eb0bd"]].forEach(([x, y, z, r, col]) => {
    cyl(r, r, .2, 10, mat(col, { roughness: .45 }), x, y, z);
  });
  cyl(.02, .02, .62, 6, ink, 4.4, 2.32, -3.3);
  sphere(.1, basic("#ffe5b8"), 4.4, 2.26, -3.3, { seg: 10, cast: false });

  /* ---------- hall: washing machine, basket, shelf and runner ---------- */
  rbox(.6, .86, .6, .05, white, 4.82, .46, -1.3);
  cyl(.21, .21, .03, 16, ink, 4.505, .52, -1.3, { rz: M / 2 });
  cyl(.15, .15, .035, 16, basic("#bcd1d6"), 4.495, .52, -1.3, { rz: M / 2 });
  box(.29, .05, 1.5, midWood, 5.0, 1.7, -.95);
  [[4.95, 1.85, -.6, "#d7d2c6"], [4.94, 1.82, -.35, "#9fb2c3"], [4.96, 1.84, -.1, "#c9a27b"]].forEach(([x, y, z, col]) => {
    box(.22, .26, .2, mat(col, { roughness: .7 }), x, y, z);
  });
  cyl(.24, .2, .38, 12, straw, 4.25, .22, .4);
  rbox(.38, .12, .32, .04, white, 4.25, .43, .4);
  box(.7, .025, 1.6, mat("#8e6b4e", { roughness: .95 }), 4.4, .035, -1.2, { cast: false });

  /* ---------- light and subtle movement ---------- */
  light.point("#ffd8a6", .55, -3.6, 2.12, .5, { distance: 8, decay: 1.3 });
  light.point("#ffd8a6", .6, -.62, 2.12, -.62, { distance: 8, decay: 1.3 });
  light.point("#ffe2bd", .42, 2.25, 2.1, -2.4, { distance: 6.5, decay: 1.3 });
  light.point("#ffe7c8", .32, 4.4, 2.1, -3.1, { distance: 5.5, decay: 1.3 });

  const steam = [];
  if (!reduce) {
    for (let i = 0; i < 4; i++) {
      const sp = sphere(.09, basic("#fff2dd", { transparent: true, opacity: 0 }), -.9, .82, -.9, { seg: 8, cast: false, receive: false });
      steam.push({ sp, ph: i / 4 });
    }
  }
  ctx.onFrame(now => {
    if (reduce) return;
    const t = now * .001;
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.m.position.x = s.x + Math.sin(t * .6 + s.ph) * .035;
      s.m.position.z = s.z + Math.cos(t * .48 + s.ph * .7) * .02;
    }
    for (let i = 0; i < steam.length; i++) {
      const st = steam[i], p = ((now * .00016 + st.ph) % 1 + 1) % 1;
      st.sp.position.set(-.9 + Math.sin(p * 6.283 + i * 1.6) * .05 + p * .05, .8 + p * .55, -.9 + Math.cos(p * 5 + i) * .04);
      const sc = .6 + p * 1.1;
      st.sp.scale.set(sc, sc, sc);
      st.sp.material.opacity = Math.sin(p * M) * .16;
    }
  });

  return {
    fov: 60,
    shots: [
      { key: "Arrival", title: "An orchard farmhouse in Ukiha", text: "This sample tiled farmhouse sits among fruit trees in the Chikugo hills, with a wide veranda facing the morning sun.", eye: V(-8.8, 1.85, 7.4), look: V(.2, 1.7, .4), hold: 3.4 },
      { key: "Doma", title: "Doma: earth floor and timber", text: "A wide packed-earth doma runs along the west side, holding boots, baskets and firewood beneath the old posts and beams.", eye: V(-3.95, 1.58, 1.55), look: V(-3.5, .85, -.4), hold: 3.1, travel: 4.6 },
      { key: "Hearth", title: "Living room around the hearth", text: "Tatami softens the main room, where a sunken irori hearth hangs with an iron kettle and a low table waits nearby.", eye: V(.25, 1.62, 1.65), look: V(-.9, .45, -.9), hold: 3.1, travel: 4.2 },
      { key: "Kitchen", title: "A kitchen rebuilt for daily use", text: "The sample kitchen pairs a new counter and sink with open shelves, a gas stove and a window looking out to the orchard.", eye: V(1.35, 1.62, -1.35), look: V(2.75, 1.15, -3.45), hold: 3.0, travel: 4.4, via: [V(.35, 1.6, .55), V(.94, 1.6, -1.55), V(1.15, 1.6, -1.45)] },
      { key: "Tatami", title: "A second tatami room for guests", text: "Shoji screens open this quiet guest room to the garden, with a low table, cushions and folded bedding stored along the wall.", eye: V(1.4, 1.58, 1.45), look: V(2.85, 1.05, .15), hold: 3.1, travel: 4.0 },
      { key: "Bath", title: "Cedar bath and warm water", text: "A deep cedar soaking tub fills the tiled bath, beside a washing stool, a low shelf and a frosted window for morning light.", eye: V(4.25, 1.6, -2.78), look: V(4.55, .82, -3.45), hold: 3.1, travel: 4.8, via: [V(1.45, 1.58, -1.2), V(2.6, 1.58, -1.85), V(3.64, 1.58, -1.85), V(4.35, 1.58, -2.0), V(4.35, 1.58, -2.5)] }
    ]
  };
};
