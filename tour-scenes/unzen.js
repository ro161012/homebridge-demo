/* Unzen, Nagasaki — invented 1948 tiled fishing-village house (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["unzen"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, sea light and the Unzen hills ---------- */
  sky("#8ec5d8", "#d7e8e4", "#eef0e2", { fog: "#d8e5e1", fogNear: 34, fogFar: 135 });
  light.hemi("#d8edf6", "#8a7962", 0.56);
  light.dir("#ffe9bf", 2.05, -10, 11, 9, { tx: 0, ty: .6, tz: 1, size: 18, map: 1024 });

  /* ---------- plaster, timber, tile and stone materials ---------- */
  const extGround = mat("#e7dfce", { map: textures.plaster({ base: "#e7dfce", rx: 3, ry: 1, seed: 4 }), roughness: .92 });
  const upWall = mat("#f0eadc", { map: textures.plaster({ base: "#f0eadc", rx: 2, ry: 2, seed: 8 }), roughness: .93 });
  const intWall = mat("#e9e1d1", { map: textures.plaster({ base: "#e9e1d1", rx: 2, ry: 1, seed: 14 }), roughness: .95 });
  const timber = mat("#58412f", { map: textures.wood({ base: "#58412f", dark: "#3b2c20", light: "#74583f", planks: 4, rx: 2, ry: 1, seed: 7 }), roughness: .82 });
  const timberDark = mat("#3b2c21", { map: textures.wood({ photo: "wood", base: "#3b2c21", dark: "#281d15", light: "#523c2d", rx: 2, ry: 1, seed: 3 }), roughness: .82 });
  const woodFloor = mat("#ffffff", { map: textures.wood({ base: "#b98e5e", dark: "#906a43", light: "#d0a676", planks: 7, rx: 4, ry: 3, seed: 9 }), roughness: .68 });
  const deckWood = mat("#ffffff", { map: textures.wood({ base: "#9b7650", dark: "#775a3c", light: "#b68e63", planks: 5, rx: 2, ry: 1, seed: 12 }), roughness: .78 });
  const ceilWood = mat("#ffffff", { map: textures.wood({ base: "#c2a681", dark: "#9d8462", light: "#d6bc97", planks: 6, rx: 4, ry: 2, seed: 17 }), roughness: .9 });
  const roofMat = mat("#8f9aa1", { map: textures.tile({ photo: "kawara", base: "#4d5a63", dark: "#2f3a42", light: "#74818b", rx: 6, ry: 3 }), roughness: .72 });
  const roofRib = mat("#56626b", { map: textures.tile({ photo: "kawara", base: "#3d4852", dark: "#28323a", light: "#5f6d78", rx: 1, ry: 2 }), roughness: .65 });
  const roofDark = mat("#4a5660", { map: textures.tile({ photo: "kawara", base: "#2e3740", dark: "#1d242b", light: "#4e5a64", rx: 2, ry: 1 }), roughness: .7 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#97948a", dark: "#706e66", light: "#b7b2a5", rx: 2, ry: 2 }), roughness: .95 });
  const seaWallStone = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8e8f86", dark: "#666761", light: "#b0aea3", rx: 9, ry: 1 }), roughness: .95 });
  const rockMat = mat("#9a9d92", { map: textures.gravel({ photo: "mossyrock", base: "#9a9d92", dark: "#73766d", light: "#b9bcb0", rx: 2, ry: 2 }), roughness: .95 });
  const gardenWall = mat("#ffffff", { map: textures.plaster({ base: "#ddd5c2", rx: 4, ry: 1, seed: 23 }), roughness: .94 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#bdb5a2", dark: "#968e7d", light: "#d9d2c0", rx: 5, ry: 3 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7f916a", dark: "#617553", light: "#9aa983", rx: 26, ry: 22, seed: 8 }), roughness: .98 });
  const laneMat = mat("#ffffff", { map: textures.gravel({ photo: "stonefloor", base: "#8e9190", dark: "#6d7171", light: "#a9acaa", rx: 9, ry: 1 }), roughness: .95 });
  const lineMat = mat("#e7e4da", { map: textures.plaster({ base: "#e7e4da", rx: 8, ry: 1, seed: 5 }), roughness: .85 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b3ac7d", dark: "#77744e", rx: 3, ry: 3 }), roughness: .95 });
  const tatamiEdge = mat("#5a6347", { map: textures.fabric({ base: "#5a6347", dark: "#444c35", light: "#727c5b", rx: 3, ry: 3 }), roughness: .9 });
  const shojiMat = mat("#fff9e8", { map: textures.shoji({ cols: 4, rows: 6, paper: "#f7f1e2", frame: "#5a422f" }), roughness: .9, emissive: "#ffe9c0", emissiveIntensity: .16, side: "double" });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8f9391", dark: "#6c7170", light: "#b0b4b2", rx: 3, ry: 2 }), roughness: .78 });
  const kitchenTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#f3f1ea", dark: "#d4d1c7", light: "#ffffff", rx: 2, ry: 1 }), roughness: .5 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e8e1d0", dark: "#c9bea8", light: "#f6f0e3", rx: 2, ry: 2 }), roughness: .45 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#d9d2c4", dark: "#bdb4a3", light: "#efe9dc", rx: 2, ry: 2 }), roughness: .7 });
  const hinoki = mat("#ffffff", { map: textures.wood({ base: "#d8b784", dark: "#b5925d", light: "#edd0a1", planks: 4, rx: 1, ry: 1, seed: 31 }), roughness: .62 });
  const counter = mat("#aeb2ae", { map: textures.stone({ photo: "metal", base: "#aeb2ae", dark: "#8d9190", light: "#cbcfcc", rx: 2, ry: 1 }), roughness: .42, metalness: .35 });
  const steel = mat("#b9c0c2", { map: textures.stone({ photo: "metal", base: "#b9c0c2", dark: "#8f9698", light: "#dfe4e5", rx: 2, ry: 1 }), roughness: .32, metalness: .65 });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 1, ry: 1, seed: 6 }), roughness: .55 });
  const dark = mat("#2d3032", { map: textures.stone({ photo: "stonefloor", base: "#2d3032", dark: "#1c1e1f", light: "#454a4c", rx: 1, ry: 1 }), roughness: .58 });
  const cabinet = mat("#ffffff", { map: textures.wood({ photo: "plank", base: "#7b6349", dark: "#5c4936", light: "#967b5e", planks: 5, rx: 2, ry: 1, seed: 21 }), roughness: .8 });
  const fabricIndigo = mat("#34465d", { map: textures.fabric({ base: "#34465d", dark: "#243245", light: "#4a5f7c", rx: 3, ry: 3 }), roughness: .93 });
  const fabricOchre = mat("#b08a4d", { map: textures.fabric({ base: "#b08a4d", dark: "#866332", light: "#cbab70", rx: 3, ry: 3 }), roughness: .93 });
  const porcelain = mat("#ece8df", { map: textures.plaster({ base: "#ece8df", rx: 1, ry: 1, seed: 11 }), roughness: .3 });
  const ceramic = mat("#3d514c", { map: textures.stone({ photo: "stonefloor", base: "#3d514c", dark: "#2a3a36", light: "#566f68", rx: 1, ry: 1 }), roughness: .35 });
  const warmGlow = mat("#f6e2ba", { map: textures.plaster({ photo: "paper", base: "#f6e2ba", rx: 1, ry: 1, seed: 9 }), emissive: "#ffdca0", emissiveIntensity: .5, roughness: .8 });
  const brightGlow = basic("#fff0cf");
  const glassMat = basic("#cfe5ee", { transparent: true, opacity: .14, side: "double", depthWrite: false, fog: false });
  const netTex = tex(64, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = "rgba(232,226,205,.92)"; g.lineWidth = 1.4;
    for (let i = 0; i <= 8; i++) { const p = i * 8; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
  }, { rx: 2, ry: 2 });
  const netMat = basic("#e8e2d1", { map: netTex, transparent: true, opacity: .72, side: "double", depthWrite: false });

  /* ---------- ground, village lane, sea wall and water ---------- */
  plane(120, 110, grassMat, 0, -.04, -22, { rx: -M / 2, cast: false });
  box(7.6, .06, 2.78, gravel, 0, .0, 4.4, { cast: false, receive: true });
  box(70, .04, 2.1, laneMat, 0, .0, 7.06, { cast: false, receive: true });
  box(70, .012, .08, lineMat, 0, .026, 6.2, { cast: false });
  box(70, .012, .08, lineMat, 0, .026, 7.92, { cast: false });
  box(70, .08, .22, mat("#b1b2ac", { map: textures.stone({ photo: "stonefloor", base: "#b1b2ac", dark: "#8c8d88", light: "#c9cac4", rx: 9, ry: 1 }), roughness: .92 }), 0, .0, 8.17, { cast: false });
  box(70, .9, .55, seaWallStone, 0, .42, 8.56, { cast: true, receive: true });
  box(70, .1, .67, mat("#c5c2b7", { map: textures.stone({ photo: "stonefloor", base: "#c5c2b7", dark: "#a09d94", light: "#dedbd1", rx: 9, ry: 1 }), roughness: .9 }), 0, .92, 8.56, { cast: false });
  const waterMat = mat("#9db2af", { map: textures.water({ base: "#2f6470", light: "#7ea6a6", dark: "#1a3e4a", rx: 14, ry: 5, seed: 12 }), roughness: .18, metalness: .18 });
  const waterTex = waterMat.map;
  plane(160, 78, waterMat, 0, -.52, 47.5, { rx: -M / 2, cast: false });

  /* low garden wall and open timber gate along the lane */
  const wallL = box(14.27, .78, .2, gardenWall, -7.865, .43, 5.95, { receive: true });
  const wallR = box(13.67, .78, .2, gardenWall, 8.165, .43, 5.95, { receive: true });
  box(14.35, .07, .34, roofDark, -7.865, .855, 5.95, { cast: false });
  box(13.75, .07, .34, roofDark, 8.165, .855, 5.95, { cast: false });
  box(14.35, .16, .24, seaWallStone, -7.865, .1, 5.95, { cast: false });
  box(13.75, .16, .24, seaWallStone, 8.165, .1, 5.95, { cast: false });
  [-.6, 1.2].forEach(x => {
    box(.26, 1.5, .26, timber, x, .77, 5.95);
    box(.36, .08, .36, roofDark, x, 1.56, 5.95, { cast: false });
  });
  box(.06, 1.1, .82, cabinet, .92, .64, 5.52, { ry: -.42 });

  /* stepping stones from the gate to the engawa */
  [[.3, 5.58, .34], [-.05, 5.02, .32], [.42, 4.58, .3], [.08, 4.08, .32], [.4, 3.66, .28]].forEach(([x, z, r]) => {
    cyl(r, r + .04, .055, 9, stoneMat, x, .048, z, { cast: false, receive: true });
  });
  [[-.55, 4.9, .2], [.8, 4.3, .17], [.62, 3.45, .22]].forEach(([x, z, r]) => {
    sphere(r, rockMat, x, r * .5, z, { sx: 1.2, sy: .62, sz: 1, seg: 8, cast: false, receive: true });
  });
  /* stone lantern, pines, maple, shrubs and planters in the sea-facing garden */
  function stoneLantern(x, z) {
    cyl(.3, .38, .18, 8, stoneMat, x, .09, z);
    cyl(.11, .15, .8, 8, stoneMat, x, .57, z);
    box(.42, .07, .42, stoneMat, x, 1.0, z);
    [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]].forEach(([dx, dz]) => box(.065, .27, .065, stoneMat, x + dx, 1.17, z + dz, { cast: false }));
    box(.2, .2, .025, brightGlow, x, 1.17, z + .16, { cast: false });
    box(.2, .2, .025, brightGlow, x, 1.17, z - .16, { cast: false });
    box(.025, .2, .2, brightGlow, x + .16, 1.17, z, { cast: false });
    box(.025, .2, .2, brightGlow, x - .16, 1.17, z, { cast: false });
    cyl(.03, .48, .24, 4, stoneMat, x, 1.43, z, { ry: M / 4 });
    sphere(.08, rockMat, x, 1.6, z, { seg: 8, cast: false });
  }
  stoneLantern(-2.45, 4.55);
  const sway = [];
  const pineLeaf = mat("#3f6245", { map: textures.grass({ photo: "leaves", base: "#3f6245", dark: "#2d4b34", light: "#5a7f5f", rx: 2, ry: 2, seed: 3 }), roughness: .96 });
  const pineLeaf2 = mat("#4d7150", { map: textures.grass({ photo: "leaves", base: "#4d7150", dark: "#375639", light: "#6c916d", rx: 2, ry: 2, seed: 4 }), roughness: .96 });
  function pine(x, z, h, tone) {
    const leaf = tone ? pineLeaf2 : pineLeaf;
    const trunk = mat("#5f4a37", { map: textures.wood({ photo: "bark", base: "#5f4a37", dark: "#423224", light: "#7e6650", rx: 1, ry: 2, seed: 6 }), roughness: .92 });
    let px = x, py = .02;
    for (let i = 0; i < 4; i++) {
      const sh = h * .24, ox = Math.sin(i * 1.15 + x) * .12;
      cyl(.07 - i * .008, .1 - i * .008, sh, 7, trunk, px + ox, py + sh / 2, z, { rz: (i - 1) * .09, cast: false });
      py += sh * .92; px += ox * .45;
    }
    for (let i = 0; i < 5; i++) {
      const yy = h * (.5 + i * .1), rr = h * (.23 - i * .025);
      const fo = sphere(rr, leaf, px + Math.sin(i * 2.2) * .55, yy, z + Math.cos(i * 1.7) * .32, { sx: 1.5, sy: .4, sz: 1.1, seg: 10, cast: false, receive: false });
      sway.push({ m: fo, x: fo.position.x, y: yy, z: fo.position.z, ph: i * 1.4 + x });
    }
  }
  pine(-8.6, 4.2, 4.4, 0);
  pine(3.05, 4.85, 3.9, 1);
  const mapleLeaf = mat("#c26a3d", { map: textures.grass({ photo: "leaves", base: "#c26a3d", dark: "#944a27", light: "#e09061", rx: 2, ry: 2, seed: 7 }), roughness: .95 });
  cyl(.06, .09, 1.25, 7, mat("#5b4736", { map: textures.wood({ photo: "bark", base: "#5b4736", dark: "#3e2f24", light: "#7a6450", rx: 1, ry: 2, seed: 8 }), roughness: .9 }), 2.15, .63, 5.15, { rz: -.08 });
  [[2.15, 1.45, 5.18, .48], [1.82, 1.7, 5.12, .42], [2.45, 1.75, 5.25, .44], [2.12, 2.02, 5.18, .38]].forEach(([x, y, z, r], i) => {
    const fo = sphere(r, mapleLeaf, x, y, z, { sx: 1.2, sy: .62, sz: 1.05, seg: 9, cast: false, receive: false });
    sway.push({ m: fo, x, y: y, z, ph: i * 1.7 + 2 });
  });
  [[-3.0, 5.45, .44], [-1.75, 5.55, .34], [1.7, 5.5, .38], [3.35, 5.35, .46], [-.85, 4.75, .26], [1.6, 4.55, .22]].forEach(([x, z, r], i) => {
    sphere(r, i % 2 ? pineLeaf2 : pineLeaf, x, r * .74, z, { sx: 1.25, sy: .8, sz: 1.05, seg: 9, cast: false, receive: false });
  });
  /* potted plants on the engawa */
  const potted = [];
  [[-2.95, 3.82, .17], [-.15, 3.86, .14]].forEach(([x, z, r], i) => {
    cyl(.55 * r, .7 * r, .7 * r, 10, ceramic, x, .16 + .35 * r, z);
    for (let k = 0; k < 3; k++) {
      const fo = sphere(.16 + r * .4, i ? pineLeaf2 : pineLeaf, x + (k - 1) * .11, .3 + r + k * .07, z + ((k % 2) - .5) * .1, { sx: 1.05, sy: .85, sz: 1, seg: 8, cast: false });
      potted.push({ m: fo, x: fo.position.x, y: fo.position.y, z: fo.position.z, ph: k * 1.3 + i });
    }
  });
  /* fishing net rack, floats and crates near the gate */
  box(.06, 1.55, .06, deckWood, 2.22, .78, 4.24);
  box(.06, 1.5, .06, deckWood, 3.58, .76, 4.14);
  box(1.42, .05, .05, deckWood, 2.9, 1.54, 4.19, { ry: .07 });
  plane(1.32, .86, netMat, 2.9, 1.03, 4.19, { ry: .07 });
  for (let i = 0; i < 4; i++) sphere(.095, mat("#d9773a", { map: textures.plaster({ base: "#d9773a", rx: 1, ry: 1, seed: 4 }), roughness: .62 }), 2.42 + i * .28, .55 + (i % 2) * .55, 4.22, { cast: false });
  rbox(.58, .34, .4, .03, cabinet, 2.4, .19, 7.14, { ry: .12 });
  rbox(.52, .28, .36, .03, cabinet, 2.97, .16, 7.28, { ry: -.08 });
  for (let i = 0; i < 3; i++) sphere(.1, mat("#dd7d3e", { map: textures.plaster({ base: "#dd7d3e", rx: 1, ry: 1, seed: 5 }), roughness: .6 }), 2.3 + i * .15, .42, 7.12, { cast: false });
  /* boats resting on the bay */
  const boatMat = mat("#d9d4c4", { map: textures.wood({ photo: "plank", base: "#d9d4c4", dark: "#b2ada0", light: "#f0ebdc", planks: 5, rx: 2, ry: 1, seed: 12 }), roughness: .72 });
  const boatTrim = mat("#4f6a72", { map: textures.wood({ photo: "plank", base: "#4f6a72", dark: "#3a5057", light: "#6a868e", planks: 4, rx: 2, ry: 1, seed: 14 }), roughness: .6 });
  const boat = rbox(3.4, .42, 1.05, .22, boatMat, 6.1, -.25, 11.3, { ry: .38 });
  box(2.7, .12, .72, dark, 6.1, -.08, 11.3, { ry: .38 });
  box(.4, .55, .5, boatTrim, 7.25, -.02, 10.88, { ry: .38 });
  const boat2 = rbox(2.6, .34, .9, .2, boatMat, -8.5, -.32, 17.5, { ry: -.3 });
  box(2.0, .1, .6, dark, -8.5, -.18, 17.5, { ry: -.3 });
  [[-4.6, .92, 9.0], [1.8, .9, 10.4], [10.8, .88, 14.5]].forEach(([x, y, z]) => sphere(.16, mat("#d95f37", { map: textures.plaster({ base: "#d95f37", rx: 1, ry: 1, seed: 6 }), roughness: .55 }), x, y, z, { cast: false }));
  [[5.4, 8.55, .55], [8.3, 8.35, .75], [-6.2, 8.4, .6]].forEach(([x, z, r]) => sphere(r, rockMat, x, .28, z, { sx: 1.2, sy: .65, sz: 1, seg: 9, cast: false }));

  /* neighbouring tiled houses along the lane */
  function neighbour(x, z, w, d, h, body, seed) {
    const wm = mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed }), roughness: .93 });
    box(w, h, d, wm, x, h / 2, z, { receive: true });
    box(w, .52, d, timber, x, .26, z);
    box(w + .95, .2, d + 1.0, roofDark, x, h + .12, z);
    box(w + .5, .2, d + .6, roofMat, x, h + .34, z);
    box(w * .5, .82, .08, basic("#d9e4e7"), x - w * .18, h * .64, z + d / 2 + .05, { cast: false });
    box(w * .3, 1.1, .08, timber, x + w * .21, h * .44, z + d / 2 + .05, { cast: false });
    box(.12, h * .82, .12, timber, x - w / 2 - .04, h * .41, z + d / 2 + .08);
  }
  neighbour(-10.9, 2.2, 5.6, 5.0, 2.9, "#e9e1d0", 31);
  neighbour(10.7, 2.4, 5.2, 5.0, 3.1, "#eee6d6", 33);
  neighbour(-9.9, -4.4, 5.0, 4.6, 2.7, "#dfd7c7", 35);
  /* utility poles and wires on the lane */
  [-8.6, 6.4].forEach(x => {
    cyl(.12, .16, 6.8, 8, mat("#8d8b82", { map: textures.plaster({ base: "#8d8b82", rx: 1, ry: 3, seed: 13 }), roughness: .95 }), x, 3.4, 7.72, { cast: false });
    box(1.5, .09, .09, timberDark, x, 6.25, 7.72, { cast: false });
  });
  [[6.18, -.05], [5.96, .08]].forEach(([y, zoff]) => cyl(.012, .012, 38, 4, dark, -1.2, y, 7.72 + zoff, { rz: M / 2, cast: false }));
  /* Unzen hills behind the house and islands across the bay */
  cyl(2.5, 38, 22, 20, mat("#6b867c", { map: textures.grass({ photo: "leaves", base: "#6b867c", dark: "#506a60", light: "#87a196", rx: 10, ry: 4, seed: 21 }), roughness: .96 }), -22, 10, -54, { cast: false, receive: false });
  cyl(2, 44, 27, 22, mat("#5d7a70", { map: textures.grass({ photo: "leaves", base: "#5d7a70", dark: "#446057", light: "#77948a", rx: 10, ry: 4, seed: 22 }), roughness: .96 }), 6, 12, -62, { cast: false, receive: false });
  cyl(2.4, 34, 19, 20, mat("#769083", { map: textures.grass({ photo: "leaves", base: "#769083", dark: "#5a7468", light: "#92ac9e", rx: 10, ry: 4, seed: 23 }), roughness: .96 }), 32, 9, -50, { cast: false, receive: false });
  sphere(13, mat("#6f8b80", { map: textures.grass({ photo: "leaves", base: "#6f8b80", dark: "#546f65", light: "#8ba79b", rx: 6, ry: 2, seed: 24 }), roughness: .96 }), -24, .2, 62, { sx: 1.9, sy: .3, sz: .7, seg: 16, cast: false, receive: false });
  sphere(11, mat("#7b9588", { map: textures.grass({ photo: "leaves", base: "#7b9588", dark: "#5f796d", light: "#97b1a4", rx: 6, ry: 2, seed: 25 }), roughness: .96 }), 26, .1, 68, { sx: 1.6, sy: .28, sz: .65, seg: 16, cast: false, receive: false });

  /* ---------- house shell: floors, walls and tiled roof ---------- */
  box(6.72, .12, 4.64, woodFloor, 0, .10, -.66, { receive: true });
  box(6.72, .10, 1.32, genkanTile, 0, .01, 2.32, { cast: false, receive: true });
  box(6.6, .16, .12, timber, 0, .14, 1.66);
  box(6.74, .2, .2, stoneMat, 0, .06, 3.08, { cast: false });
  box(6.74, .2, .2, stoneMat, 0, .06, -3.08, { cast: false });
  box(.2, .2, 5.96, stoneMat, -3.47, .06, 0, { cast: false });
  box(.2, .2, 5.96, stoneMat, 3.47, .06, 0, { cast: false });
  box(6.72, 2.8, .16, extGround, 0, 1.42, -3.02);
  box(.16, 2.8, 5.88, extGround, -3.44, 1.42, 0);
  box(.16, 2.8, 5.88, extGround, 3.44, 1.42, 0);
  box(.56, 2.8, .16, extGround, -3.08, 1.42, 3.02);
  box(2.7, .86, .16, extGround, -1.45, .43, 3.02);
  box(2.7, .44, .16, extGround, -1.45, 2.6, 3.02);
  box(1.65, 2.8, .16, extGround, .725, 1.42, 3.02);
  box(1.2, .5, .16, extGround, 2.15, 2.57, 3.02);
  box(.61, 2.8, .16, extGround, 3.055, 1.42, 3.02);
  box(6.84, .26, .05, timber, 0, .16, 3.11, { cast: false });
  box(6.84, .26, .05, timber, 0, .16, -3.11, { cast: false });
  box(.05, .26, 6.08, timber, -3.53, .16, 0, { cast: false });
  box(.05, .26, 6.08, timber, 3.53, .16, 0, { cast: false });
  /* timber battens on the entry-side front wall */
  [.5, .78, 1.06].forEach(y => box(1.6, .05, .03, timber, .725, y, 3.115, { cast: false }));
  /* front shoji screens facing the garden */
  [-2.33, -1.45, -.57].forEach(x => plane(.86, 1.46, shojiMat, x, 1.62, 3.045));
  [-2.8, -1.9, -1.0, -.1].forEach(x => box(.065, 1.56, .08, timber, x, 1.62, 3.07, { cast: false }));
  box(2.74, .08, .1, timber, -1.45, .88, 3.07, { cast: false });
  box(2.74, .08, .1, timber, -1.45, 2.36, 3.07, { cast: false });
  /* open sliding entry door, frame and indigo noren */
  [1.55, 2.75].forEach(x => box(.1, 2.32, .12, timber, x, 1.22, 3.07));
  box(1.3, .1, .12, timber, 2.15, 2.32, 3.07);
  box(.5, 2.18, .055, cabinet, 2.5, 1.15, 3.09);
  for (let i = 0; i < 5; i++) box(.035, 1.85, .03, timberDark, 2.29 + i * .105, 1.15, 3.13, { cast: false });
  cyl(.025, .025, 1.42, 6, timberDark, 2.15, 2.25, 3.2, { rz: M / 2, cast: false });
  const norenPanels = [];
  for (let i = 0; i < 3; i++) {
    const p = box(.35, .46, .025, fabricIndigo, 1.75 + i * .39, 2.0, 3.21, { cast: false });
    box(.05, .12, .012, basic("#efe7d4"), 1.75 + i * .39, 2.02, 3.23, { cast: false });
    norenPanels.push({ m: p, ph: i * 1.3 });
  }
  /* engawa deck outside the living room */
  box(3.72, .08, .88, deckWood, -1.35, .12, 3.62, { receive: true });
  box(3.69, .16, .12, timber, -1.35, .06, 4.04, { cast: false });
  box(.1, .16, .8, timber, -3.145, .06, 3.6, { cast: false });
  box(.1, .16, .8, timber, .445, .06, 3.6, { cast: false });
  rbox(.9, .12, .38, .04, stoneMat, -1.5, .06, 4.32, { cast: false, receive: true });
  /* upper exterior walls with the sea-view window opening */
  box(.16, 2.32, 5.88, upWall, -3.44, 4.02, 0);
  box(.16, 2.32, 5.88, upWall, 3.44, 4.02, 0);
  box(6.72, 2.32, .16, upWall, 0, 4.02, -3.02);
  box(1.71, 2.32, .16, upWall, -2.505, 4.02, 3.02);
  box(1.71, 2.32, .16, upWall, 2.505, 4.02, 3.02);
  box(3.3, .76, .16, upWall, 0, 3.24, 3.02);
  box(3.3, .4, .16, upWall, 0, 4.98, 3.02);
  box(6.84, .2, .1, timber, 0, 2.86, 3.07);
  box(.1, .2, 6.08, timber, -3.53, 2.86, 0);
  box(.1, .2, 6.08, timber, 3.53, 2.86, 0);
  box(6.84, .2, .1, timber, 0, 2.86, -3.07);
  /* upper window frame, glazing and balcony */
  [-1.7, 1.7].forEach(x => box(.09, 1.25, .14, timber, x, 4.2, 3.08));
  box(3.4, .09, .14, timber, 0, 4.8, 3.08);
  [-.55, .55].forEach(x => box(.055, 1.2, .09, timber, x, 4.2, 3.08, { cast: false }));
  [-1.12, 0, 1.12].forEach(x => plane(1.05, 1.13, glassMat, x, 4.2, 3.1));
  box(3.45, .09, .24, timber, 0, 3.58, 3.13);
  box(3.92, .07, 1.0, deckWood, 0, 3.02, 3.52, { receive: true });
  box(3.92, .07, .09, timber, 0, 3.92, 4.0);
  [-1.92, -.96, 0, .96, 1.92].forEach(x => box(.07, .86, .07, timber, x, 3.49, 4.0));
  for (let i = 0; i < 9; i++) box(.032, .7, .032, timber, -1.6 + i * .4, 3.5, 4.0, { cast: false });
  /* tiled gable roof, ridge cap and raised tile ribs */
  const slope = Math.atan2(1.0, 4.1);
  box(8.1, .14, 4.24, roofMat, 0, 5.5, 2.04, { rx: slope });
  box(8.1, .14, 4.24, roofMat, 0, 5.5, -2.04, { rx: -slope });
  box(8.2, .18, .36, roofDark, 0, 6.07, 0);
  box(8.12, .08, .14, roofDark, 0, 5.0, 4.07);
  box(8.12, .08, .14, roofDark, 0, 5.0, -4.07);
  for (let i = 0; i < 9; i++) {
    const x = -3.76 + i * .94;
    box(.085, .06, 4.22, roofRib, x, 5.6, 2.064, { rx: slope, cast: false });
    box(.085, .06, 4.22, roofRib, x, 5.6, -2.064, { rx: -slope, cast: false });
  }
  /* eave rafters, ridge end caps, gutters and downpipes */
  for (let i = 0; i < 9; i++) {
    const x = -3.7 + i * .925;
    box(.065, .075, .64, timber, x, 4.93, 3.86, { rx: slope, cast: false });
    box(.065, .075, .64, timber, x, 4.93, -3.86, { rx: -slope, cast: false });
  }
  [-4.15, 4.15].forEach(x => box(.1, .26, .42, roofDark, x, 6.07, 0, { cast: false }));
  box(8.34, .07, .13, steel, 0, 4.9, 4.15, { cast: false });
  box(8.34, .07, .13, steel, 0, 4.9, -4.15, { cast: false });
  [4.08, -4.08].forEach(x => {
    cyl(.04, .04, 4.82, 8, steel, x, 2.45, 4.05, { cast: false });
    cyl(.04, .04, 4.82, 8, steel, x, 2.45, -4.05, { cast: false });
  });
  [-1.45, 0, 1.45].forEach(lz => {
    const wy = 5.5 - lz * Math.sin(slope), wz = 2.04 + lz * Math.cos(slope);
    box(8.06, .04, .07, roofDark, 0, wy + .1, wz + .02, { rx: slope, cast: false });
    const wy2 = 5.5 + lz * Math.sin(slope), wz2 = -2.04 + lz * Math.cos(slope);
    box(8.06, .04, .07, roofDark, 0, wy2 + .1, wz2 - .02, { rx: -slope, cast: false });
  });
  /* gable ends in plaster */
  for (let i = 0; i < 5; i++) {
    const w = 6.85 * (1 - i / 4.9);
    box(.13, .16, Math.max(.3, w), upWall, -3.42, 5.25 + i * .15, 0);
    box(.13, .16, Math.max(.3, w), upWall, 3.42, 5.25 + i * .15, 0);
  }
  /* second-floor slab cut around the stairwell, and the open staircase */
  box(5.56, .16, 5.88, ceilWood, -.58, 2.9, 0, { receive: true });
  box(1.16, .16, 2.04, ceilWood, 2.78, 2.9, -1.92);
  box(1.16, .16, 1.44, ceilWood, 2.78, 2.9, 2.22);
  for (let i = 0; i < 11; i++) {
    const sy = .16 + (i + 1) * .235, sz = 1.32 - i * .2;
    box(1.02, .075, .23, deckWood, 2.8, sy - .0375, sz);
    box(.98, .16, .04, deckWood, 2.8, sy - .16, sz - .095);
    box(.045, sy - .16, .05, cabinet, 2.27, .08 + (sy - .16) / 2, sz + .07, { cast: false });
    box(.045, sy - .16, .05, cabinet, 3.33, .08 + (sy - .16) / 2, sz + .07, { cast: false });
  }
  box(.07, .85, .07, timber, 2.2, 3.42, -.86);
  box(.07, .85, .07, timber, 2.2, 3.42, .3);
  box(.07, .85, .07, timber, 2.2, 3.42, 1.44);
  box(.06, .06, 2.38, timber, 2.2, 3.86, .3);
  box(1.2, .06, .06, timber, 2.82, 3.86, -.86);
  box(.06, .85, .06, timber, 3.38, 3.42, -.86);

  /* ---------- ground-floor partitions and ceiling beams ---------- */
  box(.74, 2.66, .12, intWall, -3.07, 1.49, -1.08);
  box(.8, .48, .12, intWall, -2.3, 2.58, -1.08);
  box(1.35, 2.66, .12, intWall, -1.225, 1.49, -1.08);
  box(.7, .48, .12, intWall, -.2, 2.58, -1.08);
  box(.31, 2.66, .12, intWall, .305, 1.49, -1.08);
  box(.12, 2.66, 1.38, intWall, .46, 1.49, -.39);
  box(.12, .48, 1.0, intWall, .46, 2.58, .8);
  box(.12, 2.66, .28, intWall, .46, 1.49, 1.44);
  box(.12, 2.66, 1.88, intWall, -1.05, 1.49, -2.08);
  box(.035, .9, 3.58, timber, -3.325, .61, .85, { cast: false });
  box(3.4, .72, .035, timber, -1.45, .55, -1.025, { cast: false });
  [-2.2, -.75, .7, 2.15].forEach(z => box(6.76, .13, .16, timber, 0, 2.74, z, { cast: false }));

  /* tatami living room: renewed mats, low table, tansu and shoji window */
  plane(3.56, 3.64, tatamiMat, -1.48, .172, .87, { rx: -M / 2 });
  [-2.4, -1.5, -.6].forEach(x => box(.025, .008, 3.56, tatamiEdge, x, .178, .87, { cast: false }));
  box(3.5, .008, .025, tatamiEdge, -1.48, .178, .06, { cast: false });
  rbox(1.45, .07, .82, .025, deckWood, -1.45, .49, .85);
  [[-.55, .62], [-.55, 1.12], [.55, .62], [.55, 1.12]].forEach(([dx, dz]) => rbox(.7, .06, .03, .012, cabinet, -1.45 + dx, .42, dz));
  [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]].forEach(([dx, dz]) => rbox(.075, .295, .075, .02, cabinet, -1.45 + dx, .3075, .85 + dz));
  rbox(.55, .025, .36, .012, dark, -1.35, .539, .9);
  cyl(.1, .13, .17, 12, ceramic, -1.3, .635, .88);
  cyl(.02, .03, .12, 8, ceramic, -1.16, .63, .85, { rz: -.9 });
  cyl(.045, .05, .065, 10, porcelain, -1.62, .585, .98);
  cyl(.04, .045, .06, 10, porcelain, -1.77, .58, .84);
  rbox(.62, .09, .62, .06, fabricIndigo, -2.25, .24, .9, { ry: .12 });
  rbox(.62, .09, .62, .06, fabricOchre, -.78, .24, 1.24, { ry: -.15 });
  rbox(.46, .95, 1.35, .035, cabinet, -3.1, .648, 1.1);
  [.38, .63, .88].forEach(y => rbox(.025, .2, .98, .01, deckWood, -2.86, y, 1.1));
  [.72, 1.48].forEach(z => [.38, .63, .88].forEach(y => sphere(.022, dark, -2.84, y, z, { seg: 6, cast: false })));
  cyl(.035, .045, .22, 8, ceramic, -3.08, 1.235, .62);
  [[-3.08, 1.38, .62, .18], [-3.16, 1.53, .55, .14], [-3.02, 1.51, .7, .13]].forEach(([x, y, z, r]) => sphere(r, pineLeaf2, x, y, z, { sx: 1.2, sy: .7, sz: 1, seg: 7, cast: false }));
  const scrollTex = tex(96, 144, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "#f2e8d2"); gr.addColorStop(.55, "#ece0c6"); gr.addColorStop(1, "#e3d5b8");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) { g.fillStyle = "rgba(140,120,90," + (.03 + (i % 5) * .01) + ")"; g.fillRect((i * 37) % w, (i * 53) % h, 1 + (i % 3), 5 + (i % 7)); }
    g.fillStyle = "#b9a37a"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
    g.fillStyle = "#8f7a55"; g.fillRect(0, 10, w, 2); g.fillRect(0, h - 12, w, 2);
    g.fillStyle = "rgba(90,100,95,.22)";
    g.beginPath(); g.moveTo(6, h * .62); g.quadraticCurveTo(w * .28, h * .32, w * .48, h * .56); g.quadraticCurveTo(w * .68, h * .74, w - 6, h * .46); g.lineTo(w - 6, h * .78); g.lineTo(6, h * .78); g.closePath(); g.fill();
    g.fillStyle = "rgba(58,66,64,.5)";
    g.beginPath(); g.moveTo(6, h * .72); g.quadraticCurveTo(w * .32, h * .48, w * .55, h * .66); g.quadraticCurveTo(w * .78, h * .78, w - 6, h * .58); g.lineTo(w - 6, h * .84); g.lineTo(6, h * .84); g.closePath(); g.fill();
    g.strokeStyle = "rgba(40,38,34,.65)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(w * .5, h * .16); g.bezierCurveTo(w * .22, h * .38, w * .74, h * .52, w * .38, h * .72); g.stroke();
    g.fillStyle = "rgba(168,52,38,.85)"; g.fillRect(w * .66, h * .8, 9, 9);
    g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(w * .66 + 2, h * .8 + 2, 2, 5);
  }, { rx: 1, ry: 1 });
  plane(.6, 1.1, mat("#f1e7d3", { map: scrollTex, roughness: .92, side: "double" }), -2.0, 1.72, -1.005);
  cyl(.012, .012, .68, 6, timberDark, -1.45, 2.48, .85, { cast: false });
  cyl(.18, .3, .28, 12, warmGlow, -1.45, 2.1, .85);
  const livingLamp = light.point("#ffd9a6", .9, -1.45, 1.95, .85, { distance: 7, decay: 1.2 });
  cyl(.14, .18, .26, 10, ceramic, -2.95, .29, 2.52);
  [[-2.95, .62, 2.52, .22], [-3.08, .8, 2.58, .18], [-2.82, .74, 2.46, .17]].forEach(([x, y, z, r], i) => {
    const fo = sphere(r, pineLeaf2, x, y, z, { sx: 1.1, sy: .9, sz: 1, seg: 8, cast: false });
    potted.push({ m: fo, x, y, z, ph: i * 1.1 + 4 });
  });

  /* genkan: tile step, shoe cabinet, sandals and lantern */
  rbox(.36, .92, 1.05, .03, cabinet, 3.05, .52, 2.25);
  rbox(.39, .05, 1.09, .015, deckWood, 3.05, 1.005, 2.25, { cast: false });
  [.55, .85].forEach(y => rbox(.03, .25, .92, .012, deckWood, 2.855, y, 2.25));
  [.55, .85].forEach(y => [2.0, 2.5].forEach(z => sphere(.022, steel, 2.825, y, z, { seg: 6, cast: false })));
  [[1.95, 2.52], [2.12, 2.62]].forEach(([x, z], i) => box(.22, .055, .1, dark, x, .09, z, { ry: .25 - i * .4 }));
  box(.22, .07, .1, cabinet, 1.93, .1, 2.48, { ry: .3 });
  cyl(.12, .14, .5, 10, dark, .98, .31, 2.82);
  [[.94, .9, .12], [1.03, .88, -.1]].forEach(([x, y, rz]) => cyl(.022, .022, .95, 6, fabricIndigo, x, y, 2.78, { rz }));
  box(.04, .68, .46, timber, 3.35, 1.62, 2.1, { cast: false });
  plane(.38, .6, basic("#b9cdd2", { side: "double" }), 3.325, 1.62, 2.1, { ry: -M / 2 });
  cyl(.012, .012, .5, 6, timberDark, 2.1, 2.55, 2.35, { cast: false });
  cyl(.14, .2, .22, 10, warmGlow, 2.1, 2.2, 2.35);

  /* kitchen: rebuilt counter, sink, stove, hood, shelves and small table */
  rbox(2.35, .86, .62, .02, cabinet, 1.85, .59, -2.68);
  box(2.25, .08, .5, dark, 1.85, .21, -2.69, { cast: false });
  rbox(2.42, .06, .68, .02, counter, 1.85, 1.05, -2.68);
  [1.05, 1.78, 2.5].forEach(x => {
    rbox(.66, .62, .025, .012, deckWood, x, .56, -2.355);
    rbox(.22, .025, .025, .01, steel, x, .78, -2.335, { cast: false });
  });
  /* sink: steel rim strips around a recessed basin */
  const basinMat = mat("#6b7475", { map: textures.stone({ photo: "metal", base: "#6b7475", dark: "#4e5657", light: "#8c9596", rx: 1, ry: 1 }), roughness: .35, metalness: .5 });
  rbox(.66, .03, .06, .01, steel, 1.34, 1.095, -2.86);
  rbox(.66, .03, .06, .01, steel, 1.34, 1.095, -2.46);
  rbox(.06, .03, .34, .01, steel, 1.04, 1.095, -2.66);
  rbox(.06, .03, .34, .01, steel, 1.64, 1.095, -2.66);
  rbox(.54, .014, .34, .006, basinMat, 1.34, 1.092, -2.66);
  cyl(.022, .022, .28, 8, steel, 1.34, 1.23, -2.88);
  box(.04, .035, .22, steel, 1.34, 1.37, -2.78, { cast: false });
  cyl(.02, .02, .09, 6, steel, 1.34, 1.31, -2.68, { cast: false });
  rbox(.58, .03, .44, .01, dark, 2.46, 1.095, -2.66);
  const burnerMat = mat("#454a4b", { map: textures.stone({ photo: "metal", base: "#454a4b", dark: "#2f3334", light: "#646a6c", rx: 1, ry: 1 }), roughness: .5, metalness: .45 });
  [2.32, 2.6].forEach(x => cyl(.13, .13, .025, 12, burnerMat, x, 1.1225, -2.66, { cast: false }));
  cyl(.1, .13, .18, 12, steel, 2.6, 1.22, -2.66);
  box(.2, .025, .035, dark, 2.6, 1.34, -2.66, { cast: false });
  /* range hood and duct */
  rbox(1.0, .12, .5, .03, steel, 2.46, 2.02, -2.68, { cast: false });
  box(.24, .72, .24, steel, 2.46, 2.46, -2.78, { cast: false });
  box(2.42, .54, .03, kitchenTile, 1.85, 1.35, -2.93, { cast: false });
  rbox(1.8, .06, .3, .015, cabinet, 1.85, 2.02, -2.79, { cast: false });
  [1.1, 2.6].forEach(x => box(.05, .05, .26, cabinet, x, 1.96, -2.79, { cast: false }));
  [1.25, 1.55, 1.87, 2.2, 2.5].forEach((x, i) => { const h = .16 + (i % 2) * .06; cyl(.07, .08, h, 10, i % 2 ? ceramic : porcelain, x, 2.05 + h / 2, -2.79); });
  rbox(.95, .06, .72, .02, deckWood, 1.55, .73, -.15);
  rbox(.7, .06, .03, .012, cabinet, 1.55, .665, -.40);
  rbox(.7, .06, .03, .012, cabinet, 1.55, .665, .10);
  rbox(.03, .06, .5, .012, cabinet, 1.20, .665, -.15);
  rbox(.03, .06, .5, .012, cabinet, 1.90, .665, -.15);
  [[-.38, -.28], [.38, -.28], [-.38, .28], [.38, .28]].forEach(([dx, dz]) => rbox(.06, .55, .06, .016, cabinet, 1.55 + dx, .435, -.15 + dz));
  [[1.05, -.5, .2], [2.02, .22, -.15]].forEach(([x, z, ry]) => {
    rbox(.36, .05, .36, .015, deckWood, x, .47, z, { ry });
    [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => rbox(.045, .29, .045, .012, cabinet, x + dx, .305, z + dz));
  });
  cyl(.14, .1, .08, 12, porcelain, 1.45, .8, -.15);
  sphere(.055, mat("#d98632", { map: textures.plaster({ base: "#d98632", rx: 1, ry: 1, seed: 7 }), roughness: .6 }), 1.42, .87, -.13, { seg: 8, cast: false });
  sphere(.055, mat("#7f9b4d", { map: textures.plaster({ base: "#7f9b4d", rx: 1, ry: 1, seed: 8 }), roughness: .6 }), 1.51, .865, -.11, { seg: 8, cast: false });
  /* fridge with two doors and handles */
  rbox(.58, 1.45, .62, .04, white, 2.99, .885, -1.15);
  rbox(.54, .7, .03, .012, white, 2.99, 1.24, -.825);
  rbox(.54, .66, .03, .012, white, 2.99, .52, -.825);
  rbox(.36, .022, .025, .01, steel, 2.99, 1.52, -.795, { cast: false });
  rbox(.36, .022, .025, .01, steel, 2.99, .86, -.795, { cast: false });
  cyl(.012, .012, .46, 6, timberDark, 1.55, 2.58, -.15, { cast: false });
  cyl(.16, .28, .25, 12, warmGlow, 1.55, 2.23, -.15);
  const kitchenLamp = light.point("#ffe2b8", .85, 1.9, 2.0, 1.0, { distance: 7, decay: 1.2 });
  /* utility room behind the kitchen */
  rbox(.62, .86, .6, .03, white, -.45, .59, -2.67);
  cyl(.2, .2, .04, 14, basic("#b9c6cb"), -.45, .68, -2.355, { rx: M / 2 });
  rbox(.4, .05, .3, .012, cabinet, -.3, 1.65, -2.79, { cast: false });
  [[-.45, 1.81], [-.17, 1.81]].forEach(([x, y]) => rbox(.22, .26, .28, .02, cabinet, x, y, -2.79));
  rbox(.35, .3, .35, .03, mat("#d8d2c2", { map: textures.grass({ photo: "thatch", base: "#d8d2c2", dark: "#b3ac9c", light: "#efe9da", rx: 1, ry: 1 }), roughness: .8 }), .15, .31, -2.2, { ry: .2 });

  /* bath: pale tile, hinoki tub, stool, bucket and bright high window */
  box(2.15, .06, 1.78, bathFloor, -2.18, .17, -2.06, { receive: true });
  box(2.1, 1.75, .04, bathTile, -2.17, 1.05, -2.94, { cast: false });
  box(.04, 1.75, 1.72, bathTile, -3.32, 1.05, -2.06, { cast: false });
  box(.04, 1.75, 1.72, bathTile, -1.11, 1.05, -2.06, { cast: false });
  box(.55, 1.75, .04, bathTile, -2.96, 1.05, -1.16, { cast: false });
  box(.78, 1.75, .04, bathTile, -1.51, 1.05, -1.16, { cast: false });
  /* open stave tub: walls, rim, iron hoops and visible water */
  rbox(1.2, .11, .8, .04, hinoki, -2.52, .255, -2.42, { cast: false });
  rbox(1.2, .52, .08, .03, hinoki, -2.52, .56, -2.78);
  rbox(1.2, .52, .08, .03, hinoki, -2.52, .56, -2.06);
  rbox(.08, .52, .64, .03, hinoki, -3.08, .56, -2.42);
  rbox(.08, .52, .64, .03, hinoki, -1.96, .56, -2.42);
  box(.1, .07, .82, hinoki, -3.1, .835, -2.42, { cast: false });
  box(.1, .07, .82, hinoki, -1.94, .835, -2.42, { cast: false });
  box(1.06, .07, .09, hinoki, -2.52, .835, -2.81, { cast: false });
  box(1.06, .07, .09, hinoki, -2.52, .835, -2.03, { cast: false });
  box(1.24, .025, .045, steel, -2.52, .5, -2.825, { cast: false });
  box(1.24, .025, .045, steel, -2.52, .5, -2.015, { cast: false });
  box(.045, .025, .84, steel, -3.125, .5, -2.42, { cast: false });
  box(.045, .025, .84, steel, -1.915, .5, -2.42, { cast: false });
  const bathWaterMat = mat("#7fa8ab", { map: textures.water({ base: "#3f7a80", light: "#9cc8c8", dark: "#245055", rx: 2, ry: 2, seed: 6 }), transparent: true, opacity: .82, roughness: .12, metalness: .15, depthWrite: false });
  plane(1.02, .64, bathWaterMat, -2.52, .77, -2.42, { rx: -M / 2, cast: false });
  const bathMatMat = mat("#d9d3c4", { map: textures.fabric({ photo: "linen", base: "#d9d3c4", dark: "#b3ac9c", light: "#f1ebdd", rx: 2, ry: 2 }), roughness: .92 });
  rbox(.6, .03, .4, .015, bathMatMat, -2.45, .215, -1.65, { cast: false });
  cyl(.015, .015, .5, 6, steel, -1.1, 1.5, -1.65, { rx: M / 2, cast: false });
  rbox(.025, .45, .28, .01, bathMatMat, -1.085, 1.27, -1.65, { cast: false });
  rbox(.42, .045, .42, .015, hinoki, -1.55, .4225, -1.55);
  [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => rbox(.045, .25, .045, .012, hinoki, -1.55 + dx, .335, -1.55 + dz));
  cyl(.15, .13, .22, 10, mat("#b9c1bf", { map: textures.stone({ photo: "metal", base: "#b9c1bf", dark: "#8f9593", light: "#d8dedc", rx: 1, ry: 1 }), roughness: .5, metalness: .4 }), -1.55, .31, -2.15);
  cyl(.12, .12, .035, 10, steel, -1.38, 1.9, -2.5, { rx: M / 2 });
  plane(.42, .34, brightGlow, -1.42, 2.0, -2.912);
  box(.5, .06, .07, timber, -1.42, 2.2, -2.92, { cast: false });
  box(.5, .06, .07, timber, -1.42, 1.8, -2.92, { cast: false });
  [ -1.66, -1.18].forEach(x => box(.06, .4, .07, timber, x, 2.0, -2.92, { cast: false }));
  rbox(.18, .04, .55, .015, hinoki, -1.22, 1.15, -1.78, { cast: false });
  [.04, .07, .1].forEach((h, i) => cyl(.035, .04, h * 3, 8, i === 1 ? ceramic : porcelain, -1.22, 1.17 + h * 1.5, -1.92 + i * .11));
  const bathLamp = light.point("#ffe6c2", .6, -2.1, 1.8, -2.02, { distance: 4.5, decay: 1.3 });

  /* ---------- upper room: tatami, low table, tansu, futon and sea window ---------- */
  box(6.72, .08, 6.1, ceilWood, 0, 5.16, 0, { cast: false });
  [-2.0, -.4, 1.2, 2.5].forEach(z => box(6.7, .14, .18, timber, 0, 5.05, z, { cast: false }));
  plane(3.1, 2.8, tatamiMat, -1.3, 2.986, .8, { rx: -M / 2 });
  [-2.1, -1.2, -.3].forEach(x => box(.025, .008, 2.72, tatamiEdge, x, 2.992, .8, { cast: false }));
  rbox(1.15, .055, .7, .018, deckWood, -1.2, 3.31, .85);
  rbox(.8, .05, .03, .01, cabinet, -1.2, 3.26, .65);
  rbox(.8, .05, .03, .01, cabinet, -1.2, 3.26, 1.05);
  rbox(.03, .05, .4, .01, cabinet, -1.5, 3.26, .85);
  rbox(.03, .05, .4, .01, cabinet, -.9, 3.26, .85);
  [[-.46, -.24], [.46, -.24], [-.46, .24], [.46, .24]].forEach(([dx, dz]) => rbox(.055, .315, .055, .015, cabinet, -1.2 + dx, 3.1475, .85 + dz));
  cyl(.085, .11, .14, 12, ceramic, -1.12, 3.405, .82);
  cyl(.04, .045, .055, 10, porcelain, -1.42, 3.365, .95);
  cyl(.04, .045, .055, 10, porcelain, -1.3, 3.365, .74);
  rbox(.6, .08, .6, .05, fabricIndigo, -1.95, 3.03, .9, { ry: .1 });
  rbox(.6, .08, .6, .05, fabricOchre, -.5, 3.03, 1.2, { ry: -.12 });
  rbox(.44, .9, 1.25, .035, cabinet, -3.12, 3.43, .35);
  [3.15, 3.4, 3.65].forEach(y => rbox(.025, .2, .94, .01, deckWood, -2.885, y, .35));
  [.05, .65].forEach(z => [3.15, 3.4, 3.65].forEach(y => sphere(.022, dark, -2.865, y, z, { seg: 6, cast: false })));
  sphere(.085, ceramic, -3.1, 3.965, -.1, { seg: 10 });
  cyl(.03, .04, .2, 8, ceramic, -3.1, 4.13, -.1);
  [[-3.08, 4.22, -.1, .2], [-3.17, 4.38, -.17, .15], [-3.0, 4.35, -.02, .13]].forEach(([x, y, z, r]) => sphere(r, pineLeaf2, x, y, z, { sx: 1.2, sy: .75, sz: 1, seg: 7, cast: false }));
  rbox(1.25, .22, .85, .08, bathMatMat, -2.65, 3.09, -1.85, { ry: .06 });
  rbox(.56, .18, .66, .06, mat("#e9e3d4", { map: textures.fabric({ photo: "linen", base: "#e9e3d4", dark: "#c4bfb0", light: "#fbf6ea", rx: 2, ry: 2 }), roughness: .95 }), -2.6, 3.24, -1.85, { ry: .06 });
  rbox(.5, .12, .3, .05, white, -2.9, 3.39, -1.85, { ry: .06 });
  rbox(.56, .05, .5, .015, deckWood, 1.72, 3.24, 1.95, { ry: -.12 });
  [[-.22, -.19], [.22, -.19], [-.22, .19], [.22, .19]].forEach(([dx, dz]) => rbox(.045, .255, .045, .012, cabinet, 1.72 + dx, 3.1075, 1.95 + dz));
  cyl(.14, .18, .26, 10, ceramic, 2.35, 3.11, 2.5);
  [[2.35, 3.42, 2.5, .22], [2.2, 3.58, 2.55, .17], [2.5, 3.54, 2.46, .16]].forEach(([x, y, z, r], i) => {
    const fo = sphere(r, pineLeaf2, x, y, z, { sx: 1.15, sy: .85, sz: 1, seg: 8, cast: false });
    potted.push({ m: fo, x, y, z, ph: i * 1.2 + 7 });
  });
  cyl(.012, .012, .5, 6, timberDark, -.4, 4.87, .8, { cast: false });
  cyl(.17, .29, .27, 12, warmGlow, -.4, 4.58, .8);
  const upperLamp = light.point("#ffd9a8", .65, -.4, 4.6, .8, { distance: 6, decay: 1.2 });

  /* ---------- subtle sea-air motion ---------- */
  const norenBase = norenPanels.map(n => n.m.rotation.x);
  ctx.onFrame(now => {
    if (reduceMotion) {
      livingLamp.intensity = .9; kitchenLamp.intensity = .85; bathLamp.intensity = .6; upperLamp.intensity = .65;
      return;
    }
    const t = now * .001;
    waterTex.offset.x = (waterTex.offset.x + .00045) % 1;
    waterTex.offset.y = (waterTex.offset.y + .00018) % 1;
    boat.position.y = -.25 + Math.sin(t * .9) * .035;
    boat.rotation.z = Math.sin(t * .7) * .028;
    boat2.position.y = -.32 + Math.sin(t * .75 + 1.3) * .03;
    boat2.rotation.z = Math.sin(t * .6 + .8) * .025;
    norenPanels.forEach((n, i) => {
      n.m.rotation.x = norenBase[i] + Math.sin(t * 1.5 + n.ph) * .09;
      n.m.position.z = 3.21 + Math.sin(t * 1.15 + n.ph) * .02;
    });
    sway.forEach(s => {
      const a = Math.sin(t * .8 + s.ph);
      s.m.position.x = s.x + a * .025;
      s.m.position.z = s.z + Math.cos(t * .65 + s.ph) * .018;
      s.m.rotation.z = a * .04;
      s.m.rotation.x = Math.cos(t * .55 + s.ph * .7) * .025;
    });
    potted.forEach(p => {
      p.m.position.y = p.y + Math.sin(t * 1.1 + p.ph) * .008;
      p.m.rotation.z = Math.sin(t * .9 + p.ph) * .03;
    });
  });

  return {
    fov: 61,
    exposure: .96,
    shots: [
      { key: "Lane", title: "Tiled house above the fishing lane", text: "The house faces the sea across a narrow village lane, with tiled roofs, a low garden wall and the Unzen hills behind.", eye: V(-6.4, 1.78, 7.05), look: V(.2, 2.2, 2.4), hold: 3.4 },
      { key: "Genkan", title: "Genkan with a tile step and noren", text: "A cool tiled genkan sits below the raised timber floor, with a shoe cabinet, geta sandals and an indigo noren at the open door.", eye: V(1.1, 1.58, 1.95), look: V(2.35, 1.15, 2.72), hold: 3.0, travel: 5.0,
        via: [V(-3.5, 1.74, 6.6), V(-1.6, 1.72, 6.62), V(-.15, 1.7, 6.5), V(.2, 1.68, 5.5), V(.4, 1.65, 4.85), V(1.45, 1.63, 4.35), V(1.86, 1.62, 3.85), V(1.9, 1.6, 3.35), V(1.86, 1.58, 2.85), V(1.4, 1.58, 2.2)],
        lookVia: [V(-2.0, 1.7, 4.2), V(1.0, 1.6, 3.5), V(2.5, 1.25, 2.7)] },
      { key: "Living", title: "Tatami room facing the sea garden", text: "Renewed tatami mats, a low table and dark tansu fill the living room, with shoji screens opening toward the sea-facing garden.", eye: V(.05, 1.58, -.35), look: V(-2.25, 1.0, 1.55), hold: 3.1, travel: 4.4,
        via: [V(.85, 1.6, 1.45), V(.5, 1.6, .8), V(.15, 1.6, .1)],
        lookVia: [V(-.4, 1.35, 1.4), V(-1.6, 1.1, 1.55)] },
      { key: "Kitchen", title: "Refreshed kitchen with tile and timber", text: "Pale tile, a steel sink and a compact gas stove sit above new cabinets in the kitchen, beside a small dining table.", eye: V(.8, 1.6, .85), look: V(2.25, 1.05, -2.35), hold: 3.1, travel: 4.0,
        via: [V(.18, 1.6, .2), V(.55, 1.6, .8), V(.85, 1.6, .95)] },
      { key: "Bath", title: "Bath with a hinoki tub", text: "A pale tiled bathroom holds a deep hinoki soaking tub, a wooden stool and a bucket beside the frosted window and simple shelf.", eye: V(-1.62, 1.58, -1.52), look: V(-2.42, .82, -2.45), hold: 3.0, travel: 4.6,
        via: [V(.25, 1.6, .75), V(.25, 1.6, .2), V(-.2, 1.6, -.45), V(-2.3, 1.6, -.55), V(-2.3, 1.6, -1.3), V(-1.95, 1.6, -1.42)],
        lookVia: [V(-1.3, 1.35, -.9), V(-2.0, 1.05, -1.8)] },
      { key: "Seaview", title: "Upstairs room with a sea view", text: "Upstairs, a quiet tatami room frames the fishing lane, garden wall and blue sea through a wide timber window and balcony.", eye: V(.55, 4.56, 1.15), look: V(-.55, 4.22, 3.02), hold: 3.5, travel: 7.4,
        via: [V(-1.92, 1.58, -1.42), V(-2.3, 1.6, -1.22), V(-2.3, 1.6, -.75), V(-1.1, 1.63, .15), V(.05, 1.66, .85), V(.95, 1.7, 1.1), V(2.45, 1.78, 1.55), V(2.8, 2.03, 1.25), V(2.8, 2.47, .85), V(2.8, 2.92, .45), V(2.8, 3.38, .05), V(2.8, 3.86, -.35), V(2.8, 4.34, -.75), V(2.55, 4.56, -1.02), V(1.8, 4.56, -.5), V(1.15, 4.56, .6)],
        lookVia: [V(-1.5, 1.8, -1.1), V(.6, 2.8, 1.2), V(1.4, 4.2, 1.5), V(.6, 4.3, 2.6)] }
    ]
  };
};
