/* Tamba-Sasayama, Hyogo — sample tiled farmhouse with a pottery kiln shed.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["tamba"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, light and distant Tamba hills ---------- */
  sky("#8fb4cf", "#cfdcd9", "#efe3cc", { fog: "#dbe3dd", fogNear: 40, fogFar: 155 });
  light.hemi("#d9e6f2", "#705d45", 0.52);
  light.dir("#ffe1b4", 2.05, 13, 15, 10, { tx: 0, ty: 1.2, tz: 0, size: 22, map: 1024 });
  const hillMatA = mat("#61784f", { roughness: .97 });
  const hillMatB = mat("#6d8458", { roughness: .97 });
  sphere(26, hillMatA, -28, -2.2, -36, { sx: 1.7, sy: .44, sz: 1.05, seg: 20, cast: false, receive: false });
  sphere(30, hillMatB, 16, -2.4, -44, { sx: 1.65, sy: .42, sz: 1.05, seg: 20, cast: false, receive: false });
  sphere(22, mat("#566d48", { roughness: .97 }), 44, -2.0, -24, { sx: 1.3, sy: .4, sz: .95, seg: 18, cast: false, receive: false });
  sphere(20, mat("#6a8155", { roughness: .97 }), -46, -1.8, -14, { sx: 1.25, sy: .44, sz: .95, seg: 18, cast: false, receive: false });

  /* ---------- shared materials ---------- */
  const plasterExt = mat("#e7decd", { map: textures.plaster({ base: "#e7decd", rx: 3, ry: 2, seed: 6 }), roughness: .94 });
  const plasterIn = mat("#ebe3d2", { map: textures.plaster({ base: "#ebe3d2", rx: 2, ry: 1, seed: 11 }), roughness: .95 });
  const timber = mat("#58412f", { roughness: .84 });
  const timberDark = mat("#3b2a1f", { roughness: .82 });
  const woodFloor = mat("#ffffff", { map: textures.wood({ base: "#b98a5c", dark: "#8f6642", light: "#d2a273", planks: 7, rx: 3, ry: 3, seed: 4 }), roughness: .68 });
  const workFloor = mat("#ffffff", { map: textures.wood({ base: "#a0784f", dark: "#7b5b3c", light: "#bb9066", planks: 6, rx: 3, ry: 2, seed: 9 }), roughness: .82 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#9c7652", dark: "#76573b", light: "#b8916a", planks: 8, rx: 4, ry: 1, seed: 15 }), roughness: .76 });
  const ceilingMat = mat("#ffffff", { map: textures.wood({ base: "#9b7b58", dark: "#755a3e", light: "#b69570", planks: 9, rx: 5, ry: 4, seed: 13 }), roughness: .86 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: false, base: "#4b5058", dark: "#2c3036", light: "#747c85", rx: 6, ry: 3 }), roughness: .8 });
  const roofDark = mat("#2e3238", { roughness: .78 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#97938a", dark: "#6d6a62", light: "#b6b1a6", rx: 2, ry: 2 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7d8a57", dark: "#5d6d42", light: "#99a468", rx: 24, ry: 24, seed: 5 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bdb6a6", dark: "#958f82", light: "#d9d2c4", rx: 4, ry: 4 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b3ac7c", dark: "#7c784f", rx: 3, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0e1", frame: "#5a4030" }), roughness: .9, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe0e4", { transparent: true, opacity: .28, depthWrite: false, side: "double" });
  const gridTex = (bg, line, rx, ry) => tex(128, 128, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 2;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); }
  }, { rx, ry });
  const bathTile = mat("#ffffff", { map: gridTex("#e8e1d2", "#cfc5b2", 3, 2), roughness: .55 });
  const kitchenTile = mat("#ffffff", { map: gridTex("#f0eee8", "#cbc8c0", 2, 1), roughness: .52 });
  const bathFloor = mat("#ffffff", { map: gridTex("#d9d2c4", "#bdb4a3", 2, 2), roughness: .72 });
  const dark = mat("#2c2d2f", { roughness: .55, metalness: .25 });
  const iron = mat("#33373a", { roughness: .48, metalness: .5 });
  const steel = mat("#b4bbc0", { roughness: .34, metalness: .65 });
  const white = mat("#f2efe7", { roughness: .55 });
  const potteryDark = mat("#5c4030", { roughness: .48 });
  const potteryOchre = mat("#a56f3f", { roughness: .5 });
  const potteryAsh = mat("#8b8377", { roughness: .52 });
  const clayMat = mat("#a98a6e", { roughness: .88 });

  /* ---------- grounds and hillside garden ---------- */
  plane(160, 160, grassMat, 0, -0.04, -6, { rx: -M / 2, cast: false });
  box(1.9, .035, 6.4, gravelMat, -1.8, .008, 7.7, { cast: false });
  box(1.3, .03, 2.2, gravelMat, -5.2, .014, 2.4, { rx: 0, ry: .62, cast: false });
  [[-1.95, 5.55], [-1.62, 6.3], [-1.95, 7.05], [-1.68, 7.8], [-1.9, 8.55], [-1.55, 9.3]].forEach(([x, z], i) => {
    cyl(.28, .32, .06, 9, stoneMat, x, .03, z, { ry: i * 1.1, cast: false });
  });
  box(1.6, .13, .55, stoneMat, -1.8, .015, 4.78, { cast: false });
  box(1.8, .11, .5, stoneMat, -1.8, -.015, 5.28, { cast: false });
  /* low stone garden wall on the left and front boundary */
  for (let i = 0; i < 7; i++) box(1.55, .34 + (i % 2) * .08, .36, stoneMat, -10.9, .16, 1.0 + i * 1.45, { ry: .03 * (i % 3), cast: false });
  box(2.6, .3, .36, stoneMat, -8.3, .14, 8.4, { ry: .22, cast: false });
  box(2.3, .26, .36, stoneMat, -5.4, .12, 8.6, { ry: -.2, cast: false });

  const bark = mat("#594534", { roughness: .9 });
  const leafMats = [mat("#b4532a", { roughness: .9 }), mat("#c9752f", { roughness: .9 }), mat("#9c3f2a", { roughness: .9 }), mat("#d39a3c", { roughness: .9 })];
  const greenMats = [mat("#48633f", { roughness: .95 }), mat("#55744a", { roughness: .95 }), mat("#3f5a3c", { roughness: .95 })];
  function maple(x, z, s, tone) {
    cyl(.09 * s, .15 * s, 1.6 * s, 7, bark, x, .8 * s, z, { cast: false });
    cyl(.05 * s, .07 * s, 1.15 * s, 6, bark, x + .38 * s, 1.75 * s, z - .1 * s, { rz: -.52, ry: .4, cast: false });
    cyl(.045 * s, .065 * s, 1.05 * s, 6, bark, x - .32 * s, 1.7 * s, z + .22 * s, { rz: .58, ry: -.5, cast: false });
    for (let i = 0; i < 7; i++) {
      const a = i * .9 + tone * .7, rr = (i === 0 ? 0 : .62) * s;
      sphere((i === 0 ? .72 : .56) * s, leafMats[(tone + i) % 4], x + Math.cos(a) * rr, (1.95 + (i % 3) * .3) * s, z + Math.sin(a) * rr, { sy: .58, seg: 9, cast: false });
    }
  }
  function pine(x, z, s, tone) {
    cyl(.1 * s, .16 * s, 2.3 * s, 7, bark, x, 1.15 * s, z, { cast: false });
    cyl(.06 * s, .09 * s, 1.2 * s, 6, bark, x + .4 * s, 2.4 * s, z, { rz: -.6, cast: false });
    const m = greenMats[tone % 3];
    sphere(.95 * s, m, x, 2.25 * s, z, { sy: .4, seg: 9, cast: false });
    sphere(.78 * s, m, x + .48 * s, 2.7 * s, z - .1 * s, { sy: .42, seg: 9, cast: false });
    sphere(.62 * s, m, x - .35 * s, 3.05 * s, z + .12 * s, { sy: .46, seg: 9, cast: false });
  }
  function cedar(x, z, h, tone) {
    cyl(.08, .13, h * .4, 7, bark, x, h * .2, z, { cast: false, receive: false });
    const m = greenMats[tone % 3];
    for (let k = 0; k < 3; k++) { const rr = 1.05 - k * .23, ch = h * (.28 - k * .03); cyl(0, rr, ch, 9, m, x, h * (.42 + k * .18), z, { cast: false, receive: false }); }
  }
  maple(-4.5, 7.1, .86, 0);
  maple(-9.4, 5.7, 1.0, 1);
  maple(6.1, 5.4, .82, 2);
  pine(6.5, 1.4, 1.05, 0);
  pine(-10.5, 2.9, .92, 1);
  [[-15, -16, 6.2, 0], [-9, -19, 7.0, 1], [-2, -18, 6.4, 2], [5, -20, 7.4, 0], [12, -17, 6.6, 1], [19, -15, 5.8, 2], [25, -10, 6.4, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  [[-4.6, 4.9, .42], [-5.4, 5.2, .34], [4.4, 4.8, .4], [5.2, 4.7, .32], [-8.7, 4.3, .38]].forEach(([x, z, r], i) => sphere(r, greenMats[i % 3], x, r * .62, z, { sy: .74, seg: 9, cast: false }));

  /* ---------- pottery kiln shed on the left of the garden ---------- */
  const kilnX = -7.7, kilnZ = 0.7;
  box(3.2, .18, 2.9, stoneMat, kilnX, .07, kilnZ, { cast: false });
  box(3.05, 2.15, .14, plasterIn, kilnX, 1.22, kilnZ - 1.32);
  box(.14, 2.15, 2.6, plasterIn, kilnX - 1.48, 1.22, kilnZ + .05);
  box(.14, 2.15, 2.6, plasterIn, kilnX + 1.48, 1.22, kilnZ + .05);
  box(.17, 2.3, .17, timberDark, kilnX - 1.48, 1.25, kilnZ + 1.36);
  box(.17, 2.3, .17, timberDark, kilnX + 1.48, 1.25, kilnZ + 1.36);
  box(3.3, .16, .17, timberDark, kilnX, 2.32, kilnZ + 1.36);
  box(3.8, .14, 3.55, roofMat, kilnX, 2.62, kilnZ + .1, { rx: .2 });
  box(3.9, .07, .2, roofDark, kilnX, 2.32, kilnZ + 1.72);
  /* climbing kiln body and chimney */
  box(1.55, .95, 1.35, mat("#8d6c52", { map: textures.stone({ base: "#8d6c52", dark: "#614a38", light: "#aa8769", rx: 2, ry: 2 }), roughness: .93 }), kilnX - .45, .68, kilnZ - .3);
  box(1.3, .48, 1.15, mat("#7d5b43", { roughness: .93 }), kilnX - .45, 1.36, kilnZ - .32);
  box(.52, .48, .16, dark, kilnX - .45, .58, kilnZ + .39, { cast: false });
  box(.42, .3, .08, basic("#ffb15c"), kilnX - .45, .55, kilnZ + .46, { cast: false });
  cyl(.27, .35, 4.6, 10, mat("#7c5a46", { roughness: .94 }), kilnX - 1.0, 2.62, kilnZ - .8);
  cyl(.34, .36, .18, 10, roofDark, kilnX - 1.0, 4.95, kilnZ - .8);
  /* firewood stack and drying pots */
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) cyl(.07, .075, .72, 7, mat(r % 2 ? "#8b6848" : "#76573d", { roughness: .9 }), kilnX + 1.95 + (c % 3) * .01, .16 + r * .13 + (c % 2) * .03, kilnZ + .1 + c * .16, { rx: M / 2, cast: false });
  box(1.0, .08, .6, workFloor, kilnX + .55, .81, kilnZ + .55);
  box(.07, .75, .07, timber, kilnX + .12, .45, kilnZ + .3);
  box(.07, .75, .07, timber, kilnX + .98, .45, kilnZ + .3);
  box(.07, .75, .07, timber, kilnX + .12, .45, kilnZ + .82);
  box(.07, .75, .07, timber, kilnX + .98, .45, kilnZ + .82);
  [[.2, .34], [.48, .26], [.76, .38]].forEach(([dx, r], i) => {
    cyl(r * .55, r, r * 1.25, 10, i % 2 ? potteryOchre : potteryDark, kilnX + dx, .86 + r * .64, kilnZ + .55, { cast: false });
    sphere(r * .38, basic("#fff2d8"), kilnX + dx, 1.32, kilnZ + .58, { sy: .1, seg: 8, cast: false });
  });
  [[kilnX + 2.0, 2.05, .27], [kilnX + 1.45, 2.18, .21], [kilnX - 1.88, 2.0, .24]].forEach(([x, z, r], i) => {
    cyl(r * .6, r, r * 1.2, 10, i % 2 ? potteryAsh : potteryOchre, x, .17 + r * .6, z, { cast: false });
  });

  /* ---------- house shell: foundation, walls and engawa ---------- */
  box(9.2, .22, 7.0, stoneMat, 0, -.11, 0, { cast: false });
  box(8.86, .04, 6.62, woodFloor, 0, -.02, 0, { receive: true });
  function wallBox(x0, x1, z, y0, y1, m) { box(Math.max(.01, x1 - x0), y1 - y0, .15, m || plasterExt, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallBoxZ(z0, z1, x, y0, y1, m) { box(.15, y1 - y0, Math.max(.01, z1 - z0), m || plasterExt, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* back wall (z = -3.4) with workroom and bathroom windows */
  wallBox(-4.5, -3.5, -3.4, 0, 2.7);
  wallBox(-1.6, .55, -3.4, 0, 2.7);
  wallBox(-3.5, -1.6, -3.4, 0, .95);
  wallBox(-3.5, -1.6, -3.4, 2.05, 2.7);
  box(1.9, 1.1, .05, shojiMat, -2.55, 1.5, -3.3);
  wallBox(.55, 2.7, -3.4, 0, 2.7);
  wallBox(4.0, 4.5, -3.4, 0, 2.7);
  wallBox(2.7, 4.0, -3.4, 0, 1.25);
  wallBox(2.7, 4.0, -3.4, 2.05, 2.7);
  box(1.26, .78, .05, glassMat, 3.35, 1.65, -3.3, { cast: false });
  box(.06, .84, .07, timber, 3.35, 1.65, -3.32);
  box(1.32, .06, .07, timber, 3.35, 1.65, -3.32);

  /* front wall (z = 3.4) with two sliding openings */
  wallBox(-4.5, -3.1, 3.4, 0, 2.7);
  wallBox(-1.1, .55, 3.4, 0, 2.7);
  wallBox(-3.1, -1.1, 3.4, 2.05, 2.7);
  box(.86, 2.0, .06, shojiMat, -2.65, 1.02, 3.37);
  box(.06, 2.12, .1, timber, -1.1, 1.06, 3.38);
  wallBox(.55, 1.2, 3.4, 0, 2.7);
  wallBox(2.8, 4.5, 3.4, 0, 2.7);
  wallBox(1.2, 2.8, 3.4, 2.05, 2.7);
  box(.8, 2.0, .06, shojiMat, 2.43, 1.02, 3.37);
  box(.06, 2.12, .1, timber, 1.2, 1.06, 3.38);
  box(9.16, .16, .18, timber, 0, 2.58, 3.44);

  /* left wall (x = -4.5) with workroom window */
  wallBoxZ(-3.4, -2.5, -4.5, 0, 2.7);
  wallBoxZ(-1.6, 3.4, -4.5, 0, 2.7);
  wallBoxZ(-2.5, -1.6, -4.5, 0, .95);
  wallBoxZ(-2.5, -1.6, -4.5, 2.0, 2.7);
  box(.05, .98, .86, shojiMat, -4.4, 1.47, -2.05);

  /* right wall (x = 4.5) with kitchen window */
  wallBoxZ(-3.4, .5, 4.5, 0, 2.7);
  wallBoxZ(2.2, 3.4, 4.5, 0, 2.7);
  wallBoxZ(.5, 2.2, 4.5, 0, 1.1);
  wallBoxZ(.5, 2.2, 4.5, 2.05, 2.7);
  box(.05, .9, 1.62, glassMat, 4.4, 1.57, 1.35, { cast: false });
  box(.07, .98, .07, timber, 4.39, 1.57, 1.35);
  box(.07, .07, 1.7, timber, 4.39, 1.57, 1.35);

  /* interior partitions */
  /* x = 0.55 wall: workroom/storage and living/kitchen, with doorway z 1.2–2.7 */
  wallBoxZ(-3.25, -.4, .55, 0, 2.7, plasterIn);
  wallBoxZ(-.4, 1.2, .55, 0, 2.7, plasterIn);
  box(.15, .65, 1.5, plasterIn, .55, 2.375, 1.95);
  wallBoxZ(2.7, 3.4, .55, 0, 2.7, plasterIn);
  /* z = -0.4 wall: living/pottery workroom, with doorway x -3.4–-1.7 */
  wallBox(-4.42, -3.4, -.4, 0, 2.7, plasterIn);
  box(1.7, .65, .15, plasterIn, -2.55, 2.375, -.4);
  wallBox(-1.7, .55, -.4, 0, 2.7, plasterIn);
  /* z = -1.3 wall: kitchen / storage and bath, with doorway x 2.1–3.0 */
  wallBox(.55, 2.1, -1.3, 0, 2.7, plasterIn);
  box(.9, .65, .15, plasterIn, 2.55, 2.375, -1.3);
  wallBox(3.0, 4.5, -1.3, 0, 2.7, plasterIn);
  /* x = 1.8 bathroom partition */
  wallBoxZ(-3.4, -1.3, 1.8, 0, 2.7, plasterIn);
  /* wall tile wainscot in the bath */
  box(.03, 1.15, 1.9, bathTile, 1.885, .58, -2.32, { cast: false });
  /* exposed posts and ceiling beams */
  [[.55, 1.2], [.55, 2.7], [.55, -.4], [.55, -1.3], [-4.5, 3.4], [4.5, 3.4], [-4.5, -3.4], [4.5, -3.4]].forEach(([x, z]) => box(.16, 2.7, .16, timberDark, x, 1.35, z, { cast: false }));
  [-2.55, -.4, 1.2, 2.55].forEach(z => box(8.88, .15, .15, timber, 0, 2.57, z));
  box(8.86, .07, 6.62, ceilingMat, 0, 2.7, 0, { receive: false });

  /* tiled roof, ridge, gables and eaves */
  const slopeAng = Math.atan2(2.03, 4.3), slopeLen = 4.77;
  box(10.6, .17, slopeLen, roofMat, 0, 3.64, 2.15, { rx: slopeAng });
  box(10.6, .17, slopeLen, roofMat, 0, 3.64, -2.15, { rx: -slopeAng });
  box(10.86, .22, .38, roofDark, 0, 4.72, 0);
  const gableMat = mat("#e7decd", { map: textures.plaster({ base: "#e7decd", rx: 2, ry: 1, seed: 6 }), side: "double", roughness: .94 });
  function gable(x) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute([x, 2.66, -3.4, x, 2.66, 3.4, x, 4.6, 0], 3));
    geo.computeVertexNormals();
    const m = new T.Mesh(geo, gableMat);
    m.castShadow = false; m.receiveShadow = true; ctx.scene.add(m);
  }
  gable(-4.46); gable(4.46);
  box(.12, .95, .14, timberDark, -4.48, 3.45, 0);
  box(.12, .95, .14, timberDark, 4.48, 3.45, 0);
  box(.12, .16, 6.7, timberDark, -4.48, 2.76, 0);
  box(.12, .16, 6.7, timberDark, 4.48, 2.76, 0);
  box(.18, .24, .34, roofDark, -5.35, 4.74, 0);
  box(.18, .24, .34, roofDark, 5.35, 4.74, 0);

  /* wooden engawa with posts and a lower awning roof */
  box(9.95, .15, 1.18, engawaWood, 0, .05, 3.98, { receive: true });
  box(9.95, .12, .12, timber, 0, .08, 4.54);
  [-4.72, -1.6, 1.6, 4.72].forEach(x => {
    box(.15, 2.4, .15, timberDark, x, 1.31, 4.42);
    box(.12, .14, 1.3, timber, x, 2.42, 4.02, { rx: .17 });
  });
  box(10.35, .11, 1.72, roofMat, 0, 2.46, 3.96, { rx: .17 });
  box(10.4, .08, .14, roofDark, 0, 2.31, 4.8);

  /* ---------- interior floors ---------- */
  box(4.8, .04, 3.55, tatamiMat, -1.92, .02, 1.45, { receive: true });
  box(4.8, .04, 2.82, workFloor, -1.92, .02, -1.81, { receive: true });
  box(3.78, .04, 4.58, workFloor, 2.46, .02, .98, { receive: true });
  box(2.52, .03, 1.94, bathFloor, 3.08, .02, -2.27, { receive: true });
  /* tatami edging */
  box(4.84, .03, .07, mat("#3e382b", { roughness: .9 }), -1.92, .045, 3.23, { cast: false });
  box(4.84, .03, .07, mat("#3e382b", { roughness: .9 }), -1.92, .045, -.33, { cast: false });

  /* ---------- tatami living room ---------- */
  /* sunken hearth with iron kettle and tripod */
  const hearthX = -3.05, hearthZ = 1.35;
  box(1.08, .09, .13, timberDark, hearthX, .09, hearthZ - .52, { cast: false });
  box(1.08, .09, .13, timberDark, hearthX, .09, hearthZ + .52, { cast: false });
  box(.13, .09, .92, timberDark, hearthX - .51, .09, hearthZ, { cast: false });
  box(.13, .09, .92, timberDark, hearthX + .51, .09, hearthZ, { cast: false });
  box(.9, .04, .9, mat("#c8bfab", { roughness: .95 }), hearthX, .07, hearthZ, { cast: false });
  const fireCoals = [];
  [-.16, .02, .17].forEach((dx, i) => {
    const coal = sphere(.075 + (i % 2) * .02, basic(i === 1 ? "#ff8d3f" : "#e25326"), hearthX + dx, .13, hearthZ + (i - 1) * .14, { sy: .72, seg: 8, cast: false });
    fireCoals.push(coal);
  });
  cyl(.018, .018, .95, 6, iron, hearthX, 1.0, hearthZ);
  [[hearthX - .34, hearthZ - .3], [hearthX + .34, hearthZ - .3], [hearthX, hearthZ + .38]].forEach(([x, z]) => cyl(.016, .016, .66, 6, iron, x, .7, z, { rz: x < hearthX ? .48 : -.48, rx: z > hearthZ ? -.38 : .22 }));
  cyl(.2, .24, .24, 12, iron, hearthX, .57, hearthZ);
  cyl(.17, .17, .05, 12, iron, hearthX, .715, hearthZ);
  sphere(.055, iron, hearthX, .75, hearthZ, { seg: 8 });
  /* low table, tea set and cushions */
  const tableX = -1.32, tableZ = 1.32;
  box(1.35, .07, .82, timber, tableX, .4, tableZ);
  [[- .56, -.3], [.56, -.3], [-.56, .3], [.56, .3]].forEach(([dx, dz]) => box(.08, .34, .08, timberDark, tableX + dx, .21, tableZ + dz));
  box(.42, .02, .3, mat("#3a3d3f", { roughness: .5 }), tableX + .12, .45, tableZ - .08);
  cyl(.075, .095, .14, 10, potteryDark, tableX + .04, .54, tableZ - .08);
  cyl(.032, .036, .055, 9, white, tableX + .26, .49, tableZ + .03);
  cyl(.032, .036, .055, 9, white, tableX + .36, .49, tableZ - .14);
  cyl(.16, .16, .015, 12, basic("#f3ead8"), tableX - .38, .452, tableZ + .04, { cast: false });
  const cushionA = mat("#3f4b63", { map: textures.fabric({ photo: false, base: "#3f4b63", dark: "#2c3548", light: "#566580", rx: 2, ry: 2 }), roughness: .94 });
  const cushionB = mat("#a07e4c", { map: textures.fabric({ photo: false, base: "#a07e4c", dark: "#7e6037", light: "#bd9d6a", rx: 2, ry: 2 }), roughness: .94 });
  box(.62, .07, .62, cushionA, -1.25, .085, 2.05, { ry: .12 });
  box(.62, .07, .62, cushionB, -1.25, .085, .58, { ry: -.08 });
  /* low tansu chest and Tamba vase against the left wall */
  box(1.05, .82, .44, timber, -4.02, .45, 2.45);
  [-.22, .02, .26].forEach(dz => {
    box(.9, .19, .03, timberDark, -4.02, .68, 2.45 + dz, { cast: false });
    box(.1, .035, .045, iron, -4.02, .68, 2.45 + dz + .05, { cast: false });
  });
  cyl(.11, .16, .36, 12, potteryAsh, -4.02, 1.04, 2.35);
  cyl(.045, .075, .16, 10, potteryAsh, -4.02, 1.29, 2.35);
  sphere(.11, leafMats[2], -4.0, 1.42, 2.33, { sx: 1.25, sy: .4, sz: .8, seg: 8, cast: false });
  /* tokonoma-style shelf and scroll on the right partition wall */
  box(.34, .86, 1.15, timber, .33, .47, .55);
  box(.1, .09, .9, timberDark, .24, .94, .55, { cast: false });
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#efe5cf"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#6b5a41"; g.fillRect(0, 0, w, 9); g.fillRect(0, h - 9, w, 9);
    g.strokeStyle = "#34312c"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(18, 92); g.quadraticCurveTo(36, 58, 30, 28); g.stroke();
    g.beginPath(); g.moveTo(36, 74); g.quadraticCurveTo(48, 58, 47, 42); g.stroke();
  }, { rx: 1, ry: 1 });
  box(.02, .92, .44, mat("#ffffff", { map: scrollTex, roughness: .9 }), .46, 1.55, .55, { cast: false });
  cyl(.09, .13, .3, 12, potteryDark, .3, 1.14, .28);
  /* hanging lamp over the table */
  cyl(.012, .012, .55, 6, dark, tableX, 2.34, tableZ);
  cyl(.07, .23, .22, 12, mat("#d7c7a4", { roughness: .7, emissive: "#ffe2b0", emissiveIntensity: .35, side: "double" }), tableX, 2.05, tableZ);

  /* ---------- pottery workroom ---------- */
  /* shelving with Tamba-ware along the back wall */
  [.72, 1.28, 1.84].forEach((y, row) => {
    box(3.15, .06, .32, workFloor, -2.95, y, -3.02);
    box(.06, .52, .28, timber, -4.42, y - .29, -3.02, { cast: false });
    box(.06, .52, .28, timber, -1.5, y - .29, -3.02, { cast: false });
    for (let i = 0; i < 6; i++) {
      const px = -4.15 + i * .46 + ((row + i) % 2) * .06;
      const pm = [potteryDark, potteryOchre, potteryAsh][(i + row) % 3];
      const rr = .1 + ((i + row * 2) % 3) * .022;
      if ((i + row) % 3 === 0) {
        cyl(rr * .55, rr, rr * 2.1, 10, pm, px, y + .04 + rr * 1.05, -3.02, { cast: false });
      } else if ((i + row) % 3 === 1) {
        sphere(rr * 1.08, pm, px, y + .04 + rr * .85, -3.02, { sy: .72, seg: 9, cast: false });
      } else {
        cyl(rr * 1.3, rr * .85, rr * .5, 12, pm, px, y + .04 + rr * .25, -3.02, { cast: false });
        cyl(rr * 1.05, rr * 1.1, rr * .22, 12, pm, px, y + .04 + rr * .6, -3.02, { cast: false });
      }
    }
  });
  /* pottery worktable with tools and clay */
  box(2.05, .08, .86, workFloor, -2.95, .78, -2.3);
  [[-3.86, -2.66], [-2.04, -2.66], [-3.86, -1.94], [-2.04, -1.94]].forEach(([x, z]) => box(.09, .72, .09, timber, x, .36, z));
  sphere(.17, clayMat, -3.55, .91, -2.28, { sx: 1.15, sy: .7, sz: 1, seg: 10 });
  sphere(.13, clayMat, -3.18, .89, -2.44, { sx: 1.1, sy: .65, sz: .95, seg: 9 });
  cyl(.16, .12, .26, 12, potteryOchre, -2.68, .96, -2.22);
  sphere(.16, potteryOchre, -2.68, 1.12, -2.22, { sy: .5, seg: 10, cast: false });
  cyl(.08, .11, .3, 10, potteryDark, -2.32, .98, -2.38);
  cyl(.2, .2, .025, 12, potteryAsh, -3.95, .84, -2.1, { cast: false });
  cyl(.2, .2, .025, 12, potteryAsh, -3.52, .84, -1.98, { cast: false });
  box(.05, .02, .32, timberDark, -2.2, .84, -2.12, { ry: .3, cast: false });
  box(1.2, .035, .34, workFloor, -4.02, .42, -2.95, { ry: 0, cast: false });
  /* kick wheel */
  cyl(.34, .4, .48, 12, timber, -1.12, .28, -2.05);
  const wheelDisc = cyl(.4, .4, .05, 16, mat("#8d8679", { roughness: .55 }), -1.12, .55, -2.05);
  const clayMound = cyl(.1, .17, .24, 12, clayMat, -1.12, .7, -2.05);
  cyl(.15, .15, .045, 12, timberDark, -1.12, .17, -1.35);
  box(.36, .05, .36, cushionB, -1.12, .2, -1.35, { cast: false });
  box(.55, .5, .45, mat("#c4b89f", { roughness: .95 }), -3.95, .28, -2.88, { ry: .15 });
  cyl(.19, .22, .32, 11, steel, -1.65, .21, -2.88);
  sphere(.19, clayMat, -1.65, .36, -2.88, { sy: .32, seg: 9, cast: false });
  cyl(.18, .15, .3, 11, potteryDark, -.45, .2, -2.95);
  /* window frame and sill on the left wall */
  box(.12, .08, 1.05, timber, -4.38, .94, -2.05, { cast: false });
  box(.05, .08, .86, timber, -4.36, 1.5, -2.05, { cast: false });

  /* ---------- renewed kitchen ---------- */
  /* base cabinets and counter along the right wall */
  const cabinetMat = mat("#ffffff", { map: textures.wood({ base: "#8a6443", dark: "#67492f", light: "#a67e58", planks: 4, rx: 3, ry: 1, seed: 12 }), roughness: .72 });
  box(.52, .82, 3.02, cabinetMat, 4.09, .46, 1.45, { receive: true });
  box(.62, .07, 3.08, mat("#d3cdbf", { roughness: .48 }), 4.05, .9, 1.45, { receive: true });
  box(.04, 1.08, 1.62, kitchenTile, 4.41, 1.52, 1.35, { cast: false });
  [-.18, .72, 1.05, 2.02, 2.55].forEach((z, i) => {
    box(.035, .64, .56, timberDark, 3.815, .49, z, { cast: false });
    box(.045, .035, .18, steel, 3.79, .68, z + (i % 2 ? -.16 : .16), { cast: false });
  });
  /* sink and faucet */
  box(.42, .045, .64, steel, 4.05, .955, 1.5);
  box(.32, .03, .52, mat("#8f989c", { roughness: .25, metalness: .6 }), 4.05, .968, 1.5, { cast: false });
  cyl(.025, .025, .32, 8, steel, 4.28, 1.13, 1.5);
  cyl(.022, .022, .23, 8, steel, 4.17, 1.27, 1.5, { rz: M / 2 });
  /* stove and pot */
  box(.46, .035, .6, dark, 4.06, .955, .22);
  cyl(.18, .21, .23, 12, iron, 4.04, 1.09, .22);
  cyl(.165, .165, .04, 12, iron, 4.04, 1.225, .22);
  sphere(.05, dark, 4.04, 1.26, .22, { seg: 8 });
  /* upper shelf with plates and jars */
  box(.3, .05, 1.75, workFloor, 4.26, 2.02, 1.35);
  for (let i = 0; i < 5; i++) cyl(.12, .12, .025, 12, i % 2 ? potteryAsh : potteryOchre, 4.25, 2.06 + i * .028, .62 + i * .33, { rz: M / 2, cast: false });
  cyl(.11, .14, .26, 10, potteryDark, 4.25, 2.18, 1.98, { cast: false });
  /* small dining table and stools */
  box(1.05, .07, .72, timber, 1.3, .73, 1.45);
  [[- .42, -.25], [.42, -.25], [-.42, .25], [.42, .25]].forEach(([dx, dz]) => box(.07, .68, .07, timberDark, 1.3 + dx, .35, 1.45 + dz));
  cyl(.06, .08, .2, 10, potteryAsh, 1.28, .84, 1.45);
  sphere(.075, leafMats[2], 1.28, 1.0, 1.45, { sx: 1.4, sy: .5, sz: 1, seg: 8, cast: false });
  cyl(.16, .18, .05, 12, timberDark, .92, .34, 1.15);
  cyl(.16, .18, .05, 12, timberDark, 1.68, .34, 1.15);
  box(.46, .045, .46, cushionA, .92, .4, 1.15, { cast: false });
  box(.46, .045, .46, cushionB, 1.68, .4, 1.15, { cast: false });
  /* fridge and door mat near the garden door */
  box(.55, 1.62, .55, white, .82, .81, 3.05, { ry: 0 });
  box(.5, .035, .04, steel, .82, 1.36, 2.77, { cast: false });
  box(.5, .035, .04, steel, .82, .66, 2.77, { cast: false });
  box(.72, .015, .46, mat("#8c6e4e", { roughness: .95 }), 1.72, .045, 2.95, { cast: false });
  /* pendant over the dining table */
  cyl(.012, .012, .52, 6, dark, 1.3, 2.34, 1.45);
  cyl(.06, .2, .2, 12, mat("#d7c7a4", { roughness: .7, emissive: "#ffe2b0", emissiveIntensity: .32, side: "double" }), 1.3, 2.06, 1.45);

  /* ---------- rebuilt cedar bath ---------- */
  const cedarMat = mat("#ffffff", { map: textures.wood({ base: "#b88d5e", dark: "#916b43", light: "#d0a679", planks: 5, rx: 2, ry: 1, seed: 21 }), roughness: .66 });
  cyl(.78, .73, .64, 16, cedarMat, 3.24, .36, -2.3);
  cyl(.68, .68, .02, 18, mat("#9dbcb6", { transparent: true, opacity: .7, roughness: .12, side: "double" }), 3.24, .655, -2.3, { cast: false });
  cyl(.79, .79, .045, 16, timberDark, 3.24, .22, -2.3, { cast: false });
  cyl(.77, .77, .045, 16, timberDark, 3.24, .5, -2.3, { cast: false });
  cyl(.022, .022, .4, 8, steel, 4.24, .98, -2.3);
  cyl(.022, .022, .26, 8, steel, 4.11, 1.17, -2.3, { rz: M / 2 });
  cyl(.16, .18, .32, 12, workFloor, 2.35, .19, -1.85);
  cyl(.17, .19, .04, 12, workFloor, 2.35, .37, -1.85, { cast: false });
  cyl(.13, .15, .22, 11, steel, 2.75, .14, -1.72);
  sphere(.13, white, 2.75, .24, -1.72, { sy: .25, seg: 8, cast: false });
  box(.035, .6, .44, steel, 1.895, 1.52, -2.62, { cast: false });
  box(.02, .54, .38, basic("#d6e6e8", { transparent: true, opacity: .45, side: "double" }), 1.92, 1.52, -2.62, { cast: false });
  box(.22, .04, .03, steel, 1.93, 1.2, -1.95, { cast: false });
  box(.2, .3, .03, mat("#f1ede2", { roughness: .9 }), 1.935, 1.08, -1.95, { cast: false });
  box(.6, .03, .32, stoneMat, 2.2, .055, -2.94, { cast: false });
  box(.28, .16, .2, cedarMat, 2.58, .14, -2.94, { ry: .15, cast: false });
  cyl(.05, .065, .14, 9, potteryAsh, 2.2, .16, -2.94);

  /* ---------- engawa details ---------- */
  box(.62, .065, .62, cushionA, 3.55, .16, 4.08, { ry: -.08 })  ;
  box(.42, .025, .3, timber, 3.1, .19, 4.06, { ry: .14, cast: false });
  cyl(.04, .05, .09, 9, potteryAsh, 3.05, .25, 4.04);
  cyl(.035, .04, .07, 9, white, 3.22, .24, 4.12);
  box(.22, .08, .5, stoneMat, -3.45, .15, 4.05, { cast: false });
  cyl(.2, .24, .32, 11, potteryDark, -3.95, .3, 4.08);
  sphere(.3, greenMats[0], -3.95, .62, 4.08, { sx: 1.1, sy: .85, sz: 1.05, seg: 10, cast: false });
  sphere(.22, greenMats[1], -3.62, .82, 4.0, { sy: .82, seg: 9, cast: false });
  box(.06, .06, 1.1, timberDark, .0, .17, 4.5, { cast: false });

  /* ---------- interior lights ---------- */
  const hearthLight = light.point("#ff9f58", .66, hearthX, .88, hearthZ, { distance: 7, decay: 1.4 });
  const potteryLamp = light.point("#ffe0b6", .62, -2.65, 2.12, -1.85, { distance: 8, decay: 1.3 });
  const kitchenLamp = light.point("#ffd9a8", .56, 1.62, 2.05, 1.5, { distance: 8, decay: 1.3 });
  const bathLamp = light.point("#ffd4a2", .46, 3.05, 2.05, -2.25, { distance: 6.5, decay: 1.3 });
  cyl(.045, .055, .16, 8, basic("#ffe6c2"), -2.65, 2.45, -1.85, { cast: false });
  cyl(.045, .055, .16, 8, basic("#ffe6c2"), 3.05, 2.42, -2.25, { cast: false });

  /* ---------- subtle animation: hearth flicker ---------- */
  ctx.onFrame(now => {
    if (reduceMotion) { hearthLight.intensity = .66; return; }
    const t = now * .001;
    hearthLight.intensity = .64 + Math.sin(t * 4.9) * .035 + Math.sin(t * 7.7 + 1.4) * .02;
    for (let i = 0; i < fireCoals.length; i++) {
      const s = .93 + Math.sin(t * 3.3 + i * 1.9) * .11;
      fireCoals[i].scale.set(s, s * .9, s);
    }
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Kiln", title: "A tiled farmhouse and its kiln shed",
        text: "A dark tiled roof and timber front mark this sample Tamba farmhouse, with the pottery kiln shed at the left edge of the garden.",
        eye: V(-2.2, 1.78, 11.0), look: V(-1.6, 1.55, .2), hold: 3.4
      },
      {
        key: "Living", title: "Tatami living room with a sunken hearth",
        text: "Tatami mats, dark posts and a low table frame the sample living room, where a sunken hearth and iron kettle sit by the garden.",
        eye: V(-1.5, 1.62, 2.55), look: V(-2.55, .72, .85), hold: 3.1, travel: 5.2,
        via: [V(-1.8, 1.74, 6.6), V(-1.8, 1.68, 4.05), V(-1.78, 1.62, 3.05)],
        lookVia: [V(-1.4, 1.3, 5.6), V(-1.3, 1.2, 3.0), V(-1.8, 1.0, 1.2)]
      },
      {
        key: "Pottery", title: "Pottery workroom with a kick wheel",
        text: "Shelves of Tamba-ware pots, a kick wheel and a clay-covered worktable fill the sample workroom, where the farmhouse pottery trade continues.",
        eye: V(-1.3, 1.62, -1.05), look: V(-3.05, .82, -2.4), hold: 3.1, travel: 4.6,
        via: [V(-2.35, 1.62, 1.9), V(-2.35, 1.62, .45), V(-2.35, 1.62, -.85), V(-1.75, 1.62, -1.15)],
        lookVia: [V(-2.2, 1.1, 1.4), V(-2.5, 1.0, -.6), V(-2.9, .95, -1.8)]
      },
      {
        key: "Kitchen", title: "Renewed farmhouse kitchen",
        text: "New cabinets, a deep sink and a tiled backsplash line the sample kitchen, with a small dining table set beside the sliding garden door.",
        eye: V(1.25, 1.62, 2.6), look: V(3.85, .98, 1.0), hold: 3.1, travel: 5.0,
        via: [V(-2.35, 1.62, -.9), V(-2.35, 1.62, .42), V(-2.0, 1.62, 1.95), V(0, 1.62, 1.95), V(1.1, 1.62, 2.3)],
        lookVia: [V(-1.5, 1.0, -.2), V(-.2, 1.1, 1.7), V(1.6, 1.1, 2.0)]
      },
      {
        key: "Bath", title: "Cedar bath with a deep tub",
        text: "A deep cedar tub, washing stool and tiled floor make up the rebuilt sample bath, with a high window bringing soft light across the room.",
        eye: V(2.15, 1.62, -1.86), look: V(3.35, .72, -2.3), hold: 3.0, travel: 4.2,
        via: [V(2.6, 1.62, 2.4), V(2.6, 1.62, .3), V(2.6, 1.62, -1.0)],
        lookVia: [V(2.8, 1.05, 2.2), V(2.9, 1.0, -.5), V(3.0, .9, -1.8)]
      },
      {
        key: "Garden", title: "Engawa and the hillside kiln",
        text: "From the wooden engawa, the sample garden rises toward maple trees and the pottery kiln shed, with the tiled roof overhead and hills behind.",
        eye: V(-.6, 1.72, 4.2), look: V(-6.9, 1.05, 2.35), hold: 3.4, travel: 5.2,
        via: [V(2.6, 1.62, -.95), V(2.6, 1.62, 1.2), V(2.35, 1.64, 2.55), V(1.72, 1.68, 3.05), V(1.72, 1.7, 3.95), V(.5, 1.72, 4.2)],
        lookVia: [V(3.0, .95, -1.6), V(2.9, 1.2, 1.8), V(2.0, 1.4, 3.9), V(.2, 1.3, 4.7), V(-2.5, 1.15, 4.3)]
      }
    ]
  };
};
