/* Ayabe, Kyoto — invented thatched farmhouse at the foot of the hills (124 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["ayabe"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, hillside air and soft autumn light ---------- */
  sky("#8fb4cd", "#d3ded4", "#ece2c8", { fog: "#d8e0d3", fogNear: 34, fogFar: 120 });
  light.hemi("#d6e6f0", "#6d5a3e", 0.56);
  light.dir("#ffe3b4", 2.05, -9, 11, 8, { tx: 0, ty: 1.2, tz: 0, size: 16, map: 1024 });
  const hearthLight = light.point("#ffd39a", 0.8, -1.6, 1.45, 0.55, { distance: 6.5, decay: 1.4 });
  const kitchenLight = light.point("#ffe4bd", 0.55, 0.2, 2.35, -2.0, { distance: 5.5, decay: 1.4 });
  const bathLight = light.point("#fff0d6", 0.42, 3.2, 2.25, -2.15, { distance: 4.5, decay: 1.5 });

  /* ---------- materials and procedural textures ---------- */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", rx: 3, ry: 2, seed: 12 }), roughness: .92 });
  const intPlaster = mat("#eee5d3", { map: textures.plaster({ base: "#eee5d3", rx: 2, ry: 2, seed: 9 }), roughness: .95 });
  const timber = mat("#6b4d33", { map: textures.wood({ photo: "wood", base: "#6b4d33", dark: "#47311f", light: "#886847", planks: 4, rx: 2, ry: 1, seed: 5 }), roughness: .82 });
  const timberDark = mat("#3f2c1d", { map: textures.wood({ photo: "wood", base: "#3f2c1d", dark: "#2a1c12", light: "#5a4230", planks: 2, rx: 2, ry: 1, seed: 3 }), roughness: .8 });
  const floorWood = mat("#ffffff", { map: textures.wood({ photo: "oakfloor", base: "#b08a60", dark: "#84633f", light: "#c9a67c", planks: 8, rx: 4, ry: 4, seed: 11 }), roughness: .72 });
  const verandaWood = mat("#ffffff", { map: textures.wood({ photo: "plank", base: "#9c7650", dark: "#715237", light: "#b89168", planks: 9, rx: 2, ry: 1, seed: 7 }), roughness: .8 });
  const ceilingWood = mat("#b8a58e", { map: textures.wood({ photo: "plank", base: "#947253", dark: "#6d5139", light: "#ae8c6a", planks: 10, rx: 5, ry: 4, seed: 14 }), roughness: .86 });
  const thatchMat = mat("#c9a878", { map: textures.thatch({ base: "#b3935e", dark: "#7a5c36", light: "#cfb17b", rx: 7, ry: 3, seed: 8 }), roughness: .96 });
  const thatchDark = mat("#8a6a44", { map: textures.thatch({ base: "#7d6038", dark: "#594226", light: "#99794d", rx: 6, ry: 2, seed: 4 }), roughness: .96 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#a09a8c", dark: "#736d61", light: "#bdb6a7", rx: 3, ry: 2, seed: 6 }), roughness: .95 });
  const foundation = mat("#8b8579", { map: textures.stone({ base: "#8b8579", dark: "#625d54", light: "#a39d90", rx: 5, ry: 2, seed: 3 }), roughness: .96 });
  const earthFloor = mat("#ffffff", { map: textures.gravel({ photo: "doma", base: "#9a8a72", dark: "#776853", light: "#b5a58d", rx: 4, ry: 4, seed: 10 }), roughness: .98 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b0a878", dark: "#77714a", rx: 3, ry: 2, seed: 5 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5 }), roughness: .92, emissive: "#fff0d4", emissiveIntensity: .22, side: "double" });
  const glassMat = mat("#cfe0e4", { transparent: true, opacity: .28, roughness: .15, side: "double", depthWrite: false });
  const frostMat = basic("#e8eee9", { transparent: true, opacity: .62, side: "double", depthWrite: false });
  const grassMat = mat("#b9cc9c", { map: textures.grass({ base: "#7c9154", dark: "#5d7341", light: "#98aa6a", rx: 28, ry: 28, seed: 9 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#c5bba7", dark: "#9c927f", light: "#ddd4c2", rx: 4, ry: 3, seed: 4 }), roughness: .95 });
  const laneMat = mat("#b3a58c", { map: textures.gravel({ photo: "stonefloor", base: "#b3a58c", dark: "#8f836d", light: "#cfc3ab", rx: 6, ry: 1, seed: 9 }), roughness: .97 });
  const tileWall = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e6dfcf", dark: "#c7bca7", light: "#f4efe4", rx: 2, ry: 2, seed: 4 }), roughness: .5 });
  const kitchenTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#f2f0e8", dark: "#d2cec2", light: "#fbfaf5", rx: 3, ry: 1, seed: 6 }), roughness: .52 });
  const bathFloor = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#b9b6ad", dark: "#8f8d86", light: "#d2cfc6", rx: 2, ry: 2, seed: 8 }), roughness: .76 });
  const metal = mat("#aeb5b6", { map: textures.stone({ photo: "metal", base: "#aeb5b6", dark: "#8f9697", light: "#c8cfd0", rx: 2, ry: 1, seed: 2 }), roughness: .32, metalness: .62 });
  const steel = mat("#b9c0c1", { map: textures.stone({ photo: "metal", base: "#b9c0c1", dark: "#989fa0", light: "#d2d8d9", rx: 2, ry: 2, seed: 4 }), roughness: .38, metalness: .55 });
  const iron = mat("#2e3032", { map: textures.stone({ photo: "metal", base: "#2e3032", dark: "#1f2123", light: "#45484a", rx: 2, ry: 2, seed: 6 }), roughness: .5, metalness: .35 });
  const white = mat("#f2efe7", { map: textures.plaster({ photo: "plaster", base: "#f2efe7", rx: 2, ry: 2, seed: 8 }), roughness: .55 });
  const ceramic = mat("#445a52", { map: textures.stone({ photo: "stonefloor", base: "#445a52", dark: "#33443e", light: "#5b746a", rx: 1, ry: 1, seed: 5 }), roughness: .35 });
  const terracotta = mat("#a9613d", { map: textures.stone({ photo: "stonefloor", base: "#a9613d", dark: "#82492c", light: "#c07a55", rx: 1, ry: 1, seed: 7 }), roughness: .72 });
  const ashMat = mat("#96928a", { map: textures.gravel({ photo: "ash", base: "#96928a", dark: "#77736c", light: "#b0aca4", rx: 2, ry: 2, seed: 3 }), roughness: .98 });
  const fabricIndigo = mat("#2f4a6e", { map: textures.fabric({ base: "#34465e", dark: "#243247", light: "#4b5f7c", rx: 3, ry: 3 }), roughness: .94 });
  const fabricOchre = mat("#c48a3a", { map: textures.fabric({ base: "#b38b50", dark: "#876536", light: "#ceac71", rx: 3, ry: 3 }), roughness: .94 });
  const norenMat = mat("#34507a", { map: textures.fabric({ base: "#39506d", dark: "#283a52", light: "#506b89", rx: 2, ry: 1 }), roughness: .94, side: "double" });
  const leafMat = mat("#4c7447", { map: textures.grass({ photo: "grass", base: "#4c7447", dark: "#355a33", light: "#6b9464", rx: 2, ry: 2, seed: 11 }), roughness: .95 });
  const leafWarm = mat("#b16a34", { map: textures.grass({ photo: "leaves", base: "#b16a34", dark: "#8a4c22", light: "#cf8a52", rx: 2, ry: 2, seed: 12 }), roughness: .94 });
  const leafGold = mat("#c38d3e", { map: textures.grass({ photo: "leaves", base: "#c38d3e", dark: "#9a6a28", light: "#dbaa5c", rx: 2, ry: 2, seed: 13 }), roughness: .94 });
  const woodPale = mat("#ffffff", { map: textures.wood({ photo: "wood", base: "#c9aa7f", dark: "#9d7d55", light: "#ddc099", planks: 3, rx: 2, ry: 1, seed: 22 }), roughness: .76 });
  const barkMat = mat("#6a5138", { map: textures.wood({ photo: "bark", base: "#6a5138", dark: "#4a3826", light: "#8a6e50", rx: 1, ry: 2, seed: 31 }), roughness: .96 });
  const kawaraMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4d565e", dark: "#343c42", light: "#6a757e", rx: 2, ry: 2, seed: 17 }), roughness: .8 });
  const kawaraDark = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#3a4248", dark: "#252c31", light: "#525c64", rx: 2, ry: 2, seed: 19 }), roughness: .8 });
  const mossRock = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#7d7a68", dark: "#5c5a4c", light: "#9a9784", rx: 2, ry: 2, seed: 23 }), roughness: .96 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- hillside, rice field, lane and garden ---------- */
  plane(200, 200, grassMat, 0, -0.035, -12, { rx: -M / 2, cast: false, receive: true });
  const hillA = mat("#6d8750", { map: textures.grass({ photo: "grass", base: "#6d8750", dark: "#4f6a3a", light: "#8aa36a", rx: 10, ry: 10, seed: 21 }), roughness: .97 });
  const hillB = mat("#8e874f", { map: textures.grass({ photo: "leaves", base: "#8e874f", dark: "#6b6638", light: "#aaa36a", rx: 10, ry: 10, seed: 22 }), roughness: .97 });
  const hillC = mat("#746a4c", { map: textures.grass({ photo: "leaves", base: "#746a4c", dark: "#57503a", light: "#8f8464", rx: 10, ry: 10, seed: 23 }), roughness: .97 });
  sphere(30, hillA, -26, 2.6, -52, { sx: 1.28, sy: .4, sz: .82, seg: 22, cast: false, receive: false });
  sphere(27, hillB, 13, 2.2, -46, { sx: 1.25, sy: .38, sz: .85, seg: 22, cast: false, receive: false });
  sphere(34, hillC, -4, 2.8, -62, { sx: 1.35, sy: .44, sz: .8, seg: 22, cast: false, receive: false });
  sphere(19, mat("#748c55", { map: textures.grass({ photo: "grass", base: "#748c55", dark: "#556b3e", light: "#8fa66e", rx: 8, ry: 8, seed: 24 }), roughness: .97 }), -30, 1.5, -34, { sx: 1.15, sy: .36, sz: .8, seg: 20, cast: false, receive: false });
  sphere(17, mat("#9a8e55", { map: textures.grass({ photo: "leaves", base: "#9a8e55", dark: "#766c3e", light: "#b5a972", rx: 8, ry: 8, seed: 25 }), roughness: .97 }), 26, 1.6, -36, { sx: 1.2, sy: .38, sz: .8, seg: 20, cast: false, receive: false });
  const cedarMats = [
    mat("#3f6547", { map: textures.grass({ photo: "grass", base: "#3f6547", dark: "#2c4c34", light: "#587e5c", rx: 2, ry: 2, seed: 41 }), roughness: .95 }),
    mat("#4c7350", { map: textures.grass({ photo: "grass", base: "#4c7350", dark: "#375a3c", light: "#668c68", rx: 2, ry: 2, seed: 42 }), roughness: .95 }),
    mat("#577a52", { map: textures.grass({ photo: "grass", base: "#577a52", dark: "#3f5e3e", light: "#71946a", rx: 2, ry: 2, seed: 43 }), roughness: .95 })
  ];
  cubeCedar(-17, -8, 8.2, 0); cubeCedar(-11, -11, 7.4, 1); cubeCedar(-3.5, -14.5, 8.8, 2);
  cubeCedar(5.5, -14, 7.8, 0); cubeCedar(13, -11, 8.4, 1); cubeCedar(17, -5, 7.2, 2);
  cubeCedar(-14, 6.5, 6.4, 1); cubeCedar(11.5, -1.8, 7.0, 0);
  function cubeCedar(x, z, h, tone) {
    cyl(.13, .2, h * .5, 7, barkMat, x, h * .25, z, { cast: false, receive: false });
    cyl(.22, .28, .45, 7, barkMat, x, .22, z, { cast: false, receive: false });
    const m = cedarMats[tone % 3];
    for (let k = 0; k < 5; k++) {
      const rr = h * .19 * (1 - k * .17), ch = h * (.27 - k * .025), yy = h * (.4 + k * .135);
      cyl(0, rr, ch, 9, m, x + ((k % 2) - .5) * .1, yy, z + ((k % 3) - 1) * .08, { cast: false, receive: false });
    }
    cyl(.02, h * .045, h * .14, 8, m, x, h * .92, z, { cast: false, receive: false });
  }
  /* autumn maples at the garden edge */
  [[-15.5, -2.2, 1.2], [14.5, 4.0, 1.35], [-7.2, -13.2, 1.1], [8.5, -12.0, 1.2]].forEach(([x, z, s], i) => {
    cyl(.09 * s, .15 * s, 2.2 * s, 7, barkMat, x, 1.1 * s, z, { cast: false, receive: false });
    cyl(.04 * s, .07 * s, 1.25 * s, 6, barkMat, x + .45 * s, 2.35 * s, z + .2 * s, { rz: -.55, cast: false, receive: false });
    cyl(.04 * s, .07 * s, 1.15 * s, 6, barkMat, x - .42 * s, 2.3 * s, z - .18 * s, { rz: .6, cast: false, receive: false });
    [[0, 2.75, 0, 1.2], [-.85, 2.45, .4, .92], [.75, 2.55, -.3, .96], [.15, 3.25, .25, .82], [-.35, 2.95, -.55, .78]].forEach(([dx, dy, dz, r]) => {
      sphere(r * s, i % 2 ? leafWarm : leafGold, x + dx * s, dy * s, z + dz * s, { sx: 1.15, sy: .82, sz: 1.1, seg: 10, cast: false, receive: false });
    });
  });

  /* rice paddy to the left of the house */
  const paddyWater = mat("#8aa9a0", { map: textures.water({ base: "#587b74", light: "#9ab8ae", dark: "#3d5c57", rx: 5, ry: 3, seed: 6 }), roughness: .2, metalness: .16 });
  plane(8.0, 6.2, paddyWater, -10.4, .035, 5.6, { rx: -M / 2, cast: false });
  box(8.3, .22, .22, foundation, -10.4, .06, 2.45, { cast: false });
  box(8.3, .22, .22, foundation, -10.4, .06, 8.75, { cast: false });
  box(.22, .22, 6.08, foundation, -14.45, .06, 5.6, { cast: false });
  box(.22, .22, 6.08, foundation, -6.35, .06, 5.6, { cast: false });
  const riceMat = mat("#7f9b4d", { map: textures.grass({ photo: "grass", base: "#7f9b4d", dark: "#5f7a39", light: "#9cb56a", rx: 1, ry: 1, seed: 14 }), roughness: .95 });
  const rice = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 5; c++) {
      const x = -13.7 + c * 1.35 + (r % 2) * .22, z = 3.15 + r * .95;
      for (let k = 0; k < 3; k++) {
        const blade = cyl(.012, .028, .42, 4, riceMat, x + (k - 1) * .085, .24, z + ((k * 7) % 3 - 1) * .06, { cast: false, receive: false });
        rice.push({ m: blade, rx: blade.rotation.x, rz: blade.rotation.z, ph: x * .7 + z * .9 + k });
      }
    }
  }
  /* lane across the front and farm path down to the house */
  box(70, .035, 2.5, laneMat, 0, .004, 10.15, { cast: false, receive: false });
  box(1.95, .04, 4.9, gravelMat, 1.65, .014, 6.9, { cast: false, receive: false });
  [[-1.6, .1, 4.6], [-.5, .22, 4.72], [1.66, .08, 5.15], [1.68, .09, 5.95], [1.64, .08, 6.8], [1.7, .08, 7.65], [1.68, .08, 8.5]].forEach(([x, y, z], i) => {
    box(i < 2 ? 1.15 : .7, .1, .58, stoneMat, x, y * .35, z, { cast: false });
  });
  /* low stone wall between paddy and garden */
  for (let i = 0; i < 5; i++) box(1.1, .32, .34, stoneMat, -5.75, .14, 3.0 + i * 1.05, { cast: false });
  /* persimmon tree in the front-right garden */
  cyl(.13, .2, 2.4, 8, barkMat, 6.4, 1.2, 5.5, { receive: false });
  [[.7, .7, .5], [-.65, .8, -.25], [.25, 1.0, -.45], [-.2, .5, .7]].forEach(([dx, dy, rz], i) => cyl(.035, .07, 1.6, 6, barkMat, 6.4 + dx * .7, 2.1 + dy * .45, 5.5 + (i - 1.5) * .25, { rz: rz * .8, ry: i * 1.7, cast: false, receive: false }));
  const persimmonLeaf = mat("#6c8a4a", { map: textures.grass({ photo: "grass", base: "#6c8a4a", dark: "#4d6a34", light: "#88a566", rx: 2, ry: 2, seed: 15 }), roughness: .95 });
  [[6.4, 3.4, 5.5, 1.15], [5.7, 3.0, 5.4, .85], [7.0, 3.1, 5.6, .9], [6.2, 3.75, 5.2, .8]].forEach(([x, y, z, r]) => sphere(r, persimmonLeaf, x, y, z, { sx: 1.1, sy: .78, sz: 1.05, seg: 10, cast: false, receive: false }));
  [[6.3, 3.05, 6.25], [6.85, 3.2, 6.0], [5.8, 2.85, 5.95], [6.5, 3.45, 4.95], [7.2, 2.95, 5.25], [5.95, 3.35, 5.05]].forEach(([x, y, z]) => sphere(.085, mat("#e2852b", { map: textures.plaster({ photo: "plaster", base: "#e2852b", rx: 1, ry: 1, seed: 27 }), roughness: .7 }), x, y, z, { cast: false, receive: false }));

  /* plaster storehouse to the right */
  box(3.2, 3.3, 3.0, mat("#f1ebdd", { map: textures.plaster({ base: "#f1ebdd", rx: 2, ry: 2, seed: 17 }), roughness: .93 }), 8.5, 1.63, -1.1, { receive: true });
  box(3.45, .5, 3.25, timberDark, 8.5, .25, -1.1);
  box(3.2, .26, 3.0, stoneMat, 8.5, 3.42, -1.1, { cast: false });
  box(2.4, .26, 2.2, kawaraMat, 8.5, 3.68, -1.1);
  box(1.5, .18, .2, kawaraDark, 8.5, 3.85, -1.1);
  box(1.05, 1.7, .1, timberDark, 8.5, 1.35, .46);
  box(.6, .12, .06, timber, 8.5, 1.35, .52);
  box(.52, .62, .02, basic("#dfe7e4"), 9.35, 2.35, .455, { cast: false });
  box(.62, .72, .08, timber, 9.35, 2.35, .44);
  box(1.2, .12, .5, stoneMat, 8.5, .06, .78, { cast: false });

  /* ---------- farmhouse shell ---------- */
  box(10.5, .28, 7.3, foundation, 0, -.14, 0, { receive: true });
  /* raised timber floors and earthen doma */
  box(9.68, .12, 2.42, floorWood, 0, .30, -2.03, { receive: true });
  box(5.49, .12, 4.06, floorWood, -2.095, .30, 1.21, { receive: true });
  box(4.15, .04, 3.99, earthFloor, 2.765, .02, 1.245, { receive: true });
  box(.16, .38, 3.99, timberDark, .61, .19, 1.245);
  box(.24, .1, 3.99, timber, .56, .39, 1.245, { cast: false });

  /* exterior front wall, z = 3.32, with deep shoji window and open doorway */
  wallX(-4.92, -4.3, 3.32, 0, 3.0, .16);
  wallX(-4.3, -1.3, 3.32, 0, .95, .16);
  wallX(-4.3, -1.3, 3.32, 2.4, 3.0, .16);
  box(3.0, 1.45, .06, shojiMat, -2.8, 1.675, 3.29);
  box(3.08, .09, .13, timberDark, -2.8, .93, 3.29); box(3.08, .09, .13, timberDark, -2.8, 2.42, 3.29);
  [-4.28, -3.43, -2.8, -2.17, -1.32].forEach(x => box(.07, 1.5, .11, timber, x, 1.675, 3.3));
  wallX(-1.3, -.6, 3.32, 0, 3.0, .16);
  wallX(-.6, .65, 3.32, 0, 3.0, .16);
  wallX(.65, 1.7, 3.32, 0, 3.0, .16);
  wallX(1.7, 2.9, 3.32, 2.2, 3.0, .16);
  wallX(2.9, 4.92, 3.32, 0, 3.0, .16);
  box(.62, 2.14, .07, timber, 2.03, 1.09, 3.29);
  box(.52, 1.9, .05, woodPale, 2.03, 1.1, 3.25);
  [1.82, 2.03, 2.24].forEach(x => box(.035, 1.9, .06, timberDark, x, 1.1, 3.27));
  [.5, 1.1, 1.7].forEach(y => box(.54, .035, .06, timberDark, 2.03, y, 3.27));
  [1.78, 2.22, 2.68].forEach((x, i) => box(.42, .34, .03, norenMat, x, 2.07, 3.47, { rx: .06, cast: false }));
  box(1.34, .16, .22, timberDark, 1.95, .08, 3.45);
  /* small doma window on the right front */
  box(.96, .86, .08, timber, 3.86, 1.72, 3.41);
  box(.82, .72, .05, shojiMat, 3.86, 1.72, 3.45);

  /* exterior back wall, z = -3.32: wide shoji, kitchen window and frosted bath window */
  wallX(-4.92, 4.92, -3.32, 0, 1.0, .16);
  wallX(-4.92, 4.92, -3.32, 2.35, 3.0, .16);
  [[-4.92, -4.25], [-1.72, -1.22], [1.72, 2.25], [4.15, 4.92]].forEach(([a, b]) => wallX(a, b, -3.32, 1.0, 2.35, .16));
  box(2.49, 1.32, .06, shojiMat, -2.985, 1.675, -3.24);
  [-4.2, -3.4, -2.6, -1.78].forEach(x => box(.07, 1.38, .1, timber, x, 1.675, -3.23));
  box(2.55, .08, .12, timberDark, -2.985, 2.37, -3.23); box(2.55, .08, .12, timberDark, -2.985, .99, -3.23);
  plane(2.86, 1.26, glassMat, .25, 1.7, -3.31);
  box(2.96, .08, .14, timberDark, .25, 2.35, -3.24); box(2.96, .08, .14, timberDark, .25, 1.03, -3.24);
  [-1.16, -.12, .9, 1.68].forEach(x => box(.08, 1.3, .12, timber, x, 1.7, -3.24));
  plane(1.86, 1.28, frostMat, 3.2, 1.675, -3.29);
  [2.27, 3.2, 4.13].forEach(x => box(.08, 1.36, .12, tileWall, x, 1.675, -3.23));
  box(1.96, .08, .12, tileWall, 3.2, 2.37, -3.23); box(1.96, .08, .12, tileWall, 3.2, .99, -3.23);

  /* side walls and exterior trim */
  box(.16, 3.0, 6.64, extPlaster, -4.92, 1.5, 0);
  box(.16, 3.0, 6.64, extPlaster, 4.92, 1.5, 0);
  box(.07, .64, 6.2, timber, -4.82, .68, 0);
  box(.07, .64, 6.2, timber, 4.82, .68, 0);
  box(.08, 1.38, .72, timber, -5.01, 1.7, -1.19);
  plane(.58, 1.24, shojiMat, -5.02, 1.7, -1.19, { ry: -M / 2 });
  box(.08, 1.38, .72, timber, -4.82, 1.7, -1.19);
  plane(.58, 1.24, shojiMat, -4.83, 1.7, -1.19, { ry: M / 2 });
  box(.08, 1.24, 1.3, timber, 5.01, 1.7, -2.1);
  plane(1.18, 1.12, frostMat, 5.02, 1.7, -2.1, { ry: M / 2 });
  box(.08, 1.24, 1.3, timber, 4.82, 1.7, -2.1);
  plane(1.18, 1.12, frostMat, 4.83, 1.7, -2.1, { ry: -M / 2 });
  box(.08, 2.05, 1.05, timberDark, 5.02, 1.06, 1.6);
  box(.07, 1.92, .92, timber, 5.06, 1.06, 1.6);
  box(.05, .05, .05, metal, 5.1, 1.0, 1.42);
  /* heavy corner posts and eave beams */
  [[-4.9, 3.3], [4.9, 3.3], [-4.9, -3.3], [4.9, -3.3]].forEach(([x, z]) => box(.2, 3.0, .2, timberDark, x, 1.5, z));
  box(10.1, .18, .12, timberDark, 0, 2.92, 3.42);
  box(10.1, .18, .12, timberDark, 0, 2.92, -3.42);
  box(.12, .18, 6.8, timberDark, -5.02, 2.92, 0);
  box(.12, .18, 6.8, timberDark, 5.02, 2.92, 0);

  /* gable-end plaster infill under the thatch */
  [-4.92, 4.92].forEach(x => {
    [[3.32, 4.9, .62], [3.95, 3.7, .64], [4.59, 2.6, .64], [5.21, 1.5, .6], [5.73, .7, .44]].forEach(([y, w, h]) => {
      box(.18, h, w, intPlaster, x, y, 0);
    });
    box(.1, 2.2, .09, timberDark, x + (x > 0 ? .08 : -.08), 4.35, 0);
  });

  /* steep thatched roof, ridge and crossed poles */
  box(12.5, .27, 5.5, thatchMat, 0, 4.54, 2.28, { rx: .575, cast: true, receive: true });
  box(12.5, .27, 5.5, thatchMat, 0, 4.54, -2.28, { rx: -.575, cast: true, receive: true });
  box(12.7, .18, .22, timberDark, 0, 3.03, 4.57);
  box(12.7, .18, .22, timberDark, 0, 3.03, -4.57);
  cyl(.35, .35, 12.7, 8, thatchDark, 0, 6.14, 0, { rz: M / 2, cast: false });
  box(12.8, .1, .1, timberDark, 0, 6.0, .34); box(12.8, .1, .1, timberDark, 0, 6.0, -.34);
  [-5.9, -2.9, 0, 2.9, 5.9].forEach(x => box(.12, .16, 1.15, timberDark, x, 6.18, 0));
  [-5.6, 5.6].forEach(x => { [-.42, .42].forEach((rx, i) => cyl(.045, .055, 1.5, 6, timberDark, x, 6.45, i ? .22 : -.22, { rx, cast: false })); });
  /* thatch eave rolls, bargeboards, rafters, gutter and downpipes */
  cyl(.16, .16, 12.5, 8, thatchDark, 0, 3.1, 4.5, { rz: M / 2, cast: false });
  cyl(.16, .16, 12.5, 8, thatchDark, 0, 3.1, -4.5, { rz: M / 2, cast: false });
  [-6.2, 6.2].forEach(x => {
    box(.12, .22, 5.6, timberDark, x, 4.54, 2.28, { rx: .575 });
    box(.12, .22, 5.6, timberDark, x, 4.54, -2.28, { rx: -.575 });
  });
  [-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].forEach(x => {
    box(.08, .1, .95, timberDark, x, 3.17, 4.08, { rx: .575, cast: false });
    box(.08, .1, .95, timberDark, x, 3.17, -4.08, { rx: -.575, cast: false });
  });
  cyl(.06, .06, 12.4, 8, metal, 0, 2.98, 4.68, { rz: M / 2, cast: false });
  [-4.7, 4.7].forEach(x => cyl(.045, .045, 2.9, 8, metal, x, 1.5, 4.68, { cast: false }));
  /* ceiling and exposed frame */
  box(9.7, .08, 6.44, ceilingWood, 0, 3.05, 0, { receive: true });
  [-2.2, -.82, .65, 2.25].forEach(z => box(9.9, .2, .17, timberDark, 0, 2.91, z));
  [[-4.76, 3.12], [-1.25, -2.05], [-1.25, -1.05], [.66, 3.1], [.66, .6], [1.85, -1.25], [1.85, -2.6], [4.76, -.82], [4.76, 2.4]].forEach(([x, z]) => box(.17, 2.66, .17, timberDark, x, 1.675, z));

  /* front engawa deck and step stones */
  box(5.65, .11, 1.08, verandaWood, -2.13, .37, 3.9, { receive: true });
  box(5.65, .14, .12, timberDark, -2.13, .23, 3.38);
  [[-4.82, 4.32], [-2.1, 4.32], [.52, 4.32]].forEach(([x, z]) => box(.15, 2.6, .15, timberDark, x, 1.46, z));
  box(5.75, .15, .14, timberDark, -2.13, 2.76, 4.32);
  box(1.05, .1, .62, stoneMat, -2.1, .06, 4.86, { cast: false });
  box(1.55, .12, .65, stoneMat, 2.0, .07, 4.08, { cast: false });

  /* interior partitions: shoji opening to tatami room, kitchen doorway, bath doorway */
  wallX(-4.84, -3.15, -.82, .36, 2.86, .12, intPlaster);
  wallX(-1.9, -1.25, -.82, .36, 2.86, .12, intPlaster);
  box(.72, 2.18, .07, shojiMat, -2.52, 1.44, -.82);
  box(.78, .08, .1, timberDark, -2.52, 2.55, -.82); box(.78, .08, .1, timberDark, -2.52, .34, -.82);
  wallX(-1.25, -.55, -.82, .36, 2.86, .12, intPlaster);
  wallX(.55, 1.8, -.82, .36, 2.86, .12, intPlaster);
  wallX(1.9, 4.84, -.82, .36, 2.86, .12, tileWall);
  wallZ(-3.24, -1.6, 1.85, .36, 2.86, .12, tileWall);
  wallZ(-.9, -.82, 1.85, .36, 2.86, .12, tileWall);
  wallZ(-3.24, -.82, -1.25, .36, 2.86, .12, intPlaster);
  box(.07, 2.1, .82, shojiMat, -1.32, 1.45, -2.0);
  box(.1, .08, .95, timberDark, -1.32, 2.55, -2.0); box(.1, .08, .95, timberDark, -1.32, .34, -2.0);
  [.55, -.55].forEach(x => box(.08, 2.5, .12, timberDark, x, 1.61, -.82));

  /* ---------- interior: irori living room, tatami room, kitchen, bath, doma ---------- */
  /* ---------- irori living room ---------- */
  box(1.42, .1, 1.42, stoneMat, -1.65, .385, .56);
  box(1.0, .04, 1.0, ashMat, -1.65, .455, .56);
  box(1.5, .05, .12, timberDark, -1.65, .455, -.13); box(1.5, .05, .12, timberDark, -1.65, .455, 1.25);
  box(.12, .05, 1.26, timberDark, -2.32, .455, .56); box(.12, .05, 1.26, timberDark, -.98, .455, .56);
  cyl(.065, .075, .86, 7, timberDark, -1.65, .53, .35, { rz: M / 2, cast: false });
  cyl(.06, .07, .82, 7, timber, -1.62, .55, .7, { rz: M / 2 + .35, cast: false });
  cyl(.055, .065, .78, 7, timberDark, -1.58, .6, .5, { ry: .9, rz: M / 2, cast: false });
  sphere(.22, iron, -1.65, .7, .5, { sy: .72, seg: 12 });
  cyl(.11, .13, .035, 12, iron, -1.65, .87, .5);
  cyl(.035, .055, .27, 6, iron, -1.86, .72, .5, { rz: .95 });
  cyl(.012, .012, .3, 5, iron, -1.94, .95, .5);
  cyl(.012, .012, .3, 5, iron, -1.36, .95, .5);
  cyl(.012, .012, .66, 5, iron, -1.65, 1.09, .5, { rz: M / 2 });
  cyl(.018, .018, 1.98, 5, iron, -1.65, 2.04, .56);
  box(.9, .1, .1, timber, -1.65, 2.62, .56);
  cyl(.05, .05, .38, 6, timberDark, -1.65, 2.42, .56, { rz: M / 2 });
  [[-1.78, .49, .44], [-1.58, .49, .62], [-1.72, .49, .7], [-1.5, .49, .42]].forEach(([x, y, z]) => sphere(.035, basic("#ff7a2a"), x, y, z, { sy: .6, seg: 6, cast: false, receive: false }));
  const flameMat = basic("#ffb24a", { transparent: true, opacity: .86, depthWrite: false });
  const flames = [[-1.82, .5, .38, .11], [-1.5, .5, .62, .09], [-1.78, .5, .68, .08], [-1.52, .5, .34, .1]].map(([x, y, z, r], i) => {
    const m = cyl(0, r, .34 + (i % 2) * .08, 6, flameMat, x, y + .17, z, { cast: false, receive: false });
    return { m, baseY: m.position.y, ph: i * 1.7 };
  });
  rbox(.64, .11, .64, .075, fabricIndigo, -3.05, .44, .56);
  rbox(.64, .11, .64, .075, fabricOchre, -1.65, .44, 1.86);
  rbox(.64, .11, .64, .075, fabricIndigo, -.2, .44, .56);
  rbox(.64, .11, .64, .075, fabricOchre, -1.65, .44, -.36);
  box(.55, .82, 1.62, timber, -4.48, .79, 1.35);
  box(.6, .04, 1.68, timberDark, -4.47, 1.22, 1.35);
  [.58, 1.0].forEach(y => box(.05, .05, 1.42, timber, -4.19, y, 1.35));
  [.6, 1.0, 1.4].forEach(z => box(.055, .36, .58, woodPale, -4.19, .74, z));
  [.6, 1.0, 1.4].forEach(z => box(.07, .04, .13, timberDark, -4.17, .76, z));
  cyl(.09, .12, .24, 10, ceramic, -4.42, 1.33, .8);
  [[-4.42, 1.62, .8, .28]].forEach(([x, y, z, r]) => sphere(r, leafMat, x, y, z, { sx: .7, sy: 1.2, sz: .7, seg: 9, cast: false }));
  box(.72, .26, .42, woodPale, -3.55, .5, 2.75, { ry: .1 });
  box(.62, .035, .33, timberDark, -3.55, .635, 2.75, { ry: .1 });
  cyl(.07, .085, .12, 10, ceramic, -3.68, .71, 2.75);
  cyl(.05, .055, .07, 10, white, -3.42, .685, 2.78);
  cyl(.05, .055, .07, 10, white, -3.54, .685, 2.69);
  cyl(.02, .02, .52, 5, iron, -.35, 2.75, 1.45);
  const pendant = sphere(.24, basic("#ffe7bf"), -.35, 2.35, 1.45, { sy: .8, seg: 12, cast: false });
  const pendantBase = pendant.position.clone();

  /* ---------- tatami room ---------- */
  box(3.13, .025, 2.26, tatamiMat, -3.0, .375, -2.03, { cast: false, receive: true });
  box(3.17, .035, .055, timberDark, -3.0, .385, -1.42); box(3.17, .035, .055, timberDark, -3.0, .385, -2.25); box(3.17, .035, .055, timberDark, -3.0, .385, -3.08);
  box(.055, .035, 2.26, timberDark, -4.43, .387, -2.03); box(.055, .035, 2.26, timberDark, -3.0, .387, -2.03); box(.055, .035, 2.26, timberDark, -1.57, .387, -2.03);
  box(.56, .12, 1.42, timberDark, -4.54, .45, -2.35);
  box(.04, 1.02, .56, woodPale, -4.81, 1.62, -2.35);
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#f6f0df"); bg.addColorStop(.55, "#efe6cf"); bg.addColorStop(1, "#e6dbc0");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = i % 2 ? "rgba(255,255,246,.22)" : "rgba(120,100,70,.08)"; g.lineWidth = .6; const y = (i * 17) % h; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + ((i % 5) - 2) * .8); g.stroke(); }
    g.strokeStyle = "rgba(38,34,28,.72)"; g.lineWidth = 7; g.lineCap = "round";
    g.beginPath(); g.arc(w * .52, h * .42, w * .27, .55, 5.35); g.stroke();
    g.strokeStyle = "rgba(38,34,28,.5)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(w * .3, h * .68); g.quadraticCurveTo(w * .5, h * .62, w * .72, h * .7); g.stroke();
    g.fillStyle = "rgba(150,44,34,.82)"; g.fillRect(w * .7, h * .82, 13, 13);
    g.fillStyle = "rgba(246,240,224,.8)"; g.fillRect(w * .7 + 3, h * .82 + 3, 7, 7);
  }, { wrap: false });
  box(.03, .84, .4, basic("#f4eedc", { map: scrollTex }), -4.79, 1.62, -2.35);
  cyl(.012, .012, .46, 6, timberDark, -4.775, 2.04, -2.35, { rx: M / 2, cast: false });
  cyl(.012, .012, .46, 6, timberDark, -4.775, 1.2, -2.35, { rx: M / 2, cast: false });
  cyl(.106, .106, .018, 16, basic("#3c352b"), -4.77, 1.68, -2.35, { rz: M / 2 });
  cyl(.035, .045, .22, 8, ceramic, -4.52, 1.7, -1.94);
  [[-4.52, 1.9, -1.94]].forEach(([x, y, z]) => sphere(.14, leafWarm, x, y, z, { sx: .6, sy: 1.3, sz: .6, seg: 8, cast: false }));
  rbox(1.34, .07, .82, .02, timber, -2.88, .68, -2.08);
  box(1.2, .08, .04, timber, -2.88, .62, -1.69); box(1.2, .08, .04, timber, -2.88, .62, -2.47);
  [[-3.46, -2.39], [-2.3, -2.39], [-3.46, -1.77], [-2.3, -1.77]].forEach(([x, z]) => box(.075, .28, .075, timberDark, x, .52, z));
  box(.42, .028, .28, woodPale, -2.88, .735, -2.08);
  sphere(.075, ceramic, -2.98, .79, -2.08, { sy: .85, seg: 10 });
  cyl(.035, .045, .07, 9, white, -2.74, .76, -2.02);
  cyl(.035, .045, .07, 9, white, -2.78, .76, -2.17);
  rbox(.6, .1, .6, .07, fabricOchre, -2.02, .44, -2.02);
  rbox(.6, .1, .6, .07, fabricIndigo, -3.68, .44, -2.05);
  rbox(.92, .2, .72, .055, white, -1.94, .49, -2.77);
  rbox(.88, .07, .68, .04, fabricIndigo, -1.94, .62, -2.77);
  box(.34, .05, .34, timberDark, -4.1, .39, -1.08);
  cyl(.022, .022, .56, 5, timberDark, -4.1, .68, -1.08);
  box(.34, .5, .34, basic("#ffe5b9"), -4.1, 1.12, -1.08);
  [[-4.27, -1.25], [-3.93, -1.25], [-4.27, -.91], [-3.93, -.91]].forEach(([x, z]) => box(.03, .5, .03, timberDark, x, 1.12, z));
  box(.35, .035, .35, timberDark, -4.1, 1.39, -1.08);

  /* ---------- renewed kitchen ---------- */
  box(2.08, .82, .62, woodPale, -.06, .77, -2.93);
  box(2.18, .07, .69, stoneMat, -.06, 1.215, -2.93);
  box(2.1, .1, .54, timberDark, -.06, .42, -2.95);
  [.22, .74, 1.26].forEach(x => box(.56, .66, .035, white, x, .79, -2.6));
  [.22, .74, 1.26].forEach(x => box(.22, .03, .05, metal, x, .96, -2.58));
  box(.58, .045, .4, steel, -.5, 1.265, -2.91);
  cyl(.025, .03, .28, 6, steel, -.5, 1.4, -3.14);
  cyl(.022, .022, .25, 6, steel, -.45, 1.545, -3.02, { rz: M / 2, ry: .45 });
  box(.065, .58, .04, kitchenTile, -1.08, 1.56, -3.2);
  box(2.04, .64, .035, kitchenTile, -.06, 1.57, -3.225);
  box(.6, .055, .44, iron, .55, 1.27, -2.92);
  [[.43, -2.99], [.67, -2.85]].forEach(([x, z]) => cyl(.115, .115, .025, 14, metal, x, 1.305, z));
  cyl(.16, .17, .23, 14, steel, .55, 1.43, -2.92);
  cyl(.14, .16, .03, 14, iron, .55, 1.56, -2.92);
  cyl(.04, .045, .08, 8, timberDark, .55, 1.6, -2.92);
  box(1.8, .055, .28, woodPale, -.05, 2.1, -3.07);
  [[-0.72, ceramic], [-0.46, terracotta], [-0.2, white], [.1, ceramic], [.38, terracotta]].forEach(([x, m], i) => {
    cyl(.065, .075, .17 + (i % 2) * .04, 9, m, x, 2.2125 + (i % 2) * .02, -3.07);
    cyl(.05, .055, .035, 9, timberDark, x, 2.315 + (i % 2) * .02, -3.07);
  });
  rbox(.66, 1.62, .68, .07, white, 1.42, 1.17, -2.85);
  box(.66, .02, .02, metal, 1.42, 1.03, -2.505);
  box(.025, .42, .04, metal, 1.62, 1.38, -2.49);
  box(.025, .42, .04, metal, 1.62, .82, -2.49);
  box(.55, .5, .04, basic("#dfe8e2"), 1.42, 1.66, -2.5);
  cyl(.02, .02, .52, 5, iron, .1, 2.7, -1.65);
  const kitchenShade = sphere(.23, basic("#ffe9c4"), .1, 2.32, -1.65, { sy: .72, seg: 12, cast: false });
  box(2.86, .06, .2, timber, .25, 1.01, -3.18);
  box(.22, .2, .2, terracotta, .92, 1.14, -3.12);
  const herb = sphere(.19, leafMat, .92, 1.34, -3.12, { sx: .9, sy: .8, sz: .9, seg: 8, cast: false });
  const herbBase = herb.scale.clone();
  rbox(.9, .03, .52, .02, fabricOchre, .15, .385, -1.9);
  rbox(.36, .025, .24, .01, woodPale, .18, 1.265, -2.86, { ry: .12 });
  cyl(.1, .07, .07, 12, ceramic, .32, 1.29, -2.98);
  cyl(.012, .012, .7, 5, metal, -.5, 1.78, -3.2, { rz: M / 2, cast: false });
  [-.75, -.5, -.25].forEach((x, i) => {
    cyl(.008, .008, .2, 5, metal, x, 1.67, -3.19, { cast: false });
    box(i === 1 ? .07 : .05, i === 1 ? .11 : .14, .015, metal, x, 1.52, -3.19, { cast: false });
  });
  const kitchenView = tex(256, 160, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h * .55);
    sky.addColorStop(0, "#9dc3dc"); sky.addColorStop(.7, "#d9e6e2"); sky.addColorStop(1, "#e9e6d2");
    g.fillStyle = sky; g.fillRect(0, 0, w, h * .55);
    g.fillStyle = "rgba(255,250,236,.55)"; for (let i = 0; i < 6; i++) { const x = (i * 53 + 20) % w, y = 16 + (i % 3) * 12; g.beginPath(); g.ellipse(x, y, 26, 7, 0, 0, 7); g.fill(); }
    g.fillStyle = "#7f9a78"; g.beginPath(); g.moveTo(0, h * .5); g.quadraticCurveTo(w * .2, h * .34, w * .42, h * .48); g.quadraticCurveTo(w * .68, h * .3, w, h * .46); g.lineTo(w, h * .62); g.lineTo(0, h * .62); g.fill();
    g.fillStyle = "#8fa86a"; g.fillRect(0, h * .58, w, h * .42);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "rgba(110,140,78,.55)" : "rgba(160,184,112,.5)"; g.fillRect(0, h * .62 + i * h * .042, w, h * .022); }
    for (let i = 0; i < 18; i++) { const x = (i * 37 + 9) % w; g.fillStyle = "rgba(72,102,58,.6)"; g.fillRect(x, h * .66 + (i % 4) * 9, 3, 14 + (i % 3) * 6); }
    g.strokeStyle = "rgba(92,74,52,.7)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h * .86); g.lineTo(w, h * .86); g.stroke();
    for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 7, h * .8); g.lineTo(i * w / 7, h * .94); g.stroke(); }
  }, { wrap: false });
  plane(3.2, 1.7, basic("#ffffff", { map: kitchenView }), .25, 1.7, -3.62);

  /* ---------- rebuilt bath ---------- */
  box(2.9, .02, 2.26, bathFloor, 3.35, .375, -2.03, { cast: false, receive: true });
  box(.05, 1.9, 2.25, tileWall, 4.79, 1.3, -2.03);
  box(2.86, .98, .05, tileWall, 3.35, .86, -3.215);
  box(1.7, .72, .86, white, 3.42, .74, -2.62);
  box(1.78, .09, .94, timberDark, 3.42, 1.06, -2.62);
  plane(1.46, .64, mat("#8bb0b4", { transparent: true, opacity: .62, roughness: .12, depthWrite: false }), 3.42, 1.08, -2.62, { rx: -M / 2 });
  box(1.6, .05, .75, woodPale, 3.42, 1.13, -2.62);
  box(.8, .06, .5, woodPale, 3.42, 1.185, -2.62);
  cyl(.2, .22, .27, 10, woodPale, 2.22, .52, -1.62);
  cyl(.17, .14, .22, 10, woodPale, 2.24, .5, -1.18);
  cyl(.145, .145, .02, 10, mat("#9db9bd", { transparent: true, opacity: .55, roughness: .12, depthWrite: false }), 2.24, .615, -1.18);
  box(.04, .88, .58, timberDark, 4.77, 1.68, -1.3);
  plane(.46, .76, glassMat, 4.745, 1.68, -1.3, { ry: -M / 2 });
  box(.06, .05, .62, timber, 4.74, 1.22, -1.3);
  cyl(.035, .045, .18, 8, white, 4.66, 1.3, -1.3);
  cyl(.055, .065, .26, 9, white, 4.64, 1.32, -1.05);
  box(.88, .05, .07, timber, 2.75, 1.72, -.9);
  box(.5, .42, .035, fabricIndigo, 2.75, 1.5, -.88);
  box(.32, .03, .03, steel, 1.94, 1.24, -1.18);
  cyl(.02, .02, .32, 5, steel, 1.98, 1.4, -1.3, { rz: .35 });
  cyl(.022, .026, .2, 8, steel, 3.42, 1.34, -3.14, { rx: M / 2, cast: false });
  cyl(.035, .035, .18, 8, steel, 3.42, 1.34, -3.17, { rz: M / 2, cast: false });
  cyl(.035, .04, .16, 8, ceramic, 3.95, 1.185, -2.95);
  cyl(.03, .035, .13, 8, white, 4.05, 1.17, -2.9);
  rbox(.7, .02, .42, .01, fabricOchre, 2.95, .395, -1.45);

  /* ---------- doma entry props ---------- */
  box(.16, .07, .33, woodPale, 2.7, .07, 2.92, { ry: .18 });
  box(.16, .07, .33, woodPale, 2.05, .07, 2.98, { ry: -.15 });
  [2.7, 2.05].forEach(x => box(.03, .03, .22, fabricIndigo, x, .12, x > 2.4 ? 2.92 : 2.98, { ry: .1 }));
  cyl(.15, .17, .5, 10, ceramic, 4.32, .27, 2.82);
  cyl(.018, .018, 1.05, 5, timberDark, 4.28, .6, 2.78, { rz: .16, rx: .1 });
  cyl(.018, .018, 1.05, 5, fabricIndigo, 4.36, .6, 2.86, { rz: -.12, rx: .08 });
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) cyl(.07, .075, .78, 7, r % 2 ? timber : timberDark, 4.42, .13 + r * .13, -.3 + c * .16, { rx: M / 2 + (c % 2 ? .22 : -.28), cast: false });
  }
  for (let i = 0; i < 2; i++) {
    box(.04, .34, .56, woodPale, 4.8, 1.55 + i * .46, 1.5);
    box(.05, .04, .56, timberDark, 4.77, 1.37 + i * .46, 1.5);
    sphere(.11, leafMat, 4.65, 1.68 + i * .46, 1.38, { sy: 1.2, seg: 8, cast: false });
  }

  rbox(1.1, .07, .34, .02, woodPale, 3.25, .48, 2.95);
  [[2.78, 2.82], [3.72, 2.82], [2.78, 3.08], [3.72, 3.08]].forEach(([x, z]) => box(.06, .42, .06, timberDark, x, .25, z));

  /* ---------- garden lantern, pots and shrubs ---------- */
  box(.55, .16, .55, stoneMat, -4.9, .08, 7.55, { cast: false });
  cyl(.11, .16, .95, 7, stoneMat, -4.9, .63, 7.55, { cast: false });
  box(.42, .34, .42, stoneMat, -4.9, 1.27, 7.55, { cast: false });
  box(.26, .2, .04, basic("#ffe8b8"), -4.9, 1.28, 7.77, { cast: false });
  box(.04, .2, .26, basic("#ffe8b8"), -4.675, 1.28, 7.55, { cast: false });
  sphere(.34, mossRock, -5.9, .16, 6.4, { sx: 1.2, sy: .62, sz: .95, seg: 10, cast: false });
  sphere(.28, mossRock, 5.9, .13, 5.4, { sx: 1.15, sy: .6, sz: .9, seg: 10, cast: false });
  sphere(.24, mossRock, -3.4, .1, 8.2, { sx: 1.1, sy: .58, sz: .95, seg: 10, cast: false });
  cyl(.05, .42, .26, 4, foundation, -4.9, 1.56, 7.55, { ry: M / 4, cast: false });
  sphere(.1, stoneMat, -4.9, 1.73, 7.55, { sy: .8, seg: 7, cast: false });
  const sway = [];
  [[-4.45, .56, 3.72, .34], [.28, .56, 3.72, .3], [-5.35, .42, 4.62, .46], [5.7, .38, 4.6, .5], [-5.4, .38, 4.95, .36]].forEach(([x, y, z, r], i) => {
    cyl(r * .38, r * .5, r * .9, 9, terracotta, x, y - .12, z, { cast: false });
    const m = sphere(r, i % 2 ? leafMat : persimmonLeaf, x, y + r * .75, z, { sx: 1.05, sy: .95, sz: 1.05, seg: 9, cast: false });
    sway.push({ m, rx: 0, rz: 0, ph: i * 1.3, y: m.position.y });
  });
  box(.14, .34, .14, timberDark, -6.1, .17, 3.1, { cast: false });
  box(.14, .34, .14, timberDark, -6.1, .17, 8.35, { cast: false });
  box(.06, .05, 5.3, timberDark, -6.1, .36, 5.72, { cast: false });

  /* ---------- steam, fire and gentle movement ---------- */
  const steamMat = basic("#fff4e2", { transparent: true, opacity: .16, depthWrite: false });
  const steam = [];
  for (let i = 0; i < 5; i++) {
    const sp = sphere(.09 + i * .012, steamMat.clone(), -1.65 + Math.sin(i * 2.1) * .08, 1.1 + i * .16, .5 + Math.cos(i * 1.7) * .06, { seg: 8, cast: false, receive: false });
    steam.push({ sp, ph: i / 5 });
  }
  ctx.onFrame((now, time) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      const k = 1 + Math.sin(t * 4.2 + f.ph) * .2;
      f.m.scale.set(1 + Math.cos(t * 5.1 + f.ph) * .12, k, 1 + Math.sin(t * 4.7 + f.ph) * .12);
      f.m.position.y = f.baseY + Math.sin(t * 3.8 + f.ph) * .025;
      f.m.material.opacity = .78 + Math.sin(t * 5.3 + f.ph) * .09;
    }
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * .16 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(-1.65 + Math.sin(p * 6.2 + i) * .09 + p * .12, 1.08 + p * .92, .5 + Math.cos(p * 5.4 + i) * .07);
      const sc = .5 + p * 1.45;
      s.sp.scale.set(sc, sc * .92, sc);
      s.sp.material.opacity = Math.min(.16, p * .7) * (1 - p) * (1 - p) * 1.6;
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.m.rotation.z = Math.sin(t * .62 + s.ph) * .025;
      s.m.rotation.x = Math.cos(t * .5 + s.ph * .8) * .018;
      s.m.position.y = s.y + Math.sin(t * .7 + s.ph) * .004;
    }
    for (let i = 0; i < rice.length; i++) {
      const r = rice[i], a = t * .8 + r.ph;
      r.m.rotation.z = r.rz + Math.sin(a) * .035;
      r.m.rotation.x = r.rx + Math.cos(a * .8) * .025;
    }
    herb.scale.set(herbBase.x * (1 + Math.sin(t * .9) * .015), herbBase.y, herbBase.z);
    pendant.rotation.z = Math.sin(t * .7 + .4) * .022;
    pendant.position.x = pendantBase.x + Math.sin(t * .45) * .01;
    kitchenShade.rotation.z = Math.sin(t * .65) * .015;
    hearthLight.intensity = .78;
  });

  return {
    fov: 60,
    shots: [
      {
        key: "Hills", title: "Thatched farmhouse at the foot of the hills",
        text: "This farmhouse sits below the Ayabe hills, with a rice paddy on the left and a plaster storehouse beside the garden.",
        eye: V(-10.8, 1.92, 12.2), look: V(.4, 2.35, .2), hold: 3.4
      },
      {
        key: "Doma", title: "Earthen entry and sliding timber door",
        text: "The doma keeps its packed earth floor, timber step and sliding lattice door, with firewood stacked beside the inner wall.",
        eye: V(3.35, 1.68, 2.45), look: V(-.9, 1.05, -.1), hold: 3.1, travel: 4.8,
        via: [V(-8.2, 1.86, 8.4), V(-3.5, 1.8, 6.2), V(1.2, 1.72, 4.6), V(2.55, 1.68, 3.65)],
        lookVia: [V(0, 2, 2.2), V(2.2, 1.45, .8)]
      },
      {
        key: "Irori", title: "Sunken irori and iron kettle",
        text: "A sunken irori hearth warms the living room, where an iron kettle hangs over the ash and zabuton cushions face the glowing embers.",
        eye: V(.15, 1.55, 2.35), look: V(-1.65, .72, .56), hold: 3.2, travel: 4.0,
        via: [V(1.6, 1.62, 2.1), V(.8, 1.58, 2.2)]
      },
      {
        key: "Tatami", title: "Tatami room and tokonoma alcove",
        text: "Sliding shoji open to a quiet tatami room with a low table, folded futon and a scroll in the alcove beside the garden window.",
        eye: V(-2.55, 1.58, -1.55), look: V(-3.75, .8, -2.65), hold: 3.1, travel: 4.2,
        via: [V(-.2, 1.55, 1.8), V(-1.3, 1.55, .5), V(-2.05, 1.56, -.35), V(-2.35, 1.58, -1.1)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen facing the back garden",
        text: "The kitchen pairs a rebuilt steel sink and cooktop with open timber shelves, a tiled backsplash and a window over the worktop.",
        eye: V(1.05, 1.6, -1.45), look: V(-.5, 1.08, -2.95), hold: 3.1, travel: 4.4,
        via: [V(-2.3, 1.56, -1.1), V(-2.5, 1.56, -.5), V(-1.7, 1.55, .2), V(-.8, 1.55, .5), V(0, 1.56, -.2), V(.05, 1.58, -.95), V(.5, 1.6, -1.25)]
      },
      {
        key: "Bath", title: "Compact bath with tub and washing stool",
        text: "The rebuilt bath has pale wall tile, a deep tub beside the frosted window and a wooden stool and bucket for washing.",
        eye: V(3.65, 1.58, -1.18), look: V(3.35, .88, -2.55), hold: 3.2, travel: 4.4,
        via: [V(1.1, 1.6, -1.42), V(1.55, 1.6, -1.25), V(2.0, 1.59, -1.25), V(2.7, 1.58, -1.18)]
      }
    ]
  };
};
