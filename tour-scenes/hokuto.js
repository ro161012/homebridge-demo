window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["hokuto"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;

  /* ---------- sky, distant Fuji and soft ridges ---------- */
  sky("#8fb4d6", "#c8dce8", "#e6e7df", { fog: "#dfe6e8", fogNear: 95, fogFar: 320 });
  light.hemi("#d1e4f4", "#847260", 0.36);
  const sun = light.dir("#ffd9a8", 1.68, 14, 14.5, 12, { tx: 0, ty: 2, tz: -2, size: 20, map: 1024 });
  const ridgeMat = mat("#8199b0", { map: textures.plaster({ base: "#8199b0", rx: 8, ry: 2, seed: 43 }), roughness: .95 });
  cyl(5, 44, 9, 20, ridgeMat, -62, 4.5, -118, { cast: false, receive: false });
  cyl(7, 50, 11, 20, ridgeMat, 62, 5.5, -122, { cast: false, receive: false });
  const fujiMat = mat("#5b7896", { map: textures.plaster({ base: "#5b7896", rx: 10, ry: 5, seed: 41 }), roughness: .95 });
  cyl(1.8, 32, 17, 40, fujiMat, 0.2, 9.5, -132, { cast: false, receive: false });
  const capMat = mat("#e9eef2", { map: textures.plaster({ base: "#e9eef2", rx: 3, ry: 2, seed: 23 }), roughness: .9 });
  cyl(2.0, 14.0, 6.7, 40, capMat, 0.2, 14.85, -132, { cast: false, receive: false });
  const nbRoof = mat("#4d5862", { map: textures.tile({ photo: "kawara", base: "#4d5862", dark: "#333d46", light: "#6b7884", rx: 3, ry: 2 }), roughness: .85 });
  const nbWall = mat("#d9d2c4", { map: textures.plaster({ base: "#d9d2c4", rx: 2, ry: 1, seed: 41 }), roughness: .92 });
  const nbTrim = mat("#5a4a3c", { map: textures.wood({ photo: "wood", base: "#5a4a3c", dark: "#3c3027", light: "#75614f", rx: 1, ry: 1 }), roughness: .82 });
  [[-9, -22, 5.2, 2.5], [8, -26, 6.0, 2.9], [-1.5, -34, 5.0, 2.2]].forEach(([x, z, w, h]) => {
    box(w, h, 4.2, nbWall, x, h / 2 - .02, z, { cast: false, receive: false });
    box(w + .6, .22, 4.8, nbRoof, x, h + .05, z, { cast: false, receive: false, rx: .08 });
    box(w + .66, .12, .2, nbTrim, x, h + .18, z, { cast: false, receive: false });
    box(w * .42, .62, .05, nbTrim, x - w * .2, h * .62, z + 2.13, { cast: false, receive: false });
    box(w * .34, .56, .05, basic("#dfe7ea"), x - w * .2, h * .62, z + 2.16, { cast: false, receive: false });
    box(w * .3, h * .72, .05, nbTrim, x + w * .26, h * .36, z + 2.13, { cast: false, receive: false });
  });
  const hedgeRow = mat("#4b6a48", { map: textures.grass({ photo: "grass", base: "#4b6a48", dark: "#3a5438", light: "#5f8059", rx: 2, ry: 2 }), roughness: .95 }), hedgeRow2 = mat("#5a7a52", { map: textures.grass({ photo: "grass", base: "#5a7a52", dark: "#46613f", light: "#6f9166", rx: 2, ry: 2 }), roughness: .95 });
  const trunkMat = mat("#4b3a2c", { map: textures.wood({ photo: "bark", base: "#4b3a2c", dark: "#33261c", light: "#65503e", rx: 1, ry: 2 }), roughness: .88 });
  for (let i = 0; i < 32; i++) {
    const hs = .22 + (i % 5) * .07, hx = -10 + i * .76 + ((i % 3) - 1) * .22, hz = -15.25 - (i % 3) * .38 - (i % 2) * .16;
    sphere(hs, i % 3 ? hedgeRow : hedgeRow2, hx, hs * .75, hz, { sx: 1.2, sy: .92, sz: .95, seg: 9, cast: false, receive: false, ry: i * .7 });
  }
  [[-12, -27, 1.3], [-6, -30, 1.5], [4.5, -29, 1.4], [12, -25, 1.2], [16, -31, 1.6]].forEach(([x, z, s]) => { sphere(s, hedgeRow, x, s * 1.15, z, { sy: .85, seg: 10, cast: false, receive: false }); cyl(.12 * s, .16 * s, s * 1.4, 7, trunkMat, x, s * .6, z, { cast: false, receive: false }); });

  /* ---------- shared materials and procedural textures ---------- */
  const ext = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 2, ry: 2, seed: 3 }), roughness: .92 });
  const extUp = mat("#f3ede1", { map: textures.plaster({ base: "#f3ede1", rx: 2, ry: 2, seed: 9 }), roughness: .92 });
  const intWall = mat("#ebe3d4", { map: textures.plaster({ base: "#ebe3d4", rx: 1, ry: 1, seed: 5 }), roughness: .95 });
  const ceil = mat("#f3efe7", { map: textures.plaster({ base: "#f3efe7", rx: 2, ry: 2, seed: 15 }), roughness: .95 });
  const timber = mat("#6a5140", { map: textures.wood({ photo: "wood", base: "#6a5140", dark: "#4a372b", light: "#866a55", rx: 1, ry: 2, seed: 4 }), roughness: .82 });
  const timberDark = mat("#4a382c", { map: textures.wood({ photo: "wood", base: "#4a382c", dark: "#30241c", light: "#63503f", rx: 1, ry: 2, seed: 7 }), roughness: .8 });
  const oak = mat("#c4c2bc", { map: textures.wood({ base: "#c99d6b", dark: "#a67a4c", light: "#ddb889", planks: 7, rx: 4, ry: 4, seed: 3 }), roughness: .72 });
  const oakLight = mat("#d2cfc8", { map: textures.wood({ base: "#d3ab7a", dark: "#b58c5c", light: "#e4c193", planks: 5, rx: 1, ry: 1, seed: 6 }), roughness: .7 });
  const oakDark = mat("#8a7560", { map: textures.wood({ photo: "wood", base: "#8a7560", dark: "#665443", light: "#a38c74", rx: 1, ry: 1, seed: 11 }), roughness: .8 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#49545f", dark: "#2f3942", light: "#6f7b87", rx: 5, ry: 3 }), roughness: .8 });
  const roofDark = mat("#3a444e", { map: textures.tile({ photo: "kawara", base: "#3a444e", dark: "#252e36", light: "#56626d", rx: 2, ry: 1 }), roughness: .8 });
  const concrete = mat("#c6c2b8", { map: textures.stone({ photo: "stonefloor", base: "#c6c2b8", dark: "#a8a49a", light: "#dcd8ce", rx: 2, ry: 2 }), roughness: .95 });
  const stone = mat("#ffffff", { map: textures.stone({ base: "#9a978d", dark: "#726f67", light: "#b7b2a6", rx: 2, ry: 2 }), roughness: .95 });
  const asphalt = mat("#8b8f93", { map: textures.gravel({ photo: "gravel", base: "#8b8f93", dark: "#6f7377", light: "#a3a7ab", rx: 6, ry: 20 }), roughness: .96 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#bcb6a8", dark: "#948e82", light: "#dad4c8", rx: 4, ry: 3 }), roughness: .95 });
  const grassMat = mat("#c2d6ae", { map: textures.grass({ base: "#869273", dark: "#697755", light: "#a0aa88", rx: 26, ry: 26, seed: 8 }), roughness: .98 });
  const steel = mat("#b8bec3", { map: textures.stone({ photo: "metal", base: "#b8bec3", dark: "#8f969b", light: "#d5dadd", rx: 2, ry: 2 }), roughness: .35, metalness: .65 });
  const white = mat("#f3f1ec", { map: textures.plaster({ base: "#f3f1ec", rx: 1, ry: 1, seed: 19 }), roughness: .55 });
  const dark = mat("#2e3033", { map: textures.stone({ photo: "metal", base: "#2e3033", dark: "#1d1f21", light: "#46494d", rx: 2, ry: 2 }), roughness: .6, metalness: .35 });
  const genkanTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#9a9da0", dark: "#7f8285", light: "#b5b8bb", rx: 3, ry: 2 }), roughness: .8 });
  const backsplash = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#f1f0ec", dark: "#d2d0c9", light: "#ffffff", rx: 2, ry: 1 }), roughness: .5 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#ece4d5", dark: "#d2c7b4", light: "#f7f1e5", rx: 2, ry: 2 }), roughness: .48 });
  const bathFloor = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#d9d2c4", dark: "#bdb4a3", light: "#ece6da", rx: 2, ry: 2 }), roughness: .7 });
  const tatami = mat("#ffffff", { map: textures.tatami({ base: "#b5ae7e", dark: "#7a7750", rx: 2, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 3, rows: 5, paper: "#f5efe0", frame: "#5c4130" }), roughness: .9, side: "double" });
  const glassMat = basic("#cfe5f4", { transparent: true, opacity: .10, depthWrite: false, side: "double", fog: false });

  /* ---------- ground, street, wall, neighbours ---------- */
  plane(500, 500, grassMat, 0, -0.03, -70, { rx: -M / 2 });
  box(5.0, .04, 44, asphalt, 6.7, 0, -5.5, { cast: false });
  box(.07, .012, 43, mat("#e8e6de", { map: textures.plaster({ base: "#e8e6de", rx: 4, ry: 1, seed: 31 }), roughness: .8 }), 4.55, .031, -5.5, { cast: false });
  box(.07, .012, 43, mat("#e8e6de", { map: textures.plaster({ base: "#e8e6de", rx: 4, ry: 1, seed: 31 }), roughness: .8 }), 8.85, .031, -5.5, { cast: false });
  box(.24, .1, 44, concrete, 4.12, .045, -5.5, { cast: false });
  box(7.6, .03, 2.3, gravel, 0, -.015, 4.78, { cast: false });
  box(1.6, .05, 1.75, concrete, 2.3, .025, 4.4, { cast: false });
  box(1.55, .13, .5, concrete, 2.3, .065, 3.88, { cast: false });
  box(.22, 1.15, 38, stone, 9.55, .545, -5, { cast: false });
  box(.3, .08, 38, mat("#d8d4ca", { map: textures.plaster({ base: "#d8d4ca", rx: 4, ry: 1, seed: 33 }), roughness: .9 }), 9.55, 1.16, -5, { cast: false });
  function neighbour(x, z, w, h, d, body, roof) {
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(x * 3 + z) }), roughness: .93 }), x, h / 2 - .02, z);
    box(w + .55, .16, d + .55, mat(roof, { map: textures.tile({ photo: "kawara", base: roof, dark: "#2c353d", light: "#6a7682", rx: 3, ry: 2 }), roughness: .85 }), x, h + .04, z);
    box(w + .62, .12, .22, roofDark, x, h + .16, z, { cast: false });
    box(w * .55, .7, .06, basic("#dfe7ea"), x - w * .1, h * .68, z + d / 2 + .04, { cast: false });
    box(w * .55 + .12, .08, .1, timber, x - w * .1, h * .68 + .39, z + d / 2 + .06, { cast: false });
    box(w * .55 + .12, .08, .1, timber, x - w * .1, h * .68 - .39, z + d / 2 + .06, { cast: false });
    box(w * .36, .6, .06, timber, x + w * .25, h * .26, z + d / 2 + .04, { cast: false });
    box(w * .36 + .1, .07, .1, timber, x + w * .25, h * .26 + .33, z + d / 2 + .06, { cast: false });
  }
  neighbour(13.1, 2.6, 5.2, 4.8, 5.4, "#e7e0d2", "#4b5560");
  neighbour(13.7, -7.2, 4.6, 4.0, 5.8, "#dcd9d2", "#5a4a3f");
  neighbour(13.2, -17.2, 5.0, 5.0, 5.0, "#ebe3d2", "#46515c");

  /* persimmon tree, utility pole and wires on the lane side */
  const persimmonBark = mat("#594638", { map: textures.wood({ photo: "bark", base: "#594638", dark: "#3d2f24", light: "#755e4a", rx: 1, ry: 2 }), roughness: .9 });
  const persimmonLeaf = mat("#4f6a3c", { map: textures.grass({ photo: "grass", base: "#4f6a3c", dark: "#3a5230", light: "#6a8552", rx: 1, ry: 1 }), roughness: .92 });
  const persimmonFruit = mat("#e2872f", { map: textures.plaster({ base: "#e2872f", rx: 1, ry: 1, seed: 27 }), roughness: .55 });
  cyl(.09, .14, 2.1, 8, persimmonBark, 10.45, 1.05, 1.4);
  [[.5, .55, .55], [-.45, .7, -.35], [.28, .8, -.25]].forEach(([dx, dy, rz], i) => cyl(.035, .06, 1.25, 6, persimmonBark, 10.45 + dx * .7, 2.0 + dy * .45, 1.4, { rz, ry: i * 1.7 }));
  [[10.2, 2.55, 1.1], [10.8, 2.75, 1.5], [10.45, 2.95, 1.9], [10.9, 2.35, 0.9], [10.1, 2.35, 1.7], [10.55, 2.45, 0.75], [10.3, 2.7, 1.35], [10.65, 2.55, 1.15], [10.5, 2.85, 1.6]].forEach(([x, y, z]) => sphere(.085, persimmonFruit, x, y, z, { cast: false }));
  [[10.25, 2.95, 1.3, .42], [10.75, 3.05, 1.55, .46], [10.5, 3.25, 1.15, .5], [10.15, 2.8, 1.75, .38], [10.95, 2.75, 1.25, .4], [10.6, 2.95, 1.9, .36], [10.35, 3.4, 1.55, .34]].forEach(([x, y, z, r]) => sphere(r, persimmonLeaf, x, y, z, { sx: 1.15, sy: .82, sz: 1.05, seg: 10, cast: false }));
  cyl(.11, .14, 6.8, 8, mat("#a8a59d", { map: textures.stone({ photo: "stonefloor", base: "#a8a59d", dark: "#8a877f", light: "#c2bfb6", rx: 1, ry: 4 }), roughness: .95 }), 9.0, 3.4, -2.5);
  box(1.5, .085, .085, timberDark, 9.0, 6.25, -2.5);
  box(1.1, .07, .07, timberDark, 9.0, 5.85, -2.5);
  [[8.35, 6.33], [8.75, 6.33], [9.25, 6.33], [9.65, 6.33]].forEach(([x, y]) => cyl(.035, .045, .14, 8, white, x, y, -2.5, { cast: false }));
  cyl(.16, .16, .42, 12, mat("#9a9c9e", { map: textures.stone({ photo: "metal", base: "#9a9c9e", dark: "#77797b", light: "#b8babc", rx: 1, ry: 1 }), roughness: .5, metalness: .4 }), 9.0, 5.45, -2.5, { cast: false });
  cyl(.012, .012, 40, 4, dark, 8.55, 6.32, -6, { rx: M / 2, cast: false });
  cyl(.012, .012, 40, 4, dark, 9.45, 6.32, -6, { rx: M / 2, cast: false });

  /* ---------- house shell: ground floor and upper walls ---------- */
  /* floors (ground top y = 0.15 except the genkan tile at y = 0.02) */
  box(4.97, .12, 6.54, oak, -0.985, .09, .2, { receive: true });
  box(1.6, .12, 5.42, oak, 2.3, .09, -0.36);
  box(.37, .12, 6.54, oak, 3.285, .09, .2);
  box(1.6, .04, 1.12, genkanTile, 2.3, 0, 2.91, { cast: false });
  box(1.6, .03, .13, timberDark, 2.3, .152, 2.36, { cast: false });

  /* exterior ground-floor walls */
  box(.16, 2.66, 6.7, ext, -3.55, 1.33, .2);
  box(.16, 2.66, 6.7, ext, 3.55, 1.33, .2);
  box(7.1, 2.66, .16, ext, 0, 1.33, -3.15);
  box(.9, 2.66, .16, ext, -3.1, 1.33, 3.55);
  box(3.05, 2.66, .16, ext, .275, 1.33, 3.55);
  box(.75, 2.66, .16, ext, 3.175, 1.33, 3.55);
  box(1.4, .95, .16, ext, -1.95, .475, 3.55);
  box(1.4, .54, .16, ext, -1.95, 2.39, 3.55);
  box(1.0, .54, .16, ext, 2.3, 2.39, 3.55);
  box(7.2, .18, .09, timber, 0, 2.78, 3.64);
  box(.2, 2.66, .2, timber, -3.48, 1.33, 3.58);
  box(.2, 2.66, .2, timber, 3.48, 1.33, 3.58);
  box(7.15, .32, .06, stone, 0, .16, 3.64, { cast: false });

  /* upper exterior walls, with the real Fuji window opening at the back */
  box(.16, 2.6, 6.7, extUp, -3.55, 4.05, .2);
  box(.16, 2.6, 6.7, extUp, 3.55, 4.05, .2);
  box(7.1, 2.6, .16, extUp, 0, 4.05, 3.55);
  box(1.6, 2.6, .16, extUp, -2.75, 4.05, -3.15);
  box(2.3, 2.6, .16, extUp, 2.4, 4.05, -3.15);
  box(3.2, 1.23, .16, extUp, -.35, 3.365, -3.15);
  box(3.2, .27, .16, extUp, -.35, 5.215, -3.15);

  /* roof, gables, ridge */
  box(8.5, .16, 4.05, roofMat, 0, 6.05, 2.075, { rx: .357 });
  box(8.5, .16, 4.05, roofMat, 0, 6.05, -1.675, { rx: -.357 });
  box(8.62, .2, .42, roofDark, 0, 6.78, .2);
  box(.26, .3, .5, roofDark, -4.28, 6.78, .2, { cast: false });
  box(.26, .3, .5, roofDark, 4.28, 6.78, .2, { cast: false });
  box(8.5, .14, .12, timberDark, 0, 5.32, 3.96);
  box(8.5, .14, .12, timberDark, 0, 5.32, -3.56);
  for (let i = 0; i < 9; i++) {
    const rx = -4.0 + i * 1.0;
    box(.08, .1, 1.15, timberDark, rx, 5.42, 3.42, { rx: .357, cast: false });
    box(.08, .1, 1.15, timberDark, rx, 5.42, -3.02, { rx: -.357, cast: false });
  }
  box(8.5, .09, .12, roofDark, 0, 5.22, 4.06, { cast: false });
  cyl(.055, .055, 8.4, 8, roofDark, 0, 5.2, 4.12, { rz: M / 2, cast: false });
  cyl(.045, .045, 5.05, 8, roofDark, 3.74, 2.68, 3.74, { cast: false });
  box(.52, .07, .07, roofDark, 3.93, 5.2, 3.93, { ry: -M / 4, cast: false });
  [-3.56, 3.56].forEach(x => {
    box(.08, .18, 4.05, timberDark, x, 5.98, 2.075, { rx: .357, cast: false });
    box(.08, .18, 4.05, timberDark, x, 5.98, -1.675, { rx: -.357, cast: false });
  });
  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 5.35); gShape.lineTo(3.55, 5.35); gShape.lineTo(-0.2, 6.75); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-3.56, 3.56].forEach(x => {
    const m = new T.Mesh(gGeo, mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 1, ry: 1, seed: 12 }), roughness: .92, side: "double" }));
    m.rotation.y = M / 2; m.position.x = x; ctx.add(m, { cast: false });
  });

  /* front facade: glowing window, frames, upper windows */
  const frontView = tex(160, 120, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#b9d2e6"); gr.addColorStop(.5, "#dfe8e6"); gr.addColorStop(.62, "#c9d4bd"); gr.addColorStop(1, "#8f9c7a");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(120,140,155,.45)"; g.beginPath(); g.moveTo(0, h * .52); g.quadraticCurveTo(w * .2, h * .40, w * .42, h * .5); g.quadraticCurveTo(w * .7, h * .38, w, h * .5); g.lineTo(w, h * .62); g.lineTo(0, h * .62); g.fill();
    g.fillStyle = "rgba(88,104,96,.55)"; for (let i = 0; i < 9; i++) { const x = i * w / 8 - 6, hh = 10 + (i % 3) * 5; g.fillRect(x, h * .56 - hh, 18, hh); g.beginPath(); g.moveTo(x - 3, h * .56 - hh); g.lineTo(x + 9, h * .56 - hh - 6); g.lineTo(x + 21, h * .56 - hh); g.fill(); }
    g.fillStyle = "rgba(70,92,66,.6)"; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(8 + i * 14, h * .64 + (i % 2) * 3, 9 + (i % 3) * 2, 0, 7); g.fill(); }
    g.fillStyle = "rgba(150,150,146,.55)"; g.fillRect(0, h * .78, w, h * .22);
    g.fillStyle = "rgba(255,255,255,.18)"; for (let i = 0; i < 5; i++) g.fillRect(0, h * .8 + i * 5, w, 1);
  });
  const frontWindowMat = mat("#ffffff", { map: frontView, roughness: .8, emissive: "#fff0d2", emissiveIntensity: .12 });
  box(1.4, 1.17, .06, frontWindowMat, -1.95, 1.535, 3.55, { cast: false });
  box(1.56, .08, .1, timber, -1.95, 2.14, 3.61);
  box(1.56, .08, .1, timber, -1.95, .93, 3.61);
  box(.08, 1.28, .1, timber, -2.67, 1.535, 3.61);
  box(.08, 1.28, .1, timber, -1.23, 1.535, 3.61);
  box(.045, 1.17, .09, timber, -1.95, 1.535, 3.61);
  box(1.62, .06, .16, timber, -1.95, .88, 3.65, { cast: false });
  box(1.1, .05, .22, concrete, 2.3, .155, 3.66, { cast: false });
  sphere(.045, steel, 1.98, 1.18, 3.14);
  box(.16, .1, .12, roofDark, 2.3, 2.42, 3.66, { cast: false });
  sphere(.055, basic("#fff0cc"), 2.3, 2.34, 3.66, { cast: false });
  [[-3.52, 3.6], [3.52, 3.6], [-3.52, -3.2], [3.52, -3.2]].forEach(([x, z]) => box(.1, 2.66, .1, timber, x, 1.33, z, { cast: false }));
  [[-2.05, 4.25, 1.05], [1.25, 4.25, .95]].forEach(([x, y, w]) => {
    box(w + .14, .98, .06, timberDark, x, y, 3.64, { cast: false });
    box(w, .84, .05, basic("#e3edf2"), x, y, 3.67, { cast: false });
    box(w + .22, .06, .14, timber, x, y - .52, 3.66, { cast: false });
    box(.045, .84, .06, timberDark, x, y, 3.7, { cast: false });
  });
  /* upper back window frame and subtle glazing */
  box(.11, 1.24, .24, timber, -1.95, 4.53, -3.13);
  box(.11, 1.24, .24, timber, 1.25, 4.53, -3.13);
  box(3.36, .08, .34, timber, -.35, 3.96, -3.11);
  box(3.36, .1, .22, timber, -.35, 5.11, -3.13);
  box(.05, 1.1, .08, timber, -.85, 4.53, -3.12);
  box(.05, 1.1, .08, timber, .55, 4.53, -3.12);
  plane(3.2, 1.1, glassMat, -.35, 4.53, -3.17, { cast: false, receive: false });

  /* ---------- upper slab with stairwell opening, ceiling and finish ---------- */
  box(3.6, .24, 6.7, ceil, -1.75, 2.78, .2);
  box(2.25, .24, 6.7, ceil, 2.425, 2.78, .2);
  box(1.25, .24, 4.1, ceil, .675, 2.78, 1.5);
  box(3.52, .05, 6.54, oak, -1.71, 2.925, .2, { cast: false });
  box(2.17, .05, 6.54, oak, 2.385, 2.925, .2, { cast: false });
  box(1.25, .05, 4.02, oak, .675, 2.925, 1.46, { cast: false });
  box(7.1, .08, 6.7, ceil, 0, 5.3, .2, { cast: false });
  box(7.05, .12, .16, timberDark, 0, 5.2, .85, { cast: false });

  /* ---------- genkan entry ---------- */
  const cabinet = mat("#cfc6b8", { map: textures.wood({ base: "#d4ae80", dark: "#b18a5d", light: "#e6c69b", planks: 4, rx: 1, ry: 1, seed: 14 }), roughness: .68 });
  const doorMat = mat("#6a5140", { map: textures.wood({ photo: "wood", base: "#6a5140", dark: "#4a372b", light: "#866a55", rx: 1, ry: 2, seed: 23 }), roughness: .72 });
  const slipperMat = mat("#b65c43", { map: textures.grass({ photo: "grass", base: "#b65c43", dark: "#8c4530", light: "#d07d63", rx: 1, ry: 1 }), roughness: .85 });
  const bagMat = mat("#4e6072", { map: textures.fabric({ photo: "linen", base: "#4e6072", dark: "#394858", light: "#66798d", rx: 1, ry: 1 }), roughness: .88 });
  rbox(.42, .96, .84, .03, cabinet, 3.23, .63, 2.0);
  box(.45, .04, .88, oakDark, 3.23, 1.13, 2.0);
  box(.012, .86, .02, timberDark, 3.012, .63, 2.0, { cast: false });
  box(.012, .86, .02, timberDark, 3.012, .63, 1.79, { cast: false });
  box(.012, .86, .02, timberDark, 3.012, .63, 2.21, { cast: false });
  [[1.895, .86], [2.105, .86]].forEach(([z, y]) => box(.03, .12, .025, steel, 3.0, y, z, { cast: false }));
  box(.92, 2.06, .05, doorMat, 1.93, 1.21, 3.08, { ry: 1.32 });
  box(.62, .72, .02, timberDark, 1.93, 1.52, 3.08, { ry: 1.32, cast: false });
  box(.62, .5, .02, timberDark, 1.93, .72, 3.08, { ry: 1.32, cast: false });
  sphere(.035, steel, 1.995, 1.18, 3.13);
  box(.1, 2.18, .12, timber, 1.79, 1.23, 3.62);
  box(.1, 2.18, .12, timber, 2.81, 1.23, 3.62);
  box(1.14, .1, .14, timber, 2.3, 2.24, 3.6);
  box(1.55, .09, .72, roofDark, 2.3, 2.44, 3.98, { rx: .2 });
  cyl(.13, .11, .52, 12, mat("#4a4d50", { map: textures.stone({ photo: "metal", base: "#4a4d50", dark: "#33363a", light: "#63676b", rx: 1, ry: 2 }), roughness: .6, metalness: .4 }), 1.67, .28, 3.12);
  cyl(.018, .018, .82, 6, mat("#2f4d6d", { map: textures.fabric({ photo: "linen", base: "#2f4d6d", dark: "#20364f", light: "#46688c", rx: 1, ry: 2 }), roughness: .7 }), 1.65, .62, 3.1, { rz: .08 });
  cyl(.018, .018, .82, 6, mat("#8a4d3d", { map: textures.grass({ photo: "grass", base: "#8a4d3d", dark: "#66372b", light: "#a86a57", rx: 1, ry: 2 }), roughness: .7 }), 1.7, .62, 3.15, { rz: -.07 });
  rbox(.2, .07, .3, .025, slipperMat, 2.58, .065, 2.62);
  rbox(.2, .07, .3, .025, slipperMat, 2.58, .065, 2.85);
  rbox(.38, .28, .14, .05, bagMat, 3.16, 1.29, 2.22);
  box(.7, .05, .05, timber, 3.45, 1.72, 2.6, { cast: false });
  [[2.32, "#4e6072"], [2.6, "#8a6a4f"], [2.88, "#5d6b52"]].forEach(([z, c]) => { cyl(.012, .012, .14, 6, steel, 3.44, 1.64, z, { cast: false }); box(.06, .2, .1, mat(c, { map: textures.fabric({ photo: "linen", base: c, dark: "#3a3f44", light: "#8a8f94", rx: 1, ry: 1 }), roughness: .9 }), 3.44, 1.48, z, { cast: false }); });
  box(.04, .8, .5, timberDark, 3.46, 1.5, 3.05, { cast: false });
  box(.03, .72, .42, basic("#d8e4e8"), 3.435, 1.5, 3.05, { cast: false });

  /* ---------- kitchen and dining ---------- */
  const cab = mat("#e4dccb", { map: textures.plaster({ base: "#e4dccb", rx: 1, ry: 1, seed: 21 }), roughness: .5 });
  const cabLight = mat("#eee7d8", { map: textures.plaster({ base: "#eee7d8", rx: 1, ry: 1, seed: 22 }), roughness: .46 });
  box(.54, .82, 1.9, cab, 3.17, .56, .61);
  const worktop = mat("#d0cabd", { map: textures.stone({ photo: "stonefloor", base: "#d0cabd", dark: "#b4aea1", light: "#e3ded2", rx: 2, ry: 1 }), roughness: .64 });
  box(.62, .06, 1.94, worktop, 3.15, 1.0, .61);
  box(.04, .52, 1.94, backsplash, 3.44, 1.3, .61, { cast: false });
  [[-.11, .44], [.37, .44], [.85, .44], [1.33, .44]].forEach(([z, w]) => {
    box(.02, .72, w, cabLight, 2.89, .56, z, { cast: false });
    box(.025, .022, .18, steel, 2.872, .84, z, { cast: false });
  });
  box(.42, .025, .56, steel, 3.14, 1.04, .15);
  box(.34, .012, .46, dark, 3.14, 1.055, .15, { cast: false });
  cyl(.017, .017, .28, 8, steel, 3.36, 1.18, .15);
  box(.03, .03, .22, steel, 3.27, 1.31, .15);
  cyl(.03, .03, .05, 10, steel, 3.36, 1.05, .15, { cast: false });
  box(.46, .025, .5, dark, 3.15, 1.045, 1.45);
  cyl(.095, .095, .014, 16, mat("#4a4c4f", { map: textures.stone({ photo: "metal", base: "#4a4c4f", dark: "#33363a", light: "#63676b", rx: 1, ry: 1 }), metalness: .4, roughness: .5 }), 3.15, 1.065, 1.32);
  cyl(.095, .095, .014, 16, mat("#4a4c4f", { map: textures.stone({ photo: "metal", base: "#4a4c4f", dark: "#33363a", light: "#63676b", rx: 1, ry: 1 }), metalness: .4, roughness: .5 }), 3.15, 1.065, 1.58);
  [[1.22, 1.45], [1.68, 1.45]].forEach(([z, x]) => cyl(.022, .022, .03, 10, steel, 2.9, 1.02, z, { rz: M / 2, cast: false }));
  box(.5, .12, .7, steel, 3.2, 2.04, 1.45);
  box(.44, .02, .6, dark, 3.2, 1.975, 1.45, { cast: false });
  box(.36, .025, .5, basic("#fff0cc"), 3.2, 1.95, 1.45, { cast: false });
  box(.22, .44, .3, steel, 3.26, 2.32, 1.45);
  box(.36, .56, .95, cabLight, 3.27, 1.93, .35);
  [[.11, .42], [.59, .42]].forEach(([z, w]) => {
    box(.02, .5, w, cabLight, 3.085, 1.93, z, { cast: false });
    box(.025, .022, .16, steel, 3.068, 1.72, z, { cast: false });
  });
  box(.26, .035, .85, oakLight, 3.31, 1.68, 1.45);
  [[3.3, 1.765, 1.22, "#c98b4b"], [3.3, 1.765, 1.42, "#6c7b58"], [3.3, 1.765, 1.6, "#b4573f"], [3.3, 1.765, 1.78, "#d9c9a8"]].forEach(([x, y, z, c]) => cyl(.055, .05, .13, 10, mat(c, { map: textures.plaster({ base: c, rx: 1, ry: 1 }), roughness: .6 }), x, y, z));
  const fridge = mat("#f1f0ec", { map: textures.plaster({ base: "#f1f0ec", rx: 1, ry: 2, seed: 25 }), roughness: .38, metalness: .15 });
  rbox(.64, 1.7, .7, .05, fridge, 3.12, 1.0, -.95);
  box(.03, .022, .64, mat("#c9c7c1", { map: textures.plaster({ base: "#c9c7c1", rx: 1, ry: 1 }), roughness: .5 }), 2.795, 1.1, -.95, { cast: false });
  box(.035, .46, .045, steel, 2.78, 1.3, -.72, { cast: false });
  box(.035, .3, .045, steel, 2.78, 1.3, -1.08, { cast: false });
  rbox(1.16, .06, .8, .025, oakLight, 1.35, .89, 1.05);
  box(1.02, .08, .66, oakDark, 1.35, .83, 1.05, { cast: false });
  [[.82, .72], [1.88, .72], [.82, 1.38], [1.88, 1.38]].forEach(([x, z]) => box(.06, .74, .06, oakDark, x, .52, z));
  box(.9, .05, .05, oakDark, 1.35, .28, .72, { cast: false });
  box(.9, .05, .05, oakDark, 1.35, .28, 1.38, { cast: false });
  function chair(x, z, ry) {
    const c = Math.cos(ry), s = Math.sin(ry);
    rbox(.42, .06, .42, .025, oakLight, x, .61, z, { ry });
    rbox(.42, .4, .055, .025, oakLight, x + .2 * s, .86, z + .2 * c, { ry });
    box(.04, .46, .04, oakDark, x - .18 * c - .16 * s, .38, z + .18 * s - .16 * c, { ry });
    box(.04, .46, .04, oakDark, x + .18 * c - .16 * s, .38, z - .18 * s - .16 * c, { ry });
    box(.04, .46, .04, oakDark, x - .18 * c + .16 * s, .38, z + .18 * s + .16 * c, { ry });
    box(.04, .46, .04, oakDark, x + .18 * c + .16 * s, .38, z - .18 * s + .16 * c, { ry });
  }
  chair(1.35, 1.68, 0);
  chair(.64, 1.05, -M / 2);
  cyl(.15, .11, .07, 16, white, 1.35, .955, 1.05);
  [[1.28, 1.0], [1.42, 1.08], [1.35, 1.12], [1.24, 1.1]].forEach(([x, z]) => sphere(.048, mat("#e58c32", { roughness: .65 }), x, 1.03, z));
  sphere(.085, mat("#3e4a55", { map: textures.plaster({ base: "#3e4a55", rx: 1, ry: 1 }), roughness: .35, metalness: .3 }), 1.55, 1.0, .95, { sy: .8 });
  cyl(.035, .03, .055, 10, white, 1.12, .98, .93);
  rbox(.28, .025, .2, .01, oakDark, 2.98, 1.045, .62, { ry: .12, cast: false });
  box(.18, .012, .14, mat("#d8d2c4", { map: textures.fabric({ photo: "linen", base: "#d8d2c4", dark: "#b8b0a0", light: "#efe9dc", rx: 1, ry: 1 }), roughness: .95 }), 2.98, 1.06, .62, { ry: .12, cast: false });
  cyl(.008, .008, .48, 6, dark, 1.35, 2.42, 1.05);
  cyl(.09, .25, .18, 18, mat("#3f454b", { map: textures.stone({ photo: "metal", base: "#3f454b", dark: "#2b3035", light: "#585e64", rx: 1, ry: 1 }), roughness: .5, metalness: .3 }), 1.35, 2.2, 1.05);
  const diningBulb = sphere(.062, basic("#fff0cc"), 1.35, 2.13, 1.05, { cast: false });

  /* ---------- living room ---------- */
  const sofa = mat("#5d7185", { map: textures.fabric({ photo: "linen", base: "#5d7185", dark: "#415364", light: "#7b90a5", rx: 4, ry: 4 }), roughness: .94 });
  const sofaLight = mat("#74889c", { map: textures.fabric({ photo: "linen", base: "#74889c", dark: "#56697b", light: "#91a4b7", rx: 4, ry: 4 }), roughness: .94 });
  const rust = mat("#b6603f", { map: textures.grass({ photo: "grass", base: "#b6603f", dark: "#873f27", light: "#d17d5c", rx: 3, ry: 3 }), roughness: .93 });
  const creamFabric = mat("#d9c9ad", { map: textures.grass({ photo: "grass", base: "#d9c9ad", dark: "#b8a78a", light: "#efe2c8", rx: 2, ry: 2 }), roughness: .92 });
  box(2.45, .02, 1.95, mat("#ffffff", { map: textures.grass({ photo: "grass", base: "#cfc3ae", dark: "#b3a58e", light: "#e6dcc9", rx: 3, ry: 3 }), roughness: .98 }), -1.65, .165, 1.9, { cast: false });
  rbox(.78, .34, 2.0, .08, sofa, -2.98, .34, 1.72);
  rbox(.64, .15, .9, .06, sofaLight, -2.83, .57, 1.25);
  rbox(.64, .15, .9, .06, sofaLight, -2.83, .57, 2.19);
  rbox(.22, .52, 1.9, .08, sofa, -3.29, .82, 1.72);
  rbox(.2, .36, .82, .06, sofaLight, -3.14, .75, 1.25);
  rbox(.2, .36, .82, .06, sofaLight, -3.14, .75, 2.19);
  rbox(.78, .5, .18, .07, sofa, -2.95, .55, .83);
  rbox(.78, .5, .18, .07, sofa, -2.95, .55, 2.61);
  [[-3.3, .86], [-2.66, .86], [-3.3, 2.58], [-2.66, 2.58]].forEach(([x, z]) => cyl(.035, .03, .06, 8, dark, x, .16, z, { cast: false }));
  rbox(.14, .36, .36, .06, rust, -2.84, .89, 1.15, { rz: .18 });
  rbox(.14, .36, .36, .06, creamFabric, -2.84, .89, 2.3, { rz: -.14 });
  rbox(.5, .05, .62, .02, creamFabric, -2.9, .525, 2.32, { ry: .04, cast: false });
  rbox(1.1, .08, .62, .04, oakDark, -1.6, .44, 1.95);
  rbox(.92, .04, .46, .02, oakDark, -1.6, .2, 1.95, { cast: false });
  [[-2.08, 1.7], [-1.12, 1.7], [-2.08, 2.2], [-1.12, 2.2]].forEach(([x, z]) => box(.06, .38, .06, oakDark, x, .34, z));
  cyl(.13, .1, .06, 16, white, -1.78, .51, 1.95);
  sphere(.045, mat("#e58c32", { roughness: .65 }), -1.83, .575, 1.93);
  sphere(.045, mat("#e58c32", { roughness: .65 }), -1.72, .575, 1.98);
  box(.25, .025, .34, mat("#3f5b78", { map: textures.fabric({ photo: "linen", base: "#3f5b78", dark: "#2c425a", light: "#58779a", rx: 1, ry: 1 }), roughness: .7 }), -1.38, .492, 1.93, { ry: .3 });
  box(.22, .02, .3, mat("#d8d2c4", { map: textures.plaster({ base: "#d8d2c4", rx: 1, ry: 1 }), roughness: .9 }), -1.37, .512, 1.94, { ry: .3, cast: false });
  cyl(.22, .17, .38, 14, mat("#b8a48e", { map: textures.stone({ photo: "stonefloor", base: "#b8a48e", dark: "#988772", light: "#d0bea8", rx: 1, ry: 1 }), roughness: .8 }), -2.75, .34, 3.02);
  cyl(.24, .23, .06, 14, mat("#b8a48e", { map: textures.stone({ photo: "stonefloor", base: "#b8a48e", dark: "#988772", light: "#d0bea8", rx: 1, ry: 1 }), roughness: .8 }), -2.75, .55, 3.02, { cast: false });
  cyl(.035, .05, .62, 8, mat("#5a4635", { map: textures.wood({ photo: "bark", base: "#5a4635", dark: "#3d2f24", light: "#755e4a", rx: 1, ry: 2 }), roughness: .9 }), -2.75, .8, 3.02);
  const plantLeaves = [];
  [[-2.75, 1.12, 3.02, .24, "#48633f"], [-2.56, 1.26, 2.96, .19, "#567349"], [-2.92, 1.3, 3.08, .18, "#3f593a"], [-2.68, 1.42, 2.99, .16, "#58754b"], [-2.86, 1.46, 3.12, .14, "#4c6941"], [-2.6, 1.44, 3.1, .13, "#4f6c44"], [-2.98, 1.16, 2.94, .15, "#45603d"]].forEach(([x, y, z, r, c], i) => {
    const leaf = sphere(r, mat(c, { map: textures.grass({ photo: "grass", base: c, dark: "#33492e", light: "#6f8a5c", rx: 1, ry: 1 }), roughness: .95 }), x, y, z, { sy: .76, seg: 11 });
    plantLeaves.push({ m: leaf, x, y, z, ph: i * 1.37 });
  });
  cyl(.16, .18, .04, 16, dark, -3.12, .17, 2.96, { cast: false });
  cyl(.02, .02, 1.42, 8, concrete, -3.12, .86, 2.96);
  cyl(.15, .2, .26, 16, mat("#e8ddc8", { map: textures.plaster({ base: "#e8ddc8", rx: 1, ry: 1 }), roughness: .9 }), -3.12, 1.66, 2.96);
  const livingBulb = sphere(.055, basic("#fff0cc"), -3.12, 1.56, 2.96, { cast: false });
  box(.04, .56, .76, timberDark, -3.44, 1.9, 1.72, { cast: false });
  box(.05, .44, .62, basic("#e6dfd0"), -3.43, 1.9, 1.72, { cast: false });
  const artTex = tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c9d8e2"); gr.addColorStop(.55, "#e6e2d4"); gr.addColorStop(.62, "#9aa88a"); gr.addColorStop(1, "#6f7d62");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(90,110,120,.55)"; g.beginPath(); g.moveTo(0, h * .58); g.quadraticCurveTo(w * .3, h * .38, w * .55, h * .55); g.quadraticCurveTo(w * .8, h * .42, w, h * .56); g.lineTo(w, h * .66); g.lineTo(0, h * .66); g.fill();
    g.fillStyle = "rgba(60,80,60,.5)"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(14 + i * 20, h * .72, 12, 0, 7); g.fill(); }
  });
  box(.02, .44, .62, mat("#ffffff", { map: artTex, roughness: .85 }), -3.4, 1.9, 1.72, { cast: false });
  cyl(.016, .016, 1.72, 6, timberDark, -1.95, 2.22, 3.39, { rz: M / 2 });
  cyl(.035, .035, .05, 8, timberDark, -2.83, 2.22, 3.39, { rz: M / 2, cast: false });
  cyl(.035, .035, .05, 8, timberDark, -1.07, 2.22, 3.39, { rz: M / 2, cast: false });
  const curtainMat = mat("#d8c9ae", { map: textures.fabric({ photo: "linen", base: "#d8c9ae", dark: "#b9aa8e", light: "#efe3cb", rx: 1, ry: 2 }), roughness: .95 });
  const curtains = [
    box(.2, 1.26, .07, curtainMat, -2.62, 1.57, 3.39, { cast: false }),
    box(.2, 1.26, .07, curtainMat, -1.28, 1.57, 3.39, { cast: false }),
    box(.14, 1.26, .06, curtainMat, -2.43, 1.57, 3.37, { cast: false }),
    box(.14, 1.26, .06, curtainMat, -1.47, 1.57, 3.37, { cast: false })
  ];

  /* ---------- tatami corner, bath partitions ---------- */
  box(2.25, .05, 2.45, tatami, -2.33, .175, -1.75, { cast: false });
  plane(.56, 1.62, shojiMat, -3.17, 1.0, -.49);
  plane(.56, 1.62, shojiMat, -2.6, 1.0, -.49);
  plane(.9, 1.62, shojiMat, -1.19, 1.0, -2.5, { ry: M / 2 });
  box(1.18, .07, .07, timber, -2.885, 1.84, -.49);
  box(1.18, .07, .07, timber, -2.885, .23, -.49);
  cyl(.34, .34, .035, 18, oakDark, -2.42, .49, -1.28);
  cyl(.045, .06, .27, 8, oakDark, -2.42, .34, -1.28);
  rbox(.42, .06, .42, .03, rust, -2.42, .23, -.74);
  rbox(.42, .06, .42, .03, mat("#4e6072", { map: textures.fabric({ photo: "linen", base: "#4e6072", dark: "#394858", light: "#66798d", rx: 1, ry: 1 }), roughness: .9 }), -2.42, .23, -1.82);
  sphere(.07, dark, -2.3, .56, -1.24, { sy: .8 });
  box(.1, 2.5, 1.6, intWall, 1.85, 1.4, -2.35);
  box(.2, 2.5, .1, intWall, 1.95, 1.4, -1.55);
  box(.72, 2.5, .1, intWall, 3.11, 1.4, -1.55);
  box(.7, .5, .1, intWall, 2.4, 2.25, -1.55);

  /* ---------- bathroom interior ---------- */
  box(1.57, 2.2, .04, bathTile, 2.685, 1.35, -3.03, { cast: false });
  box(.04, 2.2, 1.47, bathTile, 3.44, 1.35, -2.335, { cast: false });
  box(1.57, .04, 1.47, bathFloor, 2.685, .17, -2.335, { cast: false });
  box(.3, .025, .3, basic("#fff2d8"), 2.65, 2.6, -2.3, { cast: false });
  rbox(1.18, .56, .68, .09, white, 2.82, .47, -2.66);
  rbox(.94, .025, .46, .02, mat("#a9d1d8", { map: textures.water({ base: "#a9d1d8", light: "#d6eef2", dark: "#7fb0b8", rx: 2, ry: 2 }), roughness: .12, metalness: .1 }), 2.82, .755, -2.66, { cast: false });
  box(.04, .06, .2, steel, 2.44, .88, -2.84, { cast: false });
  cyl(.018, .018, .3, 8, steel, 2.44, 1.0, -2.93, { cast: false });
  box(.34, .28, .28, mat("#d9c9ad", { map: textures.wood({ photo: "plank", base: "#d9c9ad", dark: "#b8a88c", light: "#efe2c8", rx: 1, ry: 1 }), roughness: .7 }), 2.22, .34, -2.02);
  cyl(.16, .13, .22, 12, mat("#d9d2c6", { map: textures.plaster({ base: "#d9d2c6", rx: 1, ry: 1 }), roughness: .5 }), 2.48, .32, -1.95);
  box(.46, .56, .02, timber, 2.52, 1.72, -2.99, { cast: false });
  box(.4, .5, .025, basic("#cfe0e6"), 2.52, 1.72, -2.975, { cast: false });
  box(.07, 2.1, .13, timber, 2.03, 1.2, -1.55, { cast: false });
  box(.07, 2.1, .13, timber, 2.77, 1.2, -1.55, { cast: false });
  box(.8, .08, .13, timber, 2.4, 2.17, -1.55, { cast: false });
  box(.92, .04, .18, concrete, 2.4, .21, -1.55, { cast: false });
  cyl(.015, .015, .56, 8, steel, 3.39, 1.5, -2.0, { rx: M / 2, cast: false });
  rbox(.04, .42, .3, .015, mat("#d8d2c4", { map: textures.fabric({ photo: "linen", base: "#d8d2c4", dark: "#b8b0a0", light: "#efe9dc", rx: 1, ry: 2 }), roughness: .95 }), 3.37, 1.27, -2.0, { cast: false });
  box(.5, .03, .14, timber, 2.15, 1.36, -2.94, { cast: false });
  [[2.0, "#d9d2c6"], [2.15, "#8fa392"], [2.3, "#c98b4b"]].forEach(([x, c]) => cyl(.035, .04, .14, 10, mat(c, { map: textures.plaster({ base: c, rx: 1, ry: 1 }), roughness: .45 }), x, 1.445, -2.94, { cast: false }));
  rbox(.7, .02, .45, .01, mat("#d8d2c4", { map: textures.fabric({ photo: "linen", base: "#d8d2c4", dark: "#b8b0a0", light: "#efe9dc", rx: 2, ry: 2 }), roughness: .96 }), 2.45, .2, -2.05, { cast: false });
  cyl(.018, .018, .86, 8, timberDark, 2.4, 2.2, -1.54, { rz: M / 2, cast: false });
  const noren = mat("#566b7d", { map: textures.fabric({ photo: "linen", base: "#566b7d", dark: "#3d5062", light: "#748898", rx: 2, ry: 2 }), roughness: .95, side: "double" });
  const nw = 0.095, nxs = [2.155, 2.235, 2.315, 2.4, 2.48, 2.56, 2.645, 2.725];
  const norenPanels = [];
  nxs.forEach((x, i) => {
    const hh = [.94, .87, .98, .9, .96, .86, .99, .91][i];
    const baseRy = (i % 2 ? .08 : -.05);
    const panel = box(nw, hh, .012, noren, x, 2.12 - hh / 2, -1.548 + (i % 2 ? .022 : -.01), { cast: false, ry: baseRy });
    norenPanels.push({ m: panel, baseRy, ph: i * .62 });
  });

  /* ---------- wooden stairs and upper-floor rail ---------- */
  const treadB = mat("#d2cfc8", { map: textures.wood({ base: "#d3ab7a", dark: "#b58c5c", light: "#e4c193", planks: 5, rx: 1.2, ry: 1.2, seed: 9, rotation: Math.PI / 2 }), roughness: .76 });
  const treadC = mat("#c9b59a", { map: textures.wood({ base: "#bfa380", dark: "#987c5a", light: "#d6bd99", planks: 4, rx: 1.1, ry: 1.1, seed: 17 }), roughness: .82 });
  const treadMats = [oakLight, treadB, treadC, oakLight, treadB];
  for (let i = 0; i < 12; i++) {
    const top = .15 + (i + 1) * .229, z = -.6 - i * .19 - .105;
    box(.95, .05, .21, treadMats[i % 5], .675 + (i % 3 - 1) * .006, top - .025, z);
    box(.9, .008, .025, dark, .675 + (i % 3 - 1) * .006, top + .004, z - .07, { cast: false });
  }
  box(.07, .24, 3.42, oakDark, .205, 1.58, -1.8, { rx: .878 });
  box(.07, .24, 3.42, oakDark, 1.145, 1.58, -1.8, { rx: .878 });
  box(.06, .24, 3.66, oakDark, .185, 1.5, -1.675, { rx: .873 });
  box(.06, .24, 3.66, oakDark, 1.165, 1.5, -1.675, { rx: .873 });
  cyl(.026, .026, 3.3, 8, timberDark, 1.16, 2.31, -1.675, { rx: -.698 });
  box(.045, .86, .045, timberDark, 1.16, .64, -.68);
  box(.045, .86, .045, timberDark, 1.16, 2.42, -2.65);
  box(.04, .05, 2.42, timberDark, .085, 3.82, -1.76);
  box(.04, .84, .04, timberDark, .085, 3.39, -.6);
  box(.04, .84, .04, timberDark, .085, 3.39, -1.76);
  box(.04, .84, .04, timberDark, .085, 3.39, -2.9);
  box(.34, .05, .34, basic("#fff0d2"), 1.4, 2.62, -1.2, { cast: false });

  /* ---------- upstairs Fuji room ---------- */
  const rug2 = mat("#ffffff", { map: textures.fabric({ photo: "linen", base: "#788b8c", dark: "#5f7273", light: "#93a5a6", rx: 2, ry: 2 }), roughness: .98 });
  box(1.9, .015, 1.25, rug2, -.7, 2.958, -1.9, { cast: false });
  box(2.9, .09, .52, oakLight, -.35, 3.455, -2.72);
  box(.08, .46, .46, oakLight, -1.68, 3.18, -2.72);
  box(.08, .46, .46, oakLight, .98, 3.18, -2.72);
  rbox(.6, .08, .42, .03, rust, -1.05, 3.54, -2.72);
  rbox(.6, .08, .42, .03, creamFabric, .05, 3.54, -2.72);
  cyl(.38, .38, .045, 20, oakDark, -1.15, 3.27, -1.95);
  cyl(.05, .07, .28, 10, oakDark, -1.15, 3.11, -1.95);
  cyl(.04, .035, .06, 12, white, -1.2, 3.33, -1.95);
  cyl(.04, .055, .14, 10, mat("#5f7d74", { map: textures.plaster({ base: "#5f7d74", rx: 1, ry: 1 }), roughness: .4 }), -.98, 3.37, -1.9);
  sphere(.055, mat("#7d9b62", { map: textures.grass({ photo: "grass", base: "#7d9b62", dark: "#5d7a48", light: "#9ab77e", rx: 1, ry: 1 }), roughness: .9 }), -.98, 3.48, -1.9, { sy: .8 });
  rbox(.46, .09, .46, .04, mat("#4f6275", { map: textures.fabric({ photo: "linen", base: "#4f6275", dark: "#3a4a5a", light: "#66798d", rx: 2, ry: 2 }), roughness: .92 }), .15, 3.015, -1.62);
  rbox(.46, .42, .1, .04, mat("#4f6275", { map: textures.fabric({ photo: "linen", base: "#4f6275", dark: "#3a4a5a", light: "#66798d", rx: 2, ry: 2 }), roughness: .92 }), .15, 3.21, -1.4, { rx: -.12 });
  cyl(.19, .15, .32, 14, mat("#b39c83", { map: textures.stone({ photo: "stonefloor", base: "#b39c83", dark: "#93806a", light: "#cbb69e", rx: 1, ry: 1 }), roughness: .85 }), .95, 3.11, -2.68);
  cyl(.21, .2, .05, 14, mat("#b39c83", { map: textures.stone({ photo: "stonefloor", base: "#b39c83", dark: "#93806a", light: "#cbb69e", rx: 1, ry: 1 }), roughness: .85 }), .95, 3.29, -2.68, { cast: false });
  cyl(.028, .04, .55, 8, mat("#5a4635", { map: textures.wood({ photo: "bark", base: "#5a4635", dark: "#3d2f24", light: "#755e4a", rx: 1, ry: 2 }), roughness: .9 }), .95, 3.54, -2.68);
  const upstairsLeaves = [];
  [[.95, 3.84, -2.68, .18], [.82, 3.96, -2.64, .15], [1.07, 3.98, -2.72, .14], [.9, 4.08, -2.66, .12], [1.02, 4.12, -2.6, .11], [.78, 4.06, -2.72, .1]].forEach(([x, y, z, r], i) => {
    const leaf = sphere(r, mat("#4d6a44", { map: textures.grass({ photo: "grass", base: "#4d6a44", dark: "#384f32", light: "#68855c", rx: 1, ry: 1 }), roughness: .95 }), x, y, z, { sy: .8, seg: 9 });
    upstairsLeaves.push({ m: leaf, x, y, z, ph: i * 1.21 + .4 });
  });
  cyl(.007, .007, .3, 6, dark, 1.05, 5.12, -1.45);
  cyl(.11, .24, .2, 16, mat("#efe4d0", { map: textures.plaster({ base: "#efe4d0", rx: 1, ry: 1 }), roughness: .9 }), 1.05, 4.95, -1.45);
  const upstairsBulb = sphere(.055, basic("#fff1cf"), 1.05, 4.86, -1.45, { cast: false });
  box(.16, 2.0, .05, mat("#e6dcc9", { map: textures.plaster({ base: "#e6dcc9", rx: 1, ry: 2 }), roughness: .96 }), -2.05, 4.1, -3.02, { cast: false });
  box(.16, 2.0, .05, mat("#e6dcc9", { map: textures.plaster({ base: "#e6dcc9", rx: 1, ry: 2 }), roughness: .96 }), 1.35, 4.1, -3.02, { cast: false });
  box(3.4, .04, .14, timber, -.35, 3.99, -2.95, { cast: false });
  cyl(.016, .016, 3.8, 6, timberDark, -.35, 5.15, -3.0, { rz: M / 2 });
  box(.85, .65, .28, oakDark, -2.78, 3.275, -2.86);
  [[-3.05, "#a9583f"], [-2.92, "#d3c3a4"], [-2.78, "#526b7f"], [-2.63, "#8a7c54"]].forEach(([x, c], i) => box(.07, .2 + (i % 2) * .04, .18, mat(c, { map: textures.plaster({ base: c, rx: 1, ry: 1 }), roughness: .85 }), x, 3.705, -2.83));
  rbox(.42, .06, .42, .025, oakLight, -.35, 3.32, -2.18);
  rbox(.42, .38, .055, .025, oakLight, -.35, 3.56, -1.98);
  [[-.53, -2.35], [-.17, -2.35], [-.53, -2.01], [-.17, -2.01]].forEach(([x, z]) => box(.04, .37, .04, oakDark, x, 3.135, z));
  cyl(.09, .11, .025, 14, dark, .72, 3.52, -2.82, { cast: false });
  cyl(.012, .012, .34, 6, dark, .72, 3.69, -2.82, { cast: false });
  cyl(.06, .13, .12, 14, mat("#efe4d0", { map: textures.plaster({ base: "#efe4d0", rx: 1, ry: 1 }), roughness: .9 }), .72, 3.88, -2.78, { cast: false });
  sphere(.04, basic("#fff0cc"), .72, 3.82, -2.78, { cast: false });
  box(.24, .035, .18, mat("#526b7f", { map: textures.fabric({ photo: "linen", base: "#526b7f", dark: "#3b5062", light: "#6a859c", rx: 1, ry: 1 }), roughness: .85 }), .25, 3.52, -2.8, { ry: .15, cast: false });
  box(.22, .03, .16, mat("#d3c3a4", { map: textures.plaster({ base: "#d3c3a4", rx: 1, ry: 1 }), roughness: .85 }), .26, 3.555, -2.8, { ry: .1, cast: false });
  [[-5.5, -25, 1.4], [3.2, -23.5, 1.2], [10.5, -28, 1.5]].forEach(([x, z, s]) => {
    cyl(.1 * s, .14 * s, s * 1.6, 7, trunkMat, x, s * .8, z, { cast: false, receive: false });
    sphere(s * 1.1, hedgeRow, x, s * 2.1, z, { sy: .85, seg: 10, cast: false, receive: false });
  });

  /* ---------- bicycle, doorstep plants, house plaque ---------- */
  const rubber = mat("#26282a", { map: textures.gravel({ photo: "stonefloor", base: "#26282a", dark: "#1a1c1e", light: "#3a3d40", rx: 2, ry: 2 }), roughness: .9 });
  const torus = (r, tube, material, x, y, z) => {
    const m = new T.Mesh(new T.TorusGeometry(r, tube, 8, 18), material);
    m.position.set(x, y, z); return ctx.add(m);
  };
  const bikeMat = mat("#3f6f8f", { map: textures.stone({ photo: "metal", base: "#3f6f8f", dark: "#2c5068", light: "#5c8fb0", rx: 1, ry: 1 }), roughness: .55, metalness: .35 });
  torus(.31, .028, rubber, .12, .33, 4.5);
  torus(.31, .028, rubber, 1.0, .33, 4.5);
  box(.62, .035, .035, bikeMat, .36, .43, 4.5);
  box(.04, .52, .04, bikeMat, .4, .63, 4.5, { rz: .2 });
  box(.62, .04, .04, bikeMat, .68, .78, 4.5, { rz: .08 });
  box(.04, .62, .04, bikeMat, .79, .57, 4.5, { rz: -.78 });
  box(.04, .64, .04, bikeMat, .95, .63, 4.5, { rz: .23 });
  box(.04, .06, .5, timberDark, .93, .93, 4.5);
  box(.24, .055, .11, dark, .39, .9, 4.5);
  rbox(.3, .22, .26, .03, mat("#b58d56", { map: textures.wood({ base: "#b58d56", dark: "#907043", light: "#cba671", planks: 5, rx: 1, ry: 1, seed: 21 }), roughness: .9 }), 1.04, .8, 4.5);
  const doorstepLeaves = [];
  [[1.52, 3.96, .19], [3.08, 3.96, .16]].forEach(([x, z, r], i) => {
    cyl(r, r * .82, r * 1.7, 12, mat("#b09a80", { map: textures.stone({ photo: "stonefloor", base: "#b09a80", dark: "#8f7c66", light: "#c9b59c", rx: 1, ry: 1 }), roughness: .85 }), x, r * .85, z);
    cyl(r * .22, r * .3, r * 1.8, 8, mat("#5a4635", { map: textures.wood({ photo: "bark", base: "#5a4635", dark: "#3d2f24", light: "#755e4a", rx: 1, ry: 2 }), roughness: .9 }), x, r * 2.4, z);
    const leaf = sphere(r * 1.35, mat("#536e48", { map: textures.grass({ photo: "grass", base: "#536e48", dark: "#3d5436", light: "#6f8c62", rx: 1, ry: 1 }), roughness: .95 }), x, r * 3.9, z, { sy: .85 });
    doorstepLeaves.push({ m: leaf, x, y: r * 3.9, z, ph: i * 1.9 });
  });
  box(.34, .16, .03, basic("#e9e4d8"), 3.22, 1.62, 3.65, { cast: false });
  box(.18, .04, .01, dark, 3.22, 1.62, 3.67, { cast: false });

  /* ---------- interior lights ---------- */
  const livingLamp = light.point("#ffdcae", .68, -.6, 2.3, 1.3, { distance: 12, decay: 1.35 });
  const diningLamp = light.point("#ffe0b8", .50, .6, 4.8, -1.4, { distance: 9, decay: 1.4 });
  const stairLamp = light.point("#ffe2c0", .42, 1.2, 2.25, -1.5, { distance: 7, decay: 1.4 });

  /* ---------- ambient life: steam, dust motes, light, fabric and foliage ---------- */
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const steamTex = tex(64, 64, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,248,236,.75)");
    rg.addColorStop(.45, "rgba(255,244,228,.28)");
    rg.addColorStop(1, "rgba(255,244,228,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { wrap: false });
  const steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 4; i++) {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false, color: 0xfff3df }));
      sp.position.set(1.55, 1.12, .95);
      ctx.scene.add(sp);
      steam.push({ sp, ph: i / 4 });
    }
  }

  const narrow = (window.innerWidth || 1024) < 700;
  const moteCount = narrow ? 8 : 16;
  const motePos = new Float32Array(moteCount * 3);
  const motes = [];
  let motePts = null;
  if (!reduceMotion) {
    for (let i = 0; i < moteCount; i++) {
      const x = -2.9 + (i / moteCount) * 3.4 + Math.sin(i * 5.3) * .25;
      const y = .85 + ((i * .37) % 1.25);
      const z = 1.1 + ((i * .61) % 2.2);
      motePos[i * 3] = x; motePos[i * 3 + 1] = y; motePos[i * 3 + 2] = z;
      motes.push({ x, y, z, ph: i * 1.13, sp: .3 + (i % 5) * .08 });
    }
    const mg = new T.BufferGeometry();
    mg.setAttribute("position", new T.BufferAttribute(motePos, 3));
    const moteTex = tex(32, 32, (g, w, h) => {
      const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      rg.addColorStop(0, "rgba(255,246,226,.95)");
      rg.addColorStop(.35, "rgba(255,240,214,.45)");
      rg.addColorStop(1, "rgba(255,240,214,0)");
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    }, { wrap: false });
    const moteMat = new T.PointsMaterial({ map: moteTex, size: .036, transparent: true, opacity: .42, depthWrite: false, blending: T.AdditiveBlending, color: 0xfff0d8, sizeAttenuation: true });
    motePts = new T.Points(mg, moteMat);
    motePts.frustumCulled = false;
    ctx.scene.add(motePts);
  }

  const leafSway = [...plantLeaves, ...upstairsLeaves, ...doorstepLeaves];
  const curtainBase = curtains.map(c => c.rotation.z);

  ctx.onFrame(now => {
    if (reduceMotion) {
      livingLamp.intensity = .5;
      return;
    }
    const t = now * .001;
    /* Lamps, bulbs, glazing and sunlight stay steady; only objects move. */
    norenPanels.forEach(n => {
      n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .045 + Math.sin(t * 2.3 + n.ph * .7) * .012;
      n.m.rotation.y = n.baseRy + Math.sin(t * .85 + n.ph * 1.3) * .022;
    });
    curtains.forEach((c, i) => {
      c.rotation.z = curtainBase[i] + Math.sin(t * .7 + i * 1.4) * .012;
      c.rotation.x = Math.sin(t * .52 + i * .9) * .012;
    });
    leafSway.forEach(l => {
      l.m.position.y = l.y + Math.sin(t * 1.15 + l.ph) * .012;
      l.m.position.x = l.x + Math.sin(t * .72 + l.ph * 1.3) * .007;
      l.m.rotation.z = Math.sin(t * .95 + l.ph) * .06;
      l.m.rotation.x = Math.cos(t * .78 + l.ph) * .035;
    });
    steam.forEach((p, i) => {
      const f = ((t * .21 + p.ph) % 1 + 1) % 1;
      p.sp.position.set(1.55 + Math.sin(t * .7 + i * 2.1) * .035 * f + f * .03, 1.12 + f * .42, .95 + Math.cos(t * .55 + i) * .03 * f);
      const s = .09 + f * .2;
      p.sp.scale.set(s, s, 1);
      p.sp.material.opacity = Math.sin(f * Math.PI) * .19 * (1 - f * .35);
    });
    if (motePts) {
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        motePos[i * 3] = m.x + Math.sin(t * .21 + m.ph) * .22;
        const yy = m.y + Math.sin(t * .34 + m.ph * 1.7) * .13 + t * .018 * m.sp;
        motePos[i * 3 + 1] = .85 + ((yy - .85) % 1.3 + 1.3) % 1.3;
        motePos[i * 3 + 2] = m.z + Math.cos(t * .17 + m.ph * .8) * .18;
      }
      motePts.geometry.attributes.position.needsUpdate = true;
    }
  });

  return {
    fov: 60,
    exposure: .91,
    shots: [
      { key: "Street", title: "Quiet lane, Fuji framed", text: "The townhouse sits on a quiet back street in Hokuto, where a snow-capped Mount Fuji closes the view.", eye: V(8.5, 1.72, 9.6), look: V(0.9, 3.8, -7), hold: 3.4 },
      { key: "Genkan", title: "Genkan with a tile step", text: "A grey tile step and a slim shoe cabinet keep this compact entry tidy, with new flooring running through the home.", eye: V(2.1, 1.6, .7), look: V(2.5, .8, 3.05), hold: 3.0, travel: 4.8,
        via: [V(6.6, 1.7, 7.3), V(4.2, 1.68, 5.5), V(2.9, 1.66, 4.65), V(2.38, 1.62, 3.8), V(2.26, 1.6, 2.5), V(2.18, 1.6, 1.5)], lookVia: [V(2.9, 1.8, 2.4), V(2.7, 1.0, 2.2)] },
      { key: "Kitchen", title: "Updated kitchen and dining", text: "White tiled counters, a steel sink and a pale wood dining table sit in the refreshed kitchen at the centre of the plan.", eye: V(.55, 1.62, 1.9), look: V(2.9, 1.02, .95), hold: 3.2, travel: 4.0,
        via: [V(1.85, 1.62, 1.15), V(1.25, 1.62, 1.5), V(.9, 1.62, 1.75)], lookVia: [V(2.5, 1.1, 2.2), V(2.2, 1.1, 1.5)] },
      { key: "Living", title: "Living room with new oak floors", text: "New oak flooring runs through the living room, where a compact sofa faces a low table beside the replaced front window.", eye: V(.2, 1.62, .5), look: V(-2.05, 1.05, 2.1), hold: 3.1, travel: 4.2,
        via: [V(.35, 1.63, 1.35), V(.22, 1.62, .85)], lookVia: [V(.3, 1.35, 1.1)] },
      { key: "Stairs", title: "Stairs up, compact bath", text: "A wooden staircase rises beside the compact cream-tiled bath, with a deep tub and a simple stool and bucket.", eye: V(.95, 1.62, .75), look: V(1.5, 1.15, -2.3), hold: 3.0, travel: 4.4,
        via: [V(.52, 1.63, .64), V(.78, 1.63, .7)], lookVia: [V(.85, 1.3, .5), V(1.5, 1.25, -.8)] },
      { key: "Fuji", title: "Fuji framed from upstairs", text: "The upstairs room frames snow-capped Mount Fuji through a wide window, above the quiet roofs of the neighbourhood.", eye: V(-.15, 4.6, -1.3), look: V(.2, 4.35, -3.15), hold: 3.6, travel: 7.6,
        via: [V(1.1, 1.68, -.32), V(.675, 1.9, -.62), V(.675, 2.45, -1.35), V(.675, 3.1, -2.1), V(.675, 3.65, -2.62), V(.35, 4.2, -2.2)],
        lookVia: [V(1.1, 1.9, -2.6), V(.6, 3.2, -3.0), V(.35, 4.1, -3.2)] }
    ]
  };
};
