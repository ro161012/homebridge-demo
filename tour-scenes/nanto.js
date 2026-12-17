window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["nanto"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky and light: clear autumn afternoon in the Nanto hills ---------- */
  sky("#7fb0d2", "#cfe1e2", "#f0ead6", { fog: "#e2e5da", fogNear: 42, fogFar: 165 });
  light.hemi("#d7e8f5", "#6f5e48", 0.60);
  const sun = light.dir("#ffe5bd", 2.15, 11, 15, 12, { tx: 0, ty: 2.2, tz: 0, size: 22, map: 1024 });
  const iroriLight = light.point("#ffc47a", 0.95, -0.7, 1.35, 0.65, { distance: 8, decay: 1.4 });
  const kitchenLight = light.point("#ffe4bd", 0.62, 1.6, 2.15, -2.35, { distance: 7, decay: 1.5 });
  const tatamiLight = light.point("#ffe1b4", 0.48, -2.25, 1.75, -2.45, { distance: 6, decay: 1.5 });
  const bathLight = light.point("#ffe8c8", 0.38, 2.75, 1.85, 1.35, { distance: 4.5, decay: 1.6 });

  /* ---------- shared materials ---------- */
  const thatch = mat("#ffffff", { map: textures.thatch({ base: "#b09462", dark: "#6f5a36", light: "#d3b983", rx: 5, ry: 4 }), roughness: .96 });
  const thatchDark = mat("#6b5636", { map: textures.thatch({ base: "#7c6644", dark: "#4b3c27", light: "#9e865b", rx: 4, ry: 3 }), roughness: .96 });
  const extWall = mat("#ffffff", { map: textures.plaster({ base: "#ebe3d2", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const intWall = mat("#ffffff", { map: textures.plaster({ base: "#e7dfcf", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const timber = mat("#4c3626", { roughness: .84 });
  const timberDark = mat("#33251b", { roughness: .82 });
  const woodFloor = mat("#ffffff", { map: textures.wood({ base: "#98724d", dark: "#6e5035", light: "#b58e66", planks: 8, rx: 3, ry: 3, seed: 4 }), roughness: .78 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#ad855d", dark: "#836443", light: "#c6a17a", planks: 9, rx: 2, ry: 1, seed: 9 }), roughness: .74 });
  const darkWood = mat("#ffffff", { map: textures.wood({ base: "#5c4130", dark: "#3e2c20", light: "#7a5a43", planks: 6, rx: 2, ry: 1, seed: 15 }), roughness: .8 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#aaa374", dark: "#6d6a48", rx: 3, ry: 3 }), roughness: .95 });
  const stone = mat("#ffffff", { map: textures.stone({ base: "#918c7f", dark: "#615e54", light: "#b0ab9d", rx: 3, ry: 2 }), roughness: .95 });
  const grass = mat("#ffffff", { map: textures.grass({ base: "#748a55", dark: "#53683c", light: "#90a66c", rx: 28, ry: 28, seed: 5 }), roughness: .97 });
  const field = mat("#ffffff", { map: textures.grass({ base: "#94a15e", dark: "#6d7c42", light: "#b3bd7e", rx: 10, ry: 8, seed: 8 }), roughness: .97 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#b7b0a0", dark: "#8e887a", light: "#d4cec0", rx: 6, ry: 8 }), roughness: .96 });
  const roofTile = mat("#ffffff", { map: textures.tile({ photo: false, base: "#515c64", dark: "#343d43", light: "#76828a", rx: 4, ry: 3 }), roughness: .8 });
  const shoji = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#4a3525" }), roughness: .92, emissive: "#fff0cf", emissiveIntensity: .16, side: "double" });
  const glass = basic("#c9dfe2", { transparent: true, opacity: .28, depthWrite: false, side: "double" });
  const iron = mat("#2e3032", { roughness: .5, metalness: .55 });
  const steel = mat("#b4babd", { roughness: .35, metalness: .6 });
  const ceramic = mat("#e9e1d1", { roughness: .42 });
  const indigo = mat("#34465f", { map: textures.fabric({ base: "#34465f", dark: "#243247", light: "#4b607d", rx: 2, ry: 2 }), roughness: .93 });
  const ochre = mat("#b4864c", { map: textures.fabric({ base: "#b4864c", dark: "#856033", light: "#caa46f", rx: 2, ry: 2 }), roughness: .93 });
  const cabinetWood = mat("#ffffff", { map: textures.wood({ base: "#7c5a3d", dark: "#583e2a", light: "#9c7753", planks: 3, rx: 2, ry: 1, seed: 21 }), roughness: .72 });
  const counter = mat("#a8a59b", { roughness: .5 });
  const ashTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#c9c4b6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 3 ? "rgba(90,86,78,.22)" : "rgba(245,242,234,.35)"; g.fillRect((i * 17) % w, (i * 29) % h, 1 + (i % 3), 1 + (i % 2)); }
  }, { rx: 2, ry: 2 });
  const ash = mat("#ffffff", { map: ashTex, roughness: .98 });
  const tileTex = tex(96, 96, (g, w, h) => {
    g.fillStyle = "#e6e0d2"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b7ad9a"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 24; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(3, 3, 18, 3);
  }, { rx: 3, ry: 2 });
  const kitchenTile = mat("#ffffff", { map: tileTex, roughness: .55 });
  const scrollTex = tex(64, 160, (g, w, h) => {
    g.fillStyle = "#f2ead8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#d8cfbb"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 10, w, 10);
    g.strokeStyle = "rgba(48,42,34,.72)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(28, 46); g.quadraticCurveTo(46, 62, 30, 82); g.quadraticCurveTo(18, 96, 40, 112); g.stroke();
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(20, 34); g.quadraticCurveTo(40, 40, 46, 52); g.stroke();
    g.fillStyle = "#a23c2c"; g.fillRect(44, 118, 7, 7);
  }, { wrap: false });

  function wWallX(x, z0, z1, y0, y1, m, t) { box(t || .16, y1 - y0, z1 - z0, m || extWall, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function wWallZ(z, x0, x1, y0, y1, m, t) { box(x1 - x0, y1 - y0, t || .16, m || extWall, (x0 + x1) / 2, (y0 + y1) / 2, z); }

  /* ---------- village setting: fields, hills, neighbours and trees ---------- */
  plane(200, 200, grass, 0, -0.16, 0, { rx: -M / 2, cast: false });
  plane(16, 12, field, -12.5, -0.15, 5.5, { rx: -M / 2, cast: false });
  plane(14, 11, field, 13.5, -0.15, 2.5, { rx: -M / 2, cast: false });
  plane(12, 9, field, -13, -0.15, -9, { rx: -M / 2, cast: false });
  const ridgeMat = mat("#688294", { roughness: .97 });
  sphere(24, mat("#7d97a2", { roughness: .97 }), -24, 4.2, -44, { sx: 1.2, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(26, mat("#6f8b94", { roughness: .97 }), 8, 4.8, -52, { sx: 1.25, sy: .42, sz: .82, seg: 20, cast: false, receive: false });
  sphere(22, ridgeMat, 34, 3.6, -38, { sx: 1.15, sy: .4, sz: .78, seg: 20, cast: false, receive: false });
  cyl(5, 28, 14, 18, mat("#748b92", { roughness: .97 }), -42, 6.2, -72, { cast: false, receive: false });
  cyl(6, 32, 16, 18, mat("#839ca1", { roughness: .97 }), 12, 7.2, -94, { cast: false, receive: false });

  function neighbourGassho(x, z, s) {
    box(4.4 * s, 2.3 * s, 4.0 * s, extWall, x, 1.15 * s - 0.02, z, { cast: false, receive: false });
    box(4.9 * s, 2.1 * s, 2.3 * s, thatchDark, x - 1.05 * s, 4.0 * s, z, { rz: 0.87, cast: false, receive: false });
    box(4.9 * s, 2.1 * s, 2.3 * s, thatchDark, x + 1.05 * s, 4.0 * s, z, { rz: -0.87, cast: false, receive: false });
    box(1.1 * s, 1.1 * s, .08, basic("#f6e9c8"), x, 1.3 * s, z + 2.03 * s, { cast: false, receive: false });
  }
  neighbourGassho(-12.5, -2.5, 1.0);
  neighbourGassho(14.5, -8.5, 1.05);
  neighbourGassho(11.5, 3.5, .72);

  const cedarTrunk = mat("#5a4535", { roughness: .92 });
  const cedarMats = [mat("#355d3d", { roughness: .95 }), mat("#3f6a47", { roughness: .95 }), mat("#2d5137", { roughness: .95 })];
  function cedar(x, z, h, tone) {
    cyl(.10, .17, h * .48, 7, cedarTrunk, x, h * .24 - .1, z, { cast: false, receive: false });
    const m = cedarMats[tone % 3];
    for (let k = 0; k < 4; k++) cyl(0, h * .17 * (1 - k * .19), h * .28, 9, m, x + ((k % 2) - .5) * .1, h * (.44 + k * .16), z, { cast: false, receive: false });
  }
  [[-8.6, -7.5, 9.0, 0], [-10.8, -4.4, 8.0, 1], [-7.2, -11, 10, 2], [7.4, -9.5, 9.2, 1], [9.6, -5.2, 7.4, 0], [12.2, -13, 10.5, 2], [-16, 7, 8.2, 1], [-5.8, 10.5, 6.8, 2], [13.8, 10.2, 8.4, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  const leafRed = mat("#b5522f", { roughness: .94 }), leafOrange = mat("#cc7b36", { roughness: .94 }), leafGold = mat("#c6a04a", { roughness: .94 });
  const swayLeaves = [];
  function maple(x, z, h, mats, seed) {
    cyl(.09, .15, h * .55, 7, cedarTrunk, x, h * .275 - .12, z, { rz: .08, cast: false, receive: false });
    const cl = [];
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * M * 2 + seed, rr = h * (.18 + (k % 2) * .04);
      const m = sphere(rr, mats[k % mats.length], x + Math.cos(a) * h * .17, h * (.58 + (k % 3) * .09), z + Math.sin(a) * h * .15, { sx: 1.15, sy: .8, sz: 1.05, seg: 9, cast: false, receive: false });
      cl.push(m);
    }
    cl.push(sphere(h * .22, mats[0], x, h * .86, z, { sy: .82, seg: 9, cast: false, receive: false }));
    swayLeaves.push({ m: cl, baseX: x, baseZ: z, ph: seed * 1.7 });
  }
  maple(5.6, 4.2, 4.6, [leafRed, leafOrange, leafGold], 0.4);
  maple(-7.2, 2.6, 4.0, [leafGold, leafOrange], 1.9);
  maple(4.7, -3.6, 3.8, [leafRed, leafOrange], 3.1);

  const bushMats = [mat("#4c7046", { roughness: .96 }), mat("#5b7f4d", { roughness: .96 }), mat("#3f623d", { roughness: .96 })];
  for (let i = 0; i < 14; i++) {
    const bx = -8.5 + i * 1.28 + ((i % 3) - 1) * .3, bz = 5.2 + (i % 3) * .75 + (i % 2) * .3, s = .28 + (i % 4) * .07;
    sphere(s, bushMats[i % 3], bx, s * .65 - .1, bz, { sx: 1.25, sy: .85, sz: 1.1, seg: 8, cast: false, receive: false });
  }

  /* ---------- stone plinth, raised floor and approach ---------- */
  box(8.2, .34, 7.8, stone, 0, -.19, -.05, { cast: false, receive: true });
  box(7.1, .14, 7.0, woodFloor, 0, -.07, -.05, { receive: true });
  box(2.6, .05, 9.2, gravel, .9, -.13, 9.0, { cast: false, receive: true });
  [[.9, 5.55], [.55, 6.9], [1.15, 8.2], [.8, 9.55], [1.05, 10.9], [.6, 12.3]].forEach(([x, z], i) => cyl(.48 - (i % 2) * .06, .5, .07, 10, stone, x, -.085, z, { cast: false }));
  box(1.7, .12, .62, stone, .95, -.05, 4.86, { cast: false });
  box(2.9, .07, .24, stone, .9, -.12, 6.2, { cast: false });
  box(1.2, .055, .28, stone, .9, -.125, 11.3, { cast: false });
  [[-1.75, 6.2, 0], [3.55, 6.2, 0], [-1.75, 8.3, 1], [3.55, 8.3, 1], [-1.75, 10.4, 0], [3.55, 10.4, 0]].forEach(([x, z, k]) => {
    cyl(.085, .10, 1.05, 7, timber, x, .38, z, { cast: false });
    if (k === 1 || z < 10) box(.10, .09, 2.3, timber, x, .72, z + 1.05, { cast: false });
  });
  box(3.6, .08, .12, timber, 1.0, .84, 6.2, { cast: false });
  box(3.6, .08, .12, timber, 1.0, .84, 8.3, { cast: false });
  box(.42, .34, .28, darkWood, 2.65, .72, 6.35, { cast: false });
  cyl(.035, .035, 1.15, 6, timber, 2.65, .44, 6.35, { cast: false });
  box(.46, .05, .05, timberDark, 2.65, 1.02, 6.35, { cast: false });

  /* ---------- house exterior walls with window and door openings ---------- */
  wWallX(-3.55, -3.55, 3.45, 0, 2.9, extWall);
  wWallX(3.55, -3.55, -2.5, 0, 2.9, extWall);
  wWallX(3.55, -2.5, -1.3, 0, 1.15, extWall);
  wWallX(3.55, -2.5, -1.3, 2.0, 2.9, extWall);
  wWallX(3.55, -1.3, 3.45, 0, 2.9, extWall);
  wWallZ(-3.55, -3.55, 1.5, 0, 2.9, extWall);
  wWallZ(-3.55, 1.5, 2.5, 0, 1.15, extWall);
  wWallZ(-3.55, 1.5, 2.5, 2.0, 2.9, extWall);
  wWallZ(-3.55, 2.5, 3.55, 0, 2.9, extWall);
  wWallZ(3.4, -3.55, -2.35, 0, 2.4, extWall);
  wWallZ(3.4, -3.55, 3.55, 2.4, 2.9, extWall);
  /* front header, posts and sliding screens */
  box(.20, 2.45, .22, timber, -2.35, 1.225, 3.4);
  box(.20, 2.45, .22, timber, .15, 1.225, 3.4);
  box(.20, 2.45, .22, timber, 2.15, 1.225, 3.4);
  box(.20, 2.45, .22, timber, 3.42, 1.225, 3.4);
  box(2.2, .20, .20, timber, 2.78, 2.34, 3.4);
  box(2.5, .16, .20, timber, -1.1, 2.34, 3.4);
  plane(1.05, 2.26, shoji, -1.82, 1.21, 3.43);
  plane(.62, 2.26, shoji, -2.94, 1.21, 4.62);
  plane(1.0, 2.26, shoji, .65, 1.21, 3.37);
  plane(1.0, 2.26, shoji, 1.65, 1.21, 3.37);
  box(2.05, .09, .15, timberDark, 1.15, 2.36, 3.43);
  box(.12, 2.3, .14, timberDark, 0.15, 1.15, 3.43);
  box(.12, 2.3, .14, timberDark, 2.15, 1.15, 3.43);
  /* kitchen and bath front window frames */
  plane(1.2, .85, glass, 3.57, 1.58, -1.9, { ry: -M / 2 });
  box(.10, .07, 1.34, timberDark, 3.56, 2.02, -1.9);
  box(.10, .07, 1.34, timberDark, 3.56, 1.14, -1.9);
  box(.10, .88, .07, timberDark, 3.56, 1.58, -2.52);
  box(.10, .88, .07, timberDark, 3.56, 1.58, -1.28);
  box(.09, .07, .86, timberDark, 3.56, 1.58, -1.9);
  box(.07, .86, .06, timberDark, 3.56, 1.58, -1.9);
  plane(1.0, .85, glass, 2.0, 1.58, -3.56);
  box(1.14, .07, .10, timberDark, 2.0, 2.02, -3.56);
  box(1.14, .07, .10, timberDark, 2.0, 1.14, -3.56);
  box(.06, .88, .10, timberDark, 1.5, 1.58, -3.56);
  box(.06, .88, .10, timberDark, 2.5, 1.58, -3.56);
  box(.05, .86, .08, timberDark, 2.0, 1.58, -3.56);

  /* ---------- steep thatched gassho roof, gables and exposed frame ---------- */
  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 2.9); gShape.lineTo(3.55, 2.9); gShape.lineTo(0, 7.06); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  const gMat = mat("#ffffff", { map: textures.plaster({ base: "#ede5d5", seed: 3, rx: 1, ry: 1 }), roughness: .92, side: "double" });
  const gFront = new T.Mesh(gGeo, gMat); gFront.position.z = 3.44; ctx.add(gFront, { cast: false });
  const gBack = new T.Mesh(gGeo, gMat); gBack.position.z = -3.59; ctx.add(gBack, { cast: false });
  box(6.32, .36, 8.5, thatch, 2.04, 5.02, 0, { rz: -0.827, cast: true, receive: true });
  box(6.32, .36, 8.5, thatch, -2.04, 5.02, 0, { rz: 0.827, cast: true, receive: true });
  box(8.55, .24, .72, thatchDark, 0, 7.36, 0);
  box(8.7, .10, .14, timberDark, 4.05, 2.80, 4.16);
  box(8.7, .10, .14, timberDark, -4.05, 2.80, 4.16);
  box(8.7, .10, .14, timberDark, 4.05, 2.80, -4.16);
  box(8.7, .10, .14, timberDark, -4.05, 2.80, -4.16);
  [3.98, -3.98].forEach(z => {
    box(.14, 1.2, .14, timberDark, -.32, 7.16, z, { rz: .55 });
    box(.14, 1.2, .14, timberDark, .32, 7.16, z, { rz: -.55 });
  });
  /* rafters, tie beams and ridge beam inside the roof */
  [-3.1, -1.9, -.7, .5, 1.7, 2.9].forEach(z => {
    box(5.95, .15, .10, timber, 1.96, 4.94, z, { rz: -0.827 });
    box(5.95, .15, .10, timber, -1.96, 4.94, z, { rz: 0.827 });
  });
  box(7.15, .20, .17, timberDark, 0, 3.12, -1.58);
  box(7.15, .18, .15, timberDark, 0, 3.45, .95);
  box(7.15, .18, .15, timberDark, 0, 3.8, 2.6);
  box(.18, .24, 7.4, timberDark, 0, 7.02, 0);
  box(.14, .16, 7.2, timber, -1.92, 4.96, 0);
  box(.14, .16, 7.2, timber, 1.92, 4.96, 0);
  /* front gable trim and attic windows */
  box(7.05, .18, .11, timberDark, 0, 3.16, 3.5);
  box(.16, 2.0, .12, timber, -2.3, 4.08, 3.5);
  box(.16, 2.0, .12, timber, 2.3, 4.08, 3.5);
  box(.15, 1.7, .12, timber, -.95, 4.6, 3.5);
  box(.15, 1.7, .12, timber, .95, 4.6, 3.5);
  box(4.7, .15, .11, timber, 0, 5.32, 3.5);
  plane(.62, .52, basic("#f4e7c8"), -1.55, 4.32, 3.52);
  plane(.62, .52, basic("#f4e7c8"), 1.55, 4.32, 3.52);
  plane(.52, .62, basic("#f1e2c1"), 0, 5.92, 3.52);
  [[-1.55, 4.32], [1.55, 4.32]].forEach(([x, y]) => {
    box(.68, .06, .07, timberDark, x, y + .29, 3.54);
    box(.68, .06, .07, timberDark, x, y - .29, 3.54);
    box(.06, .62, .07, timberDark, x - .33, y, 3.54);
    box(.06, .62, .07, timberDark, x + .33, y, 3.54);
    box(.045, .52, .08, timberDark, x, y, 3.54);
    box(.62, .045, .08, timberDark, x, y, 3.54);
  });
  box(.58, .05, .07, timberDark, 0, 6.27, 3.54);
  box(.58, .05, .07, timberDark, 0, 5.57, 3.54);
  box(.05, .66, .07, timberDark, -.28, 5.92, 3.54);
  box(.05, .66, .07, timberDark, .28, 5.92, 3.54);

  /* ---------- front engawa veranda ---------- */
  box(7.3, .12, 1.28, engawaWood, 0, -.02, 4.04, { receive: true });
  box(7.34, .10, .14, timberDark, 0, -.05, 4.68);
  box(7.34, .10, .14, timberDark, 0, -.02, 3.4);
  [[-3.18, 4.58], [3.18, 4.58], [0, 4.58]].forEach(([x, z]) => box(.14, 2.78, .14, timber, x, 1.32, z));
  box(7.6, .15, .16, timberDark, 0, 2.72, 4.58);
  box(7.6, .10, .12, timber, 0, 2.28, 4.58);
  [[-2.4, 4.2], [-1.1, 4.25], [1.3, 4.25]].forEach(([x, z], i) => box(.55, .07, .55, i === 1 ? ochre : indigo, x, .06, z));
  rbox(.62, .07, .44, .025, darkWood, -1.75, .08, 4.18);
  cyl(.07, .09, .16, 10, ceramic, -1.95, .2, 4.2);
  cyl(.045, .05, .07, 8, ceramic, -1.6, .16, 4.16);
  cyl(.045, .05, .07, 8, ceramic, -1.58, .16, 4.3);
  cyl(.15, .18, .26, 10, ceramic, 2.55, .15, 4.3);
  sphere(.26, bushMats[1], 2.55, .48, 4.3, { sy: .9, seg: 9, cast: false });

  /* ---------- attached storehouse shed with tiled lean-to roof ---------- */
  wWallX(-5.24, 1.42, 3.32, 0, 2.2, extWall, .14);
  wWallZ(3.32, -5.24, -3.66, 0, 2.2, extWall, .14);
  wWallZ(1.42, -5.24, -3.66, 0, 2.2, extWall, .14);
  box(1.92, .15, 2.4, roofTile, -4.5, 2.5, 2.37, { rz: .19 });
  box(1.98, .10, .14, timberDark, -3.62, 2.7, 2.37);
  box(1.98, .10, .14, timberDark, -5.36, 2.28, 2.37);
  box(.98, 1.84, .07, darkWood, -4.48, .95, 3.36);
  box(.06, 1.86, .09, timberDark, -4.98, .95, 3.37);
  box(.06, 1.86, .09, timberDark, -3.98, .95, 3.37);
  box(1.04, .08, .10, timberDark, -4.48, 1.89, 3.37);
  plane(.52, .44, glass, -4.5, 1.62, 3.44);
  box(.58, .06, .08, timberDark, -4.5, 1.87, 3.45);
  box(.58, .06, .08, timberDark, -4.5, 1.37, 3.45);
  box(.05, .5, .08, timberDark, -4.78, 1.62, 3.45);
  box(.05, .5, .08, timberDark, -4.22, 1.62, 3.45);
  box(.19, .36, .19, steel, -4.78, .22, 3.46);
  cyl(.12, .14, .26, 9, darkWood, -4.15, .16, 3.46);
  box(1.8, .28, 2.1, stone, -4.5, -.17, 2.37, { cast: false });

  /* ---------- interior partitions and floors ---------- */
  wWallX(-1.15, -3.45, -1.62, 0, 2.55, intWall, .14);
  wWallZ(-1.62, -3.45, -2.68, 0, 2.55, intWall, .14);
  wWallZ(-1.62, -1.78, -1.15, 0, 2.55, intWall, .14);
  box(.94, .42, .14, intWall, -2.23, 2.34, -1.62);
  plane(.60, 1.95, shoji, -1.46, 1.12, -1.54);
  box(.95, .10, .12, timberDark, -2.23, 2.10, -1.62);
  box(3.15, .32, .16, intWall, 1.78, 2.38, -1.62);
  box(.16, 2.5, .16, timber, .22, 1.25, -1.62);
  box(3.1, .13, .15, timberDark, 1.85, 2.22, -1.62);
  /* bath enclosure on the right, next to the genkan */
  wWallX(2.05, .68, 1.15, 0, 2.35, kitchenTile, .14);
  wWallX(2.05, 1.95, 2.12, 0, 2.35, kitchenTile, .14);
  wWallX(2.05, 1.15, 1.95, 2.02, 2.35, intWall, .14);
  wWallZ(.68, 2.05, 3.55, 0, 2.35, kitchenTile, .14);
  wWallZ(2.12, 2.05, 3.55, 0, 2.35, intWall, .14);
  box(.10, .98, .07, timber, 2.05, 1.46, 1.14);
  box(.10, .98, .07, timber, 2.05, 1.46, 1.96);
  /* floor finishes */
  box(2.22, .04, 1.78, timberDark, -2.31, .003, -2.53, { cast: false });
  for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) {
    box(1.03, .03, .53, tatamiMat, -2.85 + c * 1.09, .038, -3.10 + r * .58, { receive: true });
  }
  box(3.2, .04, 1.8, kitchenTile, 1.82, .02, -2.55, { receive: true });
  box(1.32, .04, 1.3, kitchenTile, 2.75, .02, 1.38, { receive: true });
  box(1.2, .04, 1.12, kitchenTile, 2.8, -.08, 2.76, { cast: false });
  box(1.25, .12, .14, timberDark, 2.8, -.02, 2.16, { cast: false });

  /* ---------- tatami guest room: low table, tokonoma and andon lamp ---------- */
  rbox(.95, .07, .62, .022, darkWood, -2.3, .37, -2.45);
  [[-2.68, -2.68], [-1.92, -2.68], [-2.68, -2.22], [-1.92, -2.22]].forEach(([x, z]) => box(.07, .3, .07, timberDark, x, .19, z));
  rbox(.52, .07, .52, .03, indigo, -2.98, .11, -2.45);
  rbox(.52, .07, .52, .03, ochre, -1.62, .11, -2.45);
  cyl(.07, .085, .12, 10, ceramic, -2.2, .47, -2.42);
  cyl(.035, .04, .055, 8, ceramic, -2.48, .43, -2.38);
  cyl(.035, .04, .055, 8, ceramic, -2.55, .43, -2.52);
  box(1.06, .11, .46, darkWood, -2.78, .105, -3.25, { cast: false });
  const scroll = basic("#ffffff", { map: scrollTex, side: "double" });
  plane(.46, 1.08, scroll, -2.78, 1.55, -3.47);
  cyl(.08, .11, .32, 10, ceramic, -3.1, .32, -3.2);
  cyl(.012, .018, .5, 6, timberDark, -3.1, .68, -3.2, { rz: .25, rx: .1 });
  sphere(.11, mat("#5c3d2a", { roughness: .9 }), -3.0, .86, -3.2, { sx: 1.2, sy: .9, seg: 8, cast: false });
  sphere(.08, leafOrange, -3.18, .78, -3.22, { sx: 1.1, seg: 8, cast: false });
  box(.34, .05, .34, darkWood, -1.55, .06, -2.98, { cast: false });
  [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]].forEach(([dx, dz]) => box(.04, .48, .04, timberDark, -1.55 + dx, .3, -2.98 + dz));
  box(.28, .44, .28, basic("#ffe6b8"), -1.55, .66, -2.98, { cast: false });
  box(.34, .05, .34, timberDark, -1.55, .89, -2.98);
  box(.34, .05, .34, timberDark, -1.55, .43, -2.98);

  /* ---------- main room: sunken irori, kettle, cushions and tansu chest ---------- */
  const IX = -0.7, IZ = 0.65;
  box(1.44, .06, 1.44, ash, IX, -.015, IZ, { cast: false });
  box(1.56, .16, .15, timberDark, IX, .08, IZ - .72);
  box(1.56, .16, .15, timberDark, IX, .08, IZ + .72);
  box(.15, .16, 1.56, timberDark, IX - .72, .08, IZ);
  box(.15, .16, 1.56, timberDark, IX + .72, .08, IZ);
  [[-.28, .18], [-.06, -.2], [.22, .1], [.05, .28], [-.22, -.24]].forEach(([dx, dz], i) => sphere(.07 + (i % 2) * .02, basic(i < 2 ? "#f08b35" : "#3a3330"), IX + dx, .065, IZ + dz, { sy: .6, seg: 8, cast: false }));
  const flames = [];
  [[-.14, .06, .17], [-.02, -.08, .21], [.1, .11, .15], [-.04, .13, .13]].forEach(([dx, dz, h], i) => {
    const m = cyl(0, .062, h * 1.25, 6, basic(i % 2 ? "#ffd066" : "#ff9c3d", { transparent: true, opacity: .72 }), IX + dx, .13 + h * .45, IZ + dz);
    flames.push({ m, x: IX + dx, y: .13 + h * .45, z: IZ + dz, ph: i * 1.7 });
  });
  cyl(.022, .022, 4.35, 8, iron, IX, 3.72, IZ);
  cyl(.03, .03, 1.35, 8, mat("#b99a5c", { roughness: .7 }), IX, 1.62, IZ, { rz: M / 2 });
  cyl(.02, .02, .34, 6, iron, IX + .1, 1.34, IZ);
  sphere(.21, iron, IX + .1, 1.02, IZ, { sy: .8, seg: 12 });
  cyl(.08, .11, .04, 10, iron, IX + .1, 1.18, IZ);
  cyl(.034, .048, .25, 8, iron, IX + .3, 1.1, IZ, { rz: -.95 });
  cyl(.028, .028, .12, 8, iron, IX + .1, 1.21, IZ);
  [[-1.78, .085, .65, indigo], [-.7, .085, 1.62, ochre], [.38, .085, .65, indigo], [-.7, .085, -.32, ochre]].forEach(([x, y, z, m]) => rbox(.52, .07, .52, .03, m, x, y, z));
  box(.5, 1.02, 1.2, darkWood, -3.23, .51, 1.48, { receive: true });
  [-.32, .08, .32].forEach((dy, i) => {
    box(.04, .26, 1.08, cabinetWood, -2.96, .38 + dy + .26, 1.48);
    box(.05, .035, .24, iron, -2.93, .38 + dy + .26, 1.48);
  });
  cyl(.08, .10, .26, 10, ceramic, -3.23, 1.16, 1.1);
  sphere(.12, leafGold, -3.23, 1.4, 1.1, { sx: 1.1, sy: .9, seg: 8, cast: false });
  [[-2.8, .08, .1], [-2.83, .08, .24], [-2.8, .17, .17], [-2.95, .09, -.55], [-2.82, .09, -.7]].forEach(([x, y, z], i) => cyl(.055, .06, .72, 7, mat(i % 2 ? "#8c6c48" : "#74583a", { roughness: .9 }), x, y, z, { rx: M / 2, rz: -.2 + (i % 3) * .25, cast: false }));
  box(.44, .3, .42, cabinetWood, 2.05, .15, 2.82, { cast: false });

  /* irori smoke rising toward the ridge */
  const steam = [];
  for (let i = 0; i < 5; i++) {
    const m = sphere(.13, basic("#f3eee4", { transparent: true, opacity: 0, depthWrite: false }), IX + .1, 1.4 + i * .6, IZ);
    steam.push({ m, ph: i / 5 });
  }
  const norenPanels = [];
  [.68, 1.44].forEach((x, i) => {
    const p = rbox(.68, .44, .025, .008, indigo, x, 2.32, -1.65);
    norenPanels.push({ m: p, ph: i * 1.1 });
  });

  /* ---------- compact rebuilt kitchen under the gallery ---------- */
  box(2.72, .84, .58, cabinetWood, 1.9, .46, -3.24, { receive: true });
  box(2.82, .07, .66, counter, 1.9, .915, -3.24, { receive: true });
  [.8, 1.25, 2.32, 2.8].forEach(x => {
    box(.44, .6, .035, cabinetWood, x, .47, -2.94);
    box(.1, .025, .03, steel, x, .72, -2.915);
  });
  box(.64, .04, .44, steel, 2.55, .955, -3.22);
  box(.52, .02, .32, mat("#596166", { roughness: .35, metalness: .45 }), 2.55, .972, -3.22, { cast: false });
  cyl(.024, .024, .32, 8, steel, 2.55, 1.12, -3.42);
  box(.24, .045, .045, steel, 2.43, 1.27, -3.42);
  cyl(.02, .02, .12, 8, steel, 2.32, 1.21, -3.42);
  box(.64, .035, .46, mat("#3b3e40", { roughness: .5 }), 1.08, .957, -3.23, { cast: false });
  [[.88, -3.23], [1.28, -3.23]].forEach(([x, z]) => {
    cyl(.16, .16, .025, 14, iron, x, .985, z);
    cyl(.07, .07, .02, 10, mat("#5b5f62", { roughness: .4, metalness: .5 }), x, 1.0, z);
  });
  box(.64, .05, .045, steel, 1.08, .985, -3.02);
  cyl(.13, .15, .15, 12, ceramic, .88, 1.07, -3.23);
  box(.26, .025, .035, darkWood, .88, 1.16, -3.23);
  box(2.7, .19, .04, kitchenTile, 1.9, 1.055, -3.47);
  box(.92, .72, .04, kitchenTile, 1.0, 1.43, -3.47);
  box(.64, .72, .04, kitchenTile, 2.88, 1.43, -3.47);
  box(1.02, .52, .32, cabinetWood, .98, 2.06, -3.38);
  box(.46, .44, .03, darkWood, .74, 2.06, -3.21);
  box(.46, .44, .03, darkWood, 1.22, 2.06, -3.21);
  box(.025, .14, .03, steel, .93, 2.06, -3.19);
  box(.025, .14, .03, steel, 1.03, 2.06, -3.19);
  box(.66, .05, .26, darkWood, 2.92, 1.72, -3.39);
  cyl(.07, .08, .22, 10, ceramic, 2.72, 1.86, -3.39);
  cyl(.06, .07, .18, 10, mat("#6f8494", { roughness: .4 }), 2.95, 1.84, -3.39);
  cyl(.055, .065, .15, 10, ceramic, 3.12, 1.82, -3.39);
  cyl(.016, .016, 1.1, 6, steel, 1.0, 1.96, -3.43, { rz: M / 2 });
  [.58, .78, .98, 1.18, 1.38].forEach((x, i) => {
    cyl(.022, .022, .06, 6, steel, x, 1.92, -3.43);
    if (i % 2 === 0) box(.08, .3, .025, i === 0 ? steel : darkWood, x, 1.74, -3.43);
  });
  box(.54, .84, 1.28, cabinetWood, 3.16, .46, -2.38);
  box(.6, .07, 1.34, counter, 3.16, .915, -2.38);
  rbox(.3, .3, .28, .05, ceramic, 3.12, 1.09, -2.78);
  box(.2, .05, .2, mat("#3c4042", { roughness: .45 }), 3.12, 1.255, -2.78);
  cyl(.06, .07, .18, 10, ceramic, 3.1, 1.03, -2.08);
  cyl(.05, .06, .15, 10, mat("#6f8494", { roughness: .4 }), 3.15, 1.01, -1.9);
  cyl(.012, .012, .8, 6, timberDark, 1.45, 2.6, -2.4);
  cyl(.13, .25, .22, 12, basic("#ffe2b0", { transparent: true, opacity: .85, side: "double" }), 1.45, 2.16, -2.4);
  sphere(.055, basic("#fff2cf"), 1.45, 2.04, -2.4);
  rbox(.42, .03, .28, .015, mat("#c9aa80", { roughness: .7 }), 1.55, .97, -3.2);
  cyl(.11, .13, .08, 10, ceramic, 1.9, .995, -3.18);
  sphere(.09, leafOrange, 2.08, 1.02, -3.18, { seg: 8, cast: false });
  sphere(.075, leafRed, 2.2, 1.0, -3.22, { seg: 8, cast: false });
  cyl(.05, .06, .18, 8, mat("#4e6a55", { roughness: .25 }), 2.34, 1.04, -3.24);
  cyl(.1, .12, .12, 10, mat("#9b7c52", { roughness: .9 }), 1.42, .99, -3.22);
  [1.68, 2.02, 2.32].forEach((x, i) => {
    cyl(.055, .05, .1, 8, ceramic, x, 1.2, -3.49);
    sphere(.075, bushMats[i % 3], x, 1.29, -3.49, { sy: .85, seg: 8, cast: false });
  });

  /* ---------- compact rebuilt bath, genkan and gallery ---------- */
  const tubMesh = cyl(.5, .46, .56, 16, timber, 2.9, .33, 1.08);
  tubMesh.scale.set(.88, 1, 1);
  const tubWater = cyl(.42, .42, .03, 16, basic("#8db7bd", { transparent: true, opacity: .72 }), 2.9, .625, 1.08);
  tubWater.scale.set(.85, 1, 1);
  box(.56, .08, .56, kitchenTile, 2.9, .06, 1.08, { cast: false });
  cyl(.024, .024, 1.32, 8, steel, 2.3, .7, .95);
  box(.14, .05, .16, steel, 2.3, 1.38, .95);
  box(.34, .05, .25, timber, 2.36, .33, 1.5);
  [[-.13, -.09], [.13, -.09], [-.13, .09], [.13, .09]].forEach(([dx, dz]) => box(.045, .26, .045, timberDark, 2.36 + dx, .15, 1.5 + dz));
  cyl(.12, .14, .18, 10, timber, 2.38, .15, 1.75);
  plane(.54, .68, basic("#cbdadd", { side: "double" }), 2.9, 1.48, 2.03, { ry: M });
  box(.62, .05, .07, timber, 2.9, 1.86, 2.02);
  box(.05, .05, .72, timber, 3.44, 1.32, 1.65);
  plane(.56, .62, basic("#f2efe4", { side: "double" }), 3.455, 1.0, 1.65, { ry: -M / 2 });
  plane(.62, .5, basic("#dfe9e6"), 3.46, 1.85, 1.2, { ry: -M / 2 });
  box(.72, .86, .32, cabinetWood, 3.02, .37, 2.72, { receive: true });
  box(.5, .3, .03, darkWood, 3.02, .57, 2.55);
  box(.1, .03, .03, steel, 3.02, .57, 2.53);
  cyl(.11, .13, .07, 10, ceramic, 3.02, .835, 2.72);
  box(.11, .05, .26, timberDark, 2.42, -.035, 2.48);
  box(.11, .05, .26, timberDark, 2.58, -.035, 2.48);
  box(.03, .05, .28, indigo, 2.42, .02, 2.48);
  box(.03, .05, .28, indigo, 2.58, .02, 2.48);
  cyl(.12, .14, .46, 10, ceramic, 2.28, .17, 3.16);
  cyl(.02, .025, .95, 8, indigo, 2.3, .72, 3.16, { rz: .06 });
  box(4.4, .14, 1.22, darkWood, 1.0, 3.06, -2.82, { receive: true });
  box(.16, 3.05, .16, timber, -1.06, 1.52, -2.3);
  box(.16, 3.05, .16, timber, 3.3, 1.52, -2.3);
  box(4.5, .16, .16, timber, 1.1, 2.98, -2.26);
  box(4.36, .07, .08, timber, 1.0, 4.02, -2.16);
  box(4.36, .05, .06, timber, 1.0, 3.6, -2.16);
  for (let i = 0; i < 10; i++) box(.05, .86, .05, timber, -1.1 + i * .4667, 3.57, -2.16);
  box(.06, 3.2, .08, timber, 2.38, 1.57, -1.88, { rx: -0.205 });
  box(.06, 3.2, .08, timber, 2.72, 1.57, -1.88, { rx: -0.205 });
  for (let i = 0; i < 8; i++) {
    const tt = -1.25 + i * .35;
    box(.42, .045, .07, timber, 2.55, 1.57 + tt * Math.cos(.205), -1.88 - tt * Math.sin(.205));
  }
  rbox(.9, .48, .44, .03, darkWood, .2, 3.37, -3.05);
  box(.78, .04, .34, cabinetWood, .2, 3.63, -3.05);
  cyl(.22, .18, .26, 10, mat("#9b7c52", { roughness: .9 }), 2.72, 3.26, -3.02);
  cyl(.17, .15, .2, 10, mat("#b08e60", { roughness: .9 }), 2.76, 3.49, -3.05);
  box(.72, .14, .46, indigo, .95, 3.2, -3.07);
  box(.68, .12, .44, ochre, .97, 3.33, -3.07);
  box(.6, .1, .42, indigo, 1.0, 3.44, -3.07);

  /* ---------- subtle animation ---------- */
  ctx.onFrame(now => {
    const t = now * 0.001;
    if (reduce) { iroriLight.intensity = 0.95; return; }
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      f.m.scale.y = 1 + Math.sin(t * 5.2 + f.ph) * .18;
      f.m.scale.x = f.m.scale.z = 1 + Math.sin(t * 6.1 + f.ph * 1.3) * .08;
      f.m.position.y = f.y + Math.sin(t * 4.4 + f.ph) * .012;
    }
    iroriLight.intensity = 0.92 + Math.sin(t * 7.3) * .035 + Math.sin(t * 3.1) * .025;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i];
      const p = ((t * .105 + s.ph) % 1 + 1) % 1;
      s.m.position.set(IX + .1 + Math.sin(p * 6.283 + i * 1.3) * .14, 1.2 + p * 3.5, IZ + Math.cos(p * 5.1 + i) * .12);
      const sc = .55 + p * 1.95;
      s.m.scale.set(sc, sc * .9, sc);
      s.m.material.opacity = Math.sin(Math.min(1, p * 1.3) * M) * .14;
    }
    for (let i = 0; i < norenPanels.length; i++) {
      const n = norenPanels[i];
      n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .045;
    }
    for (let i = 0; i < swayLeaves.length; i++) {
      const g = swayLeaves[i];
      for (let j = 0; j < g.m.length; j++) g.m[j].position.x = g.baseX + Math.sin(t * .7 + g.ph + j * .6) * .012;
    }
  });

  return {
    fov: 60,
    shots: [
      {
        key: "Arrival", title: "A gassho farmhouse in Nanto",
        text: "This sample farmhouse in Nanto rises under a steep thatched roof, with dark timber, a stone plinth and cedar hills behind.",
        eye: V(7.8, 2.05, 11.0), look: V(-0.4, 2.8, 0.4), hold: 3.4
      },
      {
        key: "Engawa", title: "Engawa and the open shoji doors",
        text: "The timber engawa runs along the sample house, with cushions, a tea tray and sliding shoji doors open to the hearth room.",
        eye: V(-1.4, 1.62, 4.15), look: V(-0.9, 1.25, 0.2), hold: 3.1, travel: 4.4,
        via: [V(4.2, 1.9, 8.6), V(1.6, 1.72, 6.2), V(0.5, 1.66, 4.95)],
        lookVia: [V(0.2, 2.4, 4.0), V(-0.4, 1.5, 2.0)]
      },
      {
        key: "Irori", title: "The sunken irori hearth",
        text: "A square timber frame holds the sunken ash bed, and an iron kettle hangs from the bamboo pot hook over the hearth.",
        eye: V(-2.45, 1.64, 2.15), look: V(-0.68, 0.72, 0.62), hold: 3.2, travel: 4.3,
        via: [V(-1.0, 1.63, 3.9), V(-0.7, 1.64, 3.05), V(-1.45, 1.64, 2.5)],
        lookVia: [V(-0.8, 1.2, 2.2), V(-0.7, 0.85, 1.3)]
      },
      {
        key: "Tatami", title: "Tatami room and hanging scroll",
        text: "Tatami mats, a low table and a hanging scroll set the quiet guest room behind its timber partition and shoji screens.",
        eye: V(-2.25, 1.62, -1.3), look: V(-2.65, 0.82, -2.95), hold: 3.1, travel: 4.2,
        via: [V(-2.32, 1.63, 0.4), V(-2.25, 1.63, -0.6), V(-2.23, 1.62, -1.85)],
        lookVia: [V(-2.4, 1.1, -1.8), V(-2.5, 0.95, -2.6)]
      },
      {
        key: "Kitchen", title: "Compact kitchen under the gallery",
        text: "A compact kitchen runs along the back wall, with a new sink, gas stove, tiled splashback and a window over the counter.",
        eye: V(0.8, 1.65, -0.2), look: V(2.3, 1.0, -2.9), hold: 3.0, travel: 4.3,
        via: [V(-0.5, 1.65, 0.3), V(0.15, 1.65, -0.05)],
        lookVia: [V(1.4, 1.3, -1.4), V(2.2, 1.05, -2.5)]
      },
      {
        key: "Gallery", title: "Attic gallery under the thatch",
        text: "From the timber gallery you look across the smoke-darkened rafters to the hearth below, with chests and baskets stored under the eaves.",
        eye: V(1.45, 4.72, -2.76), look: V(-0.7, 1.25, 0.6), hold: 3.3, travel: 5.2,
        via: [V(1.55, 1.72, -0.9), V(1.35, 3.25, -1.55), V(1.3, 4.68, -2.0), V(1.38, 4.72, -2.6)],
        lookVia: [V(1.2, 2.4, -2.4), V(0.2, 1.5, 0.2)]
      }
    ]
  };
};
