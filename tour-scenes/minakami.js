/* Minakami, Gunma — invented 1948 riverside timber house with a partly repaired roof frame (124 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes, furniture and views are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["minakami"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, valley light, river mountains ---------- */
  sky("#8dc3dd", "#d3e4e4", "#e9eee0", { fog: "#d8e5e1", fogNear: 34, fogFar: 120 });
  light.hemi("#dcebf5", "#64705a", 0.52);
  const sun = light.dir("#fff1d5", 1.95, -11, 13.5, 9, { tx: 0, ty: .8, tz: 0, size: 18, map: 1024 });
  const ridgeMat = mat("#6f8b86", { map: textures.grass({ photo: "grass", base: "#6f8b86", dark: "#566f6b", light: "#8aa6a0", rx: 8, ry: 8, seed: 61 }), roughness: .97 });
  sphere(46, ridgeMat, -34, 2, -64, { sx: 1.5, sy: .62, sz: .8, seg: 20, cast: false, receive: false });
  sphere(52, mat("#7d9891", { map: textures.grass({ photo: "grass", base: "#7d9891", dark: "#617a74", light: "#97b1aa", rx: 8, ry: 8, seed: 62 }), roughness: .97 }), 32, 3, -68, { sx: 1.4, sy: .68, sz: .85, seg: 20, cast: false, receive: false });
  cyl(2.0, 26, 20, 24, mat("#739178", { map: textures.grass({ photo: "grass", base: "#739178", dark: "#58735d", light: "#8baa90", rx: 6, ry: 6, seed: 63 }), roughness: .96 }), -52, 8, -54, { cast: false, receive: false });
  cyl(1.4, 8.6, 5.2, 20, mat("#e9eff0", { map: textures.plaster({ photo: "plaster", base: "#e9eff0", rx: 2, ry: 2, seed: 64 }), roughness: .9 }), -52, 20.6, -54, { cast: false, receive: false });
  cyl(2.2, 30, 24, 24, mat("#6c8f7b", { map: textures.grass({ photo: "grass", base: "#6c8f7b", dark: "#52705f", light: "#85a892", rx: 6, ry: 6, seed: 65 }), roughness: .96 }), 46, 10, -58, { cast: false, receive: false });
  cyl(1.5, 9.0, 6.2, 20, mat("#e8eef0", { map: textures.plaster({ photo: "plaster", base: "#e8eef0", rx: 2, ry: 2, seed: 66 }), roughness: .9 }), 46, 26.1, -58, { cast: false, receive: false });

  /* ---------- shared materials ---------- */
  const ext = mat("#efe7d7", { map: textures.plaster({ base: "#efe7d7", rx: 2, ry: 2, seed: 5 }), roughness: .93 });
  const intWall = mat("#f0e8d9", { map: textures.plaster({ base: "#f0e8d9", rx: 1, ry: 2, seed: 7 }), roughness: .94 });
  const timber = mat("#58412f", { map: textures.wood({ base: "#58412f", dark: "#3a2a1e", light: "#6e5340", rx: 2, ry: 1, seed: 12 }), roughness: .82 });
  const timberDark = mat("#3b2c21", { map: textures.wood({ photo: "wood", base: "#3b2c21", dark: "#241a13", light: "#54402f", rx: 2, ry: 1, seed: 31 }), roughness: .83 });
  const beam = mat("#4c3727", { map: textures.wood({ photo: "wood", base: "#4c3727", dark: "#33241a", light: "#644a36", rx: 2, ry: 1, seed: 32 }), roughness: .84 });
  const barkMat = mat("#6b5440", { map: textures.wood({ photo: "bark", base: "#6b5440", dark: "#4a3a2c", light: "#846a52", rx: 1, ry: 2, seed: 52 }), roughness: .9 });
  const freshWood = mat("#c9a26f", { map: textures.wood({ base: "#c9a26f", dark: "#a27d50", light: "#dfbd8d", rx: 1, ry: 1, seed: 21 }), roughness: .72 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#b98b5c", dark: "#8f6642", light: "#d3a675", planks: 7, rx: 5, ry: 4, seed: 3 }), roughness: .7 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#9c7148", dark: "#755132", light: "#b78a5e", planks: 8, rx: 8, ry: 1, seed: 6 }), roughness: .76 });
  const ceilingWood = mat("#ffffff", { map: textures.wood({ base: "#9a7652", dark: "#765738", light: "#b59068", planks: 8, rx: 6, ry: 5, seed: 9 }), roughness: .86 });
  const roofTile = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b5560", dark: "#2e3740", light: "#798592", rx: 6, ry: 2, seed: 2 }), roughness: .74 });
  const roofDark = mat("#343d46", { map: textures.tile({ photo: "kawara", base: "#343d46", dark: "#222a31", light: "#4d5964", rx: 6, ry: 1, seed: 33 }), roughness: .66 });
  const membrane = mat("#5a5147", { map: textures.plaster({ photo: "plaster", base: "#5a5147", rx: 2, ry: 2, seed: 34 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#8f8b80", dark: "#615e56", light: "#aea99d", rx: 2, ry: 2 }), roughness: .95 });
  const stoneFlat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#9b978d", dark: "#6f6c63", light: "#b8b3a6", rx: 1, ry: 1, seed: 5 }), roughness: .95 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8f8b80", dark: "#615e56", light: "#aea99d", rx: 2, ry: 2, seed: 53 }), roughness: .95 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b8b2a2", dark: "#8f897b", light: "#d5cfc0", rx: 4, ry: 4 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7b9658", dark: "#566f3e", light: "#9ab473", rx: 18, ry: 18, seed: 8 }), roughness: .96 });
  const mossMat = mat("#ffffff", { map: textures.grass({ photo: "moss", base: "#68854c", dark: "#486139", light: "#86a063", rx: 5, ry: 5, seed: 4 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#aca576", dark: "#6f6c4a", rx: 3, ry: 4, seed: 4 }), roughness: .94 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efe0", frame: "#5c4130" }), roughness: .9, side: "double", emissive: "#fff2d6", emissiveIntensity: .08 });
  const glassMat = basic("#cfe4ea", { transparent: true, opacity: .16, depthWrite: false, side: "double", fog: false });
  const steel = mat("#b3b9bd", { map: textures.stone({ photo: "metal", base: "#b3b9bd", dark: "#8d9498", light: "#d2d8db", rx: 2, ry: 1, seed: 35 }), roughness: .35, metalness: .62 });
  const pipeMat = mat("#4b4e51", { map: textures.stone({ photo: "metal", base: "#4b4e51", dark: "#333638", light: "#666a6d", rx: 2, ry: 1, seed: 36 }), roughness: .42, metalness: .6 });
  const stoveMat = mat("#2b2d2f", { map: textures.stone({ photo: "metal", base: "#2b2d2f", dark: "#1a1c1d", light: "#44474a", rx: 2, ry: 2, seed: 37 }), roughness: .48, metalness: .55 });
  const fireMat = mat("#2a1208", { emissive: "#ff7a2e", emissiveIntensity: 1.7, roughness: .25, transparent: true, opacity: .95 });
  const cabinetMat = mat("#ffffff", { map: textures.wood({ base: "#c49a6a", dark: "#9e774b", light: "#dcb88a", planks: 4, rx: 2, ry: 1, seed: 17 }), roughness: .7 });
  const doorWood = mat("#6b4d35", { map: textures.wood({ base: "#6b4d35", dark: "#4c3524", light: "#836246", rx: 1, ry: 2, seed: 15 }), roughness: .78 });
  const counterMat = mat("#dedad0", { map: textures.stone({ photo: "stonefloor", base: "#dedad0", dark: "#b8b4aa", light: "#f0ece2", rx: 2, ry: 1, seed: 38 }), roughness: .38, metalness: .04 });
  const white = mat("#f2efe8", { map: textures.plaster({ photo: "plaster", base: "#f2efe8", rx: 1, ry: 1, seed: 39 }), roughness: .48 });
  const ceramic = mat("#44545a", { map: textures.stone({ photo: "stonefloor", base: "#44545a", dark: "#2c383d", light: "#5d7078", rx: 1, ry: 1, seed: 40 }), roughness: .35 });
  const ink = mat("#2b2f31", { map: textures.stone({ photo: "metal", base: "#2b2f31", dark: "#1b1e20", light: "#42474a", rx: 1, ry: 1, seed: 41 }), roughness: .52, metalness: .16 });
  const fabricGreen = mat("#52624e", { map: textures.fabric({ base: "#52624e", dark: "#3a4938", light: "#728268", rx: 2, ry: 2 }), roughness: .93 });
  const fabricOchre = mat("#b08a55", { map: textures.fabric({ base: "#b08a55", dark: "#8a693e", light: "#c9a672", rx: 2, ry: 2 }), roughness: .93 });
  const cushionIndigo = mat("#3f5068", { map: textures.fabric({ base: "#3f5068", dark: "#2d3b4e", light: "#586d89", rx: 2, ry: 2 }), roughness: .93 });
  const leafDark = mat("#3f6336", { map: textures.grass({ photo: "leaves", base: "#3f6336", dark: "#2c4a26", light: "#557f48", rx: 2, ry: 2, seed: 42 }), roughness: .95 });
  const leafMid = mat("#568044", { map: textures.grass({ photo: "leaves", base: "#568044", dark: "#3d5f30", light: "#6f9a58", rx: 2, ry: 2, seed: 43 }), roughness: .95 });
  const leafLight = mat("#729b54", { map: textures.grass({ photo: "leaves", base: "#729b54", dark: "#557a3e", light: "#8bb46b", rx: 2, ry: 2, seed: 44 }), roughness: .95 });
  const mapleRed = mat("#b45b3a", { map: textures.grass({ photo: "leaves", base: "#b45b3a", dark: "#8a3f28", light: "#cf7a55", rx: 2, ry: 2, seed: 45 }), roughness: .94 });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#9a9a96", dark: "#7c7d79", light: "#b4b4b0", rx: 3, ry: 2, seed: 46 }), roughness: .8 });
  const kitchenTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#eeece4", dark: "#c6c4bc", light: "#ffffff", rx: 4, ry: 1, seed: 47 }), roughness: .5 });
  const bathTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#e3e6e1", dark: "#c4cac4", light: "#f6f8f4", rx: 2, ry: 2, seed: 48 }), roughness: .48 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#cfd4d0", dark: "#aeb5af", light: "#e4e8e4", rx: 2, ry: 2, seed: 49 }), roughness: .72 });
  const tarpMat = mat("#3f6ea8", { map: textures.fabric({ base: "#3f6ea8", dark: "#2c4f7a", light: "#5a89c2", rx: 2, ry: 2, seed: 50 }), roughness: .82 });
  const wireMat = mat("#3a3d40", { map: textures.stone({ photo: "metal", base: "#3a3d40", dark: "#26292b", light: "#52565a", rx: 1, ry: 1, seed: 51 }), roughness: .8 });
  const waterTex = textures.water({ base: "#3f7f84", light: "#91c4c2", dark: "#2a5c64", rx: 5, ry: 2, seed: 9 });
  const waterMat = mat("#92b8b6", { map: waterTex, roughness: .18, metalness: .18 });

  /* ---------- valley floor, river, banks, approach ---------- */
  plane(150, 130, grassMat, 0, -.04, -22, { rx: -M / 2, cast: false });
  plane(120, 8.2, waterMat, 0, -.015, -17.2, { rx: -M / 2, cast: false });
  plane(120, 3.1, gravelMat, 0, -.02, -11.4, { rx: -M / 2, cast: false });
  plane(120, 5.6, mossMat, 0, -.03, -23.6, { rx: -M / 2, cast: false });
  box(60, .3, .52, stoneMat, 0, -.12, -13.2, { cast: false });
  box(60, .3, .5, mat("#7d7b73", { map: textures.stone({ photo: "stonefloor", base: "#7d7b73", dark: "#5f5d57", light: "#99968c", rx: 4, ry: 1, seed: 71 }), roughness: .94 }), 0, -.12, -21.2, { cast: false });
  [[-9.5, -14.2, .75], [-4.2, -15.6, .6], [3.4, -14.6, .8], [8.3, -16.2, .55], [13.8, -15.0, .7]].forEach(([x, z, r]) => sphere(r, rockMat, x, -.28, z, { sy: .45, seg: 9, cast: false, receive: false }));
  /* garden stepping stones from the engawa step toward the riverbank */
  [[3.8, -5.65], [2.85, -6.75], [2.15, -7.95], [2.5, -9.25], [1.45, -10.35], [.4, -11.3]].forEach(([x, z], i) => cyl(.42 + (i % 2) * .06, .46 + (i % 2) * .05, .07, 10, stoneFlat, x, .015, z, { cast: false }));
  /* front approach, low wall and gate posts */
  box(7.6, .035, 4.9, gravelMat, -1.2, .004, 6.35, { cast: false });
  box(2.6, .14, 1.3, mat("#c9c4b8", { map: textures.stone({ photo: "stonefloor", base: "#c9c4b8", dark: "#a39e93", light: "#e0dbcf", rx: 2, ry: 1, seed: 72 }), roughness: .94 }), -1.5, .07, 4.15, { cast: false });
  [[-2.2, 5.8], [-1.75, 6.8], [-1.2, 7.8], [-.55, 8.75]].forEach(([x, z]) => cyl(.38, .43, .07, 10, stoneFlat, x, .035, z, { cast: false }));
  box(5.1, .86, .34, stoneMat, -6.3, .43, 8.85, { cast: false });
  box(5.0, .86, .34, stoneMat, 3.35, .43, 8.85, { cast: false });
  box(5.15, .09, .42, mat("#d6d1c5", { map: textures.stone({ photo: "stonefloor", base: "#d6d1c5", dark: "#b0aba0", light: "#ece7db", rx: 3, ry: 1, seed: 73 }), roughness: .9 }), -6.3, .89, 8.85, { cast: false });
  box(5.05, .09, .42, mat("#d6d1c5", { map: textures.stone({ photo: "stonefloor", base: "#d6d1c5", dark: "#b0aba0", light: "#ece7db", rx: 3, ry: 1, seed: 73 }), roughness: .9 }), 3.35, .89, 8.85, { cast: false });
  [-3.75, .75].forEach(x => box(.2, 1.45, .2, timber, x, .72, 8.85));
  box(4.8, .14, .26, beam, -1.5, 1.48, 8.85, { rx: .04 });
  cyl(.085, .11, 6.4, 7, timber, 6.7, 3.2, 8.8, { cast: false });
  box(1.25, .075, .075, timber, 6.7, 5.9, 8.8, { cast: false });
  cyl(.011, .011, 28, 4, wireMat, 4.1, 6.1, 8.8, { rx: M / 2, cast: false });
  cyl(.011, .011, 28, 4, wireMat, 6.3, 6.3, 8.8, { rx: M / 2, cast: false });

  /* ---------- riverside garden and trees ---------- */
  function tree(x, z, h, tone, spread) {
    cyl(.13, .22, h * .46, 8, barkMat, x, h * .23, z, { cast: false });
    cyl(.05, .08, h * .3, 6, barkMat, x + .35, h * .5, z + .15, { rz: -.55, cast: false });
    cyl(.045, .07, h * .26, 6, barkMat, x - .3, h * .48, z - .2, { rz: .6, rx: .3, cast: false });
    const mats = [leafDark, leafMid, leafLight];
    for (let i = 0; i < 5; i++) {
      const a = i * 1.31 + x * .3, r = (spread || 1.1) * (.55 + (i % 3) * .2);
      sphere(r, mats[(tone + i) % 3], x + Math.cos(a) * r * .55, h * (.58 + (i % 3) * .11), z + Math.sin(a) * r * .5, { sy: .8, seg: 10, cast: false, receive: false });
    }
    sphere(spread * .72, mats[tone % 3], x, h * .88, z, { sy: .82, seg: 11, cast: false, receive: false });
  }
  /* maple by the garden path — leaves sway gently */
  cyl(.14, .23, 3.1, 8, barkMat, -4.55, 1.55, -8.1);
  [[.85, .7, .5], [-.9, .8, -.25], [.35, 1.0, -.8], [-.35, 1.15, .7]].forEach(([dx, dy, dz], i) => cyl(.045, .085, 1.5, 6, barkMat, -4.55 + dx * .7, 2.85 + dy * .5, -8.1 + dz * .7, { rx: dz * .7, rz: dx * .55, cast: false }));
  const mapleLeaves = [];
  [[-4.55, 4.35, -8.1, 1.3, leafLight], [-5.35, 3.85, -8.35, 1.05, leafMid], [-3.75, 3.95, -7.95, 1.1, leafMid], [-4.2, 4.75, -8.5, .95, leafLight], [-4.95, 4.55, -7.6, .95, leafDark], [-4.65, 3.55, -7.45, .85, leafLight]].forEach(([x, y, z, r, m], i) => {
    const s = sphere(r, m, x, y, z, { sy: .78, seg: 11, cast: false, receive: false });
    mapleLeaves.push({ o: s, x, y, z, ph: i * 1.07 });
  });
  tree(6.3, -7.4, 5.2, 1, 1.35);
  tree(-8.4, -6.8, 4.6, 2, 1.15);
  tree(7.8, 3.6, 4.0, 0, 1.1);
  /* shrubs and rocks around the garden */
  const shrubs = [];
  [[-5.8, -5.4, .5], [-1.3, -6.3, .38], [-.4, -8.9, .44], [4.9, -6.2, .46], [5.6, -9.7, .52], [-6.2, -9.6, .55], [-3.0, -10.9, .35], [.7, -6.9, .3], [-7.2, -5.6, .42]].forEach(([x, z, r], i) => {
    const s = sphere(r, i % 2 ? leafMid : leafDark, x, r * .62, z, { sy: .74, sz: 1.05, seg: 10, cast: false, receive: false });
    shrubs.push({ o: s, x, z, ph: i * .8 });
  });
  [[-2.1, -8.3, .42], [4.25, -10.15, .5], [-5.9, -6.9, .34], [.9, -11.4, .46], [5.9, -5.2, .3], [-2.7, -6.6, .28], [3.2, -8.9, .32], [-.9, -9.8, .26]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .42, z, { sx: 1.25, sy: .62, sz: .95, seg: 8, cast: false }));
  /* stone lantern near the garden path */
  cyl(.42, .48, .16, 10, stoneFlat, -1.9, .08, -6.1);
  cyl(.14, .18, .82, 8, stoneMat, -1.9, .57, -6.1);
  box(.46, .12, .46, stoneFlat, -1.9, 1.04, -6.1);
  box(.34, .32, .34, basic("#ffe9b8"), -1.9, 1.26, -6.1);
  [[-.17, 0], [.17, 0], [0, -.17], [0, .17]].forEach(([dx, dz]) => box(dx ? .05 : .38, .34, dz ? .05 : .38, stoneMat, -1.9 + dx, 1.26, -6.1 + dz));
  cyl(.08, .48, .26, 4, stoneMat, -1.9, 1.55, -6.1, { ry: M / 4 });
  sphere(.085, stoneFlat, -1.9, 1.74, -6.1, { seg: 8 });
  /* bridge across the river and trees on the far bank */
  box(1.85, .14, 8.3, engawaWood, 11.0, .12, -17.2);
  [[10.2, 0], [11.8, 0]].forEach(([x]) => [-13.4, -17.2, -21.0].forEach(z => box(.14, 1.25, .14, timber, x, .62, z)));
  [[10.2], [11.8]].forEach(([x]) => box(.09, .09, 8.0, timber, x, 1.18, -17.2));
  for (let i = 0; i < 16; i++) {
    const x = -27 + i * 3.65 + (i % 3) * .7, z = -25.6 - (i % 4) * 1.5, h = 4.2 + (i % 5) * .65;
    cyl(.1, .15, h * .42, 6, barkMat, x, h * .21, z, { cast: false, receive: false });
    cyl(0, 1.0 + (i % 3) * .18, h * .78, 8, i % 2 ? leafDark : leafMid, x, h * .7, z, { cast: false, receive: false });
  }
  /* small fence posts along the left boundary */
  for (let i = 0; i < 7; i++) box(.1, .85, .1, timber, -8.9, .42, 4.6 - i * 1.25, { cast: false });
  box(.07, .07, 8.3, freshWood, -8.9, .62, .85, { cast: false });
  box(.07, .07, 8.3, freshWood, -8.9, .34, .85, { cast: false });

  /* ---------- house floor, foundation, engawa ---------- */
  box(11.15, .22, 7.15, stoneMat, 0, -.115, 0, { cast: false });
  box(10.8, .14, 6.8, floorWood, 0, -.065, 0, { receive: true });
  [-4.2, -2.6, 1.0, 2.6, 4.2].forEach(x => box(.5, .1, .02, ink, x, -.08, 3.585, { cast: false }));
  box(11.25, .12, 1.05, engawaWood, 0, 0, -4.06, { receive: true });
  box(1.85, .12, .55, engawaWood, 3.85, -.02, -4.86, { cast: false });
  box(2.8, .12, .22, timber, 0, .46, -4.58, { cast: false });
  [-5.35, 5.35].forEach(x => {
    cyl(.11, .14, 2.72, 8, timber, x, 1.42, -4.5);
    box(.34, .24, .34, stoneFlat, x, .1, -4.5);
  });

  /* ---------- exterior walls ---------- */
  const H = 2.65, T0 = .14;
  function wallX(x0, x1, y0, y1, z, t, m) { box(x1 - x0, y1 - y0, t || T0, m || ext, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, y0, y1, x, t, m) { box(t || T0, y1 - y0, z1 - z0, m || ext, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  /* back wall (z = -3.5): tatami shoji window, living glass bays, open sliding bay */
  wallX(-5.5, -3.0, 0, H, -3.5);
  wallX(-3.0, -1.65, 0, .95, -3.5); wallX(-3.0, -1.65, 2.1, H, -3.5);
  wallX(-1.65, .7, 0, H, -3.5);
  wallX(.7, 3.55, 2.2, H, -3.5); wallX(.7, 3.55, 0, .1, -3.5);
  wallX(3.55, 4.55, 2.2, H, -3.5);
  wallX(4.55, 5.5, 0, H, -3.5);
  /* shoji window in the tatami room */
  plane(1.32, 1.14, shojiMat, -2.325, 1.525, -3.42);
  box(1.42, .07, .12, timber, -2.325, .945, -3.41);
  box(1.42, .07, .12, timber, -2.325, 2.105, -3.41);
  box(.07, 1.2, .12, timber, -2.985, 1.525, -3.41);
  box(.07, 1.2, .12, timber, -1.665, 1.525, -3.41);
  /* living room glass doors: three closed panels plus one open bay at x 3.55–4.55 */
  const glassX = [0.7, 1.65, 2.6, 3.55];
  for (let i = 0; i < 3; i++) {
    const cx = (glassX[i] + glassX[i + 1]) / 2, w = glassX[i + 1] - glassX[i] - .06;
    plane(w, 2.04, glassMat, cx, 1.15, -3.42);
    box(.055, 2.08, .09, timber, glassX[i] + .03, 1.14, -3.41);
    box(w, .07, .09, timber, cx, 2.14, -3.41);
    box(w, .09, .09, timber, cx, .16, -3.41);
    box(w, .045, .085, timber, cx, 1.13, -3.41);
  }
  box(.07, 2.08, .09, timber, 3.54, 1.14, -3.41);
  box(.085, 2.1, .11, timber, 4.57, 1.14, -3.41);
  box(1.0, .07, .11, timber, 4.05, 2.18, -3.41);
  box(1.0, .06, .1, freshWood, 4.05, .06, -3.41, { cast: false });
  /* the sliding glass panel parked just inside the open bay */
  plane(.86, 1.96, glassMat, 4.42, 1.14, -3.33);
  box(.06, 2.0, .07, timber, 4.0, 1.14, -3.32);
  box(.06, 2.0, .07, timber, 4.85, 1.14, -3.32);
  box(.92, .06, .07, timber, 4.42, 2.12, -3.32);
  box(.92, .06, .07, timber, 4.42, .18, -3.32);
  /* front wall (z = 3.5): bath window, entry door, kitchen window */
  wallX(-5.5, -4.35, 0, H, 3.5);
  wallX(-4.35, -3.65, 0, 1.4, 3.5); wallX(-4.35, -3.65, 2.05, H, 3.5);
  wallX(-3.65, -2.15, 0, H, 3.5);
  wallX(-2.15, -.85, 2.08, H, 3.5);
  wallX(-.85, 1.95, 0, H, 3.5);
  wallX(1.95, 3.55, 0, 1.15, 3.5); wallX(1.95, 3.55, 2.05, H, 3.5);
  wallX(3.55, 5.5, 0, H, 3.5);
  /* left wall and right wall with a living window */
  wallZ(-3.5, 3.5, 0, H, -5.5, T0, ext);
  wallZ(-3.5, -2.7, 0, H, 5.5, T0, ext);
  wallZ(-2.7, -1.3, 0, 1.05, 5.5, T0, ext); wallZ(-2.7, -1.3, 2.05, H, 5.5, T0, ext);
  wallZ(-1.3, 3.5, 0, H, 5.5, T0, ext);
  /* exterior timber posts and beams */
  [[-5.5, -3.5], [-5.5, 3.5], [5.5, -3.5], [5.5, 3.5], [-.65, 3.5], [-.65, -3.5], [3.55, -3.5], [4.55, -3.5]].forEach(([x, z]) => box(.2, H + .06, .2, timber, x, (H + .06) / 2, z));
  box(11.1, .18, .12, beam, 0, 2.56, 3.58);
  box(11.1, .18, .12, beam, 0, 2.56, -3.58);
  box(.12, .18, 7.1, beam, -5.58, 2.56, 0);
  box(.12, .18, 7.1, beam, 5.58, 2.56, 0);
  box(10.8, .55, .05, cabinetMat, 0, .38, 3.59, { cast: false });
  /* windows */
  function windowGlass(x, y, z, w, h, ry) {
    plane(w, h, glassMat, x, y, z, { ry: ry || 0 });
    const b = .07;
    box(w + .14, b, .1, timber, x, y + h / 2 + .03, z, { ry: ry || 0 });
    box(w + .14, b, .1, timber, x, y - h / 2 - .03, z, { ry: ry || 0 });
    if (!ry) { box(b, h + .12, .1, timber, x - w / 2 - .03, y, z); box(b, h + .12, .1, timber, x + w / 2 + .03, y, z); box(.035, h, .09, timber, x, y, z); box(w, .035, .09, timber, x, y, z); box(w + .22, .05, .16, timber, x, y - h / 2 - .1, z + .02); }
    else { box(.1, h + .12, b, timber, x, y, z - w / 2 - .03); box(.1, h + .12, b, timber, x, y, z + w / 2 + .03); box(.09, h, .035, timber, x, y, z); box(.09, .035, w, timber, x, y, z); box(.16, .05, w + .22, timber, x + .02, y - h / 2 - .1, z); }
  }
  windowGlass(-4.0, 1.725, 3.43, .6, .56, 0);
  windowGlass(2.75, 1.6, 3.43, 1.5, .82, 0);
  windowGlass(5.43, 1.55, -2.0, 1.3, .94, M / 2);
  /* front entry door and frame */
  box(.14, 2.16, .2, timber, -2.17, 1.08, 3.46);
  box(.14, 2.16, .2, timber, -.83, 1.08, 3.46);
  box(1.20, .14, .2, timber, -1.5, 2.12, 3.46);
  box(1.20, 2.02, .065, doorWood, -1.5, 1.01, 3.44);
  box(.56, .74, .03, mat("#e8dfc9", { map: textures.plaster({ photo: "plaster", base: "#e8dfc9", rx: 1, ry: 1, seed: 74 }), emissive: "#fff0d2", emissiveIntensity: .16, roughness: .55 }), -1.5, 1.52, 3.405);
  [-1.72, -1.5, -1.28].forEach(x => box(.03, .78, .04, timberDark, x, 1.52, 3.4));
  box(.62, .035, .04, timberDark, -1.5, 1.52, 3.4);
  box(.035, .26, .05, steel, -1.92, 1.02, 3.39);
  box(.3, .05, .08, freshWood, -1.5, 2.36, 3.56);
  box(.24, .13, .16, mat("#3b3a36", { map: textures.stone({ photo: "metal", base: "#3b3a36", dark: "#252626", light: "#55554f", rx: 1, ry: 1, seed: 75 }), roughness: .5 }), -1.5, 2.22, 3.57);
  sphere(.055, basic("#ffe5b0"), -1.5, 2.13, 3.57, { seg: 9, cast: false });

  /* ---------- roof: gabled, left front slope exposed for repair ---------- */
  const rxRoof = Math.atan(1.72 / 4.75);
  const cyRoof = 3.72, czFront = 2.375, czBack = -2.375, slopeL = 5.052;
  box(8.6, .16, slopeL, roofTile, 1.7, cyRoof, czFront, { rx: rxRoof });
  box(3.4, .10, slopeL, membrane, -4.3, cyRoof, czFront, { rx: rxRoof });
  box(12.0, .16, slopeL, roofTile, 0, cyRoof, czBack, { rx: -rxRoof });
  /* exposed rafters and battens on the left front section */
  const cosR = Math.cos(rxRoof), sinR = Math.sin(rxRoof);
  for (let i = 0; i < 7; i++) {
    const x = -5.72 + i * .47;
    box(.07, .09, slopeL + .04, freshWood, x, cyRoof + .085 * cosR, czFront + .085 * sinR, { rx: rxRoof, cast: false });
  }
  [-1.55, -.4, .75, 1.85].forEach(zl => {
    box(3.36, .055, .07, freshWood, -4.3, cyRoof - zl * sinR + .14 * cosR, czFront + zl * cosR + .14 * sinR, { rx: rxRoof, cast: false });
  });
  /* first new tile course at the eave of the repaired section */
  {
    const zl = 2.05, ly = .2;
    box(3.36, .075, 1.0, roofTile, -4.3, cyRoof - zl * sinR + ly * cosR, czFront + zl * cosR + ly * sinR, { rx: rxRoof });
  }
  /* ridge, eave trims and gables */
  box(12.24, .22, .36, roofDark, 0, 4.64, 0);
  box(12.3, .11, .16, roofTile, 0, 4.76, 0);
  box(12.1, .11, .12, beam, 0, 2.86, 4.74);
  box(12.1, .11, .12, beam, 0, 2.78, -4.72);
  /* ridge end caps, tiled-section eave rafters, gutters and downpipes */
  [-6.15, 6.15].forEach(x => box(.22, .34, .5, roofDark, x, 4.72, 0));
  for (let i = 0; i < 12; i++) {
    const x = -2.45 + i * .74;
    box(.07, .09, slopeL + .04, freshWood, x, cyRoof - .085 * cosR, czFront - .085 * sinR, { rx: rxRoof, cast: false });
  }
  for (let i = 0; i < 12; i++) {
    const x = -5.7 + i * 1.04;
    box(.07, .09, slopeL + .04, freshWood, x, cyRoof - .085 * cosR, czBack + .085 * sinR, { rx: -rxRoof, cast: false });
  }
  box(12.2, .1, .12, pipeMat, 0, 2.8, 4.8);
  box(12.2, .1, .12, pipeMat, 0, 2.72, -4.78);
  [[-5.42, 4.82], [5.42, 4.82], [5.42, -4.8]].forEach(([x, z]) => cyl(.045, .045, 2.72, 8, pipeMat, x, 1.42, z, { cast: false }));
  const gShape = new T.Shape();
  gShape.moveTo(-3.5, H); gShape.lineTo(3.5, H); gShape.lineTo(0, 4.58); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-5.52, 5.52].forEach(x => {
    const m = new T.Mesh(gGeo, mat("#efe7d7", { map: textures.plaster({ base: "#efe7d7", rx: 1, ry: 1, seed: 14 }), roughness: .93, side: "double" }));
    m.rotation.y = M / 2; m.position.x = x; ctx.add(m, { cast: false });
  });
  /* roof-ridge crossing timbers at the gables */
  [-5.6, 5.6].forEach(x => { box(.12, 1.95, .14, timber, x, 3.55, 0); box(.12, .14, 6.9, timber, x, 2.75, 0); });

  /* ---------- scaffolding, fresh tiles and tarp by the repair ---------- */
  [-2.4, -.2, 2.0, 4.2].forEach(z => {
    cyl(.045, .045, 4.55, 8, steel, -6.45, 2.28, z);
    cyl(.045, .045, 4.55, 8, steel, -7.15, 2.28, z);
    [2.28, 4.15].forEach(y => box(1.05, .055, .055, steel, -6.8, y, z));
    cyl(.04, .04, 7.3, 8, steel, -6.45, 2.28, .9, { rx: M / 2 });
  });
  [2.28, 4.15].forEach(y => {
    box(1.05, .055, .055, steel, -6.8, y, -2.4);
    box(1.05, .055, .055, steel, -6.8, y, 4.2);
  });
  box(.86, .06, 6.45, engawaWood, -6.8, 2.33, .9, { cast: false });
  box(.86, .06, 4.2, engawaWood, -6.8, 4.2, 1.5, { cast: false });
  box(.56, .3, .42, roofTile, -6.8, 2.53, .15);
  box(.56, .24, .38, roofTile, -6.8, 2.5, -.45);
  box(.5, .16, .42, roofTile, -6.8, 4.34, 2.3);
  cyl(.13, .13, 1.2, 10, tarpMat, -6.8, 2.49, 2.2, { rx: M / 2, cast: false });
  box(.52, .07, .76, tarpMat, -6.8, 2.39, 3.15, { cast: false });
  [[-6.55, 4.6], [-6.55, 2.35]].forEach(([x, y]) => [0, 1.55, 3.1, 4.6].forEach(z => box(.5, .045, .045, steel, x, y, z)));

  /* ---------- interior partitions, floors, ceiling ---------- */
  /* tatami room front wall (z = 1.5) with doorway x -2.7..-1.6 */
  wallX(-5.5, -2.7, 0, H, 1.5, .12, intWall);
  wallX(-1.6, -.65, 0, H, 1.5, .12, intWall);
  wallX(-2.7, -1.6, 2.12, H, 1.5, .12, intWall);
  box(.1, 2.12, .16, timber, -2.72, 1.06, 1.5); box(.1, 2.12, .16, timber, -1.58, 1.06, 1.5);
  box(1.3, .11, .17, timber, -2.15, 2.13, 1.5);
  /* tatami / living partition (x = -0.65) with doorway z -0.4..0.8 */
  wallZ(-3.5, -.4, 0, H, -.65, .12, intWall);
  wallZ(.8, 1.5, 0, H, -.65, .12, intWall);
  box(.12, .53, 1.2, intWall, -.65, 2.385, .2);
  box(.16, 2.12, .1, timber, -.65, 1.06, -.42); box(.16, 2.12, .1, timber, -.65, 1.06, .82);
  box(.17, .11, 1.36, timber, -.65, 2.13, .2);
  /* parked shoji screen beside the tatami doorway */
  plane(.66, 2.02, shojiMat, -.522, 1.04, 1.15, { ry: M / 2 });
  box(.04, 2.08, .07, timber, -.545, 1.04, .8); box(.04, 2.08, .07, timber, -.545, 1.04, 1.5);
  box(.04, .07, .72, timber, -.545, 2.07, 1.15); box(.04, .07, .72, timber, -.545, .04, 1.15);
  /* bath / hall wall (x = -3.4) with doorway z 2.2..3.05 */
  wallZ(1.5, 2.2, 0, H, -3.4, .12, intWall);
  wallZ(3.05, 3.5, 0, H, -3.4, .12, intWall);
  box(.12, .53, .85, intWall, -3.4, 2.385, 2.625);
  box(.16, 2.12, .1, timber, -3.4, 1.06, 2.19); box(.16, 2.12, .1, timber, -3.4, 1.06, 3.06);
  box(.17, .11, .97, timber, -3.4, 2.13, 2.625);
  /* tatami floor inset, genkan tile, bath tile */
  box(4.68, .05, 4.84, tatamiMat, -3.085, .03, -1.0, { cast: false });
  box(4.7, .055, .045, ink, -3.085, .04, -3.42, { cast: false });
  box(4.7, .055, .045, ink, -3.085, .04, 1.42, { cast: false });
  box(2.55, .035, .93, genkanTile, -2.0, .0225, 2.935, { cast: false });
  box(2.5, .09, .13, timber, -2.0, .045, 2.4, { cast: false });
  box(1.86, .04, 1.78, bathFloor, -4.45, .022, 2.49, { cast: false });
  /* ceiling and exposed beams */
  box(10.84, .1, 6.84, ceilingWood, 0, 2.7, 0, { cast: false });
  [-2.45, -1.25, 0, 1.25, 2.45].forEach(z => box(10.8, .17, .15, beam, 0, 2.555, z, { cast: false }));
  box(.17, .17, 6.8, beam, -.65, 2.555, 0, { cast: false });
  /* interior posts at the front wall are already part of the wall and entry frame */

  /* ---------- tatami room ---------- */
  /* tokonoma alcove with scroll, vase and blossom branch */
  box(.56, .15, 1.55, engawaWood, -5.13, .13, -1.2);
  box(.09, 2.17, .1, timber, -5.36, 1.29, -1.98); box(.09, 2.17, .1, timber, -5.36, 1.29, -.42);
  box(.5, .11, 1.66, timber, -5.15, 2.43, -1.2);
  const scrollTex = tex(128, 256, (g, w, h) => {
    g.fillStyle = "#e6dcc4"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#cfc2a4"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.fillStyle = "rgba(70,82,78,.55)"; g.beginPath(); g.moveTo(8, 132); g.quadraticCurveTo(36, 74, 62, 112); g.quadraticCurveTo(88, 64, 122, 124); g.lineTo(122, 156); g.lineTo(8, 156); g.fill();
    g.fillStyle = "rgba(46,56,54,.36)"; g.beginPath(); g.moveTo(6, 162); g.quadraticCurveTo(54, 128, 96, 154); g.quadraticCurveTo(112, 142, 124, 158); g.lineTo(124, 190); g.lineTo(6, 190); g.fill();
    g.fillStyle = "rgba(170,60,42,.75)"; g.beginPath(); g.arc(93, 62, 12, 0, 7); g.fill();
    g.fillStyle = "rgba(40,34,28,.72)"; g.fillRect(94, 30, 4, 28); g.fillRect(102, 46, 15, 4);
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(44,38,32,.55)"; g.fillRect(16, 34 + i * 12, 10 + (i % 3) * 4, 3); }
  }, { wrap: false });
  plane(.56, 1.22, mat("#ffffff", { map: scrollTex, roughness: .92 }), -5.405, 1.46, -1.2, { ry: M / 2 });
  cyl(.014, .014, .62, 6, timberDark, -5.385, 2.09, -1.2, { rx: M / 2 });
  cyl(.014, .014, .62, 6, timberDark, -5.385, .87, -1.2, { rx: M / 2 });
  cyl(.11, .15, .34, 12, ceramic, -5.1, .375, -.62);
  [[.18, .42, .14], [-.16, .55, -.1], [.05, .6, -.22]].forEach(([dx, dy, dz], i) => cyl(.012, .022, .92, 6, timber, -5.1 + dx * .35, .82 + dy * .3, -.62 + dz * .35, { rz: dx * .8, rx: dz * .9 }));
  [[-4.92, 1.16, -.55], [-5.0, 1.28, -.68], [-4.78, 1.36, -.62], [-4.86, 1.48, -.48], [-5.18, 1.06, -.66], [-4.68, 1.2, -.72]].forEach(([x, y, z], i) => sphere(.045, i % 2 ? basic("#f3cad2") : basic("#f8e3e6"), x, y, z, { seg: 7, cast: false }));
  /* low table, tea set and zabuton cushions */
  box(1.4, .07, .82, doorWood, -3.3, .45, -1.35);
  [[-3.92, -1.68], [-2.68, -1.68], [-3.92, -1.02], [-2.68, -1.02]].forEach(([x, z]) => box(.08, .38, .08, timberDark, x, .19, z));
  box(1.16, .07, .04, doorWood, -3.3, .375, -1.68); box(1.16, .07, .04, doorWood, -3.3, .375, -1.02);
  box(.04, .07, .58, doorWood, -3.92, .375, -1.35); box(.04, .07, .58, doorWood, -2.68, .375, -1.35);
  cyl(.13, .15, .16, 12, ceramic, -3.5, .57, -1.35);
  cyl(.035, .045, .09, 8, ceramic, -3.5, .69, -1.35);
  [[-3.02, -1.22], [-3.04, -1.5], [-2.82, -1.34]].forEach(([x, z]) => cyl(.04, .05, .06, 8, white, x, .515, z));
  [[-3.3, -.64], [-3.3, -2.06], [-4.22, -1.35], [-2.42, -1.35]].forEach(([x, z]) => rbox(.56, .085, .56, .04, cushionIndigo, x, .09, z, { ry: .08 }));
  /* andon paper lamp in the corner */
  const andonMat = basic("#ffe7b7", { side: "double" });
  [[-1.42, -3.02], [-1.02, -3.02], [-1.42, -2.66], [-1.02, -2.66]].forEach(([x, z]) => box(.045, .86, .045, timberDark, x, .43, z));
  box(.42, .56, .42, andonMat, -1.22, .72, -2.84, { cast: false });
  box(.47, .05, .47, timberDark, -1.22, 1.02, -2.84);
  box(.47, .05, .47, timberDark, -1.22, .42, -2.84);
  const andonLamp = light.point("#ffd9a6", .7, -1.3, .82, -2.6, { distance: 6.5, decay: 1.2 });
  /* tansu chest against the left wall */
  box(.42, .78, 1.14, cabinetMat, -5.18, .43, .45);
  box(.46, .04, 1.18, timberDark, -5.18, .84, .45);
  [.2, .46, .7].forEach(y => { box(.025, .2, 1.04, doorWood, -4.96, y, .45); box(.03, .04, .32, steel, -4.94, y, .45); });

  /* ---------- living room ---------- */
  box(2.35, .022, 1.65, mat("#ffffff", { map: textures.fabric({ base: "#6f7d6b", dark: "#536152", light: "#8b9b85", rx: 4, ry: 3 }), roughness: .96 }), 2.15, .015, -1.55, { cast: false });
  box(1.35, .07, .78, doorWood, 2.2, .44, -1.65);
  box(1.15, .03, .6, doorWood, 2.2, .16, -1.65);
  [[1.6, -1.98], [2.8, -1.98], [1.6, -1.32], [2.8, -1.32]].forEach(([x, z]) => box(.075, .4, .075, timberDark, x, .2, z));
  cyl(.115, .135, .17, 12, pipeMat, 2.0, .565, -1.68);
  cyl(.03, .04, .08, 8, pipeMat, 2.0, .68, -1.68);
  [[2.42, -1.58], [2.56, -1.72]].forEach(([x, z]) => cyl(.04, .05, .055, 8, white, x, .505, z));
  /* sofa along the partition wall, facing the table */
  rbox(.7, .16, 1.86, .07, fabricGreen, .15, .43, -1.7);
  rbox(.18, .64, 1.86, .06, fabricGreen, -.17, .72, -1.7);
  rbox(.76, .42, .17, .06, fabricGreen, .13, .54, -2.68);
  rbox(.76, .42, .17, .06, fabricGreen, .13, .54, -.72);
  rbox(.48, .12, .38, .05, fabricOchre, .15, .55, -2.12);
  rbox(.48, .12, .38, .05, cushionIndigo, .15, .55, -1.24);
  [[-.12, -2.55], [.42, -2.55], [-.12, -.85], [.42, -.85]].forEach(([x, z]) => box(.06, .35, .06, timberDark, x, .175, z));
  /* armchair facing the wood stove */
  rbox(.72, .15, .72, .06, fabricOchre, 3.55, .43, -.25);
  rbox(.72, .56, .16, .05, fabricOchre, 3.55, .74, -.55);
  rbox(.16, .46, .66, .05, fabricOchre, 3.25, .58, -.25);
  rbox(.16, .46, .66, .05, fabricOchre, 3.85, .58, -.25);
  [[3.3, -.5], [3.8, -.5], [3.3, 0], [3.8, 0]].forEach(([x, z]) => box(.07, .34, .07, timberDark, x, .17, z));
  /* wood stove and flue */
  box(1.18, .06, 1.05, stoneFlat, 4.72, .03, -2.58);
  rbox(.62, .78, .58, .06, stoveMat, 4.72, .45, -2.58);
  box(.38, .32, .035, mat("#191817", { map: textures.stone({ photo: "metal", base: "#191817", dark: "#0d0d0d", light: "#2c2c2a", rx: 1, ry: 1, seed: 76 }), roughness: .5 }), 4.7, .54, -2.28);
  box(.27, .21, .025, fireMat, 4.7, .54, -2.26);
  box(.035, .05, .14, steel, 4.98, .54, -2.26);
  box(.7, .05, .66, stoveMat, 4.72, .87, -2.58);
  [[4.46, -2.84], [4.98, -2.84], [4.46, -2.32], [4.98, -2.32]].forEach(([x, z]) => box(.07, .16, .07, stoveMat, x, .08, z));
  cyl(.085, .085, 1.74, 10, pipeMat, 4.72, 1.74, -2.6);
  cyl(.11, .11, .07, 10, pipeMat, 4.72, 2.6, -2.6);
  [[5.12, .13, -2.02], [5.12, .26, -2.02], [5.02, .13, -1.94], [5.14, .13, -1.86]].forEach(([x, y, z]) => cyl(.065, .07, .74, 8, barkMat, x, y, z, { rx: M / 2 }));
  box(.7, .2, .38, mat("#6f5b43", { map: textures.wood({ photo: "wood", base: "#6f5b43", dark: "#4e3f2e", light: "#8a7458", rx: 2, ry: 1, seed: 77 }), roughness: .9 }), 5.05, .11, -1.94);
  /* bookshelf against the right wall */
  box(.34, 1.85, 1.15, doorWood, 5.22, .925, .45);
  box(.38, .05, 1.19, timberDark, 5.22, 1.875, .45);
  [.48, .86, 1.24, 1.62].forEach(y => { box(.3, .035, 1.06, timberDark, 5.2, y, .45); for (let i = 0; i < 7; i++) { const h = .18 + (i % 3) * .05; const bc = ["#7d4034", "#3e5364", "#b18b54", "#4b5d4a", "#8a6e8b", "#a95f42", "#d0b784"][i]; box(.19, h, .075 + (i % 2) * .03, mat(bc, { map: textures.fabric({ base: bc, dark: "#2f2a26", light: "#e2d8c4", rx: 1, ry: 1, seed: 80 + i }), roughness: .9 }), 5.22, y + .02 + h / 2, .04 + i * .13 + (i % 2) * .02); } });
  /* pendant lamp over the low table */
  cyl(.012, .012, .55, 6, ink, 2.2, 2.38, -1.65);
  cyl(.15, .3, .22, 12, mat("#e8dcc2", { map: textures.plaster({ photo: "plaster", base: "#e8dcc2", rx: 1, ry: 1, seed: 78 }), roughness: .72, side: "double" }), 2.2, 2.12, -1.65);
  sphere(.065, basic("#fff0c9"), 2.2, 2.03, -1.65, { seg: 9, cast: false });
  const livingLamp = light.point("#ffd9ae", .95, 2.2, 2.02, -1.65, { distance: 8, decay: 1.2 });
  const livingArt = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#dfd3bd"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(80,96,88,.5)"; g.beginPath(); g.moveTo(4, 94); g.lineTo(38, 50); g.lineTo(62, 78); g.lineTo(92, 34); g.lineTo(124, 88); g.lineTo(124, 106); g.lineTo(4, 106); g.fill();
    g.strokeStyle = "rgba(46,40,32,.35)"; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8);
  }, { wrap: false });
  plane(.68, .82, mat("#ffffff", { map: livingArt, roughness: .9 }), -.575, 1.58, -2.35, { ry: M / 2 });

  /* ---------- kitchen and dining ---------- */
  /* counter run along the front wall */
  for (let i = 0; i < 4; i++) {
    const cx = .73 + i * 1.06;
    box(1.04, .82, .62, cabinetMat, cx, .41, 3.1);
    box(1.0, .68, .03, doorWood, cx, .45, 2.78);
    box(.03, .22, .035, steel, cx + .34, .55, 2.76);
    box(.03, .22, .035, steel, cx - .34, .55, 2.76);
    box(1.0, .1, .05, timberDark, cx, .05, 2.765);
  }
  box(4.48, .07, .7, counterMat, 2.35, .935, 3.08);
  /* sink, faucet, cooktop, cutting board and pot */
  box(.8, .025, .5, steel, 2.95, .978, 3.06);
  box(.7, .02, .4, mat("#3e4749", { map: textures.stone({ photo: "metal", base: "#3e4749", dark: "#2a3133", light: "#596367", rx: 1, ry: 1, seed: 79 }), roughness: .35, metalness: .35 }), 2.95, .986, 3.06);
  cyl(.024, .024, .34, 8, steel, 2.98, 1.15, 3.3);
  box(.05, .05, .3, steel, 2.98, 1.31, 3.16);
  box(.05, .05, .12, steel, 3.06, 1.12, 3.3);
  box(.58, .03, .44, mat("#1d1f22", { map: textures.stone({ photo: "metal", base: "#1d1f22", dark: "#101112", light: "#303336", rx: 1, ry: 1, seed: 81 }), roughness: .22, metalness: .25 }), 1.28, .985, 3.06);
  box(.7, .12, .5, steel, 1.28, 1.95, 3.18);
  box(.22, .45, .22, steel, 1.28, 2.2, 3.3);
  cyl(.12, .12, .012, 14, mat("#3b3e42", { map: textures.stone({ photo: "metal", base: "#3b3e42", dark: "#27292c", light: "#55595e", rx: 1, ry: 1, seed: 82 }), roughness: .4 }), 1.13, .996, 3.06);
  cyl(.12, .12, .012, 14, mat("#3b3e42", { map: textures.stone({ photo: "metal", base: "#3b3e42", dark: "#27292c", light: "#55595e", rx: 1, ry: 1, seed: 82 }), roughness: .4 }), 1.45, .996, 3.06);
  box(.42, .03, .3, freshWood, 2.05, .988, 3.02);
  cyl(.16, .16, .2, 12, steel, 3.55, 1.07, 3.1);
  cyl(.17, .17, .025, 12, steel, 3.55, 1.18, 3.1);
  sphere(.04, ink, 3.55, 1.22, 3.1, { seg: 8, cast: false });
  /* tiled backsplash and shelves */
  box(4.34, .18, .03, kitchenTile, 2.38, 1.07, 3.43);
  box(1.5, .055, .28, freshWood, 4.62, 1.72, 3.32);
  [3.95, 4.25, 4.55, 4.85, 5.15].forEach((x, i) => { const h = .14 + (i % 3) * .06; cyl(.055, .06, h, 9, [white, ceramic, freshWood][i % 3], x, 1.75 + h / 2, 3.31); });
  [4.36, 4.41, 4.46].forEach(x => cyl(.075, .075, .012, 12, white, x, 1.825, 3.42, { rx: M / 2, cast: false }));
  box(1.4, .05, .06, timberDark, 4.6, 1.38, 3.41);
  [4.15, 4.6, 5.0].forEach(x => cyl(.025, .03, .3, 6, steel, x, 1.22, 3.4));
  /* fridge at the right corner */
  rbox(.68, 1.78, .68, .05, mat("#e9e7e1", { map: textures.plaster({ photo: "plaster", base: "#e9e7e1", rx: 1, ry: 2, seed: 83 }), roughness: .42, metalness: .08 }), 5.03, .89, 3.05);
  box(.64, .025, .025, mat("#b9b9b4", { map: textures.stone({ photo: "metal", base: "#b9b9b4", dark: "#94948f", light: "#d6d6d0", rx: 1, ry: 1, seed: 84 }), roughness: .5 }), 5.03, 1.28, 2.7);
  box(.035, .46, .05, steel, 4.76, 1.52, 2.69);
  box(.035, .36, .05, steel, 4.76, .95, 2.69);
  /* small plant on the kitchen sill */
  cyl(.075, .095, .14, 9, ceramic, 2.05, 1.2, 3.42);
  [[0, .1, 0], [.09, .14, .02], [-.08, .13, -.01]].forEach(([dx, dy, dz]) => sphere(.085, leafMid, 2.05 + dx, 1.24 + dy, 3.42 + dz, { sy: .8, seg: 8, cast: false }));
  /* dining table, chairs, pendant */
  box(1.58, .07, .88, doorWood, 1.75, .745, 2.05);
  [[1.06, 1.7], [2.44, 1.7], [1.06, 2.4], [2.44, 2.4]].forEach(([x, z]) => box(.08, .71, .08, timberDark, x, .355, z));
  [[.82, 2.05, -1], [2.68, 2.05, 1]].forEach(([x, z, dir]) => {
    box(.42, .055, .42, freshWood, x, .45, z);
    box(.42, .5, .055, doorWood, x + dir * .2, .72, z);
    [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => box(.045, .44, .045, timberDark, x + dx, .22, z + dz));
  });
  cyl(.19, .13, .1, 12, ceramic, 1.75, .83, 2.05);
  [[-1.63, .9, 2.02], [-1.85, .92, 2.12], [-1.9, .9, 1.95], [-1.72, .94, 2.2]].forEach(([x, y, z], i) => sphere(.065, i % 2 ? mat("#e39a3b", { roughness: .6 }) : mat("#c94e3a", { roughness: .6 }), x + 1.75, y, z));
  cyl(.022, .022, .62, 6, ink, 1.75, 2.37, 2.05);
  cyl(.16, .33, .22, 12, mat("#e8dcc2", { map: textures.plaster({ photo: "plaster", base: "#e8dcc2", rx: 1, ry: 1, seed: 78 }), roughness: .72, side: "double" }), 1.75, 2.1, 2.05);
  sphere(.065, basic("#fff0c9"), 1.75, 2.01, 2.05, { seg: 9, cast: false });
  const kitchenLamp = light.point("#fff0d3", .9, 2.4, 2.08, 2.2, { distance: 7.5, decay: 1.2 });

  /* ---------- genkan and hall ---------- */
  /* shoe cabinet, coat pegs, mat, geta and umbrella stand */
  box(.28, .95, .78, cabinetMat, -3.18, .475, 1.96);
  [.28, .62].forEach(y => { box(.025, .28, .68, doorWood, -3.03, y, 1.96); box(.03, .035, .22, steel, -3.01, y, 1.96); });
  cyl(.08, .1, .12, 9, ceramic, -3.18, 1.01, 1.98, { cast: false });
  box(1.0, .07, .07, timberDark, -3.12, 1.68, 1.58);
  [.0, .32, .64].forEach(dx => box(.035, .12, .1, freshWood, -3.44 + dx, 1.64, 1.6));
  box(.4, .68, .08, fabricOchre, -2.82, 1.25, 1.66);
  box(1.0, .022, .56, mat("#6d5846", { map: textures.fabric({ base: "#6d5846", dark: "#4f3f32", light: "#89725d", rx: 2, ry: 1, seed: 85 }), roughness: .96 }), -1.5, .048, 2.82, { cast: false });
  [[-1.66, 3.0], [-1.5, 3.0]].forEach(([x, z]) => { box(.105, .045, .28, freshWood, x, .07, z); box(.025, .03, .18, ink, x, .1, z - .02); });
  cyl(.13, .155, .46, 10, ceramic, -3.08, .25, 3.16);
  cyl(.014, .016, .86, 6, mat("#35506f", { map: textures.fabric({ base: "#35506f", dark: "#243a52", light: "#4d6d90", rx: 1, ry: 2, seed: 86 }), roughness: .8 }), -3.04, .68, 3.14, { rz: -.1 });
  cyl(.014, .016, .88, 6, mat("#a84438", { map: textures.fabric({ base: "#a84438", dark: "#7c2f27", light: "#c46255", rx: 1, ry: 2, seed: 87 }), roughness: .8 }), -3.13, .69, 3.18, { rz: .08 });
  box(.09, .04, .1, timberDark, -2.92, 1.1, 3.16);
  cyl(.055, .06, .12, 9, mat("#3a3a36", { map: textures.stone({ photo: "metal", base: "#3a3a36", dark: "#262625", light: "#55554f", rx: 1, ry: 1, seed: 88 }), roughness: .6 }), -1.02, 2.3, 2.9, { cast: false });
  sphere(.055, basic("#ffe5b0"), -1.02, 2.21, 2.9, { seg: 8, cast: false });

  /* ---------- bath ---------- */
  box(1.85, 1.35, .025, bathTile, -4.45, .7, 3.42, { cast: false });
  box(.025, 1.85, 1.76, bathTile, -5.42, .97, 2.49, { cast: false });
  box(1.8, 1.85, .025, bathTile, -4.45, .97, 1.57, { cast: false });
  box(.025, 1.85, .58, bathTile, -3.46, .97, 1.86, { cast: false });
  box(.025, 1.85, .34, bathTile, -3.46, .97, 3.27, { cast: false });
  /* tub with half lid and water, stool, bucket, mirror, tap and towel */
  rbox(.74, .58, 1.38, .12, mat("#e8e2d5", { map: textures.plaster({ photo: "plaster", base: "#e8e2d5", rx: 1, ry: 2, seed: 89 }), roughness: .42 }), -4.98, .3, 2.5);
  box(.6, .022, 1.2, basic("#85b8bc", { transparent: true, opacity: .74, depthWrite: false }), -4.98, .587, 2.5, { cast: false });
  box(.56, .03, .46, freshWood, -4.98, .61, 2.02);
  box(.56, .03, .46, freshWood, -4.98, .61, 2.98);
  box(.43, .05, .35, freshWood, -3.98, .38, 2.02);
  [[-4.14, 1.86], [-3.82, 1.86], [-4.14, 2.18], [-3.82, 2.18]].forEach(([x, z]) => box(.045, .34, .045, timberDark, x, .17, z));
  cyl(.15, .17, .24, 10, mat("#9db8c0", { map: textures.stone({ photo: "metal", base: "#9db8c0", dark: "#7a939a", light: "#bfd6dc", rx: 1, ry: 1, seed: 90 }), roughness: .6 }), -3.86, .13, 2.36);
  box(.46, .6, .03, steel, -4.06, 1.42, 1.61, { cast: false });
  box(.5, .65, .02, mat("#dfe7e8", { roughness: .15, metalness: .35 }), -4.06, 1.46, 1.594);
  cyl(.024, .024, .26, 8, steel, -5.32, 1.0, 2.55, { rz: M / 2 });
  cyl(.024, .024, .22, 8, steel, -5.22, 1.0, 2.55, { rz: M / 2 });
  box(.42, .03, .44, freshWood, -4.3, 1.72, 1.57);
  box(.36, .5, .04, white, -4.3, 1.42, 1.57);
  box(.5, .02, .35, fabricGreen, -3.95, .052, 2.75, { cast: false });
  box(.4, .06, .14, freshWood, -4.9, 2.55, 2.6, { cast: false });
  const bathLamp = light.point("#fff0d6", .55, -4.3, 2.18, 2.5, { distance: 4.5, decay: 1.2 });

  /* ---------- engawa bench, tray, boots and potted plant ---------- */
  box(1.45, .075, .42, engawaWood, -3.65, .42, -4.08);
  [[-4.25, -4.24], [-3.05, -4.24], [-4.25, -3.92], [-3.05, -3.92]].forEach(([x, z]) => box(.07, .36, .07, timberDark, x, .2, z));
  rbox(.45, .07, .36, .03, cushionIndigo, -3.95, .5, -4.08);
  box(.42, .025, .3, doorWood, -3.4, .475, -4.08);
  cyl(.045, .05, .085, 8, ceramic, -3.48, .53, -4.1);
  cyl(.03, .035, .06, 8, white, -3.32, .52, -4.03);
  [[3.62, -4.5, .07], [3.86, -4.42, .07]].forEach(([x, z]) => { const bootMat = mat("#3e4a40", { map: textures.fabric({ base: "#3e4a40", dark: "#2a332c", light: "#58665b", rx: 1, ry: 1, seed: 91 }), roughness: .8 }); rbox(.13, .32, .15, .04, bootMat, x, .22, z); rbox(.15, .12, .26, .05, bootMat, x, .06, z + .08); });
  cyl(.17, .2, .3, 10, ceramic, 5.05, .21, -4.15);
  [[0, .26, 0, .25], [.16, .22, .05, .19], [-.15, .24, -.03, .21], [.04, .38, -.08, .18]].forEach(([dx, dy, dz, r]) => sphere(r, leafLight, 5.05 + dx, .36 + dy, -4.15 + dz, { sy: .85, seg: 9, cast: false }));

  /* ---------- subtle animation ---------- */
  const steamPuffs = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.09, basic("#f6efe2", { transparent: true, opacity: .1, depthWrite: false, fog: false }), 3.55, 1.3 + i * .16, 3.1, { seg: 7, cast: false, receive: false });
    steamPuffs.push({ sp, ph: i / 4 });
  }
  const fireBase = fireMat.emissiveIntensity;
  const leafBase = mapleLeaves.map(l => ({ x: l.x, z: l.z }));
  const baseTime = performance.now();
  ctx.onFrame(now => {
    if (reduceMotion) {
      livingLamp.intensity = .95; kitchenLamp.intensity = .9; andonLamp.intensity = .7; bathLamp.intensity = .55;
      fireMat.emissiveIntensity = fireBase;
      return;
    }
    const t = (now - baseTime) * .001;
    fireMat.emissiveIntensity = fireBase;
    livingLamp.intensity = .95;
    kitchenLamp.intensity = .9;
    andonLamp.intensity = .7;
    bathLamp.intensity = .55;
    for (let i = 0; i < steamPuffs.length; i++) {
      const s = steamPuffs[i], p = ((t * .16 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(3.55 + Math.sin(p * 5.6 + i) * .05 + p * .1, 1.28 + p * .72, 3.1 + Math.cos(p * 4.9 + i) * .05);
      const sc = .5 + p * 1.5; s.sp.scale.set(sc, sc * .9, sc); s.sp.material.opacity = Math.min(.12, p * .5) * (1 - p) * 1.5;
    }
    for (let i = 0; i < mapleLeaves.length; i++) {
      const l = mapleLeaves[i];
      l.o.position.x = leafBase[i].x + Math.sin(t * .8 + l.ph) * .045;
      l.o.position.z = leafBase[i].z + Math.cos(t * .65 + l.ph * 1.1) * .035;
      l.o.rotation.z = Math.sin(t * 1.15 + l.ph) * .03;
    }
    for (let i = 0; i < shrubs.length; i++) {
      const b = shrubs[i];
      b.o.rotation.z = Math.sin(t * .9 + b.ph) * .018;
    }
  });

  return {
    fov: 62,
    exposure: .94,
    shots: [
      {
        key: "Arrival", title: "A riverside house with its roof frame open",
        text: "This Minakami house stands by the river, with scaffolding and part of the front roof slope open for new timbers.",
        eye: V(-9.6, 1.92, 10.2), look: V(.2, 1.72, -.2), hold: 3.4
      },
      {
        key: "Engawa", title: "The engawa looks straight to the river",
        text: "From the long timber engawa, the garden drops to a clear mountain river, with stepping stones and a footbridge upstream.",
        eye: V(.2, 1.72, -4.05), look: V(-1.6, .85, -15.5), hold: 3.1, travel: 4.8,
        via: [V(-8.9, 1.9, 6.2), V(-7.9, 1.8, -1.0), V(-7.2, 1.72, -4.0), V(-2.8, 1.7, -4.05)],
        lookVia: [V(-1.0, 1.2, -1.5), V(-2.2, 1.0, -8.0), V(-1.9, .85, -14.0)]
      },
      {
        key: "Living", title: "Timber living room with a wood stove",
        text: "The living room keeps its exposed beams and adds a wood stove, a deep sofa and glass doors framing the river view.",
        eye: V(3.25, 1.62, 1.25), look: V(1.6, .85, -2.7), hold: 3.0, travel: 4.8,
        via: [V(3.9, 1.72, -4.0), V(4.1, 1.68, -2.9), V(4.3, 1.66, -1.6)],
        lookVia: [V(2.4, 1.0, -2.6), V(1.8, .85, -2.5)]
      },
      {
        key: "Kitchen", title: "A new kitchen along the front wall",
        text: "The renovated kitchen adds a pale stone counter, steel sink, tile backsplash and a dining table beside the window.",
        eye: V(1.9, 1.58, .72), look: V(3.25, 1.0, 3.15), hold: 3.0, travel: 4.2,
        via: [V(2.7, 1.62, -.35), V(2.35, 1.6, .25)],
        lookVia: [V(2.0, 1.05, 1.6), V(3.1, 1.0, 2.95)]
      },
      {
        key: "Tatami", title: "A quiet tatami room with a tokonoma",
        text: "Six tatami mats, a low table and a scroll alcove make this the quiet room, with paper screens facing the garden.",
        eye: V(-1.35, 1.58, .72), look: V(-3.45, .68, -1.4), hold: 3.1, travel: 4.3,
        via: [V(1.05, 1.6, .95), V(-.05, 1.6, .25), V(-.78, 1.58, .42)],
        lookVia: [V(-2.4, .85, -.8), V(-3.5, .68, -1.35)]
      },
      {
        key: "Bath", title: "A rebuilt bath with pale tile",
        text: "The new bath has a deep soaking tub, pale tile walls and a wooden stool and bucket beside the washing space.",
        eye: V(-3.82, 1.55, 2.92), look: V(-4.95, .68, 2.48), hold: 3.0, travel: 4.8,
        via: [V(-1.9, 1.58, 1.15), V(-2.15, 1.58, 1.72), V(-2.35, 1.57, 2.55), V(-3.05, 1.56, 2.65), V(-3.62, 1.55, 2.68)],
        lookVia: [V(-3.1, .95, 2.2), V(-4.6, .72, 2.4)]
      }
    ]
  };
};
