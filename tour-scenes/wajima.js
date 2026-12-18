/* Wajima, Ishikawa — invented 1936 peninsula farmhouse with tiled roof and sea view.
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["wajima"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, sea light and peninsula hills ---------- */
  sky("#8eb9d2", "#d3e3e6", "#eef0e2", { fog: "#dbe6e4", fogNear: 34, fogFar: 120 });
  light.hemi("#d7e9f5", "#6f7058", 0.54);
  const sun = light.dir("#ffe6bc", 2.05, -8.5, 10.5, 9.0, { tx: 0, ty: .8, tz: 1.5, size: 16, map: 1024 });

  /* ---------- palette and procedural surfaces ---------- */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const inPlaster = mat("#eee5d3", { map: textures.plaster({ base: "#eee5d3", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const darkWood = mat("#4c3728", { map: textures.wood({ base: "#4c3728", dark: "#302216", light: "#674c37", planks: 4, rx: 2, ry: 1, seed: 3 }), roughness: .82 });
  const midWood = mat("#7a583e", { map: textures.wood({ base: "#7a583e", dark: "#583d2a", light: "#967355", planks: 5, rx: 2, ry: 1, seed: 5 }), roughness: .78 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#a37a53", dark: "#7d5a3c", light: "#c19a6e", planks: 8, rx: 4, ry: 2, seed: 9 }), roughness: .68 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#b98d61", dark: "#8f6845", light: "#d5ab7c", planks: 7, rx: 3, ry: 3, seed: 13 }), roughness: .66 });
  const ceilWood = mat("#ffffff", { map: textures.wood({ base: "#9a7655", dark: "#76583e", light: "#b89370", planks: 9, rx: 5, ry: 4, seed: 17 }), roughness: .86 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4c5761", dark: "#2c353d", light: "#73808b", rx: 7, ry: 3 }), roughness: .7 });
  const ridgeMat = mat("#39434c", { map: textures.stone({ photo: "metal", base: "#39434c", dark: "#252c33", light: "#55606a", rx: 4, ry: 1 }), roughness: .6, metalness: .35 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#928e84", dark: "#646159", light: "#b1ada1", rx: 2, ry: 2 }), roughness: .93 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#928e84", dark: "#646159", light: "#b1ada1", rx: 2, ry: 2 }), roughness: .93 });
  const pavingMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#a9a498", dark: "#807c72", light: "#c6c1b4", rx: 3, ry: 1 }), roughness: .9 });
  const barkMat = mat("#594534", { map: textures.wood({ photo: "bark", base: "#594534", dark: "#3b2c20", light: "#7a624c", rx: 1, ry: 2 }), roughness: .9 });
  const basketMat = mat("#b8996e", { map: textures.wood({ photo: "bamboo", base: "#b8996e", dark: "#8f7450", light: "#d2b487", rx: 1, ry: 3 }), roughness: .9 });
  const bambooMat = mat("#8f8755", { map: textures.wood({ photo: "bamboo", base: "#8f8755", dark: "#6c653c", light: "#b1a872", rx: 1, ry: 3 }), roughness: .9 });
  const hillMat = (c, s) => mat(c, { map: textures.grass({ photo: "leaves", base: c, dark: "#3d5644", light: "#7b9179", rx: 4, ry: 2, seed: s }), roughness: .97 });
  const ceramic = (c) => mat(c, { map: textures.stone({ photo: "stonefloor", base: c, dark: "#8a8375", light: "#f4f1e8", rx: 1, ry: 1 }), roughness: .45 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#708754", dark: "#4e663b", light: "#90a46a", rx: 10, ry: 7, seed: 4 }), roughness: .96 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bdb6a6", dark: "#958f82", light: "#dbd4c5", rx: 4, ry: 3 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 3, ry: 2, base: "#b2ab7c", dark: "#757250", seed: 8 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5a4231" }), roughness: .92, emissive: "#ffe9c4", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe4ea", { transparent: true, opacity: .22, depthWrite: false, side: "double" });
  const frostedGlass = basic("#e8f2f3", { transparent: true, opacity: .66, depthWrite: false, side: "double" });
  const bathTileMat = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#d9dccf", dark: "#aab0a0", light: "#eef0e4", rx: 4, ry: 3 }), roughness: .5 });
  const kitchenFloorMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#bfb7a5", dark: "#97907f", light: "#d8d1c2", rx: 4, ry: 3 }), roughness: .72 });
  const countryTileMat = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#e3e4d9", dark: "#b5b9a9", light: "#f3f4ea", rx: 2, ry: 2 }), roughness: .55 });
  const clothIndigo = mat("#34465d", { map: textures.fabric({ base: "#34465d", dark: "#243144", light: "#4b607c", rx: 3, ry: 3 }), roughness: .94 });
  const clothOchre = mat("#b28a4f", { map: textures.fabric({ base: "#b28a4f", dark: "#876531", light: "#cdac6e", rx: 3, ry: 3 }), roughness: .94 });
  const metal = mat("#a3abad", { map: textures.stone({ photo: "metal", base: "#a3abad", dark: "#7d8588", light: "#c9d0d2", rx: 2, ry: 2 }), roughness: .34, metalness: .62 });
  const steel = mat("#c6ccce", { map: textures.stone({ photo: "metal", base: "#c6ccce", dark: "#9da5a8", light: "#e8edee", rx: 3, ry: 1 }), roughness: .28, metalness: .7 });
  const white = mat("#f3f0e8", { map: textures.plaster({ base: "#f3f0e8", seed: 41, rx: 2, ry: 1 }), roughness: .55 });
  const ink = mat("#2b2d2f", { map: textures.stone({ photo: "metal", base: "#2b2d2f", dark: "#1a1c1e", light: "#45494c", rx: 2, ry: 2 }), roughness: .52, metalness: .25 });
  const lacquerBlack = mat("#211b19", { map: textures.wood({ photo: "lacquer", base: "#211b19", dark: "#0f0c0b", light: "#40352f", rx: 1, ry: 2 }), roughness: .24, metalness: .2 });
  const lacquerRed = mat("#9e3327", { map: textures.wood({ photo: "lacquer", base: "#9e3327", dark: "#6d1f18", light: "#c2503f", rx: 1, ry: 2 }), roughness: .26, metalness: .14 });
  const lacquerGold = mat("#b4914d", { map: textures.wood({ photo: "lacquer", base: "#b4914d", dark: "#7f6330", light: "#d6b573", rx: 1, ry: 2 }), roughness: .3, metalness: .46 });
  const tubWood = mat("#96734f", { map: textures.wood({ base: "#96734f", dark: "#6e5036", light: "#b38e66", planks: 7, rx: 2, ry: 1, seed: 19 }), roughness: .55 });
  const pineDark = mat("#35533c", { map: textures.grass({ photo: "leaves", base: "#35533c", dark: "#243b29", light: "#4f7356", rx: 2, ry: 2, seed: 3 }), roughness: .95 });
  const pineMid = mat("#44664a", { map: textures.grass({ photo: "leaves", base: "#44664a", dark: "#2f4c35", light: "#618a67", rx: 2, ry: 2, seed: 4 }), roughness: .94 });
  const shrubMat = mat("#536f46", { map: textures.grass({ photo: "leaves", base: "#536f46", dark: "#3a5430", light: "#71935e", rx: 2, ry: 2, seed: 5 }), roughness: .95 });
  const lampShade = mat("#f6e6c5", { map: textures.plaster({ base: "#f6e6c5", seed: 51, rx: 1, ry: 1 }), roughness: .8, emissive: "#ffd9ae", emissiveIntensity: .35, side: "double" });
  const waterTex = textures.water({ base: "#356472", light: "#93b5ba", dark: "#1d424f", rx: 9, ry: 4, seed: 6 });
  const seaMat = mat("#9fb9b8", { map: waterTex, roughness: .16, metalness: .2 });
  const bathWaterTex = textures.water({ base: "#5c8a8f", light: "#b7d6d3", dark: "#396067", rx: 2, ry: 1, seed: 12, }); 
  const bathWaterMat = mat("#a5c3c0", { map: bathWaterTex, roughness: .2, metalness: .1 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || inPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { cast: false, receive: true }); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || inPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { cast: false, receive: true }); }

  /* ---------- grounds: garden, lane, sea and distant headlands ---------- */
  plane(46, 24, grassMat, 0, -0.025, 6.2, { rx: -Math.PI / 2, cast: false, receive: true });
  box(46, .04, 2.2, gravelMat, 0, .015, -6.6, { cast: false, receive: true });
  plane(220, 72, seaMat, 0, -0.36, 53, { rx: -Math.PI / 2, cast: false, receive: false });
  box(64, .82, .62, stoneMat, 0, -0.24, 18.6, { cast: false, receive: false });
  box(64, .12, .78, pavingMat, 0, .21, 18.58, { cast: false, receive: false });
  /* distant headlands and an island across the bay */
  sphere(20, hillMat("#627b63", 1), -38, 0.1, 66, { sx: 1.45, sy: .28, sz: .8, seg: 20, cast: false, receive: false });
  sphere(24, hillMat("#5b735f", 2), 8, -0.1, 74, { sx: 1.5, sy: .24, sz: .8, seg: 20, cast: false, receive: false });
  sphere(18, hillMat("#678068", 3), 42, 0.2, 64, { sx: 1.3, sy: .32, sz: .85, seg: 20, cast: false, receive: false });
  sphere(7, hillMat("#58725d", 4), -12, -0.28, 50, { sx: 1.1, sy: .3, sz: .7, seg: 14, cast: false, receive: false });
  /* hills behind the house */
  sphere(26, hillMat("#59735c", 5), -24, 1.0, -45, { sx: 1.5, sy: .36, sz: .8, seg: 22, cast: false, receive: false });
  sphere(28, hillMat("#536c57", 6), 9, 1.6, -49, { sx: 1.55, sy: .42, sz: .8, seg: 22, cast: false, receive: false });
  sphere(24, hillMat("#607a62", 7), 37, 0.8, -45, { sx: 1.4, sy: .34, sz: .8, seg: 22, cast: false, receive: false });

  /* shoreline rocks and sea wall details */
  [[-9.4, 17.9, .8], [-6.2, 17.6, .55], [4.4, 17.8, .7], [8.3, 17.5, .9], [13.2, 18.0, .6], [-14.4, 18.0, .7]].forEach(([x, z, s], i) => {
    sphere(s, i % 2 ? stoneMat : rockMat, x, -.1, z, { sx: 1.3, sy: .55, sz: .9, seg: 9, cast: false, receive: false });
  });
  /* two small fishing boats on the bay */
  function boat(x, z, ry, hull) {
    box(2.7, .5, 1.0, hull, x, -.10, z, { ry, cast: false, receive: false });
    box(2.85, .12, 1.12, white, x, .13, z, { ry, cast: false, receive: false });
    box(.85, .58, .74, mat("#e9e5da", { map: textures.plaster({ base: "#e9e5da", seed: 43, rx: 1, ry: 1 }), roughness: .7 }), x - .35, .42, z, { ry, cast: false, receive: false });
    plane(.72, .26, glassMat, x - .35 + Math.sin(ry) * .38, .52, z + Math.cos(ry) * .38, { ry, cast: false, receive: false });
    cyl(.025, .03, 1.2, 6, darkWood, x + .55, .82, z, { cast: false, receive: false });
  }
  boat(-9.5, 28, .4, mat("#3f6c82", { map: textures.wood({ photo: "plank", base: "#3f6c82", dark: "#2b4e61", light: "#5f8ea6", planks: 5, rx: 2, ry: 1 }), roughness: .7 }));
  boat(12.5, 33, -.5, mat("#a94a37", { map: textures.wood({ photo: "plank", base: "#a94a37", dark: "#763024", light: "#c56a55", planks: 5, rx: 2, ry: 1 }), roughness: .7 }));

  /* ---------- main house exterior shell (11 x 6.8 m) ---------- */
  const H = 2.65;
  wallZ(-3.88, 3.08, -5.4, 0, H, .16, extPlaster);
  wallZ(-3.88, 3.08, 5.4, 0, H, .16, extPlaster);
  wallX(-5.48, 5.48, -3.8, 0, H, .16, extPlaster);
  /* front header and timber posts */
  box(10.64, .38, .16, extPlaster, 0, H - .19, 3.0, { receive: true });
  [-5.35, -3.62, -1.95, -0.55, 0.45, 2.9, 5.35].forEach(x => box(.13, 2.3, .17, darkWood, x, 1.15, 3.0));
  box(10.9, .14, .18, darkWood, 0, 2.25, 3.0);
  /* stone plinth under the walls */
  box(11.05, .32, 7.06, stoneMat, 0, -.15, -0.38, { cast: false, receive: true });

  /* front shoji panels on the living-room side with an open centre bay */
  box(1.72, 2.14, .06, shojiMat, -4.45, 1.13, 3.02);
  box(1.6, 2.14, .06, shojiMat, -2.75, 1.13, 3.02);
  box(0.94, 2.14, .06, shojiMat, -0.04, 1.13, 3.02);
  box(1.45, .08, .2, darkWood, -1.25, .045, 3.0);
  /* workroom front: timber sill, glass panes and mullions */
  box(4.82, .64, .14, darkWood, 2.9, .34, 3.0, { receive: true });
  box(4.88, .13, .16, darkWood, 2.9, 2.2, 3.0);
  box(4.86, .09, .15, darkWood, 2.9, .72, 3.0);
  [0.5, 1.68, 2.86, 4.04, 5.3].forEach(x => box(.075, 1.55, .14, darkWood, x, 1.47, 3.0));
  [1.1, 2.27, 3.45, 4.67].forEach(x => plane(1.12, 1.42, glassMat, x, 1.47, 3.02, { cast: false }));

  /* ---------- tiled gable roof with deep overhang ---------- */
  const ridgeZ = -0.42, ridgeY = 4.38, eaveY = 2.88, frontZ = 4.86, backZ = -5.72;
  const roofRun = (frontZ - ridgeZ), roofRise = ridgeY - eaveY;
  const roofAng = Math.atan2(roofRise, roofRun), slopeLen = Math.hypot(roofRun, roofRise) + .26;
  box(13.5, .17, slopeLen, roofMat, 0, (ridgeY + eaveY) / 2, (frontZ + ridgeZ) / 2, { rx: roofAng, cast: true, receive: false });
  box(13.5, .17, slopeLen, roofMat, 0, (ridgeY + eaveY) / 2, (backZ + ridgeZ) / 2, { rx: -roofAng, cast: true, receive: false });
  box(13.65, .22, .3, ridgeMat, 0, ridgeY + .08, ridgeZ, { cast: false });
  box(13.75, .12, .42, ridgeMat, 0, ridgeY + .21, ridgeZ, { cast: false });
  [-6.8, 6.8].forEach(x => box(.2, .34, .48, ridgeMat, x, ridgeY + .17, ridgeZ, { cast: false }));
  box(13.5, .13, .16, darkWood, 0, eaveY - .02, frontZ - .02, { cast: false });
  for (let i = -5; i <= 5; i++) box(.075, .1, .92, darkWood, i * 1.16, eaveY + .1, frontZ - .5, { rx: roofAng, cast: false });
  for (let i = -5; i <= 5; i++) box(.075, .1, .92, darkWood, i * 1.16, eaveY + .1, backZ + .5, { rx: -roofAng, cast: false });
  box(13.6, .1, .15, metal, 0, eaveY - .08, frontZ + .06, { cast: false });
  box(13.6, .1, .15, metal, 0, eaveY - .08, backZ - .06, { cast: false });
  [-5.2, 5.2].forEach(x => cyl(.045, .045, 2.72, 8, metal, x, 1.42, frontZ + .06, { cast: false }));
  [-6.66, 6.66].forEach(x => {
    box(.15, .2, slopeLen, darkWood, x, (ridgeY + eaveY) / 2 - .04, (frontZ + ridgeZ) / 2, { rx: roofAng, cast: false });
    box(.15, .2, slopeLen, darkWood, x, (ridgeY + eaveY) / 2 - .04, (backZ + ridgeZ) / 2, { rx: -roofAng, cast: false });
  });
  [[3.35, 3.13], [1.9, 3.53], [-1.25, 3.95], [-2.8, 3.51], [-4.2, 3.13]].forEach(([z, y]) => box(11.1, .14, .14, darkWood, 0, y, z, { cast: false }));
  box(.14, .92, 4.3, extPlaster, -5.42, 3.04, ridgeZ, { cast: false });
  box(.14, .92, 4.3, extPlaster, 5.42, 3.04, ridgeZ, { cast: false });
  /* exposed ceiling beams */
  [-0.85, 0.95, 2.65].forEach(z => box(11.0, .16, .16, darkWood, 0, 2.42, z, { cast: false }));
  [-4.1, -1.4, 1.45, 4.2].forEach(x => box(.15, .16, 6.6, darkWood, x, 2.42, -0.4, { cast: false }));
  /* ceiling planes */
  const ceilMat = ceilWood;
  plane(5.8, 3.95, ceilMat, -2.43, 2.5, 1.02, { rx: Math.PI / 2, cast: false });
  plane(4.82, 3.5, ceilMat, 2.88, 2.5, 1.18, { rx: Math.PI / 2, cast: false });
  plane(4.82, 3.2, ceilMat, 2.88, 2.5, -2.2, { rx: Math.PI / 2, cast: false });
  plane(2.85, 2.8, ceilMat, -3.9, 2.5, -2.4, { rx: Math.PI / 2, cast: false });
  plane(2.925, 2.8, ceilMat, -1.0125, 2.5, -2.4, { rx: Math.PI / 2, cast: false });

  /* ---------- engawa veranda ---------- */
  box(11.45, .13, 1.55, engawaWood, 0, .13, 3.76, { cast: true, receive: true });
  box(11.5, .17, .12, darkWood, 0, .09, 4.53, { cast: false });
  [-5.35, -2.65, 0.45, 3.1, 5.35].forEach(x => box(.12, 2.6, .12, darkWood, x, 1.36, 4.45, { cast: true }));
  box(11.1, .13, .14, darkWood, 0, 2.7, 4.45, { cast: false });
  box(11.1, .1, .1, darkWood, 0, 2.28, 4.45, { cast: false });
  /* step stone and sandals at the entry */
  box(1.2, .16, .55, stoneMat, -1.25, .08, 4.88, { cast: false, receive: true });
  box(.24, .05, .44, midWood, -1.62, .16, 4.8, { cast: false });
  box(.24, .05, .44, midWood, -1.36, .16, 4.86, { cast: false });
  /* low veranda bench and tea tray */
  rbox(1.45, .08, .46, .025, engawaWood, 2.2, .42, 4.08, { cast: true });
  [[1.55, 4.08], [2.85, 4.08]].forEach(([x, z]) => box(.09, .3, .4, darkWood, x, .25, z, { cast: false }));
  box(.46, .025, .3, lacquerBlack, 2.2, .475, 4.08, { cast: false });
  cyl(.05, .035, .12, 10, ceramic("#d8d2c2"), 2.05, .55, 4.08);
  cyl(.045, .032, .11, 10, ceramic("#d8d2c2"), 2.32, .544, 4.08);
  plane(.95, .36, clothIndigo, 2.2, .466, 4.08, { rx: -Math.PI / 2, cast: false });
  cyl(.06, .07, .24, 10, midWood, 0.9, .32, 4.3);
  sphere(.16, shrubMat, 0.9, .56, 4.3, { sy: .8, seg: 9, cast: false });

  /* ---------- interior partitions ---------- */
  const IH = 2.45;
  /* back wall of living room at z = -1.0, with bath and utility doorways */
  wallX(-5.3, -4.5, -1.0, 0, IH, .1, inPlaster);
  wallX(-3.25, -1.55, -1.0, 0, IH, .1, inPlaster);
  wallX(-0.45, 0.45, -1.0, 0, IH, .1, inPlaster);
  box(1.24, .32, .1, inPlaster, -3.875, IH - .16, -1.0, { cast: false });
  box(1.1, .32, .1, inPlaster, -1.0, IH - .16, -1.0, { cast: false });
  /* bath / utility dividing wall */
  wallZ(-3.8, -1.0, -2.5, 0, IH, .1, inPlaster);
  /* living / kitchen-workroom partition at x = 0.45 with two door openings */
  wallZ(-3.8, -1.88, 0.45, 0, 2.5, .1, inPlaster);
  wallZ(-0.78, 0.78, 0.45, 0, 2.5, .1, inPlaster);
  wallZ(1.92, 3.0, 0.45, 0, 2.5, .1, inPlaster);
  box(.1, .34, 1.1, inPlaster, 0.45, 2.33, -1.33, { cast: false });
  box(.1, .34, 1.14, inPlaster, 0.45, 2.33, 1.35, { cast: false });
  /* kitchen / workroom wall at z = -0.6 with a doorway at x 1.95..3.35 */
  wallX(0.45, 1.95, -0.6, 0, 2.5, .1, inPlaster);
  wallX(3.35, 5.3, -0.6, 0, 2.5, .1, inPlaster);
  box(1.4, .34, .1, inPlaster, 2.65, 2.33, -0.6, { cast: false });
  /* timber lintels and thresholds */
  box(1.24, .07, .18, darkWood, -3.875, .035, -1.0, { cast: false });
  box(1.1, .07, .18, darkWood, -1.0, .035, -1.0, { cast: false });
  box(.18, .07, 1.1, darkWood, 0.45, .035, -1.33, { cast: false });
  box(.18, .07, 1.14, darkWood, 0.45, .035, 1.35, { cast: false });
  box(1.4, .07, .18, darkWood, 2.65, .035, -0.6, { cast: false });

  /* ---------- floors ---------- */
  plane(5.65, 3.78, tatamiMat, -2.42, .035, 1.0, { rx: -Math.PI / 2, cast: false, receive: true });
  plane(4.72, 3.44, floorWood, 2.87, .035, 1.18, { rx: -Math.PI / 2, cast: false, receive: true });
  plane(4.72, 3.1, kitchenFloorMat, 2.87, .035, -2.2, { rx: -Math.PI / 2, cast: false, receive: true });
  plane(2.66, 2.68, countryTileMat, -3.92, .035, -2.4, { rx: -Math.PI / 2, cast: false, receive: true });
  plane(2.86, 2.68, floorWood, -1.03, .035, -2.4, { rx: -Math.PI / 2, cast: false, receive: true });

  /* ---------- living room: tatami, low table, tokonoma and tansu ---------- */
  const scrollTex = tex(96, 160, (g, w, h) => {
    g.fillStyle = "#efe5d0"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#d4c5a9"; g.fillRect(0, 0, w, h * .09); g.fillRect(0, h * .91, w, h * .09);
    g.fillStyle = "rgba(44,54,50,.62)";
    g.beginPath(); g.moveTo(0, h * .62); g.lineTo(w * .26, h * .37); g.lineTo(w * .48, h * .54); g.lineTo(w * .72, h * .3); g.lineTo(w, h * .56); g.lineTo(w, h * .78); g.lineTo(0, h * .78); g.closePath(); g.fill();
    g.fillStyle = "rgba(32,42,40,.5)";
    g.beginPath(); g.moveTo(w * .1, h * .74); g.lineTo(w * .38, h * .52); g.lineTo(w * .58, h * .66); g.lineTo(w * .84, h * .48); g.lineTo(w, h * .62); g.lineTo(w, h * .8); g.lineTo(0, h * .8); g.closePath(); g.fill();
    g.fillStyle = "#a63326"; g.fillRect(w * .72, h * .84, 8, 8);
  }, { rx: 1, ry: 1 });
  rbox(1.5, .08, .56, .02, darkWood, -2.4, .075, -0.69, { cast: false });
  box(1.5, 1.95, .07, mat("#e5dac5", { map: textures.plaster({ base: "#e5dac5", seed: 21, rx: 1, ry: 1 }), roughness: .94 }), -2.4, 1.08, -0.915, { cast: false });
  plane(.56, 1.2, mat("#ffffff", { map: scrollTex, roughness: .9 }), -2.4, 1.32, -0.874, { cast: false });
  cyl(.09, .12, .28, 12, ceramic("#454d50"), -1.86, .26, -0.68);
  cyl(.012, .018, .5, 6, darkWood, -1.84, .62, -0.68, { rz: .16 });
  [[-1.95, .72], [-1.78, .78], [-1.88, .86]].forEach(([x, y]) => sphere(.045, ceramic("#c76956"), x, y, -0.68, { cast: false }));
  /* low table and tea set */
  rbox(1.4, .07, .84, .025, darkWood, -1.85, .37, 1.35, { cast: true });
  [[-2.46, 1.0], [-1.24, 1.0], [-2.46, 1.7], [-1.24, 1.7]].forEach(([x, z]) => box(.09, .34, .09, darkWood, x, .2, z, { cast: false }));
  box(.46, .03, .3, lacquerRed, -1.6, .422, 1.32, { cast: false });
  cyl(.075, .1, .15, 12, ink, -1.68, .512, 1.32);
  cyl(.05, .04, .05, 10, ceramic("#d8d2c2"), -1.48, .4625, 1.28);
  cyl(.045, .035, .05, 10, ceramic("#d8d2c2"), -1.46, .4625, 1.4);
  /* zabuton cushions */
  [[-2.65, 1.35, clothIndigo], [-1.05, 1.35, clothOchre], [-1.85, 2.02, clothIndigo]].forEach(([x, z, m]) => rbox(.62, .085, .62, .055, m, x, .08, z, { cast: false }));
  /* tansu chest against the west wall */
  rbox(.54, 1.06, 1.5, .03, darkWood, -4.98, .57, 1.8, { cast: true });
  [0.28, 0.66, 0.98].forEach((y, r) => {
    box(.03, .25, 1.32, midWood, -4.7, y, 1.8, { cast: false });
    [-0.38, 0.38].forEach(dz => box(.035, .055, .14, metal, -4.675, y, 1.8 + dz, { cast: false }));
  });
  cyl(.085, .11, .22, 12, ceramic("#3f5b57"), -4.96, 1.21, 2.25);
  /* paper pendant lamp in the living room */
  cyl(.012, .012, .5, 6, ink, -1.85, 2.24, 1.35, { cast: false });
  cyl(.13, .22, .22, 16, lampShade, -1.85, 1.91, 1.35, { cast: false });
  const lampLiving = light.point("#ffd9ae", .82, -1.85, 1.82, 1.35, { distance: 9, decay: 1.3 });
  /* low side shelf with a lacquer box */
  box(1.1, .42, .32, midWood, -0.35, .24, 2.45, { cast: true });
  box(.34, .16, .24, lacquerBlack, -0.55, .535, 2.45, { cast: false });
  box(.3, .05, .2, lacquerGold, -0.08, .477, 2.45, { cast: false });

  /* ---------- bath: tiled room with wooden tub and stool ---------- */
  box(.05, 1.55, 2.64, countryTileMat, -5.28, .82, -2.4, { cast: false, receive: true });
  box(2.6, 1.55, .05, countryTileMat, -3.9, .82, -3.68, { cast: false, receive: true });
  box(.05, 1.55, 2.64, countryTileMat, -2.585, .82, -2.4, { cast: false, receive: true });
  /* wooden soaking tub: four stave walls, rim boards, iron hoops and visible water */
  box(.11, .74, 1.02, tubWood, -4.88, .42, -2.82, { cast: true });
  box(.11, .74, 1.02, tubWood, -3.72, .42, -2.82, { cast: true });
  box(1.05, .74, .11, tubWood, -4.3, .42, -3.28, { cast: true });
  box(1.05, .74, .11, tubWood, -4.3, .42, -2.36, { cast: true });
  box(.1, .09, 1.14, darkWood, -4.905, .84, -2.82, { cast: false });
  box(.1, .09, 1.14, darkWood, -3.695, .84, -2.82, { cast: false });
  box(1.11, .09, .1, darkWood, -4.3, .84, -3.34, { cast: false });
  box(1.11, .09, .1, darkWood, -4.3, .84, -2.30, { cast: false });
  box(.02, .07, 1.06, metal, -4.945, .62, -2.82, { cast: false });
  box(.02, .07, 1.06, metal, -3.655, .62, -2.82, { cast: false });
  box(1.27, .07, .02, metal, -4.3, .62, -3.345, { cast: false });
  box(1.27, .07, .02, metal, -4.3, .62, -2.295, { cast: false });
  plane(1.02, .86, bathWaterMat, -4.3, .66, -2.82, { rx: -Math.PI / 2, cast: false });
  /* stool, bucket and washing tap */
  box(.44, .07, .32, midWood, -3.25, .3, -2.48, { cast: true });
  [[-3.43, -2.6], [-3.07, -2.6], [-3.43, -2.36], [-3.07, -2.36]].forEach(([x, z]) => box(.055, .28, .055, midWood, x, .15, z, { cast: false }));
  cyl(.15, .12, .2, 12, tubWood, -3.1, .12, -2.95);
  cyl(.025, .025, .36, 8, metal, -2.76, .95, -2.55, { rz: Math.PI / 2 });
  cyl(.045, .03, .18, 8, metal, -2.93, .86, -2.55);
  /* mirror, shelf and bottles */
  box(.72, .05, .22, midWood, -3.7, 1.34, -3.60, { cast: false });
  box(.5, .64, .035, metal, -3.72, 1.72, -3.635, { cast: false });
  box(.04, .72, .03, darkWood, -3.985, 1.72, -3.635, { cast: false });
  box(.04, .72, .03, darkWood, -3.455, 1.72, -3.635, { cast: false });
  box(.57, .04, .03, darkWood, -3.72, 2.06, -3.635, { cast: false });
  box(.57, .04, .03, darkWood, -3.72, 1.38, -3.635, { cast: false });
  [[-3.86, "#d7d2c4"], [-3.68, "#7a9a83"], [-3.52, "#b56a53"]].forEach(([x, c], i) => cyl(.035, .045, .17, 8, ceramic(c), x, 1.45, -3.58));
  plane(.9, .72, frostedGlass, -5.245, 1.64, -2.1, { ry: Math.PI / 2, cast: false });
  box(.1, .05, 1.04, darkWood, -5.21, 1.22, -2.1, { cast: false });
  box(.075, .075, 1.0, darkWood, -5.26, 2.02, -2.1, { cast: false });
  box(.075, .075, 1.0, darkWood, -5.26, 1.26, -2.1, { cast: false });
  box(.075, .84, .075, darkWood, -5.26, 1.64, -2.58, { cast: false });
  box(.075, .84, .075, darkWood, -5.26, 1.64, -1.62, { cast: false });
  /* linen basket and folded towel */
  cyl(.22, .19, .42, 12, basketMat, -2.95, .24, -3.4);
  box(.3, .09, .22, white, -3.25, .385, -2.48, { cast: false });
  /* noren curtain at the bath doorway */
  const norenA = box(.44, .6, .03, clothIndigo, -4.27, 1.92, -1.03, { cast: false });
  const norenB = box(.44, .6, .03, clothIndigo, -3.48, 1.92, -1.03, { cast: false });
  const lampBath = light.point("#ffd3a2", .62, -3.9, 2.05, -2.35, { distance: 6.5, decay: 1.35 });

  /* ---------- utility / back hall behind the living room ---------- */
  box(2.2, .05, .28, midWood, -1.05, 1.5, -3.64, { cast: false });
  [[-1.85, .3], [-1.45, .25], [-1.05, .3], [-0.65, .24]].forEach(([x, h]) => cyl(.09, .1, h, 10, i33(x), x, 1.53 + h / 2, -3.64));
  function i33(x) { return ceramic(x < -1 ? "#9a7c5e" : "#7d8f7c"); }
  rbox(.62, .86, .62, .03, white, -1.85, .47, -2.5, { cast: true });
  plane(.55, .56, glassMat, -1.85, .905, -2.5, { rx: -Math.PI / 2, cast: false });
  box(.2, .04, .03, ink, -1.85, .78, -2.18, { cast: false });
  box(.72, .48, .46, midWood, -0.45, .28, -2.8, { cast: true });
  cyl(.28, .24, .34, 12, basketMat, -0.5, .21, -2.0);

  /* ---------- lacquer workroom ---------- */
  /* workbench along the east wall */
  rbox(1.0, .08, 2.24, .02, floorWood, 4.62, .86, 1.5, { cast: true });
  box(.95, .1, .1, darkWood, 4.62, .78, .42, { cast: false });
  box(.95, .1, .1, darkWood, 4.62, .78, 2.58, { cast: false });
  [[4.2, .5], [5.04, .5], [4.2, 2.5], [5.04, 2.5]].forEach(([x, z]) => box(.085, .8, .085, darkWood, x, .43, z, { cast: false }));
  box(.9, .06, 2.05, midWood, 4.62, .25, 1.5, { cast: false });
  /* bowls, trays and pots on the bench */
  cyl(.13, .16, .11, 14, lacquerBlack, 4.62, .955, .72);
  cyl(.11, .14, .09, 14, lacquerRed, 4.32, .945, 1.02);
  cyl(.25, .25, .028, 20, lacquerRed, 4.66, .915, 1.62);
  cyl(.16, .16, .025, 18, lacquerGold, 4.38, .915, 1.92);
  cyl(.09, .105, .1, 12, lacquerBlack, 4.82, .95, 2.12);
  box(.26, .05, .36, lacquerBlack, 4.22, .925, 2.26, { cast: false });
  box(.24, .045, .32, lacquerRed, 4.22, .97, 2.26, { cast: false });
  cyl(.05, .055, .17, 10, ceramic("#d8d0bd"), 4.9, .985, .98);
  [[4.85, 1.16, .12], [4.92, 1.2, -.07], [4.8, 1.14, .28]].forEach(([x, y, r]) => box(.015, .27, .015, midWood, x, y, .98, { rz: r, cast: false }));
  box(.03, .005, .055, ink, 4.88, 1.3, .98, { rz: .5, cast: false });
  /* wall shelves with rows of lacquer bowls */
  box(.26, .05, 2.35, midWood, 5.16, 1.48, 1.45, { cast: false });
  box(.26, .05, 2.35, midWood, 5.16, 1.98, 1.45, { cast: false });
  for (let row = 0; row < 2; row++) {
    for (let j = 0; j < 7; j++) {
      const mm = j % 3 === 0 ? lacquerBlack : j % 3 === 1 ? lacquerRed : lacquerGold;
      cyl(.105, .075, .085, 12, mm, 5.15, 1.5475 + row * .5, .45 + j * .31);
    }
  }
  /* drying rack near the kitchen wall */
  box(.07, 1.85, .07, midWood, 3.62, .95, -.2, { cast: false });
  box(.07, 1.85, .07, midWood, 4.74, .95, -.2, { cast: false });
  [1.18, 1.55, 1.88].forEach(y => box(1.2, .05, .05, midWood, 4.18, y, -.2, { cast: false }));
  [[3.86, 1.26, lacquerRed], [4.2, 1.42, lacquerBlack], [4.54, 1.26, lacquerGold]].forEach(([x, y, m]) => {
    box(.32, .5, .028, m, x, y, -.12, { cast: false });
    box(.016, .2, .016, ink, x, y + .34, -.16, { cast: false });
  });
  /* work stool and lacquer chest */
  rbox(.4, .06, .32, .02, midWood, 3.45, .48, 2.1, { cast: false });
  [[3.3, 2.0], [3.6, 2.0], [3.3, 2.2], [3.6, 2.2]].forEach(([x, z]) => box(.055, .46, .055, midWood, x, .24, z, { cast: false }));
  rbox(.72, .66, .42, .03, darkWood, 1.05, .36, .12, { cast: true });
  box(.62, .04, .34, lacquerRed, 1.05, .71, .12, { cast: false });
  const lampWork = light.point("#ffddb6", .66, 3.55, 1.98, 1.55, { distance: 7, decay: 1.35 });
  cyl(.012, .012, .42, 6, ink, 3.55, 2.29, 1.55, { cast: false });
  cyl(.11, .2, .18, 14, lampShade, 3.55, 2.03, 1.55, { cast: false });

  /* ---------- kitchen: tiled floor, counters, sink and stove ---------- */
  rbox(4.25, .82, .62, .03, mat("#8d6c4d", { map: textures.wood({ base: "#8d6c4d", dark: "#684d36", light: "#a98563", planks: 5, rx: 3, ry: 1, seed: 23 }), roughness: .8 }), 2.92, .44, -3.46, { cast: true, receive: true });
  rbox(4.4, .07, .72, .02, mat("#cfc9ba", { map: textures.stone({ photo: "stonefloor", base: "#cfc9ba", dark: "#aaa494", light: "#e4dfd2", rx: 3, ry: 1 }), roughness: .45 }), 2.92, .885, -3.46, { cast: false });
  const cabinetDoorMat = mat("#d7ccb8", { map: textures.plaster({ base: "#d7ccb8", seed: 57, rx: 2, ry: 1 }), roughness: .72 });
  [1.4, 2.35, 3.3, 4.25].forEach(x => {
    rbox(.72, .62, .035, .012, cabinetDoorMat, x, .44, -3.14, { cast: false });
    box(.14, .04, .04, metal, x, .6, -3.11, { cast: false });
  });
  box(.74, .42, .1, midWood, 1.05, .15, -3.13, { cast: false });
  box(.74, .42, .1, midWood, 4.62, .15, -3.13, { cast: false });
  /* sink and tap under a bright window */
  box(.82, .03, .05, steel, 2.35, .937, -3.215, { cast: false });
  box(.82, .03, .05, steel, 2.35, .937, -3.625, { cast: false });
  box(.05, .03, .36, steel, 1.965, .937, -3.42, { cast: false });
  box(.05, .03, .36, steel, 2.735, .937, -3.42, { cast: false });
  box(.72, .012, .36, ink, 2.35, .936, -3.42, { cast: false });
  cyl(.025, .025, .34, 8, metal, 2.35, 1.1, -3.62);
  cyl(.022, .022, .3, 8, metal, 2.35, 1.26, -3.5, { rx: Math.PI / 2 });
  cyl(.022, .022, .12, 8, metal, 2.35, 1.21, -3.36);
  box(1.36, .85, .06, frostedGlass, 2.35, 1.68, -3.71, { cast: false });
  [[1.66, -3.69, .07, .95], [3.04, -3.69, .07, .95], [2.35, 2.12, 1.45, .07], [2.35, 1.24, 1.45, .07]].forEach(([x, z, w, h]) => box(w, h, .08, darkWood, x, z === -3.69 ? 1.68 : (z === 2.12 ? 2.12 : 1.24), z, { cast: false }));
  /* stove and pot */
  box(.76, .05, .46, ink, 4.3, .93, -3.42, { cast: false });
  cyl(.15, .15, .03, 14, darkWood, 4.12, .97, -3.42);
  cyl(.15, .15, .03, 14, darkWood, 4.48, .97, -3.42);
  cyl(.2, .19, .24, 16, metal, 4.12, 1.1, -3.42);
  cyl(.205, .205, .035, 16, steel, 4.12, 1.24, -3.42);
  cyl(.06, .05, .06, 10, ink, 4.12, 1.29, -3.42);
  cyl(.2, .17, .2, 16, mat("#a9aca5", { map: textures.stone({ photo: "metal", base: "#a9aca5", dark: "#7e817c", light: "#cfd2cb", rx: 2, ry: 2 }), roughness: .35, metalness: .5 }), 4.5, 1.07, -3.42);
  /* upper cabinet and open shelf with jars */
  rbox(2.05, .72, .36, .025, mat("#98795a", { map: textures.wood({ base: "#98795a", dark: "#73583f", light: "#b69573", planks: 4, rx: 2, ry: 1, seed: 29 }), roughness: .76 }), 4.0, 1.96, -3.6, { cast: false });
  box(2.05, .04, .05, metal, 4.0, 1.7, -3.41, { cast: false });
  box(.012, .64, .02, darkWood, 4.0, 1.96, -3.408, { cast: false });
  box(.16, .025, .03, metal, 3.74, 1.8, -3.40, { cast: false });
  box(.16, .025, .03, metal, 4.26, 1.8, -3.40, { cast: false });
  box(1.0, .05, .24, midWood, 1.4, 1.68, -3.64, { cast: false });
  [[1.02, .22, "#b8a07a"], [1.3, .18, "#6e7f6e"], [1.58, .24, "#a4644b"], [1.82, .16, "#d1c6af"]].forEach(([x, h, c]) => cyl(.075, .07, h, 10, ceramic(c), x, 1.71 + h / 2, -3.64));
  box(.46, .025, .3, floorWood, 1.25, .934, -3.42, { cast: false });
  box(.22, .02, .12, ceramic("#d0c6af"), 1.18, .957, -3.42, { cast: false });
  box(.02, .008, .26, steel, 1.34, .951, -3.42, { cast: false });
  /* fridge near the back wall */
  rbox(.72, 1.72, .7, .035, mat("#e8e6de", { map: textures.plaster({ base: "#e8e6de", seed: 59, rx: 2, ry: 2 }), roughness: .42, metalness: .08 }), 4.96, .9, -1.55, { cast: true });
  box(.008, .015, .66, ink, 4.599, 1.18, -1.55, { cast: false });
  box(.04, .36, .04, metal, 4.585, .95, -1.28, { cast: false });
  box(.04, .32, .04, metal, 4.585, 1.44, -1.28, { cast: false });
  /* kitchen pendant and point light */
  cyl(.012, .012, .45, 6, ink, 2.9, 2.27, -2.25, { cast: false });
  cyl(.1, .2, .18, 14, lampShade, 2.9, 2.03, -2.25, { cast: false });
  const lampKitchen = light.point("#ffddb6", .75, 2.9, 1.95, -2.25, { distance: 8, decay: 1.35 });
  /* hanging ladle and towel under the wall shelf */
  cyl(.012, .012, .5, 6, ink, 1.74, 1.85, -3.45, { cast: false });
  box(.24, .36, .03, white, 1.0, 1.48, -3.55, { cast: false });
  box(.28, .03, .025, midWood, 1.0, 1.665, -3.55, { cast: false });
  /* steam puffs above the pot: one own material per puff */
  const steam = [];
  for (let i = 0; i < 5; i++) steam.push(sphere(.07, basic("#fff7e8", { transparent: true, opacity: .12, depthWrite: false }), 4.12, 1.38, -3.42, { seg: 8, cast: false, receive: false }));

  /* ---------- garden: pines, stones, lantern and path ---------- */
  function pine(x, z, h, tone) {
    cyl(.1, .16, h * .58, 8, barkMat, x, h * .29, z, { cast: true });
    cyl(.045, .06, h * .3, 6, barkMat, x + .38, h * .62, z + .08, { rz: -.85, cast: false });
    cyl(.045, .06, h * .28, 6, barkMat, x - .34, h * .7, z - .06, { rz: .8, cast: false });
    const leafA = tone ? pineMid : pineDark, leafB = tone ? pineDark : pineMid;
    [[0, .58, 0, .95, leafA], [-.32, .72, .1, .72, leafB], [.36, .8, -.06, .68, leafA], [.05, .93, -.12, .55, leafB]].forEach(([dx, fy, dz, rad, m], i) => {
      sphere(rad * Math.min(1.25, h / 4.2), m, x + dx * 1.3, h * fy, z + dz * 1.2, { sx: 1.45, sy: .38, sz: 1.15, ry: i * .8, seg: 12, cast: true, receive: false });
    });
  }
  pine(-8.6, 4.3, 4.6, 0);
  pine(7.9, 8.6, 5.1, 1);
  pine(-9.9, 1.0, 5.4, 1);
  pine(9.3, 2.9, 4.3, 0);
  pine(-4.6, -8.4, 5.6, 0);
  pine(1.2, -9.2, 5.2, 1);
  pine(7.4, -8.0, 5.8, 0);
  /* clipped shrubs and garden rocks */
  [[-6.4, 6.2, .55], [-5.8, 7.0, .42], [5.6, 5.4, .5], [6.6, 6.0, .38], [8.0, 11.2, .62], [-8.2, 11.8, .54], [-3.4, 12.8, .46], [3.2, 11.5, .52]].forEach(([x, z, s], i) => {
    sphere(s, i % 2 ? shrubMat : pineMid, x, s * .68, z, { sx: 1.2, sy: .9, sz: 1.05, seg: 10, cast: true, receive: false });
  });
  [[-7.2, 9.1, .5], [-2.2, 8.4, .36], [6.9, 12.4, .42], [9.6, 7.6, .55], [1.8, 13.4, .34]].forEach(([x, z, s]) => {
    sphere(s, rockMat, x, s * .38, z, { sx: 1.4, sy: .65, sz: 1.0, seg: 8, ry: x * .3, cast: false, receive: true });
  });
  /* stone lantern near the path */
  rbox(.54, .22, .54, .03, rockMat, 4.2, .11, 6.5, { cast: true });
  cyl(.12, .17, .92, 8, rockMat, 4.2, .68, 6.5, { cast: true });
  box(.46, .38, .46, basic("#f8e3b3", { side: "double" }), 4.2, 1.34, 6.5, { cast: false });
  [[4.0, 6.3], [4.4, 6.3], [4.0, 6.7], [4.4, 6.7]].forEach(([x, z]) => box(.06, .4, .06, rockMat, x, 1.34, z, { cast: false }));
  rbox(.82, .14, .82, .06, rockMat, 4.2, 1.6, 6.5, { cast: false });
  sphere(.14, rockMat, 4.2, 1.76, 6.5, { sy: 1.1, seg: 8, cast: false });
  box(.7, .06, .7, darkWood, 4.2, 1.31, 6.5, { cast: false });
  /* stepping-stone path from veranda step toward the shore overlook */
  [[-1.25, 5.45], [-.8, 6.2], [-1.2, 7.05], [-.6, 7.85], [-1.0, 8.7], [-.45, 9.5], [-.9, 10.4], [-.3, 11.2]].forEach(([x, z]) => box(.78, .07, .5, stoneMat, x, .02, z, { cast: false, receive: true }));
  /* simple bamboo fence along the west garden edge */
  for (let i = 0; i < 7; i++) box(.075, 1.05, .075, bambooMat, -7.6, .52, 2.2 + i * 1.35, { cast: true });
  [0.45, 0.85].forEach(y => box(.05, .05, 8.4, bambooMat, -7.6, y, 6.15, { cast: false }));
  /* stone wall along the lane side */
  box(15, .85, .34, stoneMat, -1, .42, -7.9, { cast: false });
  box(2.1, .95, .34, stoneMat, 9.0, .47, -7.9, { cast: false });

  /* ---------- neighbours: farmhouse on the left, kura storehouse on the right ---------- */
  box(6.4, 3.0, 5.2, mat("#e8dfcf", { map: textures.plaster({ base: "#e8dfcf", seed: 31, rx: 2, ry: 1 }), roughness: .93 }), -14.2, 1.5, -3.2, { cast: false, receive: false });
  box(6.8, .18, 5.8, roofMat, -14.2, 3.25, -3.2, { rx: .18, cast: false, receive: false });
  box(6.0, .2, 5.8, roofMat, -14.2, 3.42, -3.2, { rx: -.18, cast: false, receive: false });
  [[-15.8, -0.595, 1.1, 1.0], [-12.9, -0.595, .9, 1.0], [-15.8, -5.805, 1.1, .9]].forEach(([x, z, w, h]) => {
    plane(w, h, glassMat, x, 1.65, z, { cast: false, receive: false });
    box(w + .12, .07, .06, darkWood, x, 1.65 + h / 2 + .035, z + (z < -3 ? -.02 : .02), { cast: false, receive: false });
    box(w + .12, .07, .06, darkWood, x, 1.65 - h / 2 - .035, z + (z < -3 ? -.02 : .02), { cast: false, receive: false });
    box(.07, h, .06, darkWood, x - w / 2 - .035, 1.65, z + (z < -3 ? -.02 : .02), { cast: false, receive: false });
    box(.07, h, .06, darkWood, x + w / 2 + .035, 1.65, z + (z < -3 ? -.02 : .02), { cast: false, receive: false });
  });
  box(3.6, 4.05, 4.5, mat("#f1ece0", { map: textures.plaster({ base: "#f1ece0", seed: 33, rx: 2, ry: 1 }), roughness: .9 }), 11.0, 2.32, -2.5, { cast: true });
  box(3.85, .72, 4.75, stoneMat, 11.0, .36, -2.5, { cast: false });
  box(2.35, .16, 5.2, roofMat, 10.08, 4.9, -2.5, { rz: .42, cast: false });
  box(2.35, .16, 5.2, roofMat, 11.92, 4.9, -2.5, { rz: -.42, cast: false });
  box(.26, .18, 5.3, ridgeMat, 11.0, 5.44, -2.5, { cast: false });
  box(1.05, 1.9, .08, darkWood, 11.0, 1.26, -0.22, { cast: false });
  box(.3, .5, .06, darkWood, 11.0, 3.25, -0.22, { cast: false });
  box(1.1, .12, .1, darkWood, 11.0, 2.32, -0.24, { cast: false });
  /* utility pole and wires along the lane */
  const poleMat = mat("#8f8a7f", { map: textures.stone({ photo: "stonefloor", base: "#8f8a7f", dark: "#6e6a61", light: "#aeaaa0", rx: 1, ry: 4 }), roughness: .95 });
  const crossMat = mat("#6f6b62", { map: textures.wood({ base: "#6f6b62", dark: "#4c4942", light: "#8e8a80", planks: 1, rx: 2, ry: 1, seed: 63 }), roughness: .9 });
  cyl(.09, .12, 6.8, 8, poleMat, 7.1, 3.4, -6.7, { cast: false });
  box(1.3, .08, .08, crossMat, 7.1, 6.45, -6.7, { cast: false });
  box(.06, .06, 22, ink, 7.1, 6.36, -15.5, { cast: false });
  cyl(.08, .1, 5.8, 8, poleMat, -7.2, 2.9, 1.2, { cast: false });
  box(1.0, .07, .07, crossMat, -7.2, 5.5, 1.2, { cast: false });

  /* ---------- touch: swaying noren, drifting water, steam and lamp warmth ---------- */
  ctx.onFrame((now, time, dt) => {
    if (reduce) return;
    const t = now * .001;
    waterTex.offset.x = (waterTex.offset.x + dt * .0065) % 1;
    waterTex.offset.y = (waterTex.offset.y + dt * .0026) % 1;
    bathWaterTex.offset.x = Math.sin(t * .2) * .015;
    bathWaterTex.offset.y = (bathWaterTex.offset.y + dt * .018) % 1;
    norenA.rotation.x = Math.sin(t * 1.05) * .05;
    norenB.rotation.x = Math.sin(t * 1.05 + .5) * .05;
    for (let i = 0; i < steam.length; i++) {
      const p = ((now * .00016 + i / steam.length) % 1 + 1) % 1;
      const m = steam[i];
      m.position.set(4.12 + Math.sin(p * 6.2 + i * 1.7) * .08 + p * .04, 1.32 + p * .85, -3.42 + Math.cos(p * 5.1 + i) * .06);
      const sc = .5 + p * 1.35;
      m.scale.set(sc, sc * .92, sc);
      m.material.opacity = .12 * Math.min(1, p * 3) * (1 - p) * (1 - p);
    }
  });

  return {
    fov: 62,
    exposure: .98,
    shots: [
      {
        key: "Arrival",
        title: "A tiled farmhouse on the Wajima peninsula",
        text: "A dark tiled roof and deep veranda face a pine garden; beyond the wall, the bay opens toward distant headlands.",
        eye: V(-10.2, 1.9, 10.8), look: V(0.0, 1.45, 1.0), hold: 3.4
      },
      {
        key: "Veranda",
        title: "Engawa, garden and sea breeze",
        text: "The timber veranda runs the width of the house, with a low bench, tea tray and open views over the sea.",
        eye: V(0.9, 1.62, 3.78), look: V(0.2, 1.22, 18.0), hold: 3.2, travel: 4.8,
        via: [V(-6.2, 1.82, 8.4), V(-2.8, 1.68, 6.1), V(-1.25, 1.62, 4.85), V(0.2, 1.62, 4.05)],
        lookVia: [V(-1.2, 1.12, 5.0), V(0.0, 1.2, 12.0)]
      },
      {
        key: "Living",
        title: "Tatami room and tokonoma alcove",
        text: "Tatami mats, a low table and indigo cushions fill the living room, with a scroll alcove and old tansu chest.",
        eye: V(-4.25, 1.65, 2.35), look: V(-1.6, .95, .1), hold: 3.1, travel: 4.2,
        via: [V(-1.0, 1.62, 3.78), V(-1.25, 1.62, 3.16), V(-1.35, 1.65, 2.62), V(-2.9, 1.65, 2.5)]
      },
      {
        key: "Bath",
        title: "Tiled bath with a wooden soaking tub",
        text: "A deep wooden tub, tiled walls, a low stool and a bucket make this bath simple, bright and easy to warm.",
        eye: V(-3.85, 1.65, -1.65), look: V(-4.3, .78, -2.82), hold: 3.0, travel: 4.6,
        via: [V(-3.85, 1.65, 1.2), V(-3.85, 1.65, -.35), V(-3.85, 1.65, -1.05)]
      },
      {
        key: "Lacquer",
        title: "A small Wajima lacquer workroom",
        text: "The workroom holds a timber bench, rows of black, red and gold bowls, brushes and a rack of drying trays.",
        eye: V(1.2, 1.65, 2.35), look: V(4.2, 1.05, 1.3), hold: 3.1, travel: 5.0,
        via: [V(-3.85, 1.65, -.35), V(-2.2, 1.65, 1.1), V(-.5, 1.65, 1.35), V(.75, 1.65, 1.35), V(1.0, 1.65, 1.78)]
      },
      {
        key: "Kitchen",
        title: "Renewed kitchen facing a bright window",
        text: "A compact counter with a steel sink, tiled floor, new cabinets and a two-ring stove sits under the garden window.",
        eye: V(1.35, 1.68, -1.15), look: V(3.65, .98, -3.15), hold: 3.1, travel: 4.6,
        via: [V(2.0, 1.65, 1.35), V(2.65, 1.65, .3), V(2.65, 1.65, -.72), V(2.12, 1.68, -1.15)]
      }
    ]
  };
};
