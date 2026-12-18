/* Tenkawa, Nara — invented mountain thatched house near the shrine path.
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["tenkawa"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky, cedar valley and soft morning light */
  sky("#8fb4c8", "#d5e0d8", "#e9e6d7", { fog: "#d3ddd5", fogNear: 26, fogFar: 96 });
  light.hemi("#dce8ec", "#5b6148", 0.56);
  light.dir("#ffe9c4", 2.05, -9, 11, 8, { tx: 0, ty: 0.4, tz: 0, size: 16, map: 1024 });

  /* Palette and surfaces */
  const extPlaster = mat("#e7dfce", { map: textures.plaster({ base: "#e7dfce", seed: 5, rx: 3, ry: 1 }), roughness: .94 });
  const intPlaster = mat("#e3dccb", { map: textures.plaster({ base: "#e3dccb", seed: 8, rx: 2, ry: 1 }), roughness: .95 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#9c8258", dark: "#6c5837", light: "#bfa678", rx: 6, ry: 3, seed: 12 }), roughness: .96 });
  const thatchDark = mat("#ffffff", { map: textures.thatch({ base: "#7a6645", dark: "#4c3d28", light: "#9b855d", rx: 4, ry: 2, seed: 15 }), roughness: .96 });
  const darkWood = mat("#4d3a2b", { map: textures.wood({ base: "#4d3a2b", dark: "#30241a", light: "#6a543e", planks: 4, rx: 2, ry: 1, seed: 4 }), roughness: .82 });
  const midWood = mat("#7c5b3f", { map: textures.wood({ base: "#7c5b3f", dark: "#57402c", light: "#997554", planks: 5, rx: 2, ry: 1, seed: 8 }), roughness: .78 });
  const floorWood = mat("#9c774f", { map: textures.wood({ base: "#9c774f", dark: "#735638", light: "#b99366", planks: 8, rx: 4, ry: 4, seed: 3 }), roughness: .7 });
  const verandaWood = mat("#8b6746", { map: textures.wood({ base: "#8b6746", dark: "#624830", light: "#a9835c", planks: 6, rx: 2, ry: 1, seed: 7, rotation: M / 2 }), roughness: .76 });
  const ceilingWood = mat("#8a6948", { map: textures.wood({ base: "#8a6948", dark: "#654b33", light: "#a5825c", planks: 7, rx: 5, ry: 3, seed: 18 }), roughness: .86 });
  const cabinetWood = mat("#ffffff", { map: textures.wood({ base: "#b89263", dark: "#8f6d46", light: "#d1ad80", planks: 4, rx: 2, ry: 1, seed: 22 }), roughness: .72 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#8a877c", dark: "#605e56", light: "#aaa69a", rx: 2, ry: 2, seed: 6 }), roughness: .94 });
  const stoneDark = mat("#6d6c63", { map: textures.stone({ base: "#6d6c63", dark: "#4b4a44", light: "#8b897f", rx: 2, ry: 2, seed: 9 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#687c4d", dark: "#465b35", light: "#879a66", rx: 24, ry: 24, seed: 5 }), roughness: .98 });
  const mossMat = mat("#ffffff", { map: textures.grass({ base: "#5d7a43", dark: "#40592f", light: "#7e9860", rx: 4, ry: 4, seed: 31 }), roughness: .98 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b0aa7a", dark: "#77744e", rx: 3, ry: 2, seed: 4 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efdf", frame: "#5a4231" }), roughness: .94, emissive: "#fff0d2", emissiveIntensity: .18, side: "double" });
  const tileMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4a5560", dark: "#2c353e", light: "#74818d", rx: 4, ry: 2 }), roughness: .72 });
  const ironMat = mat("#3a3d40", { map: textures.stone({ photo: "metal", base: "#3a3d40", dark: "#232628", light: "#565a5e", rx: 1, ry: 1 }), roughness: .42, metalness: .55 });
  const steelMat = mat("#b4bbbd", { map: textures.stone({ photo: "metal", base: "#b4bbbd", dark: "#8d9496", light: "#d3d9da", rx: 1, ry: 1 }), roughness: .34, metalness: .62 });
  const whiteMat = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", seed: 21, rx: 1, ry: 1 }), roughness: .6 });
  const creamMat = mat("#e8e1d2", { map: textures.plaster({ base: "#e8e1d2", seed: 22, rx: 1, ry: 1 }), roughness: .52 });
  const ceramicMat = mat("#4c6357", { map: textures.stone({ photo: "stonefloor", base: "#4c6357", dark: "#33453c", light: "#6b8577", rx: 1, ry: 1 }), roughness: .36 });
  const indigo = mat("#3a4a63", { map: textures.fabric({ base: "#3a4a63", dark: "#27344a", light: "#536785", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#b28a4d", { map: textures.fabric({ base: "#b28a4d", dark: "#7a5a2d", light: "#d3b47c", rx: 3, ry: 3 }), roughness: .93 });
  const toriiMat = mat("#a54634", { map: textures.wood({ photo: "lacquer", base: "#a54634", dark: "#7a3024", light: "#c2624d", rx: 1, ry: 2 }), roughness: .74 });
  const barkMat = mat("#4c3b2c", { map: textures.wood({ photo: "bark", base: "#5a4634", dark: "#362a1e", light: "#7d654c", rx: 1, ry: 3 }), roughness: .92 });
  const cedarMats = [
    mat("#3c5b40", { map: textures.grass({ photo: "leaves", base: "#3c5b40", dark: "#283e2c", light: "#56775a", rx: 2, ry: 2, seed: 3 }), roughness: .95 }),
    mat("#476a49", { map: textures.grass({ photo: "leaves", base: "#476a49", dark: "#304a33", light: "#618a64", rx: 2, ry: 2, seed: 5 }), roughness: .95 }),
    mat("#335139", { map: textures.grass({ photo: "leaves", base: "#335139", dark: "#213627", light: "#4c6f53", rx: 2, ry: 2, seed: 7 }), roughness: .95 })
  ];
  const hillMat = mat("#506b58", { map: textures.grass({ base: "#506b58", dark: "#3a5142", light: "#6b8a73", rx: 10, ry: 10, seed: 2 }), roughness: .97 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8d9188", dark: "#5d6158", light: "#b2b7ad", rx: 1, ry: 1 }), roughness: .96 });
  const ashMat = mat("#8a867c", { map: textures.gravel({ photo: "ash", base: "#8a867c", dark: "#625f58", light: "#b0aca2", rx: 2, ry: 2 }), roughness: 1 });
  const coalMat = mat("#2a2623", { map: textures.gravel({ photo: "ash", base: "#2a2623", dark: "#181614", light: "#4a4540", rx: 1, ry: 1 }), roughness: .9 });
  const mapleMat = mat("#b24c32", { map: textures.grass({ base: "#b24c32", dark: "#8a3524", light: "#d0754b", rx: 3, ry: 3, seed: 11 }), roughness: .9 });
  const mapleMat2 = mat("#c47a3b", { map: textures.grass({ base: "#c47a3b", dark: "#96582a", light: "#dda05c", rx: 3, ry: 3, seed: 13 }), roughness: .9 });

  /* Photo-scanned floor and tile surfaces, plus an ink scroll canvas */
  const genkanMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8c8d88", dark: "#666762", light: "#aeafa9", rx: 3, ry: 2 }), roughness: .8 });
  const kitchenFloorMat = mat("#d2c6ad", { map: textures.stone({ photo: "stonefloor", base: "#d2c6ad", dark: "#b3a58a", light: "#e8dfcb", rx: 4, ry: 3 }), roughness: .78 });
  const bathTileMat = mat("#e4ddcf", { map: textures.stone({ photo: "walltile", base: "#e4ddcf", dark: "#c4bba8", light: "#f5f0e6", rx: 3, ry: 3 }), roughness: .52, side: "double" });
  const bathFloorMat = mat("#d4cabb", { map: textures.stone({ photo: "stonefloor", base: "#d4cabb", dark: "#b0a594", light: "#eae2d5", rx: 3, ry: 3 }), roughness: .76 });
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#efe8d8"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = "rgba(" + (150 + (i * 37) % 60) + "," + (140 + (i * 53) % 50) + "," + (110 + (i * 29) % 50) + ",.12)"; g.fillRect((i * 17) % w, (i * 41) % h, 2, 8); }
    g.strokeStyle = "#cdbfa6"; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "rgba(40,42,38,.16)"; g.beginPath(); g.moveTo(8, 96); g.quadraticCurveTo(20, 64, 30, 82); g.quadraticCurveTo(40, 56, 56, 86); g.lineTo(56, 100); g.lineTo(8, 100); g.fill();
    g.strokeStyle = "rgba(30,32,30,.78)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(10, 94); g.quadraticCurveTo(22, 70, 32, 88); g.quadraticCurveTo(42, 62, 54, 84); g.stroke();
    g.lineWidth = 1.4; g.beginPath(); g.moveTo(16, 108); g.quadraticCurveTo(30, 100, 46, 110); g.stroke();
    g.beginPath(); g.arc(34, 34, 9, .3, 5.4); g.stroke();
    g.fillStyle = "rgba(170,60,42,.8)"; g.fillRect(46, 98, 8, 11);
  }, { rx: 1, ry: 1 });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9 });

  /* Ground, hills and cedar forest */
  plane(90, 90, grassMat, 0, -0.03, -6, { rx: -M / 2, cast: false });
  sphere(26, hillMat, -18, 5, -42, { sx: 1.4, sy: .36, sz: .8, seg: 20, cast: false, receive: false });
  sphere(28, mat("#486352", { map: textures.grass({ base: "#486352", dark: "#354d3e", light: "#5d7c69", rx: 10, ry: 10, seed: 4 }), roughness: .97 }), 8, 4.6, -46, { sx: 1.5, sy: .38, sz: .82, seg: 20, cast: false, receive: false });
  sphere(24, mat("#58745e", { map: textures.grass({ base: "#58745e", dark: "#415a46", light: "#72907a", rx: 10, ry: 10, seed: 6 }), roughness: .97 }), 31, 4.2, -38, { sx: 1.2, sy: .34, sz: .78, seg: 20, cast: false, receive: false });
  function cedar(x, z, h, tone) {
    cyl(.14, .22, h * .45, 7, barkMat, x, h * .225, z, { cast: false, receive: false });
    const m = cedarMats[tone % 3];
    for (let k = 0; k < 4; k++) {
      const rr = h * .11 * (1 - k * .18), ch = h * (.28 - k * .035), yy = h * (.44 + k * .15);
      cyl(0, rr, ch, 8, m, x + (k % 2 ? .05 : -.05), yy, z, { cast: false, receive: false });
    }
  }
  [[-11, -7, 8.2, 0], [-8, -9, 9.4, 1], [-4.5, -10, 8.4, 2], [0, -11, 9.2, 0], [4.2, -10.4, 8.6, 1], [8.5, -9, 9.2, 2], [12, -7, 8.3, 0], [-13.5, -2, 8.6, 1], [13.5, -1, 9.0, 2], [-12.5, 5.5, 7.6, 2], [12.8, 6, 8.1, 0], [-6.5, -6.2, 7.2, 1], [6.6, -6.6, 7.6, 2], [-10.5, 11.5, 7.4, 0], [10.8, 11.8, 7.8, 1], [14.5, 9.5, 8.2, 2], [-14.2, 8.6, 8.0, 1], [7.4, 13.4, 6.8, 0], [-5.8, 13.8, 7.2, 2]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  /* Garden: moss, rocks, maple and shrine path */
  [[3.1, 5.9, 1.45], [4.2, 5.2, 1.1], [2.1, 6.7, 1.05], [4.9, 6.6, .95], [-4.4, 6.1, 1.15], [1.2, 7.4, .85]].forEach(([x, z, s], i) => sphere(s, mossMat, x, -.01, z, { sy: .06, sz: .82, seg: 14, cast: false, receive: false, ry: i * .8 }));
  [[-4.6, 5.4, .42], [4.8, 4.9, .36], [1.8, 5.3, .28], [2.2, 6.5, .32], [-1.9, 6.4, .26], [5.4, 7.2, .5]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .5, z, { sx: 1.25, sy: .65, seg: 10, cast: false }));
  function maple(x, z, h, tone) {
    cyl(.08, .12, h * .55, 7, barkMat, x, h * .275, z, { cast: false });
    [[0, h * .72, 0, h * .43], [h * .2, h * .64, h * .1, h * .32], [-h * .18, h * .62, -h * .12, h * .3], [.08, h * .86, -.08, h * .28]].forEach(([dx, yy, dz, r]) => sphere(r, tone ? mapleMat2 : mapleMat, x + dx, yy, z + dz, { sx: 1.1, sy: .8, seg: 9, cast: false }));
  }
  maple(-9.2, 4.4, 3.4, 0);
  maple(6.0, 7.6, 3.0, 1);
  maple(1.4, 13.4, 2.7, 1);

  /* Flagstone shrine path from the lane to the front step */
  [[0.9, 10.4, .95, .6, -.08], [0.4, 9.6, .9, .55, .05], [-0.1, 8.8, .95, .6, .1], [0.25, 8.0, .85, .55, -.04], [0.5, 7.2, .95, .6, .08], [0.12, 6.4, .9, .55, -.05], [0.3, 5.6, .95, .6, .04], [0.12, 5.0, .95, .6, -.03]].forEach(([x, z, w, d, ry]) => box(w, .06, d, stoneMat, x, .015, z, { ry, cast: false, receive: true }));
  rbox(1.7, .12, .3, .02, stoneMat, 0, .02, 4.5, { cast: false, receive: true });

  /* Weathered torii where the path enters the garden */
  [-1.25, 1.65].forEach(x => {
    cyl(.1, .13, 2.72, 8, toriiMat, x, 1.36, 8.3, { cast: true });
    cyl(.2, .24, .18, 8, stoneDark, x, .08, 8.3, { cast: false });
  });
  box(3.9, .26, .32, toriiMat, .2, 2.92, 8.3, { cast: true });
  box(4.4, .16, .42, darkWood, .2, 3.12, 8.3, { cast: true });
  box(2.9, .16, .22, toriiMat, .2, 2.2, 8.3, { cast: true });
  box(.2, .6, .2, toriiMat, .2, 2.55, 8.3, { cast: false });

  /* Stone lantern in the moss garden */
  const lanternX = 3.0, lanternZ = 5.9;
  cyl(.34, .42, .18, 8, stoneMat, lanternX, .09, lanternZ);
  cyl(.13, .18, .85, 8, stoneMat, lanternX, .6, lanternZ);
  box(.66, .12, .66, stoneMat, lanternX, 1.07, lanternZ, { ry: .3 });
  /* open firebox: four corner posts around a glowing paper box, roof slab and cap */
  const lanternGlowMat = basic("#ffd58f", { map: textures.plaster({ photo: "paper", base: "#ffd58f", rx: 1, ry: 2 }) });
  [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => box(.08, .34, .08, stoneMat, lanternX + dx, 1.3, lanternZ + dz, { ry: .3, cast: false }));
  box(.3, .26, .3, lanternGlowMat, lanternX, 1.3, lanternZ, { ry: .3, cast: false });
  rbox(.72, .12, .72, .03, stoneDark, lanternX, 1.53, lanternZ, { ry: .3 });
  cyl(.1, .5, .26, 6, stoneDark, lanternX, 1.72, lanternZ, { ry: .3 });
  sphere(.085, stoneDark, lanternX, 1.9, lanternZ);

  /* Stone water basin and bamboo ladle near the engawa */
  cyl(.36, .31, .42, 10, stoneDark, -1.45, .21, 4.15);
  const basinWaterMat = mat("#516f73", { map: textures.water({ base: "#516f73", light: "#a9c9cb", dark: "#35565a", rx: 1, ry: 1 }), roughness: .18, metalness: .25 });
  cyl(.27, .27, .02, 12, basinWaterMat, -1.45, .425, 4.15, { cast: false });
  cyl(.015, .015, .62, 6, mat("#9a8a54", { map: textures.wood({ photo: "bamboo", base: "#9a8a54", dark: "#6f6339", light: "#c0b078", rx: 1, ry: 1 }), roughness: .8 }), -1.45, .5, 4.12, { rx: M / 2, rz: .25, cast: false });

  /* Small storehouse and firewood stack beside the house */
  box(3.0, 2.5, 2.7, extPlaster, 8.2, 1.25, .6, { cast: true, receive: true });
  box(3.2, .38, 1.9, tileMat, 8.2, 2.86, 1.0, { rx: .42, cast: true });
  box(3.2, .38, 1.9, tileMat, 8.2, 2.86, .2, { rx: -.42, cast: true });
  box(3.35, .18, .34, darkWood, 8.2, 3.33, .6);
  /* storehouse door, frame, step and shuttered window */
  box(1.1, 1.86, .07, darkWood, 8.2, .93, 1.985);
  [-.62, .62].forEach(dx => box(.12, 1.98, .12, darkWood, 8.2 + dx, .99, 2.0, { cast: false }));
  box(1.36, .13, .13, darkWood, 8.2, 1.925, 2.0, { cast: false });
  box(1.3, .12, .4, stoneMat, 8.2, .04, 2.32, { cast: false });
  box(.6, .52, .06, darkWood, 9.15, 1.75, 1.975, { cast: false });
  box(.5, .42, .02, shojiMat, 9.15, 1.75, 2.015, { cast: false });
  [[5.55, 2.1], [5.78, 1.75], [5.52, 1.35], [5.72, .95]].forEach(([x, z]) => {
    for (let k = 0; k < 5; k++) cyl(.085, .085, .85, 7, k % 2 ? midWood : darkWood, x, .085 + (k % 3) * .16, z, { rx: M / 2, cast: false });
  });

  /* Exterior walls, timber posts and thatched roof */
  box(9.9, .3, 6.68, stoneMat, 0, -.154, 0, { cast: false, receive: true });
  box(9.9, 2.5, .14, extPlaster, 0, 1.25, -3.25, { cast: true, receive: true });
  box(.14, 2.5, 6.6, extPlaster, -4.95, 1.25, 0, { cast: true, receive: true });
  box(.14, 2.5, 6.6, extPlaster, 4.95, 1.25, 0, { cast: true, receive: true });
  box(3.985, 2.5, .14, extPlaster, -2.9575, 1.25, 3.25, { cast: true, receive: true });
  box(3.985, 2.5, .14, extPlaster, 2.9575, 1.25, 3.25, { cast: true, receive: true });
  box(1.8, .4, .14, extPlaster, 0, 2.3, 3.25, { cast: true, receive: true });
  [-4.88, 4.88].forEach(x => [-3.2, 3.2].forEach(z => box(.2, 2.56, .2, darkWood, x, 1.28, z, { cast: false })));
  box(9.95, .16, .16, darkWood, 0, 2.44, 3.22, { cast: false });
  box(9.95, .16, .16, darkWood, 0, 2.44, -3.22, { cast: false });
  box(.16, .16, 6.28, darkWood, -4.92, 2.44, 0, { cast: false });
  box(.16, .16, 6.28, darkWood, 4.92, 2.44, 0, { cast: false });
  box(.13, 2.16, .16, darkWood, -.9, 1.08, 3.26, { cast: false });
  box(.13, 2.16, .16, darkWood, .9, 1.08, 3.26, { cast: false });
  box(2.05, .14, .18, darkWood, 0, 2.14, 3.26, { cast: false });
  /* Exterior shoji windows and timber frames */
  plane(2.6, 1.55, shojiMat, -2.8, 1.42, 3.327, { cast: false });
  plane(2.35, 1.55, shojiMat, 2.85, 1.42, 3.327, { cast: false });
  [-4.1, -1.5, 1.675, 4.025].forEach(x => box(.11, 1.78, .12, darkWood, x, 1.42, 3.34, { cast: false }));
  [-2.8, 2.85].forEach(x => { box(2.6, .11, .12, darkWood, x, 2.27, 3.34, { cast: false }); box(2.6, .11, .12, darkWood, x, .57, 3.34, { cast: false }); box(2.6, .05, .08, darkWood, x, 1.42, 3.345, { cast: false }); });
  plane(2.0, 1.5, shojiMat, -5.025, 1.42, -1.0, { ry: M / 2, cast: false });
  plane(2.0, 1.5, shojiMat, 5.025, 1.42, -1.0, { ry: -M / 2, cast: false });
  [-2.0, 0, 2.0].forEach(dz => { box(.12, 1.78, .11, darkWood, -5.035, 1.42, -1.0 + dz, { cast: false }); box(.12, 1.78, .11, darkWood, 5.035, 1.42, -1.0 + dz, { cast: false }); });
  [-5.035, 5.035].forEach(x => { box(.12, .11, 2.2, darkWood, x, 2.27, -1.0, { cast: false }); box(.12, .11, 2.2, darkWood, x, .57, -1.0, { cast: false }); });

  /* Steep thatched gable roof, ridge cap and gable infill */
  box(11.7, .34, 5.02, thatchMat, 0, 3.62, 2.14, { rx: .48, cast: true, receive: false });
  box(11.7, .34, 5.02, thatchMat, 0, 3.62, -2.14, { rx: -.48, cast: true, receive: false });
  box(11.95, .38, .95, thatchDark, 0, 4.82, 0, { cast: true });
  [-5.98, 5.98].forEach(x => rbox(.24, .5, 1.04, .05, thatchDark, x, 4.82, 0, { cast: false }));
  [-4.2, -2.1, 0, 2.1, 4.2].forEach(x => cyl(.07, .07, 1.15, 6, darkWood, x, 5.02, 0, { rx: M / 2, cast: false }));
  box(11.85, .09, .13, darkWood, 0, 2.43, 4.34, { cast: false });
  box(11.85, .09, .13, darkWood, 0, 2.43, -4.34, { cast: false });
  /* gutters along both eaves and four downpipes */
  box(11.95, .1, .16, darkWood, 0, 2.34, 4.43, { cast: false });
  box(11.95, .1, .16, darkWood, 0, 2.34, -4.43, { cast: false });
  [-5.25, 5.25].forEach(x => { cyl(.045, .045, 2.3, 6, ironMat, x, 1.17, 4.44, { cast: false }); cyl(.045, .045, 2.3, 6, ironMat, x, 1.17, -4.44, { cast: false }); });
  [-5.04, 5.04].forEach(x => {
    box(.14, .42, 5.5, extPlaster, x, 2.72, 0, { cast: false });
    box(.14, .42, 4.25, extPlaster, x, 3.15, 0, { cast: false });
    box(.14, .42, 3.0, extPlaster, x, 3.58, 0, { cast: false });
    box(.14, .42, 1.75, extPlaster, x, 4.01, 0, { cast: false });
    box(.14, .4, .7, extPlaster, x, 4.42, 0, { cast: false });
    box(.19, 2.36, .18, darkWood, x, 3.42, 0, { cast: false });
    box(.18, 1.15, .14, darkWood, x, 3.2, -1.25, { cast: false });
    box(.18, 1.15, .14, darkWood, x, 3.2, 1.25, { cast: false });
  });
  box(9.62, .08, 6.3, ceilingWood, 0, 2.55, 0, { cast: false, receive: false });
  [-2.3, -.9, .5, 1.9].forEach(z => box(9.62, .16, .18, darkWood, 0, 2.45, z, { cast: false }));
  box(.18, .16, 6.4, darkWood, -2.4, 2.45, 0, { cast: false });
  box(.18, .16, 6.4, darkWood, 1.2, 2.45, 0, { cast: false });

  /* Engawa veranda, posts and roof support */
  box(10.35, .12, 1.0, verandaWood, 0, .06, 3.82, { cast: true, receive: true });
  box(10.35, .16, .06, darkWood, 0, .03, 4.44, { cast: false });
  [-4.82, -2.4, 0, 2.4, 4.82].forEach(x => { rbox(.26, .1, .26, .02, stoneMat, x, .05, 4.34, { cast: false }); box(.14, 2.3, .14, darkWood, x, 1.25, 4.34, { cast: true }); });
  box(10.45, .16, .16, darkWood, 0, 2.4, 4.34, { cast: true });
  box(.14, 2.36, .14, darkWood, -4.82, 1.22, -3.2, { cast: true });
  box(.14, 2.36, .14, darkWood, 4.82, 1.22, -3.2, { cast: true });

  /* Interior floors */
  plane(4.2, 6.2, floorWood, -2.6, .022, 0, { rx: -M / 2, cast: false, receive: true });
  plane(5.1, 3.35, tatamiMat, 2.12, .024, -1.45, { rx: -M / 2, cast: false, receive: true });
  plane(3.22, 2.7, kitchenFloorMat, 1.12, .022, 1.8, { rx: -M / 2, cast: false, receive: true });
  /* Genkan shoe cabinet and slippers */
  rbox(.62, .78, .3, .025, cabinetWood, .52, .42, 2.94, { cast: true });
  [.2, .55].forEach(y => box(.5, .03, .03, darkWood, .52, y, 2.78, { cast: false }));
  rbox(.22, .04, .1, .015, indigo, .5, .045, 2.62, { cast: false });
  plane(1.55, 2.55, bathFloorMat, 3.85, .024, 1.75, { rx: -M / 2, cast: false, receive: true });
  plane(1.8, 1.25, genkanMat, 0, .03, 2.86, { rx: -M / 2, cast: false, receive: true });

  /* Interior partition walls and door frames */
  box(.12, 2.5, 1.25, intPlaster, -.5, 1.25, -2.525, { cast: true, receive: true });
  box(.12, 2.5, 2.6, intPlaster, -.5, 1.25, .3, { cast: true, receive: true });
  box(.12, 2.5, .65, intPlaster, -.5, 1.25, 2.825, { cast: true, receive: true });
  box(.12, .4, .9, intPlaster, -.5, 2.3, -1.45, { cast: false });
  box(.12, .4, .9, intPlaster, -.5, 2.3, 2.05, { cast: false });
  [-1.9, -1.0, 1.6, 2.5].forEach(z => box(.16, 2.12, .1, darkWood, -.5, 1.06, z, { cast: false }));
  box(2.0, 2.5, .12, intPlaster, .5, 1.25, .3, { cast: true, receive: true });
  box(2.45, 2.5, .12, intPlaster, 3.625, 1.25, .3, { cast: true, receive: true });
  box(.9, .4, .12, intPlaster, 1.95, 2.3, .3, { cast: false });
  [1.5, 2.4].forEach(x => box(.1, 2.12, .16, darkWood, x, 1.06, .3, { cast: false }));
  box(.12, 2.5, 1.04, intPlaster, 2.95, 1.25, .88, { cast: true, receive: true });
  box(.12, 2.5, .95, intPlaster, 2.95, 1.25, 2.675, { cast: true, receive: true });
  box(.12, .4, .8, intPlaster, 2.95, 2.3, 1.8, { cast: false });
  [1.4, 2.2].forEach(z => box(.16, 2.12, .1, darkWood, 2.95, 1.06, z, { cast: false }));

  /* Shoji screens on the interior faces of the back and front walls */
  plane(3.3, 1.8, shojiMat, -2.25, 1.25, -3.16, { cast: false });
  [-3.9, -2.25, -.6].forEach(x => box(.08, 1.96, .08, darkWood, x, 1.25, -3.14, { cast: false }));
  box(3.5, .09, .08, darkWood, -2.25, 2.2, -3.17, { cast: false });
  box(3.5, .1, .08, darkWood, -2.25, .33, -3.17, { cast: false });
  plane(3.1, 1.8, shojiMat, 2.55, 1.25, -3.16, { cast: false });
  [1.0, 2.55, 4.1].forEach(x => box(.08, 1.96, .08, darkWood, x, 1.25, -3.14, { cast: false }));
  box(3.3, .09, .08, darkWood, 2.55, 2.2, -3.17, { cast: false });
  box(3.3, .1, .08, darkWood, 2.55, .33, -3.17, { cast: false });
  plane(2.6, 1.55, shojiMat, -2.8, 1.42, 3.164, { ry: M, cast: false });
  plane(1.1, .8, shojiMat, 1.3, 1.65, 3.164, { ry: M, cast: false });

  /* Living room: sunken irori, hanging kettle, tansu, bench and scroll */
  rbox(1.58, .12, 1.58, .03, darkWood, -2.3, .07, -.35, { cast: false });
  rbox(1.34, .04, 1.34, .015, stoneDark, -2.3, .12, -.35, { cast: false });
  box(1.26, .045, 1.26, ashMat, -2.3, .155, -.35, { cast: false });
  box(.2, .09, .16, coalMat, -2.3, .21, -.35, { cast: false });
  box(.14, .06, .12, basic("#ff8a3d"), -2.2, .22, -.3, { cast: false });
  box(.12, .05, .1, basic("#ff9f4a"), -2.38, .22, -.42, { cast: false });
  const flames = [];
  [[-.12, .04], [.1, -.06], [.03, .12]].forEach(([dx, dz], i) => {
    const fm = basic("#e04a00", { transparent: true, opacity: .92, depthWrite: false });
    const f = cyl(0, .072, .34, 6, fm, -2.3 + dx, .37 + i * .025, -.35 + dz, { cast: false, receive: false });
    flames.push(f);
  });
  cyl(.015, .015, 1.2, 6, ironMat, -2.3, 1.84, -.35, { cast: false });
  cyl(.075, .075, .72, 8, midWood, -2.3, 1.27, -.35, { rz: M / 2, cast: false });
  cyl(.012, .012, .2, 6, ironMat, -2.3, 1.11, -.35, { cast: false });
  sphere(.18, ironMat, -2.3, 1.0, -.35, { sy: .8, seg: 14, cast: false });
  cyl(.06, .07, .035, 10, ironMat, -2.3, 1.15, -.35, { cast: false });
  cyl(.028, .028, .18, 6, ironMat, -2.13, 1.03, -.35, { rz: -.9, cast: false });
  rbox(.62, .09, .62, .06, indigo, -3.25, .065, -.2, { ry: .12, cast: false });
  rbox(.62, .09, .62, .06, ochre, -1.45, .065, -.45, { ry: -.1, cast: false });
  rbox(.58, .08, .58, .05, indigo, -2.35, .06, .75, { ry: .3, cast: false });
  rbox(1.0, .92, .55, .03, cabinetWood, -4.22, .46, -2.78, { cast: true });
  rbox(1.06, .06, .6, .02, darkWood, -4.22, .95, -2.78, { cast: false });
  [.28, .54, .8].forEach(y => box(.9, .045, .05, darkWood, -4.22, y, -2.49, { cast: false }));
  [.3, .78].forEach(dx => [.28, .54, .8].forEach(y => box(.1, .035, .04, ironMat, -4.22 + dx, y, -2.46, { cast: false })));
  rbox(.52, .42, 1.5, .03, midWood, -4.38, .23, .65, { cast: true });
  rbox(.56, .07, 1.56, .02, verandaWood, -4.38, .46, .65, { cast: false });
  /* firewood logs beside the hearth */
  [[-3.55, 1.45], [-3.42, 1.5], [-3.6, 1.62], [-3.45, 1.68], [-3.56, 1.82], [-3.42, 1.88]].forEach(([x, z], i) => cyl(.07, .07, .62, 7, i % 2 ? midWood : barkMat, x, .075 + (i % 3) * .13, z, { rx: M / 2, cast: false }));
  plane(.62, 1.25, scrollMat, -4.32, 1.72, -3.165, { cast: false });
  cyl(.14, .14, .05, 12, ironMat, -1.15, .075, .95, { cast: false });
  cyl(.08, .09, .14, 10, ceramicMat, -1.15, .16, .95, { cast: false });
  [[-.9, .9], [.92, .92]].forEach(([x, z]) => cyl(.04, .035, .07, 8, whiteMat, x - .05, .055, z, { cast: false }));

  /* Tatami room: low table, cushions, tea set and tokonoma alcove */
  rbox(1.28, .06, .78, .02, midWood, 2.3, .36, -1.35, { cast: true });
  [[1.78, -1.66], [2.82, -1.66], [1.78, -1.04], [2.82, -1.04]].forEach(([x, z]) => box(.07, .31, .07, darkWood, x, .18, z, { cast: false }));
  box(1.12, .055, .04, darkWood, 2.3, .31, -1.67, { cast: false });
  box(1.12, .055, .04, darkWood, 2.3, .31, -1.03, { cast: false });
  box(.04, .055, .6, darkWood, 1.75, .31, -1.35, { cast: false });
  box(.04, .055, .6, darkWood, 2.85, .31, -1.35, { cast: false });
  cyl(.1, .12, .16, 10, ceramicMat, 2.45, .47, -1.38, { cast: false });
  cyl(.035, .028, .06, 8, whiteMat, 2.12, .42, -1.32, { cast: false });
  cyl(.035, .028, .06, 8, whiteMat, 2.68, .42, -1.44, { cast: false });
  box(.56, .035, .36, darkWood, 2.15, .405, -1.5, { ry: .15, cast: false });
  [[1.35, -.82], [3.2, -.82], [1.35, -1.9], [3.2, -1.9]].forEach(([x, z], i) => rbox(.58, .08, .58, .05, i % 2 ? ochre : indigo, x, .055, z, { ry: i * .4, cast: false }));
  rbox(.5, .17, 2.25, .025, darkWood, 4.58, .085, -1.55, { cast: false });
  plane(2.25, 1.95, intPlaster, 4.855, 1.2, -1.55, { ry: -M / 2, cast: false });
  plane(.58, 1.28, scrollMat, 4.835, 1.52, -1.55, { ry: -M / 2, cast: false });
  cyl(.02, .02, .66, 6, darkWood, 4.835, 2.17, -1.55, { rx: M / 2, cast: false });
  cyl(.02, .02, .66, 6, darkWood, 4.835, .87, -1.55, { rx: M / 2, cast: false });
  cyl(.11, .14, .36, 12, ceramicMat, 4.58, .35, -.82, { cast: false });
  cyl(.016, .016, .72, 6, darkWood, 4.58, .82, -.84, { rx: .22, rz: -.15, cast: false });
  [[4.52, 1.14, -.72, .07, "#d98a7a"], [4.66, 1.0, -.78, .055, "#f0e3cf"], [4.55, .94, -.66, .05, "#b95a48"]].forEach(([x, y, z, r, col]) => sphere(r, mat(col, { map: textures.fabric({ base: col, rx: 1, ry: 1 }), roughness: .85 }), x, y, z, { seg: 8, cast: false }));
  box(.72, .04, .42, darkWood, 4.58, .2, -2.32, { cast: false });
  cyl(.09, .1, .16, 10, whiteMat, 4.58, .29, -2.32, { cast: false });

  /* Kitchen: counter, sink, stove, shelf, pendant and fridge */
  rbox(2.6, .82, .6, .025, cabinetWood, 1.35, .43, .72, { cast: true });
  rbox(2.68, .08, .68, .02, mat("#cfc9bd", { map: textures.stone({ photo: "stonefloor", base: "#cfc9bd", dark: "#ada79b", light: "#e4dfd5", rx: 2, ry: 1 }), roughness: .58 }), 1.35, .88, .72, { cast: false });
  box(2.5, .11, .05, darkWood, 1.35, .11, 1.03, { cast: false });
  [.38, 1.22, 2.08].forEach(x => box(.045, .72, .035, darkWood, x, .48, 1.035, { cast: false }));
  rbox(.76, .64, .03, .015, cabinetWood, .8, .5, 1.04, { cast: false });
  rbox(.78, .64, .03, .015, cabinetWood, 1.65, .5, 1.04, { cast: false });
  rbox(.5, .64, .03, .015, cabinetWood, 2.365, .5, 1.04, { cast: false });
  [.38, 1.22, 2.08].forEach(x => box(.12, .025, .04, ironMat, x + .22, .62, 1.06, { cast: false }));
  box(.62, .03, .42, steelMat, .62, .928, .72, { cast: false });
  box(.5, .022, .3, steelMat, .62, .946, .72, { cast: false });
  /* cutting board, bowl and range hood over the stove */
  rbox(.42, .028, .28, .012, midWood, 1.5, .94, .82, { ry: .25, cast: false });
  cyl(.1, .075, .07, 10, ceramicMat, 1.5, .99, .82, { cast: false });
  rbox(.76, .1, .52, .025, steelMat, 2.02, 2.16, .72, { cast: false });
  box(.2, .32, .2, steelMat, 2.02, 2.37, .6, { cast: false });
  cyl(.018, .018, .24, 6, steelMat, .62, 1.05, .57, { cast: false });
  cyl(.018, .018, .2, 6, steelMat, .62, 1.16, .65, { rx: M / 2, cast: false });
  box(.62, .03, .46, ironMat, 2.02, .935, .72, { cast: false });
  cyl(.16, .16, .18, 12, steelMat, 2.02, 1.04, .72, { cast: false });
  cyl(.166, .166, .025, 12, steelMat, 2.02, 1.14, .72, { cast: false });
  cyl(.025, .025, .04, 8, darkWood, 2.02, 1.17, .72, { cast: false });
  box(2.3, .06, .24, midWood, 1.25, 1.95, .47, { cast: false });
  [.25, 1.25, 2.25].forEach(x => box(.05, .28, .16, darkWood, x, 1.8, .45, { cast: false }));
  [.35, .68, .95, 1.55, 1.85, 2.1].forEach((x, i) => cyl(.06, .065, .11 + (i % 2) * .04, 8, i % 2 ? whiteMat : ceramicMat, x, 2.05 + (i % 2) * .01, .5, { cast: false }));
  [.5, .74].forEach((x, i) => cyl(.09, .09, .02, 12, whiteMat, x, 2.1, .46, { rx: M / 2, rz: .15 * (i ? 1 : -1), cast: false }));
  cyl(.012, .012, .5, 5, darkWood, 1.25, 2.28, 1.45, { cast: false });
  const pendantShade = mat("#f6dfb4", { map: textures.plaster({ photo: "paper", base: "#f6dfb4", seed: 7, rx: 2, ry: 1 }), emissive: "#ffd28d", emissiveIntensity: .5, roughness: .6 });
  cyl(.07, .24, .18, 12, pendantShade, 1.25, 2.0, 1.45, { cast: false });
  rbox(.6, 1.55, .6, .035, creamMat, 2.55, .8, 2.62, { cast: true });
  box(.58, .018, .02, ironMat, 2.55, 1.08, 2.312, { cast: false });
  rbox(.26, .5, .03, .012, whiteMat, 2.41, 1.38, 2.305, { cast: false });
  rbox(.26, .5, .03, .012, whiteMat, 2.41, .78, 2.305, { cast: false });
  box(.04, .3, .05, ironMat, 2.36, 1.38, 2.28, { cast: false });
  box(.04, .3, .05, ironMat, 2.36, .78, 2.28, { cast: false });

  /* Bath: hollow wooden soaking tub, tile, washing stool, mirror, towel and lamp */
  const tubWood = mat("#ffffff", { map: textures.wood({ base: "#9b744b", dark: "#6e5033", light: "#b88e61", planks: 6, rx: 2, ry: 1, seed: 26 }), roughness: .62 });
  const waterMat = mat("#6f9497", { map: textures.water({ base: "#6f9497", light: "#b8d6d7", dark: "#4b7377", rx: 2, ry: 2 }), roughness: .16, metalness: .2 });
  const towelMat = mat("#d9d2c2", { map: textures.fabric({ photo: "linen", base: "#d9d2c2", dark: "#b3ab98", light: "#f1ebde", rx: 2, ry: 2 }), roughness: .95 });
  box(.1, .68, 1.3, tubWood, 3.42, .36, 1.08, { cast: true });
  box(.1, .68, 1.3, tubWood, 4.62, .36, 1.08, { cast: true });
  box(1.1, .68, .1, tubWood, 4.02, .36, .48, { cast: true });
  box(1.1, .68, .1, tubWood, 4.02, .36, 1.68, { cast: true });
  box(1.1, .07, 1.1, tubWood, 4.02, .05, 1.08, { cast: false });
  box(1.08, .02, 1.08, waterMat, 4.02, .56, 1.08, { cast: false });
  rbox(.18, .06, 1.34, .025, darkWood, 3.42, .73, 1.08, { cast: false });
  rbox(.18, .06, 1.34, .025, darkWood, 4.62, .73, 1.08, { cast: false });
  rbox(1.06, .06, .18, .025, darkWood, 4.02, .73, .48, { cast: false });
  rbox(1.06, .06, .18, .025, darkWood, 4.02, .73, 1.68, { cast: false });
  [.17, .58].forEach(y => {
    box(1.36, .045, .045, ironMat, 4.02, y, .405, { cast: false });
    box(1.36, .045, .045, ironMat, 4.02, y, 1.755, { cast: false });
    box(.045, .045, 1.3, ironMat, 3.345, y, 1.08, { cast: false });
    box(.045, .045, 1.3, ironMat, 4.695, y, 1.08, { cast: false });
  });
  cyl(.02, .02, .3, 6, steelMat, 4.78, .86, 1.08, { rz: M / 2, cast: false });
  cyl(.018, .018, .2, 6, steelMat, 4.63, .9, 1.08, { rz: M / 2, cast: false });
  box(.04, 2.15, 2.56, bathTileMat, 4.872, 1.1, 1.72, { cast: false });
  box(1.5, 2.15, .04, bathTileMat, 3.85, 1.1, 3.165, { cast: false });
  box(.04, 2.15, 1.0, bathTileMat, 3.025, 1.1, .9, { cast: false });
  box(.04, 2.15, .9, bathTileMat, 3.025, 1.1, 2.65, { cast: false });
  rbox(.46, .07, .34, .02, verandaWood, 3.3, .18, 2.02, { cast: false });
  [[3.13, 1.9], [3.47, 1.9], [3.13, 2.14], [3.47, 2.14]].forEach(([x, z]) => box(.055, .14, .055, midWood, x, .085, z, { cast: false }));
  cyl(.16, .13, .22, 10, midWood, 3.35, .32, 2.48, { cast: false });
  cyl(.01, .01, .32, 6, mat("#c9b17b", { map: textures.wood({ photo: "bamboo", base: "#c9b17b", dark: "#96834f", light: "#e0cd96", rx: 1, ry: 1 }), roughness: .8 }), 3.48, .48, 2.48, { rx: .4, cast: false });
  rbox(.56, .76, .04, .02, mat("#a8b6b9", { map: textures.stone({ photo: "metal", base: "#a8b6b9", dark: "#7f8c8f", light: "#d3dfe1", rx: 1, ry: 1 }), roughness: .12, metalness: .65 }), 4.83, 1.5, 1.95, { cast: false });
  [-.33, .33].forEach(dz => box(.06, .86, .07, darkWood, 4.82, 1.5, 1.95 + dz, { cast: false }));
  [.88, 2.12].forEach(yy => box(.06, .07, .74, darkWood, 4.82, yy, 1.95, { cast: false }));
  rbox(.5, .1, .1, .02, mat("#f4e3c4", { map: textures.plaster({ photo: "paper", base: "#f4e3c4", seed: 9, rx: 1, ry: 1 }), emissive: "#ffd9a6", emissiveIntensity: .55, roughness: .7 }), 3.85, 2.06, 3.11, { cast: false });
  box(.5, .04, .04, darkWood, 4.15, 1.24, 3.1, { cast: false });
  rbox(.32, .46, .04, .015, towelMat, 4.15, 1.0, 3.08, { cast: false });
  rbox(.6, .03, .42, .012, towelMat, 4.05, .045, 2.55, { cast: false });
  box(.6, .05, .18, midWood, 4.55, 1.2, 2.64, { cast: false });
  cyl(.04, .04, .16, 8, whiteMat, 4.4, 1.3, 2.64, { cast: false });
  cyl(.045, .045, .13, 8, ceramicMat, 4.58, 1.28, 2.64, { cast: false });

  /* Warm interior lights and the stone lantern outside */
  const hearthLight = light.point("#ffb067", .95, -2.3, .92, -.35, { distance: 6.5, decay: 1.4 });
  light.point("#ffe0ad", .72, 1.25, 1.85, 1.45, { distance: 6, decay: 1.4 });
  light.point("#ffd9a6", .55, 3.85, 2.0, 1.7, { distance: 4.5, decay: 1.4 });
  const lanternLight = light.point("#ffd08a", .42, lanternX, 1.38, lanternZ, { distance: 4.5, decay: 1.5 });

  /* Subtle flame and lantern motion only */
  ctx.onFrame(now => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      f.scale.y = 1 + Math.sin(t * 4.2 + i * 2.1) * .14;
      f.scale.x = f.scale.z = 1 + Math.sin(t * 5.1 + i) * .06;
      f.material.opacity = .68 + Math.sin(t * 4.5 + i * 1.7) * .14;
      f.rotation.y = t * .6 + i;
    }
  });

  return {
    fov: 60,
    shots: [
      {
        key: "Arrival", title: "Thatched house by the shrine path",
        text: "This Tenkawa house sits beside an old shrine path, under a thick thatched roof with cedar forest behind.",
        eye: V(-6.6, 1.85, 10.4), look: V(0.2, 2.25, 1.0), hold: 3.4
      },
      {
        key: "Hearth", title: "Sunken irori at the centre",
        text: "A sunken irori hearth warms the living room, with an iron kettle hanging over the ash and a soft amber glow.",
        eye: V(-3.95, 1.62, 2.05), look: V(-2.2, 0.62, -.35), hold: 3.2, travel: 5.4,
        via: [V(-3.6, 1.82, 9.0), V(0.2, 1.78, 7.6), V(0.5, 1.73, 6.2), V(0.05, 1.69, 4.6), V(0.0, 1.66, 3.3), V(0.0, 1.64, 2.4), V(-0.95, 1.63, 2.1), V(-2.6, 1.63, 1.35)],
        lookVia: [V(0.2, 2.0, 3.0), V(-1.6, 1.1, 0.2)]
      },
      {
        key: "Tatami", title: "Tatami room and alcove",
        text: "Beyond the sliding doors, a tatami room holds a low table, cushions and a small alcove with a hanging scroll.",
        eye: V(0.4, 1.6, -2.3), look: V(2.9, 0.85, -1.55), hold: 3.2, travel: 4.8,
        via: [V(-3.45, 1.64, 1.35), V(-2.05, 1.63, 0.55), V(-1.3, 1.62, -0.4), V(-0.78, 1.6, -1.45), V(-0.05, 1.6, -1.72)],
        lookVia: [V(-2.4, 1.2, 0.0), V(0.2, 0.95, -1.5)]
      },
      {
        key: "Kitchen", title: "A compact rebuilt kitchen",
        text: "The kitchen pairs a timber counter and deep sink with pale tile, open shelves and a warm pendant light over the worktop.",
        eye: V(0.45, 1.62, 2.55), look: V(1.95, 0.95, 0.85), hold: 3.0, travel: 4.8,
        via: [V(0.75, 1.62, -1.6), V(1.45, 1.62, -0.8), V(1.95, 1.62, 0.45), V(1.4, 1.62, 1.85), V(0.55, 1.62, 2.45)]
      },
      {
        key: "Bath", title: "Wooden soaking tub and tile",
        text: "A compact bath behind a sliding door offers a wooden soaking tub, tiled walls, a low washing stool and a warm lamp.",
        eye: V(3.85, 1.62, 2.58), look: V(3.95, 0.88, 1.15), hold: 3.1, travel: 4.4,
        via: [V(1.3, 1.62, 2.35), V(2.45, 1.62, 1.95), V(3.15, 1.62, 1.82), V(3.5, 1.62, 2.1)]
      },
      {
        key: "Garden", title: "Engawa facing the moss garden",
        text: "From the engawa, a moss garden and stone lantern sit beside the shrine path, framed by cedars and soft morning light.",
        eye: V(-1.35, 1.65, 3.88), look: V(2.25, 0.78, 6.3), hold: 3.4, travel: 4.8,
        via: [V(3.15, 1.62, 2.02), V(2.35, 1.62, 1.9), V(0.85, 1.62, 2.45), V(0.05, 1.63, 2.9), V(0.0, 1.64, 3.7), V(-0.75, 1.65, 3.86)]
      }
    ]
  };
};
