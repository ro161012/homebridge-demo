window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["isumi"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- coastal sky, soft sea light and garden fill ---------- */
  sky("#8fc2da", "#d6e6e7", "#f2ecdd", { fog: "#dce8e7", fogNear: 46, fogFar: 175 });
  light.hemi("#d8eef7", "#827a65", 0.54);
  light.dir("#ffeccd", 2.15, -9, 10.5, 8, { tx: 0, ty: 0.6, tz: 0, size: 15, map: 1024 });

  /* ---------- surfaces and shared materials ---------- */
  const ext = mat("#efe9db", { map: textures.plaster({ base: "#efe9db", seed: 3, rx: 2, ry: 2 }), roughness: .93 });
  const extUp = mat("#f3eee2", { map: textures.plaster({ base: "#f3eee2", seed: 9, rx: 2, ry: 1 }), roughness: .93 });
  const intWall = mat("#eee7d7", { map: textures.plaster({ base: "#eee7d7", seed: 5, rx: 1, ry: 1 }), roughness: .95 });
  const ceilingMat = mat("#ffffff", { map: textures.wood({ base: "#b99a78", dark: "#94765a", light: "#cdb392", planks: 8, rx: 4, ry: 3, seed: 4 }), roughness: .84 });
  const timber = mat("#6a5140", { map: textures.wood({ photo: "wood", base: "#6a5140", dark: "#4a3728", light: "#846a54", rx: 2, ry: 2 }), roughness: .82 });
  const timberDark = mat("#3b2c21", { map: textures.wood({ photo: "wood", base: "#3b2c21", dark: "#241a13", light: "#513d2e", rx: 2, ry: 2 }), roughness: .8 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#a38462", dark: "#7d6247", light: "#b99c7c", planks: 9, rx: 4, ry: 1, seed: 6 }), roughness: .74 });
  const hallFloor = mat("#ffffff", { map: textures.wood({ base: "#9c7b5a", dark: "#735840", light: "#b39474", planks: 7, rx: 2, ry: 4, seed: 5 }), roughness: .74 });
  const livingTatami = mat("#ffffff", { map: textures.tatami({ base: "#b7b182", dark: "#827e58", rx: 2, ry: 3 }), roughness: .95 });
  const kitchenFloor = mat("#ffffff", { map: textures.wood({ base: "#a17f5c", dark: "#7d6146", light: "#b99a78", planks: 7, rx: 3, ry: 3, seed: 12 }), roughness: .68 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b5862", dark: "#2d3841", light: "#74838f", rx: 6, ry: 3 }), roughness: .72 });
  const roofDark = mat("#333e47", { map: textures.tile({ photo: "kawara", base: "#333e47", dark: "#1f272d", light: "#4a5660", rx: 4, ry: 1 }), roughness: .66 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#9b988e", dark: "#716f67", light: "#bcb7ab", rx: 2, ry: 2 }), roughness: .94 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#c9c2b2", dark: "#a29a8a", light: "#e0dacb", rx: 4, ry: 4 }), roughness: .96 });
  const grassMat = mat("#b9c9a0", { map: textures.grass({ base: "#879a70", dark: "#657853", light: "#a5b58a", rx: 26, ry: 24, seed: 17 }), roughness: .98 });
  const wallPlaster = mat("#f0eadb", { map: textures.plaster({ base: "#f0eadb", seed: 8, rx: 3, ry: 1 }), roughness: .94 });
  const wallStone = mat("#ffffff", { map: textures.stone({ base: "#969489", dark: "#6d6b63", light: "#b8b3a7", rx: 3, ry: 1 }), roughness: .95 });
  const glassMat = basic("#cfe5ef", { transparent: true, opacity: .14, depthWrite: false, side: "double", fog: false });
  const frostedMat = basic("#e8f1ef", { transparent: true, opacity: .86, depthWrite: false, side: "double" });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0e1", frame: "#5c4332" }), roughness: .9, side: "double" });
  const steel = mat("#b9c0c0", { map: textures.stone({ photo: "metal", base: "#b9c0c0", dark: "#8e9696", light: "#d8dede", rx: 2, ry: 1 }), roughness: .34, metalness: .62 });
  const white = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", rx: 1, ry: 1 }), roughness: .55 });
  const dark = mat("#2e3234", { map: textures.stone({ photo: "metal", base: "#2e3234", dark: "#1b1e20", light: "#454b4e", rx: 2, ry: 1 }), roughness: .58, metalness: .35 });
  const cabMat = mat("#ffffff", { map: textures.wood({ base: "#8a6c4f", dark: "#664e3a", light: "#a08262", planks: 4, rx: 2, ry: 2, seed: 21 }), roughness: .78 });
  const counterMat = mat("#e7e1d4", { map: textures.stone({ photo: "stonefloor", base: "#e7e1d4", dark: "#c6bfb0", light: "#f6f1e6", rx: 2, ry: 1 }), roughness: .46 });
  const tubMat = mat("#ffffff", { map: textures.wood({ base: "#b08c66", dark: "#8c6e4f", light: "#c4a582", planks: 5, rx: 2, ry: 1, seed: 9 }), roughness: .7 });
  const waterMat = mat("#6d9da5", { map: textures.water({ base: "#4f7f93", light: "#9fc2cb", dark: "#326172", rx: 2, ry: 2, seed: 9 }), transparent: true, opacity: .68, roughness: .16, metalness: .12, depthWrite: false });

  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#d9e4e2", dark: "#a9b9b9", light: "#eef4f2", rx: 4, ry: 3 }), roughness: .5 });
  const kitchenTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#f0f1ec", dark: "#c8cbc4", light: "#ffffff", rx: 4, ry: 2 }), roughness: .52 });
  const scrollTex = tex(96, 160, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#f3ead6"); bg.addColorStop(.55, "#ece1c8"); bg.addColorStop(1, "#e2d5b9");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) { g.strokeStyle = r() > .5 ? "rgba(255,252,240,.16)" : "rgba(120,102,74,.08)"; g.lineWidth = .6; const x = r() * w, y = r() * h, len = 3 + r() * 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 3, y + len); g.stroke(); }
    g.fillStyle = "rgba(126,106,77,.18)"; g.fillRect(0, 0, w, 7); g.fillRect(0, h - 7, w, 7); g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
    g.strokeStyle = "#7e6a4d"; g.lineWidth = 2; g.strokeRect(9, 9, w - 18, h - 18);
    const mist = g.createLinearGradient(0, 60, 0, 120); mist.addColorStop(0, "rgba(255,250,238,0)"); mist.addColorStop(.5, "rgba(255,250,238,.34)"); mist.addColorStop(1, "rgba(255,250,238,0)"); g.fillStyle = mist; g.fillRect(10, 60, w - 20, 60);
    g.fillStyle = "rgba(48,46,40,.30)"; g.beginPath(); g.moveTo(10, 112); g.quadraticCurveTo(34, 84, 52, 100); g.quadraticCurveTo(68, 78, 86, 104); g.lineTo(86, 122); g.lineTo(10, 122); g.fill();
    g.fillStyle = "rgba(36,34,30,.62)"; g.beginPath(); g.moveTo(10, 124); g.quadraticCurveTo(40, 108, 62, 118); g.quadraticCurveTo(76, 106, 86, 120); g.lineTo(86, 132); g.lineTo(10, 132); g.fill();
    g.strokeStyle = "rgba(32,30,26,.82)"; g.lineWidth = 2.2; g.lineCap = "round";
    g.beginPath(); g.moveTo(30, 98); g.quadraticCurveTo(44, 58, 60, 28); g.stroke();
    g.beginPath(); g.moveTo(40, 80); g.quadraticCurveTo(58, 66, 70, 50); g.stroke();
    g.beginPath(); g.moveTo(36, 68); g.lineTo(50, 56); g.stroke();
    g.fillStyle = "rgba(178,58,42,.9)"; g.fillRect(66, 126, 10, 10);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9 });
  const indigo = mat("#3a4a60", { map: textures.fabric({ base: "#3a4a60", dark: "#283547", light: "#526680", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 3, ry: 3 }), roughness: .93 });
  const mossMat = mat("#5f7c4d", { map: textures.grass({ photo: "moss", base: "#5f7c4d", dark: "#3f5a35", light: "#7f9a68", rx: 2, ry: 2 }), roughness: .97 });

  const wallX = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t, m || ext, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const wallZ = (z0, z1, x, y0, y1, t, m) => box(t, y1 - y0, z1 - z0, m || ext, x, (y0 + y1) / 2, (z0 + z1) / 2);

  /* ---------- flat coastal ground, sea beyond the garden wall ---------- */
  plane(200, 130, grassMat, 0, -0.03, -51, { rx: -M / 2, cast: false });
  box(12.5, .05, 5.4, gravelMat, 0, .012, 6.2, { cast: false, receive: true });
  box(9.0, .055, 2.1, mat("#ffffff", { map: textures.gravel({ base: "#bdb5a2", dark: "#958d7c", light: "#d7d0bf", rx: 4, ry: 1 }), roughness: .96 }), 0, .016, 4.9, { cast: false });

  const seaMat = mat("#ffffff", { map: textures.water({ base: "#4f7f93", light: "#9fc2cb", dark: "#326172", rx: 5, ry: 10, seed: 4 }), roughness: .2, metalness: .18 });
  plane(300, 170, seaMat, 0, -0.28, 99, { rx: -M / 2, cast: false, receive: false });
  box(92, .42, 1.3, wallStone, 0, -.21, 14.1, { cast: false, receive: false });
  sphere(26, mat("#6f8b89", { map: textures.grass({ photo: "leaves", base: "#6f8b89", dark: "#567270", light: "#8aa5a2", rx: 3, ry: 2 }), roughness: .96 }), -54, 3.2, 78, { sx: 2.4, sy: .2, sz: .62, seg: 18, cast: false, receive: false });
  sphere(20, mat("#779390", { map: textures.grass({ photo: "leaves", base: "#779390", dark: "#5c7875", light: "#92aeaa", rx: 3, ry: 2 }), roughness: .96 }), 52, 2.4, 72, { sx: 2.2, sy: .18, sz: .6, seg: 18, cast: false, receive: false });
  sphere(10, mat("#819a95", { map: textures.grass({ photo: "leaves", base: "#819a95", dark: "#657f7a", light: "#9bb4af", rx: 2, ry: 2 }), roughness: .96 }), 16, 1.3, 92, { sx: 1.8, sy: .13, sz: .5, seg: 16, cast: false, receive: false });

  /* ---------- low plaster garden wall, tiled cap and open timber gate ---------- */
  [-5.0, 5.0].forEach(cx => {
    box(8.2, .34, .3, wallStone, cx, .17, 8.9, { cast: false, receive: true });
    box(8.2, .62, .22, wallPlaster, cx, .65, 8.9);
    box(8.38, .12, .4, roofDark, cx, 1.03, 8.9, { cast: false });
    box(8.1, .07, .3, wallStone, cx, 1.12, 8.9, { cast: false });
  });
  [[-0.95], [0.95]].forEach(([x]) => {
    box(.44, 1.52, .44, wallPlaster, x, .76, 8.9);
    box(.5, .17, .5, wallStone, x, .085, 8.9);
    box(.54, .14, .54, roofDark, x, 1.58, 8.9, { cast: false });
  });
  box(2.3, .14, .16, timber, 0, 1.46, 8.9);
  box(.18, .52, .16, timber, -1.06, .3, 8.9);
  box(.18, .52, .16, timber, 1.06, .3, 8.9);
  box(1.7, .05, .34, stoneMat, 0, .03, 8.9, { cast: false });
  /* garden path stones leading from the gate to the engawa step */
  [[0, 8.3, .42], [.28, 7.45, .4], [-.24, 6.6, .44], [.16, 5.8, .38], [-.1, 5.0, .4], [0, 4.25, .46]].forEach(([x, z, r]) => {
    cyl(r, r * .94, .075, 12, stoneMat, x, .04, z, { cast: false, receive: true });
  });

  /* coastal black pine on the left and clipped shrubs along the wall */
  {
    const bark = mat("#5d4a3b", { map: textures.wood({ photo: "bark", base: "#5d4a3b", dark: "#3a2d23", light: "#7a6450", rx: 1, ry: 2 }), roughness: .92 });
    const pine = mat("#5f8462", { map: textures.grass({ photo: "leaves", base: "#5f8462", dark: "#48694c", light: "#7ea382", rx: 2, ry: 2 }), roughness: .96 });
    const pine2 = mat("#6a906c", { map: textures.grass({ photo: "leaves", base: "#6a906c", dark: "#527456", light: "#86ab88", rx: 2, ry: 2 }), roughness: .96 });
    cyl(.15, .22, 2.5, 8, bark, -6.45, 1.25, 5.85, { rz: -.1 });
    cyl(.09, .14, 1.9, 7, bark, -5.65, 2.55, 5.9, { rz: -1.05, ry: .3 });
    cyl(.08, .12, 1.65, 7, bark, -7.05, 2.35, 5.75, { rz: .95, ry: -.2 });
    cyl(.05, .09, 1.25, 6, bark, -6.05, 3.05, 6.15, { rz: -.55, rx: .25 });
    [[-5.05, 2.95, 5.9, 1.15, .62, .95], [-6.55, 3.45, 5.8, 1.3, .66, 1.0], [-7.55, 2.95, 5.7, 1.2, .58, .9], [-5.95, 3.7, 6.3, 1.0, .55, .85], [-6.3, 2.55, 4.95, .9, .48, .78]].forEach(([x, y, z, sx, sy, sz], i) => {
      sphere(1, i % 2 ? pine2 : pine, x, y, z, { sx, sy, sz, seg: 12, cast: false, receive: false, ry: i * .8 });
    });
  }
  const shrubMats = [mat("#5c7e5d", { map: textures.grass({ photo: "leaves", base: "#5c7e5d", dark: "#446247", light: "#769a78", rx: 2, ry: 2 }), roughness: .96 }), mat("#6b8d65", { map: textures.grass({ photo: "leaves", base: "#6b8d65", dark: "#516f4d", light: "#85a77e", rx: 2, ry: 2 }), roughness: .96 }), mat("#53735a", { map: textures.grass({ photo: "leaves", base: "#53735a", dark: "#3d5943", light: "#6c8f72", rx: 2, ry: 2 }), roughness: .96 })];
  const bladeA = mat("#7b8b5a", { map: textures.grass({ base: "#7b8b5a", dark: "#5f6f45", light: "#96a675", rx: 1, ry: 1 }), roughness: .94 });
  const bladeB = mat("#94a26d", { map: textures.grass({ base: "#94a26d", dark: "#75834f", light: "#b0bd88", rx: 1, ry: 1 }), roughness: .94 });
  for (let i = 0; i < 16; i++) {
    const x = -8.1 + i * 1.08 + Math.sin(i * 2.1) * .28, s = .26 + (i % 4) * .075;
    sphere(s, shrubMats[i % 3], x, s * .72, 8.35 + (i % 2) * .1, { sx: 1.2, sy: .86, sz: .96, seg: 10, cast: false, receive: false, ry: i * .7 });
  }
  for (let i = 0; i < 9; i++) {
    const x = -7.4 + i * .92 + (i % 3) * .14, z = 6.85 + Math.sin(i * 1.7) * .45;
    for (let k = 0; k < 5; k++) {
      const h = .34 + ((i + k) % 4) * .12;
      cyl(.008, .025, h, 5, k % 2 ? bladeA : bladeB, x + (k - 2) * .05, h * .46, z + ((k % 3) - 1) * .04, { rx: ((k % 3) - 1) * .22, rz: (k - 2) * .17, cast: false, receive: false });
    }
  }
  /* stone lantern near the path */
  {
    const lx = -3.35, lz = 6.75;
    cyl(.3, .36, .18, 10, stoneMat, lx, .09, lz);
    cyl(.11, .14, .72, 8, stoneMat, lx, .54, lz);
    box(.38, .1, .38, stoneMat, lx, .94, lz);
    box(.28, .28, .28, stoneMat, lx, 1.13, lz);
    box(.22, .16, .04, basic("#ffe4b2"), lx, 1.13, lz + .145);
    cyl(.04, .34, .2, 4, stoneMat, lx, 1.37, lz, { ry: M / 4 });
    sphere(.07, stoneMat, lx, 1.5, lz, { seg: 8 });
  }
  /* a few pots and a bench on the engawa side */
  const plantPots = [];
  [[3.85, 3.45], [3.45, 3.62]].forEach(([x, z], i) => {
    cyl(.14, .19, .26, 10, mat(i ? "#7a6b5b" : "#8d7b67", { map: textures.stone({ photo: "stonefloor", base: i ? "#7a6b5b" : "#8d7b67", dark: i ? "#5c5044" : "#6d5f4f", light: i ? "#988a78" : "#a89781", rx: 1, ry: 1 }), roughness: .85 }), x, .31, z);
    const m = sphere(.26, shrubMats[i % 2], x, .62 + i * .05, z, { sx: 1.0, sy: .95, sz: 1.0, seg: 10, cast: false, receive: false });
    plantPots.push({ m, y: .62 + i * .05, ph: i * 1.7 });
  });
  rbox(.9, .07, .36, .02, engawaWood, -3.55, .46, 3.35, { cast: false });
  [[-3.92, 3.3], [-3.18, 3.3]].forEach(([x, z]) => box(.08, .28, .3, timber, x, .3, z, { cast: false }));

  /* ---------- house shell: floors, walls and openings ---------- */
  /* floors (main floor top at y = 0.20) */
  plane(4.05, 5.6, livingTatami, -2.55, .205, -0.5, { rx: -M / 2 });
  plane(4.3, 3.1, kitchenFloor, 2.375, .206, -1.75, { rx: -M / 2 });
  plane(.6, 5.65, hallFloor, -0.175, .206, -0.5, { rx: -M / 2 });
  plane(4.3, 2.3, bathTile, 2.33, .207, 1.1, { rx: -M / 2 });
  /* deep engawa deck along the whole south front */
  box(8.6, .16, 1.45, engawaWood, 0, .10, 3.125, { receive: true });
  box(8.72, .14, .12, timberDark, 0, .14, 3.86);
  box(1.55, .12, .55, stoneMat, 0, .06, 4.2, { cast: false });
  box(1.85, .07, .58, stoneMat, 0, .04, 4.68, { cast: false });
  /* engawa joists and stone footings under the deck front */
  for (let i = 0; i < 7; i++) box(.07, .11, 1.4, timberDark, -3.9 + i * 1.3, .065, 3.12, { cast: false });
  [[-4.25], [-1.42], [1.42], [4.25]].forEach(([x]) => box(.34, .1, .34, stoneMat, x, .05, 3.72, { cast: false }));

  /* north wall with kitchen window */
  wallX(-4.6, 0.9, -3.4, .2, 2.85, .14, ext);
  wallX(0.9, 2.5, -3.4, .2, 1.15, .14, ext);
  wallX(0.9, 2.5, -3.4, 2.15, 2.85, .14, ext);
  wallX(2.5, 4.6, -3.4, .2, 2.85, .14, ext);
  box(1.62, .08, .2, timber, 1.7, 1.15, -3.4);
  box(1.62, .08, .2, timber, 1.7, 2.15, -3.4);
  box(.08, 1.0, .2, timber, .9, 1.65, -3.4);
  box(.08, 1.0, .2, timber, 2.5, 1.65, -3.4);
  box(.06, 1.0, .18, timber, 1.7, 1.65, -3.4);
  box(1.72, .06, .26, timber, 1.7, 1.11, -3.28);
  plane(1.55, .95, glassMat, 1.7, 1.65, -3.34);

  /* west wall with a shoji window in the tatami room */
  wallZ(-3.4, -1.5, -4.6, .2, 2.85, .14, ext);
  wallZ(-1.5, -0.1, -4.6, .2, 1.15, .14, ext);
  wallZ(-1.5, -0.1, -4.6, 2.15, 2.85, .14, ext);
  wallZ(-0.1, 2.4, -4.6, .2, 2.85, .14, ext);
  box(.06, 2.05, .9, timberDark, -4.52, 1.22, 2.42);
  box(.2, .08, 1.46, timber, -4.6, 1.15, -.8);
  box(.2, .08, 1.46, timber, -4.6, 2.15, -.8);
  box(.26, .06, 1.5, timber, -4.48, 1.11, -.8);
  plane(1.4, 1.0, shojiMat, -4.52, 1.66, -.8, { ry: M / 2 });

  /* east wall with kitchen window and frosted bath window */
  wallZ(-3.4, -2.6, 4.6, .2, 2.85, .14, ext);
  wallZ(-2.6, -1.4, 4.6, .2, 1.1, .14, ext);
  wallZ(-2.6, -1.4, 4.6, 2.2, 2.85, .14, ext);
  wallZ(-1.4, .89, 4.6, .2, 2.85, .14, ext);
  wallZ(1.87, 2.4, 4.6, .2, 2.85, .14, ext);
  wallZ(.89, 1.87, 4.6, .2, 1.45, .14, ext);
  wallZ(.89, 1.87, 4.6, 2.11, 2.85, .14, ext);
  box(.2, .08, 1.24, timber, 4.6, 1.1, -2.0);
  box(.2, .08, 1.24, timber, 4.6, 2.2, -2.0);
  box(.2, 1.12, .08, timber, 4.6, 1.65, -2.6);
  box(.2, 1.12, .08, timber, 4.6, 1.65, -1.4);
  box(.18, 1.12, .06, timber, 4.6, 1.65, -2.0);
  box(.26, .06, 1.3, timber, 4.48, 1.06, -2.0);
  plane(1.16, 1.06, glassMat, 4.53, 1.65, -2.0, { ry: -M / 2 });
  /* frosted bath window, seen from the bath and from the courtyard */
  box(.05, .78, .98, timberDark, 4.455, 1.78, 1.38);
  plane(.88, .66, frostedMat, 4.425, 1.78, 1.38, { ry: -M / 2 });
  box(.05, .76, .96, timberDark, 4.68, 1.78, 1.38);
  box(.26, .06, 1.02, timberDark, 4.48, 1.44, 1.38);
  plane(.86, .64, frostedMat, 4.712, 1.78, 1.38, { ry: M / 2 });
  box(.04, .06, .8, timberDark, 4.722, 1.78, 1.38);
  box(.04, .74, .05, timberDark, 4.722, 1.78, 1.38);

  /* south wall: tatami-room opening, hall door and bath engawa door */
  wallX(-4.6, -4.15, 2.4, .2, 2.85, .14, ext);
  wallX(-0.85, -0.5, 2.4, .2, 2.85, .14, ext);
  wallX(-4.6, -0.5, 2.4, 2.3, 2.85, .14, ext);
  box(3.55, .12, .2, timber, -2.5, 2.34, 2.4);
  box(.94, .06, .22, timberDark, -2.52, .22, 2.4);
  /* two shoji screens slid to the left, leaving the sea view open */
  [[-3.73, shojiMat], [-2.91, shojiMat]].forEach(([x, m], i) => {
    box(.82, 2.05, .055, m, x, 1.25, 2.37);
    box(.86, .06, .09, timberDark, x, .235, 2.37);
    box(.86, .07, .09, timberDark, x, 2.29, 2.37);
    box(.05, 2.05, .09, timberDark, x - .42, 1.25, 2.37);
    box(.05, 2.05, .09, timberDark, x + .42, 1.25, 2.37);
  });
  wallX(-0.5, 0.15, 2.4, 2.32, 2.85, .14, ext);
  box(.08, 2.12, .18, timber, -.5, 1.26, 2.4);
  box(.08, 2.12, .18, timber, .15, 1.26, 2.4);
  wallX(0.15, 3.0, 2.4, .2, 2.85, .14, ext);
  wallX(3.0, 3.8, 2.4, 2.28, 2.85, .14, ext);
  wallX(3.8, 4.6, 2.4, .2, .95, .14, ext);
  wallX(3.8, 4.6, 2.4, 2.05, 2.85, .14, ext);
  wallX(3.8, 3.86, 2.4, .95, 2.05, .14, ext);
  wallX(4.54, 4.6, 2.4, .95, 2.05, .14, ext);
  box(.08, 2.1, .18, timber, 3.0, 1.25, 2.4);
  box(.08, 2.1, .18, timber, 3.8, 1.25, 2.4);
  plane(.68, 1.06, glassMat, 4.2, 1.5, 2.4, { ry: 0 });
  box(.76, .07, .2, timberDark, 4.2, 2.05, 2.4);
  box(.76, .07, .2, timberDark, 4.2, .95, 2.4);
  box(.07, 1.1, .2, timberDark, 3.83, 1.5, 2.4);
  box(.07, 1.1, .2, timberDark, 4.57, 1.5, 2.4);
  box(.05, 1.06, .18, timberDark, 4.2, 1.5, 2.4);
  box(.8, .05, .2, timberDark, 3.4, .225, 2.4, { cast: false });
  box(.65, .05, .2, timberDark, -.175, .225, 2.4, { cast: false });

  /* interior partitions: hall / living, hall / kitchen, kitchen / bath */
  wallZ(-3.4, 0.6, -.5, .2, 2.85, .1, intWall);
  wallZ(1.5, 2.4, -.5, .2, 2.85, .1, intWall);
  wallZ(0.6, 1.5, -.5, 2.25, 2.85, .1, intWall);
  box(.08, 2.05, .1, timber, -.5, 1.23, .6);
  box(.08, 2.05, .1, timber, -.5, 1.23, 1.5);
  box(.05, 2.0, .82, shojiMat, -.58, 1.24, 1.95);
  wallZ(-3.4, -1.7, 0.15, .2, 2.85, .1, intWall);
  wallZ(-1.7, -0.8, 0.15, 2.25, 2.85, .1, intWall);
  wallZ(-0.8, 2.4, 0.15, .2, 2.85, .1, intWall);
  box(.08, 2.05, .1, timber, .15, 1.23, -1.7);
  box(.08, 2.05, .1, timber, .15, 1.23, -.8);
  box(.05, 1.98, .84, shojiMat, .23, 1.23, 1.5);
  wallX(0.15, 3.0, -.15, .2, 2.85, .12, intWall);
  wallX(3.0, 3.8, -.15, 2.25, 2.85, .12, intWall);
  wallX(3.8, 4.6, -.15, .2, 2.85, .12, intWall);
  box(.08, 2.05, .16, timber, 3.0, 1.23, -.15);
  box(.08, 2.05, .16, timber, 3.8, 1.23, -.15);
  /* pale tile wainscot inside the bath */
  box(.05, 2.25, 2.42, bathTile, 4.5, 1.32, 1.05);
  box(.06, .08, 2.44, timberDark, 4.5, 2.47, 1.05, { cast: false });
  box(.06, .1, 2.44, timberDark, 4.5, .215, 1.05, { cast: false });

  /* ceilings: living, hall, kitchen and bath (garden and courtyard stay open) */
  box(4.09, .06, 5.72, ceilingMat, -2.545, 2.86, -0.5);
  box(.63, .06, 5.72, ceilingMat, -0.185, 2.86, -0.5);
  box(4.42, .06, 3.16, ceilingMat, 2.34, 2.86, -1.75);
  box(4.42, .06, 2.5, ceilingMat, 2.34, 2.86, 1.08);
  /* ceiling trim strips between rooms */
  box(.06, .05, 5.7, timberDark, -.5, 2.815, -.5, { cast: false });
  box(.06, .05, 5.7, timberDark, .13, 2.815, -.5, { cast: false });
  box(4.4, .05, .06, timberDark, 2.34, 2.815, -.17, { cast: false });
  [-4.1, -2.9, -1.7, -0.65].forEach(x => box(.12, .16, 5.5, timber, x, 2.74, -0.5));
  box(.14, .14, 4.1, timberDark, 2.35, 2.76, -1.72);
  box(4.2, .14, .14, timberDark, 2.35, 2.76, -2.75);
  box(3.8, .14, .14, timberDark, 2.35, 2.76, -.65);

  /* gabled tiled roof with deep eaves over the engawa */
  const roofFront = box(10.4, .14, 4.96, roofMat, 0, 3.725, 1.825, { rx: .341, receive: true });
  const roofBack = box(10.4, .14, 3.98, roofMat, 0, 3.725, -2.3, { rx: -.43, receive: true });
  box(10.52, .17, .28, roofDark, 0, 4.6, -0.5);
  box(10.56, .09, .18, roofDark, 0, 2.9, 4.12);
  box(10.56, .09, .18, roofDark, 0, 2.9, -4.07);
  [[-5.25], [5.25]].forEach(([x]) => {
    box(.22, .34, .36, roofDark, x, 4.6, -0.5);
    box(.08, .1, 4.78, timberDark, x, 3.62, 1.84, { rx: .341 });
    box(.08, .1, 3.86, timberDark, x, 3.62, -2.28, { rx: -.43 });
  });
  /* stepped plaster gable infills under the roof */
  [[-4.54], [4.54]].forEach(([x]) => {
    box(.12, .42, 5.05, extUp, x, 3.04, -0.5);
    box(.12, .42, 3.65, extUp, x, 3.44, -0.5);
    box(.12, .42, 2.25, extUp, x, 3.84, -0.5);
    box(.12, .4, .85, extUp, x, 4.24, -0.5);
    box(.16, .16, .16, timberDark, x, 4.46, -0.5);
  });

  /* eave rafters, gutters and downpipes under the tiled roof */
  for (let i = 0; i < 11; i++) {
    box(.07, .09, 1.0, timberDark, -4.8 + i * .96, 2.96, 3.72, { rx: .341, cast: false });
    box(.07, .09, 1.0, timberDark, -4.8 + i * .96, 3.02, -3.55, { rx: -.43, cast: false });
  }
  cyl(.07, .07, 10.6, 8, steel, 0, 2.84, 4.2, { rz: M / 2, cast: false });
  cyl(.07, .07, 10.6, 8, steel, 0, 2.84, -4.14, { rz: M / 2, cast: false });
  cyl(.045, .045, 2.62, 6, steel, -5.12, 1.53, 4.2);
  cyl(.045, .045, 2.62, 6, steel, 5.12, 1.53, 4.2);
  box(.06, .06, .18, steel, -5.12, 2.82, 4.12, { cast: false });
  box(.06, .06, .18, steel, 5.12, 2.82, 4.12, { cast: false });

  /* exposed posts and beams that carry the roof over the engawa */
  box(9.5, .17, .2, timber, 0, 2.77, 3.72);
  box(9.2, .14, .16, timberDark, 0, 2.58, 3.68);
  [[-4.25], [-1.42], [1.42], [4.25]].forEach(([x]) => {
    box(.15, 2.62, .15, timber, x, 1.42, 3.72);
    box(.3, .13, .3, stoneMat, x, .065, 3.72, { cast: false });
    box(.26, .09, .12, timberDark, x, 2.62, 3.7, { cast: false });
  });
  /* downpipe and a small wall lantern on the east corner */
  cyl(.045, .045, 2.7, 6, mat("#6f746f", { map: textures.stone({ photo: "metal", base: "#6f746f", dark: "#535858", light: "#8d9393", rx: 1, ry: 2 }), roughness: .6, metalness: .35 }), 4.68, 1.45, 2.43);
  box(.06, .06, .16, steel, 4.68, 2.8, 2.46, { cast: false });
  box(.06, .06, .16, steel, 4.68, .12, 2.46, { cast: false });
  box(.2, .3, .16, dark, 4.6, 1.95, 2.28);
  box(.01, .2, .1, basic("#ffe5b8"), 4.71, 1.93, 2.28);

  /* ---------- tatami living room ---------- */
  const tableWood = mat("#ffffff", { map: textures.wood({ base: "#7a5c42", dark: "#5a4331", light: "#94745a", planks: 4, rx: 2, ry: 2, seed: 33 }), roughness: .72 });
  const tansuWood = mat("#ffffff", { map: textures.wood({ base: "#6d523c", dark: "#4a3729", light: "#846650", planks: 5, rx: 1, ry: 2, seed: 19 }), roughness: .78 });
  const branchMat = mat("#5a4736", { map: textures.wood({ photo: "bark", base: "#5a4736", dark: "#3a2c21", light: "#7a6450", rx: 1, ry: 1 }), roughness: .9 });
  const ceramic = mat("#3b4a43", { map: textures.stone({ photo: "stonefloor", base: "#3b4a43", dark: "#26332d", light: "#55665d", rx: 1, ry: 1 }), roughness: .38 });
  const paperLamp = mat("#fff0d2", { map: textures.plaster({ base: "#fff0d2", rx: 1, ry: 1 }), emissive: "#ffe4b5", emissiveIntensity: .65, emissiveMap: true, roughness: .85, side: "double" });
  const paperMat = mat("#efe6d3", { map: textures.plaster({ base: "#efe6d3", rx: 1, ry: 1 }), roughness: .88 });

  /* raised tokonoma alcove with a hanging scroll and a branch vase */
  box(1.45, .15, .95, timberDark, -2.7, .275, -2.82);
  box(.1, 2.4, .95, timberDark, -3.47, 1.42, -2.82);
  box(.1, 2.4, .95, timberDark, -1.93, 1.42, -2.82);
  box(1.64, .14, .1, timberDark, -2.7, 2.6, -2.85);
  plane(.58, 1.05, scrollMat, -2.7, 1.74, -3.3);
  cyl(.1, .14, .36, 12, ceramic, -3.12, .53, -2.82);
  [[.16, .46, .1, .35], [-.12, .52, -.06, -.3], [.03, .58, .16, -.45]].forEach(([dx, h, dz, rz], i) => {
    cyl(.012, .022, h, 5, branchMat, -3.12 + dx, .77 + h * .32, -2.82 + dz, { rz, ry: i * 1.3 });
    sphere(.055, paperMat, -3.12 + dx + (i - 1) * .08, 1.02 + i * .07, -2.82 + dz + .05, { sy: .8, seg: 8, cast: false });
  });

  /* low table, tray, teapot and zabuton cushions */
  rbox(1.42, .075, .84, .022, tableWood, -2.35, .57, .2);
  [[-2.95, -.08], [-1.75, -.08], [-2.95, .48], [-1.75, .48]].forEach(([x, z]) => rbox(.085, .33, .085, .018, tableWood, x, .365, z));
  box(1.2, .05, .06, tableWood, -2.35, .5, -.08, { cast: false });
  box(1.2, .05, .06, tableWood, -2.35, .5, .48, { cast: false });
  rbox(.56, .025, .34, .012, mat("#2d2925", { map: textures.wood({ photo: "lacquer", base: "#2d2925", dark: "#191614", light: "#443c36", rx: 1, ry: 1 }), roughness: .5 }), -2.32, .62, .2);
  sphere(.085, ceramic, -2.45, .712, .17, { sy: .88, seg: 12 });
  box(.12, .025, .03, ceramic, -2.335, .72, .17, { rz: -.45 });
  cyl(.03, .025, .075, 8, white, -2.15, .672, .16);
  cyl(.03, .025, .075, 8, white, -2.08, .672, .27);
  plane(.2, .14, paperMat, -2.48, .642, .3, { rx: -M / 2 });
  rbox(.56, .09, .56, .035, indigo, -3.18, .25, .2);
  rbox(.56, .09, .56, .035, ochre, -1.58, .25, .25, { ry: .18 });
  rbox(.56, .09, .56, .035, ochre, -2.35, .25, .98, { ry: -.1 });

  /* tansu chest by the west wall, with a folded blanket and vase */
  rbox(.58, .92, 1.34, .025, tansuWood, -4.18, .66, -2.25);
  [.38, .65, .92].forEach(y => {
    box(.03, .2, 1.15, timberDark, -3.88, y, -2.25);
    box(.04, .035, .24, steel, -3.86, y - .04, -2.62);
    box(.04, .035, .24, steel, -3.86, y - .04, -1.88);
  });
  box(.42, .12, .55, indigo, -4.18, 1.18, -1.95);
  cyl(.06, .085, .26, 12, mat("#8c9b94", { map: textures.stone({ photo: "stonefloor", base: "#8c9b94", dark: "#6b7972", light: "#aab8b0", rx: 1, ry: 1 }), roughness: .4 }), -4.18, 1.25, -2.62);
  [[.1, .34, .12, .3], [-.1, .38, -.1, -.26]].forEach(([dx, h, dz, rz], i) => {
    cyl(.01, .016, h, 5, branchMat, -4.18 + dx, 1.38 + h * .3, -2.62 + dz, { rz, ry: i * 1.4 });
  });

  /* shoji screens along the hall wall */
  [[-2.5], [-1.62]].forEach(([z]) => {
    box(.05, 2.02, .82, shojiMat, -.58, 1.24, z);
    box(.08, 2.1, .05, timberDark, -.56, 1.25, z - .43);
    box(.08, 2.1, .05, timberDark, -.56, 1.25, z + .43);
  });

  /* warm paper pendant over the living room */
  cyl(.012, .012, .68, 5, dark, -2.35, 2.46, .2);
  cyl(.3, .19, .26, 16, paperLamp, -2.35, 2.02, .2);
  const livingLamp = light.point("#ffd9ae", .78, -2.35, 2.12, .2, { distance: 9, decay: 1.2 });

  /* ---------- rebuilt kitchen and dining area ---------- */
  rbox(.64, 1.55, .66, .03, white, .52, .975, -2.98);
  rbox(.66, .04, .68, .015, mat("#bfc5c4", { map: textures.stone({ photo: "metal", base: "#bfc5c4", dark: "#959c9c", light: "#dde2e2", rx: 1, ry: 1 }), roughness: .48, metalness: .4 }), .52, .25, -2.98);
  box(.04, .55, .05, steel, .79, 1.12, -2.63);
  box(.16, .2, .015, basic("#f4efe0", { side: "double" }), .52, 1.25, -2.645);
  box(.03, .5, .04, steel, .83, 1.12, -2.66, { cast: false });

  /* north cabinets, steel sink under the window and tiled backsplash */
  rbox(3.35, .8, .58, .025, cabMat, 2.525, .6, -2.98);
  rbox(3.44, .065, .66, .02, counterMat, 2.525, 1.032, -2.98);
  [1.05, 1.75, 2.45, 3.15].forEach(x => box(.025, .68, .04, timberDark, x, .6, -2.685));
  box(.3, .32, .035, timber, 2.85, .55, -2.68);
  box(.68, .045, .42, steel, 1.65, 1.075, -2.94);
  box(.56, .03, .32, mat("#8d9797", { map: textures.stone({ photo: "metal", base: "#8d9797", dark: "#6c7575", light: "#b0b9b9", rx: 1, ry: 1 }), roughness: .28, metalness: .6 }), 1.65, 1.095, -2.94);
  cyl(.022, .022, .3, 8, steel, 1.65, 1.22, -3.13);
  box(.04, .04, .25, steel, 1.65, 1.37, -3.02);
  box(1.65, .5, .04, kitchenTile, 3.38, 1.34, -3.3);
  /* cabinet handles, toe kick and a dish rack by the sink */
  [1.4, 2.1, 2.8, 3.5].forEach(x => box(.14, .018, .03, steel, x, .82, -2.675, { cast: false }));
  box(2.95, .1, .04, timberDark, 2.35, .25, -2.67, { cast: false });
  box(.36, .02, .26, steel, 2.2, 1.085, -2.96, { cast: false });
  [1.98, 2.08, 2.18].forEach((x) => cyl(.1, .1, .012, 12, white, x, 1.17, -2.96, { rx: M / 2, cast: false }));
  box(.36, .025, .2, steel, 2.08, 1.075, -2.96, { cast: false });
  box(.02, .2, .2, steel, 1.9, 1.16, -2.96, { cast: false });
  box(.02, .2, .2, steel, 2.26, 1.16, -2.96, { cast: false });

  /* east run with cooktop, pot and kettle */
  rbox(.58, .8, 2.04, .025, cabMat, 4.12, .6, -1.67);
  rbox(.66, .065, 2.05, .02, counterMat, 4.11, 1.032, -1.625);
  [-2.55, -1.9, -1.25].forEach(z => box(.028, .68, .03, timberDark, 3.82, .6, z));
  box(.54, .035, .64, dark, 4.08, 1.078, -1.47);
  [-1.62, -1.32].forEach(z => cyl(.13, .13, .018, 14, mat("#1d2022", { map: textures.stone({ photo: "metal", base: "#1d2022", dark: "#101214", light: "#33383a", rx: 1, ry: 1 }), roughness: .4, metalness: .5 }), 4.08, 1.105, z));
  /* east cabinet handles, toe kick and a range hood over the cooktop */
  [-2.2, -1.55, -.95].forEach(z => box(.03, .018, .14, steel, 3.815, .82, z, { cast: false }));
  box(.04, .1, 2.0, timberDark, 3.81, .25, -1.67, { cast: false });
  box(.42, .12, .7, steel, 4.3, 2.08, -1.47);
  box(.2, .5, .26, steel, 4.42, 2.38, -1.47);
  cyl(.15, .155, .2, 14, steel, 4.08, 1.22, -1.62);
  sphere(.035, dark, 4.08, 1.35, -1.62, { seg: 8 });
  sphere(.125, steel, 4.08, 1.24, -1.32, { sy: .85, seg: 12 });
  cyl(.032, .045, .13, 8, steel, 3.95, 1.28, -1.32, { rz: .9 });

  /* open shelf, canisters, fruit bowl and a little plant on the sill */
  box(1.0, .05, .28, timber, 3.45, 1.95, -3.22);
  [[2.98, "#e7dfcf"], [3.2, "#b7c4c1"], [3.42, "#c9a878"]].forEach(([x, col], i) => {
    cyl(.06, .07, .16 + i * .03, 10, mat(col, { map: textures.plaster({ base: col, rx: 1, ry: 1 }), roughness: .5 }), x, 2.055 + i * .015, -3.22);
  });
  box(.44, .48, .03, tableWood, 2.72, 1.24, -3.255, { rx: -.08 });
  cyl(.19, .12, .09, 14, ceramic, 3.45, 1.11, -2.92);
  [[3.38, "#d9923f"], [3.5, "#c95a3e"], [3.45, "#9aa654"]].forEach(([x, col], i) => sphere(.07, mat(col, { map: textures.plaster({ base: col, rx: 1, ry: 1 }), roughness: .7 }), x, 1.18 + (i % 2) * .015, -2.92 + (i - 1) * .05, { seg: 10 }));
  cyl(.07, .09, .16, 10, mat("#a07b5c", { map: textures.stone({ photo: "stonefloor", base: "#a07b5c", dark: "#7d5e44", light: "#c09a78", rx: 1, ry: 1 }), roughness: .85 }), 1.06, 1.25, -3.25);
  sphere(.11, shrubMats[0], 1.06, 1.39, -3.25, { sx: 1.1, sy: .8, sz: 1.0, seg: 9, cast: false });
  box(.18, .52, .03, mat("#8ea4ab", { map: textures.fabric({ base: "#8ea4ab", dark: "#6f858c", light: "#a9bcc2", rx: 1, ry: 1 }), roughness: .9 }), 3.16, 1.2, -2.67, { rx: .12 });

  /* small dining table, two stools and warm pendant */
  rbox(1.25, .06, .78, .02, tableWood, 2.05, .92, -.95);
  [[1.5, -1.25], [2.6, -1.25], [1.5, -.65], [2.6, -.65]].forEach(([x, z]) => rbox(.075, .69, .075, .015, tableWood, x, .545, z));
  box(1.05, .05, .06, tableWood, 2.05, .85, -1.25, { cast: false });
  box(1.05, .05, .06, tableWood, 2.05, .85, -.65, { cast: false });
  [[2.05, -.22, ochre], [2.05, -1.68, indigo]].forEach(([x, z, m]) => {
    rbox(.4, .06, .4, .025, tableWood, x, .65, z);
    rbox(.34, .05, .34, .02, m, x, .705, z);
    [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]].forEach(([dx, dz]) => rbox(.05, .42, .05, .012, tableWood, x + dx, .41, z + dz));
  });
  cyl(.04, .035, .09, 10, white, 1.72, .995, -.96);
  cyl(.04, .035, .09, 10, white, 2.3, .995, -.86);
  cyl(.16, .1, .07, 14, mat("#b7c3bd", { map: textures.stone({ photo: "stonefloor", base: "#b7c3bd", dark: "#929e98", light: "#d3ded8", rx: 1, ry: 1 }), roughness: .5 }), 2.05, .985, -1.02);
  [[1.99, "#d9923f"], [2.1, "#c95a3e"], [2.05, "#9aa654"]].forEach(([x, col], i) => sphere(.052, mat(col, { map: textures.plaster({ base: col, rx: 1, ry: 1 }), roughness: .7 }), x, 1.04, -1.02 + (i - 1) * .05, { seg: 9 }));
  cyl(.012, .012, .64, 5, dark, 2.05, 2.47, -.95);
  cyl(.27, .16, .24, 16, paperLamp, 2.05, 2.05, -.95);
  const kitchenLamp = light.point("#ffe2bd", .68, 2.05, 2.12, -.95, { distance: 8, decay: 1.2 });

  /* ---------- rebuilt bath with a square wooden ofuro ---------- */
  rbox(1.2, .64, 1.2, .03, tubMat, 1.05, .52, 1.35);
  rbox(1.3, .07, .09, .02, tubMat, 1.05, .875, .79);
  rbox(1.3, .07, .09, .02, tubMat, 1.05, .875, 1.91);
  rbox(.09, .07, 1.03, .02, tubMat, .45, .875, 1.35);
  rbox(.09, .07, 1.03, .02, tubMat, 1.65, .875, 1.35);
  /* iron bands around the wooden tub */
  [.62, 1.48].forEach(z => box(1.24, .035, .03, dark, 1.05, .66, z, { cast: false }));
  [.62, 1.48].forEach(x => box(.03, .035, 1.24, dark, x, .66, 1.35, { cast: false }));
  plane(1.02, 1.02, waterMat, 1.05, .845, 1.35, { rx: -M / 2 });
  box(1.02, .04, .04, timberDark, 1.05, .862, .85);
  box(1.02, .04, .04, timberDark, 1.05, .862, 1.85);
  box(.04, .04, 1.0, timberDark, .54, .862, 1.35);
  box(.04, .04, 1.0, timberDark, 1.56, .862, 1.35);
  /* tub tap on the west wall */
  box(.24, .045, .045, steel, .33, 1.02, 1.35);
  cyl(.02, .02, .45, 6, steel, .23, .85, 1.35);
  box(.04, .16, .04, steel, .44, .95, 1.35);

  /* vanity with a pale counter, basin and mirror */
  rbox(1.22, .6, .42, .025, cabMat, 2.25, .51, .15);
  rbox(1.32, .07, .5, .02, counterMat, 2.25, .845, .15);
  [1.82, 2.25, 2.68].forEach(x => box(.14, .018, .03, steel, x, .7, -.065, { cast: false }));
  cyl(.21, .17, .11, 16, white, 2.25, .935, .15);
  cyl(.03, .025, .035, 10, mat("#5f6a68", { map: textures.stone({ photo: "metal", base: "#5f6a68", dark: "#454e4d", light: "#7c8886", rx: 1, ry: 1 }), roughness: .4, metalness: .5 }), 2.25, .995, .15);
  box(.035, .22, .035, steel, 2.25, 1.0, -.03);
  box(.035, .035, .18, steel, 2.25, 1.11, .05);
  rbox(.95, .92, .05, .02, timberDark, 2.25, 1.72, -.065);
  plane(.84, .8, basic("#cfdedd"), 2.25, 1.72, -.035);
  box(.72, .04, .16, timber, 2.25, 1.2, -.08, { cast: false });
  cyl(.035, .04, .13, 10, white, 2.05, 1.285, -.08);
  cyl(.03, .035, .1, 10, white, 2.2, 1.27, -.08);
  cyl(.04, .045, .15, 10, mat("#8ea4ab", { map: textures.plaster({ base: "#8ea4ab", rx: 1, ry: 1 }), roughness: .5 }), 2.42, 1.295, -.08);
  cyl(.05, .06, .14, 10, mat("#b7c4c1", { map: textures.stone({ photo: "stonefloor", base: "#b7c4c1", dark: "#929f9c", light: "#d3dfdc", rx: 1, ry: 1 }), roughness: .45 }), 1.75, .955, .08);
  cyl(.04, .05, .12, 10, mat("#d9c7a5", { map: textures.plaster({ base: "#d9c7a5", rx: 1, ry: 1 }), roughness: .5 }), 1.92, .945, .22);

  /* washing stool, bucket, towels and laundry basket near the east wall */
  rbox(.36, .06, .36, .02, engawaWood, 3.92, .485, .62);
  [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => box(.045, .25, .045, engawaWood, 3.92 + dx, .335, .62 + dz));
  cyl(.16, .12, .24, 12, mat("#7f9faa", { map: textures.plaster({ base: "#7f9faa", rx: 1, ry: 1 }), roughness: .5 }), 3.95, .33, 1.05);
  cyl(.135, .135, .02, 12, basic("#a8c3c7", { transparent: true, opacity: .8, depthWrite: false }), 3.95, .435, 1.05);
  box(.05, .06, .72, timber, .26, 1.45, .45);
  [.3, .64].forEach(z => box(.08, .42, .24, white, .29, 1.24, z));
  cyl(.24, .2, .5, 12, mat("#b59a72", { map: textures.wood({ photo: "bamboo", base: "#b59a72", dark: "#8c7552", light: "#cdb48c", rx: 2, ry: 1 }), roughness: .9 }), 4.05, .455, 2.02);
  box(.34, .12, .3, white, 4.05, .78, 2.02);
  box(.36, .04, .36, basic("#fff2d8"), 2.9, 2.82, .95);
  const bathLamp = light.point("#ffe4c0", .58, 2.9, 2.2, .9, { distance: 7, decay: 1.2 });

  /* ---------- small walled courtyard beside the bath ---------- */
  box(1.62, .05, 2.65, gravelMat, 5.58, .025, 1.22, { cast: false, receive: true });
  box(1.84, 1.5, .16, wallPlaster, 5.58, .76, -.22);
  box(1.98, .1, .32, roofDark, 5.58, 1.56, -.22, { cast: false });
  const bamboo = mat("#a89a62", { map: textures.wood({ photo: "bamboo", base: "#a89a62", dark: "#7f7448", light: "#c2b47e", rx: 1, ry: 2 }), roughness: .8 });
  for (let i = 0; i < 10; i++) cyl(.036, .042, 1.86, 6, bamboo, 6.5, .93, -.08 + i * .28);
  box(.05, .05, 2.7, timber, 6.45, 1.34, 1.16);
  box(.05, .05, 2.7, timber, 6.45, .55, 1.16);
  box(.50, .74, .16, wallPlaster, 4.91, .38, 2.55);
  box(.58, .09, .3, roofDark, 4.91, .795, 2.55, { cast: false });
  box(.28, .74, .16, wallPlaster, 6.38, .38, 2.55);
  box(.34, .09, .3, roofDark, 6.38, .795, 2.55, { cast: false });
  box(.16, 1.5, .16, timber, 5.24, .76, 2.55);
  box(.16, 1.5, .16, timber, 6.12, .76, 2.55);
  box(1.12, .12, .18, timber, 5.68, 1.42, 2.55);
  box(.94, .06, .28, stoneMat, 5.68, .03, 2.55, { cast: false });
  /* stepping stones, moss and the stone basin (tsukubai) */
  [[5.64, 1.98, .26], [5.52, 1.52, .22], [5.32, 1.08, .2]].forEach(([x, z, r]) => cyl(r, r * .92, .055, 10, stoneMat, x, .045, z, { cast: false }));
  [[5.36, .78, .28], [5.72, 1.56, .24], [6.14, .64, .26], [4.9, 1.86, .22]].forEach(([x, z, s], i) => sphere(s * .5, mossMat, x, .07, z, { sx: 1.7, sy: .4, sz: 1.3, seg: 10, cast: false, receive: false, ry: i * .8 }));
  cyl(.3, .36, .4, 12, stoneMat, 5.02, .2, 1.2);
  cyl(.23, .23, .02, 14, mat("#4a7a82", { map: textures.water({ base: "#2f5a62", light: "#6f9aa0", dark: "#1f4048", rx: 1, ry: 1, seed: 12 }), roughness: .2, metalness: .1 }), 5.02, .41, 1.2);
  cyl(.012, .012, .7, 6, bamboo, 5.02, .48, 1.38, { rx: M / 2 });
  cyl(.05, .042, .07, 8, bamboo, 5.02, .46, 1.08);

  /* a small maple, potted shrub below the frosted window and a wall lantern */
  const bark = mat("#5a4736", { map: textures.wood({ photo: "bark", base: "#5a4736", dark: "#3a2c21", light: "#7a6450", rx: 1, ry: 2 }), roughness: .92 });
  cyl(.065, .1, .95, 7, bark, 5.94, .48, .08);
  cyl(.03, .05, .72, 6, bark, 5.72, 1.06, .3, { rz: .7, ry: .4 });
  cyl(.03, .05, .68, 6, bark, 6.14, 1.0, .26, { rz: -.65, ry: -.3 });
  const mapleMats = [mat("#b4513c", { map: textures.grass({ photo: false, base: "#b4513c", dark: "#8a3a2c", light: "#d07a5a", rx: 2, ry: 2 }), roughness: .9 }), mat("#c56a3b", { map: textures.grass({ photo: false, base: "#c56a3b", dark: "#9a4d2a", light: "#dd8a5c", rx: 2, ry: 2 }), roughness: .9 }), mat("#d0914a", { map: textures.grass({ photo: false, base: "#d0914a", dark: "#a56f35", light: "#e6b06a", rx: 2, ry: 2 }), roughness: .9 }), mat("#7f8a56", { map: textures.grass({ photo: false, base: "#7f8a56", dark: "#5f6a3e", light: "#9aa672", rx: 2, ry: 2 }), roughness: .9 })];
  const maple = [];
  [[5.5, 1.38, .38, .42, 0], [6.15, 1.48, .32, .38, 1], [5.82, 1.7, .25, .34, 2], [5.98, 1.2, .05, .28, 3], [5.68, 1.12, .08, .26, 1], [6.25, 1.22, .16, .24, 0], [5.62, 1.52, .2, .26, 2], [6.04, 1.34, .18, .24, 1]].forEach(([x, y, z, r, mi], i) => {
    const m = sphere(r, mapleMats[mi], x, y, z, { sx: 1.12, sy: .84, sz: 1.06, seg: 11, cast: false, receive: false, ry: i * .7 });
    maple.push({ m, y, ph: i * 1.17, amp: .02 + (i % 3) * .006 });
  });
  box(.28, .28, .62, timber, 4.88, .15, .32, { cast: false });
  cyl(.11, .14, .22, 10, mat("#8c7864", { map: textures.stone({ photo: "stonefloor", base: "#8c7864", dark: "#6b5b4b", light: "#aa9580", rx: 1, ry: 1 }), roughness: .85 }), 4.88, .4, .26);
  sphere(.24, mapleMats[3], 4.88, .66, .26, { sx: 1.0, sy: .9, sz: 1.0, seg: 10, cast: false, receive: false });
  box(.18, .26, .12, dark, 5.4, 1.28, -.08);
  box(.1, .16, .02, basic("#ffe4b2"), 5.4, 1.28, -.015);
  const courtLamp = light.point("#ffdca8", .42, 5.4, 1.28, .32, { distance: 5, decay: 1.2 });

  /* ---------- engawa details: wind chime and sandals ---------- */
  const chimeCord = cyl(.01, .01, .56, 5, timberDark, -3.75, 2.46, 3.42);
  const chimeBell = sphere(.105, basic("#dfe8e6", { transparent: true, opacity: .72, depthWrite: false, side: "double" }), -3.75, 2.14, 3.42, { sy: .95, seg: 12 });
  const chimeStrip = box(.07, .32, .012, basic("#f6efe0", { side: "double" }), -3.75, 1.85, 3.42);
  const sandalMat = mat("#8a6e53", { map: textures.wood({ photo: "plank", base: "#8a6e53", dark: "#664c34", light: "#a98762", rx: 1, ry: 1 }), roughness: .86 });
  [[.62, 2.72, .18], [.86, 2.66, -.08]].forEach(([x, z, ry]) => {
    box(.11, .045, .27, sandalMat, x, .205, z, { ry });
    box(.03, .03, .22, timberDark, x, .245, z, { ry });
  });

  /* ---------- quiet motion: sea shimmer, wind chime, maple, steam ---------- */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const puff = sphere(.055, basic("#ffffff", { transparent: true, opacity: .11, depthWrite: false }), 4.08 + (i - 1) * .09, 1.4 + i * .14, -1.32 + (i - 1) * .07, { seg: 8, cast: false, receive: false });
    steam.push({ m: puff, ph: i / 3, ox: (i - 1) * .09, oz: (i - 1) * .07 });
  }
  ctx.onFrame(now => {
    const t = now * 0.001;
    if (seaMat.map) seaMat.map.offset.x = (t * 0.008) % 1;
    if (reduceMotion) return;
    chimeBell.rotation.z = Math.sin(t * 1.35) * .055;
    chimeStrip.rotation.z = Math.sin(t * 1.35 + .5) * .09;
    chimeStrip.rotation.x = Math.cos(t * 1.1) * .04;
    for (let i = 0; i < maple.length; i++) {
      const f = maple[i];
      f.m.position.y = f.y + Math.sin(t * .9 + f.ph) * f.amp;
      f.m.rotation.z = Math.sin(t * .75 + f.ph) * .028;
    }
    for (let i = 0; i < plantPots.length; i++) {
      const p = plantPots[i];
      p.m.position.y = p.y + Math.sin(t * .85 + p.ph) * .009;
    }
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], f = ((t * .22 + s.ph) % 1 + 1) % 1;
      s.m.position.set(4.08 + s.ox + Math.sin(f * 6.283 + i * 2.1) * .05, 1.38 + f * .5, -1.32 + s.oz + Math.cos(f * 5.2 + i) * .04);
      const sc = .5 + f * 1.4;
      s.m.scale.set(sc, sc, sc);
    }
  });

  return {
    fov: 61,
    shots: [
      { key: "Arrival", title: "Tiled house by the Isumi coast", text: "A low tiled roof and deep timber engawa face a gravel garden in this coastal house in Isumi.", eye: V(6.8, 1.75, 7.6), look: V(0.2, 1.85, 0.8), hold: 3.4 },
      { key: "Engawa", title: "Deep engawa facing the sea light", text: "The long engawa runs along the sunny south front, with a low plaster wall and open gate framing the sea beyond.", eye: V(-2.6, 1.72, 3.12), look: V(1.6, 1.05, 9.6), hold: 3.1, travel: 5.0,
        via: [V(5.2, 1.75, 6.8), V(3.0, 1.74, 6.1), V(1.6, 1.73, 4.9), V(1.1, 1.72, 4.05), V(0.0, 1.72, 3.3), V(-1.3, 1.72, 3.08)],
        lookVia: [V(2.4, 1.6, 6.5), V(0.8, 1.3, 9.2)] },
      { key: "Tatami", title: "Tatami room with renewed mats", text: "Fresh tatami, a low table and a quiet tokonoma alcove make the main living room calm and bright.", eye: V(-0.95, 1.6, 1.78), look: V(-2.55, 0.75, -1.25), hold: 3.1, travel: 4.4,
        via: [V(-1.8, 1.72, 3.02), V(-1.65, 1.68, 2.7), V(-1.3, 1.64, 2.2), V(-1.05, 1.62, 1.92)],
        lookVia: [V(-4.0, 1.1, 7.0), V(-2.6, 1.0, 1.5)] },
      { key: "Kitchen", title: "Rebuilt kitchen with garden light", text: "A compact L-shaped counter, steel sink and small dining table sit beside the original north window and fresh cabinets.", eye: V(0.85, 1.65, -0.5), look: V(2.85, 1.02, -2.75), hold: 3.1, travel: 4.9,
        via: [V(-0.72, 1.62, 1.35), V(-0.25, 1.64, 1.1), V(-0.18, 1.65, 0.2), V(-0.18, 1.65, -1.1), V(0.35, 1.65, -1.2), V(0.78, 1.65, -0.68)],
        lookVia: [V(-1.9, 1.2, 0.2), V(-0.4, 1.2, -1.2), V(1.8, 1.15, -2.2)] },
      { key: "Bath", title: "Tiled bath with a wooden tub", text: "The rebuilt bath pairs pale wall tiles with a square wooden ofuro and a wide frosted window facing the courtyard.", eye: V(3.3, 1.65, 1.8), look: V(1.55, 0.95, 0.95), hold: 3.0, travel: 5.2,
        via: [V(1.15, 1.65, -0.62), V(2.2, 1.66, -0.5), V(3.05, 1.66, -0.5), V(3.36, 1.66, 0.35), V(3.34, 1.65, 1.15)],
        lookVia: [V(2.6, 1.15, -1.8), V(2.6, 1.05, -0.4), V(2.4, 0.95, 0.9)] },
      { key: "Courtyard", title: "Small walled courtyard garden", text: "A maple, moss and stone basin fill the small courtyard beside the bath, screened by bamboo and the tiled garden wall.", eye: V(5.88, 1.7, 2.05), look: V(5.15, 0.9, 0.55), hold: 3.2, travel: 5.6,
        via: [V(3.4, 1.68, 2.2), V(3.42, 1.7, 2.7), V(3.75, 1.72, 3.35), V(4.85, 1.74, 4.35), V(5.62, 1.74, 3.55), V(5.7, 1.73, 2.9), V(5.7, 1.72, 2.5), V(5.82, 1.7, 2.2)],
        lookVia: [V(3.4, 1.0, 0.8), V(3.0, 1.2, 3.6), V(5.4, 1.05, 3.3), V(5.6, 0.95, 1.4)] }
    ]
  };
};
