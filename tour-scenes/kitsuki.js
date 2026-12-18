/* Kitsuki, Oita — invented 1928 samurai townhouse (116 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["kitsuki"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, castle hill light and lamps ---------- */
  sky("#9cc2d9", "#d7e3e2", "#eee7d4", { fog: "#dce4e1", fogNear: 30, fogFar: 115 });
  light.hemi("#d7e9f5", "#776a56", 0.54);
  light.dir("#ffe3b4", 2.05, -8, 11, 10, { tx: 0, ty: 1.2, tz: 1, size: 16, map: 1024 });
  const lampLiving = light.point("#ffd7a2", 0.58, -2.9, 2.2, 2.0, { distance: 7.5, decay: 1.25 });
  const lampKitchen = light.point("#fff0d6", 0.5, 1.1, 2.3, 1.6, { distance: 7, decay: 1.25 });
  const lampGate = light.point("#ffcf92", 0.34, 0.0, 2.25, 9.7, { distance: 5.5, decay: 1.3 });

  /* ---------- procedural textures and materials ---------- */
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f4eedc"); bg.addColorStop(.55, "#efe6cf"); bg.addColorStop(1, "#e7dcc2");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(120,104,78,.05)" : "rgba(255,252,242,.08)"; g.fillRect((i * 37) % w, (i * 53) % h, 1 + (i % 3), 1); }
    g.strokeStyle = "rgba(70,60,45,.16)"; g.lineWidth = 1; g.strokeRect(8, 10, w - 16, h - 20);
    g.fillStyle = "rgba(52,58,54,.30)";
    g.beginPath(); g.moveTo(14, 132); g.quadraticCurveTo(34, 92, 52, 118); g.quadraticCurveTo(68, 84, 86, 116); g.quadraticCurveTo(100, 98, 114, 124); g.lineTo(114, 142); g.lineTo(14, 142); g.closePath(); g.fill();
    g.fillStyle = "rgba(38,42,38,.55)";
    g.beginPath(); g.moveTo(18, 140); g.quadraticCurveTo(40, 112, 58, 132); g.quadraticCurveTo(76, 108, 96, 134); g.lineTo(110, 144); g.lineTo(18, 144); g.closePath(); g.fill();
    g.strokeStyle = "rgba(28,26,22,.72)"; g.lineWidth = 2.2; g.lineCap = "round";
    g.beginPath(); g.moveTo(24, 146); g.quadraticCurveTo(48, 138, 70, 144); g.quadraticCurveTo(88, 148, 106, 142); g.stroke();
    g.lineWidth = 1.4; g.beginPath(); g.arc(46, 56, 14, .4, 5.5); g.stroke();
    g.fillStyle = "#a83a2b"; g.fillRect(w - 28, h - 30, 12, 12);
    g.fillStyle = "rgba(241,233,212,.85)"; g.fillRect(w - 25, h - 27, 3, 3); g.fillRect(w - 21, h - 23, 3, 3);
  }, { rx: 1, ry: 1 });
  const shoji = mat("#ffffff", { map: textures.shoji({ cols: 3, rows: 5, paper: "#f7f1e2", frame: "#4c3828" }), roughness: .9, side: "double" });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9 });
  const extPlaster = mat("#f0ebdf", { map: textures.plaster({ base: "#f0ebdf", seed: 33, rx: 2, ry: 2 }), roughness: .93 });
  const upPlaster = mat("#f4efe5", { map: textures.plaster({ base: "#f4efe5", seed: 35, rx: 2, ry: 1 }), roughness: .93 });
  const gableMat = mat("#f4efe5", { map: textures.plaster({ base: "#f4efe5", seed: 36, rx: 1, ry: 1 }), roughness: .93, side: "double" });
  const intWall = mat("#ece5d7", { map: textures.plaster({ base: "#ece5d7", seed: 37, rx: 1, ry: 2 }), roughness: .95 });
  const timber = mat("#4c3a2b", { map: textures.wood({ base: "#4c3a2b", dark: "#33261c", light: "#67503b", planks: 3, rx: 2, ry: 1, seed: 5 }), roughness: .82 });
  const timberDark = mat("#30241a", { map: textures.wood({ photo: "wood", base: "#30241a", dark: "#1c140e", light: "#4a382a", rx: 2, ry: 1 }), roughness: .8 });
  const fenceWood = mat("#574333", { map: textures.wood({ base: "#524235", dark: "#372b21", light: "#6a5846", planks: 8, rx: 4, ry: 1, seed: 6 }), roughness: .86 });
  const woodFloor = mat("#ffffff", { map: textures.wood({ base: "#96775a", dark: "#6e5640", light: "#b3987c", planks: 8, rx: 4, ry: 4, seed: 4 }), roughness: .7 });
  const woodLight = mat("#ffffff", { map: textures.wood({ base: "#a58667", dark: "#7d6248", light: "#c4a98c", planks: 5, rx: 2, ry: 2, seed: 15 }), roughness: .68 });
  const hinoki = mat("#ffffff", { map: textures.wood({ base: "#cdb595", dark: "#a98f70", light: "#e2cfb3", planks: 6, rx: 2, ry: 2, seed: 8 }), roughness: .66 });
  const tatami = mat("#ffffff", { map: textures.tatami({ base: "#b6ae7e", dark: "#7b774f", rx: 2, ry: 2 }), roughness: .95 });
  const ceilMat = mat("#d9c9aa", { map: textures.wood({ base: "#cfc0a8", dark: "#b0a08a", light: "#e4d8c2", planks: 9, rx: 4, ry: 4, seed: 12 }), roughness: .86 });
  const tileFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#d8d4c7", dark: "#b7b2a4", light: "#e8e4d8", rx: 3, ry: 2 }), roughness: .76 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e3ded1", dark: "#c2bcaa", light: "#f2eee2", rx: 2, ry: 2 }), roughness: .55 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#3e4750", dark: "#252c33", light: "#697681", rx: 4, ry: 3 }), roughness: .72 });
  const roofDark = mat("#2b333a", { map: textures.tile({ photo: "kawara", base: "#2b333a", dark: "#1a2026", light: "#4a555e", rx: 2, ry: 1 }), roughness: .78 });
  const stone = mat("#ffffff", { map: textures.stone({ base: "#928e82", dark: "#66635b", light: "#b1aca0", rx: 2, ry: 2 }), roughness: .94 });
  const stoneDark = mat("#6f6b62", { map: textures.stone({ base: "#6f6b62", dark: "#4b4842", light: "#918d83", rx: 2, ry: 2 }), roughness: .9 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#c3bdae", dark: "#9a9488", light: "#ddd7c9", rx: 5, ry: 4 }), roughness: .95 });
  const moss = mat("#ffffff", { map: textures.grass({ base: "#72864f", dark: "#52643a", light: "#8fa066", rx: 12, ry: 9, seed: 9 }), roughness: .97 });
  const road = mat("#ffffff", { map: textures.gravel({ base: "#9c9a91", dark: "#7b7a73", light: "#b8b5aa", rx: 6, ry: 2 }), roughness: .96 });
  const white = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", rx: 1, ry: 1 }), roughness: .6 });
  const cabinet = mat("#e6dfd1", { map: textures.wood({ photo: "plank", base: "#e6dfd1", dark: "#c9bfae", light: "#f4eee2", planks: 4, rx: 1, ry: 1 }), roughness: .72 });
  const counter = mat("#8f8d85", { map: textures.stone({ photo: "stonefloor", base: "#8f8d85", dark: "#6e6c66", light: "#aaa79e", rx: 2, ry: 1 }), roughness: .5 });
  const dark = mat("#2d2c2b", { map: textures.gravel({ photo: "metal", base: "#2d2c2b", dark: "#1a1a19", light: "#4a4a48", rx: 1, ry: 1 }), roughness: .55, metalness: .25 });
  const steel = mat("#aeb5b8", { map: textures.stone({ photo: "metal", base: "#aeb5b8", dark: "#8a9296", light: "#d0d6d8", rx: 2, ry: 1 }), roughness: .32, metalness: .64 });
  const ceramic = mat("#3b4c52", { map: textures.stone({ photo: "stonefloor", base: "#3b4c52", dark: "#26343a", light: "#566a72", rx: 1, ry: 1 }), roughness: .36 });
  const waterMat = mat("#86b2b8", { map: textures.water({ base: "#3f6f78", light: "#9fd0d6", dark: "#2a4f57", rx: 2, ry: 2 }), roughness: .14, metalness: .15, transparent: true, opacity: .78, depthWrite: false });
  const cushionBlue = mat("#3b4d68", { map: textures.fabric({ base: "#3b4d68", dark: "#29374c", light: "#546b8b", rx: 2, ry: 2 }), roughness: .94 });
  const cushionOchre = mat("#b28a52", { map: textures.fabric({ base: "#b28a52", dark: "#896535", light: "#cbab72", rx: 2, ry: 2 }), roughness: .94 });
  const leafRed = mat("#b3482e", { map: textures.grass({ photo: "leaves", base: "#b3482e", dark: "#7e2f1e", light: "#d86a4a", rx: 2, ry: 2 }), roughness: .9 });
  const leafOrange = mat("#cb6a32", { map: textures.grass({ photo: "leaves", base: "#cb6a32", dark: "#93481f", light: "#e58c55", rx: 2, ry: 2 }), roughness: .9 });
  const leafGreen = mat("#4f6f45", { map: textures.grass({ base: "#4f6f45", dark: "#354d2f", light: "#6e8f60", rx: 2, ry: 2 }), roughness: .94 });
  const leafDark = mat("#3f5c3e", { map: textures.grass({ base: "#3f5c3e", dark: "#2a4029", light: "#587a55", rx: 2, ry: 2 }), roughness: .94 });
  const trunk = mat("#574233", { map: textures.wood({ photo: "bark", base: "#574233", dark: "#3a2b21", light: "#735a46", rx: 2, ry: 2 }), roughness: .9 });
  const glass = mat("#cfe0e6", { transparent: true, opacity: .3, roughness: .12, side: "double", depthWrite: false });
  const mirror = mat("#cfe0e6", { roughness: .06, metalness: .85, envMapIntensity: 1.2 });
  const glowPaper = mat("#f2e6c8", { map: textures.plaster({ photo: "paper", base: "#f2e6c8", rx: 1, ry: 1 }), roughness: .85, emissive: "#ffcf86", emissiveIntensity: .55, side: "double" });
  const glow = basic("#ffe7bd", { side: "double" });

  /* ---------- helpers ---------- */
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || .14, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || .14, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function gableRoof(x, z, w, d, y, rise) {
    const half = d / 2 + .35, ang = Math.atan2(rise, half), len = Math.hypot(half, rise);
    box(w + .7, .15, len, roofMat, x, y + rise / 2, z + half / 2, { rx: ang });
    box(w + .7, .15, len, roofMat, x, y + rise / 2, z - half / 2, { rx: -ang });
    box(w + .8, .16, .34, roofDark, x, y + rise + .02, z);
  }

  /* ---------- ground, street, garden path and approach ---------- */
  plane(150, 150, moss, 0, -.03, 0, { rx: -M / 2, cast: false });
  box(46, .05, 4.6, road, 0, 0, 13.2, { cast: false });
  box(46, .09, .24, stoneDark, 0, .03, 10.95, { cast: false });
  box(46, .06, .2, gravel, 0, 0, 15.62, { cast: false });
  box(1.9, .04, 4.85, gravel, 0, .015, 7.82, { cast: false });
  box(10.9, .15, 8.35, stone, 0, .045, .1, { cast: false });
  /* engawa veranda along the garden front */
  box(7.2, .12, 1.3, woodFloor, -1.95, .13, 4.67, { receive: true });
  box(7.25, .14, .12, timber, -1.95, .16, 5.34);
  box(1.1, .12, .55, stone, -1.95, .06, 5.62, { cast: false });
  [-5.35, -3.45, -1.55, .55].forEach(x => box(.14, 2.28, .14, timber, x, 1.315, 5.28));
  box(7.7, .12, 1.65, roofMat, -1.95, 2.62, 4.62, { rx: .24 });
  box(7.8, .1, .12, timberDark, -1.95, 2.42, 5.4);

  /* ---------- exterior walls with real window and door openings ---------- */
  /* back wall, z = -3.8 */
  wallX(-5.2, -4.5, -3.8, 0, 2.75); wallX(-3.1, .4, -3.8, 0, 2.75);
  wallX(1.9, 3.5, -3.8, 0, 2.75); wallX(4.5, 5.2, -3.8, 0, 2.75);
  wallX(-4.5, -3.1, -3.8, 0, 1.05); wallX(-4.5, -3.1, -3.8, 2.2, 2.75);
  box(1.4, 1.15, .05, shoji, -3.8, 1.625, -3.72);
  box(1.46, .07, .07, timber, -3.8, 1.625, -3.69); box(.07, 1.15, .07, timber, -3.8, 1.625, -3.69);
  rbox(1.5, .06, .16, .015, timber, -3.8, 1.03, -3.68);
  wallX(.4, 1.9, -3.8, 0, 1.15); wallX(.4, 1.9, -3.8, 2.2, 2.75);
  box(1.5, 1.05, .05, glass, 1.15, 1.675, -3.72);
  rbox(1.62, .08, .2, .015, timber, 1.15, 1.13, -3.69);
  box(.06, 1.05, .08, timber, 1.15, 1.675, -3.69); box(1.5, .05, .08, timber, 1.15, 1.675, -3.69);
  wallX(3.5, 4.5, -3.8, 0, 1.5); wallX(3.5, 4.5, -3.8, 2.2, 2.75);
  box(1.0, .7, .05, glass, 4.0, 1.85, -3.72); rbox(1.08, .06, .08, .012, timber, 4.0, 1.51, -3.69);
  rbox(1.16, .06, .16, .015, timber, 4.0, 1.47, -3.67);
  /* left wall, x = -5.2 */
  wallZ(-3.8, -3.2, -5.2, 0, 2.75); wallZ(-1.8, 1.2, -5.2, 0, 2.75); wallZ(2.6, 4.0, -5.2, 0, 2.75);
  wallZ(-3.2, -1.8, -5.2, 0, 1.05); wallZ(-3.2, -1.8, -5.2, 2.15, 2.75);
  box(.05, 1.1, 1.4, shoji, -5.12, 1.6, -2.5);
  box(.07, .07, 1.46, timber, -5.09, 1.6, -2.5); box(.07, 1.1, .07, timber, -5.09, 1.6, -2.5);
  rbox(.16, .06, 1.5, .015, timber, -5.08, 1.02, -2.5);
  wallZ(1.2, 2.6, -5.2, 0, 1.05); wallZ(1.2, 2.6, -5.2, 2.15, 2.75);
  box(.05, 1.1, 1.4, shoji, -5.12, 1.6, 1.9);
  box(.07, .07, 1.46, timber, -5.09, 1.6, 1.9); box(.07, 1.1, .07, timber, -5.09, 1.6, 1.9);
  rbox(.16, .06, 1.5, .015, timber, -5.08, 1.02, 1.9);
  /* right wall, x = 5.2 */
  wallZ(-3.8, .8, 5.2, 0, 2.75); wallZ(1.9, 4.0, 5.2, 0, 2.75);
  wallZ(.8, 1.9, 5.2, 0, 1.05); wallZ(.8, 1.9, 5.2, 2.15, 2.75);
  box(.05, 1.1, 1.1, glass, 5.12, 1.6, 1.35);
  box(.07, .07, 1.18, timber, 5.09, 1.6, 1.35); box(.07, 1.1, .07, timber, 5.09, 1.6, 1.35);
  rbox(.16, .06, 1.2, .015, timber, 5.08, 1.02, 1.35);
  /* front wall, z = 4.0: garden opening left, kitchen window centre, genkan door right */
  wallX(-5.2, -4.9, 4.0, 0, 2.75); wallX(-4.9, -.8, 4.0, 2.25, 2.75);
  box(.16, 2.75, .16, timber, -.85, 1.375, 4.02);
  box(4.0, .1, .14, timber, -2.85, 2.27, 4.03);
  box(.95, 2.02, .05, shoji, -4.4, 1.18, 4.0); box(.95, 2.02, .05, shoji, -3.45, 1.18, 4.06);
  wallX(-.8, .2, 4.0, 0, 2.75); wallX(1.8, 2.9, 4.0, 0, 2.75);
  wallX(.2, 1.8, 4.0, 0, 1.05); wallX(.2, 1.8, 4.0, 2.1, 2.75);
  box(1.6, 1.05, .05, glass, 1.0, 1.575, 4.0);
  rbox(1.7, .08, .2, .015, timber, 1.0, 1.1, 3.98);
  box(.06, 1.05, .08, timber, 1.0, 1.575, 4.0); box(1.6, .05, .08, timber, 1.0, 1.575, 4.0);
  wallX(2.9, 3.2, 4.0, 0, 2.75); wallX(4.4, 5.2, 4.0, 0, 2.75); wallX(3.2, 4.4, 4.0, 2.08, 2.75);
  box(.6, 2.0, .06, shoji, 3.52, 1.05, 3.94); box(1.3, .08, .2, timber, 3.8, 2.1, 3.96);
  box(.55, 2.0, .06, shoji, 4.1, 1.05, 3.98);
  box(.08, 2.05, .1, timber, 3.18, 1.05, 3.95); box(.08, 2.05, .1, timber, 4.42, 1.05, 3.95);
  box(.18, 2.75, .18, timber, -5.13, 1.375, 4.0); box(.18, 2.75, .18, timber, 5.13, 1.375, 4.0);
  box(1.8, .12, .8, stone, 3.8, .05, 4.55, { cast: false });
  box(2.5, .1, 1.15, roofMat, 4.05, 2.58, 4.5, { rx: .24 });

  /* ---------- main tiled roof and plaster gables ---------- */
  const slope = Math.atan2(1.72, 4.75);
  box(12.0, .16, 5.05, roofMat, 0, 3.88, 2.38, { rx: slope });
  box(12.0, .16, 5.05, roofMat, 0, 3.88, -2.38, { rx: -slope });
  box(12.1, .22, .46, roofDark, 0, 4.76, 0);
  box(.32, .32, .56, roofDark, -6.06, 4.76, 0); box(.32, .32, .56, roofDark, 6.06, 4.76, 0);
  box(12.0, .14, .12, timberDark, 0, 3.02, 4.78); box(12.0, .14, .12, timberDark, 0, 3.02, -4.78);
  for (let i = 0; i < 9; i++) {
    const rx = -5.2 + i * 1.3;
    box(.08, .1, .8, timberDark, rx, 3.0, 4.45, { rx: slope, cast: false });
    box(.08, .1, .8, timberDark, rx, 3.0, -4.45, { rx: -slope, cast: false });
  }
  cyl(.07, .07, 12.0, 8, steel, 0, 2.96, 4.86, { rz: M / 2 });
  cyl(.07, .07, 12.0, 8, steel, 0, 2.96, -4.86, { rz: M / 2 });
  cyl(.045, .045, 2.9, 8, steel, -5.86, 1.5, 4.86); cyl(.045, .045, 2.9, 8, steel, 5.86, 1.5, 4.86);
  const gShape = new T.Shape();
  gShape.moveTo(-4.62, 2.75); gShape.lineTo(4.62, 2.75); gShape.lineTo(0, 4.55); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-5.2, 5.2].forEach(x => {
    const gm = new T.Mesh(gGeo, gableMat);
    gm.rotation.y = M / 2; gm.position.x = x; ctx.add(gm, { cast: false });
  });

  /* ---------- raised floors, ceiling and partition walls ---------- */
  box(4.6, .1, 4.03, tatami, -2.85, .11, -1.815, { receive: true });
  box(4.6, .1, 3.80, tatami, -2.85, .11, 2.10, { receive: true });
  box(3.45, .1, 7.78, woodFloor, 1.175, .11, .1, { receive: true });
  box(2.3, .1, 2.82, bathTile, 4.05, .11, -2.38);
  box(2.3, .1, 3.38, woodFloor, 4.05, .11, .72);
  box(2.3, .1, 1.6, tileFloor, 4.05, .11, 3.22);
  box(10.5, .08, 7.95, ceilMat, 0, 2.79, .1, { cast: false });
  [-2.4, .2, 2.8].forEach(z => box(10.3, .12, .14, timber, 0, 2.64, z));
  [.0, 3.0].forEach(x => box(.12, .12, 7.7, timber, x, 2.64, .1));

  /* living / formal divider at z = 0.25 with a wide opening and half-slid shoji */
  box(1.8, 2.75, .12, intWall, -4.3, 1.375, .25);
  box(1.2, 2.75, .12, intWall, -1.1, 1.375, .25);
  box(1.7, .5, .12, intWall, -2.55, 2.5, .25);
  box(.12, 2.75, .15, timber, -3.4, 1.375, .25); box(.12, 2.75, .15, timber, -1.7, 1.375, .25);
  box(.86, 2.02, .05, shoji, -2.97, 1.18, .25);

  /* left wing / kitchen divider at x = -0.5 with two doorways */
  wallZ(-3.8, -2.7, -.5, 0, 2.75, .12, intWall);
  wallZ(-1.5, 1.3, -.5, 0, 2.75, .12, intWall);
  wallZ(2.5, 4.0, -.5, 0, 2.75, .12, intWall);
  wallZ(-2.7, -1.5, -.5, 2.2, 2.75, .12, intWall);
  wallZ(1.3, 2.5, -.5, 2.2, 2.75, .12, intWall);
  [-2.7, -1.5, 1.3, 2.5].forEach(z => box(.14, 2.75, .12, timber, -.5, 1.375, z));

  /* kitchen / right-wing divider at x = 2.9: bath doorway and hall doorway */
  wallZ(-3.8, -2.4, 2.9, 0, 2.75, .12, intWall);
  wallZ(-1.4, .6, 2.9, 0, 2.75, .12, intWall);
  wallZ(1.8, 4.0, 2.9, 0, 2.75, .12, intWall);
  wallZ(-2.4, -1.4, 2.9, 2.2, 2.75, .12, intWall);
  wallZ(.6, 1.8, 2.9, 2.2, 2.75, .12, intWall);
  [-2.4, -1.4, .6, 1.8].forEach(z => box(.14, 2.75, .12, timber, 2.9, 1.375, z));
  box(.05, 2.02, .4, shoji, 2.9, 1.18, -2.2);
  /* bath front wall and genkan partition */
  box(2.3, 2.75, .12, intWall, 4.05, 1.375, -1.0);
  box(.4, 2.75, .12, intWall, 3.1, 1.375, 2.4); box(.75, 2.75, .12, intWall, 4.825, 1.375, 2.4);
  box(1.15, .55, .12, intWall, 3.875, 2.475, 2.4);
  box(.14, 2.75, .14, timber, 3.3, 1.375, 2.4); box(.14, 2.75, .14, timber, 4.45, 1.375, 2.4);
  box(2.1, .12, .16, timber, 4.05, .13, 2.48);

  /* ---------- tatami living room ---------- */
  rbox(1.45, .07, .82, .025, timber, -3.1, .42, 2.25);
  box(1.3, .07, .05, timber, -3.1, .36, 2.6); box(1.3, .07, .05, timber, -3.1, .36, 1.9);
  box(.05, .07, .66, timber, -3.78, .36, 2.25); box(.05, .07, .66, timber, -2.42, .36, 2.25);
  [[-3.7, 2.55], [-2.5, 2.55], [-3.7, 1.95], [-2.5, 1.95]].forEach(([x, z]) => rbox(.08, .24, .08, .015, timberDark, x, .29, z));
  box(.5, .03, .3, timberDark, -3.2, .47, 2.3);
  cyl(.1, .12, .16, 12, ceramic, -3.05, .545, 2.2);
  cyl(.045, .04, .07, 10, white, -3.38, .53, 2.26); cyl(.045, .04, .07, 10, white, -3.03, .53, 2.36);
  rbox(.62, .09, .62, .09, cushionBlue, -2.05, .21, 2.2);
  rbox(.62, .09, .62, .09, cushionOchre, -4.15, .21, 2.2);
  rbox(.48, .92, 1.15, .025, fenceWood, -4.88, .62, 3.05);
  [.32, .58, .84].forEach((y, i) => rbox(.03, .2, 1.0, .012, i % 2 ? fenceWood : timber, -4.63, y, 3.05));
  [.84, .58].forEach((y, i) => rbox(.03, .05, .18, .012, steel, -4.61, y - .04, 3.05 - i * .26));
  cyl(.11, .09, .32, 12, ceramic, -4.86, 1.24, 3.42);
  cyl(.015, .02, .66, 5, timberDark, -4.82, 1.66, 3.38, { rz: .2 });
  [[-.34, .02], [-.12, .08], [.04, .16], [.22, .1], [.12, .26]].forEach(([dz, dr], i) => sphere(.045, i % 2 ? white : cushionOchre, -4.74 + dr, 1.86 + i * .05, 3.38 + dz, { cast: false }));
  /* andon paper floor lamp */
  rbox(.38, .06, .38, .015, timberDark, -1.15, .19, 1.05);
  rbox(.3, .68, .3, .02, glowPaper, -1.15, .59, 1.05);
  [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => rbox(.035, .86, .035, .01, timberDark, -1.15 + dx, .59, 1.05 + dz));
  rbox(.38, .05, .38, .015, timberDark, -1.15, 1.03, 1.05);

  /* ---------- formal room with tokonoma alcove ---------- */
  box(1.85, .16, .68, timberDark, -2.2, .24, -3.4);
  plane(.62, 1.35, scrollMat, -2.2, 1.62, -3.71);
  box(.72, .04, .04, timberDark, -2.2, 2.32, -3.7); box(.72, .04, .04, timberDark, -2.2, .92, -3.7);
  cyl(.1, .08, .34, 12, ceramic, -2.85, .49, -3.4);
  cyl(.012, .018, .62, 5, timberDark, -2.85, .98, -3.4, { rz: -.16 });
  [[-.08, .35], [-.14, .42], [-.02, .48], [-.1, .55]].forEach(([dx, dy], i) => sphere(.05, i % 2 ? cushionOchre : white, -2.85 + dx, 1.22 + dy, -3.4, { cast: false }));
  cyl(.2, .16, .19, 14, ceramic, -1.55, .41, -3.4);
  rbox(1.2, .06, .62, .02, timberDark, -2.3, .44, -1.25);
  box(1.06, .06, .05, timberDark, -2.3, .385, -1.5); box(1.06, .06, .05, timberDark, -2.3, .385, -1.0);
  box(.05, .06, .46, timberDark, -2.84, .385, -1.25); box(.05, .06, .46, timberDark, -1.76, .385, -1.25);
  [[-2.8, -1.5], [-1.8, -1.5], [-2.8, -1.0], [-1.8, -1.0]].forEach(([x, z]) => rbox(.08, .3, .08, .015, timberDark, x, .3, z));
  box(.45, .012, .32, white, -2.45, .477, -1.22); box(.14, .035, .14, dark, -2.05, .465, -1.28);
  rbox(.6, .09, .6, .08, cushionOchre, -2.3, .21, -.55);
  rbox(.42, .85, .75, .025, fenceWood, -.95, .59, -2.9);
  [.36, .62, .88].forEach((y, i) => rbox(.03, .2, .62, .012, i % 2 ? fenceWood : timber, -.72, y, -2.9));
  [.36, .62, .88].forEach(y => rbox(.03, .04, .14, .01, steel, -.70, y, -2.9));
  cyl(.09, .08, .24, 10, ceramic, -.95, 1.14, -2.9);

  /* ---------- rebuilt kitchen and dining area ---------- */
  const steam = [];
  rbox(3.25, .8, .6, .025, cabinet, 1.2, .56, -3.42);
  [0.0, .55, 1.1, 1.65, 2.2].forEach((x, i) => {
    rbox(.5, .62, .025, .012, i % 2 ? cabinet : white, x, .55, -3.11);
    rbox(.04, .16, .04, .012, steel, x + .17, .55, -3.09);
  });
  rbox(3.32, .07, .68, .02, counter, 1.2, .995, -3.42);
  box(.8, .55, .04, bathTile, 0, 1.33, -3.70);
  box(.9, .55, .04, bathTile, 2.35, 1.33, -3.70);
  box(1.5, .075, .04, bathTile, 1.15, 1.0925, -3.70);
  rbox(.62, .045, .42, .015, steel, .55, 1.05, -3.42); rbox(.46, .02, .3, .01, dark, .55, 1.076, -3.42);
  cyl(.025, .025, .3, 8, steel, .55, 1.2, -3.62); rbox(.22, .04, .04, .012, steel, .64, 1.34, -3.62);
  rbox(.66, .03, .46, .012, dark, 1.95, 1.035, -3.42);
  cyl(.12, .12, .02, 12, steel, 1.8, 1.06, -3.42); cyl(.12, .12, .02, 12, steel, 2.1, 1.06, -3.42);
  cyl(.16, .16, .14, 12, dark, 1.8, 1.13, -3.42); cyl(.03, .03, .05, 8, steel, 1.8, 1.22, -3.42);
  cyl(.12, .15, .18, 12, dark, 1.45, 1.13, -3.36); box(.16, .04, .04, timberDark, 1.45, 1.24, -3.36); box(.3, .035, .035, timberDark, 1.45, 1.3, -3.36);
  rbox(1.0, .62, .34, .025, cabinet, .25, 1.77, -3.6); rbox(.04, .16, .04, .012, steel, .48, 1.77, -3.42);
  rbox(.9, .52, .03, .012, cabinet, .25, 1.77, -3.42);
  rbox(1.3, .05, .22, .015, timberDark, 1.95, 1.62, -3.6);
  rbox(.82, .12, .5, .03, steel, 1.95, 2.05, -3.45); box(.28, .7, .28, steel, 1.95, 2.45, -3.55);
  [[1.55, .18], [1.82, .14], [2.1, .17]].forEach(([x, h], i) => cyl(.06, .06, h, 10, i % 2 ? ceramic : white, x, 1.645 + h / 2, -3.6));
  /* fridge near the passage and the dining table */
  rbox(.68, 1.65, .66, .04, white, 2.48, .985, 3.05);
  rbox(.69, .02, .67, .01, dark, 2.48, 1.12, 3.05);
  rbox(.64, .78, .04, .02, white, 2.48, 1.5, 2.695); rbox(.64, .72, .04, .02, white, 2.48, .68, 2.695);
  rbox(.04, .3, .04, .012, steel, 2.2, 1.5, 2.66); rbox(.04, .3, .04, .012, steel, 2.2, .68, 2.66);
  rbox(1.55, .07, .85, .025, woodLight, .95, .73, 1.45);
  box(1.4, .07, .05, woodLight, .95, .67, 1.8); box(1.4, .07, .05, woodLight, .95, .67, 1.1);
  box(.05, .07, .7, woodLight, .2, .67, 1.45); box(.05, .07, .7, woodLight, 1.7, .67, 1.45);
  [[.35, 1.17], [1.55, 1.17], [.35, 1.73], [1.55, 1.73]].forEach(([x, z]) => rbox(.08, .57, .08, .015, timberDark, x, .445, z));
  function chair(cx, cz, backDir) {
    rbox(.42, .06, .42, .02, timber, cx, .46, cz);
    [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => rbox(.05, .42, .05, .012, timberDark, cx + dx, .27, cz + dz));
    rbox(.42, .48, .06, .02, timber, cx, .72, cz + backDir * .2);
    rbox(.36, .06, .36, .02, cushionOchre, cx, .51, cz);
  }
  chair(.95, .72, -1); chair(.95, 2.18, 1);
  [[-.05, 1.45], [1.95, 1.45]].forEach(([x, z]) => {
    cyl(.19, .19, .05, 12, timber, x, .48, z);
    [[-.11, -.11], [.11, -.11], [0, .14]].forEach(([dx, dz]) => cyl(.022, .022, .44, 6, timberDark, x + dx, .25, z + dz));
  });
  cyl(.09, .11, .15, 12, ceramic, .8, .84, 1.4); cyl(.045, .04, .07, 10, white, .58, .81, 1.5); cyl(.045, .04, .07, 10, white, .64, .81, 1.3);
  cyl(.16, .16, .02, 12, white, 1.25, .775, 1.4);
  [[-.07, .06, 1.28, 1.34], [.06, -.04, 1.3, 1.38], [.02, .08, 1.2, 1.44]].forEach(([dx, dz, x, z], i) => sphere(.06, mat(i ? "#e2a43a" : "#d8612f", { map: textures.plaster({ base: i ? "#e2a43a" : "#d8612f", rx: 1, ry: 1 }), roughness: .65 }), x + dx, .85, z + dz, { cast: false }));
  cyl(.012, .012, .7, 6, timberDark, .95, 2.4, 1.45);
  cyl(.08, .3, .24, 16, glowPaper, .95, 2.0, 1.45); sphere(.06, glow, .95, 1.94, 1.45, { cast: false });
  for (let i = 0; i < 3; i++) steam.push(sphere(.09, mat("#ffffff", { transparent: true, opacity: .2, roughness: 1, depthWrite: false }), 1.45, 1.28 + i * .2, -3.36, { seg: 8, cast: false, receive: false }));
  rbox(.3, 1.55, .9, .025, fenceWood, -.34, .94, 3.2);
  rbox(.03, .62, .38, .012, cabinet, -.18, 1.32, 2.98); rbox(.03, .62, .38, .012, cabinet, -.18, 1.32, 3.42);
  rbox(.03, .05, .14, .01, steel, -.16, 1.32, 2.98); rbox(.03, .05, .14, .01, steel, -.16, 1.32, 3.42);
  [0, 1, 2].forEach(i => cyl(.1, .08, .16, 10, i % 2 ? white : ceramic, -.34, 1.82, 2.9 + i * .3));

  /* ---------- hinoki bath ---------- */
  rbox(1.35, .62, 1.0, .08, hinoki, 4.25, .47, -2.85);
  plane(1.05, .72, waterMat, 4.25, .795, -2.85, { rx: -M / 2 });
  rbox(1.4, .07, .1, .02, timberDark, 4.25, .8, -3.38); rbox(1.4, .07, .1, .02, timberDark, 4.25, .8, -2.32);
  rbox(.1, .07, 1.0, .02, timberDark, 3.58, .8, -2.85); rbox(.1, .07, 1.0, .02, timberDark, 4.92, .8, -2.85);
  rbox(.46, .06, .32, .02, hinoki, 3.5, .31, -1.9);
  [[3.3, -2.03], [3.7, -2.03], [3.3, -1.77], [3.7, -1.77]].forEach(([x, z]) => rbox(.05, .26, .05, .012, timber, x, .17, z));
  cyl(.16, .14, .24, 12, hinoki, 3.5, .27, -1.55); cyl(.018, .018, .38, 6, timberDark, 3.5, .48, -1.55, { rx: 1.1 });
  box(.04, .58, .48, mirror, 5.11, 1.6, -2.4);
  rbox(.04, .05, .58, .012, timberDark, 5.085, 1.91, -2.4); rbox(.04, .05, .58, .012, timberDark, 5.085, 1.29, -2.4);
  rbox(.04, .58, .05, .012, timberDark, 5.085, 1.6, -2.69); rbox(.04, .58, .05, .012, timberDark, 5.085, 1.6, -2.11);
  rbox(.9, .05, .18, .015, hinoki, 4.55, 1.12, -1.12);
  [[4.25, "#d9e2df"], [4.5, "#d6b281"], [4.75, "#a9c2d6"]].forEach(([x, c], i) => cyl(.055, .05, .2, 10, mat(c, { map: textures.plaster({ base: c, rx: 1, ry: 1 }), roughness: .5 }), x, 1.25, -1.12));

  /* ---------- hall and tile genkan ---------- */
  rbox(.36, .92, 1.05, .025, fenceWood, 4.88, .62, 1.35);
  rbox(.025, .4, .42, .012, cabinet, 4.69, .62, .98); rbox(.025, .4, .42, .012, cabinet, 4.69, .62, 1.48);
  rbox(.025, .04, .14, .01, steel, 4.67, .62, .98); rbox(.025, .04, .14, .01, steel, 4.67, .62, 1.48);
  cyl(.1, .08, .26, 10, ceramic, 4.88, 1.21, 1.7);
  rbox(.9, .025, .48, .012, fenceWood, 4.05, .17, 1.45);
  [[3.68, 1.25], [4.42, 1.25], [3.68, 1.65], [4.42, 1.65]].forEach(([x, z]) => rbox(.06, .16, .06, .012, timberDark, x, .085, z));
  cyl(.16, .18, .55, 12, ceramic, 3.28, .33, 3.45);
  cyl(.02, .02, .85, 6, timberDark, 3.24, .8, 3.4, { rz: .08 }); cyl(.02, .02, .85, 6, timberDark, 3.32, .8, 3.5, { rz: -.1 });
  rbox(.16, .05, .28, .02, timberDark, 3.95, .085, 3.62, { ry: .25 }); rbox(.16, .05, .28, .02, timberDark, 3.62, .085, 3.72, { ry: -.2 });

  /* ---------- castle-town garden: stones, lantern, maple, pine, basin ---------- */
  [[0.05, 9.2], [-0.25, 8.35], [0.2, 7.55], [-0.15, 6.75], [0.12, 6.0]].forEach(([x, z]) => sphere(.42, stoneDark, x, .025, z, { sy: .12, seg: 10, cast: false }));
  cyl(.38, .46, .24, 8, stone, -2.8, .12, 7.7);
  cyl(.16, .2, 1.0, 8, stone, -2.8, .72, 7.7);
  rbox(.62, .12, .62, .02, stone, -2.8, 1.27, 7.7);
  rbox(.42, .42, .42, .02, stone, -2.8, 1.54, 7.7);
  box(.02, .22, .18, glow, -3.02, 1.54, 7.7); box(.02, .22, .18, glow, -2.58, 1.54, 7.7);
  box(.18, .22, .02, glow, -2.8, 1.54, 7.92); box(.18, .22, .02, glow, -2.8, 1.54, 7.48);
  cyl(.08, .58, .3, 8, stoneDark, -2.8, 1.9, 7.7); sphere(.09, stone, -2.8, 2.1, 7.7);
  const mapleLeaves = [], pinePads = [];
  cyl(.14, .2, 1.9, 8, trunk, 3.9, .95, 7.2);
  cyl(.05, .08, 1.1, 6, trunk, 3.65, 1.95, 7.05, { rz: .55, ry: .4 });
  cyl(.05, .08, 1.05, 6, trunk, 4.15, 2.0, 7.35, { rz: -.5 });
  cyl(.04, .07, .9, 6, trunk, 4.0, 2.25, 7.15, { rz: -.12, ry: .8 });
  [[3.5, 2.55, 7.3, .85], [4.35, 2.6, 7.05, .9], [3.95, 3.05, 7.2, .95], [4.65, 2.35, 7.45, .7], [3.25, 2.15, 7.05, .65], [4.05, 2.7, 7.7, .75]].forEach(([x, y, z, r], i) => {
    const m = sphere(r, i % 2 ? leafOrange : leafRed, x, y, z, { sy: .7, seg: 10, cast: false, receive: false });
    mapleLeaves.push({ m, x, y, z, ph: i * 1.37 });
  });
  cyl(.15, .22, 1.4, 8, trunk, -4.2, .7, 8.4, { rz: .08 });
  cyl(.11, .15, 1.2, 7, trunk, -4.05, 1.8, 8.35, { rz: -.16, ry: .5 });
  cyl(.07, .1, .95, 6, trunk, -3.9, 2.55, 8.3, { rz: .22, ry: 1.2 });
  [[-4.25, 1.55, 8.35, .85, -.3], [-3.65, 2.05, 8.35, .8, .2], [-4.45, 2.25, 8.25, .7, -.15], [-3.75, 2.7, 8.35, .7, .15], [-4.05, 3.05, 8.4, .55, 0]].forEach(([x, y, z, r, rz], i) => {
    const m = sphere(r, i % 2 ? leafGreen : leafDark, x, y, z, { sy: .34, seg: 11, cast: false, receive: false });
    pinePads.push({ m, rz, ph: i * .9 });
  });
  [[-7, 9.5, .42], [-5.6, 9.6, .34], [-3.4, 9.55, .36], [-1.8, 9.6, .3], [2.4, 9.55, .36], [4.9, 9.6, .42], [6.8, 9.5, .4], [-6.2, 5.7, .32], [5.3, 5.75, .34], [2.9, 5.65, .28]].forEach(([x, z, r], i) => sphere(r, i % 2 ? leafGreen : leafDark, x, r * .68, z, { sy: .75, seg: 9, cast: false, receive: false }));
  cyl(.45, .5, .3, 10, stoneDark, 1.9, .15, 6.4); cyl(.34, .34, .03, 12, waterMat, 1.9, .31, 6.4);
  cyl(.025, .025, .8, 6, mat("#87975b", { map: textures.wood({ photo: "bamboo", base: "#87975b", dark: "#5f6d3e", light: "#a8b77a", rx: 1, ry: 1 }), roughness: .7 }), 1.55, .75, 6.4, { rz: -.45 });
  box(.04, .03, .5, timberDark, 2.25, .35, 6.4);
  [[-1.6, 6.2, .32], [2.6, 7.4, .28], [-4.6, 6.6, .36], [5.0, 6.3, .3]].forEach(([x, z, r]) => sphere(r, stoneDark, x, r * .55, z, { sy: .7, seg: 9, cast: false, receive: false }));

  /* ---------- timber garden fence, gate and tiled gate cap ---------- */
  function fenceRun(x0, x1) {
    const w = x1 - x0, cx = (x0 + x1) / 2, n = Math.round(w / .45);
    box(w, .28, .3, stone, cx, .14, 10.25, { cast: false });
    box(w, 1.42, .08, fenceWood, cx, .93, 10.25, { cast: false });
    for (let i = 0; i <= n; i++) { box(.14, 1.58, .15, timberDark, x0 + w * i / n, 1.0, 10.21); box(.2, .06, .21, roofDark, x0 + w * i / n, 1.82, 10.21, { cast: false }); }
    box(w, .09, .16, timberDark, cx, 1.67, 10.25);
    box(w, .06, .14, timberDark, cx, 1.05, 10.17); box(w, .06, .14, timberDark, cx, .52, 10.17);
  }
  fenceRun(-9.5, -1.15); fenceRun(1.15, 9.5);
  [-1.15, 1.15].forEach(x => box(.22, 2.25, .22, timberDark, x, 1.125, 10.25));
  box(2.7, .16, .18, timberDark, 0, 2.08, 10.25);
  const gAng = Math.atan2(.2, .5), gLen = Math.hypot(.5, .2);
  box(3.25, .1, gLen, roofMat, 0, 2.31, 10.0, { rx: -gAng });
  box(3.25, .1, gLen, roofMat, 0, 2.31, 10.5, { rx: gAng });
  box(3.3, .12, .22, roofDark, 0, 2.44, 10.25);

  /* ---------- plaster storehouse and neighbour houses ---------- */
  box(2.9, .2, 2.7, stone, 7.7, .1, 1.95, { cast: false });
  box(2.7, 2.35, 2.5, upPlaster, 7.7, 1.225, 1.95, { receive: true });
  gableRoof(7.7, 1.95, 2.7, 2.5, 2.4, .95);
  box(.95, 1.65, .08, timberDark, 7.5, 1.0, 3.22);
  box(.08, 1.75, .1, timberDark, 7.0, 1.0, 3.24); box(.08, 1.75, .1, timberDark, 8.0, 1.0, 3.24);
  box(1.1, .1, .4, stone, 7.5, .05, 3.5, { cast: false });
  [[7.5, 2.0], [7.5, 1.7]].forEach(([x, y]) => box(.04, .06, .05, steel, x, y, 3.27));
  box(.35, .5, .06, dark, 8.4, 1.85, 3.21);
  function neighbour(x, z, w, h, d) {
    box(w, h, d, upPlaster, x, h / 2 - .02, z, { cast: false });
    gableRoof(x, z, w, d, h - .02, 1.05);
    box(w * .55, .75, .05, glass, x - w * .12, h * .6, z + d / 2 + .035, { cast: false });
    box(w * .26, 1.55, .06, timberDark, x + w * .28, h * .5, z + d / 2 + .035, { cast: false });
  }
  neighbour(-11.4, 3.8, 4.8, 3.1, 5.2); neighbour(11.8, 4.2, 4.4, 2.9, 5.0);

  /* ---------- castle turret on the hill behind the lane ---------- */
  sphere(11, mat("#5d7750", { map: textures.grass({ base: "#5d7750", dark: "#3f5637", light: "#7a9468", rx: 6, ry: 4 }), roughness: .97 }), -14, -.8, -22, { sx: 1.35, sy: .24, sz: .95, seg: 18, cast: false, receive: false });
  box(5.2, 1.1, 4.0, stone, -14, .55, -22, { cast: false });
  box(4.0, 2.2, 3.2, upPlaster, -14, 2.2, -22, { cast: false });
  box(5.3, .22, 4.3, roofDark, -14, 3.42, -22, { cast: false });
  box(2.9, 1.7, 2.4, upPlaster, -14, 4.35, -22, { cast: false });
  box(4.0, .2, 3.3, roofDark, -14, 5.3, -22, { cast: false });
  box(3.1, .24, .46, roofDark, -14, 5.55, -22, { cast: false });
  [-14.95, -13.05].forEach(x => box(.4, .55, .06, dark, x, 2.25, -20.38, { cast: false }));
  [-14.6, -13.4].forEach(x => box(.34, .45, .06, dark, x, 4.3, -20.78, { cast: false }));

  /* ---------- cedars around the plot ---------- */
  function cedar(x, z, h, t) {
    cyl(.1, .15, h * .42, 7, trunk, x, h * .21, z, { cast: false, receive: false });
    const m = t ? leafGreen : leafDark;
    for (let k = 0; k < 4; k++) cyl(0, h * (.2 - k * .032), h * (.34 - k * .03), 9, m, x + (k % 2 ? .05 : -.05), h * (.44 + k * .15), z, { cast: false, receive: false });
  }
  [[-7.8, 9.0, 5.0, 0], [-8.6, 2.6, 5.6, 1], [8.9, 8.8, 5.2, 0], [8.7, -.6, 4.6, 1], [-5.6, -8.8, 6.2, 0], [1.8, -9.6, 5.5, 1], [7.2, -8.4, 5.8, 0], [-12, -9.5, 6.0, 1]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  /* ---------- subtle motion: maple, pine, kettle steam and lamps ---------- */
  ctx.onFrame((now) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < mapleLeaves.length; i++) {
      const o = mapleLeaves[i];
      o.m.position.x = o.x + Math.sin(t * 1.05 + o.ph) * .055;
      o.m.position.z = o.z + Math.cos(t * .85 + o.ph) * .04;
    }
    for (let i = 0; i < pinePads.length; i++) {
      const o = pinePads[i]; o.m.rotation.z = o.rz + Math.sin(t * .62 + o.ph) * .025;
    }
    for (let i = 0; i < steam.length; i++) {
      const p = ((t * .16 + i * .33) % 1 + 1) % 1, sp = steam[i];
      sp.position.set(1.45 + Math.sin(p * 6.283 + i * 1.7) * .06, 1.26 + p * .62, -3.36 + Math.cos(p * 5.2 + i) * .04);
      sp.material.opacity = .2 * (1 - p) * (1 - p);
      const s = .65 + p * .75; sp.scale.set(s, s, s);
    }
  });

  return {
    fov: 60,
    shots: [
      { key: "Lane", title: "A castle-town lane in Kitsuki", text: "This tiled house sits behind a long timber fence on a quiet Kitsuki lane below the old castle hill.", eye: V(0.3, 1.86, 13.5), look: V(-0.5, 1.6, 2.6), hold: 3.2 },
      { key: "Garden", title: "A gravel garden and timber fence", text: "A gravel path leads past a stone lantern, red maple and clipped pine to the deep wooden engawa of this house.", eye: V(3.3, 1.62, 8.9), look: V(-2.8, 1.15, 5.0), hold: 3.1, travel: 4.6, via: [V(0.1, 1.78, 10.4), V(0.9, 1.72, 9.4), V(2.3, 1.66, 9.1)] },
      { key: "Living", title: "Tatami living room with a low table", text: "A low table, tea set and floor cushions sit on new tatami in this bright living room facing the garden and engawa.", eye: V(-1.15, 1.62, 3.45), look: V(-3.5, .75, 1.8), hold: 3.1, travel: 5.2, via: [V(2.4, 1.7, 9.2), V(1.2, 1.68, 7.6), V(0.6, 1.66, 6.2), V(0.2, 1.64, 5.0), V(-1.4, 1.62, 4.65), V(-1.5, 1.62, 3.9)] },
      { key: "Formal", title: "Formal room and tokonoma alcove", text: "A raised alcove, ink scroll and ikebana vase frame the formal tatami room, kept quiet by paper screens and dark timber.", eye: V(-1.35, 1.6, -.9), look: V(-2.45, 1.15, -3.4), hold: 3.1, travel: 4.2, via: [V(-2.1, 1.62, 1.6), V(-2.15, 1.6, .55), V(-2.1, 1.6, -.25)] },
      { key: "Kitchen", title: "Rebuilt kitchen with a window over the sink", text: "Pale cabinets, a stone worktop and a window over the sink bring light into the rebuilt kitchen at the heart of the house.", eye: V(0.1, 1.62, 2.75), look: V(1.25, 1.02, -3.3), hold: 3.1, travel: 5.2, via: [V(-1.35, 1.6, -2.05), V(-0.55, 1.6, -2.1), V(-0.1, 1.62, -1.0), V(-0.25, 1.62, 0.6), V(-0.1, 1.62, 2.0)] },
      { key: "Bath", title: "Hinoki bath with a warm soaking tub", text: "A deep hinoki tub, tiled floor and wooden stool sit beside frosted glass in the rebuilt bath, ready after a day out.", eye: V(3.35, 1.62, -1.25), look: V(4.3, .7, -2.9), hold: 3.2, travel: 4.8, via: [V(-0.15, 1.62, 1.2), V(0.35, 1.62, -0.5), V(1.5, 1.62, -0.9), V(2.35, 1.62, -1.75), V(3.0, 1.62, -1.75)] }
    ]
  };
};
