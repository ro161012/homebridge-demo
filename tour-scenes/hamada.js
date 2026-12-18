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

  /* Palette and surfaces: photo PBR scans for every visible surface */
  const plaster = mat("#e7dfd0", { map: textures.plaster({ base: "#e7dfd0", rx: 2, ry: 1, seed: 4 }), roughness: .92 });
  const plasterIn = mat("#e9e2d4", { map: textures.plaster({ base: "#e9e2d4", rx: 2, ry: 2, seed: 8 }), roughness: .94 });
  const darkWood = mat("#4c392b", { map: textures.wood({ base: "#4c392b", dark: "#2c2018", light: "#68503c", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#7d5a3f", { map: textures.wood({ base: "#7d5a3f", dark: "#5a3e2b", light: "#987252", planks: 6, rx: 3, ry: 2 }), roughness: .76 });
  const floorWood = mat("#96714c", { map: textures.wood({ base: "#96714c", dark: "#6f5238", light: "#b08a62", planks: 8, rx: 4, ry: 4 }), roughness: .68 });
  const wainscotMat = mat("#4c392b", { map: textures.wood({ base: "#4c392b", dark: "#2c2018", light: "#68503c", planks: 7, rx: 3, ry: 1 }), roughness: .82 });
  const roofMat = mat("#4c5661", { map: textures.tile({ photo: "kawara", base: "#4c5661", dark: "#2e3640", light: "#73808c", rx: 5, ry: 2 }), roughness: .72 });
  const ridgeMat = mat("#39424b", { map: textures.tile({ photo: "kawara", base: "#39424b", dark: "#252c33", light: "#56616c", rx: 4, ry: 1 }), roughness: .58 });
  const tileTrim = mat("#3e4852", { map: textures.tile({ photo: "kawara", base: "#3e4852", dark: "#28313a", light: "#5d6a76", rx: 4, ry: 1 }), roughness: .6 });
  const stoneMat = mat("#918c81", { map: textures.stone({ base: "#918c81", dark: "#636057", light: "#b2ada1", rx: 3, ry: 2 }), roughness: .93 });
  const stoneStep = mat("#a5a195", { map: textures.stone({ photo: "stonefloor", base: "#a5a195", dark: "#7d7a70", light: "#c4c0b4", rx: 2, ry: 2 }), roughness: .9 });
  const rockMat = mat("#7d7a6c", { map: textures.gravel({ photo: "mossyrock", base: "#7d7a6c", dark: "#5a584d", light: "#9c9888", rx: 2, ry: 2 }), roughness: .96 });
  const laneMat = mat("#a49b8b", { map: textures.gravel({ photo: "stonefloor", base: "#a49b8b", dark: "#7e766a", light: "#c2bbac", rx: 8, ry: 5 }), roughness: .96 });
  const earthMat = mat("#8b7b64", { map: textures.plaster({ photo: "doma", base: "#8b7b64", rx: 3, ry: 1, seed: 13 }), roughness: .95 });
  const earthWallMat = mat("#c9b99a", { map: textures.plaster({ base: "#c9b99a", rx: 3, ry: 1, seed: 17 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#b5ad7c", dark: "#77714c" }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0e1", frame: "#523b2b" }), roughness: .9, side: "double", emissive: "#fff0d2", emissiveIntensity: .12 });
  const warmGlow = mat("#ffe7bd", { map: textures.plaster({ photo: "paper", base: "#ffe7bd", rx: 1, ry: 1 }), emissive: "#ffd9a0", emissiveIntensity: .55, roughness: .9, side: "double" });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 1, ry: 1 }), roughness: .55 });
  const metal = mat("#9aa3a6", { map: textures.stone({ photo: "metal", base: "#9aa3a6", dark: "#7b8386", light: "#bcc4c7", rx: 2, ry: 2 }), roughness: .35, metalness: .6 });
  const ceramic = mat("#3b4c48", { map: textures.plaster({ base: "#3b4c48", rx: 1, ry: 1 }), roughness: .35 });
  const ink = mat("#2b2f31", { map: textures.stone({ photo: "metal", base: "#2b2f31", dark: "#1b1e20", light: "#454a4d", rx: 1, ry: 1 }), roughness: .5, metalness: .2 });
  const greenA = mat("#4c6e42", { map: textures.grass({ photo: "grass", base: "#4c6e42", dark: "#35502e", light: "#6b8c5c", rx: 2, ry: 2 }), roughness: .95 });
  const greenB = mat("#63854c", { map: textures.grass({ photo: "grass", base: "#63854c", dark: "#476238", light: "#82a368", rx: 2, ry: 2 }), roughness: .95 });
  const mapleRed = mat("#b3402a", { map: textures.grass({ photo: "grass", base: "#b3402a", dark: "#7d2a1a", light: "#d05f45", rx: 2, ry: 2 }), roughness: .9 });
  const mapleOrange = mat("#cc7b3a", { map: textures.grass({ photo: "grass", base: "#cc7b3a", dark: "#96521f", light: "#e39a5c", rx: 2, ry: 2 }), roughness: .9 });
  const mossMat = mat("#63764b", { map: textures.grass({ photo: "moss", base: "#63764b", dark: "#465838", light: "#7e9061", rx: 3, ry: 5 }), roughness: .98 });
  const waterMat = mat("#8aa3a0", { map: textures.water({ base: "#3b5c5e", light: "#89a8a3", dark: "#223b3f", rx: 2, ry: 2, seed: 6 }), roughness: .16, metalness: .2 });
  const gutterWater = mat("#778a84", { map: textures.water({ base: "#3b5c5e", light: "#89a8a3", dark: "#223b3f", rx: 8, ry: 1, seed: 9 }), roughness: .16, metalness: .2 });
  const norenMat = mat("#2f4a5c", { map: textures.fabric({ base: "#2f4a5c", dark: "#1f3442", light: "#48677c", rx: 2, ry: 2 }), roughness: .9, side: "double" });
  const cushionMat = mat("#3b5560", { map: textures.fabric({ base: "#3b5560", dark: "#283c45", light: "#53717f", rx: 2, ry: 2 }), roughness: .94 });
  const zabuMat = mat("#8d6854", { map: textures.fabric({ base: "#8d6854", dark: "#64473a", light: "#ab8670", rx: 2, ry: 2 }), roughness: .95 });
  const beddingMat = mat("#ded6c2", { map: textures.fabric({ base: "#ded6c2", dark: "#bcb29c", light: "#f0e9d8", rx: 2, ry: 2 }), roughness: .95 });
  const basketMat = mat("#6f523a", { map: textures.wood({ photo: "bamboo", base: "#6f523a", dark: "#4a3524", light: "#8f6e4e", rx: 2, ry: 2 }), roughness: .85 });
  const bambooMat = mat("#5d7a3e", { map: textures.wood({ photo: "bamboo", base: "#5d7a3e", dark: "#3f5629", light: "#7e9c5a", rx: 1, ry: 3 }), roughness: .7 });
  const barkMat = mat("#5a4634", { map: textures.wood({ photo: "bark", base: "#5a4634", dark: "#3a2c20", light: "#7a624a", rx: 1, ry: 3 }), roughness: .95 });
  const counterMat = mat("#b9a98f", { map: textures.wood({ base: "#b9a98f", dark: "#8f8068", light: "#d4c6ae", planks: 5, rx: 2, ry: 1 }), roughness: .8 });
  const counterTop = mat("#6f6a62", { map: textures.stone({ photo: "stonefloor", base: "#6f6a62", dark: "#55514b", light: "#8d877d", rx: 2, ry: 1 }), roughness: .45 });
  const backsplashMat = mat("#d8d0c0", { map: textures.tile({ photo: "walltile", base: "#d8d0c0", dark: "#b8b0a0", light: "#eee8da", rx: 4, ry: 2 }), roughness: .5 });
  const paperShade = mat("#f4e5c6", { map: textures.plaster({ photo: "paper", base: "#f4e5c6", rx: 1, ry: 1 }), roughness: .8, emissive: "#ffd59b", emissiveIntensity: .3 });
  const signMat = mat("#e9dfc8", { map: textures.wood({ base: "#e9dfc8", dark: "#c9bda2", light: "#f5ecd9", rx: 1, ry: 1 }), roughness: .85 });
  const poleMat = mat("#9d9a92", { map: textures.plaster({ base: "#9d9a92", rx: 1, ry: 4 }), roughness: .95 });
  const wireMat = mat("#2f3032", { roughness: .7 });
  const darkWin = mat("#2e3740", { map: textures.plaster({ base: "#2e3740", rx: 1, ry: 1 }), roughness: .3, metalness: .2 });
  const redPot = mat("#7a2620", { map: textures.plaster({ base: "#7a2620", rx: 1, ry: 1 }), roughness: .5 });
  const brownJar = mat("#9a6a45", { map: textures.stone({ photo: "stonefloor", base: "#9a6a45", dark: "#7a5234", light: "#b8875e", rx: 1, ry: 1 }), roughness: .7 });
  const boardMat = mat("#c9b28b", { map: textures.wood({ base: "#c9b28b", dark: "#a38c66", light: "#e0cba6", rx: 1, ry: 1 }), roughness: .8 });
  const scrollTex = tex(128, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#efe4c8"); gr.addColorStop(.55, "#e8dcc0"); gr.addColorStop(1, "#d9ccb0");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(255,250,235,.10)" : "rgba(120,100,70,.05)"; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1); }
    g.strokeStyle = "rgba(40,44,42,.72)"; g.lineCap = "round";
    g.lineWidth = 2.4; g.beginPath(); g.moveTo(14, 132); g.quadraticCurveTo(38, 96, 62, 118); g.quadraticCurveTo(84, 138, 112, 104); g.stroke();
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(20, 146); g.quadraticCurveTo(52, 128, 78, 140); g.quadraticCurveTo(96, 148, 114, 132); g.stroke();
    g.lineWidth = 1.1; g.beginPath(); g.moveTo(72, 60); g.quadraticCurveTo(80, 88, 66, 110); g.stroke();
    g.lineWidth = .9; g.beginPath(); g.moveTo(72, 74); g.quadraticCurveTo(88, 70, 96, 80); g.moveTo(70, 86); g.quadraticCurveTo(56, 82, 50, 92); g.stroke();
    g.fillStyle = "rgba(150,52,40,.8)"; g.fillRect(96, 160, 9, 9);
    g.fillStyle = "rgba(40,44,42,.55)"; g.fillRect(30, 162, 22, 2); g.fillRect(30, 168, 14, 2);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" });

  /* Lane, gutter and ground */
  plane(120, 120, mat("#7d8667", { map: textures.grass({ base: "#7d8667", dark: "#5d684c", light: "#96a17d", rx: 20, ry: 20 }), roughness: .98 }), 0, -.05, -16, { rx: -P / 2 });
  plane(46, 4.3, laneMat, 0, .006, 6.5, { rx: -P / 2 });
  plane(46, 11.8, laneMat, 0, .004, -1.55, { rx: -P / 2 });
  box(46, .08, .32, stoneMat, 0, -.01, 4.36, { cast: false });
  box(46, .04, .14, gutterWater, 0, .014, 4.58, { cast: false });
  [[-4.6, 5.2], [-2.5, 5.65], [-.4, 5.35], [2.1, 5.75], [4.2, 5.3]].forEach(([x, z], i) => rbox(.55 + (i % 2) * .12, .035, .34, .012, stoneStep, x, .03, z, { ry: i * .18, cast: false }));

  /* Neighbouring townhouses frame the lane */
  function neighbour(x, w, body) {
    box(w + .12, .3, 8.32, stoneMat, x, .1, -.1, { cast: false });
    box(w, 3.7, 8.2, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(Math.abs(x) * 7) }), roughness: .94 }), x, 2.1, -.1);
    box(w + .3, .14, 4.7, roofMat, x, 3.42, 2.35, { rx: .27 });
    box(w + .3, .14, 4.7, roofMat, x, 3.42, -2.55, { rx: -.27 });
    box(w + .36, .09, .12, darkWood, x, 2.8, 4.64);
    box(w + .2, .12, .5, ridgeMat, x, 4.06, -.1);
    box(w, 1.35, 6.8, mat("#ddd5c6", { map: textures.plaster({ base: "#ddd5c6", rx: 2, ry: 1, seed: 21 }), roughness: .94 }), x, 4.6, -1.2);
    box(w + .4, .15, 7.4, roofMat, x, 5.55, -1.2, { rx: .24 });
    box(w + .44, .08, .1, darkWood, x, 4.68, 2.52);
    for (let i = 0; i < 8; i++) box(.075, 2.62, .16, darkWood, x - w / 2 + .3 + i * (w - .6) / 7, 1.36, 4.02);
    box(w - .3, .1, .14, darkWood, x, 2.68, 4.04);
    box(w - .3, .08, .1, darkWood, x, 4.04, 4.14);
    box(w - .3, .06, .08, darkWood, x, 3.56, 4.14);
    for (let i = 0; i < 14; i++) box(.05, .46, .05, darkWood, x - w / 2 + .35 + i * (w - .7) / 13, 3.8, 4.14);
    box(w * .3, .85, .06, shojiMat, x - w * .18, 1.7, 4.06);
    box(w * .28, .34, .06, darkWin, x + w * .2, 1.95, 4.08);
    for (let i = 0; i < 6; i++) box(.06, .06, .62, darkWood, x - w / 2 + .45 + i * (w - .9) / 5, 2.76, 4.32, { rx: .27 });
    box(w, 2.05, 4.0, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: 27 }), roughness: .94 }), x, 1.2, -3.1);
    box(w, .12, 4.3, roofMat, x, 2.6, -3.1, { rx: .12 });
  }
  neighbour(-7.25, 6.2, "#ddd4c3");
  neighbour(7.35, 6.4, "#e2d9c8");

  /* Distant trees, utility pole and wires */
  const trees = [];
  for (let i = 0; i < 12; i++) {
    const tx = -24 + i * 4.4 + ((i * 7) % 3) * .8, tz = -19 - (i % 3) * 2.2, th = 4.5 + (i % 4) * .7;
    cyl(.13, .21, th * .45, 8, barkMat, tx, th * .23, tz, { cast: false, receive: false });
    cyl(.04, .06, 1.2, 6, barkMat, tx + .35, th * .52, tz + .1, { rz: -.65, cast: false, receive: false });
    for (let k = 0; k < 4; k++) sphere(1.3 - k * .2, k % 2 ? greenA : greenB, tx + ((k % 2) - .5) * .55 + (k === 3 ? .4 : 0), th * .55 + k * .62, tz + (k === 2 ? .25 : 0), { sy: .74, seg: 10, cast: false, receive: false });
  }
  cyl(.11, .14, 7.4, 8, poleMat, 5.4, 3.7, 6.9);
  box(1.5, .09, .09, poleMat, 5.4, 6.5, 6.9);
  box(.08, .75, .08, white, 4.9, 6.9, 6.9);
  box(.08, .75, .08, white, 5.9, 6.9, 6.9);
  cyl(.16, .16, .42, 10, poleMat, 5.4, 6.0, 6.9);
  [5.4, 4.9, 5.9].forEach((x, i) => box(34, .018, .018, wireMat, x - 4, 7.22 - i * .06, 6.9 - i * .2, { rz: -.012 }));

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
  rbox(2.34, .06, .16, .012, darkWood, 1.6, 1.05, 4.25);
  /* Small tiled canopy over the front door */
  box(1.72, .08, .88, roofMat, -1.25, 2.62, 4.42, { rx: .22 });
  box(1.76, .06, .08, darkWood, -1.25, 2.48, 4.82);
  box(1.68, .07, .09, darkWood, -1.25, 2.51, 4.76);
  [-1.92, -.58].forEach(x => box(.07, .07, .78, darkWood, x, 2.41, 4.52, { rx: .22 }));
  /* vertical timber wainscot along the street front */
  box(.4, .9, .04, wainscotMat, -2.1, .45, 4.21);
  box(1.1, .9, .04, wainscotMat, -.05, .45, 4.21);
  box(.9, .9, .04, wainscotMat, 3.15, .45, 4.21);
  box(2.2, 1.06, .04, wainscotMat, 1.6, .53, 4.21);
  /* Sliding lattice front door, parked half open */
  box(.72, 2.06, .06, darkWood, -1.56, 1.05, 4.19);
  box(.56, 1.7, .05, shojiMat, -1.56, 1.1, 4.22);
  for (let i = 0; i < 7; i++) box(.025, 1.78, .035, darkWood, -1.84 + i * .093, 1.06, 4.25);
  box(.88, .11, .08, darkWood, -1.56, 2.08, 4.24);
  box(.88, .11, .08, darkWood, -1.56, .09, 4.24);
  box(1.0, .05, .06, darkWood, -1.56, 2.17, 4.25);
  box(.035, .26, .05, metal, -1.25, 1.12, 4.28);
  /* Door step, bench, potted plants and paper lantern */
  rbox(1.55, .14, .52, .02, stoneStep, -1.25, .07, 4.48, { cast: false });
  rbox(1.2, .08, .38, .02, midWood, 2.25, .46, 4.62);
  [-.5, .5].forEach(dx => rbox(.08, .42, .08, .015, darkWood, 2.25 + dx, .23, 4.62));
  function potAt(x, y, z, s, matLeaf) {
    cyl(.16 * s, .12 * s, .26 * s, 10, ceramic, x, y + .13 * s, z);
    sphere(.27 * s, matLeaf, x, y + .5 * s, z, { sy: 1.15, seg: 9 });
    sphere(.19 * s, greenB, x + .12 * s, y + .66 * s, z - .06 * s, { sy: 1.05, seg: 8 });
    sphere(.17 * s, matLeaf, x - .1 * s, y + .58 * s, z + .08 * s, { sy: 1.0, seg: 8 });
  }
  function pot(x, z, s, matLeaf) { potAt(x, 0, z, s, matLeaf); }
  pot(.35, 4.5, 1.05, greenA);
  pot(-2.55, 4.48, .9, greenB);
  pot(3.05, 5.1, 1.2, greenA);
  cyl(.095, .095, .34, 12, warmGlow, -2.18, 1.85, 4.52);
  rbox(.24, .05, .24, .012, darkWood, -2.18, 2.04, 4.52);
  rbox(.24, .05, .24, .012, darkWood, -2.18, 1.66, 4.52);
  box(.04, .04, .36, darkWood, -2.18, 2.09, 4.36);
  cyl(.012, .012, .08, 5, ink, -2.18, 2.05, 4.52, { cast: false });
  /* Noren curtain panels over the open door half */
  const noren = [];
  for (let i = 0; i < 3; i++) {
    const p = box(.235, .58, .025, norenMat, -.55 - i * .255, 2.08, 4.31);
    noren.push({ m: p, ph: i * .8 });
  }
  box(1.0, .055, .055, midWood, -1.0, 2.39, 4.31);
  [-1.52, -.48].forEach(x => cyl(.035, .035, .04, 8, darkWood, x, 2.39, 4.31, { rz: P / 2 }));

  /* West wall (x = -2.36) with opening to courtyard z -1.0..1.9 */
  wallZ(BZ0, -1.0, -2.36, 0, EY, plaster);
  wallZ(-1.0, 1.9, -2.36, 2.16, EY, plaster);
  wallZ(1.9, BZ1, -2.36, 0, EY, plaster);
  box(.16, .16, .22, darkWood, -2.2, 2.16, -1.0);
  box(.16, .16, .22, darkWood, -2.2, 2.16, 1.9);
  box(.18, EY, .18, darkWood, -2.34, EY / 2, -1.0);
  box(.18, EY, .18, darkWood, -2.34, EY / 2, 1.9);
  /* parked shoji screens at the courtyard opening */
  plane(.92, 1.96, shojiMat, -2.29, 1.10, -1.48, { ry: P / 2 });
  plane(.92, 1.96, shojiMat, -2.29, 1.10, 2.38, { ry: P / 2 });
  box(.12, .08, .92, darkWood, -2.3, 2.14, -1.48);
  box(.12, .08, .92, darkWood, -2.3, 2.14, 2.38);

  /* East wall, back wall and their exterior details */
  wallZ(BZ0, BZ1, 3.64, 0, EY, plaster);
  wallX(-2.3, 3.6, BZ0 - .06, 0, EY, plaster);
  /* back-room shoji window on the inside of the back wall */
  plane(1.5, 1.14, shojiMat, 1.65, 1.62, BZ0 + .02);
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
  box(.16, 2.3, CZ1 - CZ0 + .2, earthWallMat, -3.52, 1.15, (CZ0 + CZ1) / 2, { receive: true });
  box(.22, .12, CZ1 - CZ0 + .3, roofMat, -3.52, 2.34, (CZ0 + CZ1) / 2);
  box(CX1 - CX0 + .3, 2.15, .14, earthWallMat, (CX0 + CX1) / 2 - .05, 1.07, CZ0 - .02, { receive: true });
  box(CX1 - CX0 + .3, .1, .2, roofMat, (CX0 + CX1) / 2 - .05, 2.16, CZ0 - .02);
  box(CX1 - CX0 + .1, 1.15, .14, earthWallMat, (CX0 + CX1) / 2, .58, CZ1 + .04);
  box(CX1 - CX0 + .22, .09, .22, roofMat, (CX0 + CX1) / 2, 1.18, CZ1 + .04);
  /* stepping stones, basin and stone lantern */
  for (let i = 0; i < 7; i++) rbox(.46, .05, .36, .015, stoneStep, -2.95 + ((i % 2) - .5) * .14, .045, -2.15 + i * .62, { ry: i * .32, cast: false });
  cyl(.27, .30, .26, 14, rockMat, -2.95, .13, 1.42);
  cyl(.40, .46, .16, 16, rockMat, -2.95, .38, 1.42);
  plane(.56, .56, waterMat, -2.95, .465, 1.42, { rx: -P / 2 });
  /* bamboo spout and ladle at the basin */
  cyl(.028, .028, .62, 8, bambooMat, -3.2, .64, 1.42, { rz: P / 2 });
  cyl(.028, .028, .62, 8, bambooMat, -3.3, .33, 1.42);
  cyl(.012, .012, .36, 6, bambooMat, -2.86, .5, 1.34, { rz: P / 2 });
  cyl(.04, .035, .06, 8, bambooMat, -2.68, .52, 1.34);
  /* stone lantern: base, shaft, platform, firebox with paper windows, roof and finial */
  cyl(.24, .30, .14, 8, rockMat, -3.12, .07, -.66);
  cyl(.07, .1, .62, 8, rockMat, -3.12, .45, -.66);
  cyl(.28, .22, .1, 8, rockMat, -3.12, .81, -.66);
  box(.28, .24, .28, rockMat, -3.12, 1.0, -.66);
  plane(.13, .15, warmGlow, -3.12, 1.0, -.516);
  plane(.13, .15, warmGlow, -3.12, 1.0, -.804, { ry: P });
  plane(.13, .15, warmGlow, -2.976, 1.0, -.66, { ry: P / 2 });
  plane(.13, .15, warmGlow, -3.264, 1.0, -.66, { ry: -P / 2 });
  cyl(.05, .36, .2, 4, rockMat, -3.12, 1.22, -.66, { ry: P / 4 });
  sphere(.075, rockMat, -3.12, 1.36, -.66, { seg: 8 });
  /* a small garden rock beside the lantern */
  sphere(.2, rockMat, -3.12, .14, -.22, { sx: 1.2, sy: .7, sz: 1.0, seg: 9, cast: false });
  /* maple tree, ferns and bamboo screen */
  const trunk = cyl(.075, .11, 1.75, 8, barkMat, -2.98, .88, -2.55, { rz: .08 });
  cyl(.03, .045, .95, 6, barkMat, -2.82, 1.72, -2.62, { rz: -.55 });
  cyl(.028, .04, .85, 6, barkMat, -3.12, 1.78, -2.42, { rz: .5 });
  const leaves = [];
  [[-.2, 2.15, -.25, .46, mapleRed], [.28, 2.35, .1, .42, mapleOrange], [-.35, 2.5, .28, .36, mapleRed], [.12, 2.72, -.2, .34, mapleOrange], [.38, 2.05, -.35, .3, mapleRed], [-.05, 2.0, .32, .34, mapleOrange], [-.42, 2.22, -.12, .3, mapleOrange], [.2, 2.55, .3, .28, mapleRed], [.02, 2.88, .02, .26, mapleOrange]].forEach(([dx, y, dz, r, m], i) => {
    const s = sphere(r, m, -2.98 + dx, y, -2.55 + dz, { sy: .72, seg: 10 });
    leaves.push({ o: s, x: s.position.x, z: s.position.z, ph: i * 1.3, amp: .02 + (i % 3) * .012 });
  });
  for (let i = 0; i < 8; i++) {
    const bx = -3.38, bz = -3.9 + i * .16;
    cyl(.025, .03, 1.75 + (i % 3) * .12, 6, bambooMat, bx, .88, bz, { cast: false, receive: false });
  }
  box(.06, .05, 1.35, darkWood, -3.34, 1.25, -3.33);
  box(.06, .05, 1.35, darkWood, -3.34, .62, -3.33);
  for (let i = 0; i < 4; i++) box(.04, .04, .16, darkWood, -3.34, 1.25, -3.86 + i * .34);
  [[-2.62, -.1], [-3.25, -1.4], [-2.56, -3.65], [-3.12, 2.1], [-2.58, 1.1]].forEach(([x, z], i) => {
    sphere(.19 + (i % 2) * .05, i % 2 ? greenA : greenB, x, .15, z, { sx: 1.25, sy: .65, sz: 1.05, seg: 9, cast: false });
  });
  /* small wooden gate at the courtyard front */
  box(.07, 1.12, .07, darkWood, -3.36, .56, CZ1 + .06);
  box(.07, 1.12, .07, darkWood, -2.66, .56, CZ1 + .06);
  box(.8, .06, .08, darkWood, -3.01, 1.1, CZ1 + .06);
  box(.96, .06, .2, roofMat, -3.01, 1.17, CZ1 + .06);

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
  plane(1.9, .72, warmGlow, 1.6, 3.78, 4.205);
  box(2.04, .08, .12, darkWood, 1.6, 4.16, 4.17);
  box(2.04, .08, .12, darkWood, 1.6, 3.4, 4.17);
  box(.08, .82, .12, darkWood, .63, 3.78, 4.17);
  box(.08, .82, .12, darkWood, 2.57, 3.78, 4.17);
  for (let i = 0; i < 9; i++) box(.055, .74, .075, white, .82 + i * .195, 3.78, 4.2);
  rbox(2.12, .06, .16, .012, darkWood, 1.6, 3.36, 4.24);
  /* upper side windows */
  plane(.1, .72, warmGlow, 3.705, 3.85, 2.1, { ry: P / 2 });
  box(.1, .08, .95, darkWood, 3.66, 4.25, 2.1);
  box(.1, .08, .95, darkWood, 3.66, 3.45, 2.1);
  box(.1, .88, .08, darkWood, 3.66, 3.85, 1.65);
  box(.1, .88, .08, darkWood, 3.66, 3.85, 2.55);
  rbox(.16, .06, 1.0, .012, darkWood, 3.72, 3.41, 2.1);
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
  for (let i = 0; i < 9; i++) box(.07, .07, 1.5, darkWood, -3.2 + i * .96, 4.8, 4.2, { rx: .25 });
  box(8.5, .09, .12, darkWood, .65, 4.68, 4.98);
  cyl(.045, .045, 4.55, 8, darkWood, 4.72, 2.35, 4.98);
  box(.12, .1, .22, darkWood, 4.72, .12, 4.9);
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
  /* sliding shoji doors parked beside the openings, with timber stiles and rails */
  box(.76, 2.0, .05, shojiMat, -0.165, 1.03, 3.48, { ry: P / 2 });
  box(.06, .08, .82, darkWood, -0.165, 2.07, 3.48);
  box(.06, .08, .82, darkWood, -0.165, .05, 3.48);
  box(.06, 2.0, .06, darkWood, -0.165, 1.05, 3.09);
  box(.06, 2.0, .06, darkWood, -0.165, 1.05, 3.87);
  box(.80, 1.94, .05, shojiMat, 1.98, 1.04, -1.635);
  box(.92, .08, .06, darkWood, 1.98, 2.07, -1.635);
  box(.92, .08, .06, darkWood, 1.98, .05, -1.635);
  box(.06, 2.0, .06, darkWood, 1.54, 1.05, -1.635);
  box(.06, 2.0, .06, darkWood, 2.42, 1.05, -1.635);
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
  rbox(.93, .08, .32, .015, midWood, -1.815, .86, 2.94);
  [-.425, .425].forEach(dx => rbox(.07, .84, .28, .012, midWood, -1.815 + dx, .43, 2.94));
  rbox(.34, .26, .38, .03, basketMat, -1.82, 1.03, 2.94);
  rbox(.28, .2, .32, .02, boardMat, -1.8, 1.26, 2.94);
  box(.04, .72, .04, darkWood, -.54, .36, 3.82);
  box(.04, .72, .04, darkWood, -.36, .36, 3.82);
  [[-.51, .84, .06], [-.40, .9, -.04]].forEach(([x, y, rz], i) => cyl(.025, .03, .82, 7, i ? ink : metal, x, y, 3.82, { rz }));
  /* passage bench and plant */
  rbox(1.08, .07, .34, .02, midWood, -1.62, .45, 1.15);
  [-.45, .45].forEach(dx => rbox(.07, .43, .28, .012, midWood, -1.62 + dx, .215, 1.15));
  pot(-.48, 1.22, .62, greenB);
  /* hanging lantern in the passage */
  const passLamp = light.point("#ffd39a", .85, -1.25, 2.2, 1.9, { distance: 6.5, decay: 1.2 });
  cyl(.18, .21, .3, 12, paperShade, -1.25, 2.32, 1.9);
  cyl(.19, .19, .03, 12, darkWood, -1.25, 2.48, 1.9);
  cyl(.2, .2, .03, 12, darkWood, -1.25, 2.16, 1.9);
  cyl(.012, .012, .55, 5, ink, -1.25, 2.78, 1.9, { cast: false });

  /* ==================== FRONT TATAMI ROOM ==================== */
  plane(3.68, 2.94, tatamiMat, 1.69, .035, 2.56, { rx: -P / 2 });
  box(3.68, .07, .09, darkWood, 1.69, .04, 4.02, { cast: false });
  rbox(1.25, .08, .7, .025, midWood, 1.25, .42, 2.7);
  [[-.44, -.23], [.44, -.23], [-.44, .23], [.44, .23]].forEach(([dx, dz]) => rbox(.075, .4, .075, .012, darkWood, 1.25 + dx, .2, 2.7 + dz));
  box(1.0, .06, .04, darkWood, 1.25, .36, 2.47);
  box(1.0, .06, .04, darkWood, 1.25, .36, 2.93);
  box(.04, .06, .5, darkWood, .81, .36, 2.7);
  box(.04, .06, .5, darkWood, 1.69, .36, 2.7);
  rbox(.52, .07, .52, .035, cushionMat, 1.25, .08, 2.02, { ry: .03 });
  rbox(.52, .07, .52, .035, cushionMat, 1.25, .08, 3.36, { ry: -.02 });
  /* tansu chest with iron pulls */
  rbox(.9, .86, .42, .03, midWood, 2.9, .45, 1.45);
  for (let i = 0; i < 3; i++) {
    rbox(.82, .24, .03, .01, darkWood, 2.9, .31 + i * .25, 1.678);
    rbox(.09, .04, .04, .01, ink, 2.9, .31 + i * .25, 1.71);
  }
  cyl(.11, .13, .2, 12, ceramic, 1.62, .56, 2.7);
  cyl(.045, .035, .11, 10, ceramic, 1.82, .515, 2.52);
  const frontLamp = light.point("#ffd9a8", .5, 1.4, 2.3, 2.8, { distance: 6.5, decay: 1.3 });

  /* ==================== KITCHEN ==================== */
  plane(3.68, 2.45, floorWood, 1.69, .034, -.285, { rx: -P / 2 });
  /* counter, sink, stove and upper cabinets */
  rbox(1.9, .82, .6, .02, counterMat, 1.35, .41, -1.18);
  for (let i = 0; i < 3; i++) {
    rbox(.58, .64, .03, .012, darkWood, .72 + i * .62, .44, -.862);
    rbox(.05, .05, .04, .01, metal, .72 + i * .62, .44, -.83);
  }
  rbox(1.98, .06, .66, .015, counterTop, 1.35, .85, -1.18);
  box(1.9, .5, .02, backsplashMat, 1.35, 1.13, -1.488);
  rbox(.55, .045, .4, .01, metal, 1.0, .885, -1.15);
  cyl(.04, .045, .04, 10, metal, 1.0, .905, -1.34);
  cyl(.025, .025, .32, 8, metal, 1.0, 1.07, -1.34);
  box(.055, .055, .24, metal, 1.0, 1.2, -1.26);
  cyl(.02, .02, .08, 8, metal, 1.0, 1.15, -1.15);
  rbox(.58, .045, .48, .01, ink, 2.05, .885, -1.16);
  [[1.9, -1.16], [2.2, -1.16]].forEach(([x, z]) => cyl(.11, .11, .03, 12, metal, x, .92, z));
  [1.86, 2.04, 2.22].forEach(x => cyl(.025, .025, .03, 8, metal, x, .86, -.905, { rx: P / 2 }));
  cyl(.12, .14, .2, 12, redPot, 2.42, 1.01, -1.16);
  cyl(.1, .12, .04, 12, redPot, 2.42, 1.13, -1.16);
  sphere(.025, ink, 2.42, 1.17, -1.16, { seg: 8 });
  rbox(1.55, .7, .34, .02, midWood, 1.25, 2.05, -1.335);
  for (let i = 0; i < 3; i++) {
    rbox(.46, .6, .03, .012, darkWood, .72 + i * .52, 2.05, -1.15);
    rbox(.05, .05, .04, .01, metal, .72 + i * .52, 2.05, -1.12);
  }
  /* kitchen shelves, jars and small prep table */
  rbox(.36, .05, 1.3, .015, midWood, 3.38, 1.55, -.55);
  rbox(.36, .05, 1.3, .015, midWood, 3.38, 1.05, -.55);
  [-.95, -.15].forEach(z => { box(.04, .2, .04, darkWood, 3.5, 1.45, z); box(.04, .2, .04, darkWood, 3.5, .95, z); });
  [-.95, -.55, -.15].forEach((z, i) => { const h = .2 + (i % 2) * .06; cyl(.07, .08, h, 10, i % 2 ? ceramic : brownJar, 3.36, 1.575 + h / 2, z); });
  [-.9, -.5].forEach((z, i) => box(.22, .26, .26, white, 3.37, 1.205, z));
  rbox(.95, .07, .56, .02, midWood, 2.45, .78, .28);
  [[-.4, -.2], [.4, -.2], [-.4, .2], [.4, .2]].forEach(([dx, dz]) => rbox(.06, .74, .06, .012, darkWood, 2.45 + dx, .38, .28 + dz));
  cyl(.14, .16, .08, 12, ceramic, 2.3, .855, .28);
  rbox(.3, .025, .22, .008, boardMat, 2.68, .828, .24, { ry: .2 });
  const kitchenLamp = light.point("#ffe0b2", .62, 1.35, 2.35, -.35, { distance: 6.5, decay: 1.2 });
  cyl(.17, .21, .14, 12, paperShade, 1.35, 2.42, -.35);
  cyl(.012, .012, .5, 5, ink, 1.35, 2.74, -.35, { cast: false });

  /* ==================== TATAMI BACK ROOM ==================== */
  plane(3.68, 2.46, tatamiMat, 1.69, .036, -2.83, { rx: -P / 2 });
  /* tokonoma alcove on the east wall with hanging scroll and branch vase */
  rbox(.5, .07, 1.42, .015, midWood, 3.3, .06, -2.9);
  box(.06, 2.08, .12, darkWood, 3.5, 1.04, -2.16);
  box(.06, 2.08, .12, darkWood, 3.5, 1.04, -3.64);
  box(.3, .06, 1.36, darkWood, 3.52, 2.09, -2.9);
  plane(.62, 1.3, scrollMat, 3.51, 1.33, -2.9, { ry: -P / 2 });
  cyl(.012, .012, .68, 6, darkWood, 3.505, 1.99, -2.9, { rx: P / 2 });
  cyl(.012, .012, .68, 6, darkWood, 3.505, .67, -2.9, { rx: P / 2 });
  cyl(.09, .12, .24, 10, ceramic, 3.25, .215, -2.42);
  [[0, 0, 0], [-.26, .28, .08], [.2, .32, -.08]].forEach(([dx, dy, dz], i) => cyl(.011, .015, .62 + i * .08, 6, darkWood, 3.25 + dx, .68 + dy * .5, -2.42 + dz, { rz: -.18 + dx, rx: dz }));
  /* low table, cushions, tea set and ceiling lamp */
  rbox(1.35, .08, .76, .025, darkWood, 1.38, .4, -2.85);
  [[-.54, -.27], [.54, -.27], [-.54, .27], [.54, .27]].forEach(([dx, dz]) => rbox(.07, .36, .07, .012, darkWood, 1.38 + dx, .18, -2.85 + dz));
  box(1.2, .06, .04, darkWood, 1.38, .36, -2.58);
  box(1.2, .06, .04, darkWood, 1.38, .36, -3.12);
  box(.04, .06, .56, darkWood, .84, .36, -2.85);
  box(.04, .06, .56, darkWood, 1.92, .36, -2.85);
  rbox(.54, .07, .54, .035, zabuMat, 1.38, .075, -2.05, { ry: .02 });
  rbox(.54, .07, .54, .035, zabuMat, .48, .075, -2.85, { ry: .04 });
  rbox(.42, .02, .28, .008, darkWood, 1.52, .45, -2.83);
  cyl(.075, .09, .15, 12, ceramic, 1.42, .515, -2.83);
  cyl(.032, .028, .085, 10, white, 1.64, .4825, -2.68);
  cyl(.032, .028, .085, 10, white, 1.6, .4825, -2.96);
  const backLamp = light.point("#ffd7a2", .82, 1.35, 2.15, -2.7, { distance: 7.5, decay: 1.2 });
  cyl(.2, .24, .12, 12, paperShade, 1.35, 2.4, -2.7);
  cyl(.012, .012, 2.86, 5, ink, 1.35, 2.72, -2.7, { cast: false });
  /* small tansu and floor cushion corner */
  rbox(.7, .64, .38, .025, midWood, 2.95, .35, -3.72);
  for (let i = 0; i < 2; i++) { rbox(.62, .24, .03, .01, darkWood, 2.95, .25 + i * .24, -3.518); rbox(.08, .035, .035, .01, ink, 2.95, .25 + i * .24, -3.49); }
  pot(3.05, -1.95, .55, greenA);

  /* ==================== UPPER ROOM ==================== */
  plane(5.65, 5.9, tatamiMat, .66, 3.075, 1.12, { rx: -P / 2 });
  /* ceiling and exposed beams above */
  box(5.86, .08, 6.02, midWood, .65, 4.96, 1.13, { cast: false });
  [-.9, .7, 2.3, 3.8].forEach(z => box(5.8, .16, .16, darkWood, .65, 4.82, z));
  [-1.9, -.2, 1.5, 3.35].forEach(x => box(.15, 1.8, .15, darkWood, x, 3.98, -1.85));
  /* shoji screen and low writing desk by the front window */
  plane(1.6, 1.22, shojiMat, -2.29, 3.775, 1.2, { ry: P / 2 });
  box(.1, .08, 1.74, darkWood, -2.31, 4.44, 1.2);
  box(.1, .08, 1.74, darkWood, -2.31, 3.12, 1.2);
  box(.1, 1.38, .08, darkWood, -2.31, 3.78, .35);
  box(.1, 1.38, .08, darkWood, -2.31, 3.78, 2.05);
  rbox(1.3, .07, .62, .02, darkWood, 1.6, 3.48, 3.35);
  [[-.55, -.22], [.55, -.22], [-.55, .22], [.55, .22]].forEach(([dx, dz]) => rbox(.065, .4, .065, .012, darkWood, 1.6 + dx, 3.27, 3.35 + dz));
  rbox(.5, .1, .5, .015, midWood, 1.6, 3.39, 3.35);
  rbox(.12, .025, .025, .008, ink, 1.6, 3.39, 3.085);
  rbox(.5, .07, .5, .035, zabuMat, 1.6, 3.115, 2.7, { ry: .02 });
  box(.3, .025, .22, white, 1.4, 3.53, 3.33, { ry: .15 });
  cyl(.05, .055, .1, 10, ceramic, 1.88, 3.565, 3.38);
  /* low chest, folded bedding and plant */
  rbox(.95, .62, .46, .03, midWood, 2.86, 3.4, 1.35);
  for (let i = 0; i < 2; i++) { rbox(.86, .24, .03, .01, darkWood, 2.86, 3.28 + i * .24, 1.588); rbox(.09, .04, .04, .01, ink, 2.86, 3.28 + i * .24, 1.62); }
  rbox(.72, .2, .5, .04, beddingMat, 2.5, 3.18, 2.35, { ry: .06 });
  potAt(-1.85, 3.075, 2.75, .55, greenA);
  /* low tansu and hanging scroll on the back wall of the upper room */
  rbox(1.0, .55, .4, .03, midWood, 1.2, 3.35, -1.62);
  for (let i = 0; i < 2; i++) { rbox(.9, .2, .03, .01, darkWood, 1.2, 3.2 + i * .22, -1.408); rbox(.1, .035, .035, .01, ink, 1.2, 3.2 + i * .22, -1.38); }
  plane(.5, 1.05, scrollMat, 1.2, 4.15, -1.835);
  cyl(.012, .012, .56, 6, darkWood, 1.2, 4.68, -1.825, { rz: P / 2 });
  cyl(.012, .012, .56, 6, darkWood, 1.2, 3.62, -1.825, { rz: P / 2 });
  const upperLamp = light.point("#ffd9a8", .62, 1.2, 4.5, 1.1, { distance: 7.5, decay: 1.2 });
  cyl(.17, .21, .14, 12, paperShade, 1.2, 4.55, 1.1);
  cyl(.012, .012, .4, 5, ink, 1.2, 4.78, 1.1, { cast: false });

  /* small timber sign beside the front door */
  rbox(.22, .82, .045, .012, signMat, 3.3, 1.8, 4.23);
  for (let i = 0; i < 4; i++) box(.045, .12, .02, ink, 3.3, 2.08 - i * .16, 4.26);

  /* subtle moving elements: noren, maple leaves, kettle steam and basin water */
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sm = mat("#fff5e6", { transparent: true, opacity: .1, roughness: 1, depthWrite: false });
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
    passLamp.intensity = .85;
    backLamp.intensity = .82;
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Lane", title: "Silver-mine lane in Hamada",
        text: "A dark timber lattice front and tiled roof face the old lane in this Iwami townhouse in Hamada.",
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
        text: "A maple, moss and a stone basin fill the narrow courtyard, bringing green light into the middle of this townhouse.",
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
