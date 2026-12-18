/* Iga, Mie — sample thatched farmhouse (112 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["iga"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const P = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and soft spring light over the Iga hills */
  sky("#8fb7d2", "#d8e4dc", "#eee6d1", { fog: "#d8e2d8", fogNear: 24, fogFar: 105 });
  light.hemi("#d6e8f4", "#5d6a4a", 0.58);
  light.dir("#ffe8c2", 2.05, -9, 11, 8, { tx: 0, ty: 0.8, tz: 0.5, size: 16, map: 1024 });

  /* Palette and surfaces */
  const extPlaster = mat("#f0e8d6", { map: textures.plaster({ base: "#f0e8d6", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const inPlaster = mat("#e9e0cc", { map: textures.plaster({ base: "#e9e0cc", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const darkWood = mat("#4c3929", { map: textures.wood({ base: "#4c3929", dark: "#2f2318", light: "#6a533d", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#866242", { map: textures.wood({ base: "#866242", dark: "#61452f", light: "#a27c57", planks: 5, rx: 2, ry: 1 }), roughness: .76 });
  const lightWood = mat("#b28b5d", { map: textures.wood({ base: "#b28b5d", dark: "#8c6a44", light: "#c9a477", planks: 6, rx: 3, ry: 2, seed: 12 }), roughness: .72 });
  const plankFloor = mat("#a57f54", { map: textures.wood({ photo: "oakfloor", base: "#a57f54", dark: "#80603d", light: "#c09a6d", planks: 8, rx: 4, ry: 4, seed: 5 }), roughness: .68 });
  const thatchMat = mat("#b4935c", { map: textures.thatch({ base: "#a88650", dark: "#73572f", light: "#c9a76c", rx: 6, ry: 3, seed: 17 }), roughness: .98 });
  const ridgeMat = mat("#5d4729", { map: textures.thatch({ base: "#5d4729", dark: "#3a2c1a", light: "#7a6038", rx: 6, ry: 1 }), roughness: .88 });
  const stoneMat = mat("#8d8a80", { map: textures.stone({ base: "#8d8a80", dark: "#625f57", light: "#aeaa9e", rx: 2, ry: 2 }), roughness: .94 });
  const mossRock = mat("#8d8a80", { map: textures.gravel({ photo: "mossyrock", base: "#8d8a80", dark: "#625f57", light: "#aeaa9e", rx: 2, ry: 2 }), roughness: .94 });
  const grassMat = mat("#6b884c", { map: textures.grass({ base: "#6b884c", dark: "#486235", light: "#8aa25e", rx: 8, ry: 6 }), roughness: .96 });
  const mossMat = mat("#587341", { map: textures.grass({ base: "#587341", dark: "#3b5630", light: "#748d54", rx: 4, ry: 4, seed: 21 }), roughness: .97 });
  const gravelMat = mat("#bdb7a6", { map: textures.gravel({ base: "#bdb7a6", dark: "#938d7e", light: "#d9d3c4", rx: 4, ry: 2 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b0aa77", dark: "#73704b", rx: 2, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6efdd", frame: "#4c3929" }), roughness: .92, emissive: "#fff0d4", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e0", { transparent: true, opacity: .30, roughness: .15, side: "double", depthWrite: false });
  const frostedMat = mat("#e6f0ee", { transparent: true, opacity: .72, roughness: .4, emissive: "#e8f4f2", emissiveIntensity: .22, side: "double", depthWrite: false });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#d4cab4", dark: "#a3967b", light: "#efe7d4", rx: 4, ry: 3 }), roughness: .52 });
  const bathFloorMat = mat("#cfc8b8", { map: textures.stone({ photo: "stonefloor", base: "#cfc8b8", dark: "#a9a292", light: "#e6dfcf", rx: 2, ry: 2 }), roughness: .7 });
  const kitchenFloorMat = mat("#c5b598", { map: textures.stone({ photo: "stonefloor", base: "#c5b598", dark: "#9e9078", light: "#ddd0b6", rx: 2, ry: 2 }), roughness: .74 });
  const ink = mat("#2b2d2f", { map: textures.stone({ photo: "metal", base: "#2b2d2f", dark: "#1c1e20", light: "#44474a", rx: 2, ry: 2 }), roughness: .45, metalness: .55 });
  const iron = mat("#3b3d3f", { map: textures.stone({ photo: "metal", base: "#3b3d3f", dark: "#26282a", light: "#55585b", rx: 2, ry: 2 }), roughness: .42, metalness: .6 });
  const copper = mat("#9c6a3f", { map: textures.stone({ photo: "metal", base: "#9c6a3f", dark: "#6f4a2a", light: "#c08a58", rx: 2, ry: 2 }), roughness: .36, metalness: .62 });
  const white = mat("#f1ede2", { map: textures.plaster({ base: "#f1ede2", rx: 1, ry: 1 }), roughness: .6 });
  const ceramic = mat("#445a52", { map: textures.stone({ photo: "stonefloor", base: "#445a52", dark: "#2f4039", light: "#5c756b", rx: 1, ry: 1 }), roughness: .34 });
  const indigo = mat("#34465d", { map: textures.fabric({ base: "#34465d", dark: "#243247", light: "#4d617e", rx: 2, ry: 2 }), roughness: .93 });
  const rust = mat("#a64a32", { map: textures.fabric({ base: "#a64a32", dark: "#7a3322", light: "#c46a50", rx: 2, ry: 2 }), roughness: .9 });
  const bamboo = mat("#b59a64", { map: textures.wood({ photo: "bamboo", base: "#b59a64", dark: "#8c7446", light: "#d0b77f", rx: 2, ry: 2 }), roughness: .82 });
  const barkMat = mat("#5b4630", { map: textures.wood({ photo: "bark", base: "#5b4630", dark: "#3a2c1e", light: "#7d6446", rx: 2, ry: 1 }), roughness: .9 });
  const waterMat = mat("#6f9896", { map: textures.water({ base: "#3f6f70", light: "#8fb8b4", dark: "#2a4f52", rx: 2, ry: 2 }), roughness: .15, metalness: .18 });
  const leafGreen = [
    mat("#3c6144", { map: textures.grass({ base: "#3c6144", dark: "#28452f", light: "#557d5c", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#4b704e", { map: textures.grass({ base: "#4b704e", dark: "#335237", light: "#648a67", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#5b7c50", { map: textures.grass({ base: "#5b7c50", dark: "#405c38", light: "#76986a", rx: 2, ry: 2 }), roughness: .95 })
  ];

  const ET = .15, WH = 2.72;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function cedar(x, z, h, shade) {
    cyl(.08, .12, h * .48, 7, barkMat, x, h * .24, z, { cast: false, receive: false });
    const m = leafGreen[shade % 3];
    for (let k = 0; k < 4; k++) {
      const rr = h * .19 * (1 - k * .2), ch = h * (.28 - k * .03), yy = h * (.44 + k * .15);
      cyl(0, rr, ch, 9, m, x + (k % 2 ? .05 : -.05), yy, z, { cast: false, receive: false });
    }
    cyl(.02, h * .045, h * .16, 9, m, x, h * .9, z, { cast: false, receive: false });
  }

  /* ---------- ground, lane, garden and hills ---------- */
  plane(90, 90, grassMat, 0, -.03, 0, { rx: -P / 2, cast: false });
  plane(90, 3.4, gravelMat, 0, .008, 10.5, { rx: -P / 2, cast: false });
  box(90, .14, .22, stoneMat, 0, -.02, 8.75, { cast: false });
  plane(13.2, 3.9, mossMat, 0.6, .006, 5.35, { rx: -P / 2, cast: false });
  /* low walled garden with an open gate */
  const GWZ = 7.0, GWX = 7.2;
  [[-6.0, 1.5], [2.7, 7.2]].forEach(([a, b]) => {
    wallX(a, b, GWZ, 0, 1.14, .16);
    box(b - a + .12, .12, .34, ridgeMat, (a + b) / 2, 1.2, GWZ, { cast: false });
  });
  wallZ(-1.8, GWZ, -6.0, 0, 1.14, .16); box(.34, .12, 8.92, ridgeMat, -6.0, 1.2, 2.6, { cast: false });
  wallZ(-1.8, GWZ, GWX, 0, 1.14, .16); box(.34, .12, 8.92, ridgeMat, GWX, 1.2, 2.6, { cast: false });
  box(.2, 1.65, .2, darkWood, 1.5, .825, GWZ);
  box(.2, 1.65, .2, darkWood, 2.7, .825, GWZ);
  box(1.7, .14, .34, thatchMat, 2.1, 1.84, GWZ, { cast: false });
  box(1.2, 1.35, .07, darkWood, 2.75, .68, GWZ + .02);
  /* stepping stones from gate to engawa */
  [[2.15, 6.5], [2.0, 5.95], [1.82, 5.4], [1.62, 4.9], [1.45, 4.55]].forEach(([x, z], i) => {
    cyl(.34 - i * .015, .38 - i * .015, .07, 12, mossRock, x, .03, z, { cast: false });
  });
  /* garden stone lantern with an open firebox */
  cyl(.28, .34, .16, 10, mossRock, 4.1, .08, 5.5, { cast: false });
  cyl(.1, .13, .95, 8, mossRock, 4.1, .62, 5.5, { cast: false });
  box(.52, .1, .52, mossRock, 4.1, 1.14, 5.5, { cast: false });
  [[-.165, -.165], [.165, -.165], [-.165, .165], [.165, .165]].forEach(([dx, dz]) => box(.07, .38, .07, mossRock, 4.1 + dx, 1.38, 5.5 + dz, { cast: false }));
  box(.24, .3, .24, basic("#ffe6af"), 4.1, 1.38, 5.5, { cast: false });
  box(.46, .06, .46, mossRock, 4.1, 1.6, 5.5, { cast: false });
  cyl(0, .48, .3, 4, mossRock, 4.1, 1.72, 5.5, { ry: P / 4, cast: false });
  sphere(.08, mossRock, 4.1, 1.9, 5.5, { cast: false });
  /* tsukubai basin, bamboo spout and ladle */
  cyl(.36, .42, .32, 12, mossRock, -1.3, .17, 5.75, { cast: false });
  cyl(.28, .28, .05, 12, waterMat, -1.3, .31, 5.75, { cast: false });
  cyl(.035, .045, 1.05, 8, bamboo, -1.9, .52, 5.55, { rz: -.28, cast: false });
  cyl(.012, .012, .42, 6, bamboo, -1.24, .42, 5.62, { rx: .35, rz: .22, cast: false });
  cyl(.04, .035, .055, 8, bamboo, -1.08, .43, 5.56, { cast: false });
  sphere(.2, mossMat, -1.92, .06, 5.9, { sy: .45, cast: false });
  sphere(.14, mossRock, -1.62, .05, 6.02, { sy: .6, cast: false });
  sphere(.11, mossRock, -0.92, .04, 5.98, { sy: .65, cast: false });
  /* garden trees, shrubs and backyard cedars */
  const swayLeaves = [];
  function shrub(x, z, r, m, i) {
    const s = sphere(r, m || leafGreen[i % 3], x, r * .68, z, { sx: 1.18, sy: .86, sz: 1.0, seg: 10, cast: false });
    swayLeaves.push({ m: s, x, y: r * .68, z, ph: i * 1.3, amp: .035 });
  }
  [[-5.1, 5.7, .62], [-4.45, 6.15, .46], [-0.55, 6.3, .5], [5.7, 5.9, .58], [6.45, 4.7, .48], [6.35, 1.1, .56], [-5.35, 1.9, .52], [4.85, 6.35, .42]].forEach(([x, z, r], i) => shrub(x, z, r, leafGreen[i % 3], i));
  /* Japanese maple in the garden */
  cyl(.12, .17, 2.3, 8, barkMat, -4.15, 1.15, 5.75);
  [[1.25, .35, .55, 0], [-.9, .2, .48, -0.6], [.3, .55, -.35, 0.5], [-.25, .9, .1, 0.15], [.85, .82, -.2, -0.45]].forEach(([dx, dy, dz, rz], i) => {
    cyl(.04, .075, 1.5, 6, barkMat, -4.15 + dx * .7, 2.0 + dy * .65, 5.75 + dz * .7, { rz, ry: i * 1.5 });
  });
  const mapleLeaf = ["#a9422f", "#c16a35", "#b98338"].map(c => mat(c, { map: textures.grass({ photo: false, base: c, dark: "#7a3322", light: "#e0a05a", rx: 1, ry: 1 }), roughness: .95 }));
  for (let i = 0; i < 16; i++) {
    const a = i * 2.399, rr = .35 + (i % 5) * .26;
    const x = -4.15 + Math.cos(a) * rr * 1.12, y = 2.85 + (i % 4) * .28 + Math.sin(i * 1.7) * .18, z = 5.75 + Math.sin(a) * rr * .85;
    const leaf = sphere(.62 + (i % 3) * .09, mapleLeaf[i % 3], x, y, z, { sx: 1.15, sy: .72, sz: 1.0, seg: 10, cast: false });
    swayLeaves.push({ m: leaf, x, y, z, ph: i * .77, amp: .028 });
  }
  /* background hill shapes and cedars */
  const hillA = mat("#4c7457", { map: textures.grass({ base: "#4c7457", dark: "#35573d", light: "#678f72", rx: 6, ry: 3 }), roughness: .96 });
  const hillB = mat("#587f61", { map: textures.grass({ base: "#587f61", dark: "#3f6347", light: "#749b7c", rx: 6, ry: 3 }), roughness: .96 });
  sphere(22, hillA, -22, 3.4, -36, { sx: 1.3, sy: .4, sz: .8, seg: 22, cast: false, receive: false });
  sphere(24, hillB, 10, 4.0, -42, { sx: 1.25, sy: .42, sz: .82, seg: 22, cast: false, receive: false });
  sphere(20, mat("#628867", { map: textures.grass({ base: "#628867", dark: "#486b4e", light: "#7ea283", rx: 6, ry: 3 }), roughness: .96 }), 32, 3.2, -32, { sx: 1.15, sy: .4, sz: .78, seg: 22, cast: false, receive: false });
  [[-10, -8, 6.2, 0], [-12, -3, 5.4, 1], [-9.5, 2.5, 5.8, 2], [9.6, -6, 6.5, 1], [11.5, -1.5, 5.6, 0], [10.8, 3.2, 5.2, 2], [-13, 5.5, 4.8, 0], [12.6, 7.5, 5.4, 1], [-8.5, -12, 6.8, 2], [5.5, -13, 6.4, 0]].forEach(([x, z, h, s]) => cedar(x, z, h, s));

  /* ---------- exterior walls with openings ---------- */
  box(10.5, .42, 6.9, stoneMat, 0, -.21, -.2, { cast: false });
  /* north wall z = -3.4 */
  wallX(-5.0, -3.95, -3.4, 0, WH, ET);
  wallX(-3.95, -2.55, -3.4, 0, 1.0, ET);
  wallX(-3.95, -2.55, -3.4, 2.05, WH, ET);
  wallX(-2.55, 0.6, -3.4, 0, WH, ET);
  wallX(0.6, 1.9, -3.4, 0, 1.05, ET);
  wallX(0.6, 1.9, -3.4, 2.05, WH, ET);
  wallX(1.9, 5.0, -3.4, 0, WH, ET);
  /* south wall z = 3.0: living shoji, tatami shoji, dining glass doors */
  wallX(-5.0, -4.3, 3.0, 0, WH, ET);
  wallX(-4.3, -1.35, 3.0, 2.2, WH, ET);
  wallX(-1.35, -0.85, 3.0, 0, WH, ET);
  wallX(-0.85, 1.95, 3.0, 2.2, WH, ET);
  wallX(1.95, 2.9, 3.0, 0, WH, ET);
  wallX(2.9, 4.4, 3.0, 2.2, WH, ET);
  wallX(4.4, 5.0, 3.0, 0, WH, ET);
  /* west wall x = -5.0 */
  wallZ(-3.4, -1.5, -5.0, 0, WH, ET);
  wallZ(-1.5, -0.3, -5.0, 0, 1.0, ET);
  wallZ(-1.5, -0.3, -5.0, 2.0, WH, ET);
  wallZ(-0.3, 3.0, -5.0, 0, WH, ET);
  /* east wall x = 5.0 */
  wallZ(-3.4, -2.4, 5.0, 0, WH, ET);
  wallZ(-2.4, -1.5, 5.0, 0, 1.15, ET);
  wallZ(-2.4, -1.5, 5.0, 1.95, WH, ET);
  wallZ(-1.5, 1.0, 5.0, 0, WH, ET);
  wallZ(1.0, 2.3, 5.0, 0, .95, ET);
  wallZ(1.0, 2.3, 5.0, 2.05, WH, ET);
  wallZ(2.3, 3.0, 5.0, 0, WH, ET);
  /* corner and wall posts, beams and sills */
  [[-5.0, -3.4], [5.0, -3.4], [-5.0, 3.0], [5.0, 3.0], [-1.35, 3.0], [-0.85, 3.0], [1.95, 3.0], [2.9, 3.0], [4.4, 3.0], [-3.95, -3.4], [-2.55, -3.4], [0.6, -3.4], [1.9, -3.4], [-5.0, -1.5], [-5.0, -0.3], [5.0, -2.4], [5.0, -1.5], [5.0, 1.0], [5.0, 2.3]].forEach(([x, z]) => box(.2, WH + .05, .2, darkWood, x, WH / 2, z));
  box(10.32, .17, .15, darkWood, 0, WH - .05, -3.44);
  box(10.32, .17, .15, darkWood, 0, WH - .05, 3.04);
  box(.15, .17, 6.5, darkWood, -5.04, WH - .05, -.2);
  box(.15, .17, 6.5, darkWood, 5.04, WH - .05, -.2);
  box(10.1, .13, .13, darkWood, 0, 2.2, 3.02);
  box(10.1, .13, .13, darkWood, 0, 1.02, -3.42);
  /* lower timber cladding on solid exterior wall bands */
  box(1.05, .78, .04, midWood, -4.47, .55, -3.33);
  box(3.15, .78, .04, midWood, -0.97, .55, -3.33);
  box(1.55, .78, .04, midWood, 3.45, .55, -3.33);
  box(.04, .78, 2.9, midWood, -4.92, .55, -1.95);
  box(.04, .78, 1.7, midWood, 4.92, .55, -2.6);
  box(.04, .78, 2.7, midWood, 4.92, .55, 2.55);
  box(.04, .78, 3.2, midWood, -4.92, .55, 1.4);
  /* shoji and glazing in openings */
  [-4.07, -3.47, -2.87, -2.27].forEach(x => plane(.58, 2.02, shojiMat, x, 1.11, 3.0));
  [-0.55, 0.05, 1.25].forEach(x => plane(.56, 2.02, shojiMat, x, 1.11, 3.0));
  box(2.08, .09, .13, darkWood, 1.42, 2.15, 3.03);
  plane(1.22, .94, shojiMat, -3.25, 1.52, -3.4);
  box(1.4, .08, .12, darkWood, -3.25, 2.04, -3.38);
  box(1.4, .08, .12, darkWood, -3.25, 1.0, -3.38);
  plane(1.26, .94, shojiMat, 1.25, 1.55, -3.4);
  box(1.42, .08, .12, darkWood, 1.25, 2.04, -3.38);
  box(1.42, .08, .12, darkWood, 1.25, 1.06, -3.38);
  plane(1.12, .94, shojiMat, -5.0, 1.5, -0.9, { ry: P / 2 });
  box(.12, .08, 1.22, darkWood, -4.98, 1.98, -0.9);
  box(.12, .08, 1.22, darkWood, -4.98, 1.02, -0.9);
  plane(.84, .74, frostedMat, 5.0, 1.55, -1.95, { ry: -P / 2 });
  box(.12, .08, .98, darkWood, 4.98, 1.94, -1.95);
  box(.12, .08, .98, darkWood, 4.98, 1.16, -1.95);
  plane(1.22, 1.02, glassMat, 5.0, 1.5, 1.65, { ry: -P / 2 });
  [1.06, 1.65, 2.24].forEach(z => box(.08, 1.04, .07, darkWood, 4.97, 1.5, z));
  box(.08, .08, 1.36, darkWood, 4.97, 2.04, 1.65);
  box(.08, .08, 1.36, darkWood, 4.97, .96, 1.65);
  /* glazed sliding doors to the dining nook (two framed panels on separate tracks) */
  function glazedDoor(cx, cz) {
    box(.07, 2.02, .05, darkWood, cx - .315, 1.11, cz);
    box(.07, 2.02, .05, darkWood, cx + .315, 1.11, cz);
    box(.56, .1, .05, darkWood, cx, 2.07, cz);
    box(.56, .14, .05, darkWood, cx, .17, cz);
    box(.56, .05, .05, darkWood, cx, 1.1, cz, { cast: false });
    plane(.56, 1.76, glassMat, cx, 1.13, cz, { cast: false });
  }
  glazedDoor(3.33, 2.992);
  glazedDoor(4.05, 3.008);

  /* ---------- engawa, steps and lean-to roof ---------- */
  box(10.3, .12, 1.45, midWood, 0, .03, 3.68);
  [-4.8, -1.65, 1.55, 4.7].forEach(x => {
    cyl(.065, .075, 2.3, 8, darkWood, x, 1.15, 4.33);
    box(.28, .12, .28, stoneMat, x, .04, 4.33, { cast: false });
  });
  box(10.5, .12, .12, darkWood, 0, 2.28, 4.34);
  box(10.7, .16, 1.85, thatchMat, 0, 2.47, 3.78, { rx: .24 });
  box(10.3, .05, 1.68, lightWood, 0, 2.35, 3.75, { rx: .24, cast: false });
  box(10.25, .09, .1, darkWood, 0, .09, 4.38);
  box(1.5, .14, .75, stoneMat, -0.6, .03, 4.62, { cast: false });
  box(1.9, .1, .5, stoneMat, -0.6, -.01, 5.02, { cast: false });

  /* ---------- main thatched gable roof ---------- */
  box(11.25, .28, 4.72, thatchMat, 0, 3.72, 2.0, { rx: .40 });
  box(11.25, .28, 4.72, thatchMat, 0, 3.72, -2.2, { rx: -.40 });
  box(11.35, .12, .9, thatchMat, 0, 4.66, -0.1);
  cyl(.25, .25, 11.55, 10, ridgeMat, 0, 4.7, -0.1, { rz: P / 2 });
  [4.15, 3.35, 2.55].forEach((y, i) => {
    box(11.3, .07, .09, bamboo, 0, y, 0.62 - i * .62, { rx: .40 });
    box(11.3, .07, .09, bamboo, 0, y, -0.82 + i * .62, { rx: -.40 });
  });
  [-5.62, -3.3, -0.85, 1.55, 4.0, 5.62].forEach(x => cyl(.07, .07, .64, 8, ridgeMat, x, 4.88, -0.1, { rz: P / 2 }));
  /* ridge end caps, saddle blocks, eave rafters and rain gutter */
  [-5.78, 5.78].forEach(x => cyl(.28, .28, .14, 10, ridgeMat, x, 4.7, -0.1, { rz: P / 2 }));
  [-3.3, 0, 3.3].forEach(x => box(.18, .12, 1.0, ridgeMat, x, 4.9, -0.1, { cast: false }));
  [-4.6, -3.4, -2.2, -1.0, 0.2, 1.4, 2.6, 3.8, 4.7].forEach(x => {
    box(.09, .1, .8, darkWood, x, 2.7, 4.0, { rx: .40, cast: false });
    box(.09, .1, .8, darkWood, x, 2.7, -4.2, { rx: -.40, cast: false });
  });
  box(10.6, .09, .12, iron, 0, 2.2, 4.72, { cast: false });
  cyl(.045, .045, 2.2, 8, iron, 4.9, 1.1, 4.72, { cast: false });
  cyl(.045, .045, .3, 8, iron, 4.78, 2.16, 4.72, { rz: P / 2, cast: false });
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.55, 0); gableShape.lineTo(3.55, 0); gableShape.lineTo(0, 1.7); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#f0e8d6", { side: "double", map: textures.plaster({ base: "#f0e8d6", seed: 7 }) });
  [-5.02, 5.02].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 2.7, -0.1); g.rotation.y = P / 2; g.castShadow = true; g.receiveShadow = true; ctx.add(g);
  });
  box(.2, .22, 6.5, darkWood, -5.04, 4.5, -0.1, { cast: false });
  box(.2, .22, 6.5, darkWood, 5.04, 4.5, -0.1, { cast: false });

  /* ---------- floors and interior partitions ---------- */
  plane(3.75, 6.25, plankFloor, -3.0, .012, -0.16, { rx: -P / 2 });
  plane(3.45, 3.5, kitchenFloorMat, 0.7, .012, -1.58, { rx: -P / 2 });
  plane(3.45, 2.6, tatamiMat, 0.7, .024, 1.66, { rx: -P / 2 });
  plane(2.4, 3.35, lightWood, 3.72, .012, 1.15, { rx: -P / 2 });
  plane(2.4, 2.85, bathFloorMat, 3.72, .02, -1.98, { rx: -P / 2 });
  /* living / tatami partition x = -1.1 with fusuma doorway */
  wallZ(0.3, 1.4, -1.1, 0, WH, .12, inPlaster);
  wallZ(1.4, 2.4, -1.1, 2.1, WH, .12, inPlaster);
  wallZ(2.4, 3.0, -1.1, 0, WH, .12, inPlaster);
  box(.16, 2.12, .1, darkWood, -1.1, 1.06, 1.4);
  box(.16, 2.12, .1, darkWood, -1.1, 1.06, 2.4);
  box(.16, .1, 1.1, darkWood, -1.1, 2.1, 1.9);
  /* kitchen / tatami partition z = 0.3 with doorway x = 0.1..1.1 */
  wallX(-1.1, 0.1, 0.3, 0, WH, .12, inPlaster);
  wallX(0.1, 1.1, 0.3, 2.1, WH, .12, inPlaster);
  wallX(1.1, 2.5, 0.3, 0, WH, .12, inPlaster);
  box(.08, 2.12, .16, darkWood, 0.1, 1.06, 0.3);
  box(.08, 2.12, .16, darkWood, 1.1, 1.06, 0.3);
  box(1.1, .1, .16, darkWood, 0.6, 2.1, 0.3);
  /* bath / kitchen wall x = 2.5, bath door z = -1.3..-0.5 */
  wallZ(-3.4, -1.3, 2.5, 0, WH, .12, inPlaster);
  wallZ(-1.3, -0.5, 2.5, 2.05, WH, .12, inPlaster);
  box(.16, 2.07, .1, darkWood, 2.5, 1.035, -1.3);
  box(.16, 2.07, .1, darkWood, 2.5, 1.035, -0.5);
  box(.16, .1, .9, darkWood, 2.5, 2.05, -0.9);
  /* tatami / dining partition x = 2.5 with opening z = 1.4..2.3 */
  wallZ(0.3, 1.4, 2.5, 0, WH, .12, inPlaster);
  wallZ(1.4, 2.3, 2.5, 2.1, WH, .12, inPlaster);
  wallZ(2.3, 3.0, 2.5, 0, WH, .12, inPlaster);
  box(.16, 2.12, .1, darkWood, 2.5, 1.06, 1.4);
  box(.16, 2.12, .1, darkWood, 2.5, 1.06, 2.3);
  box(.16, .1, 1.0, darkWood, 2.5, 2.1, 1.85);
  /* exposed ceiling and roof beams */
  [-3.5, -1.1, 1.2, 3.4].forEach(x => box(.17, .2, 6.65, darkWood, x, 2.58, -.2));
  box(10.2, .18, .2, darkWood, 0, 2.6, 0.3);
  box(10.4, .22, .22, darkWood, 0, 4.4, -0.1);
  [-4.2, -3.1, -2.0, -0.9, 0.2, 1.3, 2.4, 3.5, 4.2].forEach(x => {
    box(.1, .14, 4.4, darkWood, x, 3.62, 1.95, { rx: .40, cast: false });
    box(.1, .14, 4.4, darkWood, x, 3.62, -2.15, { rx: -.40, cast: false });
  });

  /* ---------- living room: sunken irori, tansu and scroll ---------- */
  rbox(1.48, .09, 1.48, .03, darkWood, -3.1, .045, -0.3);
  box(1.14, .05, 1.14, mat("#b6ab98", { map: textures.gravel({ photo: "ash", base: "#b6ab98", dark: "#8a8172", light: "#d2c9b8", rx: 2, ry: 2 }), roughness: .96 }), -3.1, .085, -0.3, { cast: false });
  const charcoalMat = mat("#3a342c", { map: textures.gravel({ photo: "ash", base: "#3a342c", dark: "#1f1b16", light: "#5a5145", rx: 1, ry: 1 }), roughness: .95 });
  [[-3.32, -.08, .18], [-2.95, -.42, .14], [-2.88, .1, .16], [-3.22, .28, .13], [-3.08, -.22, .2]].forEach(([x, z, w], i) => {
    box(w, .09, w * .8, i % 2 ? ink : charcoalMat, x, .14, z, { ry: i * .7, cast: false });
  });
  const logMat = barkMat;
  cyl(.07, .08, .98, 8, logMat, -3.1, .16, -0.3, { rz: P / 2, ry: .3 });
  cyl(.065, .075, .86, 8, logMat, -3.05, .2, -0.2, { rz: P / 2, ry: -0.55 });
  const flames = [];
  [[-3.18, .13], [-3.04, -.28], [-2.99, .06], [-3.2, -.4]].forEach(([x, z], i) => {
    const fm = basic(i % 2 ? "#ffb24e" : "#ff8d32", { transparent: true, opacity: .8 });
    const f = cyl(0, .075, .3, 6, fm, x, .3, z, { cast: false, receive: false });
    flames.push({ m: f, ph: i * 1.7 });
    box(.12, .06, .12, basic("#ffc768"), x, .13, z, { cast: false, receive: false });
  });
  /* jizaikagi pot hook and iron kettle */
  cyl(.035, .035, 1.25, 8, bamboo, -3.1, 1.85, -0.3, { cast: false });
  box(.32, .07, .05, darkWood, -3.1, 1.4, -0.3, { cast: false });
  cyl(.014, .014, .24, 6, iron, -3.1, 1.25, -0.3, { cast: false });
  rbox(.38, .06, .38, .02, iron, -3.1, 1.12, -0.3, { cast: false });
  sphere(.2, iron, -3.1, .93, -0.3, { sy: .72, seg: 14 });
  cyl(.065, .08, .12, 10, iron, -3.1, 1.08, -0.3);
  sphere(.035, iron, -3.1, 1.16, -0.3, { cast: false });
  cyl(.035, .05, .3, 8, iron, -2.82, .98, -0.3, { rz: -.85, cast: false });
  /* four floor cushions around the hearth */
  const oliveCushion = mat("#8c7b52", { map: textures.fabric({ base: "#8c7b52", dark: "#6a5c3a", light: "#a8966c", rx: 2, ry: 2 }), roughness: .92 });
  [[-3.95, -0.3, indigo], [-2.25, -0.3, indigo], [-3.1, 0.75, rust], [-3.1, -1.32, oliveCushion]].forEach(([x, z, m]) => {
    rbox(.56, .09, .56, .04, m, x, .06, z, { ry: x < -3 ? .22 : -.15 });
  });
  /* firewood stack beside the hearth */
  [[-4.18, .16, -0.98], [-4.18, .16, -0.82], [-4.18, .16, -0.66], [-4.18, .27, -0.9], [-4.18, .27, -0.74]].forEach(([x, y, z], i) => cyl(.055, .06, .5, 8, barkMat, x, y, z, { rz: P / 2, ry: i * .2, cast: false }));
  /* tansu chest, tea jar and small branch on the west side */
  rbox(.54, .92, 1.3, .025, darkWood, -4.58, .48, 1.35);
  [0, 1, 2].forEach(r => {
    box(.05, .22, 1.16, lightWood, -4.29, .28 + r * .26, 1.35, { cast: false });
    box(.03, .04, .2, ink, -4.25, .28 + r * .26, 1.35, { cast: false });
  });
  cyl(.12, .1, .22, 10, ceramic, -4.58, 1.05, 1.15);
  cyl(.03, .045, .45, 6, darkWood, -4.58, 1.32, 1.15);
  [[-.12, .16, .1], [.1, .2, -.06], [.02, .32, .08]].forEach(([dx, dy, dz], i) => sphere(.13, leafGreen[i % 3], -4.58 + dx, 1.45 + dy, 1.15 + dz, { sy: .7, cast: false }));
  box(.62, .34, .44, midWood, -4.55, .17, -2.35, { ry: P / 2 });
  const scrollTex = tex(96, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f3ecda"); gr.addColorStop(.55, "#efe7d3"); gr.addColorStop(1, "#e6dcc4");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(150,136,108,.55)"; g.lineWidth = 4; g.strokeRect(5, 5, w - 10, h - 10);
    g.strokeStyle = "rgba(160,146,116,.25)"; g.lineWidth = 1; g.strokeRect(9, 9, w - 18, h - 18);
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? "rgba(120,104,78,.10)" : "rgba(255,252,240,.22)"; g.fillRect((i * 37) % w, (i * 53) % h, 1 + (i % 3), 1); }
    g.strokeStyle = "rgba(36,34,28,.82)"; g.lineWidth = 4; g.lineCap = "round";
    g.beginPath(); g.moveTo(34, 34); g.bezierCurveTo(62, 46, 26, 72, 50, 92); g.bezierCurveTo(64, 104, 38, 122, 30, 128); g.stroke();
    g.strokeStyle = "rgba(36,34,28,.45)"; g.lineWidth = 2; g.beginPath(); g.moveTo(58, 40); g.bezierCurveTo(72, 58, 52, 78, 66, 96); g.stroke();
    g.fillStyle = "#a8422e"; g.fillRect(58, 126, 13, 13);
    g.fillStyle = "rgba(255,244,226,.75)"; g.fillRect(61, 129, 3, 3); g.fillRect(65, 133, 3, 3);
  }, { wrap: false });
  plane(.56, 1.18, mat("#ffffff", { map: scrollTex, roughness: .95 }), -4.92, 1.72, -2.35, { ry: P / 2 });
  cyl(.03, .03, .64, 8, darkWood, -4.93, 2.34, -2.35, { rx: P / 2 });

  /* ---------- tatami room: low table, alcove and andon lamp ---------- */
  const tatamiEdge = mat("#3d3a28", { map: textures.fabric({ base: "#3d3a28", dark: "#2a281b", light: "#56523a", rx: 1, ry: 4 }), roughness: .92 });
  box(3.25, .014, .035, tatamiEdge, .7, .04, 1.02, { cast: false });
  box(.035, .014, 2.48, tatamiEdge, .38, .04, 1.64, { cast: false });
  box(.035, .014, 2.48, tatamiEdge, 1.32, .04, 1.64, { cast: false });
  rbox(1.22, .07, .74, .02, midWood, .55, .37, 1.6);
  box(1.06, .06, .58, midWood, .55, .31, 1.6, { cast: false });
  [[-.05, 1.28], [1.15, 1.28], [-.05, 1.92], [1.15, 1.92]].forEach(([x, z]) => rbox(.08, .35, .08, .02, darkWood, x, .175, z));
  rbox(.46, .035, .32, .015, darkWood, .55, .42, 1.6, { cast: false });
  cyl(.07, .09, .17, 12, ceramic, .48, .53, 1.58);
  cyl(.015, .02, .12, 8, ceramic, .67, .57, 1.58, { rz: -0.9 });
  [[.35, .78], [.82, .78]].forEach(([x, z]) => cyl(.04, .035, .055, 10, white, x, .44, z));
  [[-.25, 1.6, indigo], [1.35, 1.6, indigo], [.55, 2.3, rust]].forEach(([x, z, m]) => rbox(.56, .09, .56, .04, m, x, .085, z));
  /* tokonoma board, hanging scroll and vase on the east partition */
  box(.55, .07, 1.1, darkWood, 2.08, .05, 1.0);
  plane(.5, 1.08, mat("#ffffff", { map: scrollTex, roughness: .95 }), 2.43, 1.62, 0.95, { ry: -P / 2 });
  cyl(.03, .03, .58, 8, darkWood, 2.42, 2.22, 0.95, { rz: P / 2 });
  cyl(.1, .13, .32, 12, ink, 1.95, .24, 0.92);
  cyl(.025, .035, .55, 6, darkWood, 1.95, .66, 0.92, { rz: .18 });
  sphere(.12, leafGreen[1], 1.86, .9, 0.92, { sy: .75, cast: false });
  sphere(.09, leafGreen[2], 2.02, .86, 0.96, { sy: .8, cast: false });
  /* andon paper floor lamp */
  box(.32, .04, .32, darkWood, 1.78, .05, 2.55);
  [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => box(.04, .62, .04, darkWood, 1.78 + dx, .37, 2.55 + dz));
  box(.26, .48, .26, basic("#ffe9c0"), 1.78, .38, 2.55, { cast: false });
  box(.37, .04, .37, darkWood, 1.78, .7, 2.55, { cast: false });
  /* fusuma panel parked at the edge of the living-room opening */
  box(.05, 1.96, .6, mat("#d9caa6", { map: textures.plaster({ base: "#d9caa6", rx: 1, ry: 2 }), roughness: .9 }), -1.1, 1.07, 2.62);
  box(.07, .08, .64, darkWood, -1.1, 2.08, 2.62);
  box(.07, .08, .64, darkWood, -1.1, .07, 2.62);

  /* ---------- kitchen, rebuilt counter and the hidden loft ---------- */
  rbox(2.92, .82, .6, .02, lightWood, .66, .41, -2.98);
  rbox(3.04, .08, .68, .02, mat("#beb6a4", { map: textures.stone({ photo: "stonefloor", base: "#beb6a4", dark: "#9a9282", light: "#d8d0be", rx: 2, ry: 1 }), roughness: .42 }), .66, .86, -2.98);
  box(2.9, .55, .03, bathTile, .66, 1.17, -3.3, { cast: false });
  rbox(.42, .03, .26, .01, lightWood, -.55, .915, -2.95, { cast: false });
  cyl(.09, .07, .08, 10, white, -.55, .97, -2.95, { cast: false });
  [-0.55, -0.1, 0.35, 0.8, 1.35, 1.8].forEach((x, i) => {
    box(.38, .62, .03, i % 2 ? midWood : lightWood, x, .44, -2.67, { cast: false });
    box(.12, .025, .03, ink, x, .62, -2.65, { cast: false });
  });
  box(.62, .045, .4, iron, .1, .895, -2.97, { cast: false });
  box(.56, .028, .34, mat("#687374", { map: textures.stone({ photo: "metal", base: "#687374", dark: "#4a5354", light: "#8a9697", rx: 1, ry: 1 }), roughness: .3, metalness: .55 }), .1, .9, -2.97, { cast: false });
  cyl(.02, .02, .3, 8, copper, .1, 1.03, -2.72);
  cyl(.02, .02, .26, 8, copper, .21, 1.18, -2.72, { rz: P / 2 });
  box(.72, .06, .56, ink, 1.57, .92, -2.95);
  const burnerMat = mat("#2b2b2c", { map: textures.stone({ photo: "metal", base: "#2b2b2c", dark: "#1a1a1b", light: "#444546", rx: 1, ry: 1 }), roughness: .55, metalness: .4 });
  [1.4, 1.77].forEach(x => cyl(.15, .15, .025, 12, burnerMat, x, .96, -2.95, { cast: false }));
  cyl(.18, .2, .22, 14, iron, 1.57, 1.07, -2.95);
  sphere(.18, mat("#47494b", { map: textures.stone({ photo: "metal", base: "#47494b", dark: "#2e3032", light: "#63676a", rx: 1, ry: 1 }), roughness: .4, metalness: .5 }), 1.57, 1.19, -2.95, { sy: .22, seg: 12 });
  cyl(.035, .035, .08, 8, iron, 1.57, 1.26, -2.95, { cast: false });
  /* range hood and duct under the loft */
  rbox(.8, .1, .5, .02, iron, 1.57, 1.98, -3.05, { cast: false });
  box(.2, .14, .2, iron, 1.57, 2.09, -3.1, { cast: false });
  box(1.46, .05, .27, midWood, -0.16, 1.56, -3.14);
  [-0.68, -0.36, -0.05, 0.28].forEach((x, i) => {
    cyl(.075, .085, .2 + (i % 2) * .06, 10, i % 2 ? white : ceramic, x, 1.68 + (i % 2) * .03, -3.14);
  });
  box(.36, .24, .3, white, 1.85, .99, -2.98);
  cyl(.08, .09, .17, 10, ceramic, 1.85, 1.2, -2.98, { cast: false });
  box(.04, .44, .3, lightWood, .64, 1.06, -3.22, { rx: -.12 });
  [[.45, 1.46, -2.63], [.72, 1.46, -2.63], [.98, 1.46, -2.63]].forEach(([x, y, z], i) => {
    cyl(.012, .012, .36, 6, ink, x, y, z, { cast: false });
    box(.1, .16, .015, i === 0 ? iron : lightWood, x, y - .22, z, { rx: .2, cast: false });
  });
  /* loft platform above the north-east kitchen, with railing and ladder */
  box(1.86, .11, 1.28, lightWood, 1.45, 2.18, -2.62);
  box(1.9, .08, .1, darkWood, 1.45, 2.1, -2.0);
  box(.09, .75, .09, darkWood, 0.57, 2.55, -2.0);
  box(.09, .75, .09, darkWood, 1.45, 2.55, -2.0);
  box(.09, .75, .09, darkWood, 2.3, 2.55, -2.0);
  box(1.82, .06, .07, darkWood, 1.45, 2.9, -2.0);
  box(.07, .06, 1.2, darkWood, 0.57, 2.9, -2.58);
  box(1.88, .06, .08, darkWood, 1.45, 2.46, -1.97);
  cyl(.33, .33, .07, 16, bamboo, 1.35, 2.28, -2.75, { cast: false });
  cyl(.24, .24, .055, 14, mat("#c9b78e", { map: textures.wood({ photo: "bamboo", base: "#c9b78e", dark: "#a08a5c", light: "#e0cfa6", rx: 2, ry: 2 }), roughness: .9 }), 1.35, 2.31, -2.75, { cast: false });
  rbox(.58, .32, .38, .03, darkWood, .95, 2.4, -2.65, { ry: .12 });
  box(.05, .16, .04, ink, .95, 2.45, -2.45, { cast: false });
  rbox(.52, .14, .42, .03, indigo, 1.95, 2.31, -2.78, { ry: -.1 });
  rbox(.48, .12, .38, .03, mat("#b8a98a", { map: textures.fabric({ base: "#b8a98a", dark: "#8f8164", light: "#d2c4a6", rx: 2, ry: 2 }), roughness: .92 }), 1.95, 2.44, -2.78, { ry: -.08 });
  /* ladder to the loft */
  box(.06, 2.25, .07, darkWood, 2.02, 1.1, -1.88, { rx: -.2 });
  box(.06, 2.25, .07, darkWood, 2.3, 1.1, -1.88, { rx: -.2 });
  for (let i = 0; i < 6; i++) { const ry = .28 + i * .32; box(.28, .045, .06, lightWood, 2.16, ry, -1.88 - .2 * (ry - 1.1), { cast: false }); }
  /* indigo noren panels between kitchen and dining nook */
  const norenPanels = [];
  [-0.26, 0.04].forEach((z, i) => {
    const p = box(.035, .68, .29, indigo, 2.5, 1.92, z, { cast: false });
    norenPanels.push({ m: p, ph: i * 1.4 });
  });
  cyl(.02, .02, .82, 8, bamboo, 2.5, 2.29, -0.1, { rx: P / 2 });

  /* ---------- bath: wooden tub, stool and tiled walls ---------- */
  box(2.3, .96, .04, bathTile, 3.72, .5, -3.3, { cast: false });
  box(.04, .96, 2.6, bathTile, 4.91, .5, -1.9, { cast: false });
  box(.04, .96, 1.85, bathTile, 2.56, .5, -2.275, { cast: false });
  cyl(.64, .57, .74, 18, midWood, 4.02, .39, -2.42);
  cyl(.655, .655, .055, 18, darkWood, 4.02, .19, -2.42, { cast: false });
  cyl(.63, .63, .05, 18, darkWood, 4.02, .6, -2.42, { cast: false });
  cyl(.55, .55, .025, 18, waterMat, 4.02, .765, -2.42, { cast: false });
  rbox(.44, .06, .32, .02, lightWood, 2.98, .24, -2.66);
  [[-.17, -.11], [.17, -.11], [-.17, .11], [.17, .11]].forEach(([dx, dz]) => rbox(.05, .22, .05, .015, midWood, 2.98 + dx, .11, -2.66 + dz));
  cyl(.16, .13, .22, 12, midWood, 2.92, .12, -3.02);
  cyl(.165, .165, .025, 12, darkWood, 2.92, .06, -3.02, { cast: false });
  cyl(.165, .165, .025, 12, darkWood, 2.92, .18, -3.02, { cast: false });
  cyl(.1, .1, .025, 10, waterMat, 2.92, .235, -3.02, { cast: false });
  rbox(.6, .025, .42, .012, mat("#b8a98a", { map: textures.fabric({ base: "#b8a98a", dark: "#8f8164", light: "#d2c4a6", rx: 2, ry: 2 }), roughness: .92 }), 3.55, .035, -1.55, { cast: false });
  cyl(.014, .014, .34, 6, bamboo, 2.92, .32, -3.02, { rz: .5, cast: false });
  /* taps, mirror and towel shelf */
  cyl(.022, .022, .42, 8, copper, 4.82, .68, -2.02, { rz: P / 2, cast: false });
  cyl(.022, .022, .24, 8, copper, 4.6, .58, -2.02, { rz: .12, cast: false });
  box(.04, .5, .68, mat("#dce5e2", { map: textures.stone({ photo: "metal", base: "#dce5e2", dark: "#b8c4c1", light: "#f4faf8", rx: 1, ry: 1 }), roughness: .15, metalness: .6 }), 4.9, 1.28, -1.2, { cast: false });
  box(.05, .54, .72, darkWood, 4.93, 1.28, -1.2, { cast: false });
  box(.3, .05, .68, lightWood, 4.76, 1.52, -0.82, { cast: false });
  box(.04, .36, .28, white, 4.72, 1.32, -0.82, { cast: false });
  rbox(.2, .09, .3, .025, white, 4.74, 1.6, -0.72, { cast: false });
  rbox(.2, .09, .3, .025, indigo, 4.74, 1.7, -0.74, { cast: false });
  /* sliding bath door parked open on the bath side of the wall */
  box(.05, 1.96, .07, midWood, 2.6, 1.05, -2.055, { cast: false });
  box(.05, 1.96, .07, midWood, 2.6, 1.05, -1.385, { cast: false });
  box(.05, .1, .6, midWood, 2.6, 1.98, -1.72, { cast: false });
  box(.05, .14, .6, midWood, 2.6, .17, -1.72, { cast: false });
  plane(.6, 1.72, glassMat, 2.6, 1.08, -1.72, { ry: P / 2, cast: false });

  /* ---------- dining nook by the glass doors ---------- */
  rbox(.94, .07, .66, .02, midWood, 3.72, .66, 1.12);
  box(.78, .06, .5, midWood, 3.72, .6, 1.12, { cast: false });
  [[3.36, .86], [4.08, .86], [3.36, 1.38], [4.08, 1.38]].forEach(([x, z]) => rbox(.07, .62, .07, .015, darkWood, x, .31, z));
  rbox(.44, .05, .3, .02, lightWood, 3.72, .73, 1.12);
  cyl(.08, .1, .16, 10, ceramic, 3.72, .83, 1.12);
  [[-.13, -.28], [.05, .28]].forEach(([dx, dz], i) => sphere(.09, i ? rust : leafGreen[1], 3.72 + dx, .86, 1.12 + dz, { sy: .7, cast: false }));
  [[3.28, 1.12], [4.18, 1.12]].forEach(([x, z], i) => {
    rbox(.36, .05, .32, .02, lightWood, x, .4, z);
    [[-.14, -.12], [.14, -.12], [-.14, .12], [.14, .12]].forEach(([dx, dz]) => rbox(.045, .38, .045, .012, darkWood, x + dx, .19, z + dz));
  });
  cyl(.17, .18, .025, 12, darkWood, 4.58, .012, 0.15, { cast: false });
  cyl(.12, .15, .3, 12, stoneMat, 4.58, .15, 0.15);
  cyl(.02, .03, .6, 6, darkWood, 4.58, .6, 0.15, { rz: -.08, cast: false });
  [[4.46, .9, .1], [4.66, .97, .16], [4.58, 1.1, .18]].forEach(([x, y, z], i) => sphere(z, leafGreen[i % 3], x, y, .15, { sy: .8, cast: false }));
  /* engawa plants, geta and broom */
  [[-4.35, 4.3], [3.35, 4.28]].forEach(([x, z], i) => {
    cyl(.19, .15, .3, 12, stoneMat, x, .2, z);
    cyl(.025, .035, .5, 6, darkWood, x, .56, z, { rz: -.08 + i * .12, cast: false });
    [[0, .22, 0, .23], [-.12, .08, .06, .16], [.13, .12, -.04, .17]].forEach(([dx, dy, dz, r]) => sphere(r, leafGreen[(i + 1) % 3], x + dx, .74 + dy, z + dz, { sy: .82, cast: false }));
  });
  [[-0.95, 4.15, .16], [-0.55, 4.15, -.12]].forEach(([x, z, ry]) => {
    box(.11, .05, .26, lightWood, x, .12, z, { ry, cast: false });
    box(.1, .035, .05, darkWood, x - .02, .165, z, { ry, cast: false });
  });
  cyl(.02, .025, 1.5, 6, bamboo, -4.72, 1.15, 3.14, { rz: .16, cast: false });
  box(.26, .22, .04, mat("#b8a070", { map: textures.grass({ photo: "thatch", base: "#b8a070", dark: "#8c7446", light: "#d6bf8c", rx: 2, ry: 2 }), roughness: .95 }), -4.52, .44, 3.14, { rz: .16, cast: false });
  /* garden bamboo cluster by the east wall */
  const bambooStalk = mat("#7d8c57", { map: textures.wood({ photo: "bamboo", base: "#7d8c57", dark: "#5a6a3c", light: "#9eae72", rx: 2, ry: 2 }), roughness: .8 });
  [[6.55, 1.2, 4.4], [6.8, 2.4, 5.0], [6.5, 3.9, 4.6], [6.85, 5.1, 4.2]].forEach(([x, z, h], i) => {
    cyl(.055, .07, h, 8, bambooStalk, x, h / 2, z, { cast: false });
    [[0, h - .4, 0, .45], [.25, h - .9, .1, .36], [-.22, h - 1.2, -.08, .32]].forEach(([dx, dy, dz, r]) => sphere(r, leafGreen[i % 3], x + dx, dy, z + dz, { sx: 1.2, sy: .55, seg: 8, cast: false }));
  });

  /* ---------- interior lights ---------- */
  const iroriLamp = light.point("#ffae60", .8, -3.1, 1.15, -0.3, { distance: 9, decay: 1.35 });
  const kitchenLamp = light.point("#ffe0b5", .55, .75, 2.35, -1.25, { distance: 10, decay: 1.4 });
  const tatamiLamp = light.point("#ffdfae", .46, .7, 2.15, 1.6, { distance: 8, decay: 1.4 });
  const bathLamp = light.point("#e6f2ff", .34, 3.8, 2.1, -1.9, { distance: 6, decay: 1.4 });

  /* ---------- steam puffs, noren and gentle animation ---------- */
  const steamPuffs = [];
  if (!reduce) {
    [[1.57, 1.36, -2.95, .16], [1.5, 1.34, -2.86, .12], [4.02, .86, -2.42, .38], [3.9, .84, -2.5, .3], [4.14, .85, -2.34, .26]].forEach(([x, y, z, r], i) => {
      const sp = sphere(r, basic("#fff6e6", { transparent: true, opacity: 0, depthWrite: false }), x, y, z, { seg: 8, cast: false, receive: false });
      steamPuffs.push({ m: sp, x, y, z, ph: i * 0.37 + (i > 2 ? 0.4 : 0), r, bath: i > 2 });
    });
  }
  ctx.onFrame((now, time) => {
    if (reduce) { iroriLamp.intensity = .78; kitchenLamp.intensity = .55; tatamiLamp.intensity = .46; bathLamp.intensity = .34; return; }
    const t = now * .001;
    iroriLamp.intensity = .78;
    kitchenLamp.intensity = .55;
    tatamiLamp.intensity = .46;
    bathLamp.intensity = .34;
    flames.forEach((f, i) => {
      const s = .86 + Math.sin(t * 5.6 + f.ph) * .2 + Math.sin(t * 9.1 + f.ph * 2) * .08;
      f.m.scale.set(1 + Math.sin(t * 4.2 + i) * .12, s, 1 + Math.cos(t * 4.8 + i) * .12);
      f.m.material.opacity = .68 + Math.sin(t * 7.3 + f.ph) * .16;
    });
    norenPanels.forEach((n, i) => { n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .055 + Math.sin(t * 2.2 + i) * .02; });
    swayLeaves.forEach(l => { l.m.position.x = l.x + Math.sin(t * .72 + l.ph) * l.amp; l.m.position.y = l.y + Math.sin(t * .9 + l.ph * 1.7) * l.amp * .5; });
    steamPuffs.forEach((s, i) => {
      const p = ((t * .22 + s.ph) % 1 + 1) % 1;
      s.m.position.set(s.x + Math.sin(p * 6.283 + i) * .06, s.y + p * (s.bath ? .75 : .42), s.z + Math.cos(p * 4.6 + i) * .04);
      const sc = .55 + p * (s.bath ? .8 : .55);
      s.m.scale.set(sc, sc * .92, sc);
      s.m.material.opacity = Math.sin(p * P) * (s.bath ? .1 : .12);
    });
  });

  return {
    fov: 61,
    shots: [
      { key: "Garden", title: "A walled garden in Iga", text: "A low plaster wall and open timber gate frame the thatched farmhouse and its maple garden in the Iga hills.", eye: V(2.3, 2.55, 11.2), look: V(-0.3, 1.85, 0.4), hold: 3.4 },
      { key: "Engawa", title: "The engawa and open screens", text: "Paper screens slide open along the timber engawa, joining the garden path to the plank living room and its sunken hearth.", eye: V(-1.6, 1.66, 4.0), look: V(-2.8, 1.2, -0.6), hold: 3.1, travel: 4.2 },
      { key: "Irori", title: "The irori sitting room", text: "An iron kettle hangs over the sunken irori in the living room, where exposed beams and old boards frame four floor cushions.", eye: V(-1.55, 1.64, 1.65), look: V(-3.2, .82, -.35), hold: 3.2, travel: 4.1 },
      { key: "Kitchen", title: "Kitchen, shelf and hidden loft", text: "A compact rebuilt kitchen sits under the timber loft; a ladder rises beside the new sink and stove to the open attic platform.", eye: V(0.05, 1.62, -0.35), look: V(1.35, 1.98, -2.5), hold: 3.1, travel: 5.0, via: [V(-0.65, 1.64, 1.85), V(0.55, 1.64, 1.5), V(0.55, 1.64, 0.35)] },
      { key: "Tatami", title: "Tatami room and alcove", text: "Six fresh tatami mats cover the guest room, with a low table, a scroll alcove and paper shoji opening onto the garden.", eye: V(1.65, 1.58, 2.2), look: V(-0.1, .95, 1.0), hold: 3.1, travel: 4.4, via: [V(0.55, 1.62, -0.05), V(0.55, 1.62, 0.3), V(0.85, 1.62, 1.25)] },
      { key: "Bath", title: "Rebuilt bath and wooden tub", text: "A warm wooden tub, low stool and bucket occupy the rebuilt bath, where pale tiles and a frosted window keep the room calm and private.", eye: V(3.02, 1.6, -0.92), look: V(4.15, .78, -2.25), hold: 3.0, travel: 5.2, via: [V(0.9, 1.62, 1.2), V(0.55, 1.62, 0.4), V(0.55, 1.62, 0.1), V(1.6, 1.62, -0.55), V(2.15, 1.62, -0.9)] }
    ]
  };
};
