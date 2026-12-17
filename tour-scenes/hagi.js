window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["hagi"] = function (ctx) {
  const { T, V, textures, mat, basic, box, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and light: clear autumn morning on the Sea of Japan side. */
  sky("#8fb4cf", "#d9e0d8", "#f0e7d3", { fog: "#dbe1da", fogNear: 30, fogFar: 115 });
  light.hemi("#d9e6f2", "#756552", 0.52);
  light.dir("#ffe3b8", 1.85, -9, 11, 9, { tx: 0, ty: 1.2, tz: -0.8, size: 16, map: 1024 });

  /* Palette and surfaces. */
  const extPlaster = mat("#f1ece0", { map: textures.plaster({ base: "#f1ece0", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const streetPlaster = mat("#efe9dc", { map: textures.plaster({ base: "#efe9dc", seed: 12, rx: 4, ry: 1 }), roughness: .93 });
  const intPlaster = mat("#ece4d4", { map: textures.plaster({ base: "#ece4d4", seed: 4, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4c3929", { map: textures.wood({ base: "#4c3929", dark: "#302216", light: "#68503a", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#7a583e", { map: textures.wood({ base: "#7a583e", dark: "#533924", light: "#987252", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const lightWood = mat("#b08a60", { map: textures.wood({ base: "#b08a60", dark: "#876544", light: "#caa57a", planks: 6, rx: 3, ry: 2 }), roughness: .72 });
  const floorWood = mat("#9c7650", { map: textures.wood({ base: "#9c7650", dark: "#735333", light: "#b58e66", planks: 8, rx: 5, ry: 3 }), roughness: .7 });
  const ceilingWood = mat("#8b6a4b", { map: textures.wood({ base: "#8b6a4b", dark: "#654a33", light: "#a4805d", planks: 9, rx: 5, ry: 4 }), roughness: .85, side: "double" });
  const bathWood = mat("#c79a63", { map: textures.wood({ base: "#c79a63", dark: "#9c7042", light: "#dfb684", planks: 5, rx: 2, ry: 1 }), roughness: .66 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: false, base: "#414b55", dark: "#29323a", light: "#6b7884", rx: 7, ry: 3 }), roughness: .74 });
  const ridgeMat = mat("#333c44", { roughness: .6 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ base: "#8f8b80", dark: "#615e56", light: "#aca89c", rx: 3, ry: 2 }), roughness: .93 });
  const grassMat = mat("#6f8650", { map: textures.grass({ base: "#6f8650", dark: "#4e6539", light: "#8ca064", rx: 12, ry: 10, seed: 6 }), roughness: .97 });
  const mossMat = mat("#5d7446", { map: textures.grass({ base: "#5d7446", dark: "#405934", light: "#7a8e5a", rx: 3, ry: 3, seed: 9 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#c5beae", dark: "#9c9587", light: "#ded8ca", rx: 3, ry: 2 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ae7e", dark: "#78744c", rx: 3, ry: 3 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5a4030" }), roughness: .9, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e6", { transparent: true, opacity: .28, roughness: .16, side: "double" });
  const white = mat("#f2efe7", { roughness: .55 });
  const steel = mat("#aeb5b8", { roughness: .32, metalness: .62 });
  const black = mat("#272a2c", { roughness: .5 });
  const ceramic = mat("#44524a", { roughness: .4 });
  const ink = mat("#2b2d2f", { roughness: .55 });
  const asphalt = mat("#7f8488", { roughness: .96 });
  const indigo = mat("#ffffff", { map: textures.fabric({ photo: false, base: "#33465e", dark: "#223247", light: "#4b627e", rx: 2, ry: 2 }), roughness: .94 });
  const mapleMat = mat("#b4492a", { roughness: .9 });
  const mapleMat2 = mat("#cf7a32", { roughness: .9 });
  const leafMat = mat("#4f6f45", { roughness: .95 });
  const leafMat2 = mat("#638256", { roughness: .95 });
  const warmPaper = basic("#ffe7bd", { side: "double" });

  /* Small procedural tile and scroll patterns. */
  const floorTileTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#b9b1a1"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#8c8679"; g.lineWidth = 2;
    for (let i = 0; i <= 2; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(3, 3, 24, 24);
  }, { rx: 3, ry: 2 });
  const floorTileMat = mat("#ffffff", { map: floorTileTex, roughness: .68 });
  const wallTileTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#e8e4d8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#c4bfb0"; g.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(2, 2, 11, 2);
  }, { rx: 2, ry: 2 });
  const wallTileMat = mat("#ffffff", { map: wallTileTex, roughness: .5 });
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#ded2b6"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#c9b991"; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 12, w, 12);
    g.fillStyle = "#3e493f"; g.beginPath(); g.moveTo(12, 98); g.lineTo(30, 58); g.lineTo(42, 74); g.lineTo(52, 44); g.lineTo(64, 98); g.closePath(); g.fill();
    g.fillStyle = "rgba(70,78,66,.55)"; g.beginPath(); g.arc(22, 38, 13, 0, 7); g.fill();
    g.strokeStyle = "#6f5f43"; g.lineWidth = 2; g.strokeRect(4, 4, w - 8, h - 8);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .95, side: "double" });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { cast: false, receive: true }); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { cast: false, receive: true }); }

  /* ---------- ground, street, hills and neighbourhood ---------- */
  plane(110, 110, grassMat, 0, -.03, -8, { rx: -M / 2, cast: false, receive: false });
  box(38, .04, 5.6, asphalt, 0, .015, 7.9, { cast: false, receive: true });
  box(38, .12, .24, stoneMat, 0, .06, 5.02, { cast: false, receive: true });
  box(38, .02, .14, mat("#5d6266", { roughness: .9 }), 0, .022, 5.3, { cast: false, receive: true });
  box(38, .03, .2, mat("#d8d4c8", { roughness: .9 }), 0, .024, 5.62, { cast: false, receive: true });
  const hillMat = mat("#597a59", { roughness: .96 });
  sphere(30, hillMat, -26, 2.4, -36, { sx: 1.4, sy: .4, sz: .9, seg: 20, cast: false, receive: false });
  sphere(27, mat("#4f7152", { roughness: .96 }), 16, 2.8, -40, { sx: 1.35, sy: .4, sz: .85, seg: 20, cast: false, receive: false });
  sphere(24, mat("#67835d", { roughness: .96 }), 34, 2.0, -14, { sx: 1.2, sy: .36, sz: .9, seg: 20, cast: false, receive: false });
  sphere(26, mat("#607c56", { roughness: .96 }), -32, 2.0, -10, { sx: 1.2, sy: .34, sz: .9, seg: 20, cast: false, receive: false });
  function cedar(x, z, h, tone) {
    cyl(.1, .15, h * .48, 7, darkWood, x, h * .24, z, { cast: false, receive: false });
    const m = tone === 0 ? leafMat : leafMat2;
    for (let k = 0; k < 3; k++) cyl(0, h * .19 * (1 - k * .22), h * .32, 9, m, x + (k % 2 ? .05 : -.04), h * (.43 + k * .17), z, { cast: false, receive: false });
  }
  [[-9.4, -8.2, 5.8, 0], [-5.8, -10.4, 6.8, 1], [2.6, -11.2, 6.4, 0], [7.4, -9.4, 7.2, 1], [10.8, -5.2, 5.6, 0], [12.2, 2.4, 6.2, 1], [-12.6, -3.8, 6.0, 1], [-11.8, 3.4, 5.2, 0]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  function neighbour(x, z, w, h, d, body, roof) {
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(x * 2 + z) }), roughness: .93 }), x, h / 2 - .02, z, { cast: false, receive: false });
    box(w + .7, .2, d + .7, mat(roof, { roughness: .85 }), x, h + .12, z, { cast: false, receive: false });
    box(w * .3, .85, .06, basic("#dfe7ea"), x - w * .2, h * .58, z + d / 2 + .04, { cast: false });
    box(w * .2, .68, .06, midWood, x + w * .2, h * .35, z + d / 2 + .04, { cast: false });
  }
  neighbour(-11.4, 1.2, 5.6, 3.8, 5.2, "#eae3d6", "#47525c");
  neighbour(11.2, 1.6, 5.2, 4.0, 5.4, "#e4ded2", "#515d68");
  neighbour(3.8, 12.8, 5.8, 3.4, 4.2, "#e9e1d2", "#4a545e");
  cyl(.1, .13, 6.6, 8, mat("#a9a69e", { roughness: .95 }), 5.5, 3.3, 5.85, { cast: false });
  box(1.4, .08, .08, darkWood, 5.5, 5.9, 5.85, { cast: false });

  /* ---------- street wall, gate and walled garden ---------- */
  function gardenWall(x0, x1) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    box(w, .36, .28, stoneMat, cx, .18, 4.7, { cast: false, receive: true });
    box(w, 1.5, .22, streetPlaster, cx, 1.11, 4.7, { cast: false, receive: true });
    box(w + .12, .1, .66, roofMat, cx, 1.93, 4.7, { cast: false });
    box(w + .12, .07, .2, ridgeMat, cx, 2.0, 4.7, { cast: false });
    const posts = Math.max(1, Math.round(w / 2.2));
    for (let i = 0; i <= posts; i++) { const x = x0 + (w * i) / posts; box(.16, 1.55, .3, darkWood, x, 1.1, 4.7, { cast: false }); }
  }
  gardenWall(-6.4, -2.08);
  gardenWall(-.72, 6.4);
  box(.24, 2.42, .3, darkWood, -2.16, 1.21, 4.7);
  box(.24, 2.42, .3, darkWood, -.64, 1.21, 4.7);
  box(2.42, .12, .92, roofMat, -1.4, 2.38, 4.7, { cast: false });
  box(2.5, .09, .26, ridgeMat, -1.4, 2.47, 4.7, { cast: false });
  box(.68, 1.76, .08, midWood, -1.92, .92, 4.64, { ry: .32, cast: false });
  box(.68, 1.76, .08, midWood, -.88, .92, 4.68, { ry: -.24, cast: false });
  box(1.2, .06, .5, stoneMat, -1.4, .03, 4.62, { cast: false, receive: true });
  plane(1.2, 2.35, gravelMat, -1.4, .014, 3.45, { rx: -M / 2, cast: false, receive: true });
  [[2.72, .34], [3.26, -.06], [3.82, .18], [4.34, -.04]].forEach(([z, dx]) => cyl(.32, .34, .06, 12, stoneMat, -1.4 + dx, .035, z, { cast: false, receive: true }));
  box(1.5, .08, .62, stoneMat, -1.4, .04, 2.45, { cast: false, receive: true });

  /* Walled garden: maple, lantern, shrubs and stone basin. */
  const swayLeaves = [];
  function leafCluster(x, y, z, r, m, sx, sy) {
    const mesh = sphere(r, m, x, y, z, { sx: sx || 1, sy: sy || .82, seg: 9, cast: false, receive: false });
    swayLeaves.push({ m: mesh, x, y, z, ph: x * 1.3 + z * .6 + y * .4 });
    return mesh;
  }
  cyl(.11, .17, 2.5, 8, darkWood, 2.15, 1.25, 3.42, { cast: true, receive: true });
  [[1.72, 2.35, 3.25, -0.55, .6], [2.55, 2.5, 3.6, .6, -.5], [2.25, 2.9, 3.18, .35, .55]].forEach(([x, y, z, rz, rx]) => cyl(.045, .075, 1.35, 6, darkWood, x, y, z, { rz, rx, cast: false }));
  leafCluster(2.15, 3.05, 3.42, .72, mapleMat, 1.15, .72);
  leafCluster(1.55, 2.7, 3.25, .56, mapleMat2, 1.05, .8);
  leafCluster(2.72, 2.74, 3.62, .6, mapleMat, 1.0, .78);
  leafCluster(2.22, 2.5, 3.95, .48, mapleMat2, 1.1, .74);
  leafCluster(1.82, 3.28, 3.68, .46, mapleMat, 1.0, .82);
  leafCluster(2.62, 3.26, 3.18, .44, mapleMat2, 1.05, .8);
  leafCluster(2.05, 2.76, 2.95, .42, mapleMat, 1.0, .76);
  function shrub(x, z, r, m) { leafCluster(x, r * .62, z, r, m, 1.15, .78); }
  shrub(-5.7, 4.0, .42, leafMat); shrub(-5.15, 3.95, .32, leafMat2); shrub(-2.75, 4.0, .38, leafMat); shrub(-2.25, 4.02, .26, leafMat2);
  shrub(3.6, 4.0, .36, leafMat2); shrub(4.35, 3.96, .44, leafMat); shrub(5.5, 4.02, .36, leafMat); shrub(1.25, 4.1, .25, leafMat2);
  function gardenLantern(x, z, s) {
    box(.52 * s, .12, .52 * s, stoneMat, x, .06, z, { cast: false });
    cyl(.11 * s, .14 * s, .78 * s, 8, stoneMat, x, .5 * s, z, { cast: false });
    box(.44 * s, .36 * s, .44 * s, stoneMat, x, 1.05 * s, z, { cast: false });
    box(.16 * s, .2 * s, .46 * s, basic("#f6e2b4"), x, 1.05 * s, z, { cast: false });
    box(.46 * s, .18 * s, .18 * s, basic("#f6e2b4"), x, 1.05 * s, z, { cast: false });
    sphere(.36 * s, stoneMat, x, 1.32 * s, z, { sy: .45, seg: 8, cast: false });
    sphere(.07 * s, stoneMat, x, 1.5 * s, z, { sy: 1.2, seg: 6, cast: false });
  }
  gardenLantern(.35, 4.02, 1.0);
  cyl(.34, .4, .4, 12, stoneMat, -4.45, .2, 3.8, { cast: false, receive: true });
  cyl(.25, .25, .03, 12, mat("#4d6a6a", { roughness: .15, metalness: .2 }), -4.45, .41, 3.8, { cast: false });
  cyl(.025, .03, .85, 6, mat("#8d8a4d", { roughness: .8 }), -4.25, .62, 3.72, { rz: 1.05, cast: false });

  /* Garden behind the house, seen through the living-room shoji. */
  plane(10, 3.4, mossMat, 0, .004, -5.65, { rx: -M / 2, cast: false, receive: true });
  [[-3.2, .012, -4.55, .3], [-1.9, .012, -5.1, .26], [-2.5, .012, -5.95, .3], [1.7, .012, -5.0, .28], [2.9, .012, -5.6, .32]].forEach(([x, y, z, r]) => cyl(r, r + .02, .05, 10, stoneMat, x, y, z, { cast: false }));
  [[-4.6, -6.4, 4.4, 0], [-2.2, -7.5, 5.2, 1], [1.2, -7.4, 4.8, 0], [4.4, -6.6, 5.0, 1]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  for (let i = 0; i < 9; i++) box(2.1, .075, .075, mat("#8d824d", { roughness: .85 }), -4.4 + i * 1.1, 1.15, -7.1, { cast: false });
  for (let i = 0; i < 9; i++) cyl(.04, .04, 1.1, 6, mat("#7d7243", { roughness: .88 }), -4.4 + i * 1.1, .55, -6.85, { cast: false });

  /* ---------- house shell ---------- */
  box(9.5, .26, 6.3, stoneMat, 0, -.15, -.875, { cast: false, receive: true });
  box(11.2, .16, 4.23, roofMat, 0, 3.45, .925, { rx: .55, cast: false });
  box(11.2, .16, 4.23, roofMat, 0, 3.45, -2.675, { rx: -.55, cast: false });
  box(11.45, .18, .34, ridgeMat, 0, 4.57, -.875, { cast: false });
  cyl(.105, .105, 11.35, 10, ridgeMat, 0, 4.68, -.875, { rz: M / 2, cast: false });
  box(11.25, .15, .14, darkWood, 0, 2.42, 2.66, { cast: false });
  box(11.25, .15, .14, darkWood, 0, 2.42, -4.42, { cast: false });
  [[2.65, 2.95, 3.02], [2.95, 3.25, 2.55], [3.25, 3.55, 2.08], [3.55, 3.85, 1.6], [3.85, 4.15, 1.1], [4.15, 4.42, .55]].forEach(([y0, y1, hw]) => {
    box(.14, y1 - y0, hw * 2, extPlaster, -4.6, (y0 + y1) / 2, -.875, { cast: false, receive: true });
    box(.14, y1 - y0, hw * 2, extPlaster, 4.6, (y0 + y1) / 2, -.875, { cast: false, receive: true });
  });
  /* Front wall (z = 2.15): entry door and kitchen window openings. */
  wallX(-4.6, -2.05, 2.15, 0, 2.65, .14, extPlaster);
  wallX(-2.05, -.75, 2.15, 2.05, 2.65, .14, extPlaster);
  wallX(-.75, .35, 2.15, 0, 2.65, .14, extPlaster);
  wallX(.35, 2.75, 2.15, 0, .98, .14, extPlaster);
  wallX(.35, 2.75, 2.15, 2.12, 2.65, .14, extPlaster);
  wallX(2.75, 4.6, 2.15, 0, 2.65, .14, extPlaster);
  /* Left wall (x = -4.6): living-room shoji window. */
  wallZ(-3.9, -2.3, -4.6, 0, 2.65, .14, extPlaster);
  wallZ(-2.3, -.7, -4.6, 0, .95, .14, extPlaster);
  wallZ(-2.3, -.7, -4.6, 2.1, 2.65, .14, extPlaster);
  wallZ(-.7, 2.15, -4.6, 0, 2.65, .14, extPlaster);
  /* Right wall (x = 4.6): kitchen window. */
  wallZ(-3.9, .6, 4.6, 0, 2.65, .14, extPlaster);
  wallZ(.6, 1.9, 4.6, 0, 1.0, .14, extPlaster);
  wallZ(.6, 1.9, 4.6, 2.05, 2.65, .14, extPlaster);
  wallZ(1.9, 2.15, 4.6, 0, 2.65, .14, extPlaster);
  /* Back wall (z = -3.9): living shoji opening and formal-room window. */
  wallX(-4.6, -3.4, -3.9, 0, 2.65, .14, extPlaster);
  wallX(-3.4, -1.3, -3.9, 0, .25, .14, extPlaster);
  wallX(-3.4, -1.3, -3.9, 2.15, 2.65, .14, extPlaster);
  wallX(-1.3, 2.2, -3.9, 0, 2.65, .14, extPlaster);
  wallX(2.2, 4.0, -3.9, 0, .9, .14, extPlaster);
  wallX(2.2, 4.0, -3.9, 2.1, 2.65, .14, extPlaster);
  wallX(4.0, 4.6, -3.9, 0, 2.65, .14, extPlaster);
  /* Timber posts and beams around the shell. */
  [[-4.6, 2.15], [4.6, 2.15], [-4.6, -3.9], [4.6, -3.9], [-.75, 2.15], [.35, 2.15], [2.75, 2.15]].forEach(([x, z]) => box(.2, 2.66, .2, darkWood, x, 1.33, z, { cast: false }));
  box(9.4, .17, .12, darkWood, 0, 2.52, 2.24, { cast: false });
  box(9.4, .17, .12, darkWood, 0, 2.52, -3.99, { cast: false });
  box(1.7, .1, .9, roofMat, -1.4, 2.36, 2.61, { rx: .24, cast: false });
  /* Interior ceiling and beams. */
  plane(9.06, 5.91, ceilingWood, 0, 2.57, -.875, { rx: M / 2, cast: false, receive: false });
  box(9.1, .16, .14, darkWood, 0, 2.45, -2.7, { cast: false });
  box(9.1, .16, .14, darkWood, 0, 2.45, -1.0, { cast: false });
  box(9.1, .16, .14, darkWood, 0, 2.45, .7, { cast: false });
  /* Front door panels and kitchen shoji window. */
  function doorPanel(x) {
    box(.45, 2.0, .055, darkWood, x, 1.03, 2.17, { cast: false });
    box(.34, 1.74, .02, shojiMat, x, 1.08, 2.205, { cast: false });
    box(.34, 1.74, .02, shojiMat, x, 1.08, 2.135, { cast: false });
  }
  doorPanel(-1.85); doorPanel(-.95);
  box(2.55, .1, .16, darkWood, 1.55, .97, 2.23, { cast: false });
  box(2.55, .1, .16, darkWood, 1.55, 2.13, 2.23, { cast: false });
  [.38, 2.72].forEach(x => box(.12, 1.25, .16, darkWood, x, 1.55, 2.23, { cast: false }));
  box(2.3, 1.06, .03, shojiMat, 1.55, 1.55, 2.17, { cast: false });
  [.95, 1.55, 2.15].forEach(x => box(.05, 1.06, .07, darkWood, x, 1.55, 2.2, { cast: false }));
  box(.03, .96, .7, glassMat, 4.52, 1.525, 1.25, { ry: -M / 2, cast: false });
  [.6, 1.9].forEach(z => box(.08, 1.1, .08, darkWood, 4.54, 1.525, z, { cast: false }));
  [.98, 2.05].forEach(y => box(.08, .08, 1.3, darkWood, 4.54, y, 1.25, { cast: false }));
  box(.03, 1.06, .8, shojiMat, -4.54, 1.52, -1.5, { ry: M / 2, cast: false });
  [-2.3, -.7].forEach(z => box(.1, 1.22, .1, darkWood, -4.56, 1.52, z, { cast: false }));
  box(.1, .1, 1.6, darkWood, -4.56, 2.12, -1.5, { cast: false });
  /* Back-wall shoji panels and frames. */
  box(.9, 1.85, .03, shojiMat, -2.95, 1.2, -3.82, { cast: false });
  [2.2, 3.1, 4.0].forEach(x => box(.09, 1.3, .1, darkWood, x, 1.5, -3.84, { cast: false }));
  [.9, 2.1].forEach(y => box(1.86, .09, .1, darkWood, 3.1, y, -3.84, { cast: false }));
  box(1.76, 1.14, .03, shojiMat, 3.1, 1.5, -3.82, { cast: false });
  box(.09, 1.98, .1, darkWood, -3.4, 1.2, -3.84, { cast: false });
  box(.09, 1.98, .1, darkWood, -1.3, 1.2, -3.84, { cast: false });
  box(2.1, .09, .1, darkWood, -2.35, 2.15, -3.84, { cast: false });

  /* ---------- floors ---------- */
  plane(4.08, 4.38, tatamiMat, -2.49, .012, -1.64, { rx: -M / 2, receive: true });
  plane(4.98, 2.38, tatamiMat, 2.04, .012, -2.64, { rx: -M / 2, receive: true });
  plane(4.98, 3.53, floorWood, 2.04, .008, .315, { rx: -M / 2, receive: true });
  plane(2.13, 1.53, floorWood, -3.465, .008, 1.315, { rx: -M / 2, receive: true });
  plane(1.85, 1.53, floorTileMat, -1.475, .014, 1.315, { rx: -M / 2, receive: true });
  box(4.1, .03, .05, darkWood, -2.49, .02, .53, { cast: false });
  box(.05, .03, 4.38, darkWood, -.49, .02, -1.64, { cast: false });
  box(1.9, .1, .12, darkWood, -1.475, .05, .56, { cast: false });
  box(.1, .12, 2.3, darkWood, -.45, .06, -.6, { cast: false });
  box(.12, .06, 2.3, darkWood, -.45, 1.46, -2.79, { cast: false });

  /* ---------- living room ---------- */
  box(1.55, .07, .82, midWood, -2.35, .35, -1.75);
  [[-3.02, -2.08], [-1.68, -2.08], [-3.02, -1.42], [-1.68, -1.42]].forEach(([x, z]) => box(.07, .31, .07, darkWood, x, .155, z));
  box(.42, .025, .28, black, -2.2, .397, -1.7);
  sphere(.105, ceramic, -2.24, .47, -1.72, { sy: .8, seg: 12 });
  cyl(.016, .02, .13, 6, ceramic, -2.11, .49, -1.72, { rz: -1.05 });
  cyl(.045, .04, .085, 10, white, -2.0, .44, -1.64);
  cyl(.045, .04, .085, 10, white, -1.98, .44, -1.79);
  box(.58, .07, .58, indigo, -2.35, .045, -1.02);
  box(.58, .07, .58, indigo, -2.35, .045, -2.48);
  box(.58, .07, .58, indigo, -3.22, .045, -1.75);
  box(.55, 1.02, 1.15, darkWood, -4.2, .51, -2.85);
  [.28, .52, .76, .96].forEach(y => { box(.04, .19, .98, midWood, -3.92, y, -2.85); box(.05, .035, .16, ink, -3.9, y, -2.85); });
  box(.34, .04, .34, darkWood, -4.12, .03, -.15, { cast: false });
  box(.34, .56, .34, warmPaper, -4.12, .36, -.15);
  [[-4.28, -.3], [-3.96, -.3], [-4.28, 0], [-3.96, 0]].forEach(([x, z]) => box(.035, .64, .035, darkWood, x, .34, z));
  cyl(.14, .17, .26, 12, ceramic, -1.55, .13, -3.05);
  leafCluster(-1.55, .72, -3.05, .28, leafMat, 1.0, 1.0);
  leafCluster(-1.38, .86, -3.02, .22, leafMat2, .95, .95);
  box(.07, .03, 1.2, darkWood, -4.45, 1.86, -1.5, { cast: false });
  sphere(.09, ceramic, -4.42, 1.98, -1.2, { sy: 1.1, seg: 10 });

  /* ---------- formal room: shoji partition, tokonoma and table ---------- */
  [-3.8, -3.13, -2.46, -1.79].forEach(z => box(.09, 2.1, .09, darkWood, -.45, 1.05, z, { cast: false }));
  box(.07, .09, 2.16, darkWood, -.45, 2.1, -2.79, { cast: false });
  box(.07, .09, 2.16, darkWood, -.45, .06, -2.79, { cast: false });
  [-3.46, -2.79, -2.12].forEach(z => box(.04, 1.94, .62, shojiMat, -.45, 1.06, z, { cast: false }));
  box(.1, .42, 2.08, intPlaster, -.45, 2.34, -2.79, { cast: false });
  box(.16, .18, 2.32, darkWood, -.45, 2.47, -.6, { cast: false });
  box(.14, 2.56, .14, darkWood, -.45, 1.28, -1.77, { cast: false });
  box(.14, 2.56, .14, darkWood, -.45, 1.28, .55, { cast: false });
  box(1.45, .14, .72, darkWood, 1.25, .07, -3.47, { cast: false, receive: true });
  box(.06, 2.05, .08, darkWood, .5, 1.14, -3.76, { cast: false });
  box(.06, 2.05, .08, darkWood, 2.0, 1.14, -3.76, { cast: false });
  box(1.66, .14, .12, darkWood, 1.25, 2.2, -3.72, { cast: false });
  box(.56, 1.32, .03, scrollMat, 1.25, 1.5, -3.83, { cast: false });
  box(.68, .045, .045, darkWood, 1.25, 2.17, -3.81, { cast: false });
  box(.68, .045, .045, darkWood, 1.25, .83, -3.81, { cast: false });
  cyl(.09, .12, .26, 12, ceramic, 1.76, .27, -3.48);
  cyl(.015, .022, .52, 6, darkWood, 1.78, .61, -3.48, { rz: -.28 });
  leafCluster(1.92, .86, -3.48, .16, mapleMat2, 1.1, .85);
  leafCluster(1.68, .76, -3.46, .12, mapleMat, .95, .85);
  box(1.3, .06, .72, lightWood, 2.3, .36, -2.55);
  [[1.76, -2.85], [2.84, -2.85], [1.76, -2.25], [2.84, -2.25]].forEach(([x, z]) => box(.065, .32, .065, darkWood, x, .16, z));
  box(.3, .025, .22, ink, 2.15, .4, -2.55);
  cyl(.016, .02, .22, 6, darkWood, 2.55, .42, -2.6, { rz: .25 });
  box(.58, .07, .58, indigo, 1.55, .045, -2.05);
  box(.58, .07, .58, indigo, 3.05, .045, -2.05);

  /* ---------- genkan and vine-covered entry details ---------- */
  box(1.5, .42, .42, midWood, -3.45, .21, 1.9);
  box(1.35, .06, .37, indigo, -3.45, .45, 1.9);
  cyl(.13, .16, .46, 10, ceramic, -2.22, .23, 1.9);
  cyl(.018, .02, .82, 6, ink, -2.19, .61, 1.88, { rz: .12 });
  cyl(.018, .02, .78, 6, midWood, -2.26, .58, 1.93, { rz: -.1 });
  box(.36, .05, .16, darkWood, -2.92, .03, 1.58, { cast: false });
  box(.19, .045, .27, white, -2.98, .07, 1.58);
  box(.19, .045, .27, white, -2.78, .07, 1.6);
  box(.28, .04, .28, darkWood, -4.32, 1.7, 1.95, { cast: false });
  [.3, .6, .9].forEach(x => box(.06, .16, .06, darkWood, -4.6 + x, 1.62, 1.99, { cast: false }));
  const norenSway = [];
  function norenPanel(x) { const m = box(.36, .5, .025, indigo, x, 1.78, 2.3, { cast: false }); norenSway.push({ m, x, ph: x * 2.1 }); return m; }
  cyl(.025, .025, 1.5, 8, darkWood, -1.4, 2.06, 2.31, { rz: M / 2, cast: false });
  norenPanel(-1.79); norenPanel(-1.01);

  /* ---------- kitchen ---------- */
  box(2.4, 1.15, .03, wallTileMat, 1.6, 1.57, 2.06, { cast: false });
  box(3.6, .82, .56, midWood, 2.35, .41, 1.77);
  [.94, 1.74, 2.54, 3.34].forEach(x => { box(.68, .7, .03, lightWood, x, .43, 1.485); box(.16, .03, .05, ink, x, .58, 1.46); });
  box(3.68, .07, .62, stoneMat, 2.35, .855, 1.77);
  box(.62, .045, .38, steel, 1.2, .888, 1.74);
  cyl(.022, .022, .3, 8, steel, 1.2, 1.04, 1.95, { rx: .18 });
  cyl(.018, .018, .22, 8, steel, 1.2, 1.19, 1.86, { rx: 1.1 });
  cyl(.025, .025, .12, 8, steel, 1.42, .97, 1.95, { rz: M / 2 });
  box(.7, .035, .46, black, 2.7, .907, 1.76);
  cyl(.16, .16, .025, 16, ink, 2.53, .936, 1.76);
  cyl(.16, .16, .025, 16, ink, 2.87, .936, 1.76);
  cyl(.16, .14, .2, 12, steel, 2.53, 1.045, 1.76);
  cyl(.17, .17, .025, 12, ink, 2.53, 1.155, 1.76);
  cyl(.035, .035, .07, 8, ink, 2.53, 1.2, 1.76);
  sphere(.11, steel, 2.87, 1.04, 1.76, { sy: .85, seg: 12 });
  cyl(.016, .02, .16, 6, steel, 2.98, 1.06, 1.76, { rz: -1.0 });
  box(.82, .3, .42, steel, 2.7, 2.12, 1.84);
  box(.34, .32, .26, steel, 2.7, 2.41, 1.94);
  box(.86, .62, .34, midWood, 3.65, 1.98, 1.93);
  box(.38, .54, .03, lightWood, 3.46, 1.98, 1.75);
  box(.38, .54, .03, lightWood, 3.84, 1.98, 1.75);
  [3.45, 3.85].forEach(x => box(.03, .14, .04, ink, x, 1.84, 1.73));
  box(1.05, .04, .24, midWood, .8, 1.85, 1.96);
  cyl(.07, .065, .18, 10, ceramic, .56, 1.96, 1.94);
  cyl(.06, .055, .14, 10, white, .75, 1.94, 1.94);
  sphere(.085, ceramic, .96, 1.93, 1.94, { sy: .9, seg: 10 });
  box(1.0, .06, .62, lightWood, 1.4, .73, .78);
  [[1.0, .54], [1.8, .54], [1.0, 1.02], [1.8, 1.02]].forEach(([x, z]) => box(.06, .7, .06, darkWood, x, .35, z));
  sphere(.12, ceramic, 1.3, .82, .78, { sy: .55, seg: 12 });
  box(.42, .03, .26, lightWood, 1.67, .775, .83);
  box(.27, .04, .05, black, 1.67, .81, .85, { ry: .35 });
  cyl(.012, .012, .74, 6, ink, 1.4, 2.18, .8, { cast: false });
  cyl(.06, .24, .18, 16, mat("#fff3d8", { roughness: .7, emissive: "#ffe2a8", emissiveIntensity: .3 }), 1.4, 1.8, .8);

  /* ---------- bath ---------- */
  box(1.63, 2.2, .1, wallTileMat, 3.715, 1.1, -1.3);
  box(1.63, 2.2, .1, wallTileMat, 3.715, 1.1, .1);
  box(.1, 2.2, .3, wallTileMat, 2.9, 1.1, -1.15);
  box(.1, .25, .75, wallTileMat, 2.9, 2.075, -.625);
  box(.1, 2.2, .35, wallTileMat, 2.9, 1.1, -.075);
  box(1.66, .08, .12, darkWood, 3.715, 2.23, -1.3, { cast: false });
  box(1.66, .08, .12, darkWood, 3.715, 2.23, .1, { cast: false });
  box(.12, 1.98, .08, darkWood, 2.9, .99, -1.0, { cast: false });
  box(.12, 1.98, .08, darkWood, 2.9, .99, -.25, { cast: false });
  box(.12, .08, .83, darkWood, 2.9, 1.97, -.625, { cast: false });
  plane(1.55, 1.28, floorTileMat, 3.72, .016, -.6, { rx: -M / 2, receive: true });
  box(.88, .56, .74, bathWood, 4.0, .28, -.52);
  box(.97, .06, .09, bathWood, 4.0, .59, -.87);
  box(.97, .06, .09, bathWood, 4.0, .59, -.17);
  box(.09, .06, .62, bathWood, 3.56, .59, -.52);
  box(.09, .06, .62, bathWood, 4.44, .59, -.52);
  box(.78, .03, .58, mat("#527070", { roughness: .15, metalness: .2 }), 4.0, .598, -.52, { cast: false });
  box(.42, .17, .28, bathWood, 3.35, .085, -.28);
  cyl(.13, .11, .2, 12, midWood, 3.5, .1, -1.02);
  box(.7, .04, .14, midWood, 3.5, 1.35, -1.22);
  cyl(.05, .045, .14, 10, white, 3.36, 1.44, -1.2);
  cyl(.045, .04, .12, 10, ceramic, 3.56, 1.43, -1.21);
  box(.02, .56, .66, basic("#e8f2f4", { side: "double" }), 4.52, 1.72, -.6, { cast: false });
  [1.43, 2.01].forEach(y => box(.06, .06, .74, darkWood, 4.53, y, -.6, { cast: false }));
  [-.94, -.26].forEach(z => box(.06, .64, .06, darkWood, 4.53, 1.72, z, { cast: false }));

  /* ---------- lights ---------- */
  const livingLamp = light.point("#ffd39d", 0.95, -2.3, 2.12, -1.8, { distance: 8.5, decay: 1.32 });
  const kitchenLamp = light.point("#ffe2bc", 0.8, 2.0, 2.1, 1.0, { distance: 7.5, decay: 1.3 });
  const bathLamp = light.point("#eaf3ff", 0.5, 3.65, 2.02, -0.62, { distance: 4.8, decay: 1.3 });

  /* ---------- gentle animation: maple leaves, noren and kettle steam ---------- */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const sm = basic("#fff4e8", { transparent: true, opacity: .12 });
    const sp = sphere(.045, sm, -2.22, .56, -1.72, { seg: 8, cast: false, receive: false });
    steam.push({ sp, sm, ph: i / 3 });
  }
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < swayLeaves.length; i++) {
      const L = swayLeaves[i], k = Math.sin(t * .62 + L.ph);
      L.m.rotation.z = k * .022;
      L.m.rotation.x = Math.cos(t * .49 + L.ph * .8) * .014;
      L.m.position.x = L.x + k * .018;
    }
    for (let i = 0; i < norenSway.length; i++) {
      const N = norenSway[i];
      N.m.rotation.x = Math.sin(t * 1.15 + N.ph) * .075 + Math.sin(t * 2.2 + N.ph) * .018;
      N.m.position.x = N.x + Math.sin(t * .9 + N.ph) * .012;
    }
    for (let i = 0; i < steam.length; i++) {
      const S = steam[i], p = ((t * .22 + S.ph) % 1 + 1) % 1;
      S.sp.position.set(-2.22 + Math.sin(t * .8 + i * 2) * .04 * p, .56 + p * .46, -1.72 + Math.cos(t * .6 + i) * .03 * p);
      const sc = .6 + p * 1.8;
      S.sp.scale.set(sc, sc, sc);
      S.sm.opacity = Math.sin(p * Math.PI) * .16 * (1 - p * .3);
    }
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Street", title: "Samurai street and plaster wall",
        text: "A long white plaster wall and tiled gate mark this sample Hagi house, set on a quiet lane among old samurai residences.",
        eye: V(-6.6, 1.9, 9.0), look: V(-0.4, 1.65, 2.0), hold: 3.4
      },
      {
        key: "Living", title: "Tatami living room",
        text: "The sample living room keeps its tatami, dark timber and low table, with shoji screens opening toward the green rear garden.",
        eye: V(-4.0, 1.64, 0.2), look: V(-1.2, 0.82, -2.2), hold: 3.1, travel: 5.2,
        via: [V(-4.8, 1.72, 7.8), V(-1.8, 1.7, 6.6), V(-1.42, 1.7, 5.2), V(-1.4, 1.68, 4.2), V(-1.4, 1.66, 3.05), V(-1.4, 1.64, 2.35), V(-1.4, 1.62, 1.65), V(-1.4, 1.63, 0.6), V(-1.95, 1.64, 0.22), V(-3.15, 1.64, 0.15)],
        lookVia: [V(-0.5, 1.5, 3.4), V(-1.4, 1.15, 1.7), V(-2.8, 0.95, 0.1), V(-2.1, 0.85, -1.5)]
      },
      {
        key: "Formal", title: "Formal room and alcove",
        text: "Shoji panels separate the formal tatami room, where a hanging scroll and flower vase sit in a quiet timber alcove.",
        eye: V(0.62, 1.62, -1.58), look: V(2.15, 0.95, -3.35), hold: 3.1, travel: 4.4,
        via: [V(-3.5, 1.64, 0.1), V(-2.2, 1.64, -0.35), V(-1.05, 1.64, -0.9), V(-0.25, 1.63, -1.32), V(0.3, 1.62, -1.52)],
        lookVia: [V(-2.4, 0.95, -1.0), V(-1.0, 1.0, -2.1), V(1.2, 1.0, -2.9)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen",
        text: "The sample renewal brings pale counters, a steel sink and a tiled backsplash into the old timber frame, ready for daily cooking.",
        eye: V(0.55, 1.62, 0.55), look: V(2.65, 0.98, 1.72), hold: 3.1, travel: 4.0,
        via: [V(0.8, 1.62, -1.25), V(0.95, 1.62, -0.55), V(0.95, 1.62, -0.05), V(0.62, 1.62, 0.35)],
        lookVia: [V(1.2, 1.0, -0.8), V(1.7, 1.0, 0.95)]
      },
      {
        key: "Bath", title: "Compact tiled bath",
        text: "A hinoki soaking tub, pale tiled walls and a low wooden stool sit in the rebuilt bathroom beside the kitchen.",
        eye: V(3.3, 1.56, -0.85), look: V(4.18, 0.68, -0.42), hold: 3.0, travel: 4.0,
        via: [V(0.5, 1.62, 0.08), V(1.35, 1.62, 0.02), V(2.2, 1.6, -0.22), V(2.84, 1.58, -0.58)],
        lookVia: [V(1.4, 1.05, 0.1), V(3.2, 1.0, -0.45)]
      },
      {
        key: "Garden", title: "Walled garden",
        text: "Inside the plaster wall, a maple tree, stone lantern and mossy stepping-stone path make a private garden for this sample house.",
        eye: V(-2.95, 1.68, 2.55), look: V(1.55, 1.32, 3.7), hold: 3.2, travel: 4.8,
        via: [V(2.75, 1.58, -0.7), V(2.35, 1.6, -0.08), V(1.55, 1.62, -0.02), V(0.7, 1.62, 0.1), V(0.15, 1.62, 0.6), V(0.05, 1.62, 1.15), V(-0.45, 1.62, 1.45), V(-1.1, 1.63, 1.65), V(-1.4, 1.65, 2.05), V(-1.4, 1.67, 2.7), V(-1.85, 1.68, 2.62), V(-2.5, 1.68, 2.57)],
        lookVia: [V(1.6, 1.1, -0.2), V(0.4, 1.2, 0.9), V(-1.35, 1.2, 2.3), V(0.3, 1.3, 3.4)]
      }
    ]
  };
};
