window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["takayama"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, light and distant Takayama hills ---------- */
  sky("#8fb4d0", "#dbe2de", "#eee4cc", { fog: "#dfe4dd", fogNear: 30, fogFar: 115 });
  light.hemi("#dce8f3", "#6a5945", 0.54);
  light.dir("#ffe2b2", 2.1, -11, 12.5, -9.5, { tx: 0, ty: 1.2, tz: -1, size: 18, map: 1024 });
  const hillMat = mat("#5d7d5c", { map: textures.grass({ photo: "leaves", base: "#5d7d5c", dark: "#3f5b40", light: "#7e9c7a", rx: 10, ry: 6 }), roughness: .97 });
  sphere(30, hillMat, -18, 5, -54, { sx: 1.5, sy: .38, sz: .72, seg: 20, cast: false, receive: false });
  sphere(34, mat("#557456", { map: textures.grass({ photo: "leaves", base: "#557456", dark: "#3a543c", light: "#759576", rx: 10, ry: 6 }), roughness: .97 }), 8, 6, -62, { sx: 1.5, sy: .42, sz: .75, seg: 20, cast: false, receive: false });
  sphere(28, mat("#688765", { map: textures.grass({ photo: "leaves", base: "#688765", dark: "#4a664b", light: "#89a686", rx: 10, ry: 6 }), roughness: .97 }), 32, 4.5, -48, { sx: 1.35, sy: .35, sz: .7, seg: 20, cast: false, receive: false });

  /* ---------- procedural textures ---------- */
  const signTex = tex(256, 64, (g, w, h) => {
    g.fillStyle = "#2a1c13"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#c9a25c"; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "#e6c98c"; g.beginPath(); g.arc(34, 32, 15, 0, 7); g.fill();
    g.strokeStyle = "#2a1c13"; g.lineWidth = 4; g.beginPath(); g.moveTo(25, 37); g.lineTo(34, 23); g.lineTo(43, 37); g.stroke();
    g.fillStyle = "#f2e3c2";
    for (let i = 0; i < 3; i++) { g.fillRect(68 + i * 54, 20, 38, 7); g.fillRect(68 + i * 54, 38, 28, 5); }
    g.fillStyle = "#b23622"; g.fillRect(222, 39, 17, 17);
  }, { wrap: false });

  /* ---------- materials ---------- */
  const ET = .14;
  const extPlaster = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", seed: 7, rx: 2, ry: 2 }), roughness: .93 });
  const upPlaster = mat("#f2ecdf", { map: textures.plaster({ base: "#f2ecdf", seed: 15, rx: 2, ry: 1 }), roughness: .92 });
  const inPlaster = mat("#e7dfce", { map: textures.plaster({ base: "#e7dfce", seed: 12, rx: 1, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4c3525", { map: textures.wood({ base: "#4c3525", dark: "#2c1d14", light: "#6b4c35", planks: 4, rx: 2, ry: 2, seed: 4 }), roughness: .82 });
  const midWood = mat("#7d593b", { map: textures.wood({ base: "#7d593b", dark: "#593d27", light: "#9c7652", planks: 5, rx: 2, ry: 2, seed: 8 }), roughness: .78 });
  const shopFloor = mat("#ffffff", { map: textures.wood({ base: "#9c7a55", dark: "#765a3c", light: "#b89468", planks: 7, rx: 3, ry: 3, seed: 14 }), roughness: .72 });
  const deckWood = mat("#8b6745", { map: textures.wood({ base: "#8b6745", dark: "#65482f", light: "#aa8560", planks: 6, rx: 3, ry: 1, seed: 18 }), roughness: .8 });
  const ceilingMat = mat("#ffffff", { map: textures.wood({ base: "#a08463", dark: "#735c43", light: "#bfa27f", planks: 9, rx: 5, ry: 4, seed: 22 }), roughness: .86 });
  const upperTatami = mat("#ffffff", { map: textures.tatami({ base: "#b5ac7b", dark: "#7b744d", rx: 2, ry: 2 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b8af7e", dark: "#7c754d", rx: 2, ry: 3 }), roughness: .94 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b545c", dark: "#2b3238", light: "#737c86", rx: 4, ry: 3 }), roughness: .72 });
  const ridgeMat = mat("#343c44", { map: textures.tile({ photo: "kawara", base: "#343c44", dark: "#1f252b", light: "#4e575f", rx: 6, ry: 1 }), roughness: .6 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#928d81", dark: "#646057", light: "#b3aea2", rx: 2, ry: 2 }), roughness: .94 });
  const laneMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8c8a84", dark: "#66645f", light: "#b0ada5", rx: 9, ry: 2 }), roughness: .93 });
  const earthMat = mat("#ffffff", { map: textures.stone({ photo: "doma", base: "#8a775d", dark: "#66543f", light: "#ab9776", rx: 2, ry: 8 }), roughness: .96 });
  const kitchenFloorMat = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#d6cdbb", dark: "#a99d86", light: "#eae3d3", rx: 4, ry: 10 }), roughness: .68 });
  const mossMat = mat("#ffffff", { map: textures.grass({ photo: "moss", base: "#6f8a54", dark: "#4b663a", light: "#8ca56a", rx: 5, ry: 3 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ photo: "gravel", base: "#b7b1a4", dark: "#918b7e", light: "#d3cdc0", rx: 3, ry: 2 }), roughness: .96 });
  const bambooMat = mat("#a58b55", { map: textures.wood({ photo: "bamboo", base: "#a58b55", dark: "#7d6539", light: "#c2a873", rx: 1, ry: 3 }), roughness: .84 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efdf", frame: "#4d3524" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const upperPaper = mat("#f7f0df", { map: textures.plaster({ base: "#f7f0df", seed: 21, rx: 1, ry: 1 }), roughness: .92, emissive: "#ffeccb", emissiveIntensity: .18, side: "double" });
  const glassMat = mat("#cfe0e4", { transparent: true, opacity: .28, roughness: .14, side: "double", depthWrite: false });
  const frostedMat = mat("#e6efef", { transparent: true, opacity: .62, roughness: .34, emissive: "#e6f1f0", emissiveIntensity: .2, side: "double", depthWrite: false });
  const norenMat = mat("#2d4159", { map: textures.fabric({ base: "#2d4159", dark: "#1f2f43", light: "#405a78", rx: 2, ry: 2 }), roughness: .92, side: "double" });
  const whiteMat = mat("#f3f0e8", { map: textures.plaster({ base: "#f3f0e8", seed: 33, rx: 1, ry: 1 }), roughness: .52 });
  const steel = mat("#b4bbc0", { map: textures.stone({ photo: "metal", base: "#b4bbc0", dark: "#8a9196", light: "#d6dce0", rx: 1, ry: 1 }), roughness: .34, metalness: .62 });
  const ink = mat("#2b2d2f", { map: textures.stone({ photo: "metal", base: "#2b2d2f", dark: "#16181a", light: "#45484b", rx: 1, ry: 1 }), roughness: .55, metalness: .18 });
  const ceramic = mat("#445a52", { map: textures.stone({ photo: "stonefloor", base: "#445a52", dark: "#2d3e37", light: "#607b71", rx: 1, ry: 1 }), roughness: .32 });
  const ochre = mat("#b28a4f", { map: textures.fabric({ base: "#b28a4f", dark: "#866234", light: "#cfaa6f", rx: 2, ry: 2 }), roughness: .92 });
  const indigo = mat("#34465f", { map: textures.fabric({ base: "#34465f", dark: "#233044", light: "#4b6180", rx: 2, ry: 2 }), roughness: .92 });
  const lanternMat = mat("#ffe2b0", { map: textures.plaster({ base: "#ffe2b0", seed: 5, rx: 1, ry: 2 }), roughness: .62, emissive: "#ffb55a", emissiveIntensity: 1.05 });
  const signMat = mat("#ffffff", { map: signTex, roughness: .8, side: "double" });
  const fusumaMat = mat("#d9ccb5", { map: textures.plaster({ base: "#d9ccb5", seed: 41, rx: 1, ry: 1 }), roughness: .9, side: "double" });
  const scrollTex = tex(96, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "#ece3cd"); gr.addColorStop(.55, "#e2d7be"); gr.addColorStop(1, "#d6cab0");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? "rgba(255,250,238,.14)" : "rgba(110,96,74,.09)"; g.fillRect((i * 17) % w, (i * 29) % h, 1 + (i % 3) * 2, 1); }
    g.fillStyle = "#a89c80"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.fillStyle = "rgba(70,72,68,.18)";
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 108 + i * 7); g.quadraticCurveTo(30, 86 + i * 6, 52, 100 + i * 5); g.quadraticCurveTo(74, 112 + i * 4, w, 96 + i * 6); g.lineTo(w, 116 + i * 6); g.lineTo(0, 124 + i * 6); g.fill(); }
    g.fillStyle = "rgba(42,44,42,.7)";
    g.beginPath(); g.moveTo(8, 132); g.quadraticCurveTo(26, 96, 40, 112); g.quadraticCurveTo(54, 82, 66, 104); g.quadraticCurveTo(78, 90, 88, 128); g.lineTo(88, 132); g.lineTo(8, 132); g.fill();
    g.fillStyle = "rgba(40,42,40,.6)"; g.beginPath(); g.arc(30, 44, 9, 0, 7); g.fill();
    g.fillStyle = "#b23622"; g.fillRect(64, 34, 9, 9);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" });
  const leafTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#efe3cf"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      g.fillStyle = i % 2 ? "rgba(118,52,28,.5)" : "rgba(255,238,210,.6)";
      g.beginPath(); g.ellipse((i * 19) % w, (i * 29) % h, 2 + (i % 3), 1 + (i % 2), i * .7, 0, 7); g.fill();
    }
  }, { rx: 2, ry: 2 });
  const ironMat = mat("#3a3d3f", { map: textures.stone({ photo: "metal", base: "#3a3d3f", dark: "#202224", light: "#585c5f", rx: 1, ry: 1 }), roughness: .4, metalness: .42 });
  const drawerMat = mat("#6f523b", { map: textures.wood({ photo: "table", base: "#6f523b", dark: "#4b3524", light: "#8f7053", rx: 1, ry: 1 }), roughness: .7 });

  /* ---------- lane, gutters, neighbouring row houses ---------- */
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#778f5e", dark: "#566e43", light: "#96aa7c", rx: 18, ry: 18, seed: 3 }), roughness: .98 });
  plane(90, 90, grassMat, 0, -.07, -8, { rx: -Math.PI / 2, cast: false });
  plane(46, 5.4, laneMat, 0, -.02, -9.3, { rx: -Math.PI / 2, cast: false });
  box(46, .12, .26, stoneMat, 0, .015, -6.62, { cast: false });
  box(46, .12, .26, stoneMat, 0, .015, -11.98, { cast: false });
  box(46, .08, .32, stoneMat, 0, -.01, -6.86, { cast: false });
  /* opposite row across the lane (seen if you turn around) */
  function machiyaRow(x, z, w, h, face, roof, tint) {
    const tc = tint || "#4b3829";
    box(w, 1.65, 4.2, mat(tc, { map: textures.wood({ base: tc, dark: "#241a12", light: "#6e563f", planks: 5, rx: 3, ry: 1, seed: 9 }), roughness: .86 }), x, .82, z, { cast: false });
    box(w, h - 1.65, 3.9, face || extPlaster, x, 1.65 + (h - 1.65) / 2, z - .1, { cast: false });
    box(w + .5, .16, 2.5, roof, x, h + .45, z, { rx: .42, cast: false });
    box(w + .5, .16, 2.5, roof, x, h + .45, z, { rx: -.42, cast: false });
    box(w * .3, .8, .06, basic("#dfe7e4"), x - w * .18, h * .68, z + 2.0, { cast: false });
  }
  const oppZ = -14.4;
  const oppFaceA = mat("#e9e1d1", { map: textures.plaster({ base: "#e9e1d1", seed: 9, rx: 2, ry: 1 }), roughness: .93 });
  const oppFaceB = mat("#ece5d6", { map: textures.plaster({ base: "#ece5d6", seed: 19, rx: 2, ry: 1 }), roughness: .93 });
  machiyaRow(-10.5, oppZ, 5.6, 5.2, upPlaster, roofMat, "#4a3728");
  machiyaRow(-4.6, oppZ, 5.2, 5.8, oppFaceA, roofMat, "#554131");
  machiyaRow(1.1, oppZ, 5.4, 5.0, upPlaster, roofMat, "#423125");
  machiyaRow(6.9, oppZ, 5.6, 5.5, oppFaceB, roofMat, "#513d2c");
  machiyaRow(12.5, oppZ, 4.8, 5.1, upPlaster, roofMat, "#463426");
  /* attached neighbours on both sides of the row */
  box(5.4, 4.8, 9.0, extPlaster, -7.9, 2.4, -1.0, { cast: false });
  box(5.4, 2.05, .06, darkWood, -7.9, 1.0, -5.56, { cast: false });
  box(5.4, 2.05, .06, darkWood, -7.9, 1.0, 3.56, { cast: false });
  box(5.9, .16, 2.6, roofMat, -7.9, 5.55, -2.8, { rx: .4, cast: false });
  box(5.9, .16, 2.6, roofMat, -7.9, 5.55, .8, { rx: -.4, cast: false });
  box(5.8, 4.4, 8.8, mat("#ebe4d5", { map: textures.plaster({ base: "#ebe4d5", seed: 29, rx: 2, ry: 1 }), roughness: .93 }), 7.6, 2.2, .1, { cast: false });
  box(5.8, 2.0, .06, darkWood, 7.6, 1.0, -4.34, { cast: false });
  box(6.3, .16, 2.5, roofMat, 7.6, 5.15, -1.9, { rx: .4, cast: false });
  box(6.3, .16, 2.5, roofMat, 7.6, 5.15, 2.1, { rx: -.4, cast: false });
  box(1.1, .9, .07, basic("#d9e2df"), 6.9, 3.3, -4.37, { cast: false });
  box(1.3, 1.4, .06, darkWood, 8.6, 2.2, -4.37, { cast: false });
  box(2.6, .85, .07, shojiMat, -8.3, 2.95, -5.58, { cast: false });

  /* utility pole and wires along the lane */
  cyl(.11, .14, 7.0, 8, mat("#8d8a82", { map: textures.stone({ photo: "stonefloor", base: "#8d8a82", dark: "#6b6862", light: "#aaa79f", rx: 1, ry: 3 }), roughness: .95 }), 5.8, 3.5, -6.98, { cast: false });
  box(1.7, .08, .08, darkWood, 5.8, 6.15, -6.98, { cast: false });
  box(1.2, .07, .07, darkWood, 5.8, 5.75, -6.98, { cast: false });
  cyl(.012, .012, 32, 4, ink, 0, 6.2, -6.95, { rz: Math.PI / 2, cast: false });
  cyl(.012, .012, 32, 4, ink, 0, 5.78, -6.95, { rz: Math.PI / 2, cast: false });

  /* ---------- house shell: floors ---------- */
  box(7.0, .16, 10.6, stoneMat, 0, -.08, -1.0, { cast: false });
  box(2.42, .05, 5.32, shopFloor, -2.1, -.005, -3.45, { cast: false });
  box(2.42, .05, 4.84, tatamiMat, -2.1, -.005, 1.67, { cast: false });
  box(1.7, .05, 10.3, earthMat, .05, -.005, -1.0, { cast: false });
  box(2.35, .05, 6.3, kitchenFloorMat, 2.125, -.005, .95, { cast: false });
  box(2.35, .05, 3.9, shopFloor, 2.125, -.005, -4.15, { cast: false });
  box(2.42, .10, .78, deckWood, -2.1, .055, 4.56, { cast: false });
  box(2.7, .04, 3.35, mossMat, .05, -.005, 5.92, { cast: false });
  box(1.9, .03, 1.2, gravelMat, -1.85, .01, 5.2, { rx: -Math.PI / 2, cast: false });
  /* stepping stones through the passage and out to the garden */
  [[.05, -4.6], [.12, -3.1], [-.05, -1.6], [.1, .1], [.05, 1.7], [.02, 3.3], [.08, 4.5], [.32, 5.0], [-.05, 5.48], [.26, 5.98], [.62, 6.5], [.92, 7.02]].forEach(([sx, sz], i) => {
    box(.48, .035, .4, stoneMat, sx, .035, sz, { ry: (i % 3 - 1) * .14, cast: false });
  });

  /* ---------- ground-floor exterior walls ---------- */
  function wallX(x0, x1, z, y0, y1, t, m) {
    box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z);
  }
  function wallZ(z0, z1, x, y0, y1, t, m) {
    box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2);
  }
  /* front wall z = -6.2 with lattice bay, entrance and side window */
  wallX(-3.47, -3.05, -6.2, 0, 2.7, ET, extPlaster);
  wallX(-3.05, -1.05, -6.2, 0, .16, ET, extPlaster);
  wallX(-3.05, -1.05, -6.2, 2.3, 2.7, ET, extPlaster);
  wallX(-1.05, -.6, -6.2, 0, 2.7, ET, extPlaster);
  wallX(-.6, .8, -6.2, 2.2, 2.7, ET, extPlaster);
  wallX(.8, 1.15, -6.2, 0, 2.7, ET, extPlaster);
  wallX(1.15, 2.85, -6.2, 0, 1.05, ET, extPlaster);
  wallX(1.15, 2.85, -6.2, 2.15, 2.7, ET, extPlaster);
  wallX(2.85, 3.47, -6.2, 0, 2.7, ET, extPlaster);
  /* east wall x = 3.4 with kitchen window */
  wallZ(-6.2, .6, 3.4, 0, 2.7, ET, extPlaster);
  wallZ(.6, 1.9, 3.4, 0, 1.1, ET, extPlaster);
  wallZ(.6, 1.9, 3.4, 2.05, 2.7, ET, extPlaster);
  wallZ(1.9, 4.2, 3.4, 0, 2.7, ET, extPlaster);
  /* west wall x = -3.4 */
  wallZ(-6.2, 4.2, -3.4, 0, 2.7, ET, extPlaster);
  /* rear wall z = 4.2 with shoji opening, passage exit and kitchen glazing */
  wallX(-3.47, -3.25, 4.2, 0, 2.7, ET, extPlaster);
  wallX(-3.25, -.95, 4.2, 2.2, 2.7, ET, extPlaster);
  wallX(-.95, -.7, 4.2, 0, 2.7, ET, extPlaster);
  wallX(-.7, .85, 4.2, 2.3, 2.7, ET, extPlaster);
  wallX(.85, 1.15, 4.2, 0, 2.7, ET, extPlaster);
  wallX(1.15, 2.85, 4.2, 2.2, 2.7, ET, extPlaster);
  wallX(2.85, 3.47, 4.2, 0, 2.7, ET, extPlaster);

  /* dark timber skirt, corner posts and ground beam on the street front */
  box(6.9, .22, .05, darkWood, 0, .28, -6.3, { cast: false });
  [-3.38, -1.02, .82, 3.38].forEach(x => box(.17, 2.72, .18, darkWood, x, 1.36, -6.21));
  box(6.98, .16, .12, darkWood, 0, 2.64, -6.3);
  /* sliding timber lattice shopfront x -3.05..-1.05 */
  box(1.98, 1.03, .05, midWood, -2.05, .68, -6.18, { cast: false });
  plane(1.98, 1.12, shojiMat, -2.05, 1.72, -6.17, { cast: false });
  for (let x = -2.98; x <= -1.1; x += .145) box(.045, 2.04, .055, darkWood, x, 1.23, -6.25, { cast: false });
  [[.22, 2.06], [1.25, .06], [1.68, .06], [2.28, .07]].forEach(([y, h]) => box(2.08, h || .06, .08, darkWood, -2.05, y, -6.25, { cast: false }));
  box(.09, 2.12, .11, darkWood, -2.05, 1.24, -6.24, { cast: false });
  /* entrance frame, noren and hanging lantern */
  box(.1, 2.28, .15, darkWood, -.64, 1.14, -6.21);
  box(.1, 2.28, .15, darkWood, .84, 1.14, -6.21);
  box(1.58, .11, .16, darkWood, .1, 2.24, -6.21);
  box(1.5, .13, .55, stoneMat, .1, .035, -6.58, { cast: false });
  const norenPanels = [];
  cyl(.024, .024, 1.46, 8, darkWood, .1, 2.19, -6.29, { rz: Math.PI / 2, cast: false });
  [-.43, .1, .63].forEach((x, i) => {
    const p = box(.45, .64, .026, norenMat, x, 1.85, -6.29, { cast: false });
    p.userData.ph = i * .9;
    norenPanels.push(p);
  });
  box(.05, .05, .5, darkWood, -.92, 2.12, -6.48, { cast: false });
  cyl(.012, .012, .26, 6, ink, -.92, 2.0, -6.7, { cast: false });
  cyl(.15, .15, .42, 12, lanternMat, -.92, 1.65, -6.7, { cast: false });
  cyl(.17, .17, .04, 12, ink, -.92, 1.87, -6.7, { cast: false });
  cyl(.17, .17, .04, 12, ink, -.92, 1.43, -6.7, { cast: false });
  /* side lattice window on the right bay of the front */
  plane(1.66, 1.08, shojiMat, 2.0, 1.6, -6.17, { cast: false });
  for (let x = 1.23; x <= 2.8; x += .17) box(.04, 1.12, .05, darkWood, x, 1.6, -6.25, { cast: false });
  box(1.76, .08, .09, darkWood, 2.0, 1.06, -6.25, { cast: false });
  box(1.76, .08, .09, darkWood, 2.0, 2.14, -6.25, { cast: false });
  /* kitchen east window */
  plane(1.26, .92, frostedMat, 3.32, 1.58, 1.25, { ry: -Math.PI / 2, cast: false });
  box(.08, .07, 1.4, darkWood, 3.33, 1.11, 1.25, { cast: false });
  box(.08, .07, 1.4, darkWood, 3.33, 2.05, 1.25, { cast: false });
  box(.08, .98, .07, darkWood, 3.33, 1.58, .58, { cast: false });
  box(.08, .98, .07, darkWood, 3.33, 1.58, 1.92, { cast: false });
  box(.05, .9, .05, darkWood, 3.32, 1.58, 1.25, { cast: false });
  /* front bench, planters and small street details */
  rbox(1.25, .07, .4, .02, midWood, 2.15, .46, -6.82);
  box(.08, .42, .08, darkWood, 1.6, .23, -6.82);
  box(.08, .42, .08, darkWood, 2.7, .23, -6.82);
  box(1.1, .05, .05, darkWood, 2.15, .16, -6.82, { cast: false });
  box(.42, .045, .34, indigo, 2.15, .51, -6.82, { cast: false });
  [[-3.12, -6.85, .2], [3.12, -6.8, .24], [-1.32, -6.72, .14]].forEach(([px, pz, r]) => {
    cyl(r * .8, r, r * 1.35, 10, mat("#7a6654", { map: textures.plaster({ base: "#7a6654", seed: 51, rx: 1, ry: 1 }), roughness: .9 }), px, r * .68, pz);
    sphere(r * 1.55, mat("#4d7a49", { map: textures.grass({ photo: "leaves", base: "#4d7a49", dark: "#37603a", light: "#6b9a66", rx: 2, ry: 2 }), roughness: .95 }), px, r * 1.9 + r * .4, pz, { sy: .82, seg: 10 });
  });

  /* ---------- upper-floor walls, windows and roof ---------- */
  wallX(-3.47, -2.85, -6.2, 2.84, 4.85, ET, upPlaster);
  wallX(-2.85, -.95, -6.2, 2.84, 3.3, ET, upPlaster);
  wallX(-2.85, -.95, -6.2, 4.18, 4.85, ET, upPlaster);
  wallX(-.95, .55, -6.2, 2.84, 4.85, ET, upPlaster);
  wallX(.55, 2.25, -6.2, 2.84, 3.3, ET, upPlaster);
  wallX(.55, 2.25, -6.2, 4.18, 4.85, ET, upPlaster);
  wallX(2.25, 3.47, -6.2, 2.84, 4.85, ET, upPlaster);
  /* rear upper wall with two windows over the garden */
  wallX(-3.47, -2.85, 4.2, 2.84, 4.85, ET, upPlaster);
  wallX(-2.85, -.95, 4.2, 2.84, 3.3, ET, upPlaster);
  wallX(-2.85, -.95, 4.2, 4.16, 4.85, ET, upPlaster);
  wallX(-.95, .45, 4.2, 2.84, 4.85, ET, upPlaster);
  wallX(.45, 2.25, 4.2, 2.84, 3.08, ET, upPlaster);
  wallX(.45, 2.25, 4.2, 4.28, 4.85, ET, upPlaster);
  wallX(2.25, 3.47, 4.2, 2.84, 4.85, ET, upPlaster);
  wallZ(-6.2, 4.2, -3.4, 2.84, 4.85, ET, upPlaster);
  wallZ(-6.2, 4.2, 3.4, 2.84, 4.85, ET, upPlaster);
  /* upper timber frame: posts, horizontal beams and side beams */
  [-3.4, -1.0, .5, 3.4].forEach(x => box(.16, 2.03, .18, darkWood, x, 3.84, -6.21));
  box(6.96, .13, .1, darkWood, 0, 3.24, -6.28);
  box(6.96, .14, .1, darkWood, 0, 4.82, -6.28);
  [-3.49, 3.49].forEach(x => {
    box(.08, .14, 10.4, darkWood, x, 3.24, -1.0, { cast: false });
    box(.08, .14, 10.4, darkWood, x, 4.82, -1.0, { cast: false });
    [-5.6, -1.0, 3.6].forEach(z => box(.16, 2.03, .18, darkWood, x, 3.84, z, { cast: false }));
  });
  /* upper front windows: paper glow and fine lattice */
  plane(1.86, .86, upperPaper, -1.9, 3.74, -6.17, { cast: false });
  plane(1.66, .86, upperPaper, 1.4, 3.74, -6.17, { cast: false });
  for (let x = -2.8; x <= -1.05; x += .15) box(.035, .9, .05, darkWood, x, 3.74, -6.25, { cast: false });
  for (let x = .62; x <= 2.2; x += .15) box(.035, .9, .05, darkWood, x, 3.74, -6.25, { cast: false });
  [[-1.9, 1.9], [1.4, 1.7]].forEach(([cx, w]) => {
    box(w, .07, .08, darkWood, cx, 3.3, -6.25, { cast: false });
    box(w, .07, .08, darkWood, cx, 4.18, -6.25, { cast: false });
    box(.07, .96, .08, darkWood, cx - w / 2, 3.74, -6.25, { cast: false });
    box(.07, .96, .08, darkWood, cx + w / 2, 3.74, -6.25, { cast: false });
  });
  /* upper rear windows over the courtyard */
  plane(1.86, .82, shojiMat, -1.9, 3.73, 4.13, { cast: false });
  plane(1.76, 1.16, glassMat, 1.35, 3.68, 4.13, { cast: false });
  [-2.85, -1.9, -.95, .45, 1.35, 2.25].forEach(x => box(.08, 1.2, .1, darkWood, x, 3.68, 4.16, { cast: false }));
  box(1.9, .08, .1, darkWood, -1.9, 3.31, 4.16, { cast: false });
  box(1.9, .08, .1, darkWood, -1.9, 4.16, 4.16, { cast: false });
  box(1.84, .08, .1, darkWood, 1.35, 3.1, 4.16, { cast: false });
  box(1.84, .08, .1, darkWood, 1.35, 4.26, 4.16, { cast: false });
  box(1.82, .05, .08, darkWood, 1.35, 3.68, 4.16, { cast: false });
  /* signboard high on the street facade */
  plane(2.25, .5, signMat, -.45, 4.46, -6.3, { ry: Math.PI, cast: false });
  box(2.33, .58, .05, darkWood, -.45, 4.46, -6.33, { cast: false });
  /* gable roof: two tiled slopes, ridge and eave fascias */
  box(8.2, .16, 6.52, roofMat, 0, 5.825, 2.075, { rx: .307 });
  box(8.2, .16, 6.52, roofMat, 0, 5.825, -4.075, { rx: -.307 });
  cyl(.16, .16, 8.3, 10, ridgeMat, 0, 6.85, -1.0, { rz: Math.PI / 2 });
  [-4.05, -2.05, -.05, 1.95, 4.05].forEach(x => cyl(.09, .09, .6, 8, ridgeMat, x, 6.9, -1.0, { rz: Math.PI / 2, cast: false }));
  box(8.2, .15, .12, darkWood, 0, 4.9, 5.13);
  box(8.2, .15, .12, darkWood, 0, 4.9, -7.13);
  /* eave rafters, gutters and downpipes */
  for (let x = -3.9; x <= 3.91; x += .52) {
    box(.06, .07, .46, darkWood, x, 5.02, 4.98, { cast: false });
    box(.06, .07, .46, darkWood, x, 5.02, -6.98, { cast: false });
  }
  box(8.24, .09, .14, ink, 0, 4.9, 5.27, { cast: false });
  box(8.24, .09, .14, ink, 0, 4.9, -7.29, { cast: false });
  [[-4.06, 5.27], [4.06, 5.27], [-4.06, -7.29], [4.06, -7.29]].forEach(([x, z]) => box(.08, 4.86, .08, ink, x, 2.46, z, { cast: false }));
  const gableShape = new T.Shape();
  gableShape.moveTo(-5.2, 0); gableShape.lineTo(5.2, 0); gableShape.lineTo(0, 1.86); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  [-3.47, 3.47].forEach(x => {
    const g = new T.Mesh(gableGeo, mat("#f2ecdf", { side: "double", map: textures.plaster({ base: "#f2ecdf", seed: 18, rx: 2, ry: 1 }), roughness: .92 }));
    g.position.set(x, 4.85, -1.0); g.rotation.y = Math.PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
  });

  /* ---------- interior partitions and beams ---------- */
  /* shop / tatami partition at z = -0.8 with a wide opening and parked fusuma */
  box(1.0, 2.62, .12, inPlaster, -2.86, 1.31, -.8, { cast: false });
  box(.32, 2.62, .12, inPlaster, -1.06, 1.31, -.8, { cast: false });
  box(1.14, .6, .12, inPlaster, -1.79, 2.32, -.8, { cast: false });
  box(1.42, .13, .16, darkWood, -1.84, 2.02, -.8, { cast: false });
  box(.5, 1.94, .045, fusumaMat, -2.62, 1.0, -.77, { cast: false });
  box(.5, 1.94, .045, fusumaMat, -.98, 1.0, -.77, { cast: false });
  /* tatami room partition along the passage x = -0.85 with a wide opening */
  box(.12, 2.62, 1.7, inPlaster, -.85, 1.31, .05, { cast: false });
  box(.12, 2.62, 1.7, inPlaster, -.85, 1.31, 3.35, { cast: false });
  box(.12, .62, 1.62, inPlaster, -.85, 2.33, 1.7, { cast: false });
  box(.16, .13, 1.78, darkWood, -.85, 2.02, 1.7, { cast: false });
  box(.14, 2.1, .13, darkWood, -.85, 1.05, .9, { cast: false });
  box(.14, 2.1, .13, darkWood, -.85, 1.05, 2.5, { cast: false });
  plane(.64, 1.98, shojiMat, -.86, 1.02, .5, { ry: Math.PI / 2, cast: false });
  plane(.64, 1.98, shojiMat, -.86, 1.02, 2.9, { ry: Math.PI / 2, cast: false });
  /* front edge of the shop toward the passage: short wall and counter */
  box(.12, 2.62, 1.3, inPlaster, -.85, 1.31, -5.55, { cast: false });
  /* passage / stair partition x = 0.95 */
  box(.12, 2.62, 4.0, inPlaster, .95, 1.31, -4.2, { cast: false });
  box(.12, 2.62, 2.0, inPlaster, .95, 1.31, -1.2, { cast: false });
  box(.12, 2.62, 1.8, inPlaster, .95, 1.31, 3.3, { cast: false });
  box(.12, .62, 2.4, inPlaster, .95, 2.33, 1.2, { cast: false });
  box(.16, .13, 2.56, darkWood, .95, 2.02, 1.2, { cast: false });
  box(.14, 2.1, .13, darkWood, .95, 1.05, .02, { cast: false });
  box(.14, 2.1, .13, darkWood, .95, 1.05, 2.38, { cast: false });
  /* sliding door on the stair partition, seen from the passage */
  plane(.92, 1.95, shojiMat, .94, 1.02, -4.75, { ry: -Math.PI / 2, cast: false });
  /* ground ceiling and heavy exposed beams */
  box(6.86, .06, 10.46, ceilingMat, 0, 2.63, -1.0, { cast: false });
  [-5.2, -3.4, -1.6, .2, 2.0, 3.8].forEach(z => box(6.82, .16, .16, darkWood, 0, 2.5, z, { cast: false }));
  [-2.4, -.85, .05, .95, 2.4].forEach(x => box(.15, .14, 10.3, darkWood, x, 2.53, -1.0, { cast: false }));
  /* upper floor slab with a stairwell opening at x 2.2..3.4, z -5.5..-2.3 */
  box(5.6, .16, 10.4, ceilingMat, -.6, 2.76, -1.0);
  box(1.2, .16, .7, ceilingMat, 2.8, 2.76, -5.85);
  box(1.2, .16, 6.5, ceilingMat, 2.8, 2.76, .95);
  box(5.3, .02, 10.1, upperTatami, -.65, 2.86, -1.0, { cast: false });
  box(1.06, .02, 6.3, shopFloor, 2.74, 2.86, .95, { cast: false });
  box(6.86, .06, 10.46, ceilingMat, 0, 4.81, -1.0, { cast: false });
  [-5.0, -3.0, -1.0, 1.0, 3.0].forEach(z => box(6.8, .13, .14, darkWood, 0, 4.68, z, { cast: false }));
  [-2.2, 0, 2.2].forEach(x => box(.14, .12, 10.2, darkWood, x, 4.7, -1.0, { cast: false }));
  /* stair railing on the upper floor */
  [-5.35, -4.35, -3.35, -2.45].forEach(z => box(.05, .76, .05, darkWood, 2.21, 3.23, z, { cast: false }));
  box(.06, .06, 3.02, darkWood, 2.21, 3.6, -3.9, { cast: false });

  /* ---------- shop room (front left) ---------- */
  const chestWood = mat("#5a402d", { map: textures.wood({ base: "#5a402d", dark: "#3b281b", light: "#7a5a3e", planks: 2, rx: 1, ry: 1, seed: 12 }), roughness: .77 });
  box(.42, .07, 3.2, darkWood, -3.12, .82, -3.45, { cast: false });
  box(.42, .07, 3.2, darkWood, -3.12, 1.34, -3.45, { cast: false });
  box(.42, .07, 3.2, darkWood, -3.12, 1.86, -3.45, { cast: false });
  [-4.9, -3.45, -2.0].forEach(z => box(.08, 2.1, .08, darkWood, -3.28, 1.05, z, { cast: false }));
  const shelfItems = [
    [-3.12, .92, -4.5, .11, .2, "#3d5a58"], [-3.1, .92, -4.15, .15, .17, "#a7643c"], [-3.12, .92, -3.55, .13, .24, "#ece4d3"],
    [-3.14, 1.44, -4.3, .12, .18, "#c8b68f"], [-3.12, 1.44, -3.8, .17, .14, "#4b5d7b"], [-3.1, 1.46, -2.6, .1, .27, "#7b3d2e"],
    [-3.12, 1.95, -4.2, .18, .15, "#d8c9ab"], [-3.14, 1.95, -3.2, .12, .22, "#3f5046"], [-3.12, 1.96, -2.25, .16, .18, "#b2854f"]
  ];
  shelfItems.forEach(([x, y, z, r, h, c], i) => {
    const sm = mat(c, { map: i % 2 ? textures.plaster({ base: c, seed: 12 + i, rx: 1, ry: 1 }) : textures.stone({ photo: "stonefloor", base: c, dark: "#2e2e2b", light: "#e9e4d8", rx: 1, ry: 1 }), roughness: i % 3 === 0 ? .42 : .62 });
    if (i % 3 === 0) cyl(r, r, h, 10, sm, x, y, z);
    else rbox(r * 1.6, h, r * 1.3, .02, sm, x, y, z);
  });
  rbox(.6, .92, 2.7, .035, chestWood, -1.18, .48, -2.42);
  rbox(.66, .06, 2.78, .02, midWood, -1.18, .97, -2.42);
  cyl(.1, .13, .2, 12, ceramic, -1.12, 1.1, -3.25);
  rbox(.38, .13, .28, .02, mat("#dfd3bb", { map: textures.plaster({ base: "#dfd3bb", seed: 43, rx: 1, ry: 1 }), roughness: .7 }), -1.2, 1.065, -2.2, { ry: .18 });
  rbox(.36, .24, .12, .02, mat("#b04131", { map: textures.fabric({ base: "#b04131", dark: "#832c20", light: "#cf5a48", rx: 1, ry: 1 }), roughness: .75 }), -1.22, 1.12, -1.55, { ry: -.15 });
  plane(.72, 1.32, scrollMat, -3.32, 1.68, -3.4, { ry: Math.PI / 2, cast: false });
  box(.05, .05, .82, darkWood, -3.31, 2.35, -3.4, { cast: false });
  /* low bench near the shopfront */
  box(1.05, .07, .42, midWood, -2.55, .44, -5.45);
  box(.09, .42, .09, darkWood, -3.0, .22, -5.45);
  box(.09, .42, .09, darkWood, -2.1, .22, -5.45);

  /* ---------- tatami back room (left rear) ---------- */
  const lowTable = mat("#3b2a20", { map: textures.wood({ base: "#3b2a20", dark: "#241810", light: "#5a4030", planks: 2, rx: 1, ry: 1, seed: 6 }), roughness: .58 });
  rbox(1.15, .065, .72, .02, lowTable, -2.0, .35, 1.62);
  [[-2.46, 1.34], [-1.54, 1.34], [-2.46, 1.9], [-1.54, 1.9]].forEach(([x, z]) => rbox(.075, .33, .075, .015, lowTable, x, .18, z));
  cyl(.085, .11, .15, 12, ironMat, -1.93, .455, 1.58);
  cyl(.025, .025, .12, 8, ironMat, -1.78, .47, 1.66, { rz: -.8 });
  [-2.25, -1.72].forEach(x => cyl(.035, .03, .055, 10, mat("#dfd4bd", { map: textures.plaster({ base: "#dfd4bd", seed: 46, rx: 1, ry: 1 }), roughness: .4 }), x, .412, 1.84));
  rbox(.52, .075, .52, .025, indigo, -2.02, .055, .88);
  rbox(.52, .075, .52, .025, ochre, -1.62, .055, 2.38);
  /* tokonoma alcove, scroll and flower vase on the west wall */
  box(.5, .14, 1.55, darkWood, -3.14, .07, 2.75, { cast: false });
  plane(.6, 1.28, scrollMat, -3.32, 1.58, 2.75, { ry: Math.PI / 2, cast: false });
  box(.06, .06, .72, darkWood, -3.31, 2.24, 2.75, { cast: false });
  cyl(.085, .12, .3, 12, mat("#3e5150", { map: textures.stone({ photo: "stonefloor", base: "#3e5150", dark: "#293b39", light: "#567270", rx: 1, ry: 1 }), roughness: .38 }), -3.14, .3, 3.22);
  sphere(.16, mat("#8a5148", { map: textures.grass({ photo: "leaves", base: "#8a5148", dark: "#6a3a32", light: "#a86a5e", rx: 1, ry: 1 }), roughness: .8 }), -3.14, .64, 3.22, { sy: .8, seg: 10 });
  /* tansu chest against the shop partition */
  rbox(1.15, .96, .44, .03, chestWood, -1.72, .5, -.49);
  box(1.2, .045, .48, darkWood, -1.72, 1.0, -.49);
  [[-2.15, .3], [-1.72, .3], [-1.29, .3], [-2.15, .68], [-1.72, .68], [-1.29, .68]].forEach(([x, y]) => {
    box(.38, .29, .02, drawerMat, x, y, -.255, { cast: false });
    box(.09, .025, .03, ink, x, y, -.236, { cast: false });
  });
  /* shoji panels opening to the garden: two left panels stay closed, centre slid open */
  plane(.66, 2.1, shojiMat, -2.93, 1.07, 4.13, { cast: false });
  plane(.66, 2.1, shojiMat, -2.27, 1.07, 4.13, { cast: false });
  box(2.32, .08, .12, darkWood, -2.1, 2.17, 4.15, { cast: false });
  box(.07, 2.14, .12, darkWood, -3.26, 1.07, 4.15, { cast: false });
  box(.07, 2.14, .12, darkWood, -.94, 1.07, 4.15, { cast: false });
  box(2.3, .05, .14, darkWood, -2.1, .025, 4.15, { cast: false });

  /* ---------- kitchen (right rear) ---------- */
  const cabinet = mat("#e3dccb", { map: textures.plaster({ base: "#e3dccb", seed: 36, rx: 2, ry: 1 }), roughness: .5 });
  const cabinetLight = mat("#ede6d6", { map: textures.plaster({ base: "#ede6d6", seed: 37, rx: 2, ry: 1 }), roughness: .46 });
  const counterTop = mat("#cfc9bc", { map: textures.stone({ photo: "stonefloor", base: "#cfc9bc", dark: "#a39e93", light: "#e6e1d6", rx: 2, ry: 1 }), roughness: .48 });
  const backsplash = mat("#ffffff", { map: textures.plaster({ base: "#e9e5da", seed: 27, rx: 3, ry: 1 }), roughness: .58 });
  rbox(.6, .86, 4.4, .025, cabinet, 3.03, .45, 1.1);
  rbox(.66, .055, 4.46, .02, counterTop, 3.03, .94, 1.1);
  box(.035, .5, 4.4, backsplash, 3.32, 1.22, 1.1, { cast: false });
  rbox(.34, .6, 1.35, .02, cabinetLight, 3.24, 1.92, -.35);
  rbox(.34, .6, 1.05, .02, cabinetLight, 3.24, 1.92, 2.95);
  [[-.68, .62], [-.02, .56], [2.68, .5], [3.22, .46]].forEach(([z, w]) => box(.03, .54, w, cabinetLight, 3.05, 1.92, z, { cast: false }));
  [-.68, -.02, 2.68, 3.22].forEach(z => box(.025, .025, .16, steel, 3.04, 1.74, z + .22, { cast: false }));
  /* cabinet door seams and handles */
  [-.65, -.05, .55, 1.15, 1.75, 2.35, 2.95].forEach(z => box(.02, .78, .03, mat("#b9b09d", { map: textures.plaster({ base: "#b9b09d", seed: 44, rx: 1, ry: 1 }), roughness: .6 }), 2.71, .47, z, { cast: false }));
  for (let z = -.8; z <= 3.0; z += .67) box(.03, .025, .22, steel, 2.7, .72, z, { cast: false });
  /* sink, faucet, cooktop, hood */
  box(.4, .035, .62, steel, 3.02, .975, .16, { cast: false });
  box(.32, .02, .5, mat("#777f84", { map: textures.stone({ photo: "metal", base: "#777f84", dark: "#555c61", light: "#9ba4aa", rx: 1, ry: 1 }), roughness: .35, metalness: .5 }), 3.02, .995, .16, { cast: false });
  cyl(.018, .018, .3, 8, steel, 3.16, 1.12, .16);
  box(.025, .025, .2, steel, 3.1, 1.26, .1, { cast: false });
  box(.42, .025, .6, ink, 3.02, .985, 1.56, { cast: false });
  cyl(.105, .105, .018, 16, ink, 3.02, 1.0, 1.4);
  cyl(.105, .105, .018, 16, ink, 3.02, 1.0, 1.74);
  box(.5, .14, .78, steel, 3.08, 2.04, 1.56, { cast: false });
  box(.32, .46, .32, steel, 3.16, 1.78, 1.56, { cast: false });
  /* kettle, board, bowls and jars */
  cyl(.11, .14, .16, 12, ironMat, 3.0, 1.09, 1.4);
  cyl(.02, .025, .13, 6, ironMat, 3.13, 1.16, 1.4, { rz: -.9 });
  rbox(.34, .035, .48, .015, midWood, 2.95, .985, 2.55, { ry: .12 });
  cyl(.07, .06, .06, 10, whiteMat, 2.9, 1.03, 2.55);
  cyl(.055, .05, .09, 10, ceramic, 2.88, 1.04, 2.2);
  cyl(.075, .075, .18, 10, mat("#b8c3b1", { map: textures.stone({ photo: "stonefloor", base: "#b8c3b1", dark: "#8d9787", light: "#d4dccd", rx: 1, ry: 1 }), roughness: .35 }), 2.96, 1.05, 3.1);
  /* fridge near the passage entrance */
  rbox(.72, 1.7, .68, .05, whiteMat, 2.93, .87, -1.78);
  rbox(.66, 1.06, .04, .015, whiteMat, 2.93, 1.2, -1.425, { cast: false });
  rbox(.66, .58, .04, .015, whiteMat, 2.93, .36, -1.425, { cast: false });
  box(.5, .025, .04, steel, 2.93, 1.04, -1.39, { cast: false });
  box(.5, .025, .04, steel, 2.93, .48, -1.39, { cast: false });
  /* small shelf on the passage side of the kitchen wall */
  box(.26, .05, 1.15, midWood, 1.12, 1.62, 3.2, { cast: false });
  [2.8, 3.12, 3.44].forEach((z, i) => cyl(.07, .07, .2 + (i % 2) * .06, 10, mat(i ? "#b98548" : "#7d8f7c", { map: textures.stone({ photo: "stonefloor", base: i ? "#b98548" : "#7d8f7c", dark: "#5d4a32", light: "#d9c9a8", rx: 1, ry: 1 }), roughness: .5 }), 1.13, 1.78 + (i % 2) * .03, z));
  /* glass door to the garden */
  plane(1.58, 2.05, glassMat, 2.02, 1.12, 4.14, { cast: false });
  [1.18, 2.02, 2.82].forEach(x => box(.09, 2.16, .12, darkWood, x, 1.1, 4.15, { cast: false }));
  box(1.72, .09, .12, darkWood, 2.0, 2.18, 4.15, { cast: false });
  box(1.7, .7, .04, midWood, 2.0, .42, 4.17, { cast: false });
  box(.06, .06, .3, steel, 2.5, 1.05, 4.08, { cast: false });

  /* ---------- stairs (right front) and upper room ---------- */
  for (let i = 0; i < 10; i++) {
    box(.92, .07, .34, shopFloor, 2.8, .13 + i * .28, -2.55 - i * .31);
  }
  box(.07, .07, 3.85, darkWood, 2.3, 1.6, -4.05, { rx: .73, cast: false });
  [-2.5, -3.9, -5.4].forEach((z, i) => box(.055, .95 + i * .2, .055, darkWood, 2.3, .55 + i * 1.05, z, { cast: false }));
  box(.9, .68, .4, chestWood, 2.78, .34, -5.88);
  /* upper room furniture: low table, cushions, tansu, folded bedding, lamp */
  box(1.02, .06, .66, lowTable, -1.1, 3.16, 0);
  [[-1.52, .31], [-.68, .31], [-1.52, -.31], [-.68, -.31]].forEach(([dx, dz]) => box(.65, .04, .05, lowTable, -1.1 + dx, 3.11, dz, { cast: false }));
  [[-1.52, .31], [-.68, .31], [-1.52, -.31], [-.68, -.31]].forEach(([dx, dz]) => box(.06, .3, .06, lowTable, -1.1 + dx, 2.98, dz, { cast: false }));
  rbox(.52, .075, .52, .02, indigo, -1.1, 2.9, .66);
  rbox(.52, .075, .52, .02, ochre, -1.1, 2.9, -.66);
  cyl(.08, .105, .14, 12, ironMat, -1.0, 3.26, 0);
  [0.16, 0.28].forEach(dx => cyl(.032, .028, .05, 10, whiteMat, -1.0 + dx, 3.225, .14));
  rbox(1.35, .98, .46, .035, chestWood, -2.86, 3.35, 1.3);
  box(1.39, .045, .5, darkWood, -2.86, 3.85, 1.3);
  [[-3.3, 3.18], [-2.86, 3.18], [-2.42, 3.18], [-3.3, 3.55], [-2.86, 3.55], [-2.42, 3.55]].forEach(([x, y]) => {
    box(.4, .32, .02, drawerMat, x, y, 1.06, { cast: false });
    box(.09, .025, .03, ink, x, y, 1.04, { cast: false });
  });
  rbox(.78, .26, .62, .06, mat("#d8d2c4", { map: textures.fabric({ base: "#d8d2c4", dark: "#b3ac9e", light: "#eee9dd", rx: 2, ry: 2 }), roughness: .95 }), 1.2, 3.01, 2.9);
  rbox(.7, .2, .56, .05, indigo, 1.2, 3.24, 2.9);
  plane(.62, 1.25, scrollMat, -3.32, 3.86, -.4, { ry: Math.PI / 2, cast: false });
  cyl(.075, .1, .28, 12, ceramic, -2.45, 3.0, -1.4);
  /* upper staircase landing rail gap and a small reading lamp */
  box(.05, 1.35, .05, darkWood, 2.18, 3.52, -5.5, { cast: false });
  box(.26, .05, .26, midWood, 1.9, 2.93, -1.95, { cast: false });
  cyl(.08, .13, .22, 12, mat("#efe4c8", { map: textures.plaster({ base: "#efe4c8", seed: 48, rx: 1, ry: 1 }), roughness: .65, emissive: "#ffe1a8", emissiveIntensity: .35 }), 1.9, 3.08, -1.95);

  /* ---------- courtyard garden, engawa and kura storehouse ---------- */
  box(7.3, .09, .16, stoneMat, 0, .055, 4.9, { cast: false });
  [-3.15, -.98].forEach(x => {
    cyl(.06, .07, 1.85, 8, darkWood, x, 1.0, 4.9);
    box(.24, .1, .24, stoneMat, x, .07, 4.9, { cast: false });
  });
  box(2.45, .08, .12, darkWood, -2.07, 1.9, 4.9);
  /* moss garden stepping stones, maple, lantern and basin */
  const mapleTrunk = mat("#5c4432", { map: textures.wood({ photo: "bark", base: "#5c4432", dark: "#3a2a1e", light: "#7d6049", rx: 1, ry: 2 }), roughness: .9 });
  cyl(.14, .2, 2.3, 8, mapleTrunk, -2.15, 1.15, 6.2);
  [[.55, 1.9, 2.0, -.5], [-.45, 2.15, 1.7, .55], [.15, 2.35, 1.5, 2.4]].forEach(([dx, h, len, rz]) => {
    cyl(.045, .075, len, 6, mapleTrunk, -2.15 + dx * .7, h, 6.2 + dx * .25, { rz, ry: dx * 2 });
  });
  const mapleCols = ["#c34f2d", "#d97933", "#a63c26", "#df9a43", "#b94a2b"];
  const mapleClusters = [];
  [[-2.65, 2.85, 5.85, .62], [-1.65, 3.0, 6.05, .7], [-2.25, 3.4, 6.35, .58], [-1.55, 2.55, 6.5, .48], [-2.95, 2.45, 6.45, .45]].forEach(([x, y, z, r], i) => {
    const m = sphere(r, mat(mapleCols[i % mapleCols.length], { map: leafTex, roughness: .92 }), x, y, z, { sx: 1.15, sy: .8, sz: 1.0, seg: 10 });
    m.userData = { x, y, z, ph: i * 1.2 };
    mapleClusters.push(m);
  });
  /* stone lantern */
  cyl(.22, .28, .24, 8, stoneMat, -1.25, .12, 5.75);
  cyl(.095, .12, .78, 8, stoneMat, -1.25, .63, 5.75);
  box(.38, .08, .38, stoneMat, -1.25, 1.06, 5.75, { cast: false });
  [[-.145, -.145], [.145, -.145], [-.145, .145], [.145, .145]].forEach(([dx, dz]) => box(.05, .28, .05, stoneMat, -1.25 + dx, 1.24, 5.75 + dz, { cast: false }));
  box(.2, .24, .2, mat("#f0e3c0", { map: textures.plaster({ base: "#f0e3c0", seed: 49, rx: 1, ry: 1 }), roughness: .6, emissive: "#ffd899", emissiveIntensity: .35 }), -1.25, 1.24, 5.75, { cast: false });
  cyl(.04, .38, .22, 4, stoneMat, -1.25, 1.47, 5.75, { ry: Math.PI / 4 });
  sphere(.065, stoneMat, -1.25, 1.62, 5.75, { seg: 8 });
  /* mossy garden rocks and kura door step */
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8e9284", dark: "#5d6657", light: "#b4b8a7", rx: 2, ry: 2 }), roughness: .95 });
  [[-2.75, .12, 5.35, .3], [-.35, .1, 5.65, .24], [.75, .12, 6.3, .32], [2.75, .1, 6.05, .27]].forEach(([x, y, z, r]) => sphere(r, rockMat, x, y + r * .35, z, { sx: 1.2, sy: .7, sz: 1.0, seg: 8 }));
  box(.95, .12, .28, stoneMat, 1.2, .07, 7.8, { cast: false });
  /* tsukubai stone basin and bamboo spout */
  cyl(.34, .4, .32, 12, stoneMat, 2.05, .16, 5.5);
  cyl(.25, .25, .028, 14, mat("#5e8084", { map: textures.water({ base: "#5e8084", light: "#c2e0e2", dark: "#3a5a5e", rx: 2, ry: 2 }), roughness: .2, metalness: .2 }), 2.05, .335, 5.5, { cast: false });
  cyl(.028, .032, 1.15, 8, bambooMat, 1.72, .82, 5.5, { rz: -.85 });
  cyl(.065, .075, .46, 8, bambooMat, 1.48, .23, 5.5);
  /* bamboo fence around the garden */
  for (let x = -3.4; x <= 3.4; x += .42) cyl(.04, .045, 1.45, 8, bambooMat, x, .72, 7.65, { cast: false });
  [4.4, 5.2, 6.0, 6.8, 7.5].forEach(z => {
    cyl(.04, .045, 1.3, 8, bambooMat, -3.42, .65, z, { cast: false });
    cyl(.04, .045, 1.3, 8, bambooMat, 3.42, .65, z, { cast: false });
  });
  [.42, .86, 1.3].forEach(y => {
    box(6.95, .055, .055, bambooMat, 0, y, 7.65, { cast: false });
    box(.055, .055, 3.3, bambooMat, -3.42, y, 6.0, { cast: false });
    box(.055, .055, 3.3, bambooMat, 3.42, y, 6.0, { cast: false });
  });
  /* kura storehouse behind the fence */
  box(2.7, .52, 2.3, midWood, 1.2, .26, 9.1, { cast: false });
  box(2.6, 2.05, 2.2, extPlaster, 1.2, 1.52, 9.1);
  box(2.76, .16, 1.62, roofMat, 1.2, 3.02, 8.48, { rx: .42 });
  box(2.76, .16, 1.62, roofMat, 1.2, 3.02, 9.72, { rx: -.42 });
  box(2.84, .13, .24, ridgeMat, 1.2, 3.38, 9.1, { cast: false });
  box(.82, 1.55, .07, darkWood, 1.2, 1.48, 7.98, { cast: false });
  box(.72, 1.4, .03, mat("#5a4938", { map: textures.wood({ base: "#5a4938", dark: "#3a2e22", light: "#7c6a56", planks: 4, rx: 1, ry: 2, seed: 52 }), roughness: .84 }), 1.2, 1.48, 7.94, { cast: false });
  box(.42, .42, .06, shojiMat, 2.05, 2.1, 7.98, { cast: false });
  /* potted plants on the engawa edge and near the path */
  [[-3.02, 4.72, .17], [-.62, 4.95, .13], [1.25, 4.7, .15], [3.0, 5.1, .19]].forEach(([px, pz, r], i) => {
    cyl(r * .8, r, r * 1.4, 10, mat(i % 2 ? "#7b6752" : "#4c5b63", { map: textures.plaster({ base: i % 2 ? "#7b6752" : "#4c5b63", seed: 53 + i, rx: 1, ry: 1 }), roughness: .85 }), px, r * .7, pz);
    sphere(r * 1.7, mat(i % 2 ? "#527d4d" : "#61895a", { map: textures.grass({ photo: "leaves", base: i % 2 ? "#527d4d" : "#61895a", dark: "#3a5c38", light: "#7da374", rx: 2, ry: 2 }), roughness: .94 }), px, r * 2.15 + r * .4, pz, { sy: .85, seg: 10 });
  });

  /* ---------- interior lights ---------- */
  const lanternLight = light.point("#ffc98c", 0.6, -.92, 1.85, -6.95, { distance: 6.5, decay: 1.4 });
  const kitchenLight = light.point("#ffe2b7", 0.6, 1.55, 2.15, 0.9, { distance: 8, decay: 1.35 });
  const tatamiLight = light.point("#ffdca8", 0.5, -1.9, 2.15, 1.75, { distance: 6.5, decay: 1.4 });
  const upperLight = light.point("#ffe0b0", 0.5, -.8, 4.25, -.6, { distance: 7.5, decay: 1.4 });

  /* ---------- light motion: noren, maple leaves and lantern ---------- */
  ctx.onFrame(now => {
    const t = now * .001;
    lanternLight.intensity = .6;
    lanternMat.emissiveIntensity = 1.05;
    if (reduceMotion) return;
    norenPanels.forEach((p, i) => { p.rotation.x = Math.sin(t * 1.35 + p.userData.ph) * .05; });
    mapleClusters.forEach(c => {
      const d = c.userData;
      c.position.x = d.x + Math.sin(t * .72 + d.ph) * .035;
      c.position.y = d.y + Math.sin(t * .58 + d.ph * 1.3) * .022;
    });
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Lane", title: "A merchant lane in old Takayama",
        text: "This two-story machiya stands on a quiet lane, with dark timber, white plaster and a tiled roof among neighbouring townhouses.",
        eye: V(-6.2, 1.78, -10.4), look: V(-.2, 2.1, -5.6), hold: 3.3
      },
      {
        key: "Lattice", title: "Lattice and noren at the shopfront",
        text: "Vertical timber lattice, indigo noren panels and a paper lantern mark the shopfront, where the sliding entrance opens to the passage.",
        eye: V(-2.8, 1.62, -8.0), look: V(-1.6, 1.55, -6.2), hold: 3.0, travel: 4.0,
        via: [V(-4.8, 1.7, -9.4), V(-3.6, 1.66, -8.5)]
      },
      {
        key: "Passage", title: "A long earthen passage through the house",
        text: "Exposed beams and a packed-earth floor run from the street entrance to the courtyard garden, with the tatami room and kitchen off it.",
        eye: V(.05, 1.65, -5.2), look: V(.05, 1.15, 4.0), hold: 3.1, travel: 4.8,
        via: [V(-1.3, 1.66, -7.5), V(.05, 1.66, -7.2), V(.05, 1.65, -6.3)]
      },
      {
        key: "Tatami", title: "Tatami room opening to the garden",
        text: "A low table, zabuton cushions and a scroll alcove sit on renewed tatami, with shoji screens slid back toward the courtyard garden.",
        eye: V(-2.65, 1.62, .25), look: V(-1.7, .85, 3.8), hold: 3.1, travel: 4.4,
        via: [V(.05, 1.65, -.4), V(.05, 1.65, 1.8), V(-1.5, 1.63, 1.8), V(-2.65, 1.62, .9)]
      },
      {
        key: "Kitchen", title: "A compact new kitchen at the rear",
        text: "A new counter with sink, cooktop and tiled splashback lines the east wall, and a wide glass door opens from the kitchen to the courtyard.",
        eye: V(1.5, 1.62, 2.65), look: V(3.02, 1.02, .75), hold: 3.0, travel: 4.6,
        via: [V(-1.3, 1.63, 1.8), V(.05, 1.65, 1.8), V(.72, 1.64, 1.7), V(1.25, 1.63, 2.25)]
      },
      {
        key: "Upper", title: "Low beams and a quiet upper room",
        text: "The upper tatami room sits under dark beams, with lattice windows facing the lane and a rear window looking over the courtyard garden.",
        eye: V(1.25, 4.38, 2.55), look: V(-1.6, 3.65, -2.2), hold: 3.3, travel: 5.0,
        via: [V(1.5, 1.63, 2.0), V(.05, 1.66, -1.6), V(1.7, 1.66, -2.6), V(2.8, 2.0, -3.1), V(2.8, 3.1, -4.3), V(2.8, 4.34, -5.2), V(1.4, 4.38, .6)]
      }
    ]
  };
};
