/* Hamada, Shimane — invented 1928 Iwami machiya townhouse (112 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["hamada"] = function (ctx) {
  const { T, V, textures, tex, mat, basic, box, rbox, cyl, sphere, plane, sky, light } = ctx;
  const P = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and light: clear late afternoon on the Sea of Japan side of Shimane */
  sky("#8eb6d2", "#d8dfd6", "#eee3cd", { fog: "#d9e0da", fogNear: 28, fogFar: 130 });
  light.hemi("#d6e6f2", "#6d5a47", 0.50);
  light.dir("#ffe0b0", 1.90, -7, 11, 13, { tx: 0, ty: 1.2, tz: 1.5, size: 18, map: 1024 });

  /* Palette and surfaces */
  const plaster = mat("#e7dfd0", { map: textures.plaster({ base: "#e7dfd0", rx: 2, ry: 1, seed: 4 }), roughness: .92 });
  const plasterIn = mat("#e9e2d4", { map: textures.plaster({ base: "#e9e2d4", rx: 2, ry: 2, seed: 8 }), roughness: .94 });
  const darkWood = mat("#4c392b", { map: textures.wood({ base: "#4c392b", dark: "#2c2018", light: "#68503c", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#8b6244", { map: textures.wood({ base: "#8b6244", dark: "#63442f", light: "#a67c5a", planks: 6, rx: 3, ry: 2 }), roughness: .76 });
  const floorWood = mat("#a57b52", { map: textures.wood({ base: "#a57b52", dark: "#7d5a3c", light: "#be9469", planks: 8, rx: 4, ry: 4 }), roughness: .68 });
  const roofMat = mat("#4c5661", { map: textures.tile({ photo: false, base: "#4c5661", dark: "#2e3640", light: "#73808c", rx: 5, ry: 2 }), roughness: .72 });
  const ridgeMat = mat("#39424b", { roughness: .58 });
  const stoneMat = mat("#918c81", { map: textures.stone({ base: "#918c81", dark: "#636057", light: "#b2ada1", rx: 3, ry: 2 }), roughness: .93 });
  const laneMat = mat("#a49b8b", { map: textures.gravel({ base: "#a49b8b", dark: "#7e766a", light: "#c2bbac", rx: 8, ry: 5 }), roughness: .96 });
  const earthMat = mat("#8b7b64", { map: textures.plaster({ base: "#8b7b64", rx: 3, ry: 1, seed: 13 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#b5ad7c", dark: "#77714c" }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0e1", frame: "#523b2b" }), roughness: .9, side: "double", emissive: "#fff0d2", emissiveIntensity: .12 });
  const glassMat = basic("#cfe0e6", { transparent: true, opacity: .22, depthWrite: false, side: "double", fog: false });
  const warmGlow = basic("#ffe7bd", { side: "double" });
  const white = mat("#f2efe7", { roughness: .55 });
  const metal = mat("#9aa3a6", { roughness: .35, metalness: .6 });
  const ceramic = mat("#3b4c48", { roughness: .35 });
  const ink = mat("#2b2f31", { roughness: .5, metalness: .2 });
  const greenA = mat("#4c6e42", { roughness: .95 });
  const greenB = mat("#63854c", { roughness: .95 });
  const mapleRed = mat("#b34a32", { roughness: .9 });
  const mapleOrange = mat("#cc7b3a", { roughness: .9 });
  const mossMat = mat("#63764b", { map: textures.grass({ base: "#63764b", dark: "#465838", light: "#7e9061", rx: 3, ry: 5 }), roughness: .98 });
  const waterMat = mat("#8aa3a0", { map: textures.water({ base: "#3b5c5e", light: "#89a8a3", dark: "#223b3f", rx: 2, ry: 2, seed: 6 }), roughness: .16, metalness: .2 });
  const tileTrim = mat("#3e4852", { roughness: .6 });

  /* Lane, gutter and ground */
  plane(120, 120, mat("#7d8667", { map: textures.grass({ base: "#7d8667", dark: "#5d684c", light: "#96a17d", rx: 20, ry: 20 }), roughness: .98 }), 0, -.05, -16, { rx: -P / 2 });
  plane(46, 4.3, laneMat, 0, .006, 6.5, { rx: -P / 2 });
  plane(46, 12.5, laneMat, 0, .004, -1.2, { rx: -P / 2 });
  box(46, .08, .32, stoneMat, 0, -.01, 4.36, { cast: false });
  box(46, .04, .14, mat("#778a84", { roughness: .45 }), 0, .014, 4.58, { cast: false });
  [[-4.6, 5.2], [-2.5, 5.65], [-.4, 5.35], [2.1, 5.75], [4.2, 5.3]].forEach(([x, z], i) => box(.55 + (i % 2) * .12, .035, .32, stoneMat, x, .03, z, { ry: i * .18, cast: false }));

  /* Neighbouring townhouses frame the lane */
  function neighbour(x, w, body) {
    box(w, 2.7, 8.2, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(Math.abs(x) * 7) }), roughness: .94 }), x, 1.6, -.1);
    box(w + .3, .14, 4.7, roofMat, x, 3.42, 2.35, { rx: .27 });
    box(w + .3, .14, 4.7, roofMat, x, 3.42, -2.55, { rx: -.27 });
    box(w + .2, .12, .2, ridgeMat, x, 4.06, -.1);
    box(w, 1.35, 6.8, mat("#ddd5c6", { map: textures.plaster({ base: "#ddd5c6", rx: 2, ry: 1, seed: 21 }), roughness: .94 }), x, 4.6, -1.2);
    box(w + .4, .15, 5.4, roofMat, x, 5.55, -1.2, { rx: .24 });
    for (let i = 0; i < 8; i++) box(.075, 2.62, .16, darkWood, x - w / 2 + .3 + i * (w - .6) / 7, 1.36, 4.02);
    box(w - .3, .1, .14, darkWood, x, 2.68, 4.04);
    box(w - .5, 1.02, .08, darkWood, x, 3.82, 4.14);
    box(w * .3, .85, .06, shojiMat, x - w * .18, 1.7, 4.06);
    box(w * .28, .34, .06, mat("#2e3740", { roughness: .7 }), x + w * .2, 1.95, 4.08);
    box(w, 2.05, 4.0, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: 27 }), roughness: .94 }), x, 1.2, -3.1);
    box(w, .12, 4.3, roofMat, x, 2.6, -3.1, { rx: .12 });
  }
  neighbour(-7.25, 6.2, "#ddd4c3");
  neighbour(7.35, 6.4, "#e2d9c8");

  /* Distant trees, utility pole and wires */
  const trees = [];
  for (let i = 0; i < 12; i++) {
    const tx = -24 + i * 4.4 + ((i * 7) % 3) * .8, tz = -19 - (i % 3) * 2.2, th = 4.5 + (i % 4) * .7;
    cyl(.14, .22, th * .45, 7, darkWood, tx, th * .23, tz, { cast: false, receive: false });
    for (let k = 0; k < 3; k++) sphere(1.25 - k * .22, k % 2 ? greenA : greenB, tx + ((k % 2) - .5) * .5, th * .55 + k * .72, tz, { sy: .72, seg: 9, cast: false, receive: false });
  }
  cyl(.11, .14, 7.4, 8, mat("#9d9a92", { roughness: .95 }), 5.4, 3.7, 6.9);
  box(1.5, .09, .09, mat("#8d8a82", { roughness: .9 }), 5.4, 6.5, 6.9);
  box(.08, .75, .08, mat("#6f6c65", { roughness: .9 }), 4.9, 6.9, 6.9);
  box(.08, .75, .08, mat("#6f6c65", { roughness: .9 }), 5.9, 6.9, 6.9);
  [5.4, 4.9, 5.9].forEach((x, i) => box(34, .018, .018, mat("#2f3032", { roughness: .7 }), x - 4, 7.22 - i * .06, 6.9 - i * .2, { rz: -.012 }));

  /* ==================== TOWNHOUSE SHELL ==================== */
  const BZ0 = -4.2, BZ1 = 4.2, EY = 2.88, H2 = 5.05;
  const shell = [];
  function wallX(x0, x1, z, y0, y1, m, t) { box(x1 - x0, y1 - y0, t || .12, m || plaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { receive: true }); }
  function wallZ(z0, z1, x, y0, y1, m, t) { box(t || .12, y1 - y0, z1 - z0, m || plaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { receive: true }); }

  /* Stone base and floor slab */
  box(5.95, .30, 8.48, stoneMat, .65, -.15, 0, { cast: false });
  box(5.95, .17, 8.46, darkWood, .65, EY + .085, 0, { receive: true });

  /* Front wall (z = 4.14): door opening x -1.9..-0.6 and window x .5..2.7 */
  wallX(-2.3, -1.9, 4.14, 0, EY, plaster);
  wallX(-1.9, -.6, 4.14, 2.12, EY, plaster);
  wallX(-.6, .5, 4.14, 0, EY, plaster);
  wallX(.5, 2.7, 4.14, 0, 1.12, plaster);
  wallX(.5, 2.7, 4.14, 2.32, EY, plaster);
  wallX(2.7, 3.6, 4.14, 0, EY, plaster);
  /* Front timber frame and lattice window */
  [[-2.3, 0], [-.6, 0], [-1.9, 0], [.5, 0], [2.7, 0], [3.6, 0]].forEach(([x]) => box(.15, EY, .18, darkWood, x, EY / 2, 4.15));
  box(5.9, .17, .2, darkWood, .65, EY - .08, 4.16);
  box(5.9, .14, .18, darkWood, .65, 2.12, 4.16);
  plane(2.15, 1.15, shojiMat, 1.6, 1.72, 4.11);
  for (let i = 0; i < 19; i++) box(.032, 1.22, .045, darkWood, .58 + i * .113, 1.72, 4.22);
  box(2.3, .07, .09, darkWood, 1.6, 2.34, 4.21);
  box(2.3, .07, .09, darkWood, 1.6, 1.09, 4.21);
  /* Sliding lattice front door, parked half open */
  box(.72, 2.06, .06, darkWood, -1.56, 1.05, 4.19);
  box(.56, 1.7, .05, shojiMat, -1.56, 1.1, 4.22);
  for (let i = 0; i < 7; i++) box(.025, 1.78, .035, darkWood, -1.84 + i * .093, 1.06, 4.25);
  box(.88, .11, .08, darkWood, -1.56, 2.08, 4.24);
  box(.88, .11, .08, darkWood, -1.56, .09, 4.24);
  /* Door step, bench, potted plants and paper lantern */
  box(1.55, .14, .52, stoneMat, -1.25, .07, 4.48, { cast: false });
  box(1.2, .08, .38, midWood, 2.25, .46, 4.62);
  [-.5, .5].forEach(dx => box(.08, .42, .08, darkWood, 2.25 + dx, .23, 4.62));
  function pot(x, z, s, matLeaf) {
    cyl(.16 * s, .12 * s, .26 * s, 10, ceramic, x, .13 * s, z);
    sphere(.27 * s, matLeaf, x, .5 * s, z, { sy: 1.15, seg: 9 });
    sphere(.19 * s, greenB, x + .12 * s, .66 * s, z - .06 * s, { sy: 1.05, seg: 8 });
    sphere(.17 * s, matLeaf, x - .1 * s, .58 * s, z + .08 * s, { sy: 1.0, seg: 8 });
  }
  pot(.35, 4.5, 1.05, greenA);
  pot(-2.55, 4.48, .9, greenB);
  pot(3.05, 5.1, 1.2, greenA);
  cyl(.095, .095, .34, 12, warmGlow, -2.18, 1.85, 4.52);
  box(.24, .05, .24, darkWood, -2.18, 2.04, 4.52);
  box(.24, .05, .24, darkWood, -2.18, 1.66, 4.52);
  /* Noren curtain panels over the open door half */
  const noren = [];
  for (let i = 0; i < 3; i++) {
    const m = mat("#2f4a5c", { roughness: .9, side: "double" });
    const p = box(.235, .58, .025, m, -.55 - i * .255, 2.08, 4.27);
    noren.push({ m: p, ph: i * .8 });
  }
  box(1.0, .055, .055, midWood, -1.0, 2.39, 4.27);

  /* West wall (x = -2.36) with opening to courtyard z -1.0..1.9 */
  wallZ(BZ0, -1.0, -2.36, 0, EY, plaster);
  wallZ(-1.0, 1.9, -2.36, 2.16, EY, plaster);
  wallZ(1.9, BZ1, -2.36, 0, EY, plaster);
  box(.16, .16, .22, darkWood, -2.2, 2.16, -1.0);
  box(.16, .16, .22, darkWood, -2.2, 2.16, 1.9);
  box(.18, EY, .18, darkWood, -2.34, EY / 2, -1.0);
  box(.18, EY, .18, darkWood, -2.34, EY / 2, 1.9);
  /* parked shoji screens at the courtyard opening */
  plane(.92, 2.0, shojiMat, -2.29, 1.12, -1.48, { ry: P / 2 });
  plane(.92, 2.0, shojiMat, -2.29, 1.12, 2.38, { ry: P / 2 });
  box(.12, .08, .92, darkWood, -2.3, 2.14, -1.48);
  box(.12, .08, .92, darkWood, -2.3, 2.14, 2.38);

  /* East wall, back wall and their exterior details */
  wallZ(BZ0, BZ1, 3.64, 0, EY, plaster);
  wallX(-2.3, 3.6, BZ0 - .06, 0, EY, plaster);
  /* back-room shoji window on the inside of the back wall */
  plane(1.55, 1.15, shojiMat, 1.65, 1.62, BZ0 + .02);
  box(1.72, .08, .1, darkWood, 1.65, 2.24, BZ0 + .03);
  box(1.72, .08, .1, darkWood, 1.65, 1.0, BZ0 + .03);
  box(.08, 1.32, .1, darkWood, .84, 1.62, BZ0 + .03);
  box(.08, 1.32, .1, darkWood, 2.46, 1.62, BZ0 + .03);
  /* east-wall timber posts and beams outside */
  [-4.1, -1.6, .9, 3.4].forEach(z => box(.14, EY, .14, darkWood, 3.7, EY / 2, z));
  box(.16, .15, 8.36, darkWood, 3.7, EY - .5, 0);
  box(.16, .12, 8.3, midWood, 3.7, 1.55, 0);

  /* ==================== COURTYARD GARDEN ==================== */
  const CX0 = -3.46, CX1 = -2.43, CZ0 = -4.1, CZ1 = 2.52;
  plane(CX1 - CX0 + .1, CZ1 - CZ0 + .2, mossMat, (CX0 + CX1) / 2, .02, (CZ0 + CZ1) / 2, { rx: -P / 2 });
  /* high earthen wall on the west and ends */
  box(.16, 2.3, CZ1 - CZ0 + .2, earthMat, -3.52, 1.15, (CZ0 + CZ1) / 2, { receive: true });
  box(.22, .12, CZ1 - CZ0 + .3, roofMat, -3.52, 2.34, (CZ0 + CZ1) / 2);
  box(CX1 - CX0 + .3, 2.15, .14, earthMat, (CX0 + CX1) / 2 - .05, 1.07, CZ0 - .02, { receive: true });
  box(CX1 - CX0 + .3, .1, .2, roofMat, (CX0 + CX1) / 2 - .05, 2.16, CZ0 - .02);
  box(CX1 - CX0 + .1, 1.15, .14, earthMat, (CX0 + CX1) / 2, .58, CZ1 + .04);
  box(CX1 - CX0 + .22, .09, .22, roofMat, (CX0 + CX1) / 2, 1.18, CZ1 + .04);
  /* stepping stones, basin and stone lantern */
  for (let i = 0; i < 6; i++) box(.44, .045, .34, stoneMat, -2.95 + ((i % 2) - .5) * .12, .045, -2.0 + i * .7, { ry: i * .32, cast: false });
  cyl(.27, .30, .26, 14, stoneMat, -2.95, .13, 1.42);
  cyl(.40, .46, .16, 16, stoneMat, -2.95, .38, 1.42);
  plane(.56, .56, waterMat, -2.95, .465, 1.42, { rx: -P / 2 });
  cyl(.035, .045, .85, 7, stoneMat, -3.12, .43, -.66);
  box(.34, .12, .34, stoneMat, -3.12, .9, -.66);
  box(.1, .26, .1, stoneMat, -3.12, 1.12, -.66);
  box(.46, .1, .46, stoneMat, -3.12, 1.3, -.66);
  sphere(.12, stoneMat, -3.12, 1.43, -.66, { seg: 8 });
  box(.24, .26, .22, stoneMat, -3.12, 1.12, -.22, { cast: false });
  /* maple tree, ferns and bamboo screen */
  const trunk = cyl(.075, .11, 1.75, 8, darkWood, -2.98, .88, -2.55, { rz: .08 });
  const leaves = [];
  [[-.2, 2.15, -.25, .46, mapleRed], [.28, 2.35, .1, .42, mapleOrange], [-.35, 2.5, .28, .36, mapleRed], [.12, 2.72, -.2, .34, mapleOrange], [.38, 2.05, -.35, .3, mapleRed], [-.05, 2.0, .32, .34, mapleOrange]].forEach(([dx, y, dz, r, m], i) => {
    const s = sphere(r, m, -2.98 + dx, y, -2.55 + dz, { sy: .72, seg: 10 });
    leaves.push({ o: s, x: s.position.x, z: s.position.z, ph: i * 1.3, amp: .02 + (i % 3) * .012 });
  });
  for (let i = 0; i < 8; i++) {
    const bx = -3.38, bz = -3.9 + i * .16;
    cyl(.025, .03, 1.75 + (i % 3) * .12, 6, greenA, bx, .88, bz, { cast: false, receive: false });
  }
  box(.06, .05, 1.35, darkWood, -3.34, 1.25, -3.33);
  box(.06, .05, 1.35, darkWood, -3.34, .62, -3.33);
  [[-2.62, -.1], [-3.25, -1.4], [-2.56, -3.65], [-3.12, 2.1], [-2.58, 1.1]].forEach(([x, z], i) => {
    sphere(.19 + (i % 2) * .05, i % 2 ? greenA : greenB, x, .15, z, { sx: 1.25, sy: .65, sz: 1.05, seg: 9, cast: false });
  });
  /* small wooden gate at the courtyard front */
  box(.07, 1.12, .07, darkWood, -3.36, .56, CZ1 + .06);
  box(.07, 1.12, .07, darkWood, -2.66, .56, CZ1 + .06);
  box(.8, .06, .08, darkWood, -3.01, 1.1, CZ1 + .06);

  /* ==================== UPPER STOREY AND ROOF ==================== */
  /* upper walls y 3.04..5.05 */
  const UY = EY + .17;
  wallX(-2.3, 3.6, 4.14, UY, H2, plaster);
  wallX(-2.3, 3.6, BZ0 - .06, UY, H2, plaster);
  wallZ(BZ0, BZ1, 3.64, UY, H2, plaster);
  wallZ(BZ0, BZ1, -2.36, UY, H2, plaster);
  wallX(-2.3, 3.6, -1.9, UY, H2, plasterIn);
  /* upper front timber frame and mushiko window */
  [[-2.25, 0], [-.9, 0], [.55, 0], [2.65, 0], [3.55, 0]].forEach(([x]) => box(.15, H2 - UY, .17, darkWood, x, (UY + H2) / 2, 4.17));
  box(5.86, .14, .18, darkWood, .65, UY + .07, 4.18);
  box(5.86, .15, .18, darkWood, .65, 4.32, 4.18);
  plane(1.9, .72, warmGlow, 1.6, 3.78, 4.09);
  box(2.04, .08, .12, darkWood, 1.6, 4.16, 4.17);
  box(2.04, .08, .12, darkWood, 1.6, 3.4, 4.17);
  box(.08, .82, .12, darkWood, .63, 3.78, 4.17);
  box(.08, .82, .12, darkWood, 2.57, 3.78, 4.17);
  for (let i = 0; i < 9; i++) box(.055, .74, .075, white, .82 + i * .195, 3.78, 4.2);
  /* upper side windows */
  plane(.1, .72, warmGlow, 3.62, 3.85, 2.1, { ry: P / 2 });
  box(.1, .08, .95, darkWood, 3.66, 4.25, 2.1);
  box(.1, .08, .95, darkWood, 3.66, 3.45, 2.1);
  box(.1, .88, .08, darkWood, 3.66, 3.85, 1.65);
  box(.1, .88, .08, darkWood, 3.66, 3.85, 2.55);
  /* pent roof between floors over the street front */
  box(6.8, .11, 1.3, roofMat, .65, 3.16, 4.74, { rx: .30 });
  box(6.85, .07, .12, darkWood, .65, 2.96, 5.34);
  [-1.9, 0, 1.9, 3.35].forEach(x => box(.07, .07, .95, darkWood, x, 3.02, 4.62, { rx: .32 }));
  /* main gable roof: ridge along the lane at z = 0 */
  box(8.45, .16, 5.15, roofMat, .65, 5.38, 2.44, { rx: .25 });
  box(8.45, .16, 5.15, roofMat, .65, 5.38, -2.44, { rx: -.25 });
  cyl(.14, .14, 8.5, 10, ridgeMat, .65, 6.03, 0, { rz: P / 2 });
  box(8.52, .10, .18, tileTrim, .65, 6.13, 0);
  [-3.2, -1.6, 0, 1.6, 3.2, 4.8].forEach(x => cyl(.07, .07, .55, 8, ridgeMat, x, 6.13, 0, { rz: P / 2 }));
  box(8.4, .09, .16, tileTrim, .65, 4.76, 4.86);
  box(8.4, .09, .16, tileTrim, .65, 4.76, -4.86);
  /* gable ends */
  const gShape = new T.Shape(); gShape.moveTo(-4.45, 0); gShape.lineTo(4.45, 0); gShape.lineTo(0, 1.24); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-2.34, 3.62].forEach(x => {
    const g = new T.Mesh(gGeo, mat("#e7dfd0", { side: "double", map: textures.plaster({ base: "#e7dfd0", rx: 2, ry: 1, seed: 31 }) }));
    g.position.set(x, H2 - .01, 0); g.rotation.y = P / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
    box(.14, 1.25, .16, darkWood, x, H2 + .6, 0);
  });

  /* ==================== GROUND-FLOOR PARTITIONS ==================== */
  const PX = -.25;
  wallZ(BZ0, -3.1, PX, 0, EY, plasterIn, .10);
  wallZ(-3.1, -2.0, PX, 2.06, EY, plasterIn, .10);
  wallZ(-2.0, -.65, PX, 0, EY, plasterIn, .10);
  wallZ(-.65, .55, PX, 2.06, EY, plasterIn, .10);
  wallZ(.55, 2.0, PX, 0, EY, plasterIn, .10);
  wallZ(2.0, 3.0, PX, 2.06, EY, plasterIn, .10);
  wallZ(3.0, BZ1, PX, 0, EY, plasterIn, .10);
  [[-3.1, -2.0], [-.65, .55], [2.0, 3.0]].forEach(([a, b]) => {
    box(.16, .13, b - a + .16, darkWood, PX, 2.06, (a + b) / 2);
    box(.14, EY, .12, darkWood, PX, EY / 2, a);
    box(.14, EY, .12, darkWood, PX, EY / 2, b);
  });
  wallX(PX + .05, 2.2, .98, 0, EY, plasterIn, .10);
  wallX(2.2, 3.1, .98, 2.06, EY, plasterIn, .10);
  wallX(3.1, 3.6, .98, 0, EY, plasterIn, .10);
  box(.18, .13, 1.0, darkWood, 2.65, 2.06, .98);
  wallX(PX + .05, .6, -1.55, 0, EY, plasterIn, .10);
  wallX(.6, 1.5, -1.55, 2.06, EY, plasterIn, .10);
  wallX(1.5, 3.6, -1.55, 0, EY, plasterIn, .10);
  box(.98, .13, .18, darkWood, 1.05, 2.06, -1.55);
  /* sliding shoji doors parked beside the openings */
  box(.76, 2.0, .05, shojiMat, PX + .08, 1.03, 3.48, { ry: P / 2 });
  box(.05, 2.04, .82, darkWood, PX + .02, 1.04, 3.48);
  box(.86, 2.0, .05, shojiMat, 1.98, 1.03, -1.62);
  box(.92, 2.04, .05, darkWood, 1.98, 1.04, -1.60);
  /* ceiling beams on the ground floor */
  [-3.2, -1.6, 0, 1.6, 3.2].forEach(z => box(5.85, .15, .15, darkWood, .65, EY - .14, z));
  box(.15, 2.65, .15, darkWood, PX, 1.32, 3.0);
  box(.15, 2.65, .15, darkWood, 2.68, 1.32, .98);
  box(.15, 2.65, .15, darkWood, 1.05, 1.32, -1.55);

  /* ==================== EARTHEN PASSAGE ==================== */
  plane(1.98, 8.26, earthMat, -1.25, .028, 0, { rx: -P / 2 });
  for (let i = 0; i < 7; i++) box(1.42, .035, .58, stoneMat, -1.25 + ((i % 2) - .5) * .14, .042, 3.45 - i * 1.06, { cast: false });
  box(1.34, .05, .16, midWood, -1.25, .06, 4.0);
  /* shoe shelf, basket and umbrella stand */
  box(1.05, .08, .32, midWood, -1.93, .86, 2.94);
  [-.45, .45].forEach(dx => box(.07, .84, .28, midWood, -1.93 + dx, .43, 2.94));
  box(.34, .26, .38, ink, -1.93, 1.04, 2.94);
  box(.28, .2, .32, mat("#6f523a", { roughness: .85 }), -1.9, 1.24, 2.94);
  box(.04, .72, .04, darkWood, -.46, .36, 3.82);
  box(.04, .72, .04, darkWood, -.26, .36, 3.82);
  [[-.43, .84, .06], [-.32, .9, -.04]].forEach(([x, y, rz], i) => cyl(.025, .03, .82, 7, i ? ink : mat("#5d6d70", { roughness: .5 }), x, y, 3.82, { rz }));
  /* passage bench and plant */
  box(1.08, .07, .34, midWood, -1.62, .45, 1.15);
  [-.45, .45].forEach(dx => box(.07, .43, .28, midWood, -1.62 + dx, .215, 1.15));
  pot(-.48, 1.22, .62, greenB);
  /* hanging lantern in the passage */
  const passLamp = light.point("#ffd39a", .85, -1.25, 2.2, 1.9, { distance: 6.5, decay: 1.2 });
  cyl(.18, .21, .3, 12, mat("#f4e4c2", { roughness: .7, emissive: "#ffcf8f", emissiveIntensity: .35 }), -1.25, 2.32, 1.9);
  cyl(.012, .012, .55, 5, ink, -1.25, 2.78, 1.9, { cast: false });

  /* ==================== FRONT TATAMI ROOM ==================== */
  plane(3.68, 2.94, tatamiMat, 1.69, .035, 2.56, { rx: -P / 2 });
  box(3.68, .07, .09, darkWood, 1.69, .04, 4.02, { cast: false });
  box(1.25, .08, .7, midWood, 1.25, .42, 2.7);
  [[-.44, -.23], [.44, -.23], [-.44, .23], [.44, .23]].forEach(([dx, dz]) => box(.075, .4, .075, darkWood, 1.25 + dx, .2, 2.7 + dz));
  const cushionMat = mat("#3b5560", { map: textures.fabric({ photo: false, base: "#3b5560", dark: "#283c45", light: "#53717f", rx: 2, ry: 2 }), roughness: .94 });
  rbox(.52, .07, .52, .035, cushionMat, 1.25, .08, 2.02, { ry: .03 });
  rbox(.52, .07, .52, .035, cushionMat, 1.25, .08, 3.36, { ry: -.02 });
  /* tansu chest with iron pulls */
  box(.9, .86, .42, midWood, 2.9, .45, 1.45);
  for (let i = 0; i < 3; i++) {
    box(.82, .025, .025, darkWood, 2.9, .31 + i * .25, 1.67);
    box(.09, .04, .04, ink, 2.9, .31 + i * .25, 1.7);
  }
  cyl(.11, .13, .2, 12, ceramic, 1.62, .57, 2.7);
  cyl(.045, .035, .11, 10, ceramic, 1.82, .52, 2.52);
  const frontLamp = light.point("#ffd9a8", .5, 1.4, 2.3, 2.8, { distance: 6.5, decay: 1.3 });

  /* ==================== KITCHEN ==================== */
  plane(3.68, 2.45, floorWood, 1.69, .034, -.285, { rx: -P / 2 });
  /* counter, sink, stove and upper cabinets */
  box(1.9, .82, .6, mat("#d8d0c0", { roughness: .8 }), 1.35, .41, -1.18);
  box(1.98, .06, .66, mat("#6f6a62", { roughness: .45 }), 1.35, .85, -1.18);
  box(.55, .045, .4, metal, 1.0, .885, -1.15);
  cyl(.025, .025, .32, 8, metal, 1.0, 1.05, -1.34);
  box(.055, .055, .24, metal, 1.0, 1.18, -1.26);
  box(.58, .045, .48, ink, 2.05, .885, -1.16);
  [[1.9, -1.16], [2.2, -1.16]].forEach(([x, z]) => cyl(.11, .11, .03, 12, metal, x, .92, z));
  cyl(.12, .14, .2, 12, mat("#b04136", { roughness: .5 }), 2.42, .99, -1.16);
  box(1.55, .7, .34, midWood, 1.25, 2.05, -1.29);
  for (let i = 0; i < 3; i++) {
    box(.46, .6, .03, darkWood, .72 + i * .52, 2.05, -1.1);
    box(.05, .05, .04, metal, .72 + i * .52, 2.05, -1.08);
  }
  /* kitchen shelves, jars and small prep table */
  box(.36, .05, 1.3, midWood, 3.38, 1.55, -.55);
  box(.36, .05, 1.3, midWood, 3.38, 1.05, -.55);
  [-.95, -.55, -.15].forEach((z, i) => cyl(.07, .08, .2 + (i % 2) * .06, 10, i % 2 ? ceramic : mat("#9a6a45", { roughness: .7 }), 3.36, 1.68, z));
  [-.9, -.5].forEach((z, i) => box(.22, .26, .26, white, 3.37, 1.22, z));
  box(.95, .07, .56, midWood, 2.45, .78, .28);
  [[-.4, -.2], [.4, -.2], [-.4, .2], [.4, .2]].forEach(([dx, dz]) => box(.06, .74, .06, darkWood, 2.45 + dx, .38, .28 + dz));
  cyl(.14, .16, .08, 12, ceramic, 2.3, .86, .28);
  box(.3, .025, .22, mat("#c9b28b", { roughness: .8 }), 2.68, .83, .24, { ry: .2 });
  const kitchenLamp = light.point("#ffe0b2", .62, 1.35, 2.35, -.35, { distance: 6.5, decay: 1.2 });

  /* ==================== TATAMI BACK ROOM ==================== */
  plane(3.68, 2.46, tatamiMat, 1.69, .036, -2.83, { rx: -P / 2 });
  /* tokonoma alcove on the east wall with hanging scroll and branch vase */
  box(.5, .07, 1.42, midWood, 3.3, .06, -2.9);
  box(.06, 2.08, .12, darkWood, 3.5, 1.04, -2.16);
  box(.06, 2.08, .12, darkWood, 3.5, 1.04, -3.64);
  box(.3, .06, 1.36, darkWood, 3.52, 2.09, -2.9);
  plane(.62, 1.3, basic("#efe3c6", { side: "double" }), 3.51, 1.33, -2.9, { ry: -P / 2 });
  plane(.32, .66, basic("#3a453d", { side: "double" }), 3.49, 1.36, -2.9, { ry: -P / 2 });
  cyl(.09, .12, .24, 10, ceramic, 3.25, .22, -2.42);
  [[0, 0, 0], [-.26, .28, .08], [.2, .32, -.08]].forEach(([dx, dy, dz], i) => cyl(.011, .015, .62 + i * .08, 6, darkWood, 3.25 + dx, .68 + dy * .5, -2.42 + dz, { rz: -.18 + dx, rx: dz }));
  /* low table, cushions, tea set and ceiling lamp */
  box(1.35, .08, .76, darkWood, 1.38, .4, -2.85);
  [[-.54, -.27], [.54, -.27], [-.54, .27], [.54, .27]].forEach(([dx, dz]) => box(.07, .36, .07, darkWood, 1.38 + dx, .18, -2.85 + dz));
  const zabuMat = mat("#8d6854", { map: textures.fabric({ photo: false, base: "#8d6854", dark: "#64473a", light: "#ab8670", rx: 2, ry: 2 }), roughness: .95 });
  rbox(.54, .07, .54, .035, zabuMat, 1.38, .075, -2.05, { ry: .02 });
  rbox(.54, .07, .54, .035, zabuMat, .48, .075, -2.85, { ry: .04 });
  cyl(.075, .09, .15, 12, ceramic, 1.42, .52, -2.83);
  cyl(.032, .028, .085, 10, white, 1.64, .49, -2.68);
  cyl(.032, .028, .085, 10, white, 1.6, .49, -2.96);
  const backLamp = light.point("#ffd7a2", .82, 1.35, 2.15, -2.7, { distance: 7.5, decay: 1.2 });
  cyl(.2, .24, .12, 12, mat("#f4e5c6", { roughness: .8, emissive: "#ffd59b", emissiveIntensity: .3 }), 1.35, 2.4, -2.7);
  cyl(.012, .012, 2.86, 5, ink, 1.35, 2.72, -2.7, { cast: false });
  /* small tansu and floor cushion corner */
  box(.7, .64, .38, midWood, 2.95, .35, -3.72);
  for (let i = 0; i < 2; i++) { box(.62, .02, .02, darkWood, 2.95, .25 + i * .24, -3.52); box(.08, .035, .035, ink, 2.95, .25 + i * .24, -3.5); }
  pot(3.05, -1.95, .55, greenA);

  /* ==================== UPPER ROOM ==================== */
  plane(5.65, 5.9, tatamiMat, .66, 3.075, 1.12, { rx: -P / 2 });
  /* ceiling and exposed beams above */
  box(5.86, .08, 6.02, midWood, .65, 4.96, 1.13, { cast: false });
  [-.9, .7, 2.3, 3.8].forEach(z => box(5.8, .16, .16, darkWood, .65, 4.82, z));
  [-1.9, -.2, 1.5, 3.35].forEach(x => box(.15, 1.8, .15, darkWood, x, 3.98, -1.85));
  /* shoji screen and low writing desk by the front window */
  plane(1.6, 1.25, shojiMat, -2.29, 3.78, 1.2, { ry: P / 2 });
  box(.1, .08, 1.74, darkWood, -2.31, 4.44, 1.2);
  box(.1, .08, 1.74, darkWood, -2.31, 3.12, 1.2);
  box(.1, 1.38, .08, darkWood, -2.31, 3.78, .35);
  box(.1, 1.38, .08, darkWood, -2.31, 3.78, 2.05);
  box(1.3, .07, .62, darkWood, 1.6, 3.48, 3.35);
  [[-.55, -.22], [.55, -.22], [-.55, .22], [.55, .22]].forEach(([dx, dz]) => box(.065, .4, .065, darkWood, 1.6 + dx, 3.27, 3.35 + dz));
  rbox(.5, .07, .5, .035, zabuMat, 1.6, 3.115, 2.7, { ry: .02 });
  box(.3, .025, .22, white, 1.4, 3.54, 3.33, { ry: .15 });
  cyl(.05, .055, .1, 10, ceramic, 1.88, 3.57, 3.38);
  /* low chest, folded bedding and plant */
  box(.95, .62, .46, midWood, 2.86, 3.4, 1.35);
  for (let i = 0; i < 2; i++) { box(.86, .022, .022, darkWood, 2.86, 3.28 + i * .24, 1.59); box(.09, .04, .04, ink, 2.86, 3.28 + i * .24, 1.62); }
  box(.72, .2, .5, mat("#ded6c2", { map: textures.fabric({ photo: false, base: "#ded6c2", dark: "#bcb29c", light: "#f0e9d8", rx: 2, ry: 2 }), roughness: .95 }), 2.5, 3.16, 2.35, { ry: .06 });
  pot(-.9, 3.45, .66, greenA);
  const upperLamp = light.point("#ffd9a8", .62, 1.2, 4.5, 1.1, { distance: 7.5, decay: 1.2 });
  cyl(.17, .21, .14, 12, mat("#f4e5c6", { roughness: .8, emissive: "#ffd59b", emissiveIntensity: .32 }), 1.2, 4.55, 1.1);
  cyl(.012, .012, .4, 5, ink, 1.2, 4.78, 1.1, { cast: false });

  /* small timber sign beside the front door */
  box(.22, .82, .045, mat("#e9dfc8", { roughness: .85 }), 3.3, 1.8, 4.29);
  for (let i = 0; i < 4; i++) box(.045, .12, .02, ink, 3.3, 2.08 - i * .16, 4.32);

  /* subtle moving elements: noren, maple leaves, kettle steam and basin water */
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sm = mat("#fff5e6", { transparent: true, opacity: .1, roughness: 1 });
    const sp = sphere(.08, sm, 1.68, .58, -2.75, { seg: 7 });
    sp.castShadow = false;
    steam.push({ s: sp, ph: i / 4 });
  }
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    const step = dt == null ? .016 : dt;
    for (let i = 0; i < noren.length; i++) {
      const n = noren[i];
      n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .055;
    }
    for (let i = 0; i < leaves.length; i++) {
      const l = leaves[i];
      l.o.position.x = l.x + Math.sin(t * .55 + l.ph) * l.amp;
      l.o.position.z = l.z + Math.cos(t * .47 + l.ph) * l.amp * .7;
      l.o.rotation.z = Math.sin(t * .42 + l.ph) * .04;
    }
    for (let i = 0; i < steam.length; i++) {
      const sp = steam[i];
      const p = ((now * .00016 + sp.ph) % 1 + 1) % 1;
      sp.s.position.set(1.45 + Math.sin(p * 6.283 + i * 1.7) * .06, .52 + p * .72, -2.76 + Math.cos(p * 5.2 + i) * .04);
      const sc = .55 + p * 1.7;
      sp.s.scale.set(sc, sc, sc);
      sp.s.material.opacity = Math.sin(p * Math.PI) * .11;
    }
    if (waterMat.map) waterMat.map.offset.y = (waterMat.map.offset.y + step * .008) % 1;
    passLamp.intensity = .85 + Math.sin(t * 1.3) * .02;
    backLamp.intensity = .82 + Math.sin(t * .9 + 1.1) * .015;
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Lane", title: "Silver-mine lane in Hamada",
        text: "A dark timber lattice front and tiled roof face the old lane in this sample Iwami townhouse in Hamada.",
        eye: V(1.7, 1.75, 10.6), look: V(.3, 1.95, 3.4), hold: 3.4
      },
      {
        key: "Passage", title: "Earthen passage from front to back",
        text: "The long earthen passage runs under dark beams, with the timber front behind and the courtyard opening on the left.",
        eye: V(-1.25, 1.62, 3.15), look: V(-1.25, 1.22, -2.6), hold: 3.1, travel: 4.8,
        via: [V(.5, 1.72, 6.9), V(-1.05, 1.68, 4.9), V(-1.25, 1.64, 3.8)]
      },
      {
        key: "Garden", title: "A small courtyard garden inside the block",
        text: "A maple, moss and a stone basin fill the narrow courtyard, bringing green light into the middle of this sample townhouse.",
        eye: V(-2.92, 1.62, 1.95), look: V(-2.95, .82, -2.3), hold: 3.2, travel: 4.6,
        via: [V(-1.45, 1.62, 1.75), V(-2.12, 1.62, 1.25), V(-2.65, 1.62, 1.25), V(-2.9, 1.62, 1.55)]
      },
      {
        key: "Tatami", title: "Tatami back room with an alcove",
        text: "Renewed tatami, a low table and a simple alcove with a hanging scroll make the back room quiet and calm.",
        eye: V(2.72, 1.62, -3.42), look: V(.55, .86, -2.0), hold: 3.1, travel: 5.2,
        via: [V(-2.7, 1.62, 1.35), V(-2.1, 1.62, 1.15), V(-1.35, 1.62, .7), V(-1.25, 1.6, -1.5), V(-1.25, 1.6, -2.55), V(-.25, 1.6, -2.55), V(.75, 1.62, -2.85)]
      },
      {
        key: "Kitchen", title: "Kitchen along the old back wall",
        text: "A new counter, sink and two-burner stove sit under timber cabinets, with a small table for daily meals.",
        eye: V(2.62, 1.62, .62), look: V(.65, .92, -1.08), hold: 3.0, travel: 4.2,
        via: [V(1.05, 1.62, -2.15), V(1.05, 1.62, -1.55), V(1.35, 1.62, -.35)]
      },
      {
        key: "Upper", title: "Upper room under the roof beams",
        text: "The upstairs room has low beams, a writing desk by the slatted window and a view over the old lane.",
        eye: V(2.62, 4.64, 3.05), look: V(.45, 3.86, -.4), hold: 3.2, travel: 4.8,
        via: [V(2.55, 2.35, 1.25), V(2.5, 3.4, 2.05), V(2.58, 4.2, 2.65)]
      }
    ]
  };
};
