/* Minamikyushu, Kagoshima — invented 1968 single-storey tea-farmer house.
   Sample 3D walkthrough. All details are illustrative for this demo listing. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["minamikyushu"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const F = 0.38;          // interior and engawa floor level
  const TOP = 2.95;        // wall plate height
  const ZF = 2.70;         // front wall line
  const ZB = -4.60;        // back wall line
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  /* ---------- sky, fog and lights ---------- */
  sky("#7fa9bd", "#c9dcd6", "#f1e2c5", { fog: "#dfe7dd", fogNear: 22, fogFar: 88 });
  light.hemi("#d3e6f2", "#5d6852", 0.40);
  light.dir("#ffdba9", 1.72, 12, 8.6, 12, { tx: 0, ty: 0.8, tz: 4, size: 17, far: 60, map: 1024 });
  const livingLamp = light.point("#ffc98f", 0.80, 2.95, F + 1.95, 0.35, { distance: 7.5, decay: 1.35 });
  const kitchenLamp = light.point("#ffcd97", 0.80, -2.85, F + 1.92, 0.75, { distance: 7, decay: 1.35 });
  const bathLight = light.point("#e4f0f4", 0.44, 0.15, F + 1.65, -2.85, { distance: 5.8, decay: 1.3 });
  /* ---------- shared materials ---------- */
  const plaster = mat("#e7decd", { map: textures.plaster({ base: "#e7decd", rx: 2, ry: 2 }), roughness: .95 });
  const plasterFront = mat("#ece3d2", { map: textures.plaster({ base: "#ece3d2", rx: 3, ry: 2, seed: 27 }), roughness: .95 });
  const darkWood = mat("#4b3627", { map: textures.wood({ base: "#553d2b", dark: "#32231a", light: "#6b4c35", planks: 4, rx: 2, ry: 2 }), roughness: .78 });
  const beamMat = mat("#3d2c20", { map: textures.wood({ base: "#443021", dark: "#281b13", light: "#5f4531", planks: 3, rx: 2, ry: 1 }), roughness: .8 });
  const weathered = mat("#665747", { map: textures.wood({ base: "#6f5f4d", dark: "#40362c", light: "#89745e", planks: 7, rx: 1, ry: 1, rotation: Math.PI / 2 }), roughness: .86 });
  const engawaMat = mat("#63513e", { map: textures.wood({ base: "#6d5a46", dark: "#3d3227", light: "#877059", planks: 8, rx: 4, ry: 1, rotation: Math.PI / 2 }), roughness: .84 });
  const roofTile = mat("#4a544e", { map: textures.tile({ photo: "kawara", base: "#4b5650", dark: "#2c3531", light: "#74807a", rx: 7, ry: 4 }), roughness: .74 });
  const ridgeMat = mat("#353e39", { map: textures.tile({ photo: "kawara", base: "#353e39", dark: "#232a26", light: "#4d5852", rx: 4, ry: 1 }), roughness: .7 });
  const metalMat = mat("#9aa2a3", { map: textures.stone({ photo: "metal", base: "#9aa2a3", dark: "#7b8384", light: "#b8c0c1", rx: 1, ry: 1 }), metalness: .65, roughness: .32 });
  const darkMetal = mat("#4a4e4d", { map: textures.stone({ photo: "metal", base: "#4a4e4d", dark: "#333636", light: "#646968", rx: 1, ry: 1 }), metalness: .55, roughness: .4 });
  const ceilingWood = mat("#73583f", { map: textures.wood({ base: "#7b6046", dark: "#513d2c", light: "#927457", planks: 5, rx: 4, ry: 4 }), roughness: .85 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#ada672", dark: "#6e6945", rx: 3, ry: 2 }), roughness: .96 });
  const kitchenFloorMat = mat("#8b6a48", { map: textures.wood({ base: "#94724f", dark: "#634a33", light: "#ab8760", planks: 6, rx: 3, ry: 3 }), roughness: .88 });
  const bathTile = mat("#ffffff", { map: textures.tile({ scan: "walltile", base: "#d7cdb9", dark: "#a59780", light: "#e6dece", rx: 4, ry: 3 }), roughness: .58 });
  const bathFloor = mat("#e2dac9", { map: textures.tile({ scan: "walltile", base: "#dbd3c2", dark: "#b2a58f", light: "#eee7d9", rx: 4, ry: 4 }), roughness: .62 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#938e82", dark: "#55524b", light: "#b5b0a2", rx: 1, ry: 1 }), roughness: .96 });
  const wallStone = mat("#ffffff", { map: textures.stone({ base: "#8f8a7e", dark: "#55524b", light: "#b5b0a2", rx: 2, ry: 1.4 }), roughness: .97 });
  const stoneDark = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#7c786d", dark: "#48453f", light: "#9d998c", rx: 1, ry: 1, seed: 33 }), roughness: .96 });
  const pathStone = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#969287", dark: "#6f6b62", light: "#b3aea1", rx: 1, ry: 1 }), roughness: 1 });
  const pathStoneDark = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#807c72", dark: "#5c5951", light: "#9b968a", rx: 1, ry: 1, seed: 53 }), roughness: 1 });
  const hedgeMat = mat("#35522f", { map: textures.grass({ base: "#36532f", dark: "#243c24", light: "#4e7044", rx: 3, ry: 1 }), roughness: 1, flat: true });
  const mossMat = mat("#526d3a", { map: textures.grass({ base: "#526d3a", dark: "#3b512c", light: "#6d8a4b", rx: 2, ry: 2 }), roughness: 1 });
  const gardenGround = mat("#ffffff", { map: textures.grass({ base: "#5d7844", dark: "#455f35", light: "#799257", rx: 4, ry: 4, seed: 39 }), roughness: 1 });
  const teaMat = mat("#ffffff", { map: textures.grass({ base: "#325c3a", dark: "#23452f", light: "#4a7548", rx: 4, ry: 1 }), roughness: 1, flat: true });
  const teaTip = mat("#7ba462", { map: textures.grass({ base: "#5a874b", dark: "#456f3e", light: "#7ba462", rx: 4, ry: 1 }), roughness: 1 });
  const shojiPaper = basic("#e0d3bd", { map: textures.shoji({ paper: "#f0e5cf", frame: "#5d432e", cols: 4, rows: 5 }), side: "double" });
  const shojiPaperWarm = basic("#d6c7ae", { map: textures.shoji({ paper: "#f0e3cb", frame: "#5d432e", cols: 4, rows: 5 }), side: "double" });
  /* ---------- foundation, walls and roof ---------- */
  box(10.1, F, 7.44, mat("#8d887c", { map: textures.stone({ photo: "stonefloor", base: "#8d887c", dark: "#6b675e", light: "#a8a397", rx: 4, ry: 1 }), roughness: .95 }), 0, F / 2, -1.03, { cast: false }); // raised base
  plane(9.86, 7.16, ceilingWood, 0, TOP - 0.06, -1.0, { rx: Math.PI / 2, cast: false }); // ceiling underside
  // Outer walls
  box(5.335, 2.08, 0.14, plasterFront, -2.3325, F + 1.04, ZF); // kitchen-side front wall
  box(9.9, 0.49, 0.14, plasterFront, -0.05, TOP - 0.245, ZF); // transom band
  box(0.14, 2.57, 7.2, plaster, 4.95, F + 1.285, -1.0); // right wall
  box(10.0, 2.57, 0.14, plaster, 0, F + 1.285, ZB); // back wall
  // Left wall with a kitchen window opening (z 0.5..1.95, y 1.60..2.45)
  box(0.14, 1.22, 7.2, plaster, -4.95, 0.99, -1.0);
  box(0.14, 0.50, 7.2, plaster, -4.95, 2.70, -1.0);
  box(0.14, 0.85, 0.65, plaster, -4.95, 2.025, 2.275);
  box(0.14, 0.85, 5.10, plaster, -4.95, 2.025, -2.05);
  // Sloped kawara roof, ridge and gable ends
  const roofSlope = 0.361;
  const roofRx = Math.atan(roofSlope);
  box(11.4, 0.15, 6.1, roofTile, 0, 3.25, 1.85, { rx: roofRx });
  box(11.4, 0.15, 5.56, roofTile, 0, 3.31, -3.60, { rx: -roofRx });
  cyl(0.17, 0.17, 11.6, 10, ridgeMat, 0, 4.31, -1.0, { rz: Math.PI / 2 });
  [-5.78, 5.78].forEach(x => rbox(0.26, 0.38, 0.58, 0.06, ridgeMat, x, 4.38, -1.0, { cast: false }));
  [-5.72, 5.72].forEach(x => {
    box(0.09, 0.20, 6.05, beamMat, x, 3.28, 1.85, { rx: roofRx, cast: false });
    box(0.09, 0.20, 5.50, beamMat, x, 3.34, -3.60, { rx: -roofRx, cast: false });
  });
  cyl(0.055, 0.055, 11.2, 8, darkMetal, 0, 2.13, 4.80, { rz: Math.PI / 2, cast: false });
  [-4.92, 4.92].forEach(x => {
    cyl(0.035, 0.035, 2.05, 8, darkMetal, x, 1.08, 4.80, { cast: false });
    cyl(0.035, 0.035, 0.22, 8, darkMetal, x, 2.12, 4.70, { rx: Math.PI / 2, cast: false });
  });
  box(11.5, 0.14, 0.12, beamMat, 0, 2.19, 4.68, { cast: false }); // front fascia
  box(9.7, 0.04, 5.7, mat("#b8956a", { map: textures.wood({ base: "#b48f64", dark: "#856845", light: "#cfae84", planks: 10, rx: 6, ry: 2, endJoints: false }), roughness: .96 }), 0, 3.15, 1.90, { rx: roofRx, cast: false }); // eave soffit
  for (let i = 0; i < 7; i++) {
    const x = -4.8 + i * 1.6;
    box(0.07, 0.09, 1.98, beamMat, x, 2.56, 3.70, { rx: roofRx, cast: false });
  }
  box(9.9, 0.15, 0.15, beamMat, 0, 2.30, 4.08); // eave beam
  [-4.55, -1.5, 1.5, 4.55].forEach(x => {
    box(0.14, 2.24, 0.14, darkWood, x, 1.17, 4.08);
    cyl(0.17, 0.19, 0.12, 12, stoneDark, x, 0.06, 4.08);
  });
  // Engawa veranda
  box(9.84, 0.09, 1.48, engawaMat, 0, F - 0.045, 3.43);
  box(9.86, 0.05, 0.06, engawaMat, 0, F - 0.02, 4.19, { cast: false });
  box(9.86, 0.16, 0.12, beamMat, 0, F - 0.13, 4.16);
  box(0.62, 0.13, 0.46, stoneDark, 1.95, 0.07, 4.47, { cast: false }); // step stone at the living-room opening
  // Exposed interior beams
  box(9.7, 0.17, 0.19, beamMat, 0, TOP - 0.20, 0.05);
  box(9.7, 0.17, 0.19, beamMat, 0, TOP - 0.20, 1.75);
  box(0.17, 0.19, 3.45, beamMat, 1.95, TOP - 0.20, 0.85);
  box(0.17, 0.19, 3.4, beamMat, -2.9, TOP - 0.20, 0.9);
  /* ---------- interior partitions ---------- */
  // Kitchen / living wall at x = -0.5, with a 1.5 m doorway (z 0.45..1.95)
  box(0.12, 2.57, 1.30, plaster, -0.5, F + 1.285, -0.20);
  box(0.12, 2.57, 0.65, plaster, -0.5, F + 1.285, 2.275);
  box(0.14, 0.45, 1.55, plaster, -0.5, 2.725, 1.20);
  box(0.17, 0.15, 1.66, darkWood, -0.5, 2.47, 1.20);
  box(0.17, 2.1, 0.12, darkWood, -0.5, F + 1.05, 0.45);
  box(0.17, 2.1, 0.12, darkWood, -0.5, F + 1.05, 1.95);
  // Rear partition at z = -0.85 with a doorway at x 0..1.0
  box(4.92, 2.57, 0.14, plaster, -2.46, F + 1.285, -0.85);
  box(3.92, 2.57, 0.14, plaster, 2.96, F + 1.285, -0.85);
  box(1.0, 0.45, 0.14, plaster, 0.5, 2.725, -0.85);
  box(1.16, 0.13, 0.18, darkWood, 0.5, 2.44, -0.85);
  // Floors
  plane(5.36, 3.36, tatamiMat, 2.24, F + 0.028, 0.93, { rx: -Math.PI / 2, cast: false }); // tatami living room
  plane(4.42, 3.36, kitchenFloorMat, -2.72, F + 0.024, 0.93, { rx: -Math.PI / 2, cast: false }); // kitchen boards
  plane(3.4, 3.26, bathFloor, 0, F + 0.03, -2.87, { rx: -Math.PI / 2, cast: false }); // bath floor
  plane(1.0, 0.40, kitchenFloorMat, 0.5, F + 0.026, -1.04, { rx: -Math.PI / 2, cast: false }); // hall threshold
  // Wood wainscot on the frontage and a small kitchen lattice window
  box(5.18, 0.78, 0.045, weathered, -2.32, F + 0.39, ZF + 0.095, { cast: false });
  plane(1.04, 0.64, basic("#d9cbb3", { map: textures.shoji({ paper: "#f0e6d0", frame: "#5f4632", cols: 3, rows: 3 }), side: "double" }), -3.62, 1.86, ZF + 0.08);
  box(1.16, 0.07, 0.09, darkWood, -3.62, 1.50, ZF + 0.09, { cast: false });
  box(1.16, 0.07, 0.09, darkWood, -3.62, 2.22, ZF + 0.09, { cast: false });
  /* ---------- living-room sliding doors onto the engawa ---------- */
  const doorZ = ZF + 0.015;
  plane(0.98, 2.05, shojiPaper, 0.93, F + 1.025, doorZ);
  plane(0.90, 2.05, shojiPaperWarm, 3.04, F + 1.025, doorZ);
  plane(0.92, 2.05, shojiPaperWarm, 4.0475, F + 1.025, doorZ);
  box(0.09, 2.08, 0.14, darkWood, 0.38, 1.42, ZF);
  box(0.08, 2.08, 0.12, darkWood, 2.54, 1.42, ZF);
  box(0.08, 2.08, 0.12, darkWood, 3.54, 1.42, ZF);
  box(0.09, 2.08, 0.14, darkWood, 4.56, 1.42, ZF);
  box(4.34, 0.13, 0.16, darkWood, 2.47, 2.47, ZF);
  box(4.2, 0.045, 0.12, beamMat, 2.47, F + 0.03, ZF + 0.02, { cast: false }); // sliding track
  [1.35, 2.62, 4.48].forEach(x => rbox(0.035, 0.13, 0.022, 0.008, beamMat, x, F + 1.05, doorZ + 0.012, { cast: false }));
  /* ---------- living room: tatami, chabudai, tea set, tokonoma ---------- */
  // Chabudai low table
  const tableX = 1.95, tableZ = 0.82;
  const tableMat = mat("#4c3021", { map: textures.wood({ base: "#573826", dark: "#352116", light: "#704a33", planks: 3, rx: 1, ry: 1 }), roughness: .55 });
  cyl(0.60, 0.60, 0.07, 22, tableMat, tableX, F + 0.31, tableZ);
  [[-0.4, -0.38], [0.4, -0.38], [-0.4, 0.38], [0.4, 0.38]].forEach(([dx, dz]) => cyl(0.035, 0.045, 0.29, 8, darkWood, tableX + dx, F + 0.173, tableZ + dz));
  // Tray, black teapot and cups
  rbox(0.72, 0.035, 0.46, 0.035, mat("#3a2a1e", { map: textures.wood({ photo: "lacquer", base: "#3a2a1e", dark: "#241811", light: "#523c2b", rx: 1, ry: 1 }), roughness: .5 }), tableX + 0.06, F + 0.365, tableZ - 0.06);
  const blackPot = mat("#232524", { map: textures.stone({ photo: "metal", base: "#232524", dark: "#151616", light: "#3a3d3c", rx: 1, ry: 1 }), roughness: .38, metalness: .45 });
  sphere(0.095, blackPot, tableX - 0.07, F + 0.47, tableZ - 0.05, { sy: 0.82, seg: 14 });
  cyl(0.03, 0.045, 0.03, 10, blackPot, tableX - 0.07, F + 0.555, tableZ - 0.05);
  sphere(0.022, blackPot, tableX - 0.07, F + 0.58, tableZ - 0.05, { seg: 8 });
  cyl(0.012, 0.026, 0.14, 8, blackPot, tableX + 0.045, F + 0.50, tableZ - 0.04, { rz: -0.95 });
  const handle = new T.Mesh(new T.TorusGeometry(0.085, 0.011, 6, 14, Math.PI), blackPot);
  handle.position.set(tableX - 0.07, F + 0.53, tableZ - 0.05); handle.rotation.z = 0.15; ctx.add(handle, { cast: false });
  [[0.22, -0.14], [0.34, 0.02], [0.16, 0.08]].forEach(([dx, dz]) => cyl(0.034, 0.027, 0.055, 12, mat("#e9e2d2", { map: textures.plaster({ base: "#e9e2d2", rx: 1, ry: 1 }), roughness: .5 }), tableX + dx, F + 0.41, tableZ + dz));
  // Faint steam above the teapot (animated)
  const teaSteamMat = basic("#ffffff", { transparent: true, opacity: 0.13, depthWrite: false });
  const teaSteam = [
    sphere(1, teaSteamMat, tableX - 0.07, F + 0.67, tableZ - 0.05, { sx: 0.055, sy: 0.045, sz: 0.05, seg: 8, cast: false, receive: false }),
    sphere(1, teaSteamMat, tableX - 0.04, F + 0.80, tableZ - 0.07, { sx: 0.075, sy: 0.055, sz: 0.065, seg: 8, cast: false, receive: false })
  ];
  const teaSteamBase = teaSteam.map(s => s.position.clone());
  // Floor cushions
  const indigo = mat("#314d68", { map: textures.fabric({ base: "#314d68", dark: "#22384f", light: "#48657f", rx: 3, ry: 3 }), roughness: .96 });
  const ochre = mat("#b28a4d", { map: textures.fabric({ base: "#b28a4d", dark: "#8a6837", light: "#cba86c", rx: 3, ry: 3 }), roughness: .96 });
  rbox(0.62, 0.085, 0.62, 0.07, indigo, tableX, F + 0.071, tableZ + 0.9, { ry: 0.08 });
  rbox(0.60, 0.085, 0.60, 0.07, ochre, tableX - 0.82, F + 0.071, tableZ, { ry: 0.35 });
  rbox(0.60, 0.085, 0.60, 0.07, mat("#7d4c3d", { map: textures.fabric({ base: "#7d4c3d", dark: "#5b3429", light: "#996252", rx: 3, ry: 3 }), roughness: .96 }), tableX + 0.86, F + 0.071, tableZ + 0.08, { ry: -0.3 });
  // Tokonoma alcove and hanging scroll
  box(1.78, 0.14, 0.56, darkWood, 3.46, F + 0.07, -0.51);
  const scrollTex = tex(96, 224, (g, w, h) => {
    g.fillStyle = "#f0e6d0"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#d9ccb1"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.strokeStyle = "#2c2b27"; g.lineWidth = 4; g.lineCap = "round";
    g.beginPath(); g.arc(w * 0.54, h * 0.34, 23, 0.5, 5.3); g.stroke();
    g.beginPath(); g.moveTo(w * 0.44, h * 0.5); g.quadraticCurveTo(w * 0.3, h * 0.67, w * 0.43, h * 0.83); g.stroke();
    g.fillStyle = "#a33f30"; g.fillRect(w - 24, h - 30, 10, 10);
  });
  plane(0.46, 1.14, basic("#ffffff", { map: scrollTex, side: "double" }), 3.16, F + 1.32, -0.765);
  cyl(0.018, 0.018, 0.52, 8, darkWood, 3.16, F + 1.32 + 0.575, -0.765, { rz: Math.PI / 2, cast: false });
  cyl(0.018, 0.018, 0.52, 8, darkWood, 3.16, F + 1.32 - 0.575, -0.765, { rz: Math.PI / 2, cast: false });
  cyl(0.10, 0.14, 0.34, 14, mat("#3d4c57", { map: textures.stone({ photo: "stonefloor", base: "#3d4c57", dark: "#2a353d", light: "#556671", rx: 1, ry: 1 }), roughness: .45 }), 4.04, F + 0.31, -0.54);
  cyl(0.012, 0.018, 0.85, 6, darkWood, 4.10, F + 0.87, -0.54, { rz: -0.28 });
  sphere(0.10, mat("#5e7f49", { map: textures.grass({ base: "#5e7f49", dark: "#3f5c31", light: "#7a9c63", rx: 1, ry: 1 }), roughness: 1 }), 4.24, F + 1.26, -0.54, { sy: 0.72, seg: 10 });
  sphere(0.085, mat("#7c5a43", { map: textures.grass({ photo: "leaves", base: "#7c5a43", dark: "#5a4030", light: "#96735a", rx: 1, ry: 1 }), roughness: 1 }), 3.91, F + 1.17, -0.54, { sy: 0.72, seg: 10 });
  // Tansu chest against the right wall
  const tansu = mat("#4b3526", { map: textures.wood({ base: "#523b2a", dark: "#32241a", light: "#694b35", planks: 3, rx: 1, ry: 1 }), roughness: .7 });
  box(0.5, 0.92, 1.25, tansu, 4.62, F + 0.488, 1.05);
  [0.16, 0.46, 0.76].forEach(dy => box(0.03, 0.24, 1.1, mat("#5d4430", { map: textures.wood({ base: "#5d4430", dark: "#3d2c1f", light: "#75583f", rx: 1, ry: 1 }), roughness: .65 }), 4.36, F + dy + 0.028, 1.05, { cast: false }));
  [0.16, 0.46, 0.76].forEach(dy => rbox(0.025, 0.03, 0.22, 0.01, metalMat, 4.335, F + dy + 0.028, 1.05, { cast: false }));
  // Hanging paper lamp
  cyl(0.008, 0.008, 0.42, 6, darkWood, 2.9, TOP - 0.26, 0.3, { cast: false });
  const lampShade = mat("#f6e7c8", { map: textures.plaster({ photo: "paper", base: "#f6e7c8", rx: 1, ry: 1 }), roughness: .92, emissive: "#ffdca4", emissiveIntensity: .5 });
  const lampShadeMesh = cyl(0.20, 0.26, 0.30, 16, lampShade, 2.9, F + 2.0, 0.3, { cast: false });
  /* ---------- kitchen: dark counter, tile worktop, tea basket, hats, window ---------- */
  const cabinetMat = mat("#403024", { map: textures.wood({ base: "#453326", dark: "#2a1e16", light: "#5c4532", planks: 4, rx: 2, ry: 1 }), roughness: .8 });
  box(2.98, 0.84, 0.66, cabinetMat, -3.33, F + 0.42, -0.45);
  [-4.44, -3.70, -2.96, -2.22].forEach(x => {
    rbox(0.66, 0.68, 0.025, 0.012, cabinetMat, x, F + 0.45, -0.105, { cast: false });
    rbox(0.022, 0.12, 0.022, 0.008, metalMat, x + 0.24, F + 0.82, -0.075, { cast: false });
  });
  const worktop = mat("#3f4445", { map: textures.stone({ photo: "stonefloor", base: "#3f4445", dark: "#34393a", light: "#4b5152", rx: 3, ry: 1 }), roughness: .9 });
  box(3.06, 0.065, 0.76, worktop, -3.33, F + 0.875, -0.42);
  box(3.08, 0.07, 0.05, mat("#6a4f38", { map: textures.wood({ base: "#6a4f38", dark: "#4a3524", light: "#84664a", rx: 2, ry: 1 }), roughness: .6 }), -3.33, F + 0.80, -0.07, { cast: false }); // front edge
  // Sink and tap
  box(0.62, 0.035, 0.44, metalMat, -3.72, F + 0.92, -0.44);
  box(0.52, 0.02, 0.34, mat("#666d6e", { map: textures.stone({ photo: "metal", base: "#666d6e", dark: "#4d5354", light: "#828a8b", rx: 1, ry: 1 }), metalness: .6, roughness: .35 }), -3.72, F + 0.94, -0.44, { cast: false });
  cyl(0.024, 0.03, 0.28, 10, mat("#b6bdbd", { map: textures.stone({ photo: "metal", base: "#b6bdbd", dark: "#949c9c", light: "#d2d8d8", rx: 1, ry: 1 }), metalness: .75, roughness: .25 }), -3.72, F + 1.08, -0.7);
  cyl(0.02, 0.02, 0.20, 10, mat("#b6bdbd", { map: textures.stone({ photo: "metal", base: "#b6bdbd", dark: "#949c9c", light: "#d2d8d8", rx: 1, ry: 1 }), metalness: .75, roughness: .25 }), -3.72, F + 1.22, -0.62, { rx: Math.PI / 2 });
  // Backsplash and shelf with jars
  box(2.96, 0.48, 0.03, mat("#e9e0cd", { map: textures.tile({ scan: "walltile", base: "#ece3d1", dark: "#c3b7a1", light: "#f8f2e6", rx: 5, ry: 1 }), roughness: .55 }), -3.33, F + 1.16, -0.77, { cast: false });
  box(1.9, 0.055, 0.24, darkWood, -3.3, F + 1.63, -0.68);
  cyl(0.075, 0.085, 0.19, 12, mat("#c9c2b0", { map: textures.plaster({ base: "#c9c2b0", rx: 1, ry: 1 }), roughness: .74 }), -3.92, F + 1.7525, -0.68);
  cyl(0.06, 0.07, 0.16, 12, mat("#9c6a45", { map: textures.stone({ photo: "stonefloor", base: "#9c6a45", dark: "#755035", light: "#b98860", rx: 1, ry: 1 }), roughness: .72 }), -3.48, F + 1.7375, -0.68);
  // Countertop props
  rbox(0.34, 0.03, 0.24, 0.03, mat("#a8865e", { map: textures.wood({ base: "#a8865e", dark: "#7d6140", light: "#c2a077", rx: 1, ry: 1 }), roughness: .7 }), -2.85, F + 0.93, -0.42, { ry: 0.2 });
  sphere(0.11, mat("#d8d0bd", { map: textures.plaster({ base: "#d8d0bd", rx: 1, ry: 1 }), roughness: .55 }), -2.38, F + 1.00, -0.52, { sy: 0.55, seg: 12 });
  cyl(0.07, 0.075, 0.17, 12, mat("#3d3f40", { map: textures.stone({ photo: "metal", base: "#3d3f40", dark: "#292b2c", light: "#56595a", rx: 1, ry: 1 }), roughness: .4, metalness: .5 }), -2.12, F + 1.01, -0.55, { cast: false });
  // Hanging utensils
  box(0.55, 0.04, 0.04, darkWood, -1.75, F + 1.86, -0.76, { cast: false });
  cyl(0.012, 0.012, 0.34, 6, mat("#6a6d6b", { map: textures.stone({ photo: "metal", base: "#6a6d6b", dark: "#505352", light: "#868a88", rx: 1, ry: 1 }), metalness: .5, roughness: .45 }), -1.88, F + 1.68, -0.74, { cast: false });
  cyl(0.012, 0.012, 0.28, 6, mat("#5a5147", { map: textures.wood({ base: "#5a5147", dark: "#3f3931", light: "#74695c", rx: 1, ry: 1 }), roughness: .7 }), -1.62, F + 1.71, -0.74, { cast: false });
  // Kitchen window with a tea-field view card
  const viewTex = tex(256, 160, (g, w, h) => { const sg = g.createLinearGradient(0, 0, 0, h); sg.addColorStop(0, "#b9d6dd"); sg.addColorStop(.55, "#e7e7d5"); sg.addColorStop(1, "#f4e7cd"); g.fillStyle = sg; g.fillRect(0, 0, w, h); g.fillStyle = "#8ea995"; g.beginPath(); g.moveTo(0, 70); g.quadraticCurveTo(60, 38, 124, 66); g.quadraticCurveTo(184, 38, 256, 68); g.lineTo(256, h); g.lineTo(0, h); g.fill(); g.fillStyle = "#6f8d59"; g.beginPath(); g.moveTo(0, 96); g.quadraticCurveTo(86, 76, 172, 92); g.quadraticCurveTo(224, 80, 256, 92); g.lineTo(256, h); g.lineTo(0, h); g.fill(); for (let i = 0; i < 7; i++) { const y = 100 + i * 8.5; g.fillStyle = i % 2 ? "rgba(150,180,104,.48)" : "rgba(84,118,64,.46)"; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w * .5, y - 4 + (i % 3) * 2, w, y + 2); g.lineTo(w, y + 8.5); g.quadraticCurveTo(w * .5, y + 4, 0, y + 7); g.fill(); } g.fillStyle = "#3e5e3b"; for (let i = 0; i < 13; i++) { g.beginPath(); g.arc(i * 22 + 6, 84 + (i % 3) * 4, 9 + (i % 3) * 3, 0, 7); g.fill(); } g.fillStyle = "#4b6c42"; g.fillRect(0, 95, w, 5); g.fillStyle = "rgba(246,241,228,.32)"; g.fillRect(0, 68, w, 16); });
  plane(1.45, 0.85, basic("#ffffff", { map: viewTex }), -5.07, 2.025, 1.225, { ry: Math.PI / 2 });
  box(0.2, 0.07, 1.55, darkWood, -4.93, 1.60, 1.225);
  box(0.26, 0.05, 1.55, darkWood, -4.86, 1.565, 1.225, { cast: false });
  box(0.2, 0.07, 1.55, darkWood, -4.93, 2.45, 1.225);
  box(0.2, 0.85, 0.07, darkWood, -4.93, 2.025, 0.53);
  box(0.2, 0.85, 0.07, darkWood, -4.93, 2.025, 1.93);
  box(0.06, 0.85, 0.06, darkWood, -4.93, 2.025, 1.225);
  // Pendant enamel shade over the kitchen
  cyl(0.008, 0.008, 0.5, 6, darkWood, -2.85, TOP - 0.3, 0.75, { cast: false });
  const kitchenShadeMat = mat("#e8e1d0", { map: textures.plaster({ base: "#e8e1d0", rx: 1, ry: 1 }), roughness: .6, side: "double", emissive: "#ffe4ba", emissiveIntensity: .18 });
  cyl(0.08, 0.34, 0.2, 16, kitchenShadeMat, -2.85, F + 1.95, 0.75, { cast: false });
  // Straw hats on the left wall above the counter and a tea-picking basket on the floor
  const straw = mat("#c6a76a", { map: textures.thatch({ base: "#caab6e", dark: "#8f7445", light: "#e0c58d", rx: 2, ry: 2 }), roughness: .95 });
  cyl(0.02, 0.27, 0.09, 16, straw, -4.86, 2.24, -0.18, { rz: -Math.PI / 2 + 0.06 });
  cyl(0.05, 0.05, 0.1, 12, mat("#3c3128", { map: textures.wood({ photo: "bark", base: "#3c3128", dark: "#241d17", light: "#54463a", rx: 1, ry: 1 }), roughness: .8 }), -4.81, 2.235, -0.18, { rz: Math.PI / 2, cast: false });
  cyl(0.02, 0.25, 0.085, 16, straw, -4.86, 2.11, 0.24, { rz: -Math.PI / 2 - 0.05 });
  cyl(0.05, 0.05, 0.09, 12, mat("#3c3128", { map: textures.wood({ photo: "bark", base: "#3c3128", dark: "#241d17", light: "#54463a", rx: 1, ry: 1 }), roughness: .8 }), -4.81, 2.105, 0.24, { rz: Math.PI / 2, cast: false });
  const basket = mat("#b58d56", { map: textures.thatch({ base: "#b98f58", dark: "#7d5e37", light: "#d2ac73", rx: 2, ry: 2 }), roughness: .95 });
  cyl(0.37, 0.27, 0.46, 16, basket, -2.42, F + 0.254, 0.38);
  cyl(0.38, 0.38, 0.055, 16, mat("#8e6c40", { map: textures.thatch({ base: "#8e6c40", dark: "#5f4628", light: "#ad8858", rx: 2, ry: 1 }), roughness: .9 }), -2.42, F + 0.484, 0.38, { cast: false });
  sphere(0.22, mat("#6d9558", { map: textures.grass({ base: "#6d9558", dark: "#4b6e3c", light: "#8bb474", rx: 1, ry: 1 }), roughness: 1 }), -2.42, F + 0.514, 0.38, { sy: 0.32, seg: 8 });
  /* ---------- rebuilt bath: cream tile, wooden tub, stool, bucket, steam ---------- */
  // Bath enclosure (tile inside), doorway from hall at x 0..1.0
  box(0.12, 2.45, 3.24, bathTile, -1.70, F + 1.225, -2.90);
  box(0.12, 2.45, 3.24, bathTile, 1.70, F + 1.225, -2.90);
  box(3.50, 2.45, 0.14, bathTile, 0, F + 1.225, -4.52);
  box(1.605, 2.45, 0.14, bathTile, -0.8975, F + 1.225, -1.25);
  box(0.605, 2.45, 0.14, bathTile, 1.3975, F + 1.225, -1.25);
  box(1.0, 0.42, 0.14, bathTile, 0.5, 2.70, -1.25);
  box(0.11, 2.10, 0.14, darkWood, -0.04, F + 1.05, -1.25);
  box(0.11, 2.10, 0.14, darkWood, 1.04, F + 1.05, -1.25);
  box(1.22, 0.13, 0.18, darkWood, 0.5, 2.44, -1.25);
  box(0.12, 0.08, 3.3, beamMat, -1.63, 2.44, -2.9, { cast: false });
  box(0.12, 0.08, 3.3, beamMat, 1.63, 2.44, -2.9, { cast: false });
  // Wooden soaking tub
  const tubWood = mat("#9c6c46", { map: textures.wood({ base: "#a3744d", dark: "#6d4b30", light: "#bd8c60", planks: 10, rx: 3, ry: 1 }), roughness: .62 });
  const tubX = 0.22, tubZ = -3.05;
  cyl(0.78, 0.72, 0.78, 22, tubWood, tubX, F + 0.42, tubZ);
  const tubWater = cyl(0.70, 0.70, 0.025, 22, mat("#4d7772", { map: textures.water({ rx: 2, ry: 2, base: "#3f6a66", light: "#7fa9a4", dark: "#2a4c4a" }), roughness: .12, metalness: .2 }), tubX, F + 0.82, tubZ, { cast: false });
  [F + 0.45, F + 0.69].forEach(y => {
    const hoop = new T.Mesh(new T.TorusGeometry(0.765, 0.024, 6, 22), darkMetal);
    hoop.rotation.x = Math.PI / 2; hoop.position.set(tubX, y, tubZ); ctx.add(hoop, { cast: false });
  });
  // Bath stool, bucket and washing corner
  const stoolTop = mat("#aa7b52", { map: textures.wood({ base: "#aa7b52", dark: "#7d5a3b", light: "#c49468", rx: 1, ry: 1 }), roughness: .7 });
  rbox(0.50, 0.055, 0.34, 0.03, stoolTop, 1.14, F + 0.4075, -2.28);
  [[-0.19, -0.11], [0.19, -0.11], [-0.19, 0.11], [0.19, 0.11]].forEach(([dx, dz]) => box(0.055, 0.35, 0.055, darkWood, 1.14 + dx, F + 0.205, -2.28 + dz, { cast: false }));
  cyl(0.19, 0.15, 0.25, 14, tubWood, 1.16, F + 0.155, -2.88);
  cyl(0.20, 0.20, 0.03, 14, mat("#3f3832", { map: textures.wood({ base: "#3f3832", dark: "#2a2521", light: "#574e46", rx: 1, ry: 1 }), roughness: .6 }), 1.16, F + 0.295, -2.88, { cast: false });
  const bucketWater = cyl(0.15, 0.15, 0.015, 14, mat("#6d9b95", { map: textures.water({ rx: 1, ry: 1, base: "#4f7d78", light: "#8fb5b0", dark: "#355c58" }), roughness: .15, metalness: .15 }), 1.16, F + 0.325, -2.88, { cast: false });
  // Tap, pipe and mirror on the right wall
  box(0.09, 0.10, 0.22, mat("#b9c0c0", { map: textures.stone({ photo: "metal", base: "#b9c0c0", dark: "#969d9d", light: "#d5dbdb", rx: 1, ry: 1 }), metalness: .75, roughness: .25 }), 1.62, F + 1.02, -2.48);
  cyl(0.024, 0.024, 0.72, 8, mat("#b9c0c0", { map: textures.stone({ photo: "metal", base: "#b9c0c0", dark: "#969d9d", light: "#d5dbdb", rx: 1, ry: 1 }), metalness: .75, roughness: .25 }), 1.62, F + 1.34, -2.48, { cast: false });
  cyl(0.10, 0.06, 0.06, 12, mat("#b9c0c0", { map: textures.stone({ photo: "metal", base: "#b9c0c0", dark: "#969d9d", light: "#d5dbdb", rx: 1, ry: 1 }), metalness: .75, roughness: .25 }), 1.55, F + 1.70, -2.48, { rz: 0.5, cast: false });
  box(0.035, 0.68, 0.48, mat("#c5d8dc", { metalness: .7, roughness: .12 }), 1.62, F + 1.40, -1.98, { cast: false });
  box(0.20, 0.045, 0.54, darkWood, 1.56, F + 1.02, -1.98);
  cyl(0.045, 0.05, 0.15, 10, mat("#88a59a", { map: textures.plaster({ base: "#88a59a", rx: 1, ry: 1 }), roughness: .4 }), 1.54, F + 1.12, -2.02);
  // Frosted window on the back wall
  const frostTex = tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#eef5ec"); gr.addColorStop(.6, "#d6e6d8"); gr.addColorStop(1, "#c0d6c5");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.4)"; g.beginPath(); g.arc(w * 0.3, h * 0.35, 30, 0, 7); g.fill();
    g.strokeStyle = "rgba(92,74,52,.55)"; g.lineWidth = 5; g.strokeRect(0, 0, w, h);
    g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  });
  plane(1.12, 0.72, basic("#ffffff", { map: frostTex }), 0.0, F + 1.72, -4.44);
  // Steam puffs (animated)
  const steamMat = basic("#ffffff", { transparent: true, opacity: 0.3, depthWrite: false });
  const steam = [
    sphere(1, steamMat, tubX - 0.2, F + 1.04, tubZ + 0.05, { sx: 0.42, sy: 0.20, sz: 0.34, seg: 10, cast: false, receive: false }),
    sphere(1, steamMat, tubX + 0.18, F + 1.24, tubZ - 0.1, { sx: 0.36, sy: 0.22, sz: 0.3, seg: 10, cast: false, receive: false }),
    sphere(1, steamMat, tubX - 0.05, F + 1.48, tubZ, { sx: 0.3, sy: 0.2, sz: 0.26, seg: 10, cast: false, receive: false })
  ];
  const steamBase = steam.map(s => s.position.clone());
  const steamScale = steam.map(s => s.scale.clone());
  /* ---------- walled garden, gate, lantern, path and moss ---------- */
  plane(13.2, 7.15, gardenGround, 0, 0.018, 7.72, { rx: -Math.PI / 2, cast: false });
  // Boundary wall at z = 11.35 with an opening for the gate x -1.1..1.1
  box(5.7, 1.18, 0.44, wallStone, -3.95, 0.59, 11.35);
  box(5.7, 1.18, 0.44, wallStone, 3.95, 0.59, 11.35);
  rbox(5.66, 0.62, 0.68, 0.26, hedgeMat, -3.95, 1.44, 11.35);
  rbox(5.66, 0.62, 0.68, 0.26, hedgeMat, 3.95, 1.44, 11.35);
  sphere(1, hedgeMat, -1.55, 1.48, 11.35, { sx: 0.55, sy: 0.47, sz: 0.42, seg: 10 });
  sphere(1, hedgeMat, 1.55, 1.48, 11.35, { sx: 0.55, sy: 0.47, sz: 0.42, seg: 10 });
  // Side walls and hedges
  [-6.75, 6.75].forEach(x => {
    box(0.44, 1.18, 6.9, wallStone, x, 0.59, 7.9);
    rbox(0.68, 0.62, 6.86, 0.26, hedgeMat, x, 1.44, 7.9);
  });
  // Wooden gate with a small tiled roof and open plank doors
  [-1.12, 1.12].forEach(x => {
    box(0.16, 1.95, 0.16, darkWood, x, 0.975, 11.35);
    box(0.10, 1.28, 0.96, weathered, x + (x < 0 ? -0.55 : 0.55), 0.72, 11.78, { ry: x < 0 ? -0.55 : 0.55 });
    box(0.06, 0.09, 0.92, beamMat, x + (x < 0 ? -0.53 : 0.53), 1.15, 11.77, { ry: x < 0 ? -0.55 : 0.55, cast: false });
    box(0.06, 0.09, 0.92, beamMat, x + (x < 0 ? -0.57 : 0.57), 0.36, 11.79, { ry: x < 0 ? -0.55 : 0.55, cast: false });
  });
  box(2.9, 0.13, 0.16, darkWood, 0, 1.99, 11.35);
  box(2.9, 0.075, 0.64, roofTile, 0, 2.24, 11.56, { rx: 0.42 });
  box(2.9, 0.075, 0.64, roofTile, 0, 2.24, 11.14, { rx: -0.42 });
  box(2.98, 0.09, 0.11, ridgeMat, 0, 2.40, 11.35, { cast: false });
  // Stepping stones from the gate to the engawa
  const pathStones = [[0.10, 10.55, 0.42], [0.55, 9.72, 0.36], [0.12, 8.90, 0.43], [0.66, 8.08, 0.35], [0.22, 7.25, 0.42], [0.72, 6.42, 0.36], [0.80, 5.25, 0.42], [2.70, 4.72, 0.40]];
  pathStones.forEach(([x, z, r], i) => cyl(r * 0.92, r, 0.075, 8, i % 2 ? pathStoneDark : pathStone, x, 0.055, z, { ry: i * 0.7, cast: false }));
  // Stone lantern
  const lx = -2.95, lz = 6.55;
  cyl(0.54, 0.60, 0.16, 10, stoneDark, lx, 0.09, lz);
  cyl(0.15, 0.19, 0.74, 10, stoneMat, lx, 0.54, lz);
  box(0.56, 0.10, 0.56, stoneMat, lx, 0.97, lz);
  box(0.38, 0.34, 0.38, stoneDark, lx, 1.20, lz);
  box(0.62, 0.06, 0.62, stoneDark, lx, 1.40, lz, { cast: false });
  plane(0.22, 0.20, basic("#ffe4ae"), lx, 1.21, lz + 0.196, { cast: false });
  plane(0.22, 0.20, basic("#ffd898"), lx - 0.196, 1.21, lz, { ry: -Math.PI / 2, cast: false });
  sphere(0.44, stoneDark, lx, 1.56, lz, { sx: 1.05, sy: 0.42, sz: 1.0, seg: 12 });
  sphere(0.09, stoneDark, lx, 1.77, lz, { seg: 9 });
  sphere(0.15, mossMat, lx - 0.26, 1.68, lz + 0.08, { sx: 1.2, sy: .3, sz: .9, seg: 10, cast: false });
  sphere(0.11, mossMat, lx + 0.22, 1.67, lz - 0.12, { sx: 1.1, sy: .3, sz: .9, seg: 9, cast: false });
  [[lx - 0.38, lz + 0.12, 0.3], [lx + 0.06, lz + 0.24, 0.24], [lx + 0.32, lz - 0.02, 0.22], [lx - 0.05, lz - 0.18, 0.25]].forEach(([mx, mz, ms]) => sphere(ms, mossMat, mx, 0.05, mz, { sx: 1.25, sy: .18, sz: .85, seg: 10, cast: false }));
  [[lx - .44, lz + .18, .17], [lx + .36, lz - .2, .14], [lx + .15, lz + .42, .12]].forEach(([x, z, s]) => sphere(s, mossMat, x, .055, z, { sy: .28, seg: 9, cast: false }));
  // Low stone basin with water
  const basin = stoneDark;
  cyl(0.36, 0.42, 0.34, 12, basin, -1.95, 0.20, 7.45);
  sphere(.22, mossMat, -1.6, .05, 7.66, { sy: .25, seg: 9, cast: false });
  sphere(.16, mossMat, -2.32, .05, 7.2, { sy: .25, seg: 8, cast: false });
  const basinWater = cyl(0.27, 0.27, 0.025, 12, mat("#517c78", { map: textures.water({ rx: 1, ry: 1, base: "#3f6a66", light: "#7fa9a4", dark: "#2a4c4a" }), roughness: .15, metalness: .15 }), -1.95, 0.375, 7.45, { cast: false });
  cyl(0.035, 0.045, 0.75, 8, mat("#8a9a55", { map: textures.wood({ photo: "bamboo", base: "#8a9a55", dark: "#5f6b3a", light: "#a8b86d", rx: 1, ry: 1 }), roughness: .85 }), -2.38, 0.50, 7.45, { rz: 0.85, cast: false });
  // Clipped shrubs, camellia bush and moss
  rbox(1.15, 0.75, 1.05, 0.34, hedgeMat, -4.65, 0.40, 8.85, { ry: 0.3 });
  rbox(0.95, 0.62, 0.90, 0.30, hedgeMat, -2.15, 0.33, 9.65, { ry: -0.25 });
  rbox(1.05, 0.66, 0.95, 0.30, hedgeMat, 3.95, 0.35, 8.35, { ry: 0.2 });
  rbox(0.90, 0.58, 0.86, 0.28, hedgeMat, 5.25, 0.31, 5.85, { ry: -0.3 });
  const bushFluff = mat("#36532f", { map: textures.grass({ base: "#36532f", dark: "#243c24", light: "#4e7044", rx: 3, ry: 2 }), roughness: 1 });
  [[-4.65, .72, 8.85, .24], [-4.2, .66, 8.7, .18], [-4.95, .62, 9.05, .17], [-2.15, .58, 9.65, .2], [3.95, .68, 8.35, .22], [4.35, .6, 8.2, .17], [5.25, .58, 5.85, .19]].forEach(([x, y, z, s]) => sphere(s, bushFluff, x, y + .08, z, { sy: .75, seg: 12, cast: false }));
  // Camellia bush with red blooms near the path
  const cx = 3.15, cz = 6.95;
  const swayLeaves = [];
  cyl(0.07, 0.10, 0.95, 8, darkWood, cx, 0.48, cz);
  const camA = sphere(0.52, mat("#3d5e3c", { map: textures.grass({ base: "#3d5e3c", dark: "#2a4429", light: "#547a51", rx: 2, ry: 2 }), roughness: 1 }), cx, 1.12, cz, { sx: 1.05, sy: 0.85, sz: 0.95, seg: 10 });
  const camB = sphere(0.42, mat("#4b6e46", { map: textures.grass({ base: "#4b6e46", dark: "#355233", light: "#628a5c", rx: 2, ry: 2 }), roughness: 1 }), cx - 0.36, 0.95, cz + 0.1, { sy: 0.85, seg: 10 });
  const camC = sphere(0.34, mat("#3d5e3c", { map: textures.grass({ base: "#3d5e3c", dark: "#2a4429", light: "#547a51", rx: 2, ry: 2 }), roughness: 1 }), cx + 0.34, 1.22, cz - 0.18, { sy: 0.85, seg: 10 });
  [camA, camB, camC].forEach(m => { m.userData.hbBase = m.position.clone(); swayLeaves.push(m); });
  [[0.25, 1.28, 0.34], [-0.2, 1.04, 0.38], [0.36, 1.05, 0.14]].forEach(([dx, y, dz]) => {
    const bloom = sphere(0.07, mat("#b84a40", { map: textures.plaster({ base: "#b84a40", rx: 1, ry: 1 }), roughness: .8 }), cx + dx, y, cz + dz, { seg: 8, cast: false });
    bloom.userData.hbBase = bloom.position.clone();
    swayLeaves.push(bloom);
  });
  // Moss patches
  cyl(0.85, 0.9, 0.04, 12, mossMat, -3.6, 0.03, 5.6, { cast: false });
  cyl(0.60, 0.64, 0.04, 10, mossMat, 1.55, 0.03, 6.2, { cast: false });
  cyl(0.75, 0.8, 0.04, 12, mossMat, 4.5, 0.03, 7.1, { cast: false });
  // A garden boulder beside the moss
  sphere(0.34, stoneDark, -4.1, 0.19, 6.4, { sy: 0.62, seg: 8 });
  /* ---------- engawa details ---------- */
  // Cushion and tea tray on the veranda
  rbox(0.60, 0.075, 0.60, 0.06, indigo, -3.35, F + 0.0375, 3.38, { ry: 0.15 });
  rbox(0.46, 0.035, 0.32, 0.03, darkWood, -2.65, F + 0.0175, 3.42);
  cyl(0.04, 0.034, 0.055, 12, mat("#e9e2d2", { map: textures.plaster({ base: "#e9e2d2", rx: 1, ry: 1 }), roughness: .5 }), -2.65, F + 0.08, 3.42);
  // Potted plant near the right end
  cyl(0.17, 0.13, 0.28, 12, mat("#4b5154", { map: textures.stone({ photo: "stonefloor", base: "#4b5154", dark: "#353a3c", light: "#646c70", rx: 1, ry: 1 }), roughness: .6 }), 3.95, F + 0.14, 3.62);
  const potLeafA = sphere(0.22, mat("#5c8049", { map: textures.grass({ base: "#5c8049", dark: "#405c33", light: "#779e62", rx: 1, ry: 1 }), roughness: 1 }), 3.95, F + 0.44, 3.62, { sy: 0.75, seg: 9 });
  const potLeafB = sphere(0.16, mat("#729457", { map: textures.grass({ base: "#729457", dark: "#526d3e", light: "#8db071", rx: 1, ry: 1 }), roughness: 1 }), 3.82, F + 0.56, 3.56, { sy: 0.8, seg: 8 });
  [potLeafA, potLeafB].forEach(m => { m.userData.hbBase = m.position.clone(); swayLeaves.push(m); });
  // Glass wind chime under the eave
  cyl(0.006, 0.006, 0.25, 5, darkWood, 2.9, 2.06, 3.96, { cast: false });
  const chimeGlass = sphere(0.07, mat("#c5e3e2", { roughness: .15, transparent: true, opacity: .6, depthWrite: false }), 2.9, 1.91, 3.96, { seg: 10, cast: false });
  const chimePaper = box(0.055, 0.22, 0.006, mat("#f2d9ce", { map: textures.plaster({ photo: "paper", base: "#f2d9ce", rx: 1, ry: 1 }), roughness: .9, side: "double" }), 2.9, 1.72, 3.96, { cast: false });
  /* ---------- tea fields, hills, trees and mist ---------- */
  const farGround = mat("#ffffff", { map: textures.grass({ base: "#5f7947", dark: "#465f38", light: "#7d955a", rx: 12, ry: 10, seed: 47 }), roughness: 1 });
  plane(70, 46, farGround, 0, 0.008, 34.5, { rx: -Math.PI / 2, cast: false });
  const laneMat = mat("#ffffff", { map: textures.gravel({ base: "#c3ae8c", dark: "#a28c6c", light: "#dccbac", rx: 1, ry: 5 }), roughness: .98 });
  plane(2.15, 12.5, laneMat, 0, 0.022, 17.7, { rx: -Math.PI / 2, cast: false });
  const rowsZ = [13.1, 14.9, 16.6, 18.4, 20.3];
  const teaRows = [], teaTips = [];
  rowsZ.forEach((z, i) => {
    const len = 8.1 - Math.abs(i - 2) * 0.4;
    [-1, 1].forEach(side => {
      const cx = side * (1.45 + len / 2);
      const row = rbox(len, 0.60, 0.70, 0.25, teaMat, cx, 0.31, z, { ry: side * 0.035, cast: i < 2 });
      const tip = rbox(len - 0.18, 0.07, 0.40, 0.035, teaTip, cx, 0.645, z, { ry: side * 0.035, cast: false });
      row.userData.hbBase = { y: row.position.y, ry: side * 0.035, phase: i * 0.8 + (side > 0 ? 1.4 : 0) };
      tip.userData.hbBase = { y: tip.position.y, x: tip.position.x, ry: side * 0.035, phase: i * 0.9 + (side > 0 ? 2.1 : 0.3) };
      teaRows.push(row);
      teaTips.push(tip);
    });
  });
  // Distant rolling hills
  const hillA = mat("#7e9a8a", { map: textures.grass({ base: "#7e9a8a", dark: "#668274", light: "#96b2a2", rx: 6, ry: 3 }), roughness: 1 });
  const hillB = mat("#8fa99b", { map: textures.grass({ base: "#8fa99b", dark: "#769184", light: "#a8c1b4", rx: 6, ry: 3 }), roughness: 1 });
  const hillC = mat("#a2b9ae", { map: textures.grass({ base: "#a2b9ae", dark: "#88a095", light: "#b9cfc4", rx: 6, ry: 3 }), roughness: 1 });
  sphere(15, hillA, -15, -2.6, 39, { sx: 1.45, sy: 0.46, sz: 1, seg: 18, cast: false, receive: false });
  sphere(13, hillB, 4, -2.2, 44, { sx: 1.5, sy: 0.5, sz: 1, seg: 18, cast: false, receive: false });
  sphere(16, hillB, 21, -3.0, 42, { sx: 1.35, sy: 0.48, sz: 1, seg: 18, cast: false, receive: false });
  sphere(22, hillC, -2, -6.5, 56, { sx: 1.5, sy: 0.56, sz: 1, seg: 18, cast: false, receive: false });
  // Two trees beyond the wall for depth
  const farLeaf = mat("#456541", { map: textures.grass({ base: "#456541", dark: "#2f4a2e", light: "#5d8258", rx: 2, ry: 2 }), roughness: 1 });
  const barkMat = mat("#5a4634", { map: textures.wood({ photo: "bark", base: "#5a4634", dark: "#3b2d21", light: "#77604a", rx: 1, ry: 2 }), roughness: .95 });
  [[-8.5, 12.4, 1.0], [8.8, 12.1, 0.9]].forEach(([x, z, s]) => {
    cyl(0.12 * s, 0.19 * s, 2.9 * s, 8, barkMat, x, 1.45 * s, z, { cast: false });
    sphere(1.25 * s, farLeaf, x, 3.2 * s, z, { sy: 0.85, seg: 10, cast: false });
    sphere(0.85 * s, farLeaf, x + 0.8 * s, 2.85 * s, z + 0.25 * s, { sy: 0.8, seg: 9, cast: false });
    sphere(0.75 * s, farLeaf, x - 0.7 * s, 2.95 * s, z - 0.2 * s, { sy: 0.8, seg: 9, cast: false });
  });
  // Low drifting mist over the tea rows
  const mistMat = basic("#f5f1e5", { transparent: true, opacity: 0.18, depthWrite: false });
  const mist = [
    sphere(1, mistMat, 4.0, 2.0, 17.2, { sx: 4.4, sy: 0.55, sz: 1.7, seg: 10, cast: false, receive: false }),
    sphere(1, mistMat, -4.6, 2.3, 19.8, { sx: 4.8, sy: 0.6, sz: 1.9, seg: 10, cast: false, receive: false }),
    sphere(1, mistMat, 0.5, 2.7, 26.5, { sx: 6.2, sy: 0.7, sz: 2.1, seg: 10, cast: false, receive: false })
  ];
  const mistBase = mist.map(m => m.position.clone());

  /* Drifting pollen and tea-leaf motes in the garden light */
  let motes = null, moteBase = null;
  if (!reduceMotion && T.Points && T.BufferGeometry && T.PointsMaterial) {
    const moteCount = window.innerWidth < 640 ? 8 : 16;
    const positions = new Float32Array(moteCount * 3);
    moteBase = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const x = -2.6 + ((i * 7) % 11) * 0.62;
      const y = 1.0 + ((i * 5) % 9) * 0.22;
      const z = 4.6 + ((i * 3) % 8) * 0.72;
      positions[i * 3] = x; positions[i * 3 + 1] = y; positions[i * 3 + 2] = z;
      moteBase[i * 3] = x; moteBase[i * 3 + 1] = y; moteBase[i * 3 + 2] = z;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(positions, 3));
    const pm = new T.PointsMaterial({ color: 0xffeac4, size: 0.045, transparent: true, opacity: 0.5, depthWrite: false, sizeAttenuation: true });
    motes = new T.Points(geo, pm);
    motes.frustumCulled = false;
    ctx.scene.add(motes);
  }

  ctx.onFrame((now, time) => {
    if (reduceMotion) return;
    const t = now * 0.001;
    mist.forEach((m, i) => {
      const b = mistBase[i];
      m.position.x = b.x + Math.sin(t * 0.07 + i * 1.7) * 1.8;
      m.position.y = b.y + Math.sin(t * 0.11 + i) * 0.12;
    });
    steam.forEach((s, i) => {
      const b = steamBase[i], bs = steamScale[i];
      s.position.y = b.y + Math.sin(t * 0.55 + i * 1.3) * 0.07 + ((t * 0.045 + i * 0.3) % 1) * 0.10;
      s.position.x = b.x + Math.sin(t * 0.4 + i * 0.9) * 0.06;
      s.scale.set(bs.x * (1 + Math.sin(t * 0.31 + i) * 0.06), bs.y * (1 + Math.cos(t * 0.27 + i * 1.4) * 0.05), bs.z * (1 + Math.sin(t * 0.35 + i * 0.7) * 0.05));
    });
    teaSteam.forEach((s, i) => {
      const b = teaSteamBase[i];
      s.position.y = b.y + ((t * 0.16 + i * 0.45) % 1) * 0.16;
      s.position.x = b.x + Math.sin(t * 0.7 + i * 1.8) * 0.018;
      s.position.z = b.z + Math.cos(t * 0.5 + i) * 0.012;
    });
    teaRows.forEach(row => {
      const b = row.userData.hbBase;
      row.rotation.y = b.ry + Math.sin(t * 0.55 + b.phase) * 0.010;
      row.position.y = b.y + Math.sin(t * 0.8 + b.phase) * 0.006;
    });
    teaTips.forEach(tip => {
      const b = tip.userData.hbBase;
      tip.position.x = b.x + Math.sin(t * 0.7 + b.phase) * 0.012;
      tip.position.y = b.y + Math.sin(t * 0.95 + b.phase) * 0.012;
      tip.rotation.y = b.ry + Math.sin(t * 0.6 + b.phase) * 0.014;
    });
    swayLeaves.forEach((m, i) => {
      const b = m.userData.hbBase;
      if (!b) return;
      m.position.x = b.x + Math.sin(t * 1.05 + i * 1.7) * 0.010;
      m.position.y = b.y + Math.sin(t * 1.3 + i * 0.9) * 0.008;
    });
    lampShadeMesh.rotation.z = Math.sin(t * 0.72) * 0.018;
    lampShadeMesh.rotation.x = Math.sin(t * 0.53 + 1) * 0.012;
    chimeGlass.rotation.z = Math.sin(t * 1.15) * 0.035;
    chimePaper.rotation.x = Math.sin(t * 1.55) * 0.07;
    chimePaper.rotation.z = Math.sin(t * 1.1 + 1) * 0.055;
    tubWater.scale.x = tubWater.scale.z = 1 + Math.sin(t * 0.85) * 0.006;
    tubWater.position.y = F + 0.82 + Math.sin(t * 0.6) * 0.0025;
    bucketWater.scale.x = bucketWater.scale.z = 1 + Math.sin(t * 1.1 + 1) * 0.010;
    bucketWater.position.y = F + 0.325 + Math.sin(t * 0.8 + 1) * 0.0018;
    basinWater.scale.x = basinWater.scale.z = 1 + Math.sin(t * 0.75 + 2) * 0.008;
    basinWater.position.y = 0.375 + Math.sin(t * 0.55 + 2) * 0.002;
    if (motes) {
      const pos = motes.geometry.attributes.position.array;
      const count = pos.length / 3;
      for (let i = 0; i < count; i++) {
        const k = i * 3;
        pos[k] = moteBase[k] + Math.sin(t * 0.27 + i * 1.7) * 0.18;
        pos[k + 1] = moteBase[k + 1] + Math.sin(t * 0.36 + i * 0.9) * 0.13;
        pos[k + 2] = moteBase[k + 2] + Math.sin(t * 0.19 + i * 0.6) * 0.14;
      }
      motes.geometry.attributes.position.needsUpdate = true;
    }
  });
  /* ---------- six-stop camera tour ---------- */
  return {
    fov: 60,
    exposure: .95,
    shots: [
      {
        key: "Tea rows", title: "Tea rows in the morning mist",
        text: "This 1968 house sits among Minamikyushu tea rows, with mist drifting across the hills and a low stone wall.",
        eye: V(-0.35, 1.85, 18.6), look: V(0.25, 1.46, 8.8), hold: 3.4
      },
      {
        key: "Garden", title: "Walled garden and stone lantern",
        text: "Inside the repaired stone wall, clipped hedges frame a small garden with moss, stepping stones and a stone lantern.",
        eye: V(0.48, 1.68, 9.9), look: V(-1.65, 1.05, 6.35), hold: 3.2, travel: 4.7,
        via: [V(0.2, 1.72, 12.1)], lookVia: [V(0.0, 1.25, 10.2)]
      },
      {
        key: "Engawa", title: "Engawa under the deep eave",
        text: "Wide, weathered boards run under the deep tiled eave, a shaded seat between the shoji screens and the garden.",
        eye: V(3.3, 1.93, 3.45), look: V(-2.1, 1.14, 3.42), hold: 3.2, travel: 5.0,
        via: [V(0.75, 1.64, 6.75), V(1.35, 1.70, 4.95), V(2.75, 1.86, 4.32)],
        lookVia: [V(0.9, 1.0, 5.4), V(1.4, 1.12, 3.7)]
      },
      {
        key: "Living room", title: "Tatami living room and tea set",
        text: "Tatami mats, a low chabudai table and a black teapot set the scene for tea in this living room.",
        eye: V(0.50, 1.92, 2.15), look: V(2.58, 1.02, 0.22), hold: 3.3, travel: 4.1,
        via: [V(2.02, 1.94, 2.98), V(1.98, 1.93, 2.34)],
        lookVia: [V(1.75, 1.08, 1.95), V(2.3, 1.0, 1.05)]
      },
      {
        key: "Kitchen", title: "Kitchen and tea-field tools",
        text: "Dark counters and a tiled worktop sit under exposed beams, with a tea basket and straw hats ready for the fields.",
        eye: V(-1.9, 1.72, 1.75), look: V(-3.85, 1.1, -0.3), hold: 3.2, travel: 4.4,
        via: [V(-0.12, 1.9, 1.34), V(-1.0, 1.8, 1.55)],
        lookVia: [V(-1.3, 1.2, 0.7), V(-2.6, 1.12, 0.45)]
      },
      {
        key: "Bath", title: "Rebuilt cream-tile bath",
        text: "The rebuilt bath pairs cream tile with a wooden soaking tub, a low stool and a bucket, lit by soft morning light.",
        eye: V(0.62, 1.86, 0.28), look: V(0.15, 0.88, -3.0), hold: 3.4, travel: 5.6,
        via: [V(-1.25, 1.95, 0.38), V(-0.35, 1.92, 0.52), V(0.28, 1.9, 0.42)],
        lookVia: [V(-0.3, 1.25, -0.9), V(0.15, 1.05, -2.3)]
      }
    ]
  };
};
