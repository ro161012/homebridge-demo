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
  const hillMat = mat("#728a58", { map: textures.grass({ photo: "grass", base: "#728a58", dark: "#566b40", light: "#8fa66f", rx: 6, ry: 6 }), roughness: .97 });
  const hillMat2 = mat("#86995f", { map: textures.grass({ photo: "grass", base: "#86995f", dark: "#6b7e4a", light: "#a3b67c", rx: 6, ry: 6 }), roughness: .97 });
  sphere(46, hillMat, -44, 4.0, -68, { sx: 1.2, sy: .34, sz: .8, seg: 22, cast: false, receive: false });
  sphere(50, hillMat2, 38, 5.5, -74, { sx: 1.25, sy: .36, sz: .82, seg: 22, cast: false, receive: false });
  sphere(32, mat("#8ba0ac", { map: textures.grass({ photo: "leaves", base: "#8ba0ac", dark: "#748a96", light: "#a3b6c1", rx: 5, ry: 5 }), roughness: .97 }), 8, 4.0, -98, { sx: 1.4, sy: .34, sz: .7, seg: 20, cast: false, receive: false });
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
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#515c66", dark: "#313b43", light: "#7e8b96", rx: 6, ry: 2 }), roughness: .7 });
  const ridgeMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#3b454e", dark: "#262e35", light: "#55616c", rx: 2, ry: 1 }), roughness: .55 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ photo: "stone", base: "#969185", dark: "#6b665c", light: "#b7b1a4", rx: 2, ry: 2 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ photo: "grass", base: "#7c9457", dark: "#5d7740", light: "#9bb173", rx: 26, ry: 26, seed: 5 }), roughness: .96 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ photo: "gravel", base: "#bdb6a7", dark: "#989083", light: "#dad4c7", rx: 5, ry: 3 }), roughness: .95 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#87957a", dark: "#606c55", light: "#a9b79b", rx: 1, ry: 1 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 3, base: "#b6ae7e", dark: "#7a7650" }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5c4130" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe2e6", { transparent: true, opacity: .28, depthWrite: false, side: "double", fog: false });
  const frostedMat = mat("#eaf2f0", { transparent: true, opacity: .74, depthWrite: false, roughness: .42, emissive: "#eef5f2", emissiveIntensity: .2, side: "double" });
  const indigo = mat("#3f5068", { map: textures.fabric({ photo: "fabric", base: "#3f5068", dark: "#2c3a50", light: "#586c87", rx: 3, ry: 3 }), roughness: .93 });
  const rust = mat("#b06a45", { map: textures.fabric({ photo: "fabric", base: "#b06a45", dark: "#8a4c2d", light: "#c98c65", rx: 3, ry: 3 }), roughness: .94 });
  const ink = mat("#2e3032", { map: textures.stone({ photo: "metal", base: "#2e3032", dark: "#1b1d1f", light: "#464a4d", rx: 1, ry: 2 }), roughness: .45, metalness: .6 });
  const steel = mat("#b8c0c3", { map: textures.stone({ photo: "metal", base: "#b8c0c3", dark: "#8e979a", light: "#d9e0e2", rx: 1, ry: 1 }), roughness: .32, metalness: .7 });
  const white = mat("#f3f0e8", { map: textures.plaster({ base: "#f3f0e8", seed: 3, rx: 1, ry: 1 }), roughness: .55 });
  const ceramic = mat("#6b7b72", { map: textures.stone({ photo: "stonefloor", base: "#6b7b72", dark: "#4e5c54", light: "#8b9b90", rx: 1, ry: 1 }), roughness: .38 });
  const straw = mat("#c9ad72", { map: textures.thatch({ base: "#c9ad72", dark: "#a88c54", light: "#e0c68f", rx: 2, ry: 2 }), roughness: .95 });
  const woodMat = mat("#7b6a52", { map: textures.wood({ base: "#7b6a52", dark: "#5c4d3a", light: "#9a876c", rx: 1, ry: 1 }), roughness: .9 });
  const counterMat = mat("#d7d2c7", { map: textures.stone({ photo: "stonefloor", base: "#d7d2c7", dark: "#b3aea2", light: "#efebe0", rx: 2, ry: 1 }), roughness: .4 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e7e0d2", dark: "#c2b9a7", light: "#f6f0e4", rx: 4, ry: 3 }), roughness: .5 });
  const domaMat = mat("#ffffff", { map: textures.stone({ photo: "doma", base: "#7e6a52", dark: "#5d4d3a", light: "#9c866a", rx: 4, ry: 3 }), roughness: .98 });
  const waterMat = mat("#eaf3f2", { map: textures.water({ base: "#5f9ea1", light: "#c6ecea", dark: "#3a7478", rx: 2, ry: 2 }), roughness: .1, metalness: .15 });
  const mirrorMat = mat("#d7e5e8", { roughness: .06, metalness: .9 });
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
  box(2.2, .04, 8.1, gravelMat, -4.4, .014, 6.65, { cast: false });
  box(22, .04, 2.2, gravelMat, 0, .012, 11.8, { cast: false });
  box(2.2, .11, .9, stoneMat, -4.12, .055, 3.08, { cast: false });
  box(1.3, .07, .62, stoneMat, -4.12, .05, 2.15, { cast: false });
  for (let i = 0; i < 8; i++) sphere(.42, stoneMat, 3.3 + i * .82, .22, 4.25, { sx: 1.15, sy: .68, sz: .9, seg: 9, cast: false });
  for (let i = 0; i < 5; i++) box(.1, 1.04, .1, midWood, 10.8, .5, 2 + i * 2, { cast: false });
  box(.07, .09, 8, midWood, 10.8, .84, 6, { cast: false });
  box(.07, .09, 8, midWood, 10.8, .46, 6, { cast: false });

  const leafMats = [
    mat("#4d7447", { map: textures.grass({ photo: "leaves", base: "#4d7447", dark: "#355a32", light: "#6f9668", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#5c844e", { map: textures.grass({ photo: "leaves", base: "#5c844e", dark: "#42693a", light: "#7fa96f", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#6d9255", { map: textures.grass({ photo: "leaves", base: "#6d9255", dark: "#4f7340", light: "#90b574", rx: 2, ry: 2 }), roughness: .95 })
  ];
  const trunkMat = mat("#5d4736", { map: textures.wood({ photo: "bark", base: "#5d4736", dark: "#3b2c20", light: "#7c6149", rx: 1, ry: 2 }), roughness: .92 });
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
  box(.9, 1.3, .08, darkWood, -8.35, 1.2, -2.455);
  box(.6, .52, .08, mat("#b9cdd6", { roughness: .25, metalness: .2 }), -9.4, 1.95, -2.455, { cast: false });
  box(1.05, .09, .13, darkWood, -8.35, 1.9, -2.43);
  box(.96, .05, .12, midWood, -8.35, 1.87, -2.43, { cast: false });

  /* garden lantern (open firebox) and stepping stones by the veranda */
  cyl(.24, .3, .2, 10, stoneMat, 4.4, .1, 4.9);
  cyl(.1, .13, .8, 8, stoneMat, 4.4, .58, 4.9);
  box(.36, .07, .36, stoneMat, 4.4, 1.0, 4.9);
  [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => box(.05, .3, .05, stoneMat, 4.4 + dx, 1.18, 4.9 + dz, { cast: false }));
  sphere(.075, basic("#ffe5b0"), 4.4, 1.18, 4.9, { seg: 10, cast: false });
  rbox(.52, .08, .52, .03, stoneMat, 4.4, 1.37, 4.9);
  rbox(.34, .07, .34, .03, stoneMat, 4.4, 1.44, 4.9);
  sphere(.075, stoneMat, 4.4, 1.52, 4.9, { seg: 8, cast: false });
  [[3.45, 4.45, .2], [5.05, 4.35, .17], [4.15, 5.5, .15], [3.2, 5.2, .12]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .5, z, { sx: 1.25, sy: .62, sz: 1, seg: 8, cast: false }));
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
  /* ceilings (bottom 2.715 m, clear of the wall plates) */
  box(2.49, .06, 6.42, ceilWood, -3.895, 2.745, -.71, { cast: false });
  box(3.4, .06, 6.42, ceilWood, -.85, 2.745, -.71, { cast: false });
  box(2.6, .06, 2.98, ceilWood, 2.25, 2.745, -2.44, { cast: false });
  box(2.6, .06, 3.38, ceilWood, 2.25, 2.745, .84, { cast: false });
  box(1.49, .06, 6.42, ceilWood, 4.395, 2.745, -.71, { cast: false });
  /* main gable roof with dark kawara tiles */
  box(11.9, .17, 4.55, roofMat, 0, 3.63, 1.25, { rx: .421 });
  box(11.9, .17, 4.55, roofMat, 0, 3.63, -2.65, { rx: -.421 });
  cyl(.16, .16, 12.0, 10, ridgeMat, 0, 4.55, -.7, { rz: M / 2 });
  [-5.95, 5.95].forEach(x => box(.34, .42, .65, ridgeMat, x, 4.64, -.7));
  [-5.88, 5.88].forEach(x => cyl(.07, .07, .62, 8, ridgeMat, x, 4.59, -.7, { rz: M / 2 }));
  box(12.0, .13, .14, darkWood, 0, 2.7, 3.26);
  box(12.0, .13, .14, darkWood, 0, 2.7, -4.66);
  for (let i = 0; i < 18; i++) {
    const rx = -4.4 + i * .52;
    box(.07, .09, 1.05, midWood, rx, 2.63, 2.95, { rx: .421, cast: false });
    box(.07, .09, 1.05, midWood, rx, 2.63, -4.3, { rx: -.421, cast: false });
  }
  box(11.92, .09, .11, ink, 0, 2.6, 3.4, { cast: false });
  box(11.92, .09, .11, ink, 0, 2.6, -4.78, { cast: false });
  [[5.86, 3.4], [-5.86, 3.4], [5.86, -4.78], [-5.86, -4.78]].forEach(([x, z]) => cyl(.045, .045, 2.58, 8, ink, x, 1.31, z, { cast: false }));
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
  box(6.32, .07, .12, darkWood, .5, .265, 3.92);
  box(1.3, .09, .42, stoneMat, .5, .045, 4.06, { cast: false });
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
  /* parked sliding front door at the doma entry: timber stiles/rails with one glass plane */
  box(.08, 2.06, .06, darkWood, -4.12, 1.08, 2.58);
  box(.08, 2.06, .06, darkWood, -3.4, 1.08, 2.58);
  box(.72, .12, .06, darkWood, -3.76, 2.05, 2.58);
  box(.72, .12, .06, darkWood, -3.76, .11, 2.58);
  box(.72, .05, .05, darkWood, -3.76, 1.06, 2.58);
  plane(.64, 1.82, glassMat, -3.76, 1.08, 2.58, { cast: false });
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
  /* parked sliding doors (timber stile/rail frame + one glass plane) and hall door */
  box(.05, 2.0, .08, darkWood, .84, 1.04, 1.19);
  box(.05, 2.0, .08, darkWood, .84, 1.04, 1.91);
  box(.05, .12, .64, darkWood, .84, 1.98, 1.55);
  box(.05, .12, .64, darkWood, .84, .1, 1.55);
  plane(.68, 1.76, glassMat, .84, 1.04, 1.55, { ry: M / 2, cast: false });
  box(.05, 2.0, .08, darkWood, .84, 1.04, -2.3);
  box(.05, 2.0, .08, darkWood, .84, 1.04, -1.6);
  box(.05, .12, .62, darkWood, .84, 1.98, -1.95);
  box(.05, .12, .62, darkWood, .84, .1, -1.95);
  plane(.62, 1.76, glassMat, .84, 1.04, -1.95, { ry: M / 2, cast: false });
  box(.08, 2.02, .06, darkWood, 1.71, 1.04, -.92);
  box(.08, 2.02, .06, darkWood, 2.15, 1.04, -.92);
  box(.36, .12, .06, darkWood, 1.93, 1.99, -.92);
  box(.36, .12, .06, darkWood, 1.93, .1, -.92);
  plane(.36, 1.8, glassMat, 1.93, 1.04, -.92, { cast: false });
  rbox(.82, 2.02, .06, .02, midWood, 4.4, 1.04, .86);
  box(.06, .16, .14, ink, 4.05, 1.02, .82);

  /* ---------- doma: earth floor, tools, baskets and firewood ---------- */
  box(.34, .72, 1.15, midWood, -4.92, .42, 1.35);
  for (let i = 0; i < 3; i++) box(.36, .035, 1.1, darkWood, -4.91, .25 + i * .2, 1.35, { cast: false });
  [[1.05, .1], [1.45, -.08], [1.82, .18]].forEach(([z, ry]) => { box(.2, .09, .38, ink, -4.62, .12, z, { ry }); box(.19, .05, .2, midWood, -4.62, .16, z, { ry }); });
  rbox(.52, .4, .34, .04, midWood, -4.42, .2, .35);
  rbox(.56, .05, .38, .015, darkWood, -4.42, .42, .35);
  cyl(.05, .05, 1.55, 6, midWood, -5.05, 1.0, -.15, { rz: .06 });
  box(.34, .04, .2, ink, -5.0, .42, .06, { ry: .18 });
  cyl(.05, .05, 1.5, 6, midWood, -5.02, .98, -.72, { rz: -.05 });
  box(.3, .04, .22, ink, -4.99, .4, -.6, { ry: -.2 });
  [[-4.65, -1.2, .26], [-4.12, -1.35, .22], [-4.42, -2.05, .3]].forEach(([x, z, s]) => {
    cyl(s * .82, s, s * .72, 12, straw, x, .04 + s * .36, z);
    cyl(s * .78, s * .78, .03, 12, midWood, x, .05 + s * .72, z, { cast: false });
  });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) cyl(.065, .065, .7, 7, midWood, -4.5, .09 + r * .13, -3.55 + c * .145, { rz: M / 2 });
  box(1.35, .06, .32, midWood, -3.42, 1.46, -3.78);
  [[-3.95, 1.76, .16, ceramic], [-3.42, 1.73, .13, white], [-2.95, 1.74, .14, mat("#a7603f", { map: textures.stone({ photo: "stonefloor", base: "#a7603f", dark: "#7e4429", light: "#c4805c", rx: 1, ry: 1 }), roughness: .4 })]].forEach(([x, y, r, m]) => {
    cyl(r * .8, r, r * 1.8, 12, m, x, y, -3.78);
  });
  box(1.35, .06, .32, midWood, -3.42, .72, -3.78);
  box(.56, .4, .38, midWood, -3.72, .22, -3.64);
  rbox(.46, .32, .34, .03, woodMat, -3.0, .18, -3.58);
  cyl(.03, .03, .86, 6, ink, -3.72, 2.29, .6);
  cyl(.16, .07, .15, 14, white, -3.72, 2.13, .6, { cast: false });
  sphere(.065, basic("#ffe5b8"), -3.72, 2.06, .6, { seg: 10, cast: false });

  /* ---------- living room: tatami, irori-style hearth, table and alcove ---------- */
  rbox(1.22, .09, 1.22, .03, darkWood, -.9, .065, -.9);
  box(.96, .04, .96, mat("#a8a39a", { map: textures.stone({ photo: "ash", base: "#a8a39a", dark: "#7d786f", light: "#cbc6bc", rx: 2, ry: 2 }), roughness: .96 }), -.9, .105, -.9, { cast: false });
  [[-.9, -.9, .15], [-1.05, -.74, .1], [-.72, -1.02, .11], [-1.0, -1.05, .08]].forEach(([x, z, r]) => rbox(r, .035, r, .012, mat("#3b3834", { map: textures.stone({ photo: "ash", base: "#3b3834", dark: "#1c1a18", light: "#5c5854", rx: 1, ry: 1 }), roughness: .8 }), x, .13, z, { ry: x * 2 }));
  box(.16, .03, .16, mat("#d2572e", { roughness: .6, emissive: "#ff6a26", emissiveIntensity: 1.1 }), -.86, .135, -.94, { cast: false });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cyl(.055, .055, .7, 7, trunkMat, -2.42 + c * .11, .07 + r * .1, -1.6, { rx: M / 2, cast: false });
  cyl(.12, .16, .22, 14, ink, -.9, .32, -.9);
  sphere(.15, ink, -.9, .45, -.9, { sy: .6, seg: 14 });
  cyl(.035, .035, .06, 10, ink, -.9, .54, -.9);
  cyl(.045, .045, 1.25, 8, darkWood, -.9, 2.1, -.9);
  cyl(.014, .014, .62, 6, ink, -.9, 1.22, -.9);
  cyl(.03, .05, .13, 8, ink, -.9, .9, -.9);
  /* low table and tea set */
  rbox(.98, .07, .68, .025, midWood, -1.6, .415, .5);
  rbox(.86, .07, .56, .015, darkWood, -1.6, .372, .5, { cast: false });
  [[-2.02, .2], [-1.18, .2], [-2.02, .8], [-1.18, .8]].forEach(([x, z]) => rbox(.07, .355, .07, .015, darkWood, x, .1975, z));
  rbox(.42, .03, .26, .02, darkWood, -1.6, .465, .5);
  sphere(.075, ceramic, -1.69, .54, .5, { sy: .86, seg: 10 });
  cyl(.025, .03, .07, 8, ceramic, -1.52, .53, .42);
  cyl(.025, .03, .07, 8, ceramic, -1.48, .53, .58);
  rbox(.55, .07, .55, .04, rust, -2.2, .065, .5);
  rbox(.55, .07, .55, .04, indigo, -1.0, .065, .5);
  /* tansu chest, alcove, scroll and vase */
  rbox(1.22, .13, .52, .025, midWood, -1.78, .085, -3.68);
  plane(.52, 1.25, scrollMat, -1.78, 1.58, -3.925);
  cyl(.022, .022, .62, 6, darkWood, -1.78, 2.22, -3.9, { rz: M / 2, cast: false });
  cyl(.022, .022, .62, 6, darkWood, -1.78, .94, -3.9, { rz: M / 2, cast: false });
  cyl(.09, .12, .32, 12, ceramic, -1.95, 1.24, -3.66);
  cyl(.02, .03, .55, 6, darkWood, -1.92, 1.62, -3.66, { rz: -.16 });
  sphere(.07, leafMats[1], -1.82, 1.88, -3.66, { seg: 8, cast: false });
  sphere(.06, fruitMat, -1.76, 1.79, -3.65, { seg: 7, cast: false });
  rbox(.42, .9, .9, .03, darkWood, .55, .46, -3.18);
  rbox(.44, .05, .94, .012, midWood, .55, .935, -3.18, { cast: false });
  for (let i = 0; i < 3; i++) {
    box(.03, .22, .76, midWood, .32, .2 + i * .29, -3.18, { cast: false });
    box(.03, .035, .16, ink, .305, .2 + i * .29, -3.18, { cast: false });
  }
  sphere(.16, basic("#ffe6bb"), -.9, 2.2, -.9, { seg: 12, cast: false });

  /* ---------- kitchen: counter with toe kick, sink, stove, hood, shelves and fridge ---------- */
  rbox(1.9, .78, .56, .02, white, 2.025, .43, -3.6);
  box(1.84, .09, .42, ink, 2.025, .065, -3.64, { cast: false });
  rbox(1.92, .05, .64, .012, counterMat, 2.01, .865, -3.58);
  [1.31, 1.75, 2.19, 2.63].forEach(x => rbox(.41, .66, .03, .01, white, x, .46, -3.315, { cast: false }));
  [1.47, 1.91, 2.35, 2.79].forEach(x => cyl(.018, .018, .2, 6, steel, x, .64, -3.285));
  box(.52, .025, .38, steel, 1.55, .9, -3.58, { cast: false });
  box(.4, .02, .28, mat("#7f8b8d", { roughness: .4, metalness: .4 }), 1.55, .895, -3.58, { cast: false });
  cyl(.022, .022, .26, 8, steel, 1.55, 1.03, -3.82);
  box(.045, .04, .26, steel, 1.55, 1.16, -3.7);
  box(.6, .025, .42, ink, 2.64, .915, -3.58, { cast: false });
  cyl(.11, .11, .02, 14, steel, 2.48, .94, -3.58);
  cyl(.11, .11, .02, 14, steel, 2.8, .94, -3.58);
  cyl(.15, .16, .17, 14, ceramic, 2.48, 1.025, -3.58);
  cyl(.13, .13, .015, 14, ink, 2.48, 1.12, -3.58, { cast: false });
  rbox(.66, .1, .44, .02, steel, 2.64, 1.72, -3.7, { cast: false });
  rbox(.18, .92, .16, .02, steel, 2.64, 2.2, -3.86, { cast: false });
  rbox(.46, .42, .025, .008, bathTile, 2.95, 1.12, -3.9, { cast: false });
  rbox(.56, 1.52, .58, .03, white, 3.25, .8, -3.52);
  rbox(.26, .68, .03, .012, white, 3.11, 1.12, -3.21, { cast: false });
  rbox(.26, .66, .03, .012, white, 3.39, 1.11, -3.21, { cast: false });
  box(.025, .3, .025, steel, 3.2, 1.14, -3.18, { cast: false });
  box(.025, .3, .025, steel, 3.3, 1.13, -3.18, { cast: false });
  rbox(1.08, .05, .3, .012, midWood, 1.85, 1.95, -3.77);
  for (let i = 0; i < 4; i++) cyl(.115, .115, .02, 14, white, 1.45 + i * .14, 2.08, -3.82, { rx: M / 2 });
  cyl(.085, .075, .24, 12, mat("#a85c3f", { roughness: .6 }), 2.12, 2.09, -3.78);
  cyl(.065, .06, .18, 12, ceramic, 2.32, 2.06, -3.76);
  rbox(.5, .05, .28, .012, midWood, 2.98, 1.83, -3.78);
  cyl(.07, .06, .19, 12, mat("#d6c49d", { roughness: .7 }), 2.86, 1.96, -3.78);
  cyl(.07, .06, .16, 12, ceramic, 3.05, 1.94, -3.78);
  rbox(1.0, .06, .62, .022, floorWood, 2.35, .84, -2.35);
  rbox(.88, .07, .5, .015, darkWood, 2.35, .795, -2.35, { cast: false });
  [[1.9, -2.62], [2.8, -2.62], [1.9, -2.08], [2.8, -2.08]].forEach(([x, z]) => rbox(.07, .75, .07, .015, darkWood, x, .395, z));
  cyl(.17, .11, .11, 14, ceramic, 2.2, .93, -2.35);
  [[2.12, .99, -2.3], [2.24, 1.0, -2.41], [2.28, .99, -2.29], [2.16, 1.0, -2.42]].forEach(([x, y, z]) => sphere(.055, fruitMat, x, y, z, { seg: 8, cast: false }));
  cyl(.025, .025, .92, 6, ink, 2.25, 2.26, -2.4);
  cyl(.17, .07, .16, 14, white, 2.25, 2.2, -2.4, { cast: false });
  sphere(.07, basic("#ffe5b8"), 2.25, 2.12, -2.4, { seg: 10, cast: false });

  /* ---------- tatami guest room: low table, cushions, futon and scroll ---------- */
  rbox(.95, .07, .65, .025, midWood, 2.25, .415, .55);
  rbox(.83, .07, .53, .015, darkWood, 2.25, .372, .55, { cast: false });
  [[1.83, .3], [2.67, .3], [1.83, .8], [2.67, .8]].forEach(([x, z]) => rbox(.07, .355, .07, .015, darkWood, x, .1975, z));
  rbox(.42, .03, .28, .02, darkWood, 2.25, .465, .55);
  sphere(.07, ceramic, 2.34, .54, .55, { sy: .86, seg: 10 });
  cyl(.024, .028, .065, 8, ceramic, 2.16, .53, .47);
  cyl(.024, .028, .065, 8, ceramic, 2.14, .53, .63);
  rbox(.55, .07, .55, .04, indigo, 1.52, .065, .55);
  rbox(.55, .07, .55, .04, rust, 2.96, .065, .55);
  rbox(.86, .14, .62, .05, indigo, 3.02, .09, 1.7);
  rbox(.82, .1, .58, .04, white, 3.02, .21, 1.7);
  rbox(.34, .08, .22, .03, rust, 3.02, .3, 1.58);
  rbox(.34, .82, .92, .025, darkWood, 3.36, .43, -.15);
  rbox(.38, .04, .96, .012, midWood, 3.36, .86, -.15, { cast: false });
  [.55, .22].forEach(y => box(.03, .27, .74, midWood, 3.19, y, -.15, { cast: false }));
  [.55, .22].forEach(y => box(.035, .035, .18, ink, 3.17, y, -.15, { cast: false }));
  plane(.52, .92, scrollMat, 2.88, 1.62, -.83);
  cyl(.022, .022, .58, 6, darkWood, 2.88, 2.1, -.8, { rz: M / 2, cast: false });
  cyl(.022, .022, .58, 6, darkWood, 2.88, 1.14, -.8, { rz: M / 2, cast: false });
  cyl(.022, .022, .78, 6, ink, 2.25, 2.34, .85);
  cyl(.17, .075, .16, 14, white, 2.25, 2.24, .85, { cast: false });
  sphere(.07, basic("#ffe6bb"), 2.25, 2.17, .85, { seg: 10, cast: false });

  /* ---------- bath: tiled walls, open cedar tub with water, stool, mirror and shelf ---------- */
  box(1.34, 2.24, .03, bathTile, 4.4, 1.22, -3.92, { cast: false });
  box(.03, 2.24, 1.5, bathTile, 5.13, 1.22, -3.2, { cast: false });
  box(1.34, 2.24, .025, bathTile, 4.4, 1.22, -2.4725, { cast: false });
  rbox(1.10, .10, .72, .03, midWood, 4.5, .08, -3.35);
  rbox(1.15, .60, .06, .02, midWood, 4.5, .42, -3.71);
  rbox(1.15, .60, .06, .02, midWood, 4.5, .42, -2.99);
  rbox(.06, .60, .66, .02, midWood, 3.955, .42, -3.35);
  rbox(.06, .60, .66, .02, midWood, 5.045, .42, -3.35);
  rbox(1.24, .05, .08, .015, darkWood, 4.5, .72, -3.73);
  rbox(1.24, .05, .08, .015, darkWood, 4.5, .72, -2.97);
  rbox(.08, .05, .68, .015, darkWood, 3.92, .72, -3.35);
  rbox(.08, .05, .68, .015, darkWood, 5.08, .72, -3.35);
  [.36, .58].forEach(y => {
    rbox(1.2, .04, .02, .008, ink, 4.5, y, -3.752, { cast: false });
    rbox(1.2, .04, .02, .008, ink, 4.5, y, -2.948, { cast: false });
    rbox(.02, .04, .784, .008, ink, 3.912, y, -3.35, { cast: false });
    rbox(.02, .04, .784, .008, ink, 5.088, y, -3.35, { cast: false });
  });
  plane(1.0, .64, waterMat, 4.5, .56, -3.35, { rx: -M / 2, cast: false });
  rbox(.36, .3, .24, .03, midWood, 4.08, .17, -2.78);
  rbox(.3, .025, .2, .008, midWood, 4.08, .33, -2.78, { cast: false });
  cyl(.1, .085, .2, 12, mat("#d4c5a5", { map: textures.wood({ base: "#d4c5a5", dark: "#b09d7c", light: "#e9dcc0", rx: 1, ry: 1 }), roughness: .85 }), 3.8, .125, -2.6);
  box(.04, .04, .22, steel, 3.96, 1.05, -2.54);
  box(.05, .05, .12, steel, 3.96, 1.14, -2.58);
  box(.44, .58, .012, mirrorMat, 3.95, 1.58, -2.494, { cast: false });
  box(.52, .05, .032, darkWood, 3.95, 1.895, -2.497, { cast: false });
  box(.52, .05, .032, darkWood, 3.95, 1.265, -2.497, { cast: false });
  box(.05, .58, .032, darkWood, 3.715, 1.58, -2.497, { cast: false });
  box(.05, .58, .032, darkWood, 4.185, 1.58, -2.497, { cast: false });
  rbox(.16, .05, .7, .012, midWood, 5.04, 1.27, -3.2);
  [[5.0, 1.395, -3.42, .045, "#c7d4cc"], [5.02, 1.395, -3.22, .04, "#d4b58d"], [5.0, 1.395, -3.0, .05, "#9eb0bd"]].forEach(([x, y, z, r, col]) => {
    cyl(r, r, .2, 10, mat(col, { map: textures.plaster({ base: col, seed: 4, rx: 1, ry: 1 }), roughness: .4 }), x, y, z);
  });
  cyl(.02, .02, .75, 6, ink, 4.4, 2.36, -3.3);
  cyl(.15, .065, .14, 14, white, 4.4, 2.05, -3.3, { cast: false });
  sphere(.065, basic("#ffe5b8"), 4.4, 1.98, -3.3, { seg: 10, cast: false });

  /* ---------- hall: washing machine, basket, shelf and runner ---------- */
  rbox(.6, .86, .6, .05, white, 4.82, .46, -1.3);
  cyl(.21, .21, .03, 16, ink, 4.505, .52, -1.3, { rz: M / 2 });
  cyl(.15, .15, .035, 16, basic("#bcd1d6"), 4.495, .52, -1.3, { rz: M / 2 });
  rbox(.29, .05, 1.5, .012, midWood, 5.04, 1.7, -.95);
  [[4.98, 1.86, -.6, white], [4.97, 1.86, -.35, indigo], [4.99, 1.86, -.1, woodMat]].forEach(([x, y, z, m]) => {
    rbox(.22, .26, .2, .02, m, x, y, z, { cast: false });
  });
  cyl(.24, .2, .38, 12, straw, 4.25, .22, .4);
  rbox(.38, .12, .32, .04, white, 4.25, .43, .4);
  rbox(.7, .025, 1.6, .008, mat("#8e6b4e", { map: textures.fabric({ photo: "fabric", base: "#8e6b4e", dark: "#6a4e37", light: "#ad8763", rx: 2, ry: 4 }), roughness: .95 }), 4.4, .035, -1.2, { cast: false });

  /* ---------- light and subtle movement ---------- */
  light.point("#ffd8a6", .55, -3.6, 2.12, .5, { distance: 8, decay: 1.3 });
  light.point("#ffd8a6", .6, -.62, 2.12, -.62, { distance: 8, decay: 1.3 });
  light.point("#ffe2bd", .42, 2.25, 2.1, -2.4, { distance: 6.5, decay: 1.3 });
  light.point("#ffe7c8", .32, 4.4, 2.1, -3.1, { distance: 5.5, decay: 1.3 });

  const steam = [];
  if (!reduce) {
    for (let i = 0; i < 4; i++) {
      const sp = sphere(.09, basic("#fff2dd", { transparent: true, opacity: 0, depthWrite: false }), -.9, .82, -.9, { seg: 8, cast: false, receive: false });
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
      { key: "Arrival", title: "An orchard farmhouse in Ukiha", text: "This tiled farmhouse sits among fruit trees in the Chikugo hills, with a wide veranda facing the morning sun.", eye: V(-8.8, 1.85, 7.4), look: V(.2, 1.7, .4), hold: 3.4 },
      { key: "Doma", title: "Doma: earth floor and timber", text: "A wide packed-earth doma runs along the west side, holding boots, baskets and firewood beneath the old posts and beams.", eye: V(-3.95, 1.58, 1.55), look: V(-3.5, .85, -.4), hold: 3.1, travel: 4.6 },
      { key: "Hearth", title: "Living room around the hearth", text: "Tatami softens the main room, where a sunken irori hearth hangs with an iron kettle and a low table waits nearby.", eye: V(.25, 1.62, 1.65), look: V(-.9, .45, -.9), hold: 3.1, travel: 4.2 },
      { key: "Kitchen", title: "A kitchen rebuilt for daily use", text: "The kitchen pairs a new counter and sink with open shelves, a gas stove and a window looking out to the orchard.", eye: V(1.35, 1.62, -1.35), look: V(2.75, 1.15, -3.45), hold: 3.0, travel: 4.4, via: [V(.35, 1.6, .55), V(.94, 1.6, -1.55), V(1.15, 1.6, -1.45)] },
      { key: "Tatami", title: "A second tatami room for guests", text: "Shoji screens open this quiet guest room to the garden, with a low table, cushions and folded bedding stored along the wall.", eye: V(1.4, 1.58, 1.45), look: V(2.85, 1.05, .15), hold: 3.1, travel: 4.0 },
      { key: "Bath", title: "Cedar bath and warm water", text: "A deep cedar soaking tub fills the tiled bath, beside a washing stool, a low shelf and a frosted window for morning light.", eye: V(4.25, 1.6, -2.78), look: V(4.55, .82, -3.45), hold: 3.1, travel: 4.8, via: [V(1.45, 1.58, -1.2), V(2.6, 1.58, -1.85), V(3.64, 1.58, -1.85), V(4.35, 1.58, -2.0), V(4.35, 1.58, -2.5)] }
    ]
  };
};
