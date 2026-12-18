/* Tsuwano, Shimane — invented 1948 sample townhouse beside a carp stream (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["tsuwano"] = function (ctx) {
  const { V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and light: clear late afternoon in the Tsuwano hills */
  sky("#8fb6d2", "#d9e3de", "#ece2cc", { fog: "#dfe4dc", fogNear: 26, fogFar: 98 });
  light.hemi("#d6e8f4", "#786552", 0.54);
  light.dir("#ffe3bd", 1.9, -9.6, 10.6, 8.4, { tx: 0, ty: 0.6, tz: 0.2, size: 15, map: 1024 });

  /* Palette and shared surfaces */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 5, rx: 3, ry: 1 }), roughness: .93 });
  const inPlaster = mat("#ece3d2", { map: textures.plaster({ base: "#ece3d2", seed: 9, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4c3929", { map: textures.wood({ photo: "wood", base: "#4c3929", dark: "#30241a", light: "#68503b", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#856044", { map: textures.wood({ photo: "wood", base: "#856044", dark: "#604431", light: "#a47c5c", planks: 5, rx: 2, ry: 1 }), roughness: .76 });
  const floorWood = mat("#b58757", { map: textures.wood({ photo: "plank", base: "#b58757", dark: "#8c6542", light: "#d0a575", planks: 8, rx: 6, ry: 4, seed: 4 }), roughness: .64 });
  const ceilingMat = mat("#947353", { map: textures.wood({ photo: "plank", base: "#947353", dark: "#6d533c", light: "#ad8d6b", planks: 8, rx: 5, ry: 4 }), roughness: .86 });
  const roofTile = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#46525e", dark: "#2b343d", light: "#6b7884", rx: 6, ry: 4 }), roughness: .76 });
  const ridgeMat = mat("#303943", { map: textures.tile({ photo: "kawara", base: "#303943", dark: "#1f2630", light: "#49545f", rx: 4, ry: 2 }), roughness: .6 });
  const stoneMat = mat("#8f8c82", { map: textures.stone({ photo: "stonefloor", base: "#8f8c82", dark: "#66645d", light: "#adaa9e", rx: 4, ry: 4 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ photo: "grass", base: "#7c9156", dark: "#5d7242", light: "#98ad6c", rx: 18, ry: 18, seed: 6 }), roughness: .96 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ photo: "gravel", base: "#b9b1a1", dark: "#948c7d", light: "#d3ccbd", rx: 8, ry: 2 }), roughness: .95 });
  const laneMat = mat("#a8a59c", { map: textures.stone({ photo: "stonefloor", base: "#a8a59c", dark: "#85837b", light: "#c2beb3", rx: 8, ry: 2 }), roughness: .9 });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#d4cab4", dark: "#a3967b", light: "#ece4d2", rx: 4, ry: 4 }), roughness: .72 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e6decc", dark: "#b9ae97", light: "#f5efe2", rx: 4, ry: 3 }), roughness: .52 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f2e4", frame: "#5c4130" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .18, side: "double" });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#b3ab7b", dark: "#77734d" }), roughness: .95 });
  const indigo = mat("#34445d", { map: textures.fabric({ base: "#34445d", dark: "#232f42", light: "#4c5f7c", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 3, ry: 3 }), roughness: .93 });
  const ceramic = mat("#3b4c45", { map: textures.stone({ photo: "stonefloor", base: "#3b4c45", dark: "#2a3832", light: "#51655d", rx: 1, ry: 1 }), roughness: .35 });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 1, ry: 1 }), roughness: .55 });
  const steel = mat("#b3bbbd", { map: textures.stone({ photo: "metal", base: "#b3bbbd", dark: "#8e9698", light: "#d8dedf", rx: 1, ry: 1 }), roughness: .34, metalness: .62 });
  const ink = mat("#2b2d2f", { map: textures.gravel({ photo: "metal", base: "#2b2d2f", dark: "#191b1c", light: "#474b4e", rx: 2, ry: 1 }), roughness: .55, metalness: .25 });
  const frostedMat = basic("#e4eef0");
  const fridgeMat = mat("#f1f0ec", { map: textures.plaster({ base: "#f1f0ec", rx: 2, ry: 2 }), roughness: .38, metalness: .12 });
  const towelMat = mat("#e7e0d2", { map: textures.fabric({ base: "#e7e0d2", dark: "#c7bfae", light: "#f7f2e6", rx: 3, ry: 2 }), roughness: .9 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- lane, carp stream and footbridge ---------- */
  plane(84, 76, grassMat, 0, -.05, -10, { rx: -M / 2, cast: false });
  plane(46, 2.3, laneMat, 0, -.014, 4.62, { rx: -M / 2, cast: false });
  box(46, .1, .14, stoneMat, 0, .015, 3.5, { cast: false });
  box(46, .1, .14, stoneMat, 0, .015, 5.76, { cast: false });
  box(46, .62, .32, stoneMat, 0, -.33, 6.0, { cast: false });
  box(46, .62, .32, stoneMat, 0, -.33, 9.06, { cast: false });
  const waterTex = textures.water({ base: "#3b6666", light: "#7fa6a0", dark: "#224347", rx: 6, ry: 2, seed: 4 });
  const waterMat = mat("#9db8af", { map: waterTex, roughness: .16, metalness: .18 });
  plane(44, 2.95, waterMat, 0, -.46, 7.53, { rx: -M / 2, cast: false });
  [[-2.1, 6.55], [-1.8, 7.5], [-2.05, 8.4]].forEach(([x, z]) => box(.95, .13, .64, stoneMat, x, -.25, z, { cast: false }));
  const bridgeWood = mat("#8b6a4a", { map: textures.wood({ photo: "plank", base: "#8b6a4a", dark: "#654a33", light: "#a88662", planks: 5, rx: 2, ry: 3 }), roughness: .8 });
  box(1.6, .1, 3.65, bridgeWood, -5.9, -.03, 7.53);
  [-6.68, -5.12].forEach(x => {
    [5.82, 7.53, 9.24].forEach(z => box(.08, .9, .08, darkWood, x, .42, z));
    box(.07, .07, 3.55, darkWood, x, .86, 7.53);
  });
  box(1.6, .12, .18, stoneMat, -5.9, -.22, 6.0, { cast: false });
  box(1.6, .12, .18, stoneMat, -5.9, -.22, 9.06, { cast: false });

  /* carp drifting in the stream */
  const koi = [];
  function addKoi(x, z, color, sc, phase, dir) {
    const body = sphere(.15, mat(color, { roughness: .45 }), x, -.43, z, { sx: 1.7 * sc, sy: .42 * sc, sz: .58 * sc, seg: 10, cast: false, receive: false });
    const tail = sphere(.075, mat(color, { roughness: .45 }), x - dir * .27 * sc, -.43, z, { sx: 1.1 * sc, sy: .3 * sc, sz: .75 * sc, seg: 8, cast: false, receive: false });
    koi.push({ body, tail, x, z, phase, dir, range: .9 + (koi.length % 3) * .25 });
  }
  addKoi(-.8, 6.9, "#e3812f", 1.0, 0.2, 1);
  addKoi(.6, 7.7, "#f4e8d6", .9, 1.4, -1);
  addKoi(1.9, 7.1, "#d95a2c", 1.15, 2.6, 1);
  addKoi(-2.7, 8.1, "#f2e9d9", .85, 3.1, 1);
  addKoi(-.4, 8.4, "#2f3235", .95, 4.0, -1);
  addKoi(2.8, 8.2, "#e69a45", .8, 5.2, -1);
  addKoi(-4.5, 7.1, "#d96435", .9, 1.9, 1);

  /* ---------- hills, trees and neighbours ---------- */
  const hillMat = mat("#53735a", { map: textures.grass({ photo: "leaves", base: "#53735a", dark: "#3d5a45", light: "#6f8d70", rx: 8, ry: 6 }), roughness: .96 });
  sphere(22, hillMat, -18, 5.0, -34, { sx: 1.3, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(24, mat("#4b6c58", { map: textures.grass({ photo: "leaves", base: "#4b6c58", dark: "#375344", light: "#678b73", rx: 8, ry: 6 }), roughness: .96 }), 8, 4.2, -40, { sx: 1.35, sy: .42, sz: .82, seg: 20, cast: false, receive: false });
  sphere(20, mat("#5d7c60", { map: textures.grass({ photo: "leaves", base: "#5d7c60", dark: "#45624b", light: "#7a9a7d", rx: 8, ry: 6 }), roughness: .96 }), 27, 3.8, -28, { sx: 1.1, sy: .42, sz: .7, seg: 18, cast: false, receive: false });
  const treeMats = [mat("#40664d", { map: textures.grass({ photo: "leaves", base: "#40664d", dark: "#2f4f3b", light: "#5f8369", rx: 3, ry: 2 }), roughness: .95 }), mat("#4c7757", { map: textures.grass({ photo: "leaves", base: "#4c7757", dark: "#396043", light: "#6c9676", rx: 3, ry: 2 }), roughness: .95 }), mat("#355846", { map: textures.grass({ photo: "leaves", base: "#355846", dark: "#264435", light: "#517c64", rx: 3, ry: 2 }), roughness: .95 })];
  function cedar(x, z, h, tone) {
    cyl(.09, .13, h * .42, 7, darkWood, x, h * .21, z, { cast: false, receive: false });
    const m = treeMats[tone % 3], rad = h * .19;
    for (let k = 0; k < 4; k++) cyl(0, rad * (1 - k * .21), h * (.30 - k * .035), 9, m, x, h * (.40 + k * .16), z, { cast: false, receive: false });
    cyl(.02, rad * .26, h * .16, 9, m, x, h * .9, z, { cast: false, receive: false });
  }
  [[-13.5, -7, 6.2, 0], [-9.2, -12.5, 7.0, 1], [-2.5, -15, 6.4, 2], [5.5, -14.5, 7.2, 0], [12.5, -10, 6.6, 1], [17, -5, 5.8, 2], [-17, -1, 5.6, 1], [15.5, 3, 5.2, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  /* red maple by the stream */
  cyl(.11, .16, 2.4, 8, darkWood, 6.4, 1.2, 7.0, { cast: false });
  [[0, 2.85, 0, 1.25, "#c24a2c"], [-.7, 2.6, .25, .95, "#d86b32"], [.65, 2.65, -.2, 1.0, "#b63f2b"], [.1, 3.35, .35, .9, "#d98a3d"], [-.2, 2.55, -.55, .85, "#cf5c2e"]].forEach(([dx, y, dz, r, c]) => sphere(r, mat(c, { roughness: .9 }), 6.4 + dx, y, 7.0 + dz, { sy: .72, seg: 10, cast: false, receive: false }));

  function neighbour(x, z, w, h, d, body, roofC) {
    const nRoof = mat(roofC, { map: textures.tile({ photo: "kawara", base: roofC, dark: "#252c33", light: "#77828c", rx: 4, ry: 3 }), roughness: .82 });
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(Math.abs(x) + Math.abs(z)) }), roughness: .93 }), x, h / 2 - .02, z);
    box(w + .7, .24, d + .7, nRoof, x, h + .08, z);
    box(w + .5, .16, d + .5, nRoof, x, h - .02, z);
    box(w * .78, .09, .1, darkWood, x, h * .52, z + d / 2 + .05, { cast: false });
    [-w * .3, 0, w * .3].forEach(dx => box(.1, h * .85, .12, darkWood, x + dx, h * .43, z + d / 2 + .05, { cast: false }));
    box(w * .34, .8, .05, basic("#dfe7e8"), x - w * .18, h * .62, z + d / 2 + .07, { cast: false });
  }
  neighbour(-12.4, -.6, 5.8, 3.3, 6.0, "#e9dfcc", "#4b5560");
  neighbour(12.6, .2, 5.6, 3.0, 6.2, "#e4dccb", "#525c66");
  neighbour(-1.5, -10.4, 6.8, 3.2, 5.2, "#ece3d1", "#48525c");
  box(5.8, 2.2, .55, extPlaster, -1.5, 1.1, 9.85, { cast: false });
  box(5.95, .2, .72, roofTile, -1.5, 2.28, 9.85, { cast: false });
  box(6.6, 2.2, .45, extPlaster, 13.5, 1.1, 9.7, { cast: false });
  box(6.8, .2, .62, roofTile, 13.5, 2.28, 9.7, { cast: false });

  /* plaster boundary walls along the lane and utility pole */
  [[-7.65, .4, 8.8], [7.75, .4, 8.8]].forEach(([x, z, len]) => {
    box(.2, 1.78, len, extPlaster, x, .89, z);
    box(.34, .13, len + .28, roofTile, x, 1.84, z);
  });
  cyl(.1, .13, 7.2, 8, mat("#a5a29a", { map: textures.stone({ photo: "stonefloor", base: "#a5a29a", dark: "#85827a", light: "#c0bdb4", rx: 2, ry: 4 }), roughness: .95 }), 7.1, 3.6, 5.25);
  const poleArm = mat("#8d8a83", { map: textures.stone({ photo: "stonefloor", base: "#8d8a83", dark: "#6f6c66", light: "#a8a59d", rx: 2, ry: 1 }), roughness: .9 });
  box(1.25, .08, .08, poleArm, 7.1, 6.45, 5.25);
  box(1.1, .07, .07, poleArm, 7.1, 6.05, 5.25);
  [6.4, 6.06].forEach((y, i) => {
    box(22, .016, .016, ink, 7.1, y, 5.25, { cast: false });
    box(16, .014, .014, ink, -2.8, y - .08 * (i + 1), 5.25 + .07 * (i + 1), { cast: false, ry: .05 });
  });

  /* stone lantern, post box and entrance plants */
  function pottedPlant(x, z, s) {
    cyl(.16 * s, .12 * s, .3 * s, 10, ceramic, x, .15 * s, z);
    cyl(.03 * s, .04 * s, .55 * s, 6, darkWood, x, .52 * s, z, { cast: false });
    [[0, .95, 0, .34, "#4c7044"], [-.22, .8, .08, .25, "#597d4c"], [.2, .82, -.12, .24, "#42653e"]].forEach(([dx, y, dz, r, c]) => sphere(r * s, mat(c, { map: textures.grass({ photo: "leaves", base: c, dark: "#2f4f33", light: "#6d9462", rx: 1, ry: 1 }), roughness: .93 }), x + dx * s, y * s, z + dz * s, { sy: .85, seg: 8, cast: false }));
  }
  pottedPlant(-2.85, 4.05, 1.0);
  pottedPlant(-2.15, 4.12, .8);
  pottedPlant(5.1, 3.98, .9);
  [[-6.55, 4.15, -.42, 0, .1, 0], [6.45, 4.2, 0, .09, .1, 0], [6.45, 4.2, -.4, 0, .1, 0]].forEach(([x, y, z, rx, ry, rz]) => {
    box(.26, .1, .26, stoneMat, x, .05, 4.05 + z);
    box(.22, .1, .22, stoneMat, x, .15, 4.05 + z, { rx, ry, rz });
  });
  const postMetal = mat("#3f4a52", { map: textures.stone({ photo: "metal", base: "#3f4a52", dark: "#2e373e", light: "#5a6a74", rx: 2, ry: 2 }), roughness: .55, metalness: .35 });
  box(.42, .5, .3, postMetal, 6.9, .28, 3.95);
  box(.46, .06, .34, mat("#2e363c", { map: textures.stone({ photo: "metal", base: "#2e363c", dark: "#20272b", light: "#47535a", rx: 2, ry: 2 }), roughness: .5, metalness: .35 }), 6.9, .55, 3.95);
  /* open stone lantern beside the entrance path */
  cyl(.28, .32, .14, 10, stoneMat, -1.15, .07, 4.02);
  cyl(.09, .11, .62, 10, stoneMat, -1.15, .45, 4.02);
  box(.42, .06, .42, stoneMat, -1.15, .79, 4.02);
  [[-1.32, 3.85], [-.98, 3.85], [-1.32, 4.19], [-.98, 4.19]].forEach(([x, z]) => box(.055, .3, .055, stoneMat, x, .97, z));
  sphere(.075, basic("#fff2cc"), -1.15, .97, 4.02, { cast: false, seg: 8 });
  rbox(.56, .09, .56, .04, stoneMat, -1.15, 1.17, 4.02);
  sphere(.07, stoneMat, -1.15, 1.27, 4.02, { sy: 1.1, seg: 8 });

  /* ---------- roof, gables and outer shell ---------- */
  box(12.9, .17, 4.45, roofTile, 0, 3.55, 1.85, { rx: .31 });
  box(12.9, .17, 4.45, roofTile, 0, 3.55, -2.05, { rx: -.31 });
  box(13.08, .26, .44, ridgeMat, 0, 4.25, -0.1);
  [-6.46, 6.46].forEach(x => cyl(.2, .2, .52, 10, ridgeMat, x, 4.25, -0.1, { rz: M / 2 }));
  [3.95, -4.15].forEach((z, i) => box(12.95, .14, .16, darkWood, 0, 2.89, z, { rx: i ? -.31 : .31, cast: false }));
  const gableRows = [[5.8, 2.84], [4.5, 3.12], [3.2, 3.4], [1.9, 3.68], [.8, 3.96]];
  [-5.6, 5.6].forEach(x => {
    gableRows.forEach(([w, y]) => box(.14, .28, w, extPlaster, x, y, -0.1, { cast: false }));
    box(.11, .17, 4.48, darkWood, x * 1.006, 3.45, 1.85, { rx: .31, cast: false });
    box(.11, .17, 4.48, darkWood, x * 1.006, 3.45, -2.05, { rx: -.31, cast: false });
  });
  /* eave rafters, fascia boards, gutters and downpipes */
  for (let i = 0; i < 9; i++) {
    const rafterX = -5.2 + i * 1.3;
    box(.07, .07, .62, darkWood, rafterX, 2.78, 3.62, { rx: .31, cast: false, receive: false });
    box(.07, .07, .62, darkWood, rafterX, 2.78, -3.82, { rx: -.31, cast: false, receive: false });
  }
  const gutterMat = mat("#5b646c", { map: textures.stone({ photo: "metal", base: "#5b646c", dark: "#434b52", light: "#7d8890", rx: 8, ry: 1 }), roughness: .45, metalness: .55 });
  box(13.0, .1, .14, darkWood, 0, 2.84, 3.98, { cast: false });
  box(13.0, .1, .14, darkWood, 0, 2.84, -4.18, { cast: false });
  box(13.1, .075, .13, gutterMat, 0, 2.77, 4.1, { cast: false });
  box(13.1, .075, .13, gutterMat, 0, 2.77, -4.3, { cast: false });
  [-5.42, 5.42].forEach(x => {
    cyl(.05, .05, 2.8, 8, gutterMat, x, 1.36, 4.1, { cast: false });
    cyl(.05, .05, 2.8, 8, gutterMat, x, 1.36, -4.3, { cast: false });
  });

  const ET = .14;
  /* front wall (z = 3.4): genkan door and two shoji window bays */
  wallX(-5.67, -4.45, 3.4, 0, 2.7, ET);
  wallX(-4.45, -3.25, 3.4, 2.12, 2.7, ET);
  wallX(-3.25, -2.92, 3.4, 0, 2.7, ET);
  wallX(-2.92, -0.08, 3.4, 0, .55, ET);
  wallX(-2.92, -0.08, 3.4, 2.35, 2.7, ET);
  wallX(-.08, 1.55, 3.4, 0, 2.7, ET);
  wallX(1.55, 5.05, 3.4, 0, .55, ET);
  wallX(1.55, 5.05, 3.4, 2.35, 2.7, ET);
  wallX(5.05, 5.67, 3.4, 0, 2.7, ET);
  /* side and back walls plus base slab */
  wallZ(-3.53, 3.33, -5.6, 0, 2.7, ET);
  wallZ(-3.53, 3.33, 5.6, 0, 2.7, ET);
  wallX(-5.67, 5.67, -3.6, 0, 2.7, ET);
  box(11.5, .2, 7.3, mat("#8d8a82", { map: textures.stone({ photo: "stonefloor", base: "#8d8a82", dark: "#6d6a63", light: "#a9a69c", rx: 4, ry: 3 }), roughness: .9 }), 0, -.1, -.1);
  box(1.4, .16, .58, stoneMat, -3.85, .07, 3.8, { cast: false });

  /* shoji screens on the front windows and sliding door */
  [-2.21, -.79].forEach(x => box(1.38, 1.8, .045, shojiMat, x, 1.45, 3.34, { cast: false, receive: false }));
  [2.43, 4.17].forEach(x => box(1.7, 1.8, .045, shojiMat, x, 1.45, 3.34, { cast: false, receive: false }));
  [-2.92, -1.5, -.08, 1.55, 3.3, 5.05].forEach(x => box(.07, 1.86, .09, darkWood, x, 1.45, 3.37, { cast: false }));
  box(2.9, .07, .1, darkWood, -1.5, .57, 3.37, { cast: false });
  box(3.56, .07, .1, darkWood, 3.3, .57, 3.37, { cast: false });
  const doorMat = mat("#5b4635", { map: textures.wood({ base: "#5b4635", dark: "#3d2e22", light: "#735a45", planks: 4, rx: 1, ry: 2 }), roughness: .74 });
  box(.6, 2.02, .055, doorMat, -4.15, 1.03, 3.3);
  box(1.26, .1, .12, darkWood, -3.85, 2.12, 3.36, { cast: false });
  [-4.45, -3.25].forEach(x => box(.1, 2.16, .16, darkWood, x, 1.08, 3.38, { cast: false }));
  box(.05, .34, .04, darkWood, -3.87, 1.05, 3.34, { cast: false });
  /* window sills on the front shoji bays */
  [-2.21, -.79].forEach(x => box(1.42, .05, .15, darkWood, x, .53, 3.45, { cast: false }));
  [2.43, 4.17].forEach(x => box(1.74, .05, .15, darkWood, x, .53, 3.45, { cast: false }));

  /* interior floors */
  plane(11.0, 6.86, floorWood, 0, .012, -.08, { rx: -M / 2, cast: false });
  plane(2.74, 2.08, genkanTile, -4.2, .02, 2.3, { rx: -M / 2, cast: false });
  plane(3.95, 4.02, tatamiMat, 3.55, .027, 1.22, { rx: -M / 2, cast: false });
  plane(4.5, 2.55, bathTile, 3.3, .022, -2.25, { rx: -M / 2, cast: false });
  box(.52, .11, 1.95, midWood, -2.82, .055, 2.3);
  box(.07, .06, 1.95, darkWood, -2.56, .06, 2.3, { cast: false });

  /* interior partitions: living / formal room and service rooms */
  wallZ(-.9, .5, 1.4, 0, 2.7, .1, inPlaster);
  box(.1, .55, 1.9, inPlaster, 1.4, 2.425, 1.45);
  wallZ(2.4, 3.33, 1.4, 0, 2.7, .1, inPlaster);
  [.5, 2.4].forEach(z => box(.14, 2.18, .12, darkWood, 1.4, 1.09, z, { cast: false }));
  wallX(-5.53, -1.7, -.9, 0, 2.7, .1, inPlaster);
  box(1.2, .6, .1, inPlaster, -1.1, 2.4, -.9);
  wallX(-.5, 2.7, -.9, 0, 2.7, .1, inPlaster);
  box(1.0, .6, .1, inPlaster, 3.2, 2.4, -.9);
  wallX(3.7, 5.53, -.9, 0, 2.7, .1, inPlaster);
  [-1.7, -.5, 2.7, 3.7].forEach(x => box(.13, 2.16, .13, darkWood, x, 1.08, -.9, { cast: false }));
  wallZ(-3.53, -.9, .75, 0, 2.7, .1, inPlaster);
  /* wainscot boards and timber trim */
  box(2.84, .09, .08, darkWood, -1.5, .59, 3.31, { cast: false });
  box(3.5, .09, .08, darkWood, 3.3, .59, 3.31, { cast: false });
  box(.05, .92, 1.32, midWood, 1.47, .47, -.14, { cast: false });
  box(.05, .92, 1.0, midWood, -.96, .47, -.95, { cast: false });
  box(2.84, .1, .11, darkWood, -1.5, 2.36, 3.31, { cast: false });
  box(3.5, .1, .11, darkWood, 3.3, 2.36, 3.31, { cast: false });

  /* ---------- genkan ---------- */
  rbox(.44, .95, 1.15, .03, midWood, -5.26, .5, 2.22);
  box(.5, .055, 1.22, darkWood, -5.24, 1.0, 2.22);
  [1.82, 2.22, 2.62].forEach(z => {
    box(.02, .008, .92, mat("#403225", { map: textures.wood({ photo: "wood", base: "#403225", dark: "#2c2219", light: "#5b4938", planks: 2, rx: 1, ry: 1 }), roughness: .8 }), -5.035, .62, z - .2, { cast: false });
    box(.04, .035, .12, steel, -5.02, .64, z, { cast: false });
  });
  cyl(.13, .11, .46, 10, ceramic, -5.14, .25, 3.15);
  cyl(.018, .018, .84, 6, darkWood, -5.12, .64, 3.15, { rz: .06 });
  box(.45, .05, .05, darkWood, -5.42, 1.72, 1.78, { cast: false });
  box(.09, .75, .38, indigo, -5.44, 1.4, 1.78, { cast: false });
  box(.24, .05, .44, darkWood, -4.02, .04, 2.75, { cast: false });
  box(.24, .05, .44, darkWood, -3.62, .04, 2.75, { cast: false });
  box(.22, .1, .1, indigo, -4.02, .07, 2.9, { cast: false });
  box(.22, .1, .1, indigo, -3.62, .07, 2.9, { cast: false });
  const slipperMat = mat("#7a5a44", { map: textures.wood({ photo: "wood", base: "#7a5a44", dark: "#5a4030", light: "#96745b", planks: 2, rx: 1, ry: 1 }), roughness: .85 });
  rbox(.34, .05, .26, .02, slipperMat, -3.0, .12, 2.0);
  rbox(.34, .05, .26, .02, slipperMat, -3.0, .12, 2.38);

  /* ---------- living room ---------- */
  const inkTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#f4ecd8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(74,78,72,.55)"; g.beginPath(); g.moveTo(6, h * .64); g.lineTo(w * .34, h * .4); g.lineTo(w * .56, h * .56); g.lineTo(w * .8, h * .34); g.lineTo(w - 6, h * .58); g.lineTo(w - 6, h * .7); g.lineTo(6, h * .7); g.fill();
    g.strokeStyle = "rgba(55,58,54,.75)"; g.lineWidth = 2; g.beginPath(); g.moveTo(w * .42, h * .74); g.lineTo(w * .42, h * .88); g.stroke();
    g.fillStyle = "#b5432d"; g.fillRect(w * .68, h * .76, 8, 8);
  }, { wrap: false });
  const artPaper = mat("#f3ead6", { map: inkTex, roughness: .9, side: "double" });
  rbox(1.5, .08, .85, .022, midWood, -.65, .45, 1.05);
  box(1.3, .06, .05, darkWood, -.65, .38, .66, { cast: false });
  box(1.3, .06, .05, darkWood, -.65, .38, 1.44, { cast: false });
  box(.05, .06, .68, darkWood, -1.36, .38, 1.05, { cast: false });
  box(.05, .06, .68, darkWood, .06, .38, 1.05, { cast: false });
  [[-1.25, .74], [-.05, .74], [-1.25, 1.36], [-.05, 1.36]].forEach(([x, z]) => box(.08, .4, .08, darkWood, x, .2, z));
  rbox(.58, .07, .58, .03, indigo, -.65, .048, 1.92);
  rbox(.58, .07, .58, .03, ochre, .5, .048, 1.0);
  rbox(.58, .07, .58, .03, indigo, -1.48, .048, 1.05);
  box(.5, .022, .34, darkWood, -.44, .508, 1.04, { cast: false });
  sphere(.105, ceramic, -.85, .58, 1.0, { sy: .78, seg: 12 });
  cyl(.018, .028, .17, 6, ceramic, -.74, .62, 1.0, { rz: -.9, cast: false });
  cyl(.052, .042, .085, 10, white, -.38, .56, 1.12);
  cyl(.052, .042, .085, 10, white, -.5, .56, .95);
  rbox(.52, 1.02, 1.52, .03, darkWood, -5.2, .53, .25);
  box(.56, .05, 1.6, midWood, -5.19, 1.065, .25);
  [[.35, .05], [.35, .45], [.71, .05], [.71, .45], [.9, .05], [.9, .45]].forEach(([y, z]) => box(.04, .035, .12, steel, -4.925, y, z, { cast: false }));
  plane(.48, 1.08, artPaper, .45, 1.6, -.833, { cast: false, receive: false });
  box(.54, .04, .05, darkWood, .45, 2.15, -.825, { cast: false });
  box(.54, .04, .05, darkWood, .45, 1.05, -.825, { cast: false });
  box(.34, .04, .34, darkWood, -2.45, .03, -.25);
  [[-2.59, -.39], [-2.31, -.39], [-2.59, -.11], [-2.31, -.11]].forEach(([x, z]) => box(.028, .58, .028, darkWood, x, .31, z));
  box(.24, .46, .24, basic("#ffe8b8"), -2.45, .34, -.25, { cast: false });
  box(.34, .04, .34, darkWood, -2.45, .62, -.25);
  pottedPlant(-2.55, .7, .85);

  /* ---------- formal tatami room ---------- */
  box(.65, .15, 2.45, darkWood, 5.24, .075, .85);
  box(.6, .025, 2.35, mat("#6f4e35", { map: textures.wood({ base: "#6f4e35", dark: "#4d3524", light: "#8d6a4d", planks: 3, rx: 1, ry: 2 }), roughness: .45 }), 5.23, .16, .85);
  box(.1, 2.22, .1, darkWood, 4.9, 1.11, -.32);
  box(.1, 2.22, .1, darkWood, 4.9, 1.11, 2.04);
  box(.08, .16, 2.45, darkWood, 4.9, 2.2, .85);
  plane(.5, 1.25, artPaper, 5.512, 1.58, .85, { ry: -M / 2, cast: false, receive: false });
  box(.05, .04, .56, darkWood, 5.5, 2.19, .85, { cast: false });
  box(.05, .04, .56, darkWood, 5.5, .97, .85, { cast: false });
  box(.34, .26, .34, darkWood, 5.15, .3, 1.65);
  cyl(.07, .09, .26, 10, ceramic, 5.15, .56, 1.65);
  cyl(.014, .014, .62, 6, darkWood, 5.15, .96, 1.65, { rz: .22, cast: false });
  [[5.02, 1.24, 1.62, "#e7b4b0"], [5.28, 1.3, 1.68, "#f0c9c4"], [5.12, 1.36, 1.58, "#d99897"]].forEach(([x, y, z, c]) => sphere(.06, mat(c, { roughness: .85 }), x, y, z, { seg: 8, cast: false }));
  rbox(1.25, .07, .78, .022, darkWood, 2.95, .43, 1.35);
  box(1.05, .05, .045, darkWood, 2.95, .365, .99, { cast: false });
  box(1.05, .05, .045, darkWood, 2.95, .365, 1.71, { cast: false });
  [[2.43, 1.08], [3.47, 1.08], [2.43, 1.62], [3.47, 1.62]].forEach(([x, z]) => box(.07, .38, .07, darkWood, x, .2, z));
  box(.36, .02, .26, midWood, 2.95, .475, 1.35, { cast: false });
  cyl(.045, .04, .075, 10, white, 2.82, .52, 1.3);
  cyl(.045, .04, .075, 10, white, 3.08, .52, 1.42);
  rbox(.56, .07, .56, .03, ochre, 2.95, .048, 2.15);
  const tatamiEdge = mat("#4d5a4f", { map: textures.fabric({ base: "#4d5a4f", dark: "#39443b", light: "#63705f", rx: 3, ry: 1 }), roughness: .9 });
  box(3.9, .012, .05, tatamiEdge, 3.55, .038, .82, { cast: false });
  box(.05, .012, 2.1, tatamiEdge, 2.15, .038, 1.72, { cast: false });
  pottedPlant(4.92, 3.0, .7);

  /* ---------- kitchen ---------- */
  const kitchenCab = mat("#e5decd", { map: textures.plaster({ base: "#e5decd", rx: 2, ry: 1 }), roughness: .55 });
  const cabinetGap = mat("#b1a793", { map: textures.wood({ photo: "plank", base: "#b1a793", dark: "#8e8574", light: "#cbc2b0", planks: 2, rx: 1, ry: 1 }), roughness: .65 });
  box(3.15, .82, .58, kitchenCab, -2.9, .42, -3.26);
  box(3.24, .06, .64, mat("#cfc8ba", { map: textures.stone({ base: "#cfc8ba", dark: "#b2ac9f", light: "#e4ded2", rx: 2, ry: 1 }), roughness: .6 }), -2.9, .86, -3.25);
  [-4.475, -3.845, -3.215, -2.585, -1.955, -1.325].forEach(x => box(.025, .68, .03, cabinetGap, x, .44, -2.958, { cast: false }));
  [-4.16, -3.53, -2.9, -2.27, -1.64].forEach(x => box(.1, .03, .03, steel, x, .64, -2.945, { cast: false }));
  box(.56, .03, .42, steel, -3.55, .888, -3.26);
  box(.46, .012, .32, mat("#6c7477", { map: textures.stone({ photo: "metal", base: "#6c7477", dark: "#535b5e", light: "#8f9a9d", rx: 2, ry: 1 }), roughness: .42, metalness: .35 }), -3.55, .906, -3.26, { cast: false });
  cyl(.022, .022, .3, 8, steel, -3.55, 1.04, -3.44);
  box(.05, .04, .25, steel, -3.55, 1.18, -3.34, { cast: false });
  box(.62, .03, .5, mat("#33383b", { map: textures.stone({ photo: "metal", base: "#33383b", dark: "#222629", light: "#4c5458", rx: 2, ry: 1 }), roughness: .5, metalness: .3 }), -2.05, .895, -3.26);
  [-2.22, -1.88].forEach(x => cyl(.085, .085, .015, 14, ink, x, .918, -3.26, { cast: false }));
  cyl(.11, .1, .16, 12, steel, -2.22, .99, -3.26);
  cyl(.115, .115, .02, 12, ink, -2.22, 1.08, -3.26, { cast: false });
  sphere(.025, steel, -2.22, 1.11, -3.26);
  box(1.25, .08, .09, darkWood, -3.55, 2.13, -3.5, { cast: false });
  box(1.25, .08, .09, darkWood, -3.55, 1.31, -3.5, { cast: false });
  [-4.175, -2.925].forEach(x => box(.08, .9, .09, darkWood, x, 1.72, -3.5, { cast: false }));
  box(1.15, .72, .03, frostedMat, -3.55, 1.72, -3.49, { cast: false });
  box(.045, .78, .07, darkWood, -3.55, 1.72, -3.48, { cast: false });
  box(1.16, .045, .07, darkWood, -3.55, 1.72, -3.48, { cast: false });
  box(.72, .16, .46, steel, -2.05, 2.02, -3.33);
  box(.32, .62, .24, steel, -2.05, 2.36, -3.44);
  box(.85, .5, .3, kitchenCab, -.35, 1.95, -3.43);
  box(.04, .03, .12, steel, -.35, 1.86, -3.27, { cast: false });
  box(.85, .04, .26, midWood, -.35, 1.45, -3.44);
  [[-.62, .16, white], [-.38, .19, ochre], [-.12, .14, ceramic]].forEach(([x, h, m]) => cyl(.07, .065, h, 10, m, x, 1.47 + h / 2, -3.44));
  rbox(.64, 1.68, .68, .05, fridgeMat, -5.08, .86, -3.05);
  rbox(.62, .77, .035, .02, fridgeMat, -5.08, 1.27, -2.695);
  rbox(.62, .77, .035, .02, fridgeMat, -5.08, .47, -2.695);
  box(.52, .025, .03, steel, -5.08, .95, -2.675, { cast: false });
  box(.035, .45, .04, steel, -4.86, 1.18, -2.662, { cast: false });
  box(1.15, .07, .72, midWood, -3.0, .83, -1.75);
  [[-3.52, -2.05], [-2.48, -2.05], [-3.52, -1.45], [-2.48, -1.45]].forEach(([x, z]) => box(.07, .78, .07, darkWood, x, .4, z));
  box(.42, .03, .28, mat("#c9a472", { map: textures.wood({ photo: "table", base: "#c9a472", dark: "#a58456", light: "#e0c091", rx: 1, ry: 1 }), roughness: .7 }), -3.2, .88, -1.72, { cast: false });
  cyl(.14, .1, .09, 12, ceramic, -2.68, .91, -1.72);
  sphere(.06, mat("#4c7446", { roughness: .85 }), -2.68, .975, -1.72, { sy: .8, seg: 8 });
  cyl(.012, .012, .5, 6, ink, -2.9, 2.4, -2.0, { cast: false });
  cyl(.12, .28, .22, 16, mat("#3d4c48", { map: textures.stone({ photo: "metal", base: "#3d4c48", dark: "#2a3633", light: "#596b66", rx: 1, ry: 1 }), roughness: .5, metalness: .3 }), -2.9, 2.05, -2.0, { cast: false });
  sphere(.065, basic("#fff0cc"), -2.9, 1.98, -2.0, { cast: false });

  /* ---------- rebuilt bath ---------- */
  box(4.4, 1.25, .03, bathTile, 3.3, .63, -3.51, { cast: false });
  box(.03, 1.25, 2.5, bathTile, 5.51, .63, -2.25, { cast: false });
  box(.03, 1.2, 1.3, bathTile, .82, .6, -2.95, { cast: false });
  const tubMat = mat("#eae6dd", { map: textures.plaster({ base: "#eae6dd", rx: 2, ry: 1 }), roughness: .38 });
  box(1.7, .62, 1.05, tubMat, 4.58, .31, -2.92);
  [[4.58, .64, -2.42, 1.78, .09], [4.58, .64, -3.42, 1.78, .09]].forEach(([x, y, z, w, d]) => box(w, .07, d, tubMat, x, y, z));
  [3.76, 5.4].forEach(x => box(.09, .07, 1.1, tubMat, x, .64, -2.92));
  const bathWaterMat = mat("#9db8af", { map: textures.water({ base: "#4b7370", light: "#9ab9b2", dark: "#2c4b4d", rx: 2, ry: 1, seed: 2 }), roughness: .18, metalness: .12 });
  plane(1.46, .82, bathWaterMat, 4.58, .635, -2.92, { rx: -M / 2, cast: false });
  cyl(.022, .022, .26, 8, steel, 4.58, 1.0, -3.48);
  box(.05, .04, .22, steel, 4.58, 1.1, -3.36, { cast: false });
  sphere(.035, steel, 4.3, 1.1, -3.47);
  rbox(.42, .06, .3, .02, midWood, 2.65, .2, -2.6);
  [[2.48, -2.72], [2.82, -2.72], [2.48, -2.48], [2.82, -2.48]].forEach(([x, z]) => box(.05, .18, .05, darkWood, x, .1, z));
  cyl(.16, .13, .22, 12, midWood, 2.2, .215, -2.9);
  cyl(.014, .014, .4, 6, midWood, 2.24, .38, -2.9, { rz: 1.2, cast: false });
  sphere(.055, white, 2.42, .46, -2.9, { sy: .45, seg: 8 });
  box(.62, .82, .05, darkWood, 2.55, 1.55, -3.465, { cast: false });
  box(.52, .72, .02, basic("#d7e5e8"), 2.55, 1.55, -3.428, { cast: false });
  rbox(.62, .025, .42, .01, towelMat, 3.2, .045, -2.35);
  box(1.08, .08, .09, darkWood, 4.58, 2.26, -3.49, { cast: false });
  box(1.08, .08, .09, darkWood, 4.58, 1.58, -3.49, { cast: false });
  [4.04, 5.12].forEach(x => box(.08, .68, .09, darkWood, x, 1.92, -3.49, { cast: false }));
  box(1.0, .58, .03, frostedMat, 4.58, 1.92, -3.47, { cast: false });
  box(.04, .64, .06, darkWood, 4.58, 1.92, -3.46, { cast: false });
  cyl(.025, .025, .8, 8, steel, 5.46, 1.5, -1.72, { rx: M / 2 });
  box(.04, .5, .34, towelMat, 5.42, 1.24, -1.72, { cast: false });
  box(.55, .035, .2, midWood, 1.25, 1.15, -3.45, { cast: false });
  [[1.08, .13, white], [1.25, .16, mat("#6d8c7a", { map: textures.stone({ photo: "stonefloor", base: "#6d8c7a", dark: "#4f6a5b", light: "#8fb0a0", rx: 1, ry: 1 }), roughness: .4 })], [1.42, .11, ochre]].forEach(([x, h, m]) => cyl(.045, .04, h, 8, m, x, 1.17 + h / 2, -3.45));
  rbox(.42, .34, .34, .04, ochre, 4.95, .18, -1.25);

  /* ---------- ceiling, beams, lights and entrance noren ---------- */
  box(11.0, .05, 6.8, ceilingMat, 0, 2.66, -.07, { cast: false, receive: false });
  [-2.2, -.9, .35, 1.6, 2.85].forEach(z => box(11.05, .15, .17, darkWood, 0, 2.57, z, { cast: false }));
  [-2.4, 3.1].forEach(x => box(.17, .15, 6.86, darkWood, x, 2.57, -.08, { cast: false }));
  [[-5.47, 3.27], [5.47, 3.27], [-5.47, -3.47], [5.47, -3.47]].forEach(([x, z]) => box(.17, 2.56, .17, darkWood, x, 1.28, z, { cast: false }));
  const noren = [];
  [-4.13, -3.86, -3.59].forEach((x, i) => {
    const p = box(.24, .7, .028, indigo, x, 1.66, 3.56, { cast: false, receive: false });
    noren.push({ m: p, ph: i * .9 });
  });
  cyl(.022, .022, 1.26, 8, darkWood, -3.86, 2.04, 3.56, { rz: M / 2, cast: false });

  const livingLamp = light.point("#ffd9ae", .6, -.7, 2.3, 1.15, { distance: 9, decay: 1.3 });
  const kitchenLamp = light.point("#ffe4c0", .5, -2.85, 2.05, -2.2, { distance: 7.5, decay: 1.35 });
  const bathLamp = light.point("#fff0d8", .42, 3.3, 2.1, -2.15, { distance: 6.5, decay: 1.4 });
  const tatamiLamp = light.point("#ffdbb2", .42, 3.4, 2.28, 1.15, { distance: 8, decay: 1.4 });

  for (let i = 0; i < koi.length; i++) {
    const k = koi[i];
    k.offX = k.tail.position.x - k.x;
    k.offZ = k.tail.position.z - k.z;
  }
  ctx.onFrame((now, time, dt) => {
    if (reduce) return;
    const t = time;
    waterTex.offset.x = (waterTex.offset.x + dt * .012) % 1;
    if (bathWaterMat.map) bathWaterMat.map.offset.x = Math.sin(t * .25) * .02;
    for (let i = 0; i < koi.length; i++) {
      const k = koi[i];
      const x = k.x + Math.sin(t * .22 + k.phase) * k.range;
      const z = k.z + Math.cos(t * .17 + k.phase * 1.3) * .16;
      k.body.position.x = x; k.body.position.z = z;
      k.tail.position.x = x + k.offX; k.tail.position.z = z + k.offZ;
      k.tail.rotation.y = Math.sin(t * 3.2 + k.phase) * .35;
    }
    for (let i = 0; i < noren.length; i++) {
      const n = noren[i];
      n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .045 + Math.sin(t * 2.2 + n.ph * .7) * .018;
    }
    livingLamp.intensity = .6;
    kitchenLamp.intensity = .5;
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Stream", title: "A tiled townhouse beside the carp stream",
        text: "This Tsuwano townhouse sits behind a low plaster wall, with a carp stream and quiet lane at its front.",
        eye: V(-5.6, 1.82, 8.15), look: V(.2, 1.35, 1.3), hold: 3.4
      },
      {
        key: "Genkan", title: "Genkan with tile and a sliding door",
        text: "The genkan keeps its tiled floor, timber step and sliding front door, with a shoe cabinet beside the entry.",
        eye: V(-2.4, 1.58, 2.25), look: V(-4.25, 1.0, 2.7), hold: 3.1, travel: 4.9,
        via: [V(-5.55, 1.72, 6.2), V(-4.85, 1.68, 4.55), V(-3.55, 1.62, 3.35)]
      },
      {
        key: "Living", title: "Living room with a low table and tansu",
        text: "A low table and floor cushions sit beside an old tansu chest, while shoji screens filter afternoon light from the stream.",
        eye: V(.85, 1.56, 2.82), look: V(-1.9, .85, .25), hold: 3.1, travel: 4.1
      },
      {
        key: "Tatami", title: "Formal tatami room and alcove",
        text: "Tatami mats set the formal room apart, with a low table and a hanging scroll in the alcove beside the stream-facing shoji.",
        eye: V(1.95, 1.58, 2.78), look: V(4.15, .78, .8), hold: 3.1, travel: 4.2,
        via: [V(.95, 1.56, 1.75), V(1.45, 1.56, 1.45), V(1.75, 1.56, 2.25)]
      },
      {
        key: "Kitchen", title: "Kitchen with renewed counter and sink",
        text: "The renewed kitchen keeps a simple galley layout, with a stainless sink, two-burner stove, pale cabinets and a window over the counter.",
        eye: V(-1.1, 1.58, -1.6), look: V(-3.0, .95, -3.05), hold: 3.1, travel: 5.0,
        via: [V(1.7, 1.56, 1.45), V(.8, 1.56, .95), V(-.2, 1.56, .3), V(-1.0, 1.56, -.35), V(-1.1, 1.56, -.9)]
      },
      {
        key: "Bath", title: "Rebuilt bath with a deep tub",
        text: "Pale tile, a deep soaking tub and a wooden stool and bucket make up the rebuilt bath, lit by a frosted window.",
        eye: V(2.1, 1.56, -1.5), look: V(4.55, .62, -2.85), hold: 3.1, travel: 5.2,
        via: [V(-1.0, 1.56, -.65), V(-.3, 1.56, .25), V(1.0, 1.56, .9), V(2.1, 1.56, .5), V(3.2, 1.56, .1), V(3.2, 1.56, -.65), V(2.9, 1.56, -1.25)]
      }
    ]
  };
};
