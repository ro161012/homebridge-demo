/* Takachiho, Miyazaki — invented 1928 thatched mountain farmhouse (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["takachiho"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const FY = .32;          /* interior floor level */
  const ET = .14;          /* exterior wall thickness */
  let ambClock = 0;

  /* ---------- sky, misty mountains and light ---------- */
  sky("#8fb4cf", "#d7e3dc", "#efe8d8", { fog: "#d8e2dd", fogNear: 24, fogFar: 96 });
  light.hemi("#d6e7f3", "#5c654d", 0.52);
  light.dir("#fff0d2", 2.05, 11, 12.5, 10, { tx: 0, ty: .8, tz: 0, size: 16, map: 1024 });

  /* ---------- palette and procedural surfaces ---------- */
  const extPlaster = mat("#e9e0cf", { map: textures.plaster({ base: "#e9e0cf", rx: 3, ry: 1, seed: 6 }), roughness: .92 });
  const inPlaster = mat("#e5ddcd", { map: textures.plaster({ base: "#e5ddcd", rx: 2, ry: 1, seed: 9 }), roughness: .95 });
  const darkWood = mat("#4a3627", { map: textures.wood({ base: "#4a3627", dark: "#2e2118", light: "#635040", planks: 4, rx: 2, ry: 1, seed: 3 }), roughness: .82 });
  const midWood = mat("#7b5a3d", { map: textures.wood({ base: "#7b5a3d", dark: "#5a402a", light: "#987453", planks: 5, rx: 2, ry: 1, seed: 7 }), roughness: .78 });
  const floorWood = mat("#a57d55", { map: textures.wood({ base: "#a57d55", dark: "#7c593a", light: "#bf976c", planks: 7, rx: 4, ry: 3, seed: 5 }), roughness: .68 });
  const ceilingMat = mat("#6b5038", { map: textures.wood({ base: "#6b5038", dark: "#4d3826", light: "#856748", planks: 8, rx: 4, ry: 3, seed: 11 }), roughness: .85 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#8c7447", dark: "#5c492c", light: "#b79d68", rx: 5, ry: 3, seed: 4 }), roughness: .96 });
  const ridgeMat = mat("#5a4830", { roughness: .9 });
  const stoneMat = mat("#8b877c", { map: textures.stone({ base: "#8b877c", dark: "#625f56", light: "#aba79c", rx: 2, ry: 2 }), roughness: .94 });
  const steepStone = mat("#75736b", { map: textures.stone({ base: "#75736b", dark: "#4f504b", light: "#96948b", rx: 3, ry: 2, seed: 12 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#5f754a", dark: "#435836", light: "#7e9460", rx: 22, ry: 22, seed: 8 }), roughness: .98 });
  const mossMat = mat("#ffffff", { map: textures.grass({ base: "#5f7846", dark: "#445a35", light: "#7d9760", rx: 4, ry: 4, seed: 21 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b5ad9d", dark: "#918b7e", light: "#d5cec1", rx: 5, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efe0", frame: "#4c3626" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .18, side: "double" });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#aaa274", dark: "#6f6b47" }), roughness: .95 });
  const tileTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#dfe2dc"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#aeb4ad"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.18)"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g.fillRect(i * 32 + 3, j * 32 + 3, 12, 3);
  }, { rx: 3, ry: 3 });
  const bathTile = mat("#ffffff", { map: tileTex, roughness: .42 });
  const kitchenFloor = mat("#ffffff", { map: textures.wood({ base: "#b38c63", dark: "#8c6945", light: "#cba67d", planks: 6, rx: 3, ry: 3, seed: 14 }), roughness: .7 });
  const glassMat = basic("#cfe4ea", { transparent: true, opacity: .14, depthWrite: false, side: "double", fog: false });
  const ironMat = mat("#2e3032", { roughness: .42, metalness: .55 });
  const white = mat("#f1eee6", { roughness: .55 });
  const ceramic = mat("#3b4c45", { roughness: .38 });
  const ink = mat("#2a2c2b", { roughness: .55, metalness: .15 });
  const metal = mat("#9aa2a4", { roughness: .34, metalness: .62 });
  const cushionRed = mat("#9a4c38", { map: textures.fabric({ photo: false, base: "#9a4c38", dark: "#763628", light: "#b86750", rx: 2, ry: 2 }), roughness: .94 });
  const cushionBlue = mat("#3d5164", { map: textures.fabric({ photo: false, base: "#3d5164", dark: "#2b3b4b", light: "#536a80", rx: 2, ry: 2 }), roughness: .94 });
  const leafDark = mat("#35533c", { map: textures.grass({ photo: false, base: "#35533c", dark: "#263d2d", light: "#4b6c50", rx: 2, ry: 2 }), roughness: .96 });
  const leafMid = mat("#4c704a", { map: textures.grass({ photo: false, base: "#4c704a", dark: "#385638", light: "#668c60", rx: 2, ry: 2 }), roughness: .96 });
  const leafLight = mat("#6d8f58", { roughness: .95 });
  const mapleMat = mat("#b2502f", { roughness: .92 });
  const mapleGold = mat("#c9853a", { roughness: .92 });
  const deepMist = basic("#dfe8e3", { transparent: true, opacity: .22, depthWrite: false, side: "double", fog: false });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function windowX(x0, x1, z, y0, y1, frame) {
    box(x1 - x0 + .16, .08, .12, darkWood, (x0 + x1) / 2, y1 + .04, z);
    box(x1 - x0 + .16, .08, .12, darkWood, (x0 + x1) / 2, y0 - .04, z);
    box(.08, y1 - y0 + .16, .12, darkWood, x0 - .04, (y0 + y1) / 2, z);
    box(.08, y1 - y0 + .16, .12, darkWood, x1 + .04, (y0 + y1) / 2, z);
    if (frame === "lattice") {
      const n = Math.max(3, Math.round((x1 - x0) / .16));
      for (let i = 1; i < n; i++) box(.035, y1 - y0, .05, darkWood, x0 + (x1 - x0) * i / n, (y0 + y1) / 2, z + .02);
    }
  }

  /* ---------- grounds, forest garden and Takachiho gorge ---------- */
  plane(80, 20.8, grassMat, 0, -.02, -1.6, { rx: -M / 2, cast: false });
  plane(80, 30.5, grassMat, 0, -.02, 30.75, { rx: -M / 2, cast: false });
  /* the gorge cuts across the garden: river, far cliff, boulders and mist */
  const riverMat = mat("#ffffff", { map: textures.water({ base: "#3b6d6b", light: "#8db8b2", dark: "#254c4f", rx: 4, ry: 2, seed: 17 }), roughness: .16, metalness: .2 });
  plane(64, 6.9, riverMat, 0, -1.78, 12.15, { rx: -M / 2, cast: false });
  box(64, .55, .42, steepStone, 0, -.25, 8.82, { cast: false });
  box(64, 3.6, .9, steepStone, 0, -1.55, 15.95, { cast: false });
  [[-9.5, 11.6, 1.3], [-5.8, 12.9, .8], [-2.5, 11.0, .65], [1.2, 13.4, 1.1], [5.4, 11.9, .95], [9.2, 13.8, 1.4], [12.5, 11.4, .7]].forEach(([x, z, s], i) => {
    sphere(s, steepStone, x, -1.7 + s * .32, z, { sy: .72, seg: 9, cast: false, receive: false, ry: i * 1.3 });
  });
  plane(46, 2.4, deepMist, 0, .25, 15.4, { cast: false, receive: false });
  plane(46, 1.5, deepMist, 0, -.45, 15.6, { cast: false, receive: false });
  /* simple plank footbridge across the gorge to the left of the garden path */
  {
    const bx = 2.9;
    for (let i = 0; i < 9; i++) box(1.25, .06, .62, midWood, bx, .12, 8.85 + i * .82, { cast: false });
    [-.58, .58].forEach(dx => {
      box(.08, .09, 7.4, darkWood, bx + dx, .02, 12.2, { cast: false });
      box(.07, .86, .07, darkWood, bx + dx, .55, 8.7);
      box(.07, .86, .07, darkWood, bx + dx, .55, 12.2);
      box(.07, .86, .07, darkWood, bx + dx, .55, 15.65);
      box(.06, .06, 7.0, midWood, bx + dx, .95, 12.18);
    });
  }
  /* far hills and valley walls */
  const hillA = mat("#6f866c", { roughness: .97 });
  const hillB = mat("#7f947d", { roughness: .97 });
  const hillC = mat("#93a596", { roughness: .97 });
  sphere(22, hillA, -24, 1.5, 34, { sx: 1.25, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(25, hillB, 10, 2.6, 42, { sx: 1.3, sy: .42, sz: .85, seg: 20, cast: false, receive: false });
  sphere(20, hillA, 32, 1.2, 30, { sx: 1.15, sy: .4, sz: .78, seg: 18, cast: false, receive: false });
  sphere(26, hillC, -6, 2.0, 55, { sx: 1.35, sy: .44, sz: .8, seg: 22, cast: false, receive: false });
  /* gravel path from the engawa to a small viewing deck above the gorge */
  box(1.24, .045, 4.4, gravelMat, -1.35, .012, 5.62, { cast: false });
  box(1.55, .05, .42, stoneMat, -1.35, .09, 3.82, { cast: false });
  box(1.75, .05, .36, stoneMat, -1.35, .05, 4.12, { cast: false });
  box(2.7, .12, 2.1, midWood, -1.35, .02, 7.55, { cast: false });
  for (let i = 0; i < 6; i++) box(2.74, .025, .04, darkWood, -1.35, .09, 6.6 + i * .38, { cast: false });
  [-2.62, -.08].forEach(x => box(.07, .72, .07, darkWood, x, .45, 8.45));
  box(.07, .06, 2.1, midWood, -2.62, .78, 7.55);
  box(.07, .06, 2.1, midWood, -.08, .78, 7.55);
  /* stone lantern, rocks, shrubs and garden maples */
  function lantern(x, z, s) {
    const sc = s || 1;
    cyl(.32 * sc, .38 * sc, .2 * sc, 8, stoneMat, x, .1 * sc, z);
    cyl(.14 * sc, .17 * sc, 1.0 * sc, 8, stoneMat, x, .7 * sc, z);
    box(.62 * sc, .12 * sc, .62 * sc, stoneMat, x, 1.28 * sc, z);
    box(.38 * sc, .38 * sc, .38 * sc, stoneMat, x, 1.53 * sc, z);
    plane(.2 * sc, .22 * sc, basic("#ffd898", { side: "double" }), x, 1.53 * sc, z + .2 * sc);
    cyl(.08 * sc, .52 * sc, .34 * sc, 4, stoneMat, x, 1.89 * sc, z, { ry: M / 4 });
    sphere(.1 * sc, stoneMat, x, 2.12 * sc, z, { seg: 8 });
  }
  lantern(-3.4, 5.0, 1.05);
  [[-3.0, 6.4, .42, .65], [-.1, 5.1, .32, .52], [1.9, 5.6, .5, .7], [3.9, 7.2, .36, .55], [-4.5, 7.4, .55, .8]].forEach(([x, z, r, sy], i) => sphere(r, stoneMat, x, r * .4, z, { sy, seg: 8, cast: false, ry: i }));
  function shrub(x, z, r, m, sy) {
    sphere(r, m || leafMid, x, r * (sy || .75) * .85, z, { sx: 1.15, sy: sy || .75, sz: 1.05, seg: 9, cast: false, receive: false, ry: x * .7 + z });
  }
  [[-5.8, 4.4, .62], [-4.2, 3.4, .42], [-5.3, 7.6, .54], [.6, 4.4, .46], [2.1, 3.9, .58], [4.4, 4.7, .52], [5.5, 6.4, .68], [-6.2, 1.0, .46], [5.9, .6, .5], [-6.1, -.7, .6]].forEach(([x, z, r], i) => shrub(x, z, r, i % 3 ? leafMid : leafDark));
  sphere(.55, mossMat, -2.4, .05, 8.15, { sx: 1.5, sy: .14, sz: .75, seg: 12, cast: false });
  sphere(.45, mossMat, .4, .04, 7.9, { sx: 1.4, sy: .12, sz: .8, seg: 12, cast: false });
  /* trees: Japanese cedar and a few autumn maples */
  const cedarA = mat("#2f4a37", { roughness: .96 });
  const cedarB = mat("#3a5a42", { roughness: .96 });
  const cedarC = mat("#294232", { roughness: .96 });
  function cedar(x, z, h, tone) {
    cyl(.08, .14, h * .48, 7, darkWood, x, h * .24 - .02, z, { cast: false, receive: false });
    const m = [cedarA, cedarB, cedarC][tone % 3], rad = h * .21;
    for (let k = 0; k < 4; k++) {
      const rr = rad * (1 - k * .21), ch = h * (.30 - k * .035), yy = h * (.40 + k * .16);
      cyl(0, rr, ch, 10, m, x + (k % 2 ? .055 : -.045) * (1 + k * .2), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, rad * .25, h * .15, 9, m, x, h * .9, z, { cast: false, receive: false });
  }
  [[-9.5, -1.5, 7.2, 0], [-8.7, -5.2, 8.0, 1], [-4.4, -7.4, 7.6, 2], [1.8, -8.2, 8.4, 0], [7.2, -6.6, 7.8, 1], [9.8, -2.0, 7.0, 2], [10.4, 3.2, 8.2, 0], [-10.6, 4.0, 7.5, 1],
   [-8.0, 17.4, 7.8, 2], [-3.4, 18.6, 8.4, 0], [4.0, 19.0, 7.6, 1], [9.4, 17.8, 8.2, 2], [14.5, 22.0, 9.0, 0], [-15.0, 23.0, 8.6, 1], [1.0, 27.0, 9.2, 2]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  function maple(x, z, h, m) {
    cyl(.08, .13, h * .58, 7, darkWood, x, h * .29, z, { cast: false, receive: false });
    [[.0, .0], [.42, .18], [-.36, .3], [.08, -.42]].forEach(([dx, dz], i) => cyl(.035, .06, h * .36, 6, darkWood, x + dx * h * .2, h * .58 + i * .04, z + dz * h * .2, { rz: (i - 1.4) * .38, rx: (i % 2 ? .25 : -.2), cast: false, receive: false }));
    [[0, .0, h * .28], [.62, .2, h * .22], [-.58, .22, h * .23], [.15, -.55, h * .21], [-.1, .66, h * .2]].forEach(([dx, dz, r], k) => sphere(r, k % 2 ? m : (m === mapleMat ? mapleGold : mapleMat), x + dx, h * .76 + (dx ? .05 : .2), z + dz, { sx: 1.15, sy: .72, sz: 1.05, seg: 10, cast: false, receive: false }));
  }
  maple(-4.9, 5.8, 4.6, mapleMat);
  maple(4.4, 6.0, 4.2, mapleGold);
  maple(-7.2, 6.8, 4.0, mapleGold);
  /* small thatched storehouse and firewood stack west of the house */
  box(2.8, 2.25, 2.9, extPlaster, -7.8, 1.12, -1.3);
  box(.2, .2, .2, darkWood, -9.15, 2.25, -2.7);
  box(3.5, .44, 3.7, thatchMat, -7.8, 2.62, -1.3, { rx: .1 });
  box(1.0, 1.86, .08, darkWood, -7.2, 1.0, .18);
  box(.82, 1.62, .03, midWood, -7.2, 1.0, .24);
  for (let i = 0; i < 6; i++) box(.38, .13, .42, midWood, -6.2, .09 + i * .13, 2.45 + (i % 2) * .04, { ry: .04 * i });

  /* ---------- exterior shell, thatched roof and engawa ---------- */
  /* stone plinth and timber sills */
  box(10.8, .34, 5.96, stoneMat, 0, .15, -.5);
  box(10.9, .12, 6.04, darkWood, 0, FY - .04, -.5);
  /* north wall z = -3.4 with two shoji windows */
  wallX(-5.2, -2.8, -3.4, FY, 3.0, ET);
  wallX(-2.8, -1.2, -3.4, FY, 1.4, ET);
  wallX(-2.8, -1.2, -3.4, 2.4, 3.0, ET);
  wallX(-1.2, 2.4, -3.4, FY, 3.0, ET);
  wallX(2.4, 4.2, -3.4, FY, 1.4, ET);
  wallX(2.4, 4.2, -3.4, 2.4, 3.0, ET);
  wallX(4.2, 5.2, -3.4, FY, 3.0, ET);
  plane(1.6, 1.0, shojiMat, -2.0, 1.9, -3.32);
  plane(1.8, 1.0, shojiMat, 3.3, 1.9, -3.32);
  windowX(-2.8, -1.2, -3.32, 1.4, 2.4, "plain");
  windowX(2.4, 4.2, -3.32, 1.4, 2.4, "plain");
  /* south wall z = 2.4: entry door, wide engawa opening, kitchen window */
  wallX(-5.2, -4.85, 2.4, FY, 3.0, ET);
  wallX(-4.85, -3.75, 2.4, 2.35, 3.0, ET);
  box(1.02, 2.02, .06, darkWood, -4.3, 1.35, 2.38);
  box(.86, 1.78, .035, glassMat, -4.3, 1.35, 2.42, { cast: false });
  box(.64, 1.46, .025, midWood, -4.3, 1.35, 2.35);
  wallX(-3.75, -3.3, 2.4, FY, 3.0, ET);
  wallX(-3.3, .55, 2.4, 2.35, 3.0, ET);
  box(.17, 2.7, .17, darkWood, -3.3, FY + 1.35, 2.4);
  box(.17, 2.7, .17, darkWood, .55, FY + 1.35, 2.4);
  wallX(.55, 1.5, 2.4, FY, 3.0, ET);
  wallX(1.5, 2.0, 2.4, FY, 3.0, ET);
  wallX(2.0, 3.1, 2.4, FY, 1.3, ET);
  wallX(2.0, 3.1, 2.4, 2.25, 3.0, ET);
  wallX(3.1, 5.2, 2.4, FY, 3.0, ET);
  plane(1.1, .95, glassMat, 2.55, 1.775, 2.36);
  windowX(2.0, 3.1, 2.345, 1.3, 2.25, "lattice");
  /* west wall x = -5.2 with living-room window */
  wallZ(-3.4, -.3, -5.2, FY, 3.0, ET);
  wallZ(-.3, .9, -5.2, FY, 1.35, ET);
  wallZ(-.3, .9, -5.2, 2.25, 3.0, ET);
  wallZ(.9, 2.4, -5.2, FY, 3.0, ET);
  plane(1.2, .9, shojiMat, -5.13, 1.8, .3, { ry: M / 2 });
  box(.12, .08, 1.36, darkWood, -5.13, 2.29, .3);
  box(.12, .08, 1.36, darkWood, -5.13, 1.31, .3);
  [1, 2, 3].forEach(i => box(.06, .9, .04, darkWood, -5.17, 1.8, -.3 + i * .3));
  /* east wall x = 5.2 with frosted bath window */
  wallZ(-3.4, 1.35, 5.2, FY, 3.0, ET);
  wallZ(1.35, 1.95, 5.2, FY, 1.8, ET);
  wallZ(1.35, 1.95, 5.2, 2.35, 3.0, ET);
  wallZ(1.95, 2.4, 5.2, FY, 3.0, ET);
  const frosted = mat("#e7f0ee", { transparent: true, opacity: .7, roughness: .38, emissive: "#e6f2f0", emissiveIntensity: .28, side: "double" });
  plane(.6, .55, frosted, 5.13, 2.075, 1.65, { ry: -M / 2 });
  box(.1, .06, .74, darkWood, 5.13, 1.79, 1.65);
  box(.1, .06, .74, darkWood, 5.13, 2.36, 1.65);
  /* lower timber cladding and corner posts */
  box(10.5, .72, .035, darkWood, 0, FY + .36, -3.48);
  box(.035, .72, 5.84, darkWood, -5.28, FY + .36, -.5);
  box(.035, .72, 5.84, darkWood, 5.28, FY + .36, -.5);
  [[-5.2, -3.4], [5.2, -3.4], [-5.2, 2.4], [5.2, 2.4]].forEach(([x, z]) => box(.2, 2.72, .2, darkWood, x, FY + 1.36, z));
  box(10.62, .16, .18, darkWood, 0, 3.0, -3.48);
  box(10.62, .16, .18, darkWood, 0, 3.0, 2.48);
  box(.18, .16, 5.96, darkWood, -5.28, 3.0, -.5);
  box(.18, .16, 5.96, darkWood, 5.28, 3.0, -.5);
  /* posts and beams framing the open engawa side */
  box(6.32, .18, .2, darkWood, -1.03, 2.68, 2.4);
  box(2.5, .16, .18, darkWood, -4.35, 2.4, 2.4);
  /* thatched gable roof (thick hipped slabs, ridge cap and crossed ridge poles) */
  const roofRidgeY = 4.52, roofAng = .44;
  box(12.1, .52, 4.05, thatchMat, 0, 3.66, -2.332, { rx: -roofAng });
  box(12.1, .52, 4.05, thatchMat, 0, 3.66, 1.332, { rx: roofAng });
  cyl(.3, .32, 12.35, 12, ridgeMat, 0, 4.56, -.5, { rz: M / 2 });
  box(12.4, .16, .26, ridgeMat, 0, 4.82, -.5);
  [-5.42, -2.9, -.5, 1.9, 4.4].forEach(x => cyl(.07, .08, 1.5, 6, darkWood, x, 4.94, -.5, { rx: M / 2 }));
  [-5.15, 5.15].forEach(x => {
    cyl(.055, .065, 1.75, 6, darkWood, x, 5.15, -.5, { rx: .58 });
    cyl(.055, .065, 1.75, 6, darkWood, x, 5.15, -.5, { rx: -.58 });
  });
  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 0); gShape.lineTo(3.55, 0); gShape.lineTo(0, 1.62); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-5.23, 5.23].forEach(x => {
    const g = new T.Mesh(gGeo, mat("#e9e0cf", { map: textures.plaster({ base: "#e9e0cf", rx: 2, ry: 1, seed: 6 }), side: "double" }));
    g.position.set(x, 3.0, -.5); g.rotation.y = M / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
    box(.2, .18, 7.2, darkWood, x + (x > 0 ? .06 : -.06), 3.02, -.5);
  });
  /* deep thatch eave trim */
  box(12.25, .12, .26, ridgeMat, 0, 2.98, -4.04);
  box(12.25, .12, .26, ridgeMat, 0, 2.98, 3.04);
  /* engawa deck, lean-to eave, posts, rail and open shoji panels */
  box(6.9, .1, 1.34, midWood, -1.86, .26, 3.05);
  box(7.15, .22, 1.95, thatchMat, -1.8, 2.48, 2.98, { rx: .16 });
  box(7.1, .07, 1.86, darkWood, -1.8, 2.35, 2.98, { rx: .16 });
  const exPostX = [-5.02, -3.15, -.7, 1.25];
  exPostX.forEach(x => {
    cyl(.07, .085, 2.06, 8, darkWood, x, 1.33, 3.66);
    box(.26, .1, .26, stoneMat, x, .05, 3.66, { cast: false });
  });
  box(6.75, .12, .12, darkWood, -1.88, 2.3, 3.66);
  /* low rail, open at the middle for the garden step */
  box(2.36, .07, .09, midWood, 1.2, .86, 3.66);
  box(.07, .64, .07, midWood, .06, .6, 3.66);
  box(1.95, .07, .09, midWood, -4.05, .86, 3.66);
  box(.07, .64, .07, midWood, -4.98, .6, 3.66);
  [-4.5, -3.55].forEach(x => box(.05, .6, .05, midWood, x, .62, 3.66));
  /* shoji panels parked against the wall left of the wide opening */
  [-3.86, -2.95].forEach((x, i) => {
    box(.86, 2.02, .05, darkWood, x, 1.35, 2.55 + i * .02);
    plane(.74, 1.86, shojiMat, x, 1.35, 2.6 + i * .02);
    box(.86, .1, .06, darkWood, x, 2.4, 2.56 + i * .02);
    box(.86, .1, .06, darkWood, x, .4, 2.56 + i * .02);
  });
  /* shoji pocket door parked beside the tatami-room opening */
  box(.05, 2.0, .88, darkWood, 1.57, 1.34, -.8);
  plane(.74, 1.86, shojiMat, 1.605, 1.34, -.8, { ry: M / 2 });

  /* ---------- floors, ceiling and interior partitions ---------- */
  plane(6.5, 5.55, floorWood, -1.78, FY + .004, -.5, { rx: -M / 2 });
  plane(3.52, 2.68, tatamiMat, 3.32, FY + .014, -1.91, { rx: -M / 2 });
  box(3.5, .02, .06, darkWood, 3.32, FY + .026, -3.22, { cast: false });
  box(3.5, .02, .06, darkWood, 3.32, FY + .026, -2.25, { cast: false });
  box(.06, .02, 2.64, darkWood, 1.62, FY + .026, -1.91, { cast: false });
  box(.06, .02, 2.64, darkWood, 5.02, FY + .026, -1.91, { cast: false });
  plane(3.52, 2.84, kitchenFloor, 3.32, FY + .014, .87, { rx: -M / 2 });
  plane(1.36, 1.38, bathTile, 4.42, FY + .024, 1.59, { rx: -M / 2 });
  box(10.38, .06, 5.72, ceilingMat, 0, 2.94, -.5);
  [-2.4, -.55, 1.25].forEach(z => box(10.2, .16, .16, darkWood, 0, 2.66, z));
  [-.7, 1.48].forEach(x => box(.15, .16, 5.5, darkWood, x, 2.66, -.5));
  /* partition x = 1.48 with wide openings to the tatami room and kitchen */
  wallZ(-3.3, -2.3, 1.48, FY, 2.95, .12, inPlaster);
  wallZ(-2.3, -1.3, 1.48, 2.42, 2.95, .12, inPlaster);
  wallZ(-1.3, .2, 1.48, FY, 2.95, .12, inPlaster);
  wallZ(.2, 1.8, 1.48, 2.42, 2.95, .12, inPlaster);
  wallZ(1.8, 2.3, 1.48, FY, 2.95, .12, inPlaster);
  [[-2.3], [-1.3], [.2], [1.8]].forEach(([z]) => box(.17, 2.1, .13, darkWood, 1.48, FY + 1.05, z));
  box(.17, .15, 1.16, darkWood, 1.48, 2.36, -1.8);
  box(.17, .15, 1.76, darkWood, 1.48, 2.36, 1.0);
  /* divider between the tatami room and kitchen (z = -0.55) */
  wallX(1.48, 5.2, -.55, FY, 2.95, .12, inPlaster);
  box(3.68, .17, .15, darkWood, 3.34, 2.66, -.55);
  /* bath enclosure inside the kitchen corner (x 3.65..5.2, z 0.8..2.4) */
  wallZ(.8, 1.25, 3.65, FY, 2.95, .1, inPlaster);
  wallZ(1.25, 2.05, 3.65, 2.28, 2.95, .1, inPlaster);
  wallZ(2.05, 2.3, 3.65, FY, 2.95, .1, inPlaster);
  wallX(3.65, 5.2, .8, FY, 2.95, .1, inPlaster);
  box(.16, .13, .86, darkWood, 3.65, 2.26, 1.65);
  box(.16, 2.06, .1, darkWood, 3.65, FY + 1.02, 1.25);
  box(.16, 2.06, .1, darkWood, 3.65, FY + 1.02, 2.05);
  box(.05, 1.98, .72, darkWood, 3.58, 1.33, 1.34);
  plane(.6, 1.78, glassMat, 3.54, 1.33, 1.34, { ry: -M / 2 });
  /* tiled inner faces of the bath */
  box(1.42, 2.05, .03, bathTile, 4.42, FY + 1.06, .865);
  box(1.42, 2.05, .03, bathTile, 4.42, FY + 1.06, 2.345);
  box(.03, 2.05, 1.42, bathTile, 5.155, FY + 1.06, 1.6);
  box(.03, 2.05, .35, bathTile, 3.71, FY + 1.06, 1.03);
  box(.03, 2.05, .22, bathTile, 3.71, FY + 1.06, 2.14);
  box(.03, .62, .78, bathTile, 3.71, FY + 1.78, 1.65);

  /* ---------- living room: sunken irori, hanging kettle and tansu ---------- */
  const ashMat = mat("#a8a49b", { roughness: .97 });
  box(1.32, .12, 1.32, darkWood, -2.55, FY + .055, -.55);
  box(.98, .07, .98, ashMat, -2.55, FY + .075, -.55);
  box(.78, .06, .78, mat("#c2bdb1", { roughness: .98 }), -2.55, FY + .095, -.55);
  [[-.54, 0, 1.36, .15, .14], [.54, 0, 1.36, .15, .14], [0, -.54, .15, .14, 1.36], [0, .54, .15, .14, 1.36]].forEach(([dx, dz, w, h, d]) => box(w, h + .05, d, darkWood, -2.55 + dx, FY + .09, -.55 + dz));
  [[-.12, -.04, .09], [.13, .06, .08], [.02, .15, .07], [-.05, -.17, .06], [.17, -.14, .065]].forEach(([dx, dz, s], i) => box(s, s * .8, s, i % 2 ? ink : darkWood, -2.55 + dx, FY + .13, -.55 + dz, { ry: i * .7 }));
  [.34, .74].forEach(s => { cyl(.035, .045, s, 7, darkWood, -2.55 - s * .5, FY + .13, -.55 + s * .42, { rz: M / 2 + .3, ry: .4 }); cyl(.035, .045, s, 7, darkWood, -2.55 + s * .46, FY + .14, -.55 - s * .38, { rz: M / 2 - .4, ry: .6 }); });
  const flameMat = mat("#ff9a35", { emissive: "#ff7a1e", emissiveIntensity: 2.1, transparent: true, opacity: .9, roughness: .6 });
  const flameMat2 = mat("#ffd06a", { emissive: "#ffb23e", emissiveIntensity: 2.2, transparent: true, opacity: .85, roughness: .6 });
  const flames = [[0, 0, .46, 1], [-.13, .07, .34, .8], [.14, -.05, .31, .72], [.02, .16, .25, .65]].map(([dx, dz, h, s], i) => {
    const f = cyl(0, .105 * s, h, 7, i % 2 ? flameMat2 : flameMat, -2.55 + dx, FY + .12 + h / 2, -.55 + dz);
    f.material.depthWrite = false; return f;
  });
  const glow = light.point("#ffb469", 1.05, -2.55, 1.1, -.55, { distance: 6.8, decay: 1.3 });
  const hearthGlow = sphere(.42, basic("#ffb56a", { transparent: true, opacity: .11, depthWrite: false, fog: false, side: "double" }), -2.55, FY + .25, -.55, { cast: false, receive: false, sy: .55 });
  cyl(.022, .024, 1.34, 7, ironMat, -2.55, 2.26, -.55);
  box(.22, .055, .16, darkWood, -2.55, 1.72, -.55);
  box(.035, .55, .035, darkWood, -2.55, 1.55, -.425, { rx: .22 });
  const kettle = sphere(.165, ironMat, -2.55, 1.18, -.55, { sy: .82, seg: 12 });
  cyl(.052, .07, .055, 10, ironMat, -2.55, 1.33, -.55);
  cyl(.025, .038, .22, 7, ironMat, -2.39, 1.2, -.55, { rz: -.85 });
  cyl(.018, .022, .3, 7, ironMat, -2.55, 1.4, -.55, { rx: M / 2 });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.09, basic("#f4f5f0", { transparent: true, opacity: .12, depthWrite: false, fog: false }), -2.36, 1.35, -.55, { cast: false, receive: false });
    sp.userData.ph = i / 4; steam.push(sp);
  }
  rbox(.62, .085, .62, .05, cushionRed, -2.55, FY + .06, .34, { ry: .1 });
  rbox(.62, .085, .62, .05, cushionBlue, -3.45, FY + .06, -.55, { ry: -.08 });
  rbox(.62, .085, .62, .05, cushionRed, -1.72, FY + .06, -.55, { ry: .12 });
  rbox(.58, .08, .58, .04, cushionBlue, -2.5, FY + .06, -1.42, { ry: .05 });
  rbox(1.2, .96, .48, .04, midWood, -4.3, FY + .48, -3.0);
  [0, 1, 2, 3].forEach(i => box(.98, .015, .02, darkWood, -4.3, FY + .22 + i * .2, -2.75, { cast: false }));
  [0, 1, 2, 3].forEach(i => { box(.12, .025, .03, metal, -4.52, FY + .3 + i * .2, -2.74, { cast: false }); box(.12, .025, .03, metal, -4.08, FY + .3 + i * .2, -2.74, { cast: false }); });
  const scrollMat = mat("#ffffff", { roughness: .95, map: tex(64, 128, (g, w, h) => {
    g.fillStyle = "#efe7d3"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#33302b"; g.lineWidth = 4; g.beginPath(); g.arc(w / 2, h * .4, 15, .5, 5.8); g.stroke();
    g.fillStyle = "#33302b"; g.fillRect(w / 2 - 11, h * .76, 22, 2); g.fillRect(w / 2 - 7, h * .83, 14, 2);
  }, { wrap: false }) });
  plane(.5, 1.05, scrollMat, -4.3, 1.95, -3.315);
  box(.58, .04, .05, darkWood, -4.3, 2.5, -3.3);
  box(.58, .04, .05, darkWood, -4.3, 1.4, -3.3);
  cyl(.015, .018, 1.15, 6, darkWood, -3.2, 2.32, -3.25, { rz: M / 2 });
  [1.9, 2.1, 2.25].forEach((y, i) => cyl(.07 - i * .012, .085 - i * .012, .015, 9, ceramic, -3.62 + i * .34, y + .32, -3.25, { rx: M / 2 }));
  /* drying rack hanging near the ceiling and a paper pendant lamp */
  [[-1.1, 0], [-1.1, .7]].forEach(([x, z], i) => cyl(.012, .012, .72, 5, darkWood, x, 2.58, -.1 + z * .8, { rz: i ? M / 2 : 0 }));
  cyl(.25, .22, .22, 14, mat("#f3e8cd", { emissive: "#ffe2ae", emissiveIntensity: .28, roughness: .85, side: "double" }), -1.2, 2.52, .15);

  /* ---------- tatami guest room ---------- */
  box(.42, .11, 1.36, darkWood, 4.92, FY + .055, -2.15);
  box(.035, .1, 1.34, midWood, 4.71, FY + .05, -2.15);
  plane(.5, 1.05, scrollMat, 5.11, FY + 1.28, -2.15, { ry: -M / 2 });
  box(.05, .04, .58, darkWood, 5.1, FY + 1.86, -2.15);
  box(.05, .04, .58, darkWood, 5.1, FY + .7, -2.15);
  cyl(.07, .09, .3, 12, ceramic, 4.9, FY + .27, -1.6);
  sphere(.11, leafMid, 4.9, FY + .5, -1.6, { sx: 1.2, sy: .8, seg: 8 });
  box(1.25, .075, .82, midWood, 4.02, FY + .24, -2.02);
  [[-.52, -.32], [.52, -.32], [-.52, .32], [.52, .32]].forEach(([dx, dz]) => box(.075, .2, .075, darkWood, 4.02 + dx, FY + .1, -2.02 + dz));
  cyl(.07, .055, .09, 10, ceramic, 3.84, FY + .32, -2.04);
  cyl(.035, .045, .055, 9, white, 4.14, FY + .3, -1.92);
  cyl(.035, .045, .055, 9, white, 4.28, FY + .3, -2.16);
  box(.28, .025, .2, mat("#8c6e57", { roughness: .85 }), 4.03, FY + .29, -1.98, { ry: .2 });
  rbox(.56, .08, .56, .04, cushionBlue, 3.2, FY + .09, -1.34, { ry: .22 });
  rbox(.56, .08, .56, .04, cushionRed, 4.68, FY + .09, -2.92, { ry: -.1 });
  rbox(1.12, .86, .4, .04, midWood, 2.32, FY + .43, -.84);
  [0, 1, 2].forEach(i => box(.9, .015, .02, darkWood, 2.32, FY + .24 + i * .2, -.63, { cast: false }));
  cyl(.2, .18, .2, 14, mat("#f3e8cd", { emissive: "#ffe2ae", emissiveIntensity: .24, roughness: .85, side: "double" }), 3.5, 2.46, -1.8);
  const kitchenLight = light.point("#ffe0b6", .55, 2.6, 2.3, .8, { distance: 6.2, decay: 1.35 });
  const bathLight = light.point("#e6f2ff", .48, 4.35, 2.3, 1.55, { distance: 4.8, decay: 1.3 });

  /* ---------- renewed kitchen: counter, sink, cooktop, fridge ---------- */
  const cabMat = mat("#e6dfd1", { roughness: .62 });
  const doorMat = mat("#d7cdb9", { roughness: .66 });
  const counterMat = mat("#6d6961", { roughness: .34, metalness: .12 });
  box(1.7, .82, .6, cabMat, 2.62, FY + .41, -.18);
  box(1.78, .07, .68, counterMat, 2.62, FY + .855, -.17);
  [1.98, 2.38, 2.78, 3.18].forEach(x => {
    box(.36, .7, .025, doorMat, x, FY + .43, .135);
    box(.11, .025, .03, metal, x + .08, FY + .64, .16, { cast: false });
  });
  box(.54, .04, .4, metal, 2.96, FY + .9, -.17);
  box(.46, .025, .32, mat("#8d9496", { roughness: .3, metalness: .5 }), 2.96, FY + .91, -.17, { cast: false });
  cyl(.022, .022, .3, 8, metal, 2.96, FY + 1.05, -.42);
  cyl(.018, .018, .24, 8, metal, 2.9, FY + 1.2, -.33, { rz: M / 2, ry: .3 });
  box(.48, .028, .38, ink, 2.06, FY + .905, -.17);
  [1.92, 2.2].forEach(x => { cyl(.105, .105, .018, 14, metal, x, FY + .928, -.17); cyl(.07, .07, .021, 14, ink, x, FY + .93, -.17); });
  box(.62, .2, .46, metal, 2.06, FY + 1.96, -.3);
  box(.28, .72, .24, metal, 2.06, 2.64, -.38);
  box(1.02, .56, .3, midWood, 2.95, 2.16, -.34);
  [2.7, 3.2].forEach(x => { box(.46, .48, .025, midWood, x, 2.16, -.18); box(.04, .12, .035, metal, x + (x < 2.95 ? .16 : -.16), 2.16, -.155, { cast: false }); });
  cyl(.075, .075, .16, 10, ceramic, 2.6, FY + .99, -.2);
  cyl(.08, .065, .11, 12, mat("#d9d6cd", { roughness: .5 }), 2.74, FY + .97, -.32);
  box(.26, .025, .2, mat("#8c6e57", { roughness: .85 }), 2.25, FY + .92, -.28, { ry: .18 });
  box(.68, 1.72, .66, white, 3.12, FY + .86, .52);
  box(.02, .68, .6, mat("#d6d4cd", { roughness: .55 }), 2.78, FY + 1.36, .52, { cast: false });
  box(.03, .38, .035, metal, 2.74, FY + 1.24, .32, { cast: false });
  box(.03, .38, .035, metal, 2.74, FY + .78, .32, { cast: false });
  box(1.1, .035, .2, midWood, 2.95, 1.66, -.4);
  [2.52, 2.72, 2.94, 3.14].forEach((x, i) => cyl(.05, .055, .16 + (i % 2) * .04, 9, i % 2 ? ceramic : white, x, 1.77 + (i % 2) * .02, -.4));
  box(.04, .46, .04, darkWood, 2.33, 1.52, -.44);
  box(.04, .46, .04, darkWood, 3.36, 1.52, -.44);
  cyl(.026, .03, .34, 7, metal, 1.78, 1.95, -.42);
  const kitchenKettle = sphere(.1, metal, 1.78, 1.7, -.42, { sy: .82, seg: 10 });
  rbox(.42, .3, .32, .04, mat("#b08a56", { map: textures.thatch({ photo: false, base: "#b08a56", dark: "#88673b", light: "#caa771", rx: 2, ry: 2 }), roughness: .9 }), 3.28, FY + .15, 1.8);

  /* ---------- rebuilt bathroom with cedar tub ---------- */
  const bathWaterMat = mat("#e8f4f1", { map: textures.water({ base: "#6f9792", light: "#a9c7bf", dark: "#547c7a", rx: 2, ry: 1, seed: 16 }), roughness: .2, metalness: .1 });
  rbox(.95, .62, 1.18, .12, midWood, 4.48, FY + .33, 1.5);
  plane(.79, 1.02, bathWaterMat, 4.48, FY + .648, 1.5, { rx: -M / 2, cast: false });
  [3.99, 4.97].forEach(x => box(.045, .055, 1.24, midWood, x, FY + .655, 1.5));
  [.9, 2.1].forEach(z => box(.98, .055, .045, midWood, 4.48, FY + .655, z));
  rbox(.36, .24, .32, .03, midWood, 3.99, FY + .12, 1.48);
  cyl(.13, .11, .2, 10, midWood, 4.13, FY + .1, 1.92);
  cyl(.02, .02, 1.24, 7, metal, 5.08, FY + 1.12, 1.18);
  cyl(.085, .085, .035, 12, metal, 5.0, FY + 1.72, 1.13, { rz: .65 });
  box(.04, .05, .42, metal, 5.06, FY + 1.08, 1.86, { cast: false });
  [1.74, 1.88].forEach((z, i) => cyl(.045, .05, .15 + i * .03, 9, i ? ceramic : mat("#7fa1ad", { roughness: .45 }), 5.05, FY + 1.18, z));
  box(.48, .035, .18, midWood, 5.02, FY + 1.0, 1.9);
  rbox(.26, .035, .17, .015, white, 4.96, FY + .02, 2.22, { ry: .1 });

  /* ---------- garden stone basin beside the path ---------- */
  cyl(.34, .41, .24, 10, stoneMat, -2.45, .12, 4.85);
  cyl(.25, .25, .03, 12, mat("#4f7774", { roughness: .2, metalness: .2 }), -2.45, .255, 4.85);
  cyl(.035, .045, .72, 6, midWood, -2.82, .5, 4.66, { rx: .5, rz: .5 });
  box(1.9, .12, .55, stoneMat, -1.35, .02, 4.58, { cast: false });

  /* ---------- light animation: flames, steam, river and maples ---------- */
  const swayMaples = [];
  ctx.scene.traverse(o => { if (o.isMesh && (o.material === mapleMat || o.material === mapleGold)) swayMaples.push({ m: o, rx: o.rotation.x, rz: o.rotation.z, ph: o.position.x * 1.3 + o.position.z * .7 }); });
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    ambClock += dt;
    const t = ambClock;
    flames.forEach((f, i) => {
      f.scale.y = 1 + Math.sin(now * .0046 + i * 2.1) * .16;
      f.scale.x = f.scale.z = 1 + Math.sin(now * .0058 + i) * .07;
      f.rotation.y = now * .0007 + i;
      f.rotation.z = Math.sin(now * .0032 + i * 1.7) * .06;
    });
    glow.intensity = 1.02 + Math.sin(now * .003) * .05;
    hearthGlow.material.opacity = .105 + Math.sin(now * .0034) * .02;
    steam.forEach((sp, i) => {
      const p = ((now * .00021 + sp.userData.ph) % 1 + 1) % 1;
      sp.position.set(-2.38 + p * .1 + Math.sin(p * 6.283 + i) * .04, 1.36 + p * .72, -.55 + Math.cos(p * 5.1 + i * 1.4) * .04);
      const sc = .1 + p * .5;
      sp.scale.set(sc, sc * .92, sc);
      sp.material.opacity = Math.min(.14, p * .6) * (1 - p) * (1 - p) * 1.45;
    });
    if (riverMat.map) {
      riverMat.map.offset.x = (riverMat.map.offset.x + dt * .012) % 1;
      riverMat.map.offset.y = (riverMat.map.offset.y + dt * .004) % 1;
    }
    if (bathWaterMat.map) bathWaterMat.map.offset.x = Math.sin(t * .2) * .02;
    for (let i = 0; i < swayMaples.length; i++) {
      const s = swayMaples[i];
      s.m.rotation.z = s.rz + Math.sin(t * .9 + s.ph) * .028;
      s.m.rotation.x = s.rx + Math.cos(t * .72 + s.ph) * .018;
    }
  });

  return {
    fov: 61,
    exposure: .98,
    shots: [
      {
        key: "Arrival", title: "A thatched house above the gorge",
        text: "This sample 1920s farmhouse sits among cedars and autumn maples, with a deep thatched roof and open engawa facing the garden.",
        eye: V(9.2, 2.45, 10.6), look: V(0, 1.7, .2), hold: 3.4, travel: 5.0,
        via: [V(7.6, 2.3, 7.2), V(3.0, 1.95, 4.6), V(.7, 1.74, 3.25), V(-.5, 1.74, 2.1)],
        lookVia: [V(4.2, 1.55, 3.0), V(0, 1.35, 1.0)]
      },
      {
        key: "Irori", title: "The sunken hearth at the centre",
        text: "A square irori fills the living room floor, with an iron kettle hanging over charcoal and red cushions set around the warm hearth.",
        eye: V(-.85, FY + 1.42, 1.05), look: V(-2.55, FY + .42, -.55), hold: 3.2, travel: 5.0,
        via: [V(-.1, FY + 1.42, 1.45), V(-.45, FY + 1.42, .65)],
        lookVia: [V(-2.4, 1.35, -.5), V(-2.55, 1.1, -.55)]
      },
      {
        key: "Tatami", title: "A quiet tatami guest room",
        text: "New tatami mats cover the guest room, where a low table sits beside a tokonoma alcove and paper screens soften the mountain light.",
        eye: V(3.12, FY + 1.34, -1.1), look: V(3.95, FY + .38, -2.25), hold: 3.1, travel: 4.6,
        via: [V(.65, FY + 1.42, -1.6), V(1.5, FY + 1.36, -1.82), V(2.35, FY + 1.36, -1.45)],
        lookVia: [V(-.2, 1.35, -1.2), V(1.7, 1.1, -2.0), V(3.2, .85, -2.35)]
      },
      {
        key: "Kitchen", title: "A compact, renewed kitchen",
        text: "The compact kitchen pairs a deep sink and two burners with pale wood cabinets, a new counter and a tall fridge beside the bath wall.",
        eye: V(2.15, FY + 1.42, 1.45), look: V(2.65, FY + .95, -.2), hold: 3.0, travel: 4.8,
        via: [V(1.5, FY + 1.36, -1.6), V(.72, FY + 1.42, .1), V(1.22, FY + 1.42, .85)],
        lookVia: [V(2.0, 1.2, -.4), V(2.75, 1.15, -.25)]
      },
      {
        key: "Bath", title: "Cedar tub in a rebuilt bath",
        text: "The rebuilt bathroom holds a cedar soaking tub beneath a frosted window, with pale tile walls, a wooden stool and a bucket.",
        eye: V(3.86, FY + 1.32, 1.95), look: V(4.5, FY + .42, 1.38), hold: 3.1, travel: 4.2,
        via: [V(2.95, FY + 1.4, 1.72), V(3.66, FY + 1.34, 1.86)],
        lookVia: [V(3.0, 1.2, -.3), V(3.8, 1.0, .6)]
      },
      {
        key: "Garden", title: "Forest garden and the gorge view",
        text: "Stepping stones lead past a stone lantern to a small viewing deck above the rocky gorge, where the river runs below the trees.",
        eye: V(-1.15, 1.68, 7.15), look: V(-1.6, -.25, 12.4), hold: 3.4, travel: 5.2,
        via: [V(3.66, FY + 1.32, 1.86), V(2.9, FY + 1.4, 1.65), V(1.42, FY + 1.42, 1.2), V(.35, FY + 1.42, .95), V(-.5, FY + 1.42, 1.95), V(-1.1, 1.52, 2.55), V(-1.35, 1.48, 3.55), V(-1.35, 1.55, 4.9)],
        lookVia: [V(1.5, 1.2, 1.6), V(-1.2, .9, 4.6), V(-1.5, .2, 9.5)]
      }
    ]
  };
};
