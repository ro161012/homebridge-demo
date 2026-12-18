/* Midori, Kanagawa — invented 1926 thatched satoyama farmhouse (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["midori"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky and light: bright late spring in the satoyama hills ---------- */
  sky("#7faecf", "#cfdfe0", "#efe7d2", { fog: "#dbe3dc", fogNear: 28, fogFar: 120 });
  light.hemi("#d7e8f3", "#6a6350", 0.52);
  const sun = light.dir("#ffe3b5", 2.05, -10, 11, 8, { tx: 0, ty: .8, tz: 0, size: 18, map: 1024 });
  const lampLiving = light.point("#ffd39a", 0.85, -2.8, 1.75, -1.3, { distance: 8, decay: 1.2 });
  const lampKitchen = light.point("#ffe4bd", 0.7, 2.2, 2.05, 1.5, { distance: 7, decay: 1.2 });
  const lampTatami = light.point("#ffe7c2", 0.6, 2.9, 1.9, -2.1, { distance: 6, decay: 1.2 });
  const lampBath = light.point("#ffdfb5", 0.55, -5.65, 1.9, -0.6, { distance: 4, decay: 1.2 });

  /* ---------- shared materials and procedural textures ---------- */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 31, rx: 3, ry: 2 }), roughness: .92 });
  const intPlaster = mat("#f3ecdd", { map: textures.plaster({ base: "#f3ecdd", seed: 37, rx: 2, ry: 1 }), roughness: .94 });
  const timber = mat("#5a4230", { map: textures.wood({ base: "#5a4230", dark: "#3b2b1f", light: "#7a5c43", planks: 4, rx: 2, ry: 1, seed: 3 }), roughness: .82 });
  const timberDark = mat("#3b2c21", { map: textures.wood({ photo: "wood", base: "#3b2c21", dark: "#241a13", light: "#54402f", rx: 2, ry: 1, seed: 4 }), roughness: .84 });
  const woodFloor = mat("#ffffff", { map: textures.wood({ base: "#b98b5c", dark: "#8f6642", light: "#d4a878", planks: 8, rx: 4, ry: 3, seed: 12, }), roughness: .68 });
  const deckWood = mat("#ffffff", { map: textures.wood({ base: "#a98155", dark: "#7d5c3a", light: "#c9a171", planks: 6, rx: 2, ry: 1, seed: 18 }), roughness: .78 });
  const ceilWood = mat("#ffffff", { map: textures.wood({ base: "#8e6a49", dark: "#65482f", light: "#ab855f", planks: 8, rx: 4, ry: 4, seed: 9 }), roughness: .86 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#9c7c4d", dark: "#6d5433", light: "#c2a16b", rx: 6, ry: 3, seed: 5 }), roughness: .96 });
  const thatchTrim = mat("#7a623f", { map: textures.thatch({ base: "#7a623f", dark: "#554126", light: "#9b825a", rx: 4, ry: 2, seed: 8 }), roughness: .96 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#9a978c", dark: "#6d6a61", light: "#b8b3a6", rx: 2, ry: 2 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#728c52", dark: "#506b38", light: "#8fa763", rx: 16, ry: 16, seed: 8 }), roughness: .98 });
  const soilMat = mat("#6d5840", { map: textures.gravel({ photo: "doma", base: "#6d5840", dark: "#4e3f2d", light: "#8a7357", rx: 2, ry: 2 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b9b2a4", dark: "#8e877a", light: "#d8d2c6", rx: 3, ry: 2 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ae7e", dark: "#7a7750", rx: 3, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6efdf", frame: "#5c4130" }), roughness: .9, emissive: "#ffe9c4", emissiveIntensity: .15, side: "double" });
  const iron = mat("#2d2f31", { map: textures.stone({ photo: "metal", base: "#2d2f31", dark: "#1c1e20", light: "#4a4e52", rx: 2, ry: 2 }), roughness: .45, metalness: .55 });
  const steel = mat("#b4bbc0", { map: textures.stone({ photo: "metal", base: "#b4bbc0", dark: "#8f979c", light: "#d6dde0", rx: 2, ry: 2 }), roughness: .32, metalness: .65 });
  const white = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", seed: 41, rx: 2, ry: 1 }), roughness: .55 });
  const dark = mat("#2f3335", { map: textures.stone({ photo: "metal", base: "#2f3335", dark: "#1f2224", light: "#4a4f52", rx: 2, ry: 2 }), roughness: .62, metalness: .3 });
  const cabinet = mat("#ffffff", { map: textures.wood({ base: "#d2b78d", dark: "#ac8d61", light: "#e6cea7", planks: 3, rx: 2, ry: 1, seed: 24 }), roughness: .72 });
  const ceramic = mat("#445a52", { map: textures.stone({ photo: "stonefloor", base: "#445a52", dark: "#33453f", light: "#5d766c", rx: 1, ry: 1 }), roughness: .35 });
  const indigo = mat("#3a4a63", { map: textures.fabric({ base: "#3a4a63", dark: "#273449", light: "#50627f", rx: 2, ry: 2 }), roughness: .93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 2, ry: 2 }), roughness: .93 });
  const leafDark = mat("#3f6a3f", { map: textures.grass({ photo: "grass", base: "#3f6a3f", dark: "#2c4d2c", light: "#5b8a52", rx: 2, ry: 2 }), roughness: .95 });
  const leafMid = mat("#56804a", { map: textures.grass({ photo: "grass", base: "#56804a", dark: "#3c6136", light: "#74a066", rx: 2, ry: 2 }), roughness: .95 });
  const leafLight = mat("#7a9b58", { map: textures.grass({ photo: "grass", base: "#7a9b58", dark: "#5a7a40", light: "#9cbb78", rx: 2, ry: 2 }), roughness: .95 });
  const leafRed = mat("#b5522f", { map: textures.grass({ photo: "leaves", base: "#b5522f", dark: "#8a3a20", light: "#d4744e", rx: 2, ry: 2 }), roughness: .92 });
  const leafOrange = mat("#c97539", { map: textures.grass({ photo: "leaves", base: "#c97539", dark: "#9c5626", light: "#e39a60", rx: 2, ry: 2 }), roughness: .92 });
  const flowerPink = mat("#d38aa0", { map: textures.plaster({ base: "#d38aa0", seed: 51, rx: 1, ry: 1 }), roughness: .85 });
  const flowerWhite = mat("#eee8da", { map: textures.plaster({ base: "#eee8da", seed: 52, rx: 1, ry: 1 }), roughness: .85 });
  const flowerYellow = mat("#e0bd55", { map: textures.plaster({ base: "#e0bd55", seed: 53, rx: 1, ry: 1 }), roughness: .85 });
  const bark = mat("#57432f", { map: textures.wood({ photo: "bark", base: "#57432f", dark: "#3a2c1e", light: "#7a6147", rx: 1, ry: 2 }), roughness: .92 });
  const waterMat = mat("#9bada9", { map: textures.water({ base: "#42645c", light: "#85aba1", dark: "#2a4540", rx: 2, ry: 2, seed: 11 }), roughness: .18, metalness: .2 });
  const bathTileMat = mat("#e5e9e2", { map: textures.tile({ photo: "walltile", base: "#e4e8e0", dark: "#bcc5ba", light: "#f5f7f1", rx: 3, ry: 2 }), roughness: .5 });
  const kitchenTileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#f3f2ee", dark: "#cfcdc6", light: "#ffffff", rx: 3, ry: 1 }), roughness: .5 });

  /* ---------- satoyama ground, hills, path and planted beds ---------- */
  plane(90, 90, grassMat, 0, -0.04, 4, { rx: -Math.PI / 2, cast: false, receive: true });
  [[-26, 4.0, 62, 1.4, .5, .8], [0, 5.2, 68, 1.5, .55, .85], [26, 4.2, 60, 1.4, .5, .8]].forEach(([x, y, z, sx, sy, sz], i) => {
    sphere(22, [mat("#5d7d52", { map: textures.grass({ photo: "grass", base: "#5d7d52", dark: "#425c3a", light: "#7a9a6c", rx: 8, ry: 8 }), roughness: .97 }), mat("#67875a", { map: textures.grass({ photo: "grass", base: "#67875a", dark: "#4a6640", light: "#86a678", rx: 8, ry: 8 }), roughness: .97 }), mat("#58764f", { map: textures.grass({ photo: "grass", base: "#58764f", dark: "#3f5838", light: "#74926a", rx: 8, ry: 8 }), roughness: .97 })][i], x, y, z, { sx, sy, sz, seg: 24, cast: false, receive: false });
  });
  box(2.5, .04, 7.4, gravelMat, .4, .005, 8.9, { cast: false });
  box(10.5, .025, 5.4, mat("#8d9668", { map: textures.grass({ photo: "grass", base: "#8d9668", dark: "#6c7650", light: "#a8b080", rx: 6, ry: 4 }), roughness: .98 }), -1.2, -.02, 4.9, { cast: false, receive: true });
  [[.4, 5.55], [.15, 6.3], [-.1, 7.05], [.1, 7.8], [-.2, 8.55], [.25, 9.3], [.5, 10.05]].forEach(([x, z]) => cyl(.42, .46, .06, 10, stoneMat, x, .02, z, { cast: false }));
  box(2.7, .07, 2.2, soilMat, -2.3, -.01, 7.3, { cast: false });
  box(2.7, .07, 2.3, soilMat, 3.05, -.01, 7.4, { cast: false });
  [[-3.6, 6.2], [-3.6, 7.3], [-3.6, 8.4], [-1.0, 6.2], [-1.0, 7.4], [1.4, 6.2], [1.4, 7.5], [1.4, 8.6], [4.4, 6.2], [4.4, 7.5], [4.4, 8.6]].forEach(([x, z]) => sphere(.19, stoneMat, x, .1, z, { sy: .72, seg: 8, cast: false }));
  /* small pond and stone edging on the left of the garden */
  cyl(1.28, 1.38, .05, 24, waterMat, -5.2, -.015, 6.8, { cast: false });
  [[-6.55, 6.8, .28], [-5.8, 5.6, .24], [-4.4, 5.75, .25], [-3.95, 7.2, .27], [-4.55, 8.0, .25], [-5.5, 8.2, .3], [-6.55, 7.65, .22]].forEach(([x, z, s]) => sphere(s, stoneMat, x, .08, z, { sx: 1.2, sy: .65, sz: .95, seg: 8, cast: false }));
  const mossyRockMat = mat("#6b6a5e", { map: textures.gravel({ photo: "mossyrock", base: "#6b6a5e", dark: "#4a4a40", light: "#8a897a", rx: 1, ry: 1 }), roughness: .95 });
  [[-6.9, 6.1, .34], [-4.1, 6.4, .3], [-5.1, 8.55, .38], [5.9, 6.3, .32], [-2.9, 5.7, .26]].forEach(([x, z, s]) => sphere(s, mossyRockMat, x, s * .42, z, { sx: 1.25, sy: .7, sz: 1.05, seg: 9, cast: false }));
  /* low stone wall along the garden edge and a bamboo fence on the right */
  for (let i = 0; i < 13; i++) box(.7, .32, .34, stoneMat, -5.8 + i * .72 + (i % 2 ? .08 : -.04), .16, 10.2, { rx: (i % 3 - 1) * .04, cast: false });
  const bambooMat = mat("#8c9160", { map: textures.wood({ photo: "bamboo", base: "#8c9160", dark: "#6a7048", light: "#a8ad7c", rx: 1, ry: 2 }), roughness: .9 });
  for (let i = 0; i < 7; i++) box(.07, 1.55, .07, bambooMat, 6.7 + (i % 2) * .04, .78, 2.4 + i * .85, { cast: false });
  [0.5, 1.0, 1.45].forEach((y, k) => cyl(.035, .035, 6.4, 6, bambooMat, 6.72, y, 4.9, { rx: Math.PI / 2, cast: false }));

  /* ---------- house shell: floor, walls, posts, openings ---------- */
  const wallX = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const wallZ = (z0, z1, x, y0, y1, t, m) => box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2);
  const H = 2.65, WT = .14;
  box(9.0, .12, 6.7, woodFloor, 0, -.06, 0, { receive: true });
  box(9.9, .38, .34, stoneMat, 0, -.19, 3.58, { cast: false });
  box(9.9, .38, .34, stoneMat, 0, -.19, -3.58, { cast: false });
  box(.34, .38, 6.82, stoneMat, 4.82, -.19, 0, { cast: false });
  box(.34, .38, 6.82, stoneMat, -4.82, -.19, 0, { cast: false });
  wallX(-4.8, 4.8, -3.55, 0, H, WT, extPlaster);
  wallZ(-3.55, 3.6, 4.8, 0, H, WT, extPlaster);
  wallZ(-3.55, -1.25, -4.8, 0, H, WT, extPlaster);
  wallZ(0.05, 3.6, -4.8, 0, H, WT, extPlaster);
  wallZ(-1.25, 0.05, -4.8, 2.08, H, WT, extPlaster);
  wallX(-4.8, -3.4, 3.6, 0, H, WT, extPlaster);
  wallX(3.4, 4.8, 3.6, 0, H, WT, extPlaster);
  wallX(-3.4, 3.4, 3.6, 0, .3, WT, timber);
  wallX(-3.4, 3.4, 3.6, 2.35, H, WT, extPlaster);
  /* dark timber wainscot and beams outside */
  box(9.55, .72, .05, timber, 0, .52, -3.64, { cast: false });
  box(.05, .72, 7.05, timber, 4.89, .52, 0, { cast: false });
  box(.05, .72, 2.25, timber, -4.89, .52, -2.42, { cast: false });
  box(.05, .72, 3.5, timber, -4.89, .52, 1.85, { cast: false });
  box(9.72, .18, .2, timber, 0, 2.68, 3.62, { cast: false });
  box(9.72, .18, .2, timber, 0, 2.68, -3.62, { cast: false });
  box(.2, .18, 7.25, timber, 4.88, 2.68, 0, { cast: false });
  box(.2, .18, 7.25, timber, -4.88, 2.68, 0, { cast: false });
  [[-4.8, 3.6], [-3.4, 3.6], [-.9, 3.6], [1.4, 3.6], [3.4, 3.6], [4.8, 3.6], [-4.8, -3.6], [4.8, -3.6], [4.8, 0], [-4.8, -2.4]].forEach(([x, z]) => box(.17, H, .17, timber, x, H / 2, z));

  /* ---------- thatched roof, gable ends and ridge ---------- */
  const roofSlope = .45;
  box(11.0, .34, 5.92, thatchMat, 0, 3.84, 2.55, { rx: roofSlope, cast: false });
  box(11.0, .34, 5.92, thatchMat, 0, 3.84, -2.55, { rx: -roofSlope, cast: false });
  box(11.24, .42, .65, thatchTrim, 0, 5.19, -.13, { cast: false });
  box(11.28, .2, .26, timberDark, 0, 5.43, -.13, { cast: false });
  box(11.12, .14, .5, thatchTrim, 0, 4.98, 2.35, { rx: roofSlope, cast: false });
  box(11.12, .14, .5, thatchTrim, 0, 4.98, -2.35, { rx: -roofSlope, cast: false });
  [-5.0, -3.75, -2.5, -1.25, 0, 1.25, 2.5, 3.75, 5.0].forEach(x => {
    box(.08, .1, 2.6, timber, x, 2.95, 3.9, { rx: roofSlope, cast: false });
    box(.08, .1, 2.6, timber, x, 2.95, -3.9, { rx: -roofSlope, cast: false });
  });
  box(11.0, .16, .08, timber, 0, 2.48, 5.22, { cast: false });
  box(11.0, .16, .08, timber, 0, 2.48, -5.22, { cast: false });
  cyl(.07, .07, 11.0, 8, dark, 0, 2.38, 5.3, { rz: Math.PI / 2, cast: false });
  cyl(.045, .045, 2.25, 8, dark, 4.9, 1.2, 5.3, { cast: false });
  box(.1, .5, .72, timberDark, 5.66, 5.19, -.13, { cast: false });
  box(.1, .5, .72, timberDark, -5.66, 5.19, -.13, { cast: false });
  function gable(x, facing) {
    const s = new T.Shape();
    s.moveTo(-3.55, 0); s.lineTo(3.55, 0); s.lineTo(0, 2.42); s.closePath();
    const mesh = new T.Mesh(new T.ShapeGeometry(s), mat("#efe7d7", { map: textures.plaster({ base: "#efe7d7", seed: 33, rx: 2, ry: 1 }), roughness: .94, side: "double" }));
    mesh.rotation.y = facing * Math.PI / 2;
    mesh.position.set(x, H - .02, 0);
    ctx.scene.add(mesh);
    box(.14, .18, 2.65, timberDark, x + facing * .02, 3.65, 2.05, { rx: roofSlope, cast: false });
    box(.14, .18, 2.65, timberDark, x + facing * .02, 3.65, -2.05, { rx: -roofSlope, cast: false });
  }
  gable(4.7, 1);
  gable(-4.7, -1);

  /* ---------- front shoji screens and tracks ---------- */
  box(6.85, .07, .09, timberDark, 0, .32, 3.49, { cast: false });
  box(6.85, .07, .09, timberDark, 0, 2.33, 3.49, { cast: false });
  plane(1.3, 1.94, shojiMat, -2.73, 1.32, 3.48);
  plane(1.3, 1.94, shojiMat, -1.41, 1.32, 3.48);
  plane(1.08, 1.94, shojiMat, 2.84, 1.32, 3.48);
  [[-2.73, 1.3], [-1.41, 1.3], [2.84, 1.08]].forEach(([x, w]) => {
    box(w + .06, .07, .05, timberDark, x, 2.32, 3.505, { cast: false });
    box(w + .06, .07, .05, timberDark, x, .32, 3.505, { cast: false });
    box(.07, 2.0, .05, timberDark, x - w / 2, 1.32, 3.505, { cast: false });
    box(.07, 2.0, .05, timberDark, x + w / 2, 1.32, 3.505, { cast: false });
  });
  box(.05, 1.95, .05, timberDark, -2.08, 1.32, 3.49, { cast: false });
  box(.05, 1.95, .05, timberDark, .1, 1.32, 3.49, { cast: false });
  box(.05, 1.95, .05, timberDark, 2.3, 1.32, 3.49, { cast: false });

  /* ---------- deep timber veranda, posts and stone step ---------- */
  box(10.1, .12, 1.5, deckWood, 0, .06, 4.38, { receive: true });
  box(10.2, .14, .14, timberDark, 0, .14, 5.12, { cast: false });
  box(10.1, .04, .05, timberDark, 0, .13, 5.2, { cast: false });
  [[-4.95, 5.02], [-1.75, 5.02], [1.75, 5.02], [4.95, 5.02]].forEach(([x, z]) => box(.14, 2.27, .14, timber, x, 1.25, z));
  box(10.15, .16, .17, timber, 0, 2.4, 5.02, { cast: false });
  box(2.2, .2, .85, stoneMat, .45, .08, 5.66, { cast: false });
  box(1.55, .11, .55, stoneMat, .45, .24, 5.5, { cast: false });
  /* flower pots at the veranda ends */
  [[-4.45, 4.72, .22], [4.4, 4.72, .25]].forEach(([x, z, s], i) => {
    cyl(s * .82, s * .65, s * 1.25, 12, mat(i ? "#7a5644" : "#425b63", { map: textures.stone({ photo: "stonefloor", base: i ? "#7a5644" : "#425b63", dark: i ? "#5a3e30" : "#2e4249", light: i ? "#9a7460" : "#5e7c86", rx: 1, ry: 1 }), roughness: .8 }), x, .13 + s * .62, z);
    sphere(s * 1.25, leafMid, x, .13 + s * 2.15, z, { sx: 1.15, sy: .82, sz: 1.05, seg: 10, cast: false });
    sphere(s * .65, flowerPink, x + s * .35, .13 + s * 2.65, z + s * .12, { seg: 8, cast: false });
  });

  /* ---------- interior ceiling, beams and posts ---------- */
  box(9.35, .07, 6.95, ceilWood, 0, 2.61, 0, { cast: false, receive: true });
  box(9.25, .16, .18, timber, 0, 2.47, -2.35, { cast: false });
  box(9.25, .16, .18, timber, 0, 2.47, -0.85, { cast: false });
  box(9.25, .16, .18, timber, 0, 2.47, 0.75, { cast: false });
  box(9.25, .16, .18, timber, 0, 2.47, 2.35, { cast: false });
  box(2.7, .14, .16, timber, -2.2, 2.47, -1.3, { cast: false });
  box(.16, 2.5, .16, timberDark, 1.05, 1.25, -3.42);
  box(.16, 2.5, .16, timberDark, 1.05, 1.25, -0.82);
  box(.16, 2.5, .16, timberDark, -4.68, 1.25, 2.95);

  /* shoji screen between the living room and the tatami room, with an open gap */
  plane(1.45, 1.96, shojiMat, 1.05, 1.15, -2.55, { ry: Math.PI / 2 });
  box(.05, .07, 1.51, timberDark, 1.075, 2.16, -2.55, { cast: false });
  box(.05, .07, 1.51, timberDark, 1.075, .14, -2.55, { cast: false });
  box(.05, 2.02, .07, timberDark, 1.075, 1.15, -1.8, { cast: false });
  box(.05, 2.02, .07, timberDark, 1.075, 1.15, -3.3, { cast: false });
  box(.07, 2.34, .07, timberDark, 1.05, 1.17, -1.83, { cast: false });
  box(.07, 2.34, .07, timberDark, 1.05, 1.17, -3.27, { cast: false });

  /* ---------- sunken irori hearth in the living room ---------- */
  const ashMat = mat("#b9b4a8", { map: textures.gravel({ photo: "ash", base: "#b9b4a8", dark: "#8e8a80", light: "#d6d1c5", rx: 1, ry: 1 }), roughness: .96 });
  box(1.34, .08, .13, timber, -2.2, .04, -1.94);
  box(1.34, .08, .13, timber, -2.2, .04, -.66);
  box(.13, .08, 1.42, timber, -2.86, .04, -1.3);
  box(.13, .08, 1.42, timber, -1.54, .04, -1.3);
  box(1.04, .03, 1.04, ashMat, -2.2, .015, -1.3, { cast: false });
  const coalMat = mat("#d4501f", { map: textures.gravel({ photo: "ash", base: "#d4501f", dark: "#8a2f12", light: "#ff8a4a", rx: 1, ry: 1 }), roughness: .8, emissive: "#ff5a1a", emissiveIntensity: 1.0 });
  const coalPos = [[-2.42, -1.42], [-2.2, -1.46], [-1.98, -1.38], [-2.34, -1.18], [-2.06, -1.16], [-2.2, -1.26], [-2.48, -1.22], [-1.92, -1.24]];
  coalPos.forEach(([x, z], i) => {
    if (i % 2) box(.13, .06, .11, coalMat, x, .06, z, { ry: i * .7, cast: false });
    else sphere(.075, coalMat, x, .06, z, { sx: 1.25, sy: .65, sz: 1, seg: 8, cast: false });
  });
  /* chain, hook and iron kettle above the hearth */
  cyl(.022, .022, 1.25, 8, iron, -2.2, 1.83, -1.3);
  box(.2, .04, .05, iron, -2.2, 1.19, -1.3, { cast: false });
  cyl(.19, .15, .24, 16, iron, -2.2, 1.0, -1.3);
  sphere(.16, iron, -2.2, 1.13, -1.3, { sy: .72, seg: 14 });
  cyl(.038, .058, .28, 8, iron, -1.98, 1.04, -1.3, { rz: -1.05 });
  cyl(.035, .035, .13, 8, timberDark, -2.2, 1.31, -1.3, { rx: Math.PI / 2 });
  rbox(.56, .07, .56, .06, indigo, -2.98, .05, -1.3);
  rbox(.56, .07, .56, .06, ochre, -1.43, .05, -1.3);
  rbox(.56, .07, .56, .06, ochre, -2.2, .05, -2.02);
  rbox(.56, .07, .56, .06, indigo, -2.2, .05, -.6);

  /* tansu chest, vase and paper floor lamp along the west wall */
  rbox(.55, 1.12, 1.3, .03, timberDark, -4.22, .56, -2.25);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    rbox(.025, .25, .5, .01, timber, -3.94, .26 + r * .33, -2.58 + c * .66);
    rbox(.04, .035, .15, .012, steel, -3.925, .3 + r * .33, -2.58 + c * .66, { cast: false });
  }
  cyl(.11, .14, .34, 12, ceramic, -4.22, 1.3, -2.55);
  sphere(.14, leafLight, -4.22, 1.6, -2.55, { sx: .9, sy: 1.2, sz: .9, seg: 8, cast: false });
  box(.42, .05, .42, timberDark, -3.72, .025, .6);
  box(.32, .62, .32, mat("#ffe7bf", { map: textures.plaster({ photo: "paper", base: "#ffe7bf", seed: 61, rx: 1, ry: 1 }), emissive: "#ffcf8a", emissiveIntensity: .55, roughness: .9 }), -3.72, .36, .6);
  [[-3.9, .62], [-3.54, .62], [-3.9, .98], [-3.54, .98]].forEach(([x, z]) => box(.035, .78, .035, timberDark, x, .39, z, { cast: false }));

  /* ---------- tatami room, low table and tokonoma alcove ---------- */
  box(3.25, .06, 2.45, tatamiMat, 2.83, 0, -2.08, { receive: true });
  box(3.29, .045, .07, timberDark, 2.83, .03, -.86, { cast: false });
  box(3.29, .045, .07, timberDark, 2.83, .03, -3.3, { cast: false });
  box(.07, .045, 2.5, timberDark, 1.21, .03, -2.08, { cast: false });
  box(.07, .045, 2.5, timberDark, 4.45, .03, -2.08, { cast: false });
  rbox(1.18, .09, .62, .02, timberDark, 3.825, .045, -2.96, { cast: false });
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#f6efdd"); bg.addColorStop(.55, "#efe5cd"); bg.addColorStop(1, "#e6d9bd");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(255,252,240,.10)" : "rgba(120,104,78,.06)"; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1); }
    g.fillStyle = "#cdbb98"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 12, w, 12);
    g.fillStyle = "rgba(60,48,32,.25)"; g.fillRect(0, 10, w, 1.5); g.fillRect(0, h - 13, w, 1.5);
    g.strokeStyle = "rgba(38,34,28,.78)"; g.lineWidth = 5; g.lineCap = "round";
    g.beginPath(); g.moveTo(64, 38); g.bezierCurveTo(36, 66, 82, 88, 54, 114); g.bezierCurveTo(40, 130, 70, 142, 62, 160); g.stroke();
    g.lineWidth = 2.4; g.beginPath(); g.moveTo(82, 52); g.bezierCurveTo(92, 78, 76, 100, 88, 126); g.stroke();
    g.fillStyle = "rgba(38,34,28,.55)"; g.beginPath(); g.ellipse(46, 150, 16, 5, -.3, 0, 7); g.fill();
    g.fillStyle = "#b23b2a"; g.fillRect(92, 158, 14, 14);
  }, { wrap: false });
  plane(.56, 1.25, mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" }), 3.86, 1.48, -3.465);
  cyl(.018, .018, .62, 8, timberDark, 3.86, 2.13, -3.455, { rz: Math.PI / 2, cast: false });
  cyl(.018, .018, .62, 8, timberDark, 3.86, .83, -3.455, { rz: Math.PI / 2, cast: false });
  cyl(.09, .12, .34, 12, ceramic, 4.28, .26, -3.0);
  cyl(.012, .018, .62, 6, bark, 4.3, .68, -3.0, { rz: .25 });
  sphere(.11, flowerWhite, 4.42, .97, -3.0, { sx: 1.2, sy: .8, sz: 1.1, seg: 8, cast: false });
  rbox(1.05, .07, .68, .025, timberDark, 2.38, .37, -1.88);
  [[-0.44, -0.26], [0.44, -0.26], [-0.44, 0.26], [0.44, 0.26]].forEach(([dx, dz]) => rbox(.07, .34, .07, .02, timber, 2.38 + dx, .17, -1.88 + dz));
  box(.92, .05, .05, timber, 2.38, .31, -1.88 - .26, { cast: false }); box(.92, .05, .05, timber, 2.38, .31, -1.88 + .26, { cast: false });
  cyl(.085, .11, .15, 12, ceramic, 2.52, .47, -1.88);
  cyl(.09, .06, .05, 12, ceramic, 2.52, .56, -1.88);
  [[2.12, -1.72], [2.28, -2.03], [2.7, -1.72]].forEach(([x, z]) => cyl(.04, .03, .055, 10, white, x, .43, z));
  rbox(.52, .065, .52, .055, indigo, 1.72, .065, -1.88);
  rbox(.52, .065, .52, .055, ochre, 3.02, .065, -2.28);
  box(.3, .52, .3, mat("#ffe6c2", { map: textures.plaster({ photo: "paper", base: "#ffe6c2", seed: 62, rx: 1, ry: 1 }), emissive: "#ffc987", emissiveIntensity: .55, roughness: .85 }), 4.1, .32, -1.25, { cast: false });
  box(.36, .05, .36, timberDark, 4.1, .045, -1.25);

  /* ---------- rebuilt kitchen and dining area ---------- */
  rbox(.56, .82, 2.5, .025, cabinet, 4.18, .41, 1.15, { receive: true });
  rbox(.66, .07, 2.58, .02, white, 4.12, .85, 1.15);
  [0.3, 0.85, 1.4, 1.95].forEach((z, i) => {
    rbox(.025, .62, .48, .012, cabinet, 3.885, .45, z, { cast: false });
    rbox(.03, .025, .16, .01, steel, 3.86, .66, z + (i % 2 ? .14 : -.14), { cast: false });
  });
  box(.46, .035, .58, steel, 4.08, .885, .55);
  box(.34, .05, .42, dark, 4.08, .888, 1.12);
  box(.46, .035, .46, dark, 4.08, .885, 1.95);
  cyl(.14, .16, .16, 14, iron, 4.08, .99, 1.95);
  cyl(.14, .12, .12, 14, steel, 4.1, .99, 1.12);
  cyl(.024, .024, .34, 8, steel, 4.42, 1.03, .55);
  cyl(.022, .022, .32, 8, steel, 4.27, 1.2, .55, { rz: Math.PI / 2 });
  plane(2.5, .92, kitchenTileMat, 4.71, 1.4, 1.15, { ry: -Math.PI / 2 });
  box(.28, .055, 1.7, timber, 4.52, 2.0, 1.05, { cast: false });
  [[4.78, 2.12, 1.5, .11], [4.48, 2.1, .75, .13], [4.5, 2.08, 1.3, .1], [4.52, 2.1, 1.62, .09]].forEach(([x, y, z, s], i) => {
    cyl(s * .82, s * .9, s * 1.35, 10, i % 2 ? ceramic : ochre, x, y + s * .65, z);
    sphere(s * .65, i % 2 ? white : leafLight, x, y + s * 1.55, z, { sy: .65, seg: 8, cast: false });
  });
  rbox(.6, 1.55, .62, .04, white, 4.36, .78, 2.84);
  rbox(.64, 1.6, .03, .015, steel, 4.36, .8, 3.16);
  box(.03, .38, .05, steel, 4.035, 1.02, 2.86);
  const tableWood = mat("#ffffff", { map: textures.wood({ base: "#b68a5c", dark: "#8a6541", light: "#d1a97b", planks: 4, rx: 1, ry: 1, seed: 27 }), roughness: .68 });
  rbox(1.4, .07, .82, .025, tableWood, 1.95, .75, 1.45);
  [[-0.58, -0.31], [0.58, -0.31], [-0.58, 0.31], [0.58, 0.31]].forEach(([dx, dz]) => rbox(.075, .72, .075, .02, timber, 1.95 + dx, .36, 1.45 + dz));
  box(1.16, .07, .04, timber, 1.95, .68, 1.45 - .31, { cast: false }); box(1.16, .07, .04, timber, 1.95, .68, 1.45 + .31, { cast: false });
  box(.04, .07, .58, timber, 1.95 - .58, .68, 1.45, { cast: false }); box(.04, .07, .58, timber, 1.95 + .58, .68, 1.45, { cast: false });
  rbox(1.2, .06, .34, .02, tableWood, 1.95, .45, 2.08);
  [-0.48, 0.48].forEach(dx => rbox(.07, .43, .3, .02, timber, 1.95 + dx, .215, 2.08));
  cyl(.06, .16, .2, 16, mat("#d8b07c", { map: textures.plaster({ photo: "paper", base: "#d8b07c", seed: 64, rx: 1, ry: 1 }), roughness: .8 }), 1.95, 1.95, 1.45);
  cyl(.04, .04, .04, 10, basic("#fff2d8"), 1.95, 1.82, 1.45);
  cyl(.012, .012, .68, 6, iron, 1.95, 2.28, 1.45);
  [[1.7, 1.32, .12], [1.95, 1.52, .11], [2.2, 1.4, .09]].forEach(([x, z, s]) => cyl(s * .8, s, s * 1.25, 10, white, x, .83 + s * .4, z));

  /* ---------- rebuilt bath annex on the west side ---------- */
  box(1.51, .08, 2.05, bathTileMat, -5.745, -.04, -.6, { receive: true });
  wallZ(-1.6, .4, -6.5, 0, 2.25, .12, intPlaster);
  wallX(-6.5, -4.8, -1.6, 0, 2.25, .12, intPlaster);
  wallX(-6.5, -4.8, .4, 0, 2.25, .12, intPlaster);
  box(1.7, 1.05, .05, bathTileMat, -5.65, .56, -1.535, { cast: false });
  box(1.7, 1.05, .05, bathTileMat, -5.65, .56, .345, { cast: false });
  box(.05, 1.05, 2.0, bathTileMat, -6.44, .56, -.6, { cast: false });
  box(2.05, .16, 2.35, thatchMat, -5.65, 2.35, -.6, { cast: false });
  box(.14, 2.25, .14, timber, -4.8, 1.12, -1.3, { cast: false });
  box(.14, 2.25, .14, timber, -4.8, 1.12, .1, { cast: false });
  box(.14, .14, 1.5, timber, -4.8, 2.12, -.6, { cast: false });
  cyl(.68, .58, .72, 18, mat("#ffffff", { map: textures.wood({ base: "#9c764d", dark: "#745436", light: "#bd9769", planks: 12, rx: 3, ry: 1, seed: 14 }), roughness: .66 }), -5.92, .36, -.9);
  cyl(.61, .61, .02, 18, waterMat, -5.92, .725, -.9, { cast: false });
  cyl(.7, .69, .055, 18, iron, -5.92, .18, -.9, { cast: false });
  cyl(.66, .66, .05, 18, iron, -5.92, .56, -.9, { cast: false });
  rbox(.34, .32, .26, .025, timber, -5.18, .16, -.22);
  rbox(.5, .03, .34, .015, bambooMat, -5.55, .015, -.08, { cast: false });
  cyl(.16, .13, .19, 12, white, -5.02, .095, -.66);
  cyl(.16, .13, .18, 12, steel, -5.0, .09, -.98);
  plane(.62, .72, basic("#cfe4ea", { transparent: true, opacity: .45, depthWrite: false, side: "double" }), -6.42, 1.5, -.6, { ry: Math.PI / 2, cast: false });
  box(.05, .82, .05, timberDark, -6.36, 1.5, -.94, { cast: false });
  box(.05, .82, .05, timberDark, -6.36, 1.5, -.26, { cast: false });
  box(.05, .05, .74, timberDark, -6.36, 1.91, -.6, { cast: false });
  box(.05, .05, .74, timberDark, -6.36, 1.09, -.6, { cast: false });
  cyl(.03, .04, .22, 8, steel, -6.28, .78, -1.35, { rz: 1.35 });
  /* indigo doorway curtain (noren) between living room and bath */
  cyl(.03, .03, 1.45, 8, timberDark, -4.75, 2.12, -.6, { rx: Math.PI / 2, cast: false });
  const noren = [];
  for (let i = 0; i < 3; i++) {
    noren.push(plane(.36, .5, mat("#42546e", { map: textures.fabric({ base: "#42546e", dark: "#2e3b52", light: "#5a6d8c", rx: 1, ry: 1 }), roughness: .93, side: "double" }), -4.75, 1.86, -1.02 + i * .4, { ry: Math.PI / 2 }));
  }

  /* ---------- planted satoyama garden ---------- */
  const sway = [];
  function addPlant(x, z, s, m, lift) {
    const o = sphere(s, m, x, s * .75 + (lift || 0), z, { sx: 1.2, sy: .86, sz: 1.05, seg: 9, cast: false });
    sway.push({ o, x, y: o.position.y, z, ph: x * .7 + z * .3 });
    return o;
  }
  for (let i = 0; i < 9; i++) {
    addPlant(-3.35 + i * .28, 6.6 + (i % 3) * .62, .22 + (i % 4) * .04, [leafMid, leafLight, leafDark][i % 3]);
    if (i % 2 === 0) sphere(.08, [flowerPink, flowerWhite, flowerYellow][(i / 2) % 3], -3.32 + i * .28, .55 + (i % 3) * .05, 6.6 + (i % 3) * .62, { seg: 8, cast: false });
  }
  for (let i = 0; i < 9; i++) {
    addPlant(1.72 + i * .31, 6.55 + (i % 3) * .7, .24 + (i % 4) * .04, [leafDark, leafMid, leafLight][i % 3]);
    if (i % 3 === 0) sphere(.075, [flowerWhite, flowerYellow, flowerPink][i % 3], 1.72 + i * .31, .6 + (i % 2) * .08, 6.55 + (i % 3) * .7, { seg: 8, cast: false });
  }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 2.0 + c * .62, z = 6.85 + r * .55;
    if ((r + c) % 2) { cyl(.04, .05, .34, 6, timber, x, .16, z, { cast: false }); sphere(.17, leafLight, x, .42, z, { sy: .8, seg: 8, cast: false }); }
    else sphere(.2, leafMid, x, .26, z, { sx: 1.25, sy: .72, sz: 1, seg: 8, cast: false });
  }
  /* garden maple with red and orange autumn leaves */
  cyl(.17, .25, 2.6, 10, bark, -5.9, 1.3, 8.7);
  [[-1.9, 3.2, 1.0, .55], [1.5, 3.5, 3.6, .55], [-.6, 4.0, .1, .35]].forEach(([dx, y, dz, tilt], i) => {
    cyl(.07, .12, 2.2, 8, bark, -5.9 + dx * .35, y, 8.7 + dz * .3, { rz: dx < 0 ? tilt : -tilt, rx: dz > 1 ? .3 : 0, cast: false });
  });
  [[-6.55, 3.45, 8.3, .95], [-5.35, 3.6, 9.15, .9], [-6.1, 4.35, 9.3, .8], [-5.05, 4.1, 8.05, .72], [-6.85, 4.0, 9.0, .75], [-5.7, 4.7, 8.0, .7]].forEach(([x, y, z, s], i) => {
    addPlant(x, z, s, i % 2 ? leafRed : leafOrange, y - s * .75);
  });
  function pine(x, z, h, r) {
    cyl(.12, .19, h * .55, 8, bark, x, h * .275, z, { cast: false });
    for (let k = 0; k < 4; k++) {
      const s = r * (1 - k * .18), y = h * (.42 + k * .16);
      const o = sphere(s, k % 2 ? leafDark : leafMid, x + (k % 2 ? .22 : -.18), y, z + (k % 3 - 1) * .18, { sx: 1.5, sy: .46, sz: 1.3, seg: 10, cast: false });
      if (k === 1) sway.push({ o, x: o.position.x, y, z: o.position.z, ph: x + z });
    }
  }
  [[-8.8, 4.2, 4.8, 1.45], [11.6, 3.4, 5.2, 1.6], [-9.5, 9.4, 4.2, 1.25], [12.2, 10.6, 4.5, 1.3], [10.2, -1.8, 5.0, 1.5]].forEach(([x, z, h, r]) => pine(x, z, h, r));
  for (let i = 0; i < 7; i++) {
    const x = 7.5 + (i % 3) * .34, z = 1.4 + i * .78, h = 3.8 + (i % 3) * .5;
    cyl(.045, .055, h, 6, bambooMat, x, h / 2, z, { cast: false });
    addPlant(x, z, .52, i % 2 ? leafLight : leafMid, 2.8 + (i % 3) * .35);
  }
  /* stone lantern, post box and low neighbour farmhouse */
  box(.46, .16, .46, stoneMat, 3.55, .08, 6.35, { cast: false });
  cyl(.1, .15, .82, 8, stoneMat, 3.55, .56, 6.35);
  box(.46, .1, .46, stoneMat, 3.55, 1.02, 6.35, { cast: false });
  box(.32, .3, .32, mat("#ffe7be", { map: textures.plaster({ photo: "paper", base: "#ffe7be", seed: 63, rx: 1, ry: 1 }), emissive: "#ffc97e", emissiveIntensity: .6, roughness: .8 }), 3.55, 1.22, 6.35, { cast: false });
  [[-3.55, 6.19], [3.55, 6.19], [-3.71, 6.35], [3.71, 6.35]].forEach(([x, z]) => box(.06, .32, .06, stoneMat, x, 1.22, z, { cast: false }));
  cyl(0, .38, .22, 4, stoneMat, 3.55, 1.49, 6.35, { ry: Math.PI / 4, cast: false });
  sphere(.085, stoneMat, 3.55, 1.65, 6.35, { seg: 8, cast: false });
  box(.34, .1, .34, timberDark, 2.15, .06, 5.85, { cast: false });
  cyl(.08, .1, .55, 8, timber, 2.15, .4, 5.85, { cast: false });
  box(.46, .42, .36, mat("#8a4b3a", { map: textures.wood({ photo: "wood", base: "#8a4b3a", dark: "#633327", light: "#ab6a56", rx: 1, ry: 1, seed: 71 }), roughness: .8 }), 2.15, .9, 5.85, { cast: false });
  box(.5, .07, .42, timberDark, 2.15, 1.15, 5.85, { rx: .08, cast: false });
  box(5.6, 2.5, 4.2, extPlaster, -10.5, 1.23, -3.5);
  box(6.4, .3, 5.1, mat("#4c5661", { map: textures.tile({ photo: "kawara", base: "#4c5661", dark: "#303841", light: "#76828e", rx: 4, ry: 2 }), roughness: .82 }), -10.5, 2.64, -3.5, { cast: false });
  box(2.0, .9, .08, basic("#e2ebef"), -10.5, 1.65, -1.37, { cast: false });
  /* a few vegetable plots and orchard rows beyond the wall */
  box(9, .05, 3.0, mat("#8f9a5b", { map: textures.grass({ photo: "grass", base: "#8f9a5b", dark: "#6c7645", light: "#aab47a", rx: 5, ry: 2 }), roughness: .97 }), -8.5, .01, 13.4, { cast: false });
  box(8, .05, 2.6, mat("#a3a565", { map: textures.grass({ photo: "grass", base: "#a3a565", dark: "#7f8250", light: "#bcbe80", rx: 5, ry: 2 }), roughness: .97 }), 6.5, .01, 13.8, { cast: false });
  for (let i = 0; i < 8; i++) sphere(.32, i % 2 ? leafMid : leafLight, -12 + i * 1.05, .32, 13.0 + (i % 3) * .55, { sx: 1.3, sy: .6, sz: 1, seg: 8, cast: false });

  /* ---------- subtle animation ---------- */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const sp = basic("#fff0dc", { transparent: true, opacity: .16, depthWrite: false });
    const o = sphere(.1, sp, -2.05, 1.32, -1.3, { seg: 8, cast: false });
    steam.push({ o, ph: i / 3 });
  }
  const norenBaseX = noren.map(p => p.rotation.x);
  ctx.onFrame((now, time, dt) => {
    const t = now * .001;
    if (reduceMotion) return;
    coalMat.emissiveIntensity = 1.0;
    lampLiving.intensity = .85;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], f = ((t * .22 + s.ph) % 1 + 1) % 1;
      s.o.position.set(-2.06 + Math.sin(t * .8 + i * 2.1) * .04 * f, 1.28 + f * .58, -1.3 + Math.cos(t * .6 + i) * .035 * f);
      const sc = .55 + f * 1.5;
      s.o.scale.set(sc, sc, sc);
      s.o.material.opacity = Math.sin(f * Math.PI) * .18 * (1 - f * .35);
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.o.position.x = s.x + Math.sin(t * .85 + s.ph) * .022;
      s.o.position.z = s.z + Math.cos(t * .68 + s.ph * 1.2) * .016;
    }
    if (waterMat.map) {
      waterMat.map.offset.x = Math.sin(t * .12) * .03;
      waterMat.map.offset.y = (waterMat.map.offset.y + dt * .004) % 1;
    }
    for (let i = 0; i < noren.length; i++) {
      noren[i].rotation.x = norenBaseX[i] + Math.sin(t * 1.15 + i * 1.2) * .035;
    }
  });

  return {
    fov: 60,
    exposure: .95,
    shots: [
      {
        key: "Arrival", title: "Thatched farmhouse in the Midori hills",
        text: "A long thatched roof and dark timber frame sit below the satoyama hills, with a planted garden and gravel path leading to the veranda.",
        eye: V(8.2, 1.72, 11.4), look: V(0.3, 2.45, 1.0), hold: 3.4
      },
      {
        key: "Engawa", title: "Timber veranda and planted garden",
        text: "The wide timber engawa runs along sliding shoji screens, facing a garden of layered shrubs, a small pond and a red maple.",
        eye: V(3.9, 1.68, 4.45), look: V(-1.0, 1.05, 8.5), hold: 3.1, travel: 4.4
      },
      {
        key: "Irori", title: "Living room around the sunken hearth",
        text: "A sunken irori hearth anchors the living room, where an iron kettle hangs over glowing coals between renewed tatami rooms and old beams.",
        eye: V(-0.35, 1.62, 0.25), look: V(-2.3, .82, -1.3), hold: 3.2, travel: 4.8,
        via: [V(2.0, 1.68, 4.35), V(1.7, 1.66, 3.25), V(0.55, 1.64, 1.8)],
        lookVia: [V(1.2, 1.2, 2.6), V(-1.0, 1.05, .6)]
      },
      {
        key: "Tatami", title: "Tatami room and tokonoma alcove",
        text: "Fresh tatami mats, a low table and a hanging scroll in the tokonoma define this calm room beside the shoji screen.",
        eye: V(2.6, 1.58, -1.28), look: V(3.15, .95, -2.45), hold: 3.2, travel: 4.2,
        via: [V(0.45, 1.6, -0.45), V(1.25, 1.6, -1.28), V(2.05, 1.59, -1.3)],
        lookVia: [V(1.8, 1.05, -1.8)]
      },
      {
        key: "Kitchen", title: "Rebuilt kitchen and dining corner",
        text: "Pale cabinets, a steel sink and white tile backsplash sit beside a small timber dining table under a warm pendant lamp.",
        eye: V(0.55, 1.62, 2.15), look: V(3.35, 1.0, 1.15), hold: 3.1, travel: 4.2,
        via: [V(1.85, 1.6, -1.1), V(1.3, 1.6, .15), V(.7, 1.62, 1.55)]
      },
      {
        key: "Bath", title: "Rebuilt bath with cedar tub",
        text: "A cedar soaking tub fills the rebuilt bath annex, with pale tile walls, a wooden stool and a window looking onto the garden.",
        eye: V(-5.3, 1.58, .12), look: V(-6.0, .72, -1.0), hold: 3.2, travel: 5.2,
        via: [V(0.2, 1.62, 1.0), V(-1.5, 1.62, .55), V(-3.15, 1.62, .2), V(-4.15, 1.6, -.35), V(-4.85, 1.58, -.5), V(-5.15, 1.58, -.15)],
        lookVia: [V(2.6, 1.2, .8), V(-1.0, 1.2, .2), V(-4.2, 1.2, -.4)]
      }
    ]
  };
};
