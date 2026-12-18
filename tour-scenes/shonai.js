/* Shonai, Yamagata — invented 1936 tiled farmhouse on the Shonai plain.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["shonai"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, light and distant mountains ---------- */
  sky("#8fb8db", "#cfdfe5", "#edf0df", { fog: "#d8e3e0", fogNear: 38, fogFar: 170 });
  light.hemi("#d7e7f5", "#6f7655", 0.52);
  const sun = light.dir("#ffe6bf", 2.15, 11.5, 14.5, 10.5, { tx: -0.6, ty: 0.6, tz: 0.2, size: 18, map: 1024 });
  const hillMat = mat("#7d97ac", { map: textures.grass({ photo: "grass", base: "#7d97ac", dark: "#6b859b", light: "#90acc1", rx: 6, ry: 3, seed: 12, photo: "grass" }), roughness: .96 });
  sphere(30, hillMat, -40, -8, 118, { sx: 1.5, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(34, mat("#728ea4", { map: textures.grass({ base: "#728ea4", dark: "#617b91", light: "#86a1b8", rx: 6, ry: 3, seed: 13 }), roughness: .96 }), 26, -7, 124, { sx: 1.5, sy: .42, sz: .8, seg: 20, cast: false, receive: false });
  cyl(2, 18, 12, 20, mat("#6f8aa2", { map: textures.grass({ base: "#6f8aa2", dark: "#5d7690", light: "#829db5", rx: 5, ry: 3, seed: 14 }), roughness: .95 }), 4, 3.0, 122, { cast: false, receive: false });
  cyl(0.8, 5.6, 3.6, 20, mat("#e8edf0", { map: textures.plaster({ base: "#e8edf0", rx: 2, ry: 2, seed: 15 }), roughness: .9 }), 4, 8.7, 122, { cast: false, receive: false });

  /* ---------- shared materials and procedural textures ---------- */
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#3e4a55", dark: "#252e36", light: "#6c7a86", rx: 6, ry: 2 }), roughness: .78 });
  const ridgeMat = mat("#2b333b", { map: textures.stone({ photo: "stonefloor", base: "#2b333b", dark: "#1d2329", light: "#3c4750", rx: 2, ry: 1, seed: 3 }), roughness: .7 });
  const extWall = mat("#ede5d4", { map: textures.plaster({ base: "#ede5d4", rx: 2, ry: 1, seed: 5 }), roughness: .92 });
  const intWall = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 2, ry: 1, seed: 9 }), roughness: .95 });
  const kuraWall = mat("#f3eee2", { map: textures.plaster({ base: "#f3eee2", rx: 2, ry: 2, seed: 14 }), roughness: .92 });
  const timber = mat("#4f3a2a", { map: textures.wood({ base: "#4f3a2a", dark: "#332419", light: "#6c523c", planks: 4, rx: 2, ry: 1, seed: 4 }), roughness: .82 });
  const timberDark = mat("#33251b", { map: textures.wood({ photo: "wood", base: "#33251b", dark: "#211711", light: "#4a3629", planks: 2, rx: 2, ry: 1, seed: 4 }), roughness: .82 });
  const postMat = mat("#3f2f23", { map: textures.wood({ photo: "wood", base: "#3f2f23", dark: "#2a1f17", light: "#574334", planks: 2, rx: 2, ry: 1, seed: 6 }), roughness: .85 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#c7a374", dark: "#a17e52", light: "#dcc094", planks: 7, rx: 4, ry: 4, seed: 8 }), roughness: .7 });
  const deckWood = mat("#ffffff", { map: textures.wood({ base: "#a37c52", dark: "#7b5b3b", light: "#c19a6d", planks: 9, rx: 5, ry: 2, seed: 12 }), roughness: .78 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b6ae7c", dark: "#7a7750", rx: 2, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f1e3", frame: "#4c3929" }), roughness: .9, emissive: "#fff1d6", emissiveIntensity: .18, side: "double" });
  const fusumaMat = mat("#ffffff", { map: tex(128, 128, (g, w, h) => {
    g.fillStyle = "#e9e1cd"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(96,110,100,.18)";
    g.beginPath(); g.moveTo(0, h * .7); g.quadraticCurveTo(w * .28, h * .42, w * .52, h * .6); g.quadraticCurveTo(w * .78, h * .78, w, h * .52); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = "rgba(45,45,40,.45)"; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h);
  }, { rx: 1, ry: 1 }), roughness: .92 });
  const glassMat = basic("#d5e7ee", { transparent: true, opacity: .16, depthWrite: false, side: "double", fog: false });
  const frostedMat = basic("#dde9ea", { transparent: true, opacity: .62, depthWrite: false, side: "double" });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#989588", dark: "#706e63", light: "#bbb7a9", rx: 2, ry: 2 }), roughness: .95 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bdb5a4", dark: "#979082", light: "#dbd4c5", rx: 5, ry: 3 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7f9a5b", dark: "#5f7a42", light: "#9cb475", rx: 28, ry: 28, seed: 6 }), roughness: .97 });
  const mossMat = mat("#ffffff", { map: textures.grass({ base: "#637f4e", dark: "#45603a", light: "#7e9a60", rx: 3, ry: 3, seed: 21 }), roughness: .98 });
  const earthMat = mat("#7a6a52", { map: textures.gravel({ photo: "doma", base: "#7a6a52", dark: "#5d503e", light: "#94836b", rx: 3, ry: 1, seed: 7 }), roughness: .98 });
  const whiteMat = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 2, ry: 1, seed: 17 }), roughness: .55 });
  const creamMat = mat("#e7dcc6", { map: textures.plaster({ base: "#e7dcc6", rx: 2, ry: 1, seed: 18 }), roughness: .7 });
  const steel = mat("#9aa2a5", { map: textures.stone({ photo: "metal", base: "#9aa2a5", dark: "#727a7d", light: "#c2cacd", rx: 1, ry: 1, seed: 19 }), roughness: .35, metalness: .6 });
  const black = mat("#272a2c", { map: textures.stone({ photo: "metal", base: "#272a2c", dark: "#16191b", light: "#3d4245", rx: 1, ry: 1, seed: 20 }), roughness: .45, metalness: .35 });
  const ceramic = mat("#3a4a45", { map: textures.stone({ photo: "stonefloor", base: "#3a4a45", dark: "#26332f", light: "#566a63", rx: 1, ry: 1, seed: 21 }), roughness: .35 });
  const ink = mat("#2c2f30", { map: textures.stone({ photo: "metal", base: "#2c2f30", dark: "#1a1d1e", light: "#454a4c", rx: 1, ry: 1, seed: 22 }), roughness: .55, metalness: .45 });
  const cabinetMat = mat("#e8e1d2", { map: textures.wood({ photo: "plank", base: "#e8e1d2", dark: "#cec5b3", light: "#f6f0e4", planks: 4, rx: 2, ry: 1, seed: 23 }), roughness: .65 });
  const counterMat = mat("#dedad0", { map: textures.stone({ photo: "stonefloor", base: "#dedad0", dark: "#bcb7ab", light: "#f0ece3", rx: 2, ry: 1, seed: 24 }), roughness: .4 });
  const kitchenWallTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#f1eee6", dark: "#c9c4b8", light: "#ffffff", rx: 6, ry: 3, seed: 25 }), roughness: .45 });
  const bathTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#dcd6c8", dark: "#b9b1a1", light: "#f3eee2", rx: 3, ry: 3, seed: 26 }), roughness: .55 });
  const bathTileWall = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#dcd6c8", dark: "#b9b1a1", light: "#f3eee2", rx: 3, ry: 2, seed: 27 }), roughness: .5 });
  const waterMat = mat("#7fa8a6", { map: textures.water({ base: "#4f8c92", light: "#bfe6e2", dark: "#2f666c", rx: 2, ry: 2, seed: 28 }), roughness: .12, metalness: .18 });
  const paddyMatA = mat("#ffffff", { map: textures.grass({ photo: "grass", base: "#6f8f4b", dark: "#587a3c", light: "#8aa862", rx: 12, ry: 8, seed: 29 }), roughness: .96 });
  const paddyMatB = mat("#ffffff", { map: textures.grass({ photo: "grass", base: "#7d9a55", dark: "#648445", light: "#97b26c", rx: 10, ry: 7, seed: 30 }), roughness: .96 });
  const emberMat = mat("#ff7d2e", { map: textures.gravel({ photo: "ash", base: "#6b3a20", dark: "#3a2114", light: "#a05f32", rx: 2, ry: 2, seed: 32 }), emissive: "#ff5a12", emissiveIntensity: 1.1, roughness: .65 });
  const flameMat = basic("#ffb24f", { transparent: true, opacity: .55, side: "double", depthWrite: false });
  const scrollMat = mat("#ffffff", { map: tex(128, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#efe6cf"); bg.addColorStop(.5, "#e8dfc8"); bg.addColorStop(1, "#d9ceb4"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.globalAlpha = .55; g.fillStyle = "#b3a992"; g.beginPath(); g.moveTo(w * .06, h * .64); g.quadraticCurveTo(w * .3, h * .3, w * .55, h * .46); g.quadraticCurveTo(w * .8, h * .6, w * .94, h * .38); g.lineTo(w * .94, h * .74); g.quadraticCurveTo(w * .55, h * .62, w * .06, h * .82); g.fill(); g.globalAlpha = 1;
    g.fillStyle = "rgba(52,48,42,.62)"; g.beginPath(); g.moveTo(w * .18, h * .7); g.quadraticCurveTo(w * .44, h * .42, w * .78, h * .58); g.quadraticCurveTo(w * .5, h * .52, w * .18, h * .78); g.fill();
    for (let i = 0; i < 70; i++) { g.strokeStyle = i % 2 ? "rgba(120,104,80,.14)" : "rgba(255,252,240,.22)"; g.lineWidth = .7; const x = (i * 23) % w, y = (i * 41) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (i % 5) - 2, y + 4 + (i % 4)); g.stroke(); }
    g.fillStyle = "#b33a26"; g.fillRect(w - 26, h - 30, 13, 13); g.fillStyle = "rgba(255,240,220,.5)"; g.fillRect(w - 23, h - 27, 7, 7);
    g.strokeStyle = "#4f3a2a"; g.lineWidth = 7; g.strokeRect(0, 0, w, h);
    g.fillStyle = "#2f2318"; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 12, w, 12);
  }, { wrap: false }), roughness: .9 });
  /* shared natural detail materials */
  const barkMat = mat("#4a3a2c", { map: textures.wood({ photo: "bark", base: "#4a3a2c", dark: "#32261c", light: "#63503e", rx: 1, ry: 3, seed: 39 }), roughness: .92 });
  const leafMatA = mat("#6f8f49", { map: textures.grass({ photo: "leaves", base: "#6f8f49", dark: "#4f6c36", light: "#8aab62", rx: 2, ry: 2, seed: 41 }), roughness: .95 });
  const leafMatB = mat("#82a15a", { map: textures.grass({ photo: "leaves", base: "#82a15a", dark: "#607f40", light: "#9bbb72", rx: 2, ry: 2, seed: 42 }), roughness: .95 });
  const leafMatC = mat("#557046", { map: textures.grass({ photo: "leaves", base: "#557046", dark: "#3b5231", light: "#708d5f", rx: 2, ry: 2, seed: 43 }), roughness: .96 });
  const mossRockMat = mat("#5f6a55", { map: textures.gravel({ photo: "mossyrock", base: "#5f6a55", dark: "#454f3f", light: "#7a876e", rx: 1, ry: 1, seed: 61 }), roughness: .96 });
  const fabricIndigo = mat("#43536f", { map: textures.fabric({ base: "#43536f", dark: "#313e54", light: "#5b6d8d", rx: 2, ry: 2, seed: 51 }), roughness: .92 });
  const fabricOchre = mat("#a9834d", { map: textures.fabric({ base: "#a9834d", dark: "#86663a", light: "#c39e66", rx: 2, ry: 2, seed: 52 }), roughness: .92 });
  const fabricGreen = mat("#6e7f5a", { map: textures.fabric({ base: "#6e7f5a", dark: "#536344", light: "#8a9b74", rx: 2, ry: 2, seed: 53 }), roughness: .92 });
  const fabricRust = mat("#7b5b52", { map: textures.fabric({ base: "#7b5b52", dark: "#5d433c", light: "#97746a", rx: 2, ry: 2, seed: 54 }), roughness: .93 });
  const fabricLinen = mat("#ddd2bd", { map: textures.fabric({ photo: "linen", base: "#ddd2bd", dark: "#bdb19a", light: "#f0e7d6", rx: 2, ry: 2, seed: 62 }), roughness: .93 });
  const paperMat = mat("#f4e3c4", { map: textures.plaster({ photo: "paper", base: "#f4e3c4", rx: 1, ry: 1, seed: 47 }), emissive: "#ffe3ae", emissiveIntensity: .45, roughness: .7 });
  const tubWood = mat("#d3b184", { map: textures.wood({ photo: "plank", base: "#d3b184", dark: "#b08c5f", light: "#e3c59b", planks: 5, rx: 2, ry: 1, seed: 31 }), roughness: .68 });

  /* ---------- ground, rice paddies and distant farm scenery ---------- */
  plane(320, 320, grassMat, 0, -0.28, 50, { rx: -M / 2, cast: false });
  plane(26, 5.8, gravelMat, 0, -0.238, 5.75, { rx: -M / 2, cast: false });
  box(120, .04, 3.1, mat("#8d8a82", { map: textures.gravel({ photo: "stonefloor", base: "#8d8a82", dark: "#706d67", light: "#aaa79e", rx: 8, ry: 1, seed: 8 }), roughness: .95 }), 0, -0.225, 9.0, { cast: false });
  box(120, .045, .14, whiteMat, 0, -0.21, 7.5, { cast: false });
  box(120, .045, .14, whiteMat, 0, -0.21, 10.5, { cast: false });
  plane(38, 27, paddyMatA, -18, -0.24, 25.5, { rx: -M / 2, cast: false });
  plane(36, 24, paddyMatB, 19.5, -0.24, 23.5, { rx: -M / 2, cast: false });
  plane(44, 26, paddyMatA, -16, -0.24, 55, { rx: -M / 2, cast: false });
  plane(40, 22, paddyMatB, 26, -0.24, 50, { rx: -M / 2, cast: false });
  box(96, .07, .42, earthMat, 0, -0.205, 12.0, { cast: false });
  box(96, .07, .36, earthMat, 0, -0.205, 41.2, { cast: false });
  box(.4, .07, 27.78, earthMat, 4.7, -0.205, 26.11, { cast: false });
  box(.4, .07, 24, earthMat, -4.2, -0.205, 55, { cast: false });
  box(.42, .045, 27.78, waterMat, 4.7, -0.18, 26.11, { cast: false });

  /* distant farmhouses, cedar line and a utility pole */
  function distantHouse(x, z, w, h, d, wall, roof) {
    box(w, h, d, mat(wall, { map: textures.plaster({ base: wall, rx: 3, ry: 1, seed: 36 }), roughness: .93 }), x, h / 2 - .22, z, { cast: false, receive: false });
    box(w + .7, .22, d + .7, mat(roof, { map: textures.tile({ photo: "kawara", base: roof, dark: "#28323a", light: "#6c7a86", rx: 8, ry: 3, seed: 34 }), roughness: .85 }), x, h + .05, z, { cast: false, receive: false });
  }
  distantHouse(-22, 44, 7.2, 2.6, 5.0, "#e6dfcf", "#495560");
  distantHouse(-10, 49, 6.2, 2.4, 4.6, "#e0d8c6", "#3f4b56");
  distantHouse(27, 39, 6.6, 2.7, 5.0, "#e8e1d2", "#46525d");
  const cedarMat = mat("#3e5c47", { map: textures.grass({ photo: "leaves", base: "#3e5c47", dark: "#2b4434", light: "#557a5f", rx: 2, ry: 3, seed: 37 }), roughness: .96 }), cedarMat2 = mat("#496b52", { map: textures.grass({ photo: "leaves", base: "#496b52", dark: "#34513d", light: "#5f8768", rx: 2, ry: 3, seed: 38 }), roughness: .96 });
  function cedar(x, z, h, tone) {
    cyl(.1, .15, h * .45, 7, timberDark, x, h * .22 - .2, z, { cast: false, receive: false });
    const m = tone ? cedarMat2 : cedarMat, rad = h * .2;
    for (let k = 0; k < 3; k++) cyl(0, rad * (1 - k * .24), h * .32, 9, m, x, h * (.42 + k * .16) - .2, z, { cast: false, receive: false });
  }
  [[-32, 66, 8.5, 0], [-25, 70, 10, 1], [-17, 68, 9, 0], [-8, 72, 11, 1], [2, 70, 8.6, 1], [10, 73, 10.5, 0], [19, 69, 9.2, 1], [29, 72, 11, 0], [38, 67, 9.5, 1]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  cedar(-9.3, 3.9, 6.2, 0);
  cedar(-10.6, -2.8, 7.0, 1);
  cyl(.11, .14, 7.2, 8, mat("#a8a59d", { map: textures.stone({ photo: "stonefloor", base: "#a8a59d", dark: "#85827a", light: "#c4c1b8", rx: 1, ry: 2, seed: 40 }), roughness: .95 }), 10.4, 3.35, 8.1);
  box(1.6, .08, .08, timberDark, 10.4, 6.2, 8.1);
  box(1.1, .07, .07, timberDark, 10.4, 5.72, 8.1);
  cyl(.012, .012, 32, 4, ink, 9.85, 6.28, 9.5, { rx: M / 2, cast: false });
  cyl(.012, .012, 32, 4, ink, 10.95, 6.28, 9.5, { rx: M / 2, cast: false });

  /* low stone walls at the front of the yard, with an open gap for the rice view */
  box(9.5, .44, .26, stoneMat, -8.3, -.04, 8.25, { cast: false });
  box(7.6, .44, .26, stoneMat, 7.4, -.04, 8.25, { cast: false });

  /* ---------- house shell ---------- */
  const HX0 = -5.2, HX1 = 4.0, HZ0 = -3.4, HZ1 = 2.4;
  const wallX = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t, m || extWall, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const wallZ = (z0, z1, x, y0, y1, t, m) => box(t, y1 - y0, z1 - z0, m || extWall, x, (y0 + y1) / 2, (z0 + z1) / 2);

  /* stone foundation and floors (top at y = 0) */
  box(9.7, .34, 6.3, stoneMat, -0.6, -0.18, -0.5);
  box(6.0, .06, 3.6, tatamiMat, -2.2, -.03, 0.6, { receive: true });
  box(6.0, .06, 2.2, tatamiMat, -2.2, -.03, -2.3, { receive: true });
  box(3.2, .06, 3.6, floorWood, 2.4, -.03, 0.6, { receive: true });
  box(3.2, .06, 2.2, bathTile, 2.4, -.03, -2.3, { receive: true });
  box(.08, .025, 5.8, timberDark, 0.8, .012, -0.5, { cast: false });

  /* exterior walls with openings */
  box(.14, 2.55, 5.8, extWall, HX0, 1.275, -0.5);                          /* west wall */
  wallZ(HZ0, 0.1, HX1, 0, 2.55, .14, extWall);                             /* east wall, back of opening */
  wallZ(1.9, HZ1, HX1, 0, 2.55, .14, extWall);
  wallZ(0.24, 1.76, HX1, 2.1, 2.55, .14, extWall);                         /* east opening header */
  plane(.78, 2.02, shojiMat, 3.92, 1.06, 0.48, { ry: -M / 2 });            /* sliding shoji, half open */
  box(.14, 2.6, .14, timber, HX1, 1.3, 0.17);
  box(.14, 2.6, .14, timber, HX1, 1.3, 1.83);

  wallX(-5.2, 0.8, HZ1, 2.15, 2.55, .14, extWall);                         /* front header over shoji */
  [-4.51, -3.71, -2.91, -2.11].forEach(x => plane(.78, 2.05, shojiMat, x, 1.07, 2.38, {}));
  box(6.0, .07, .14, timberDark, -2.2, .035, 2.39, { cast: false });
  [-5.12, -3.31, -2.51, -1.71, -0.9].forEach(x => box(.1, 2.15, .12, timber, x, 1.075, 2.38));
  wallX(-0.9, 0.8, HZ1, 0, 2.55, .14, extWall);
  wallX(0.8, 1.45, HZ1, 0, 2.55, .14, extWall);
  wallX(3.15, 4.0, HZ1, 0, 2.55, .14, extWall);
  wallX(1.45, 3.15, HZ1, 0, .95, .14, extWall);
  wallX(1.45, 3.15, HZ1, 2.0, 2.55, .14, extWall);
  plane(1.7, 1.05, glassMat, 2.3, 1.475, 2.39, {});
  box(1.8, .07, .12, timber, 2.3, 1.01, 2.38);
  box(1.8, .07, .12, timber, 2.3, 1.98, 2.38);
  box(.07, 1.05, .12, timber, 1.45, 1.475, 2.38);
  box(.07, 1.05, .12, timber, 3.15, 1.475, 2.38);

  wallX(-5.2, -4.2, HZ0, 0, 2.55, .14, extWall);                           /* back wall, rear window */
  wallX(-4.2, -2.8, HZ0, 0, 1.05, .14, extWall);
  wallX(-4.2, -2.8, HZ0, 2.0, 2.55, .14, extWall);
  plane(1.4, .95, glassMat, -3.5, 1.525, -3.39, {});
  box(1.5, .07, .12, timber, -3.5, 1.03, -3.38);
  box(1.5, .07, .12, timber, -3.5, 2.02, -3.38);
  box(.07, .95, .12, timber, -4.2, 1.525, -3.38);
  box(.07, .95, .12, timber, -2.8, 1.525, -3.38);
  wallX(-2.8, 2.2, HZ0, 0, 2.55, .14, extWall);
  wallX(2.2, 3.0, HZ0, 0, 1.25, .14, extWall);                             /* bath window */
  wallX(2.2, 3.0, HZ0, 1.95, 2.55, .14, extWall);
  wallX(3.0, 4.0, HZ0, 0, 2.55, .14, extWall);
  plane(.8, .7, frostedMat, 2.6, 1.6, -3.39, {});
  box(.9, .07, .12, timber, 2.6, 1.23, -3.38);
  box(.9, .07, .12, timber, 2.6, 1.97, -3.38);

  /* interior partitions: rear tatami room and bath/utility */
  wallX(-5.2, -3.9, -1.2, 0, 2.55, .1, intWall);
  wallX(-2.7, 0.8, -1.2, 0, 2.55, .1, intWall);
  wallX(-3.9, -2.7, -1.2, 2.1, 2.55, .1, intWall);
  plane(.92, 2.0, fusumaMat, -2.15, 1.03, -1.14, {});
  plane(.92, 2.0, fusumaMat, -1.15, 1.03, -1.14, {});
  box(.1, 2.6, .14, timber, -3.9, 1.3, -1.2);
  box(.1, 2.6, .14, timber, -2.7, 1.3, -1.2);
  wallX(0.8, 1.65, -1.2, 0, 2.55, .1, intWall);
  wallX(2.45, 4.0, -1.2, 0, 2.55, .1, intWall);
  wallX(1.65, 2.45, -1.2, 2.05, 2.55, .1, intWall);
  box(.1, 2.6, .14, timber, 1.65, 1.3, -1.2);
  box(.1, 2.6, .14, timber, 2.45, 1.3, -1.2);
  wallZ(-3.4, -1.2, 0.8, 0, 2.55, .1, intWall);
  box(.18, .18, 3.6, timber, 0.8, 2.46, 0.6);
  box(.14, 2.55, .14, postMat, 0.8, 1.275, -1.2);
  box(.14, 2.55, .14, postMat, 0.8, 1.275, 2.35);
  [-5.1, -2.2, 0.85, 3.9].forEach(x => { box(.16, 2.55, .16, postMat, x, 1.275, 2.35); box(.16, 2.55, .16, postMat, x, 1.275, -3.35); });

  /* ceiling and exposed beams */
  box(9.15, .06, 5.75, mat("#e9e1d1", { map: textures.plaster({ base: "#e9e1d1", rx: 4, ry: 2, seed: 73 }), roughness: .93 }), -0.6, 2.58, -0.5);
  [-2.9, -1.25, 0.45, 2.08].forEach(z => box(9.1, .16, .14, timber, -0.6, 2.45, z));
  [-4.4, -2.4, -0.6, 1.6, 3.5].forEach(x => box(.14, .16, 5.7, timber, x, 2.45, -0.5));

  /* tiled roof, ridge, eaves and gable infill */
  const roofW = 11.15, run = 4.15, rise = 1.62, slopeLen = Math.hypot(run, rise), ang = Math.atan2(rise, run);
  box(roofW, .16, slopeLen, roofMat, -0.6, 4.34 - rise / 2 + .04, -0.5 + run / 2, { rx: ang, cast: true, receive: true });
  box(roofW, .16, slopeLen, roofMat, -0.6, 4.34 - rise / 2 + .04, -0.5 - run / 2, { rx: -ang, cast: true, receive: true });
  cyl(.12, .12, roofW + .12, 8, ridgeMat, -0.6, 4.39, -0.5, { rz: M / 2 });
  [-5.75, 4.55].forEach(x => { box(.26, .3, .62, ridgeMat, x, 4.32, -0.5); box(.22, .22, .22, ridgeMat, x, 4.58, -0.5); });
  box(roofW, .13, .16, timberDark, -0.6, 2.76, 3.68);
  box(roofW, .13, .16, timberDark, -0.6, 2.76, -4.68);
  for (let i = 0; i < 13; i++) box(.08, .09, 1.05, timberDark, -5.75 + i * .85, 2.72, 3.25, { rx: ang });
  for (let i = 0; i < 13; i++) box(.08, .09, .95, timberDark, -5.75 + i * .85, 2.72, -4.25, { rx: -ang, cast: false });
  box(roofW, .07, .09, ink, -0.6, 2.64, 3.74, { cast: false });
  box(roofW, .07, .09, ink, -0.6, 2.64, -4.74, { cast: false });
  cyl(.035, .035, 2.56, 8, ink, -5.29, 1.33, 2.5, { cast: false });
  cyl(.035, .035, 2.56, 8, ink, 4.13, 1.33, 2.5, { cast: false });
  [HX0, HX1].forEach(x => {
    const widths = [5.6, 4.4, 3.2, 2.0, .9];
    widths.forEach((w, i) => box(.15, .36, w, i === 4 ? timberDark : intWall, x, 2.72 + i * .34, -0.5));
    box(.12, .22, 5.75, timberDark, x, 2.68, -0.5);
  });

  /* ---------- engawa, east veranda and small inner garden ---------- */
  box(6.8, .14, 1.35, deckWood, -2.2, -.02, 3.075, { receive: true });
  box(6.9, .12, .12, timberDark, -2.2, .1, 3.72);
  [-5.4, -2.2, 1.0].forEach(x => { cyl(.075, .085, .34, 8, timberDark, x, -.08, 3.55); cyl(.11, .13, .08, 8, stoneMat, x, -.22, 3.55, { cast: false }); });
  box(1.25, .14, 3.8, deckWood, 4.62, -.02, 0.5, { receive: true });
  box(1.3, .12, .12, timberDark, 4.62, .1, 2.38);
  [[5.18, -1.32], [5.18, 2.3]].forEach(([x, z]) => { box(.13, 2.5, .13, timber, x, 1.25, z); });
  box(.13, .16, 3.95, timber, 5.12, 2.55, 0.5);
  box(1.55, .05, .55, stoneMat, 5.55, -.235, 1.25, { cast: false });
  [-4.3, -3.55, -2.8, -2.05, -1.3, -0.55, 0.25, 0.95].forEach((x, i) => box(.42, .06, .32, stoneMat, x, -.21, 4.15 + (i % 2) * .1, { cast: false }));

  /* east inner garden: moss beds, path, stone lantern, tsukubai and maple */
  box(2.25, .08, 3.67, mossMat, 6.4, -.21, 0.865, { cast: false });
  box(.06, 1.1, 3.67, extWall, 7.55, .3, 0.865);
  box(.16, .1, 3.695, roofMat, 7.55, .9, 0.9275);
  box(2.35, 1.1, .06, extWall, 6.4, .3, -1.0);
  box(2.45, .1, .16, roofMat, 6.4, .9, -1.0);
  [[5.75, 1.3], [6.15, 1.05], [6.5, 0.75], [6.35, -0.25]].forEach(([x, z]) => cyl(.27, .29, .07, 10, stoneMat, x, -.16, z, { cast: false }));
  cyl(.26, .3, .08, 8, stoneMat, 6.55, -.16, 0.15, { cast: false });
  box(.26, .16, .26, stoneMat, 6.55, -.07, 0.15);
  cyl(.12, .15, .72, 8, stoneMat, 6.55, .35, 0.15);
  box(.4, .05, .4, stoneMat, 6.55, .7, 0.15);
  [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => box(.06, .35, .06, stoneMat, 6.55 + dx, .88, 0.15 + dz));
  box(.24, .22, .24, basic("#ffe5b0"), 6.55, .88, 0.15);
  cyl(.05, .34, .26, 6, stoneMat, 6.55, 1.18, 0.15);
  sphere(.055, stoneMat, 6.55, 1.36, 0.15, { seg: 8 });
  cyl(.32, .36, .3, 12, stoneMat, 6.35, -.08, 1.9);
  plane(.52, .52, waterMat, 6.35, .075, 1.9, { rx: -M / 2 });
  cyl(.035, .035, .85, 7, mat("#6f8a4a", { map: textures.wood({ photo: "bamboo", base: "#6f8a4a", dark: "#4f6a34", light: "#8fa868", rx: 1, ry: 1, seed: 76 }), roughness: .7 }), 6.05, .44, 1.72, { rz: .25 });
  const mapleTrunk = cyl(.11, .17, 2.0, 8, barkMat, 6.85, .7, 1.35);
  cyl(.04, .055, 1.1, 6, barkMat, 6.55, 1.65, 1.3, { rz: .55, cast: false });
  cyl(.035, .05, .95, 6, barkMat, 7.15, 1.7, 1.45, { rz: -.5, cast: false });
  [[6.55, 2.0, 1.1, .75], [7.0, 2.35, 1.5, .68], [6.8, 2.6, 0.95, .58], [6.2, 2.15, 1.7, .48], [7.15, 2.1, .65, .45]].forEach(([x, y, z, r], i) => {
    sphere(r, i % 2 ? leafMatA : leafMatB, x, y, z, { sy: .72, seg: 9, cast: false });
  });
  sphere(.32, leafMatB, 6.9, 1.9, 0.7, { sy: .8, seg: 9, cast: false });
  sphere(.28, leafMatA, 6.1, 1.75, 1.0, { sy: .8, seg: 9, cast: false });
  sphere(.22, leafMatC, 5.65, .35, 1.9, { sx: 1.5, sy: .8, seg: 8, cast: false });
  sphere(.25, leafMatB, 6.95, .38, 0.45, { sx: 1.4, sy: .8, seg: 8, cast: false });
  [[5.6, 0.55, .2], [7.2, 1.75, .17], [5.9, -0.55, .15]].forEach(([x, z, r]) => sphere(r, mossRockMat, x, r * .55 - .2, z, { sx: 1.3, sy: .8, seg: 8, cast: false }));

  /* a pair of low planters and a wind chime on the front engawa */
  const swayLeaves = [];
  [[-4.9, 0.2, 3.1], [-0.2, 0.2, 3.25]].forEach(([x, y, z], i) => {
    cyl(.13, .16, .26, 10, ceramic, x, y + .08, z);
    for (let k = 0; k < 4; k++) {
      const leaf = sphere(.11, k % 2 ? leafMatC : leafMatA, x + (k - 1.5) * .09, y + .3 + (k % 2) * .09, z + (k % 3 - 1) * .05, { sx: .9, sy: .55, sz: 1.2, seg: 7, cast: false });
      swayLeaves.push({ m: leaf, x: leaf.position.x, y: leaf.position.y, z: leaf.position.z, ph: i * 1.7 + k * .8 });
    }
  });
  cyl(.12, .16, .12, 12, creamMat, -4.1, .14, 3.02);                        /* rolled cushion */
  rbox(.62, .07, .62, .05, fabricIndigo, -3.45, .09, 3.08);
  rbox(.62, .07, .62, .05, fabricOchre, -2.72, .09, 3.08);
  box(.55, .035, .38, timberDark, -3.1, .115, 3.02);
  cyl(.05, .055, .1, 10, ceramic, -3.2, .18, 3.0);
  cyl(.045, .05, .09, 10, ceramic, -2.98, .175, 3.06);
  const chimePivot = cyl(.018, .018, .2, 6, steel, 0.25, 2.58, 3.35);
  const chimeTube = cyl(.025, .025, .26, 8, mat("#c9d2cf", { map: textures.stone({ photo: "metal", base: "#c9d2cf", dark: "#9ea6a4", light: "#e6eeeb", rx: 1, ry: 1, seed: 63 }), roughness: .25, metalness: .55 }), 0.25, 2.24, 3.35);
  box(.1, .22, .01, basic("#f6f0df", { side: "double" }), 0.25, 2.03, 3.35);
  box(.48, .08, .06, timberDark, 0.25, 2.7, 3.35);
  [[-0.65, 4.02], [-0.38, 4.08]].forEach(([x, z]) => box(.14, .34, .3, ink, x, -.06, z, { ry: .18 }));

  /* ---------- detached kura storehouse to the east-rear ---------- */
  box(3.1, .38, 3.7, stoneMat, 6.7, -.09, -2.75);
  box(2.7, 2.55, 3.25, kuraWall, 6.7, 1.36, -2.75, { receive: true });
  box(2.78, .62, 3.33, mat("#4a3d31", { map: textures.wood({ photo: "wood", base: "#4a3d31", dark: "#332a22", light: "#635241", planks: 6, rx: 2, ry: 1, seed: 45 }), roughness: .85 }), 6.7, .4, -2.75);
  box(2.82, .12, 3.37, timberDark, 6.7, 2.55, -2.75);
  box(1.08, 1.7, .1, timberDark, 6.7, .95, -1.1);
  box(.86, 1.46, .05, timber, 6.7, .95, -1.04);
  box(.05, .3, .06, steel, 6.29, 1.02, -1.0);
  box(.05, .3, .06, steel, 7.11, 1.02, -1.0);
  box(.68, .56, .08, ink, 6.7, 2.18, -1.11);
  [-.22, -.07, .08, .23].forEach(dx => box(.035, .5, .06, timber, 6.7 + dx, 2.18, -1.06));
  const kRoofRun = 2.25, kRoofRise = .98, kSlope = Math.hypot(kRoofRun, kRoofRise), kAng = Math.atan2(kRoofRise, kRoofRun);
  box(3.6, .14, kSlope, roofMat, 6.7, 3.36 - kRoofRise / 2 + .03, -2.75 + kRoofRun / 2, { rx: kAng });
  box(3.6, .14, kSlope, roofMat, 6.7, 3.36 - kRoofRise / 2 + .03, -2.75 - kRoofRun / 2, { rx: -kAng });
  cyl(.1, .1, 3.68, 9, ridgeMat, 6.7, 3.41, -2.75, { rz: M / 2 });
  [5.35, 8.05].forEach(x => {
    [2.62, 1.72, .72, .12].forEach((w, i) => box(.13, .34, w, kuraWall, x, 2.72 + i * .32, -2.75));
  });
  [5.55, 6.12, 6.7, 7.28, 7.85].forEach(x => { box(.07, .07, .8, timberDark, x, 2.47, -0.82, { rx: kAng, cast: false }); box(.07, .07, .8, timberDark, x, 2.47, -4.68, { rx: -kAng, cast: false }); });
  box(.2, .24, .42, ridgeMat, 4.9, 3.4, -2.75, { cast: false });
  box(.2, .24, .42, ridgeMat, 8.5, 3.4, -2.75, { cast: false });
  box(.72, .08, .38, stoneMat, 6.7, -.18, -0.95, { cast: false });
  box(.8, .55, .7, deckWood, 8.35, -.02, -1.1);

  /* yard extras: persimmon tree, firewood, fence and a few shrubs */
  cyl(.13, .19, 2.1, 8, barkMat, -7.5, .8, 2.7);
  cyl(.04, .055, 1.0, 6, barkMat, -7.35, 1.9, 2.5, { rz: .5, cast: false });
  cyl(.035, .05, .9, 6, barkMat, -7.7, 2.0, 2.7, { rz: -.45, cast: false });
  [[-7.2, 2.35, 2.2, .72], [-7.85, 2.5, 2.55, .6], [-7.5, 2.85, 2.1, .66], [-7.05, 2.75, 2.85, .48], [-8.0, 2.35, 2.95, .42]].forEach(([x, y, z, r], i) => {
    sphere(r, i % 2 ? leafMatA : leafMatB, x, y, z, { sy: .8, seg: 9, cast: false });
  });
  [[-7.05, 2.12, 2.25], [-7.6, 2.26, 2.75], [-7.3, 2.2, 1.95], [-7.86, 2.06, 2.38]].forEach(([x, y, z]) => sphere(.085, mat("#e08a2b", { map: textures.plaster({ base: "#e08a2b", rx: 1, ry: 1, seed: 77 }), roughness: .7 }), x, y, z, { seg: 8, cast: false }));
  [-4.7, -2.5, 0.4, 3.1].forEach((x, i) => sphere(.28 + (i % 2) * .07, i % 2 ? leafMatC : leafMatA, x, .02, -4.3 - i * .35, { sx: 1.4, sy: .8, seg: 8, cast: false }));
  for (let i = 0; i < 5; i++) { cyl(.045, .055, 1.2, 6, timberDark, -5.9 - i * .07, -.05, 3.8 + i * .06, { rz: .06 * (i % 2 ? 1 : -1) }); }
  for (let i = 0; i < 6; i++) box(.55, .14, .62, timber, 8.85 + (i % 2) * .58, -.21 + Math.floor(i / 2) * .16, -1.1, { cast: false });
  [[-6.4, 4.4, .3], [-5.8, 5.2, .22], [7.8, 4.6, .26]].forEach(([x, z, r]) => sphere(r, leafMatC, x, r * .5 - .2, z, { sx: 1.4, sy: .8, seg: 8, cast: false }));

  /* ---------- tatami living room ---------- */
  box(1.12, .07, 1.12, timberDark, -2.9, .035, 0.25);
  box(.86, .075, .86, mat("#989389", { map: textures.gravel({ photo: "ash", base: "#989389", dark: "#6e6a62", light: "#b8b3a8", rx: 2, ry: 2, seed: 57 }), roughness: .95 }), -2.9, .042, 0.25);
  box(.46, .085, .46, emberMat, -2.9, .06, 0.25);
  [[-3.06, .3], [-2.75, .17], [-2.9, .35], [-2.72, .36]].forEach(([x, z], i) => box(.12, .11, .16, ink, x, .085, z, { ry: i * .7 }));
  const flames = [];
  [[-2.98, 0.19], [-2.84, 0.3], [-2.93, 0.33]].forEach(([x, z], i) => {
    const f = cyl(0, .055, .18, 6, flameMat, x, .19, z);
    flames.push({ m: f, h: .18, ph: i * 1.9 });
  });
  cyl(.16, .19, .05, 12, ink, -2.9, .13, 0.25);
  sphere(.17, mat("#2d3032", { map: textures.stone({ photo: "metal", base: "#2d3032", dark: "#1b1d1e", light: "#45494c", rx: 1, ry: 1, seed: 58 }), roughness: .35, metalness: .55 }), -2.9, .28, 0.25, { sy: .7, seg: 12 });
  cyl(.03, .038, .13, 8, ink, -2.9, .43, 0.25);
  cyl(.012, .012, .34, 6, ink, -2.9, .55, 0.25, { rz: M / 2 });
  box(1.45, .08, .1, timberDark, -2.9, 2.06, 0.25);
  box(.08, .08, .1, timberDark, -2.2, 2.12, 0.25);
  box(.08, .08, .1, timberDark, -3.6, 2.12, 0.25);
  cyl(.012, .012, 1.55, 6, steel, -2.9, 1.28, 0.25);
  cyl(.025, .035, .06, 8, steel, -2.9, .58, 0.25);
  const cushions = [
    [-2.0, .25, fabricIndigo], [-3.8, .25, fabricOchre], [-2.9, 1.08, fabricGreen], [-2.9, -.58, fabricRust]
  ];
  cushions.forEach(([x, z, c]) => rbox(.56, .07, .56, .045, c, x, .04, z));
  box(.46, .035, .32, timberDark, -1.95, .1, .95);
  cyl(.04, .045, .075, 10, ceramic, -2.05, .15, .95);
  cyl(.038, .04, .06, 10, ceramic, -1.86, .14, .98);
  /* tansu chest and tokonoma along the west wall */
  rbox(.55, .86, 1.35, .03, timberDark, -4.86, .43, 1.1);
  [0.18, 0.46, 0.74].forEach((y, i) => rbox(.03, .22, 1.16, .012, mat("#7a5c40", { map: textures.wood({ photo: "table", base: "#7a5c40", dark: "#5d4530", light: "#9a7a5c", planks: 2, rx: 2, ry: 1, seed: 59 }), roughness: .75 }), -4.575, y + .2, 1.1));
  [0.3, 0.68].forEach(y => box(.025, .05, .16, steel, -4.54, y, 1.1));
  cyl(.085, .11, .34, 10, ceramic, -4.86, 1.03, 0.8);
  [[.16, .4, .05], [-.12, .36, -.04]].forEach(([dx, h, dz]) => cyl(.012, .018, h + .2, 6, postMat, -4.86 + dx, 1.2 + h * .3, 0.8 + dz, { rz: dx * 2 }));
  box(.5, .15, 1.575, timberDark, -4.88, .075, -.3625);
  plane(.56, 1.45, scrollMat, -5.11, 1.5, -0.25, { ry: M / 2 });
  cyl(.09, .12, .3, 10, ceramic, -4.9, .3, -0.25);
  [[-.16, 1.35, .2], [.14, 1.2, -.15], [.02, 1.55, .32]].forEach(([dx, y, dz], i) => {
    cyl(.01, .014, .55, 6, postMat, -4.9 + dx, y, -0.25 + dz, { rz: i === 0 ? -.35 : i === 1 ? .3 : .05 });
    sphere(.06, mat("#d98a86", { map: textures.plaster({ base: "#d98a86", rx: 1, ry: 1, seed: 70 }), roughness: .8 }), -4.9 + dx * 2.1, y + .26, -0.25 + dz * 1.8, { seg: 7, cast: false });
  });
  rbox(1.55, .09, .62, .05, mat("#7f6548", { map: textures.wood({ photo: "table", base: "#7f6548", dark: "#614c35", light: "#9d8060", planks: 2, rx: 2, ry: 1, seed: 60 }), roughness: .8 }), -1.6, .045, -0.65);
  box(.5, .07, .5, mat("#f2efe7", { map: textures.plaster({ photo: "paper", base: "#f2efe7", rx: 1, ry: 1, seed: 71 }), roughness: .9 }), -1.88, .1, -0.73, { ry: .4 });
  box(.36, .05, .36, mat("#c8d2d8", { map: textures.stone({ photo: "stonefloor", base: "#c8d2d8", dark: "#a3adb3", light: "#e2ecef", rx: 1, ry: 1, seed: 72 }), roughness: .85 }), -1.22, .09, -0.55, { ry: -.2 });
  const livingLamp = light.point("#ffd6a2", 0.6, -2.4, 2.15, 0.15, { distance: 8, decay: 1.2 });

  /* ---------- rear tatami room ---------- */
  rbox(1.4, .12, .6, .05, fabricLinen, -2.02, .07, -2.8);
  box(1.25, .08, .52, fabricIndigo, -2.02, .16, -2.8);
  box(.42, .42, 1.15, timberDark, 3.68, .21, -1.9);
  box(.42, .42, .65, timberDark, -4.9, .21, -2.8);
  rbox(1.5, .07, .62, .02, timberDark, -3.5, .72, -2.92);
  box(.07, .7, .07, timberDark, -4.15, .36, -3.16);
  box(.07, .7, .07, timberDark, -2.85, .36, -3.16);
  box(.07, .7, .07, timberDark, -4.15, .36, -2.68);
  box(.07, .7, .07, timberDark, -2.85, .36, -2.68);
  box(1.22, .06, .05, timberDark, -3.5, .685, -3.16, { cast: false });
  box(1.22, .06, .05, timberDark, -3.5, .685, -2.68, { cast: false });
  box(.36, .025, .26, basic("#f4efe0"), -3.7, .77, -2.95, { ry: .08 });
  box(.2, .04, .14, ink, -3.25, .775, -2.95, { ry: -.12 });
  cyl(.03, .035, .1, 8, ceramic, -2.95, .81, -2.92);
  rbox(.74, .42, .74, .07, fabricLinen, -0.9, .21, -2.85, { ry: .12 });
  rbox(.72, .1, .72, .06, fabricIndigo, -0.9, .44, -2.85, { ry: .12 });
  cyl(.17, .17, .04, 14, timberDark, -2.2, .03, -1.85);
  cyl(.035, .045, .12, 8, ceramic, -2.24, .1, -1.88);
  cyl(.03, .04, .1, 8, ceramic, -2.12, .095, -1.8);
  rbox(.56, .07, .56, .045, fabricOchre, -3.0, .04, -2.0);
  box(.09, .09, 1.7, timberDark, 0.8, 2.08, -2.3);

  /* ---------- kitchen and dining ---------- */
  box(.62, .8, 2.65, cabinetMat, 3.63, .4, 0.3);
  rbox(.68, .06, 2.75, .02, counterMat, 3.58, .85, 0.3);
  box(.54, .11, 2.6, timberDark, 3.64, .045, 0.3);
  [-0.55, 0.3, 1.15].forEach(z => {
    rbox(.03, .66, .74, .012, cabinetMat, 3.3, .43, z);
    box(.03, .1, .2, steel, 3.285, .62, z + .22);
  });
  box(.02, .62, 2.55, kitchenWallTile, 3.92, 1.22, 0.3);
  box(.4, .04, .56, steel, 3.56, .89, -0.55);
  box(.34, .05, .48, ink, 3.56, .915, -0.55);
  cyl(.022, .022, .3, 8, steel, 3.84, 1.02, -0.55);
  box(.23, .03, .03, steel, 3.74, 1.17, -0.55);
  box(.42, .025, .62, black, 3.56, .895, 0.72);
  cyl(.15, .15, .19, 12, steel, 3.54, 1.0, 0.72);
  box(.26, .025, .04, ink, 3.32, 1.08, 0.72);
  cyl(.16, .16, .05, 12, ink, 3.54, 1.12, 0.72);
  box(.26, .03, 2.2, timber, 3.9, 1.72, 0.25);
  rbox(.5, .16, .68, .03, steel, 3.66, 2.0, 0.72);
  box(.2, .56, .24, steel, 3.8, 2.3, 0.72, { cast: false });
  [0.05, 0.55, 1.05].forEach((z, i) => { cyl(.05, .06, .16 + (i % 2) * .04, 8, mat(i % 2 ? "#d6b36e" : "#b86a4e", { map: textures.stone({ photo: "stonefloor", base: i % 2 ? "#d6b36e" : "#b86a4e", dark: "#8f7a55", light: "#e6cfa0", rx: 1, ry: 1, seed: 74 + i }), roughness: .65 }), 3.9, 1.82 + (i % 2) * .02, z - 0.55); });
  rbox(.66, 1.7, .66, .04, whiteMat, 3.55, .85, 1.95);
  box(.025, .55, .58, counterMat, 3.2, 1.35, 1.95);
  box(.03, .04, .3, steel, 3.185, 1.25, 1.82);
  box(.03, .04, .3, steel, 3.185, 1.25, 2.08);
  const pendant = cyl(.13, .24, .25, 16, paperMat, 1.72, 1.86, 0.55);
  cyl(.012, .012, .5, 6, ink, 1.72, 2.3, 0.55);
  sphere(.055, basic("#fff2d2"), 1.72, 1.76, 0.55, { seg: 10 });
  const kitchenLamp = light.point("#ffe8c4", 0.45, 1.72, 2.0, 0.55, { distance: 7, decay: 1.2 });
  rbox(1.26, .06, .82, .02, floorWood, 1.72, .72, 0.55);
  [[1.14, 0.2], [2.3, 0.2], [1.14, 0.9], [2.3, 0.9]].forEach(([x, z]) => box(.07, .68, .07, timberDark, x, .36, z));
  box(1.09, .07, .05, timberDark, 1.72, .665, .2, { cast: false });
  box(1.09, .07, .05, timberDark, 1.72, .665, .9, { cast: false });
  box(.05, .07, .63, timberDark, 1.14, .665, .55, { cast: false });
  box(.05, .07, .63, timberDark, 2.3, .665, .55, { cast: false });
  function chair(x, z, flip) {
    const d = flip ? 1 : -1;
    rbox(.42, .055, .42, .02, timberDark, x, .44, z);
    rbox(.42, .42, .055, .02, timberDark, x, .68, z + d * .19);
    [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => box(.045, .42, .045, timberDark, x + dx, .21, z + dz));
  }
  chair(1.72, 0.03, false);
  chair(1.72, 1.07, true);
  cyl(.11, .13, .06, 14, ceramic, 1.52, .79, 0.5);
  cyl(.035, .04, .09, 8, ceramic, 1.94, .8, 0.66);
  box(.28, .02, .2, basic("#f6f0df"), 1.86, .76, 0.38, { ry: .3 });
  rbox(.5, .32, .38, .05, leafMatC, 1.15, .16, 1.95, { ry: .1 });
  rbox(.08, .2, .26, .03, creamMat, 2.35, .1, 1.95, { ry: -.2 });

  /* ---------- bath and utility ---------- */
  box(.55, .78, 1.35, whiteMat, 1.16, .39, -2.55);
  box(.6, .06, 1.4, counterMat, 1.16, .81, -2.55);
  box(.36, .08, .48, ceramic, 1.14, .87, -2.55);
  cyl(.02, .02, .22, 6, steel, 1.3, .97, -2.55);
  plane(.5, .72, mat("#c8d8de", { roughness: .12, metalness: .55 }), 0.9, 1.58, -2.55, { ry: M / 2 });
  box(.08, .62, .82, tubWood, 2.18, .31, -2.95);
  box(.08, .62, .82, tubWood, 3.52, .31, -2.95);
  box(1.26, .62, .08, tubWood, 2.85, .31, -3.32);
  box(1.26, .62, .08, tubWood, 2.85, .31, -2.58);
  box(1.24, .08, .64, mat("#bf9a6e", { map: textures.wood({ photo: "wood", base: "#bf9a6e", dark: "#9c7a52", light: "#d9b78c", rx: 2, ry: 1, seed: 55 }), roughness: .7 }), 2.85, .05, -2.95);
  plane(1.28, .64, waterMat, 2.85, .55, -2.95, { rx: -M / 2 });
  box(.16, .05, .9, timberDark, 2.17, .635, -2.95, { cast: false });
  box(.16, .05, .9, timberDark, 3.53, .635, -2.95, { cast: false });
  box(1.2, .05, .16, timberDark, 2.85, .635, -3.38, { cast: false });
  box(1.2, .05, .16, timberDark, 2.85, .635, -2.52, { cast: false });
  [[.2, .07], [.44, .07]].forEach(([y, h]) => {
    box(.07, h, .9, ink, 2.145, y, -2.95, { cast: false });
    box(.07, h, .9, ink, 3.555, y, -2.95, { cast: false });
    box(1.34, h, .07, ink, 2.85, y, -3.38, { cast: false });
    box(1.34, h, .07, ink, 2.85, y, -2.52, { cast: false });
  });
  box(1.4, .08, .16, timberDark, 2.85, .66, -2.48);
  cyl(.02, .02, .55, 6, steel, 3.75, 1.08, -2.75, { rx: .35 });
  box(.08, .25, .08, steel, 3.8, 1.25, -2.96);
  rbox(.36, .28, .36, .03, floorWood, 2.1, .14, -2.0);
  cyl(.13, .11, .22, 12, whiteMat, 1.55, .11, -1.9);
  cyl(.11, .09, .18, 12, mat("#b8745c", { map: textures.wood({ photo: "wood", base: "#b8745c", dark: "#935a45", light: "#d28f74", rx: 1, ry: 1, seed: 56 }), roughness: .7 }), 2.55, .09, -1.9);
  box(.24, .36, .05, whiteMat, 2.22, 1.84, -1.28);
  box(.05, .05, .05, ink, 2.22, 1.8, -1.25);
  box(.1, .06, 1.0, steel, 0.9, 1.6, -2.0);
  box(.04, .5, .34, mat("#dfe7e8", { map: textures.fabric({ photo: "linen", base: "#dfe7e8", dark: "#bcc7c9", light: "#f5fbfc", rx: 2, ry: 2, seed: 75 }), roughness: .9 }), 0.94, 1.32, -2.0);
  box(.25, .12, .3, basic("#ffe9c4"), 2.9, 1.45, -1.26);

  /* kettle and bath steam sprites */
  const steamTex = tex(32, 32, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,248,238,.95)");
    rg.addColorStop(.4, "rgba(255,246,232,.42)");
    rg.addColorStop(1, "rgba(255,246,232,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { wrap: false });
  const steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 4; i++) {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false, color: 0xfff5e8 }));
      const bath = i >= 2;
      sp.position.set(bath ? 2.85 : -2.9, bath ? .7 : .52, bath ? -2.95 : .25);
      ctx.scene.add(sp);
      steam.push({ sp, ph: i * .27, bath });
    }
  }

  ctx.onFrame(now => {
    if (reduceMotion) return;
    const t = now * .001;
    flames.forEach((f, i) => {
      const k = .85 + Math.sin(t * 6.4 + f.ph) * .2;
      f.m.scale.set(.88 + Math.sin(t * 4.1 + f.ph) * .1, k, .88 + Math.cos(t * 5.2 + f.ph) * .1);
      f.m.position.y = .16 + f.h * .5 * k;
      f.m.material.opacity = .42 + Math.sin(t * 5.8 + i * 1.4) * .1;
    });
    steam.forEach((p, i) => {
      const f = ((t * (p.bath ? .17 : .24) + p.ph) % 1 + 1) % 1;
      const bx = p.bath ? 2.85 : -2.9, by = p.bath ? .68 : .5, bz = p.bath ? -2.95 : .25;
      p.sp.position.set(bx + Math.sin(t * .7 + i * 2.1) * .05 * f + (p.bath ? 0 : .04 * f), by + f * (p.bath ? .72 : .42), bz + Math.cos(t * .55 + i) * .05 * f);
      const s = (p.bath ? .16 : .09) + f * (p.bath ? .36 : .2);
      p.sp.scale.set(s, s, 1);
      p.sp.material.opacity = Math.sin(f * Math.PI) * (p.bath ? .16 : .2) * (1 - f * .35);
    });
    chimeTube.rotation.z = Math.sin(t * 1.25) * .08;
    chimeTube.rotation.x = Math.cos(t * .9) * .04;
    chimePivot.rotation.z = Math.sin(t * 1.1) * .03;
    for (let i = 0; i < swayLeaves.length; i++) {
      const l = swayLeaves[i], a = t * .9 + l.ph;
      l.m.position.x = l.x + Math.sin(a) * .012;
      l.m.position.y = l.y + Math.sin(a * .8) * .008;
      l.m.rotation.z = Math.sin(a) * .05;
    }
  });

  return {
    fov: 61,
    exposure: .95,
    shots: [
      { key: "Arrival", title: "Tiled farmhouse on the Shonai plain", text: "This farmhouse near Shonai pairs a dark tiled roof with white plaster, a deep engawa and a storehouse across the garden.", eye: V(9.6, 1.82, 11.4), look: V(-0.9, 1.75, -0.2), hold: 3.4 },
      { key: "Engawa", title: "Engawa facing the rice fields", text: "A wide timber engawa runs along the shoji screens, with cushions, a tea tray and open rice-field views to one side.", eye: V(0.5, 1.6, 3.15), look: V(-4.6, 1.2, 3.0), hold: 3.1, travel: 4.8,
        via: [V(6.6, 1.76, 8.2), V(2.8, 1.66, 5.7), V(1.35, 1.62, 4.4), V(0.72, 1.6, 3.6)], lookVia: [V(2.4, 1.4, 4.2), V(0.2, 1.25, 3.2)] },
      { key: "Hearth", title: "Irori hearth and tatami living room", text: "A sunken irori hearth warms the tatami room, under dark beams with a kettle hanging over the embers.", eye: V(-0.35, 1.62, 1.45), look: V(-3.2, 0.72, 0.15), hold: 3.1, travel: 4.3,
        via: [V(-1.3, 1.62, 2.3), V(-0.95, 1.62, 1.9)], lookVia: [V(-2.6, 1.05, 0.9)] },
      { key: "Tatami", title: "Second tatami room and writing desk", text: "Behind paper sliding doors, a quiet tatami room holds a low writing desk, folded futon and a window to the fields.", eye: V(-1.45, 1.6, -1.65), look: V(-4.15, 0.92, -2.85), hold: 3.0, travel: 4.6,
        via: [V(-1.75, 1.62, -0.4), V(-3.25, 1.62, -0.62), V(-3.3, 1.6, -1.55), V(-1.8, 1.6, -1.68)], lookVia: [V(-3.5, 1.1, -2.4)] },
      { key: "Kitchen", title: "Kitchen with a new counter", text: "The refreshed kitchen adds a pale counter, steel sink and tile backsplash, with a small dining table under a pendant lamp.", eye: V(1.15, 1.62, 1.5), look: V(3.15, 0.95, 0.2), hold: 3.1, travel: 4.8,
        via: [V(-2.5, 1.6, -1.68), V(-3.32, 1.6, -1.25), V(-2.85, 1.6, -0.72), V(-0.85, 1.62, 0.1), V(0.15, 1.62, 0.78), V(0.86, 1.62, 1.27)], lookVia: [V(-0.6, 1.25, 0.9)] },
      { key: "Garden", title: "Small inner garden by the kitchen", text: "A narrow garden beside the east veranda holds moss, stepping stones, a stone lantern and a maple tree behind a plaster wall.", eye: V(4.42, 1.6, 1.35), look: V(6.45, 0.86, 0.35), hold: 3.1, travel: 4.2,
        via: [V(2.35, 1.62, 1.38), V(3.2, 1.62, 1.28), V(3.78, 1.6, 1.32)], lookVia: [V(2.8, 1.2, 1.1), V(4.2, 1.0, 0.9)] }
    ]
  };
};
