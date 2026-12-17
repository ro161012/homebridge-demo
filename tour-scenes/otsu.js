/* Otsu, Shiga — invented lake-country tiled minka (132 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["otsu"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const FY = 0.10;

  /* ---------- sky, sun and soft hills over the lake ---------- */
  sky("#8fb7d7", "#d3e2e8", "#eef0e2", { fog: "#dce7e9", fogNear: 75, fogFar: 230 });
  light.hemi("#dcebf5", "#7d6a50", 0.46);
  light.dir("#ffe3b4", 1.82, -8.5, 12.5, 12.0, { tx: 0, ty: 1.1, tz: 1.5, size: 18, map: 1024 });
  const hillMat = mat("#7d98a3", { roughness: .98 });
  const hillMat2 = mat("#8aa4ae", { roughness: .98 });
  sphere(34, hillMat, 95, -1.5, -18, { sx: 1.1, sy: .28, sz: .7, seg: 20, cast: false, receive: false });
  sphere(29, hillMat2, 100, -1.0, 22, { sx: 1.2, sy: .3, sz: .68, seg: 20, cast: false, receive: false });
  sphere(26, hillMat, 87, -1.2, 52, { sx: 1.15, sy: .26, sz: .7, seg: 18, cast: false, receive: false });

  /* ---------- shared materials ---------- */
  const ext = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 2, ry: 1, seed: 3, photo: false }), roughness: .93 });
  const intW = mat("#ece4d4", { map: textures.plaster({ base: "#ece4d4", rx: 1, ry: 2, seed: 7, photo: false }), roughness: .95 });
  const timber = mat("#5a4231", { roughness: .84 });
  const dark = mat("#3b2c21", { roughness: .82 });
  const paleWood = mat("#c8a273", { roughness: .78 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#b98e5e", dark: "#946940", light: "#d2aa79", planks: 8, rx: 5, ry: 2, seed: 11, photo: false }), roughness: .75 });
  const woodFloor = mat("#ffffff", { map: textures.wood({ base: "#c49a68", dark: "#a0764a", light: "#dab586", planks: 7, rx: 5, ry: 4, seed: 5, photo: false }), roughness: .72 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: false, base: "#4b5560", dark: "#2c343c", light: "#77838f", rx: 6, ry: 2 }), roughness: .76 });
  const roofDark = mat("#303a43", { roughness: .78 });
  const stoneBase = mat("#ffffff", { map: textures.stone({ base: "#969286", dark: "#6f6b62", light: "#b7b2a5", rx: 3, ry: 2, photo: false }), roughness: .95 });
  const stone = mat("#ffffff", { map: textures.stone({ base: "#9c988d", dark: "#747068", light: "#bcb7aa", rx: 2, ry: 2, photo: false }), roughness: .95 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#c0baad", dark: "#999386", light: "#ddd7ca", rx: 6, ry: 3, photo: false }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7f9068", dark: "#60724f", light: "#9aaa82", rx: 20, ry: 20, seed: 8, photo: false }), roughness: .98 });
  const tatami = mat("#ffffff", { map: textures.tatami({ base: "#b2aa79", dark: "#77744e", rx: 2, ry: 2, photo: false }), roughness: .95 });
  const shoji = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0e1", frame: "#5b4230" }), roughness: .9, emissive: "#fff0d4", emissiveIntensity: .16, side: "double" });
  const glass = basic("#cfe2ea", { transparent: true, opacity: .18, depthWrite: false, side: "double", fog: false });
  const steel = mat("#b8bec3", { roughness: .34, metalness: .62 });
  const white = mat("#f3f1ec", { roughness: .55 });
  const ink = mat("#2e3033", { roughness: .6 });
  const gridTex = (bg, line, rx, ry) => tex(128, 128, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 2;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); }
  }, { rx, ry });
  const kitchenTile = mat("#ffffff", { map: gridTex("#f2efe8", "#cbc5b8", 3, 1), roughness: .52 });
  const bathTile = mat("#ffffff", { map: gridTex("#ece7dc", "#c9c0ae", 2, 2), roughness: .5 });
  const bathFloor = mat("#ffffff", { map: gridTex("#d9d2c4", "#bdb4a3", 2, 2), roughness: .72 });
  const hinoki = mat("#ffffff", { map: textures.wood({ base: "#caa87e", dark: "#a5845c", light: "#e0c39c", planks: 5, rx: 2, ry: 1, seed: 14, photo: false }), roughness: .7 });
  const scrollTex = tex(96, 192, (g, w, h) => {
    g.fillStyle = "#efe7d1"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#d8cfb8"; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16);
    g.strokeStyle = "rgba(40,42,38,.78)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(34, 44); g.quadraticCurveTo(62, 70, 42, 96); g.quadraticCurveTo(26, 116, 54, 138); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(60, 110); g.quadraticCurveTo(72, 134, 58, 154); g.stroke();
    g.fillStyle = "rgba(160,48,34,.82)"; g.beginPath(); g.arc(34, 152, 5, 0, 7); g.fill();
  }, { rx: 1, ry: 1 });

  /* ---------- ground, garden wall, lake and lane ---------- */
  plane(45, 150, grassMat, -11.5, -0.045, 0, { rx: -M / 2, cast: false });
  const waterTex = textures.water({ base: "#4b7b8c", light: "#9dc0c6", dark: "#2c5264", rx: 7, ry: 2, seed: 9 });
  plane(90, 120, mat("#ffffff", { map: waterTex, roughness: .22, metalness: .18 }), 56, -0.055, 0, { rx: -M / 2, cast: false });
  [[11.4, -6.5, .6], [11.2, -1.8, .45], [11.5, 2.4, .55], [11.3, 14.6, .5], [10.9, 19.0, .65]].forEach(([x, z, r]) => sphere(r, stone, x, r * .35, z, { sy: .6, seg: 8, cast: false, receive: false }));
  plane(11.8, 1.5, gravel, 0, 0.012, 5.75, { rx: -M / 2, cast: false });
  plane(3.1, 9.0, gravel, 6.8, 0.01, 9.1, { rx: -M / 2, cast: false });
  // low plaster garden wall with an open timber gate
  box(16.4, .22, .32, stoneBase, -3.8, .1, 12.6, { cast: false });
  box(16.2, 1.02, .2, ext, -3.8, .72, 12.6, { cast: false });
  box(16.5, .13, .42, roofDark, -3.8, 1.29, 12.6, { cast: false });
  box(2.6, 1.02, .2, ext, 10.1, .72, 12.6, { cast: false });
  box(2.9, .13, .42, roofDark, 10.1, 1.29, 12.6, { cast: false });
  [4.65, 8.95].forEach(x => {
    box(.36, 1.65, .36, timber, x, .82, 12.6);
    box(.52, .1, .52, roofDark, x, 1.7, 12.6);
  });
  // stepping stones from the engawa to the path
  [[-1.35, 5.35], [-1.15, 6.05], [-.3, 6.7], [1.0, 7.15], [2.3, 7.4], [3.5, 7.75], [4.6, 8.25], [5.4, 9.0]].forEach(([x, z], i) => {
    box(.78 - (i % 2) * .12, .1, .58 + (i % 3) * .05, stone, x, .03, z, { ry: .12 * ((i % 3) - 1), cast: false });
  });
  // stone lantern
  cyl(.24, .32, .22, 10, stone, 3.4, .11, 8.7);
  cyl(.09, .11, .86, 8, stone, 3.4, .62, 8.7);
  box(.42, .3, .42, stone, 3.4, 1.15, 8.7);
  box(.24, .18, .24, basic("#ffe5b4"), 3.4, 1.15, 8.7, { cast: false });
  sphere(.32, roofDark, 3.4, 1.44, 8.7, { sy: .45, seg: 10 });
  sphere(.085, stone, 3.4, 1.62, 8.7);
  // maple and pine trees
  function tree(x, z, h, type) {
    cyl(.1, .16, h * .48, 8, mat("#594638", { roughness: .92 }), x, h * .24, z, { cast: false, receive: false });
    const cols = type === "maple" ? ["#b45137", "#c46a3a", "#9e3e2e"] : ["#3f5c3f", "#4d6a48", "#456245"];
    [[0, .58, 0, .46], [.3, .5, .2, .32], [-.3, .52, -.18, .34], [.06, .74, -.14, .28], [-.16, .68, .24, .27]].forEach(([dx, dy, dz, r], i) => {
      sphere(h * r * .62, mat(cols[i % 3], { roughness: .95 }), x + dx * h * .45, h * dy + .1, z + dz * h * .45, { sy: .62, sx: 1.2, seg: 9, cast: false, receive: false });
    });
  }
  tree(-4.9, 9.8, 4.6, "pine");
  tree(7.8, 7.4, 4.1, "maple");
  tree(-8.2, 5.0, 3.6, "pine");
  [[-1.0, 10.5, .55], [-2.1, 11.4, .65], [2.2, 10.8, .7], [3.0, 11.6, .5], [10.2, 10.8, .68], [12.2, 9.2, .62], [-6.2, 10.8, .6], [-7.2, 8.9, .5]].forEach(([x, z, r], i) => {
    sphere(r, mat(i % 2 ? "#4d6a45" : "#5b7a50", { roughness: .96 }), x, r * .62, z, { sy: .8, seg: 9, cast: false, receive: false });
  });

  /* ---------- house shell: base, walls, tiled roof and engawa ---------- */
  box(11.15, .18, 7.15, stoneBase, 0, -0.05, 0, { cast: false });
  plane(10.5, 6.5, woodFloor, 0, .043, 0, { rx: -M / 2, cast: false });
  // exterior walls
  const WY = 1.45, WH = 2.82;
  box(.16, WH, 7.16, ext, -5.5, WY, 0);
  box(.16, WH, 7.16, ext, 5.5, WY, 0);
  box(11.16, WH, .16, ext, 0, WY, -3.5);
  box(11.16, .42, .16, ext, 0, 2.65, 3.5);                 // front transom band
  box(11.16, .24, .18, timber, 0, .16, 3.5);               // front sill
  [-5.46, -2.72, 0.02, 2.72, 5.46].forEach(x => box(.2, 2.78, .22, timber, x, 1.43, 3.5));
  // shoji panels in three bays; the centre-left bay is slid open to the engawa
  [-4.07, 1.37, 4.09].forEach(x => box(2.48, 2.24, .07, shoji, x, 1.36, 3.44, { cast: false }));
  box(11.2, .1, .14, timber, 0, 2.46, 3.56);
  box(11.35, .2, .24, dark, 0, 2.74, 3.56);
  box(.18, 2.86, .2, timber, -5.42, 1.45, 3.42);
  box(.18, 2.86, .2, timber, 5.42, 1.45, 3.42);
  box(.18, 2.74, .22, timber, -5.42, 1.42, -3.42);
  box(.18, 2.74, .22, timber, 5.42, 1.42, -3.42);
  box(11.2, .2, .22, dark, 0, 2.66, -3.48);
  box(.16, .2, 7.0, dark, -5.44, 2.58, 0);
  box(.16, .2, 7.0, dark, 5.44, 2.58, 0);
  // small high window on the east wall
  box(.06, .72, 1.03, timber, 5.44, 2.0, -1.7);
  box(.05, .58, .88, basic("#dfeaf0"), 5.47, 2.0, -1.7, { cast: false });
  box(.05, .05, .88, timber, 5.49, 2.0, -1.7);
  box(.05, .58, .05, timber, 5.49, 2.0, -1.7);
  // tiled gable roof: ridge 4.42 m, eaves 2.68 m
  const pitch = Math.atan2(1.74, 4.4), slopeLen = Math.hypot(4.4, 1.74);
  box(12.5, .16, slopeLen, roofMat, 0, 3.55, 2.2, { rx: pitch });
  box(12.5, .16, slopeLen, roofMat, 0, 3.55, -2.2, { rx: -pitch });
  box(12.65, .22, .44, roofDark, 0, 4.45, 0);
  box(12.55, .14, .16, dark, 0, 2.63, 4.42);
  box(12.55, .14, .16, dark, 0, 2.63, -4.42);
  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 0); gShape.lineTo(3.55, 0); gShape.lineTo(0, 1.72); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-5.51, 5.51].forEach(x => {
    const m = new T.Mesh(gGeo, mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 1, ry: 1, seed: 12, photo: false }), roughness: .93, side: "double" }));
    m.rotation.y = M / 2; m.position.set(x, 2.84, 0); ctx.scene.add(m);
  });
  // long engawa deck and its posts
  box(10.42, .14, 1.22, engawaWood, 0, .09, 4.28);
  box(10.5, .1, .12, dark, 0, .11, 4.9);
  box(10.46, .12, .12, timber, 0, .76, 4.34);
  [-4.9, -1.65, 1.65, 4.9].forEach(x => {
    box(.13, 2.48, .13, timber, x, 1.38, 4.26);
    box(.24, .12, .24, stoneBase, x, .02, 4.28, { cast: false });
  });
  box(11.35, .15, .16, dark, 0, 2.57, 4.28);
  [[0.2, .2, 5.02, 1.9, .16, .68], [0.2, .06, 5.62, 1.3, .1, .58]].forEach(([x, y, z, w, h, d]) => box(w, h, d, stone, x, y, z, { cast: false }));

  /* ---------- storehouse (kura) on the left ---------- */
  box(3.5, .28, 3.0, stoneBase, -8.9, .12, 1.2, { cast: false });
  box(3.3, 2.95, 2.8, ext, -8.9, 1.74, 1.2);
  box(3.9, .16, 3.4, roofDark, -8.9, 3.32, 1.2, { rx: .06 });
  box(3.95, .2, .36, roofDark, -8.9, 3.54, 1.2);
  box(.9, 1.85, .07, dark, -8.9, 1.02, 2.63);
  box(.46, .5, .06, basic("#dfeaf0"), -8.9, 2.25, 2.63, { cast: false });
  box(.56, .06, .08, timber, -8.9, 2.54, 2.65);
  box(.56, .06, .08, timber, -8.9, 1.96, 2.65);
  box(.06, .6, .08, timber, -9.18, 2.25, 2.65);
  box(.06, .6, .08, timber, -8.62, 2.25, 2.65);

  /* ---------- interior floors, partitions, ceiling and beams ---------- */
  box(5.95, .03, 6.32, tatami, -2.25, FY - .015, 0, { cast: false });
  box(4.1, .03, 2.62, tatami, 3.02, FY - .015, -1.85, { cast: false });
  // partition between living room and formal room, with a wide opening to the kitchen
  box(.14, 2.46, 2.3, intW, .78, 1.28, -2.03);
  box(.14, 2.46, .82, intW, .78, 1.28, 3.02);
  // divider between kitchen and formal room, leaving a doorway near the bath passage
  box(1.85, 2.4, .14, intW, 1.78, 1.25, -0.45);
  // bath walls: door gap on the west side between z = 1.45 and 2.6
  box(.12, 2.3, .55, intW, 3.58, 1.2, 1.175);
  box(.12, 2.3, .58, intW, 3.58, 1.2, 2.87);
  box(.12, .38, 1.15, intW, 3.58, 2.11, 2.02);
  box(1.86, 2.3, .12, intW, 4.46, 1.2, 0.9);
  // tile lining in the bath
  box(.04, 1.95, 2.28, bathTile, 5.39, 1.08, 2.04, { cast: false });
  box(.04, 1.95, .55, bathTile, 3.66, 1.08, 1.175, { cast: false });
  box(.04, 1.95, .55, bathTile, 3.66, 1.08, 2.875, { cast: false });
  box(1.62, 1.95, .04, bathTile, 4.42, 1.08, 3.39, { cast: false });
  box(1.62, 1.95, .04, bathTile, 4.42, 1.08, 0.98, { cast: false });
  box(1.58, .04, 2.24, bathFloor, 4.43, 0.085, 2.03, { cast: false });
  // ceiling and dark exposed beams
  box(10.9, .08, 6.9, mat("#ece4d4", { roughness: .95 }), 0, 2.86, 0, { cast: false });
  [-4.12, -1.4, 1.4, 4.12].forEach(x => box(.18, .22, 6.72, dark, x, 2.62, 0, { cast: false }));
  [-2.2, 0, 2.2].forEach(z => box(10.7, .15, .17, dark, 0, 2.73, z, { cast: false }));
  // a step up between living room and engawa
  box(10.1, .06, .16, timber, 0, .08, 3.44, { cast: false });

  /* ---------- living room: tatami, table, tansu, alcove and lamp ---------- */
  // tokonoma alcove at the back left
  box(1.34, .13, .68, engawaWood, -4.2, FY + .065, -3.08);
  box(.52, 1.32, .04, mat("#363a3a", { roughness: .8 }), -4.2, 1.32, -3.39, { cast: false });
  plane(.46, 1.24, mat("#ffffff", { map: scrollTex, roughness: .95 }), -4.2, 1.32, -3.365);
  box(.58, .05, .07, dark, -4.2, 1.99, -3.38, { cast: false });
  box(.58, .05, .07, dark, -4.2, .66, -3.38, { cast: false });
  cyl(.085, .065, .34, 12, mat("#4e5f5c", { roughness: .4 }), -4.62, FY + .3, -3.02);
  [[0, .55, .04, .16, 0, 0], [.16, .68, -.03, .22, 0, -.28], [-.14, .64, .05, .2, 0, .24]].forEach(([dx, dy, dz, len, rx, rz]) => {
    cyl(.012, .018, len, 6, mat("#4b3a2b", { roughness: .9 }), -4.62 + dx, FY + dy, -3.02 + dz, { rx, rz });
  });
  // low table, kettle and tea set
  box(1.72, .08, .98, dark, -2.25, FY + .38, .25);
  [[-3.0, -.16], [-1.5, -.16], [-3.0, .66], [-1.5, .66]].forEach(([x, z]) => box(.09, .34, .09, dark, x, FY + .17, z));
  cyl(.105, .075, .24, 14, ink, -2.42, FY + .55, .25);
  cyl(.025, .03, .05, 10, ink, -2.42, FY + .7, .25);
  cyl(.022, .022, .23, 8, ink, -2.52, FY + .56, .31, { rz: 1.0 });
  const tray = box(.66, .025, .4, mat("#6f5238", { roughness: .7 }), -2.05, FY + .435, .22);
  cyl(.055, .045, .085, 12, mat("#6b7a76", { roughness: .4 }), -2.16, FY + .49, .19);
  cyl(.042, .036, .055, 12, white, -1.95, FY + .475, .12);
  cyl(.042, .036, .055, 12, white, -1.95, FY + .475, .32);
  sphere(.055, mat("#c95a3e", { roughness: .65 }), -2.05, FY + .5, -.02);
  // zabuton cushions
  const indigo = mat("#3c4d63", { map: textures.fabric({ photo: false, base: "#3c4d63", dark: "#2a384a", light: "#556a84", rx: 3, ry: 3 }), roughness: .94 });
  const rust = mat("#b06445", { map: textures.fabric({ photo: false, base: "#b06445", dark: "#87472e", light: "#cc8060", rx: 3, ry: 3 }), roughness: .94 });
  [[-2.25, 1.0, indigo], [-2.25, -.5, rust], [-3.22, .25, indigo], [-1.28, .25, rust]].forEach(([x, z, m]) => rbox(.56, .075, .56, .035, m, x, FY + .04, z));
  // tansu chest on the left wall
  rbox(.52, 1.0, 1.48, .03, mat("#ffffff", { map: textures.wood({ base: "#6f5039", dark: "#4b3526", light: "#8a694b", planks: 4, rx: 2, ry: 3, seed: 17, photo: false }), roughness: .74 }), -5.13, FY + .5, 1.25);
  [.3, .54, .78].forEach(y => box(.025, .035, 1.1, timber, -4.86, FY + y, 1.25, { cast: false }));
  [[.42, .95], [.42, 1.55], [.72, .95], [.72, 1.55]].forEach(([y, z]) => box(.025, .03, .16, basic("#d9c38e"), -4.855, FY + y, z, { cast: false }));
  // vase and branch on the tansu
  cyl(.075, .055, .27, 12, mat("#4d5b66", { roughness: .4 }), -5.1, FY + 1.13, 1.05);
  cyl(.012, .018, .5, 6, mat("#584330", { roughness: .9 }), -5.1, FY + 1.48, 1.05, { rz: -.15 });
  [[-5.02, 1.56, 1.08, .11], [-5.19, 1.66, 1.02, .09], [-5.06, 1.74, 1.05, .08]].forEach(([x, y, z, r]) => sphere(r, mat("#56724b", { roughness: .95 }), x, FY + y, z, { sy: .7, seg: 9 }));
  // andon paper floor lamp
  const lampBaseY = FY;
  [[-.24, -.24], [.24, -.24], [-.24, .24], [.24, .24]].forEach(([dx, dz]) => box(.045, .92, .045, dark, -4.52 + dx, lampBaseY + .46, -1.35 + dz));
  box(.46, .05, .46, dark, -4.52, lampBaseY + .025, -1.35);
  box(.44, .06, .44, dark, -4.52, lampBaseY + .93, -1.35);
  const lampPaper = box(.38, .64, .38, basic("#ffe4b2"), -4.52, lampBaseY + .52, -1.35, { cast: false });
  // potted plant by the open bay
  cyl(.2, .15, .32, 12, mat("#a88664", { roughness: .85 }), -4.15, FY + .16, 2.7);
  cyl(.025, .04, .55, 7, mat("#594638", { roughness: .9 }), -4.15, FY + .56, 2.7);
  const plantLeaves = [];
  [[-4.15, 1.12, 2.7, .22], [-3.98, 1.24, 2.64, .17], [-4.3, 1.3, 2.74, .17], [-4.1, 1.4, 2.67, .14]].forEach(([x, y, z, r], i) => {
    plantLeaves.push(sphere(r, mat(i % 2 ? "#4f6d48" : "#5f7d52", { roughness: .95 }), x, FY + y, z, { sy: .8, seg: 9 }));
  });

  /* ---------- formal room: alcove, scroll, low desk and cushion ---------- */
  box(1.34, .13, .68, engawaWood, 2.78, FY + .065, -3.08);
  box(.52, 1.32, .04, mat("#363a3a", { roughness: .8 }), 2.78, 1.32, -3.39, { cast: false });
  plane(.46, 1.24, mat("#ffffff", { map: scrollTex, roughness: .95 }), 2.78, 1.32, -3.365);
  box(.58, .05, .07, dark, 2.78, 1.99, -3.38, { cast: false });
  box(.58, .05, .07, dark, 2.78, .66, -3.38, { cast: false });
  cyl(.08, .06, .3, 12, mat("#8c5d4c", { roughness: .45 }), 3.16, FY + .28, -3.04);
  [[3.16, .5, -3.04], [3.08, .66, -3.02], [3.25, .64, -3.06]].forEach(([x, y, z], i) => {
    cyl(.01, .014, .32, 6, mat("#4b3a2b", { roughness: .9 }), x, FY + y, z, { rz: (i - 1) * .28 });
    sphere(.055, mat(i % 2 ? "#b23e32" : "#c95644", { roughness: .8 }), x + (i - 1) * .07, FY + y + .18, z, { seg: 8 });
  });
  box(1.28, .075, .68, dark, 3.95, FY + .37, -1.85);
  [[3.4, -2.12], [4.5, -2.12], [3.4, -1.58], [4.5, -1.58]].forEach(([x, z]) => box(.07, .33, .07, dark, x, FY + .165, z));
  box(.34, .025, .44, white, 3.78, FY + .42, -1.85, { ry: .18 });
  cyl(.03, .026, .14, 10, mat("#3f4a45", { roughness: .5 }), 4.1, FY + .465, -1.82);
  cyl(.028, .024, .05, 10, white, 4.22, FY + .425, -1.68);
  rbox(.58, .075, .58, .035, indigo, 3.92, FY + .04, -1.12);
  // low shelf against the back wall, right of the alcove
  rbox(.5, .74, 1.02, .03, dark, 4.78, FY + .37, -2.95);
  cyl(.055, .045, .14, 10, mat("#d8d2c2", { roughness: .5 }), 4.78, FY + .82, -2.72);
  box(.26, .05, .34, mat("#7d5b4a", { roughness: .7 }), 4.78, FY + .78, -3.17, { ry: .08 });

  /* ---------- kitchen: renewed counter, sink, stove, fridge and lamp ---------- */
  rbox(1.72, .82, .56, .025, mat("#e7dfce", { roughness: .55 }), 1.82, FY + .41, -0.12);
  const counterTop = box(1.84, .06, .64, mat("#d2cabd", { map: textures.stone({ base: "#d2cabd", dark: "#b3ac9e", light: "#e6dfd2", rx: 2, ry: 1, photo: false }), roughness: .62 }), 1.82, FY + .85, -0.11);
  box(1.76, .68, .04, kitchenTile, 1.82, FY + 1.22, -0.365, { cast: false });
  // sink
  box(.46, .025, .36, steel, 1.28, FY + .885, -0.11, { cast: false });
  box(.38, .012, .28, ink, 1.28, FY + .9, -0.11, { cast: false });
  cyl(.018, .018, .26, 8, steel, 1.28, FY + 1.03, -0.3);
  box(.025, .025, .17, steel, 1.28, FY + 1.15, -0.225);
  // stove and pot
  box(.48, .02, .4, ink, 2.34, FY + .89, -0.11, { cast: false });
  cyl(.11, .1, .14, 14, mat("#50575b", { roughness: .45, metalness: .3 }), 2.34, FY + .96, -0.11);
  cyl(.09, .09, .02, 14, steel, 2.34, FY + 1.035, -0.11, { cast: false });
  box(.045, .03, .26, dark, 2.63, FY + .9, -0.11, { cast: false });
  // cabinet doors and handles
  [[1.14, .48], [1.74, .48], [2.34, .48], [1.14, .78], [2.5, .78]].forEach(([x, z]) => box(.52, .02, .02, steel, x, FY + z, .175, { cast: false }));
  box(1.76, .84, .015, mat("#ddd5c4", { roughness: .6 }), 1.82, FY + .41, .17, { cast: false });
  // open shelves with jars
  [1.72, 2.02].forEach(y => box(1.2, .045, .2, paleWood, 1.82, FY + y, -0.3));
  [[1.38, "#c97b46"], [1.62, "#6f7d56"], [1.86, "#d3c3a0"], [2.16, "#8a5a43"]].forEach(([x, c], i) => {
    cyl(.055, .048, .17 + (i % 2) * .05, 10, mat(c, { roughness: .55 }), x, FY + 1.84 + (i % 2) * .025, -0.3);
  });
  // fridge and tall cupboard near the bath wall
  rbox(.64, 1.66, .68, .05, white, 3.06, FY + .83, 2.95);
  box(.03, .022, .62, mat("#c9c7c1", { roughness: .5 }), 3.06, FY + .95, 2.6, { cast: false });
  box(.035, .42, .045, steel, 3.26, FY + 1.15, 2.6, { cast: false });
  box(.035, .28, .045, steel, 3.26, FY + 1.15, 2.93, { cast: false });
  const kitchenLamp = light.point("#ffe2b8", .52, 1.82, FY + 1.95, .35, { distance: 8, decay: 1.4 });
  cyl(.012, .012, .52, 6, ink, 1.82, FY + 2.34, .35);
  cyl(.08, .22, .17, 16, mat("#3f454b", { roughness: .5, metalness: .3 }), 1.82, FY + 2.08, .35);
  sphere(.06, basic("#fff0cc"), 1.82, FY + 1.99, .35, { cast: false });

  /* ---------- bath: tiles, wooden soaking tub and stool ---------- */
  rbox(.96, .62, .8, .08, hinoki, 4.62, FY + .32, 2.42);
  box(.72, .025, .56, basic("#a9c7cd", { transparent: true, opacity: .68 }), 4.62, FY + .635, 2.42, { cast: false });
  box(.98, .045, .05, dark, 4.62, FY + .63, 2.02, { cast: false });
  box(.98, .045, .05, dark, 4.62, FY + .63, 2.82, { cast: false });
  box(.045, .54, .82, dark, 4.2, FY + .34, 2.42, { cast: false });
  cyl(.17, .19, .34, 12, hinoki, 4.96, FY + .18, 1.35);
  cyl(.14, .16, .26, 12, hinoki, 4.98, FY + .14, 1.95);
  cyl(.055, .055, .2, 10, hinoki, 4.82, FY + .68, 1.93, { rx: .35 });
  // wall faucet and towel rail
  cyl(.022, .022, .26, 8, steel, 4.93, FY + .74, 2.98);
  box(.03, .03, .22, steel, 4.86, FY + .87, 2.98);
  cyl(.016, .016, .72, 8, steel, 5.31, FY + 1.25, 1.65, { rx: M / 2 });
  box(.04, .46, .26, mat("#d6cdb9", { roughness: .96 }), 5.28, FY + 1.16, 1.5, { cast: false });
  // frosted high window on the east wall
  box(.05, .68, .8, timber, 5.33, 1.98, 2.4);
  box(.045, .56, .68, basic("#f3efe4"), 5.29, 1.98, 2.4, { cast: false });
  box(.05, .05, .68, timber, 5.255, 1.98, 2.4);
  box(.05, .56, .05, timber, 5.255, 1.98, 2.4);

  /* ---------- engawa props ---------- */
  rbox(.56, .075, .56, .035, rust, -2.9, .2, 4.28);
  box(.7, .035, .42, mat("#6f5238", { roughness: .7 }), -1.9, .2, 4.28);
  cyl(.055, .045, .11, 12, mat("#6b7a76", { roughness: .4 }), -1.98, .27, 4.26);
  cyl(.04, .034, .05, 12, white, -1.75, .245, 4.2);
  cyl(.04, .034, .05, 12, white, -1.75, .245, 4.36);
  [[.16, 4.08, .2, 4.08], [.16, 4.62, .2, 4.62]].forEach(([x1, z1, x2, z2], i) => {
    box(.2, .05, .44, paleWood, x1 + .38 * i + .24, .185, 4.3);
  });
  cyl(.19, .15, .3, 12, mat("#a88664", { roughness: .85 }), 4.15, .3, 4.32);
  cyl(.025, .035, .5, 7, mat("#594638", { roughness: .9 }), 4.15, .68, 4.32);
  const engawaLeaves = [];
  [[4.15, 1.1, 4.32, .19], [4.32, 1.2, 4.26, .15], [4.0, 1.24, 4.36, .15]].forEach(([x, y, z, r], i) => {
    engawaLeaves.push(sphere(r, mat(i % 2 ? "#59774d" : "#68865a", { roughness: .95 }), x, y, z, { sy: .8, seg: 9 }));
  });
  // wind chime under the eave
  cyl(.006, .006, .26, 5, ink, .6, 2.36, 4.12);
  const chimeBell = cyl(.055, .06, .12, 10, basic("#d6e8ee"), .6, 2.18, 4.12, { cast: false });
  const chimeStrip = box(.07, .3, .012, basic("#f4e8cf"), .6, 1.98, 4.12, { cast: false });

  /* ---------- interior lamps and sunlight motes ---------- */
  const livingLamp = light.point("#ffd9a3", .58, -3.6, FY + 1.6, -.9, { distance: 9, decay: 1.35 });
  const formalLamp = light.point("#ffe0b0", .34, 3.5, FY + 1.75, -1.9, { distance: 7, decay: 1.4 });
  const steamTex = tex(64, 64, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,248,236,.72)"); rg.addColorStop(.45, "rgba(255,244,228,.26)"); rg.addColorStop(1, "rgba(255,244,228,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { wrap: false });
  const steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 3; i++) {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false, color: 0xfff3df }));
      sp.position.set(2.34, FY + 1.1, -.11);
      ctx.scene.add(sp); steam.push({ sp, ph: i / 3 });
    }
  }

  ctx.onFrame((now, time, dt) => {
    const step = dt || .016;
    waterTex.offset.x = (waterTex.offset.x + step * .008) % 1;
    waterTex.offset.y = (waterTex.offset.y + step * .003) % 1;
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((now * .00016 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(2.34 + Math.sin(p * 6.283 + i * 1.7) * .045 + p * .06, FY + 1.1 + p * .72, -.11 + Math.cos(p * 5.1 + i) * .04);
      const sc = .12 + p * .36;
      s.sp.scale.set(sc, sc * .92, 1);
      s.sp.material.opacity = Math.min(.12, p * .5) * (1 - p) * (1 - p) * 1.5;
    }
    const sway = (arr, amp, speed) => arr.forEach((o, i) => {
      o.rotation.z = Math.sin(t * speed + i * 1.3) * amp;
      o.rotation.x = Math.cos(t * speed * .8 + i * .9) * amp * .5;
    });
    sway(plantLeaves, .035, .8);
    sway(engawaLeaves, .03, .9);
    chimeBell.rotation.z = Math.sin(t * 1.5) * .1;
    chimeStrip.rotation.z = Math.sin(t * 1.5 + .5) * .18;
    chimeStrip.rotation.x = Math.cos(t * 1.2) * .08;
    livingLamp.intensity = .56 + Math.sin(t * 1.8) * .025;
  });

  return {
    fov: 62,
    exposure: .94,
    shots: [
      {
        key: "Arrival",
        title: "Tiled minka behind the garden gate",
        text: "This sample Otsu minka sits behind a low plaster wall, with a broad tiled roof and a long engawa facing the garden.",
        eye: V(7.0, 2.25, 14.2), look: V(-.4, 1.45, 1.2), hold: 3.4
      },
      {
        key: "Engawa",
        title: "A long engawa facing the garden",
        text: "Wide timber boards run the length of the facade, opening from the tatami rooms to the garden and the lake beyond.",
        eye: V(-6.6, 1.75, 8.8), look: V(.5, 1.25, 2.9), hold: 3.1, travel: 4.8,
        via: [V(2.4, 1.9, 10.2), V(-1.2, 1.85, 8.2)]
      },
      {
        key: "Tatami",
        title: "Tatami living room with old beams",
        text: "Renewed tatami mats, a low table and a dark tansu chest sit beneath exposed beams in this quiet sample living room.",
        eye: V(.35, 1.66, 2.15), look: V(-2.8, .8, -.9), hold: 3.1, travel: 4.4,
        via: [V(-2.4, 1.72, 6.2), V(-1.35, 1.7, 4.1), V(-.5, 1.68, 2.9)]
      },
      {
        key: "Alcove",
        title: "Formal room and raised alcove",
        text: "The formal room looks onto a raised alcove with a hanging scroll and a single vase, kept simple for guests.",
        eye: V(3.08, 1.66, .55), look: V(2.85, 1.1, -2.95), hold: 3.1, travel: 4.2,
        via: [V(1.2, 1.68, 1.4), V(2.2, 1.66, .8)]
      },
      {
        key: "Kitchen",
        title: "Renewed kitchen with a wide counter",
        text: "A new counter, sink and tiled backsplash line the side wall, with simple open shelves and a warm pendant light.",
        eye: V(1.35, 1.68, 2.75), look: V(2.0, .95, -.25), hold: 3.0, travel: 4.0,
        via: [V(2.4, 1.68, 1.4), V(1.7, 1.68, 2.1)]
      },
      {
        key: "Bath",
        title: "Bath with a wooden soaking tub",
        text: "Pale tiles and a deep wooden tub make the compact bath feel warm, with a small high window for steam and light.",
        eye: V(3.95, 1.64, 1.55), look: V(4.62, .78, 2.42), hold: 3.1, travel: 3.9,
        via: [V(2.6, 1.66, 2.1), V(3.7, 1.64, 1.85)]
      }
    ]
  };
};
