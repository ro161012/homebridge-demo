/* Tomo, Hiroshima — sample two-storey port townhouse (112 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["tomo"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, sun and sea ---------- */
  sky("#79a9d2", "#c9dce4", "#edf0e3", { fog: "#d8e5e7", fogNear: 36, fogFar: 165 });
  light.hemi("#d6e8f6", "#6b5b4a", 0.74);
  light.dir("#ffe8c9", 2.05, -8.5, 11.5, 8.5, { tx: 0, ty: 1.2, tz: 0.4, size: 18, map: 1024 });
  light.dir("#cfe0f2", 0.35, 6, 8, -9, { tx: 0, ty: 3, tz: -2, size: 20, cast: false });

  /* ---------- materials and procedural textures ---------- */
  const plaster = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 2, ry: 1, seed: 12 }), roughness: .93 });
  const plasterIn = mat("#ebe3d3", { map: textures.plaster({ base: "#ebe3d3", rx: 1, ry: 2, seed: 9 }), roughness: .94 });
  const ceilingMat = mat("#eee7da", { map: textures.plaster({ base: "#eee7da", rx: 3, ry: 3, seed: 17 }), roughness: .94 });
  const darkWood = mat("#4c3626", { map: textures.wood({ base: "#4c3626", dark: "#2f2017", light: "#6b4d36", planks: 4, rx: 2, ry: 1, seed: 3 }), roughness: .82 });
  const midWood = mat("#76563c", { map: textures.wood({ base: "#76563c", dark: "#553c2a", light: "#947054", planks: 5, rx: 2, ry: 1, seed: 7 }), roughness: .78 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#a98763", dark: "#7f6346", light: "#c4a683", planks: 7, rx: 4, ry: 4, seed: 5 }), roughness: .7 });
  const deckWood = mat("#ffffff", { map: textures.wood({ base: "#ad8c63", dark: "#876848", light: "#c7a67d", planks: 6, rx: 2, ry: 2, seed: 11 }), roughness: .72 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ad7d", dark: "#7a7650", rx: 2, ry: 2, seed: 4 }), roughness: .95 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b5864", dark: "#2c343c", light: "#73828f", rx: 5, ry: 3 }), roughness: .72 });
  const ridgeMat = mat("#39434d", { map: textures.tile({ photo: "kawara", base: "#39434d", dark: "#242b31", light: "#56626d", rx: 2, ry: 1 }), roughness: .6 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#928e84", dark: "#66635b", light: "#b2ada1", rx: 2, ry: 2 }), roughness: .94 });
  const plasterN1 = mat("#e6ddcd", { map: textures.plaster({ base: "#e6ddcd", rx: 2, ry: 1, seed: 21 }), roughness: .94 });
  const plasterN2 = mat("#ded7c8", { map: textures.plaster({ base: "#ded7c8", rx: 2, ry: 1, seed: 27 }), roughness: .94 });
  const roofN = mat("#4a5661", { map: textures.tile({ photo: "kawara", base: "#4a5661", dark: "#2e3740", light: "#6f7d8a", rx: 4, ry: 2 }), roughness: .8 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efe1", frame: "#5c4130" }), roughness: .9, side: "double" });
  const glassMat = basic("#cfe3ea", { transparent: true, opacity: .16, depthWrite: false, side: "double", fog: false });
  const warmGlow = basic("#ffe7bd", { side: "double" });
  const entryStone = mat("#ffffff", { roughness: .9, map: textures.stone({ photo: "stonefloor", base: "#8c8d89", dark: "#666963", light: "#b4b5ae", rx: 2, ry: 2 }) });
  const laneMat = mat("#ffffff", { roughness: .95, map: textures.stone({ photo: "stonefloor", base: "#9c9588", dark: "#6f695e", light: "#c4bdaf", rx: 10, ry: 2 }) });
  const kitchenTileMat = mat("#ffffff", { roughness: .5, map: textures.tile({ photo: "walltile", base: "#e9e5dc", dark: "#c7c1b4", light: "#f7f4ee", rx: 2, ry: 1 }) });
  const tileFloor = mat("#ffffff", { roughness: .68, map: textures.stone({ photo: "stonefloor", base: "#cdc7bb", dark: "#a9a294", light: "#e4ded2", rx: 2, ry: 2 }) });
  const woodBath = mat("#ffffff", { map: textures.wood({ base: "#bfa07a", dark: "#977955", light: "#d4b792", planks: 5, rx: 2, ry: 1, seed: 15 }), roughness: .66 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#819067", dark: "#5d6e4a", light: "#a0ad83", rx: 8, ry: 6, seed: 8 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bdb6a7", dark: "#989083", light: "#d8d1c3", rx: 4, ry: 3 }), roughness: .95 });
  const waterMat = mat("#a9bcc0", { map: textures.water({ base: "#2f5c6b", light: "#7da7ae", dark: "#193946", rx: 6, ry: 3, seed: 4 }), roughness: .18, metalness: .2 });
  const steel = mat("#b4bcc0", { map: textures.stone({ photo: "metal", base: "#b4bcc0", dark: "#8f979c", light: "#d6dde1", rx: 1, ry: 1 }), roughness: .35, metalness: .6 });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 1, ry: 1, seed: 31 }), roughness: .5 });
  const ceramic = mat("#3b4c52", { map: textures.stone({ photo: "stonefloor", base: "#3b4c52", dark: "#26343a", light: "#5f737a", rx: 1, ry: 1 }), roughness: .35 });
  const ink = mat("#2e3032", { map: textures.stone({ photo: "metal", base: "#2e3032", dark: "#1c1e20", light: "#4b4f52", rx: 1, ry: 1 }), roughness: .5, metalness: .45 });
  const indigo = mat("#3b4c62", { map: textures.fabric({ photo: "fabric", base: "#3b4c62", dark: "#293545", light: "#53667f", rx: 2, ry: 2 }), roughness: .94 });
  const rust = mat("#a55e3e", { map: textures.fabric({ photo: "fabric", base: "#a55e3e", dark: "#7d432b", light: "#c17d5b", rx: 2, ry: 2 }), roughness: .94 });
  const leafDark = mat("#3f6245", { map: textures.grass({ photo: "leaves", base: "#3f6245", dark: "#2b4a33", light: "#5e8666", rx: 1, ry: 1, seed: 6 }), roughness: .95 });
  const leafMid = mat("#527a54", { map: textures.grass({ photo: "leaves", base: "#527a54", dark: "#3a5c3d", light: "#78a17a", rx: 1, ry: 1, seed: 8 }), roughness: .95 });
  const bark = mat("#5a4736", { map: textures.wood({ photo: "bark", base: "#5a4736", dark: "#3d2f23", light: "#7c6450", rx: 1, ry: 2 }), roughness: .92 });
  const mossRockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8a927c", dark: "#606a55", light: "#aab39a", rx: 1, ry: 1 }), roughness: .96 });
  const winGlow = mat("#dfe7ea", { map: textures.plaster({ base: "#dfe7ea", dark: "#b9c6cb", light: "#f2f7f8", rx: 2, ry: 1, seed: 44 }), roughness: .25, metalness: .1 });
  const optO = { cast: true, receive: true };
  const flat = { cast: false, receive: false };
  function wx(x0, x1, z, y0, y1, m, t = 0.14) { return box(x1 - x0, y1 - y0, t, m || plaster, (x0 + x1) / 2, (y0 + y1) / 2, z, optO); }
  function wz(z0, z1, x, y0, y1, m, t = 0.14) { return box(t, y1 - y0, z1 - z0, m || plaster, x, (y0 + y1) / 2, (z0 + z1) / 2, optO); }

  /* ---------- lane, sea, islands and garden wall ---------- */
  plane(26, 3.8, laneMat, 0, 0.012, 6.45, { rx: -Math.PI / 2, cast: false });
  box(26, 0.12, 0.16, stoneMat, 0, 0.06, 4.48, flat);
  box(26, 0.1, 0.14, stoneMat, 0, 0.05, 8.32, flat);
  plane(170, 116, waterMat, 0, -0.48, -66, { rx: -Math.PI / 2, cast: false, receive: false });
  box(30, 1.0, 0.5, stoneMat, 0, -0.34, -8.5, flat);
  sphere(14, mat("#5b7d64", { map: textures.grass({ photo: "leaves", base: "#5b7d64", dark: "#42604c", light: "#7a9a84", rx: 2, ry: 2, seed: 3 }), roughness: .96 }), -32, -1.2, -88, { sx: 1.75, sy: .28, sz: .8, seg: 20, cast: false, receive: false });
  sphere(11, mat("#66856c", { map: textures.grass({ photo: "leaves", base: "#66856c", dark: "#4a6752", light: "#86a48c", rx: 2, ry: 2, seed: 5 }), roughness: .96 }), 13, -1.4, -102, { sx: 1.65, sy: .26, sz: .8, seg: 18, cast: false, receive: false });
  sphere(9, mat("#52735e", { map: textures.grass({ photo: "leaves", base: "#52735e", dark: "#3a5746", light: "#6f907a", rx: 2, ry: 2, seed: 7 }), roughness: .96 }), 38, -1.2, -82, { sx: 1.5, sy: .25, sz: .75, seg: 16, cast: false, receive: false });
  plane(11, 4.0, grassMat, 0, 0.005, -6.2, { rx: -Math.PI / 2, cast: false });
  box(9, 0.02, 0.95, gravelMat, 0, 0.016, -4.68, flat);
  box(11, 1.12, 0.16, plaster, 0, 0.56, -7.35, optO);
  box(11.25, 0.12, 0.3, ridgeMat, 0, 1.18, -7.35, flat);
  box(0.16, 1.12, 3.1, plaster, -5.4, 0.56, -5.8, optO);
  box(0.16, 1.12, 3.1, plaster, 5.4, 0.56, -5.8, optO);
  box(0.3, 0.12, 3.0, ridgeMat, -5.4, 1.18, -5.7, flat);
  box(0.3, 0.12, 3.0, ridgeMat, 5.4, 1.18, -5.7, flat);
  /* boats on the bay */
  const boatMat = mat("#ece7da", { map: textures.plaster({ base: "#ece7da", rx: 1, ry: 1, seed: 23 }), roughness: .7 });
  [[-5.8, -17, 0.5], [6.6, -23, -0.45]].forEach(([bx, bz, br]) => {
    box(2.6, 0.36, 0.85, boatMat, bx, -0.32, bz, { ry: br, cast: false });
    box(0.9, 0.34, 0.55, white, bx - 0.2, -0.08, bz, { ry: br, cast: false });
    cyl(0.02, 0.02, 1.5, 5, darkWood, bx + 0.5, 0.35, bz, { cast: false });
  });
  /* garden pine, stone lantern and shrubs */
  cyl(0.13, 0.19, 2.5, 8, bark, -3.4, 1.25, -5.9, optO);
  [[-3.4, 2.55, -5.9, 0.85, 0.45], [-2.75, 2.25, -5.65, 0.65, 0.36], [-4.0, 2.15, -6.0, 0.6, 0.34], [-3.25, 2.95, -6.15, 0.5, 0.3]].forEach(([px, py, pz, r, sy]) =>
    sphere(r, leafDark, px, py, pz, { sx: 1.25, sy, sz: 1.05, seg: 12, cast: false }));
  const lanternM = mat("#8b8880", { map: textures.stone({ photo: "mossyrock", base: "#8b8880", dark: "#66635b", light: "#a9a59a", rx: 1, ry: 1 }), roughness: .95 });
  /* stone lantern with an open firebox so the warm glow shows through the posts */
  rbox(0.52, 0.32, 0.52, 0.03, lanternM, 3.5, 0.16, -5.6, optO);
  rbox(0.32, 0.1, 0.32, 0.02, lanternM, 3.5, 0.37, -5.6, flat);
  [[3.36, -5.74], [3.64, -5.74], [3.36, -5.46], [3.64, -5.46]].forEach(([lx, lz]) => rbox(0.07, 0.34, 0.07, 0.012, lanternM, lx, 0.59, lz, optO));
  rbox(0.68, 0.08, 0.68, 0.025, lanternM, 3.5, 0.80, -5.6, optO);
  rbox(0.36, 0.1, 0.36, 0.03, lanternM, 3.5, 0.89, -5.6, flat);
  sphere(0.075, warmGlow, 3.5, 0.59, -5.6, { seg: 8, cast: false });
  [[-1.9, -6.5, 0.55], [-1.2, -6.7, 0.4], [2.1, -6.6, 0.46], [2.75, -6.45, 0.32]].forEach(([sx, sz, sr], i) =>
    sphere(sr, i % 2 ? leafMid : leafDark, sx, sr * 0.72, sz, { sy: 0.82, seg: 10, cast: false }));
  /* mossy garden rocks and stepping stones on the gravel */
  [[-4.6, 0.15, -5.2, 0.34, 0.26, 0.3, 0.3], [4.4, 0.13, -6.2, 0.3, 0.22, 0.36, -0.5], [1.9, 0.11, -5.62, 0.26, 0.2, 0.24, 0.8], [-0.4, 0.11, -6.4, 0.3, 0.2, 0.26, -0.2]].forEach(([rx2, ry2, rz2, rw, rh, rd, rr]) =>
    rbox(rw, rh, rd, 0.06, mossRockMat, rx2, ry2, rz2, { ry: rr, cast: false }));
  [[-2.4, -4.82], [-3.05, -5.2], [-1.7, -5.08]].forEach(([sx2, sz2], i) => cyl(0.24 + i * 0.02, 0.26 + i * 0.02, 0.05, 9, lanternM, sx2, 0.035, sz2, { cast: false }));
  box(1.5, 0.06, 0.9, deckWood, 1.6, 0.14, -4.62, optO); // engawa deck outside rear room
  box(1.2, 0.08, 0.45, stoneMat, 2.4, 0.05, -5.25, flat);

  /* ---------- house shell: ground floor ---------- */
  /* floors (top at y = 0.14; doma stone at 0.05) */
  box(4.3, 0.14, 3.35, tatamiMat, -1.3, 0.07, 0.475, flat);    // living room
  box(2.4, 0.14, 4.25, floorWood, 2.25, 0.07, 1.925, flat);    // kitchen
  box(2.5, 0.14, 3.8, tatamiMat, 2.25, 0.07, -2.15, flat);     // rear garden room
  box(1.7, 0.14, 2.8, floorWood, 0.08, 0.07, -2.6, flat);      // hall
  box(2.6, 0.14, 2.7, tileFloor, -2.19, 0.07, -2.68, flat);    // bath
  box(1.8, 0.05, 1.92, entryStone, -0.35, 0.025, 3.112, flat); // doma
  box(1.8, 0.1, 0.12, darkWood, -0.35, 0.11, 2.06, flat);
  box(4.3, 0.03, 0.07, darkWood, -1.3, 0.155, -1.16, flat);
  box(4.3, 0.03, 0.07, darkWood, -1.3, 0.155, 2.11, flat);
  box(0.07, 0.03, 3.3, darkWood, 0.82, 0.155, 0.475, flat);
  box(0.07, 0.03, 3.3, darkWood, -3.42, 0.155, 0.475, flat);
  box(7.4, 0.18, 0.25, stoneMat, 0, 0.09, 4.275, flat);        // front plinth
  /* front wall (z = 4.15), door opening x -1.25..0.55, kitchen window x 1.8..2.9 */
  wx(-3.6, -1.25, 4.15, 0, 2.65, plaster, 0.16);
  wx(-1.25, 0.55, 4.15, 2.15, 2.65, plaster, 0.16);
  wx(0.55, 1.8, 4.15, 0, 2.65, plaster, 0.16);
  wx(1.8, 2.9, 4.15, 0, 1.0, plaster, 0.16);
  wx(1.8, 2.9, 4.15, 2.1, 2.65, plaster, 0.16);
  wx(2.9, 3.6, 4.15, 0, 2.65, plaster, 0.16);
  plane(1.08, 1.08, glassMat, 2.35, 1.55, 4.19, { cast: false, receive: false });
  box(1.16, 0.07, 0.1, darkWood, 2.35, 2.13, 4.2); box(1.16, 0.07, 0.1, darkWood, 2.35, 0.97, 4.2);
  box(0.07, 1.1, 0.1, darkWood, 1.77, 1.55, 4.2); box(0.07, 1.1, 0.1, darkWood, 2.93, 1.55, 4.2);
  box(0.045, 1.08, 0.08, darkWood, 2.35, 1.55, 4.2); box(1.08, 0.045, 0.08, darkWood, 2.35, 1.63, 4.2);
  /* sliding lattice doors, slid open to frame the entry */
  [-0.975, 0.29].forEach(cx => {
    box(0.46, 2.02, 0.045, midWood, cx, 1.06, 4.14, optO);
    for (let i = -1; i <= 1; i++) box(0.022, 1.94, 0.03, darkWood, cx + i * 0.14, 1.06, 4.17, flat);
    box(0.42, 0.025, 0.03, darkWood, cx, 1.45, 4.17, flat);
    box(0.42, 0.025, 0.03, darkWood, cx, 0.66, 4.17, flat);
  });
  box(0.16, 2.2, 0.22, darkWood, -1.31, 1.1, 4.16, optO); box(0.16, 2.2, 0.22, darkWood, 0.61, 1.1, 4.16, optO);
  box(2.0, 0.16, 0.24, darkWood, -0.35, 2.23, 4.17, optO);
  box(1.7, 0.13, 0.42, stoneMat, -0.35, 0.06, 4.58, flat); // door step
  const plateTex = tex(128, 48, (g, w, h) => { g.fillStyle = "#3e2c1f"; g.fillRect(0, 0, w, h); g.strokeStyle = "#9e7c55"; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = "#f1e5d2"; g.font = "bold 24px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TOMO", w / 2, h / 2 + 1); });
  box(0.42, 0.17, 0.03, mat("#ffffff", { map: plateTex, roughness: .8 }), 0.95, 1.72, 4.25, flat);
  /* left exterior wall */
  box(0.16, 2.65, 8.4, plaster, -3.6, 1.325, 0, optO);
  /* right exterior wall with kitchen window opening z 1.5..2.7, y 1.45..2.3 */
  box(0.16, 2.65, 5.7, plaster, 3.6, 1.325, -1.35, optO);
  box(0.16, 2.65, 1.5, plaster, 3.6, 1.325, 3.45, optO);
  box(0.16, 1.45, 1.2, plaster, 3.6, 0.725, 2.1, optO);
  box(0.16, 0.35, 1.2, plaster, 3.6, 2.475, 2.1, optO);
  plane(1.18, 0.84, glassMat, 3.54, 1.875, 2.1, { ry: -Math.PI / 2, cast: false, receive: false });
  box(0.2, 0.07, 1.32, darkWood, 3.60, 1.44, 2.1); box(0.2, 0.07, 1.32, darkWood, 3.60, 2.31, 2.1);
  box(0.2, 0.94, 0.07, darkWood, 3.60, 1.875, 1.47); box(0.2, 0.94, 0.07, darkWood, 3.60, 1.875, 2.73);
  box(0.1, 0.86, 0.04, darkWood, 3.56, 1.875, 2.1);
  /* back wall (z = -4.15): bath window and wide rear-room opening */
  wx(-3.6, -2.9, -4.15, 0, 2.65, plaster, 0.16);
  wx(-2.9, -1.9, -4.15, 0, 0.9, plaster, 0.16);
  wx(-2.9, -1.9, -4.15, 2.0, 2.65, plaster, 0.16);
  wx(-1.9, 1.25, -4.15, 0, 2.65, plaster, 0.16);
  wx(1.25, 3.25, -4.15, 0, 0.25, plaster, 0.16);
  wx(1.25, 3.25, -4.15, 2.35, 2.65, plaster, 0.16);
  wx(3.25, 3.6, -4.15, 0, 2.65, plaster, 0.16);
  plane(0.98, 1.08, glassMat, -2.4, 1.45, -4.19, { cast: false, receive: false });
  box(1.06, 0.06, 0.1, darkWood, -2.4, 2.02, -4.2); box(1.06, 0.06, 0.1, darkWood, -2.4, 0.88, -4.2);
  box(0.06, 1.14, 0.1, darkWood, -2.92, 1.45, -4.2); box(0.06, 1.14, 0.1, darkWood, -1.88, 1.45, -4.2);
  plane(1.98, 2.08, glassMat, 2.25, 1.3, -4.19, { cast: false, receive: false });
  box(2.14, 0.09, 0.14, darkWood, 2.25, 2.37, -4.17); box(2.14, 0.09, 0.14, darkWood, 2.25, 0.24, -4.17);
  box(0.09, 2.2, 0.14, darkWood, 1.25, 1.3, -4.17); box(0.09, 2.2, 0.14, darkWood, 3.25, 1.3, -4.17);
  box(0.05, 2.08, 0.1, darkWood, 2.25, 1.3, -4.17); box(1.98, 0.05, 0.1, darkWood, 2.25, 1.55, -4.17);
  /* ground-floor interior partitions */
  wz(-0.2, 0.4, 0.95, 0, 2.65, plasterIn, 0.14); wz(2.0, 4.05, 0.95, 0, 2.65, plasterIn, 0.14);
  box(0.14, 0.5, 1.6, plasterIn, 0.95, 2.4, 1.2, optO);
  wx(-3.52, -2.75, -1.28, 0, 2.65, plasterIn, 0.12);
  wx(-2.75, -1.85, -1.28, 2.05, 2.65, plasterIn, 0.12);
  wx(-1.85, -0.78, -1.28, 0, 2.65, plasterIn, 0.12);
  box(0.12, 2.1, 0.2, darkWood, -2.79, 1.05, -1.28, optO); box(0.12, 2.1, 0.2, darkWood, -1.81, 1.05, -1.28, optO);
  box(1.12, 0.12, 0.2, darkWood, -2.3, 2.12, -1.28, optO);
  wz(-4.05, -1.35, -0.82, 0, 2.65, plasterIn, 0.12);
  wz(-4.05, -2.7, 0.97, 0, 2.65, plasterIn, 0.12); wz(-2.7, -1.8, 0.97, 2.05, 2.65, plasterIn, 0.12);
  wz(-1.8, -0.25, 0.97, 0, 2.65, plasterIn, 0.12);
  box(0.14, 2.1, 0.16, darkWood, 0.97, 1.05, -2.72, optO); box(0.14, 2.1, 0.16, darkWood, 0.97, 1.05, -1.78, optO);
  wx(0.95, 1.5, -0.24, 0, 2.65, plasterIn, 0.12); wx(1.5, 2.6, -0.24, 2.05, 2.65, plasterIn, 0.12); wx(2.6, 3.52, -0.24, 0, 2.65, plasterIn, 0.12);
  wx(-0.78, -0.15, -1.28, 0, 2.65, plasterIn, 0.12);
  wx(-0.15, 0.95, -1.28, 2.15, 2.65, plasterIn, 0.12);
  /* ground-floor timber beams and posts */
  box(7.3, 0.16, 0.16, darkWood, 0, 2.58, 4.18, optO); box(7.3, 0.14, 0.14, darkWood, 0, 2.56, -4.05, optO);
  box(0.16, 0.15, 8.3, darkWood, -3.5, 2.56, 0, flat); box(0.16, 0.15, 8.3, darkWood, 3.5, 2.56, 0, flat);
  box(0.18, 2.65, 0.18, darkWood, -3.52, 1.325, 4.08, optO); box(0.18, 2.65, 0.18, darkWood, 3.52, 1.325, 4.08, optO);
  box(0.16, 2.65, 0.16, darkWood, -3.52, 1.325, -4.08, optO); box(0.16, 2.65, 0.16, darkWood, 3.52, 1.325, -4.08, optO);
  /* staircase in the hall (x -0.74..0.04, z -1.5..-3.65) */
  for (let i = 0; i < 12; i++) {
    const top = 0.14 + (i + 1) * (2.75 / 12), zc = -1.5 - i * (2.15 / 12);
    box(0.78, 0.055, 0.28, woodBath, -0.35, top - 0.028, zc, optO);
    box(0.78, 0.02, 0.05, darkWood, -0.35, top - 0.065, zc - 0.12, flat);
  }
  box(0.07, 0.2, 3.45, darkWood, -0.735, 1.5, -2.55, { rx: 0.91, cast: false });
  box(0.07, 0.2, 3.45, darkWood, 0.035, 1.5, -2.55, { rx: 0.91, cast: false });
  /* upper slab with stairwell opening x -0.78..0.08, z -3.75..-1.35 */
  box(2.82, 0.2, 8.4, ceilingMat, -2.19, 2.79, 0, optO);
  box(3.52, 0.2, 8.4, ceilingMat, 1.84, 2.79, 0, optO);
  box(0.86, 0.2, 5.55, ceilingMat, -0.35, 2.79, 1.425, optO);
  box(0.86, 0.2, 0.45, ceilingMat, -0.35, 2.79, -3.975, optO);
  box(7.2, 0.1, 8.4, ceilingMat, 0, 5.32, 0, { cast: false });
  /* upper floor tatami and stairwell railing */
  box(2.55, 0.02, 4.4, tatamiMat, -2.15, 2.9, -1.75, flat);
  box(3.28, 0.02, 4.4, tatamiMat, 1.79, 2.9, -1.75, flat);
  box(6.85, 0.02, 3.35, tatamiMat, 0, 2.9, 2.25, flat);
  [[-0.82, -3.79], [-0.82, -2.55], [-0.82, -1.31], [0.12, -3.79], [0.12, -2.55], [0.12, -1.31]].forEach(([rx, rz]) =>
    box(0.06, 0.86, 0.06, darkWood, rx, 3.33, rz, flat));
  box(0.07, 0.07, 2.54, midWood, -0.82, 3.77, -2.55, flat); box(0.07, 0.07, 2.54, midWood, 0.12, 3.77, -2.55, flat);
  box(1.0, 0.07, 0.07, midWood, -0.35, 3.77, -1.31, flat);
  box(0.04, 0.64, 2.4, glassMat, -0.35, 3.32, -2.55, { ry: Math.PI / 2, cast: false, receive: false });
  /* upper exterior walls */
  box(0.16, 2.46, 8.4, plaster, -3.6, 4.12, 0, optO);
  box(0.16, 2.46, 8.4, plaster, 3.6, 4.12, 0, optO);
  /* upper front wall with two lattice windows x -2.5..-1.3 and 1.0..2.2, y 3.65..4.65 */
  wx(-3.6, 3.6, 4.15, 2.89, 3.65, plaster, 0.16);
  wx(-3.6, 3.6, 4.15, 4.65, 5.35, plaster, 0.16);
  wx(-3.6, -2.5, 4.15, 3.65, 4.65, plaster, 0.16); wx(-1.3, 1.0, 4.15, 3.65, 4.65, plaster, 0.16); wx(2.2, 3.6, 4.15, 3.65, 4.65, plaster, 0.16);
  [[-1.9, 1.1], [1.6, 1.1]].forEach(([cx, ww]) => {
    plane(ww - 0.1, 0.9, glassMat, cx, 4.15, 4.19, { cast: false, receive: false });
    box(ww + 0.1, 0.08, 0.12, darkWood, cx, 4.68, 4.2); box(ww + 0.1, 0.08, 0.12, darkWood, cx, 3.62, 4.2);
    box(0.07, 1.1, 0.12, darkWood, cx - ww / 2, 4.15, 4.2); box(0.07, 1.1, 0.12, darkWood, cx + ww / 2, 4.15, 4.2);
    for (let i = -1; i <= 1; i++) box(0.025, 0.9, 0.06, darkWood, cx + i * 0.28, 4.15, 4.21, flat);
    box(ww - 0.08, 0.025, 0.06, darkWood, cx, 4.15, 4.21, flat);
  });
  /* upper back wall with wide sea-view opening x -2.0..1.05, y 3.3..4.95 */
  wx(-3.6, -2.0, -4.15, 2.89, 5.35, plaster, 0.16);
  wx(-2.0, 1.05, -4.15, 2.89, 3.3, plaster, 0.16);
  wx(-2.0, 1.05, -4.15, 4.95, 5.35, plaster, 0.16);
  wx(1.05, 3.6, -4.15, 2.89, 5.35, plaster, 0.16);
  plane(2.98, 1.58, glassMat, -0.475, 4.125, -4.19, { cast: false, receive: false });
  box(3.2, 0.1, 0.16, darkWood, -0.475, 3.27, -4.17); box(3.2, 0.1, 0.16, darkWood, -0.475, 4.98, -4.17);
  box(0.1, 1.8, 0.16, darkWood, -2.02, 4.125, -4.17); box(0.1, 1.8, 0.16, darkWood, 1.07, 4.125, -4.17);
  box(0.06, 1.64, 0.1, darkWood, -1.42, 4.125, -4.18, flat); box(0.06, 1.64, 0.1, darkWood, -0.48, 4.125, -4.18, flat); box(0.06, 1.64, 0.1, darkWood, 0.47, 4.125, -4.18, flat);
  box(3.0, 0.055, 0.1, darkWood, -0.475, 4.44, -4.18, flat);
  /* upper partition z = 0.55 with doorway x 0.45..1.35 */
  wx(-3.52, 0.45, 0.55, 2.89, 5.35, plasterIn, 0.12); wx(1.35, 3.52, 0.55, 2.89, 5.35, plasterIn, 0.12);
  wx(0.45, 1.35, 0.55, 5.0, 5.35, plasterIn, 0.12);
  box(0.12, 2.2, 0.18, darkWood, 0.45, 4.0, 0.55, optO); box(0.12, 2.2, 0.18, darkWood, 1.35, 4.0, 0.55, optO);
  box(0.78, 0.12, 0.18, darkWood, 0.9, 5.04, 0.55, optO);
  /* balcony outside the upper sea-view window */
  box(3.5, 0.12, 1.25, deckWood, -0.45, 2.85, -4.83, optO);
  [[-2.15, -5.4], [-0.45, -5.4], [1.25, -5.4], [-2.15, -4.4], [1.25, -4.4]].forEach(([bx, bz]) => box(0.07, 0.95, 0.07, darkWood, bx, 3.38, bz, flat));
  box(3.55, 0.07, 0.09, midWood, -0.45, 3.86, -5.4, flat);
  box(0.08, 0.07, 1.08, midWood, -2.15, 3.86, -4.9, flat); box(0.08, 0.07, 1.08, midWood, 1.25, 3.86, -4.9, flat);
  box(0.07, 0.55, 0.07, darkWood, -2.15, 3.6, -4.9, flat); box(0.07, 0.55, 0.07, darkWood, 1.25, 3.6, -4.9, flat);
  cyl(0.07, 0.08, 0.06, 8, ceramic, -1.5, 2.94, -5.1, optO); sphere(0.2, leafMid, -1.5, 3.17, -5.1, { sy: 0.8, seg: 10, cast: false });

  /* ---------- roof and gables ---------- */
  box(8.0, 0.18, 5.15, roofMat, 0, 6.32, 2.325, { rx: 0.415 });
  box(8.0, 0.18, 5.15, roofMat, 0, 6.32, -2.325, { rx: -0.415 });
  box(8.25, 0.22, 0.42, ridgeMat, 0, 7.42, 0, optO);
  box(0.4, 0.34, 0.52, ridgeMat, -4.08, 7.40, 0, flat); box(0.4, 0.34, 0.52, ridgeMat, 4.08, 7.40, 0, flat);
  /* eave rafters on both main slopes and the front lean-to, fascia gutters and downpipes */
  for (let i = 0; i < 7; i++) {
    const rxp = -3.6 + i * 1.2;
    box(0.06, 0.08, 1.12, darkWood, rxp, 3.0, 4.6, { rx: 0.42, cast: false });
    box(0.07, 0.1, 1.1, darkWood, rxp, 5.21, 4.5, { rx: 0.415, cast: false });
    box(0.07, 0.1, 1.1, darkWood, rxp, 5.21, -4.5, { rx: -0.415, cast: false });
  }
  box(8.0, 0.09, 0.12, steel, 0, 2.8, 5.2, flat);
  box(8.1, 0.1, 0.12, steel, 0, 5.2, -4.78, flat);
  cyl(0.045, 0.045, 2.7, 8, steel, 3.74, 1.42, 5.2, flat);
  cyl(0.045, 0.045, 2.7, 8, steel, -3.74, 1.42, 5.2, flat);
  cyl(0.045, 0.045, 5.1, 8, steel, -3.78, 2.55, -4.78, flat);
  box(7.9, 0.12, 1.16, roofMat, 0, 3.08, 4.65, { rx: 0.42 });
  box(7.9, 0.14, 0.14, darkWood, 0, 3.16, 4.25, optO);
  box(8.05, 0.16, 0.16, darkWood, 0, 5.26, 4.52, optO); box(8.05, 0.16, 0.16, darkWood, 0, 5.26, -4.52, optO);
  const gShape = new T.Shape(); gShape.moveTo(-4.24, 5.32); gShape.lineTo(4.24, 5.32); gShape.lineTo(0, 7.42); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-3.53, 3.53].forEach(x => {
    const m = new T.Mesh(gGeo, mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 1, ry: 1, seed: 13 }), roughness: .93, side: "double" }));
    m.rotation.y = Math.PI / 2; m.position.set(x, 0, 0); ctx.add(m, { cast: false });
  });

  /* ---------- neighbours along the lane ---------- */
  function neighbour(x, z, w, d, h, pm, seedN) {
    box(w, h, d, pm, x, h / 2, z, optO);
    const half = d / 2, rise = 0.21 * d, sl = Math.hypot(half, rise), ang = Math.atan2(rise, half);
    box(w + 0.6, 0.16, sl + 0.25, roofN, x, h + rise / 2, z + half / 2, { rx: ang });
    box(w + 0.6, 0.16, sl + 0.25, roofN, x, h + rise / 2, z - half / 2, { rx: -ang });
    box(w + 0.72, 0.2, 0.34, ridgeMat, x, h + rise + 0.12, z, optO);
    box(w + 0.12, 0.16, 0.1, darkWood, x, h * 0.57, z + half + 0.03, flat);
    box(w * 0.62, 0.72, 0.06, winGlow, x - w * 0.08, h * 0.73, z + half + 0.06, { cast: false });
    for (let i = -2; i <= 2; i++) box(0.035, 0.72, 0.07, darkWood, x - w * 0.08 + i * w * 0.12, h * 0.73, z + half + 0.09, flat);
    box(w * 0.26, 0.9, 0.06, midWood, x + w * 0.28, h * 0.3, z + half + 0.05, flat);
  }
  neighbour(-7.15, 0.0, 4.1, 8.3, 4.7, plasterN1, 31);
  neighbour(7.15, 0.15, 4.1, 8.2, 4.55, plasterN2, 37);
  /* long plaster wall on the far side of the lane with roofs behind */
  box(26, 1.95, 0.16, plasterN1, 0, 0.975, 8.5, optO);
  box(26.3, 0.14, 0.4, ridgeMat, 0, 1.98, 8.5, flat);
  [[-4.6, 11.0, 7.0, 6.8, 4.3, plasterN2], [4.2, 11.3, 6.6, 6.8, 4.0, plasterN1]].forEach(([x, z, w, d, h, pm]) => {
    box(w, h, d, pm, x, h / 2, z, optO);
    const half = d / 2, rise = 0.22 * d, sl = Math.hypot(half, rise), ang = Math.atan2(rise, half);
    box(w + 0.6, 0.16, sl + 0.2, roofN, x, h + rise / 2, z + half / 2, { rx: ang });
    box(w + 0.6, 0.16, sl + 0.2, roofN, x, h + rise / 2, z - half / 2, { rx: -ang });
  });
  /* low plaster boundary walls beside the house */
  box(0.16, 1.15, 4.4, plasterN1, -4.42, 0.575, -1.0, optO); box(0.32, 0.1, 4.5, ridgeMat, -4.42, 1.2, -1.0, flat);
  box(0.16, 1.15, 4.4, plasterN2, 4.42, 0.575, -1.0, optO); box(0.32, 0.1, 4.5, ridgeMat, 4.42, 1.2, -1.0, flat);
  /* utility pole and wires */
  cyl(0.09, 0.12, 6.2, 8, bark, 4.6, 3.1, 7.7, optO);
  box(1.15, 0.08, 0.08, darkWood, 4.6, 5.65, 7.7, flat);
  box(14, 0.016, 0.016, ink, 0, 5.75, 7.68, flat); box(14, 0.016, 0.016, ink, 0, 5.45, 7.68, flat);

  /* ---------- entry, living room, kitchen, bath and rear room ---------- */
  /* doma entry */
  rbox(0.36, 0.42, 1.05, 0.02, midWood, -1.04, 0.26, 3.05, optO);
  rbox(0.36, 0.07, 1.02, 0.025, indigo, -1.04, 0.515, 3.05, optO);
  box(0.02, 0.32, 0.46, darkWood, -0.855, 0.265, 2.8, flat); box(0.02, 0.32, 0.46, darkWood, -0.855, 0.265, 3.3, flat);
  box(0.025, 0.03, 0.12, ink, -0.84, 0.35, 2.8, flat); box(0.025, 0.03, 0.12, ink, -0.84, 0.35, 3.3, flat);
  rbox(0.72, 0.02, 0.48, 0.008, mat("#8a7a62", { map: textures.fabric({ photo: "fabric", base: "#8a7a62", dark: "#6a5c48", light: "#a89a80", rx: 2, ry: 2 }), roughness: .96 }), -0.35, 0.06, 3.35, flat);
  cyl(0.13, 0.11, 0.42, 12, ceramic, -1.04, 0.22, 3.85, optO);
  cyl(0.018, 0.018, 0.86, 6, midWood, -1.03, 0.66, 3.83, { rz: 0.06, cast: false });
  cyl(0.018, 0.018, 0.82, 6, ink, -1.08, 0.64, 3.87, { rz: -0.05, cast: false });
  [[-0.15, 3.32], [0.14, 3.32]].forEach(([gx, gz]) => box(0.24, 0.055, 0.33, woodBath, gx, 0.085, gz, flat));
  rbox(0.46, 0.78, 0.34, 0.025, midWood, 0.25, 0.62, 3.86, optO); // shoe cabinet
  rbox(0.5, 0.05, 0.38, 0.015, darkWood, 0.25, 1.04, 3.86, optO);
  box(0.38, 0.02, 0.02, darkWood, 0.25, 0.62, 3.675, flat); box(0.02, 0.05, 0.02, ink, 0.25, 0.62, 3.655, flat);
  /* living room */
  rbox(1.45, 0.065, 0.82, 0.025, midWood, -1.35, 0.48, 0.35, optO);
  box(1.28, 0.05, 0.06, darkWood, -1.35, 0.425, -0.03, flat); box(1.28, 0.05, 0.06, darkWood, -1.35, 0.425, 0.73, flat);
  [[-1.91, 0.07], [-0.79, 0.07], [-1.91, 0.63], [-0.79, 0.63]].forEach(([lx, lz]) => rbox(0.08, 0.3, 0.08, 0.015, darkWood, lx, 0.3, lz, optO));
  box(0.56, 0.02, 0.34, darkWood, -1.35, 0.523, 0.35, flat);
  sphere(0.085, ceramic, -1.48, 0.59, 0.35, { sy: 0.8, seg: 12, cast: false });
  cyl(0.02, 0.02, 0.16, 6, ceramic, -1.39, 0.6, 0.35, { rz: 0.9, cast: false });
  sphere(0.035, ink, -1.48, 0.675, 0.35, { seg: 8, cast: false });
  [[-1.18, 0.35], [-1.32, 0.2]].forEach(([cx, cz]) => cyl(0.038, 0.03, 0.055, 10, white, cx, 0.545, cz, { cast: false }));
  rbox(0.55, 0.065, 0.55, 0.05, indigo, -1.35, 0.175, 1.08, optO);
  rbox(0.55, 0.065, 0.55, 0.05, rust, -1.35, 0.175, -0.38, optO);
  rbox(0.55, 0.065, 0.55, 0.05, indigo, -2.28, 0.175, 0.35, optO);
  rbox(0.52, 0.95, 1.15, 0.03, midWood, -3.105, 0.615, 0.4, optO); // tansu chest
  rbox(0.56, 0.04, 1.19, 0.012, darkWood, -3.105, 1.105, 0.4, optO);
  for (let i = 0; i < 3; i++) { box(0.02, 0.25, 1.02, darkWood, -2.835, 0.36 + i * 0.28, 0.4, flat); box(0.022, 0.035, 0.14, ink, -2.82, 0.36 + i * 0.28, 0.4, flat); }
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#efe6d0"); bg.addColorStop(1, "#ddd2b8"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(120,104,78,.06)" : "rgba(255,252,240,.07)"; g.fillRect((i * 37) % w, (i * 53) % h, 1 + (i % 4), 1); }
    g.fillStyle = "#6f8d72"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); g.fillStyle = "#3f5847"; g.fillRect(0, 14, w, 3); g.fillRect(0, h - 17, w, 3);
    g.fillStyle = "rgba(58,62,58,.22)"; g.beginPath(); g.moveTo(10, h * 0.74); g.quadraticCurveTo(36, h * 0.56, 58, h * 0.72); g.quadraticCurveTo(80, h * 0.60, 118, h * 0.76); g.lineTo(118, h * 0.82); g.lineTo(10, h * 0.82); g.closePath(); g.fill();
    g.fillStyle = "rgba(48,52,48,.36)"; g.beginPath(); g.moveTo(18, h * 0.84); g.quadraticCurveTo(54, h * 0.68, 86, h * 0.83); g.lineTo(110, h * 0.86); g.lineTo(18, h * 0.86); g.closePath(); g.fill();
    g.strokeStyle = "#2f322f"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.arc(w / 2, h * 0.44, 28, 0.5, 5.9); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2 - 15, h * 0.52); g.quadraticCurveTo(w / 2, h * 0.27, w / 2 + 14, h * 0.47); g.stroke();
    g.fillStyle = "#a53a2c"; g.fillRect(w - 30, h - 52, 15, 15); g.fillStyle = "#f2e6d0"; g.fillRect(w - 26, h - 48, 7, 7);
  });
  plane(0.52, 1.25, mat("#ffffff", { map: scrollTex, roughness: .92, side: "double" }), -3.5, 1.72, 0.4, { ry: Math.PI / 2, cast: false });
  cyl(0.014, 0.014, 0.58, 6, darkWood, -3.5, 1.085, 0.4, { rx: Math.PI / 2, cast: false }); cyl(0.016, 0.016, 0.6, 6, darkWood, -3.5, 2.36, 0.4, { rx: Math.PI / 2, cast: false });
  cyl(0.012, 0.012, 0.5, 6, darkWood, -1.35, 2.4, 0.35, flat); cyl(0.11, 0.29, 0.24, 16, warmGlow, -1.35, 2.1, 0.35, flat);
  sphere(0.055, basic("#fff2d2"), -1.35, 1.99, 0.35, { seg: 8, cast: false });
  const livingLight = light.point("#ffd9a6", 0.6, -1.3, 2.2, 0.45, { distance: 7.5, decay: 1.3 });
  /* small pot plant beside the living room window */
  cyl(0.14, 0.11, 0.28, 10, ceramic, 0.52, 0.28, 1.72, optO);
  const plantLeaves = [];
  [[0, 0.62, 0, 0.2], [-0.14, 0.68, 0.05, 0.15], [0.13, 0.64, -0.06, 0.16]].forEach(([px, py, pz, pr], i) => {
    const s = sphere(pr, i % 2 ? leafMid : leafDark, 0.52 + px, py, 1.72 + pz, { sy: 0.8, seg: 9, cast: false });
    plantLeaves.push({ m: s, ry: s.rotation.y, rz: s.rotation.z, ph: i * 1.3 });
  });
  /* kitchen */
  const cab = mat("#ddd5c6", { map: textures.plaster({ base: "#ddd5c6", dark: "#c2b9a6", light: "#eee8da", rx: 1, ry: 2, seed: 33 }), roughness: .55 }), cabLight = mat("#eae3d6", { map: textures.plaster({ base: "#eae3d6", rx: 1, ry: 2, seed: 41 }), roughness: .5 });
  rbox(0.58, 0.78, 2.75, 0.025, cab, 3.2, 0.54, 1.8, optO);
  box(0.46, 0.1, 2.65, ink, 3.25, 0.19, 1.8, flat);
  rbox(0.62, 0.06, 2.82, 0.02, stoneMat, 3.19, 0.97, 1.8, optO);
  for (let i = 0; i < 4; i++) {
    const dz = 0.55 + i * 0.66;
    box(0.02, 0.6, 0.58, cabLight, 2.895, 0.56, dz, flat);
    box(0.025, 0.03, 0.16, steel, 2.875, 0.82, dz, flat);
  }
  /* range hood and duct above the cooktop */
  rbox(0.62, 0.16, 0.86, 0.02, steel, 3.12, 1.95, 2.5, flat);
  box(0.26, 0.54, 0.3, steel, 3.38, 2.3, 2.5, flat);
  box(0.03, 0.52, 2.76, kitchenTileMat, 3.49, 1.32, 1.8, flat);
  box(0.34, 0.68, 0.92, cabLight, 3.32, 2.04, 0.9, optO);
  box(0.36, 0.04, 0.96, darkWood, 3.32, 1.69, 0.9, flat);
  box(0.4, 0.025, 0.54, steel, 3.19, 1.015, 1.18, flat);
  box(0.34, 0.012, 0.46, ink, 3.19, 1.028, 1.18, flat);
  cyl(0.016, 0.016, 0.26, 8, steel, 3.42, 1.16, 1.18, flat);
  box(0.2, 0.03, 0.03, steel, 3.33, 1.29, 1.18, flat);
  box(0.4, 0.028, 0.54, ink, 3.19, 1.015, 2.5, flat);
  cyl(0.095, 0.095, 0.016, 16, mat("#4b4d50", { map: textures.stone({ photo: "metal", base: "#4b4d50", dark: "#313335", light: "#6c7074", rx: 1, ry: 1 }), roughness: .5, metalness: .4 }), 3.19, 1.037, 2.5, flat);
  box(0.3, 0.02, 0.4, woodBath, 3.18, 1.012, 3.0, flat);
  /* kettle on the counter (steam animated) */
  const kettle = sphere(0.1, steel, 3.19, 1.12, 2.85, { sy: 0.82, seg: 12, cast: false });
  cyl(0.012, 0.012, 0.16, 5, ink, 3.19, 1.23, 2.85, { rz: 0.55, cast: false });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sm = basic("#fff4e2", { transparent: true, opacity: 0, depthWrite: false, side: "double" });
    const p = sphere(0.06, sm, 3.1, 1.26, 2.85, { seg: 8, cast: false, receive: false });
    steam.push({ m: p, y: 1.26, ph: i / 4 });
  }
  rbox(0.62, 1.5, 0.66, 0.03, white, 3.15, 0.9, 3.62, optO); // tall cupboard / icebox
  box(0.03, 0.7, 0.6, white, 2.83, 1.25, 3.62, flat); box(0.03, 0.62, 0.6, white, 2.83, 0.55, 3.62, flat);
  box(0.03, 0.04, 0.34, steel, 2.805, 1.05, 3.62, flat); box(0.03, 0.04, 0.34, steel, 2.805, 1.4, 3.62, flat);
  box(0.66, 0.05, 0.7, steel, 3.15, 1.67, 3.62, flat);
  /* jars on a small wall shelf above the left side of the counter */
  box(0.12, 0.04, 1.1, midWood, 1.14, 1.72, 1.4, flat);
  [[1.4, 0.17], [1.62, 0.14], [1.86, 0.18]].forEach(([jz, jr], i) => { cyl(jr, jr, 0.22, 10, i % 2 ? ceramic : glassMat, 1.14, 1.85, jz, { cast: false }); cyl(jr * 0.7, jr * 0.7, 0.04, 8, darkWood, 1.14, 1.98, jz, { cast: false }); });
  const kitchenLight = light.point("#fff0d2", 0.5, 2.1, 2.35, 1.6, { distance: 6.5, decay: 1.3 });
  cyl(0.012, 0.012, 0.38, 6, darkWood, 2.35, 2.46, 1.7, flat); cyl(0.1, 0.26, 0.22, 16, warmGlow, 2.35, 2.24, 1.7, flat);
  /* bath and wash corner */
  const bathWaterMat = mat("#ffffff", { map: textures.water({ base: "#6f9292", light: "#b3d0ce", dark: "#3e5c5f", rx: 2, ry: 1, seed: 6 }), roughness: .1, metalness: .15, transparent: true, opacity: .86, depthWrite: false });
  /* hollow hinoki tub: bottom, four stave walls, rim boards, iron hoops and visible water */
  rbox(1.42, 0.09, 0.82, 0.03, woodBath, -2.55, 0.185, -3.28, optO);
  rbox(1.42, 0.63, 0.1, 0.02, woodBath, -2.55, 0.535, -3.64, optO); rbox(1.42, 0.63, 0.1, 0.02, woodBath, -2.55, 0.535, -2.92, optO);
  rbox(0.1, 0.63, 0.64, 0.02, woodBath, -3.21, 0.535, -3.28, optO); rbox(0.1, 0.63, 0.64, 0.02, woodBath, -1.89, 0.535, -3.28, optO);
  plane(1.18, 0.6, bathWaterMat, -2.55, 0.73, -3.28, { rx: -Math.PI / 2, cast: false, receive: false });
  rbox(1.48, 0.05, 0.13, 0.015, midWood, -2.55, 0.865, -3.655, optO); rbox(1.48, 0.05, 0.13, 0.015, midWood, -2.55, 0.865, -2.905, optO);
  rbox(0.13, 0.05, 0.62, 0.015, midWood, -3.2, 0.865, -3.28, optO); rbox(0.13, 0.05, 0.62, 0.015, midWood, -1.9, 0.865, -3.28, optO);
  box(1.44, 0.045, 0.03, ink, -2.55, 0.3, -3.695, flat); box(1.44, 0.045, 0.03, ink, -2.55, 0.3, -2.865, flat);
  box(1.44, 0.045, 0.03, ink, -2.55, 0.74, -3.695, flat); box(1.44, 0.045, 0.03, ink, -2.55, 0.74, -2.865, flat);
  rbox(0.7, 0.025, 0.45, 0.012, mat("#c9c0ad", { map: textures.fabric({ photo: "fabric", base: "#c9c0ad", dark: "#a69d89", light: "#e0d8c6", rx: 2, ry: 2 }), roughness: .95 }), -2.6, 0.153, -2.25, flat);
  rbox(0.45, 0.24, 0.3, 0.015, woodBath, -1.55, 0.26, -3.1, optO);
  cyl(0.12, 0.1, 0.19, 12, woodBath, -1.47, 0.235, -2.72, optO);
  box(0.42, 0.06, 0.92, woodBath, -3.28, 0.78, -1.95, optO);
  cyl(0.2, 0.16, 0.19, 16, white, -3.25, 0.89, -1.95, optO);
  box(0.03, 0.03, 0.18, steel, -3.38, 0.98, -1.95, flat);
  plane(0.62, 0.8, mat("#c5d4d8", { map: textures.plaster({ base: "#c5d4d8", dark: "#b3c3c8", light: "#dce8eb", rx: 1, ry: 1, seed: 52 }), roughness: .08, metalness: .72 }), -3.48, 1.68, -1.95, { ry: Math.PI / 2, cast: false });
  box(0.68, 0.05, 0.05, darkWood, -3.49, 2.1, -1.95, flat); box(0.68, 0.05, 0.05, darkWood, -3.49, 1.26, -1.95, flat);
  box(0.06, 0.7, 0.1, steel, -2.35, 1.0, -3.95, flat); cyl(0.025, 0.025, 0.22, 8, steel, -2.35, 0.86, -3.86, { rx: Math.PI / 2, cast: false });
  box(0.5, 0.35, 0.05, warmGlow, -1.1, 2.05, -1.36, flat);
  /* rear garden room */
  rbox(1.05, 0.06, 0.68, 0.02, midWood, 2.25, 0.47, -2.15, optO);
  box(0.9, 0.045, 0.05, darkWood, 2.25, 0.422, -1.86, flat); box(0.9, 0.045, 0.05, darkWood, 2.25, 0.422, -2.44, flat);
  [[1.76, -1.87], [2.74, -1.87], [1.76, -2.43], [2.74, -2.43]].forEach(([tx, tz]) => rbox(0.07, 0.28, 0.07, 0.014, darkWood, tx, 0.305, tz, optO));
  rbox(0.52, 0.06, 0.52, 0.05, indigo, 2.25, 0.175, -1.3, optO);
  rbox(0.52, 0.06, 0.52, 0.05, rust, 2.25, 0.175, -2.95, optO);
  rbox(0.42, 0.78, 0.9, 0.025, midWood, 3.22, 0.54, -3.35, optO);
  rbox(0.46, 0.04, 0.94, 0.012, darkWood, 3.22, 0.955, -3.35, optO);
  for (let i = 0; i < 2; i++) { box(0.02, 0.3, 0.82, darkWood, 2.995, 0.35 + i * 0.36, -3.35, flat); box(0.022, 0.04, 0.12, ink, 2.975, 0.35 + i * 0.36, -3.35, flat); }
  /* noren curtain panels at the kitchen doorway (animated) */
  const noren = [];
  [1.72, 2.05, 2.38].forEach((nx, i) => {
    const p = box(0.31, 0.62, 0.025, indigo, nx, 1.76, -0.1, optO);
    noren.push({ m: p, rx: p.rotation.x, ph: i * 1.1 });
  });

  /* ---------- upper sea-view room, stairwell trim and front room ---------- */
  /* tansu and scroll on the left wall */
  rbox(0.55, 0.95, 1.1, 0.03, midWood, -3.22, 3.385, -2.7, optO);
  rbox(0.59, 0.045, 1.14, 0.012, darkWood, -3.22, 3.875, -2.7, optO);
  for (let i = 0; i < 3; i++) { box(0.02, 0.25, 0.96, darkWood, -2.93, 3.14 + i * 0.28, -2.7, flat); box(0.022, 0.035, 0.13, ink, -2.91, 3.14 + i * 0.28, -2.7, flat); }
  plane(0.52, 1.25, mat("#ffffff", { map: scrollTex, roughness: .92, side: "double" }), -3.5, 4.35, -2.7, { ry: Math.PI / 2, cast: false });
  cyl(0.014, 0.014, 0.58, 6, darkWood, -3.5, 3.715, -2.7, { rx: Math.PI / 2, cast: false }); cyl(0.016, 0.016, 0.6, 6, darkWood, -3.5, 4.99, -2.7, { rx: Math.PI / 2, cast: false });
  /* low table, cushions and tea set on the tatami */
  rbox(1.3, 0.07, 0.78, 0.025, midWood, 0.95, 3.25, -1.25, optO);
  box(1.14, 0.05, 0.06, darkWood, 0.95, 3.19, -0.93, flat); box(1.14, 0.05, 0.06, darkWood, 0.95, 3.19, -1.57, flat);
  [[0.42, -0.96], [1.48, -0.96], [0.42, -1.54], [1.48, -1.54]].forEach(([tx, tz]) => rbox(0.08, 0.3, 0.08, 0.015, darkWood, tx, 3.07, tz, optO));
  box(0.54, 0.02, 0.34, darkWood, 0.95, 3.295, -1.25, flat);
  sphere(0.085, ceramic, 0.8, 3.36, -1.25, { sy: 0.8, seg: 12, cast: false });
  cyl(0.02, 0.02, 0.16, 6, ceramic, 0.89, 3.37, -1.25, { rz: 0.9, cast: false });
  [[1.05, -1.25], [1.18, -1.12]].forEach(([cx, cz]) => cyl(0.038, 0.03, 0.055, 10, white, cx, 3.33, cz, { cast: false }));
  rbox(0.55, 0.065, 0.55, 0.05, indigo, 0.95, 2.945, -0.45, optO);
  rbox(0.55, 0.065, 0.55, 0.05, rust, 0.95, 2.945, -2.05, optO);
  rbox(0.55, 0.065, 0.55, 0.05, indigo, 1.85, 2.945, -1.25, optO);
  cyl(0.012, 0.012, 0.55, 6, darkWood, 0.25, 5.0, -1.5, flat); cyl(0.11, 0.3, 0.26, 16, warmGlow, 0.25, 4.7, -1.5, flat);
  sphere(0.055, basic("#fff2d2"), 0.25, 4.57, -1.5, { seg: 8, cast: false });
  const upperLight = light.point("#ffddb0", 0.58, 0.3, 4.8, -1.4, { distance: 8, decay: 1.3 });
  /* upper beams and front room hints */
  box(6.95, 0.14, 0.16, darkWood, 0, 5.22, -2.3, flat); box(6.95, 0.14, 0.16, darkWood, 0, 5.22, 1.9, flat);
  box(6.95, 0.14, 0.16, darkWood, 0, 5.22, 0.55, optO);
  box(1.25, 0.08, 0.6, midWood, -2.1, 3.18, 2.0, optO); box(0.58, 0.42, 0.58, indigo, -1.9, 3.12, 2.75, { ry: 0.2, cast: false });
  plane(1.55, 1.85, shojiMat, -1.1, 3.88, 3.2, { ry: 0, cast: false });
  box(0.12, 2.05, 2.05, shojiMat, 2.2, 3.92, 2.65, optO);

  /* ---------- animation ---------- */
  ctx.onFrame((now, time, dt) => {
    if (reduce) return;
    const t = now * 0.001;
    for (const p of plantLeaves) { p.m.rotation.z = p.rz + Math.sin(t * 0.85 + p.ph) * 0.045; p.m.rotation.y = p.ry + Math.cos(t * 0.63 + p.ph) * 0.03; }
    for (const n of noren) n.m.rotation.x = n.rx + Math.sin(t * 1.05 + n.ph) * 0.05;
    for (const s of steam) {
      const k = ((t * 0.24 + s.ph) % 1 + 1) % 1;
      s.m.position.set(3.1 + Math.sin(k * 5 + s.ph * 6) * 0.045 + k * 0.06, s.y + k * 0.5, 2.85 + Math.cos(k * 4 + s.ph) * 0.04);
      const sc = 0.55 + k * 1.05; s.m.scale.set(sc, sc, sc);
      s.m.material.opacity = Math.min(0.2, k * 0.55) * (1 - k) * (1 - k) * 1.5;
    }
    if (waterMat.map) { waterMat.map.offset.x = Math.sin(t * 0.035) * 0.012; waterMat.map.offset.y = (waterMat.map.offset.y + dt * 0.006) % 1; }
    livingLight.intensity = 0.6;
  });

  return {
    fov: 62,
    exposure: 1.0,
    shots: [
      { key: "Lane", title: "A plaster townhouse on a Tomo lane", text: "This port townhouse lines a stone lane, with thick white plaster walls and a dark tiled roof above the street.", eye: V(-2.4, 1.8, 7.3), look: V(0.2, 2.55, 4.0), hold: 3.4, travel: 4.4, via: [V(-2.2, 1.8, 5.9), V(-0.6, 1.75, 5.4)], lookVia: [V(0.1, 2.2, 4.2)] },
      { key: "Genkan", title: "Genkan with a stone floor and step", text: "Sliding lattice doors open onto a stone-floored entry, with a bench, umbrella stand and a step up to the tatami rooms.", eye: V(-0.35, 1.62, 3.65), look: V(-1.05, 1.0, 0.6), hold: 3.0, travel: 4.0, via: [V(-0.35, 1.66, 2.75)], lookVia: [V(-0.9, 1.05, 1.6)] },
      { key: "Living", title: "Tatami living room with a low table", text: "Fresh tatami fills the living room, where a low table, cushions and an old tansu chest sit under dark timber beams.", eye: V(0.45, 1.72, 1.7), look: V(-1.7, 0.9, -0.2), hold: 3.1, travel: 4.2, via: [V(0.2, 1.68, 1.25)] },
      { key: "Kitchen", title: "A compact kitchen with a wide window", text: "The renewed kitchen lines one wall with a sink, counter and stovetop, while a wide side window lights the worktop.", eye: V(1.35, 1.7, 3.55), look: V(2.85, 1.0, 1.5), hold: 3.0, travel: 4.4, via: [V(0.2, 1.66, 1.35), V(1.45, 1.66, 1.35), V(1.6, 1.68, 2.5)], lookVia: [V(2.4, 1.1, 1.6)] },
      { key: "Bath", title: "Hinoki bath beside a small window", text: "The rebuilt bath holds a hinoki soaking tub, a tiled floor and a wash basin, with a small window to the garden.", eye: V(-1.15, 1.66, -1.7), look: V(-2.55, 0.65, -3.1), hold: 3.1, travel: 5.2, via: [V(1.5, 1.68, 1.4), V(0.55, 1.68, 1.2), V(-1.0, 1.68, 0.5), V(-2.3, 1.68, -0.6), V(-2.3, 1.68, -1.65)], lookVia: [V(2.2, 1.1, 1.5), V(-1.7, 1.0, 0.2), V(-2.4, 0.7, -2.4)] },
      { key: "Sea room", title: "An upper room looking out to the Seto Inland Sea", text: "Upstairs, the sea-view room opens through a wide window and balcony to the islands and boats of the Seto Inland Sea.", eye: V(0.4, 4.48, 0.15), look: V(-0.3, 3.78, -14), hold: 3.4, travel: 5.2, via: [V(-2.3, 1.7, -0.85), V(-1.0, 1.72, -0.65), V(0.35, 1.75, -0.8), V(0.1, 1.78, -1.55), V(-0.35, 2.35, -2.15), V(-0.35, 3.15, -2.85), V(-0.35, 4.0, -3.62), V(0.25, 4.42, -1.7)], lookVia: [V(-2.4, 1.0, -0.4), V(-0.8, 1.7, -1.6), V(-0.35, 3.2, -3.2), V(-0.4, 4.0, -4.6)] }
    ]
  };
};
