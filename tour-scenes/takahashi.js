/* Takahashi, Okayama — sample 1920s tiled minka (124 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["takahashi"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and warm afternoon light over the Takahashi hills. */
  sky("#8eb6d3", "#d4e3e4", "#edf0dd", { fog: "#d7e3e0", fogNear: 30, fogFar: 125 });
  light.hemi("#d7eaf6", "#77705a", 0.52);
  light.dir("#ffedc8", 2.05, -9, 11, 10, { tx: 0, ty: .6, tz: 0, size: 17, map: 1024 });

  const gridTex = (bg, line, rx, ry) => tex(96, 96, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = line; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      const p = i * 24;
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke();
      g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke();
    }
  }, { rx, ry });

  /* Palette and surfaces. */
  const extWall = mat("#efe6d4", { map: textures.plaster({ base: "#efe6d4", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const gableWall = mat("#e8deca", { roughness: .92, side: "double" });
  const intWall = mat("#ece4d5", { map: textures.plaster({ base: "#ece4d5", seed: 5, rx: 2, ry: 1 }), roughness: .94 });
  const timber = mat("#5a4030", { map: textures.wood({ base: "#5a4030", dark: "#3a281d", light: "#745743", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const darkWood = mat("#3f2d22", { roughness: .8 });
  const postWood = mat("#684b36", { roughness: .82 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#b98a5c", dark: "#906743", light: "#d3a374", planks: 8, rx: 5, ry: 3, seed: 4 }), roughness: .64 });
  const ceilingWood = mat("#a07c59", { map: textures.wood({ base: "#a07c59", dark: "#7a5c40", light: "#bd9a72", planks: 10, rx: 6, ry: 4 }), roughness: .85 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: false, base: "#515c67", dark: "#303941", light: "#7a8793", rx: 8, ry: 3 }), roughness: .72 });
  const ridgeMat = mat("#3c454f", { roughness: .6 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#928e84", dark: "#65635c", light: "#b2ada2", rx: 3, ry: 2 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#768d52", dark: "#556d3b", light: "#94aa65", rx: 18, ry: 18, seed: 8 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#c5beae", dark: "#9c9689", light: "#ddd7ca", rx: 6, ry: 5 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b3aa78", dark: "#77714c", rx: 3, ry: 5 }), roughness: .95 });
  const kitchenFloorMat = mat("#ffffff", { map: gridTex("#cfc7b5", "#b5ac99", 4, 2), roughness: .78 });
  const bathTileMat = mat("#ffffff", { map: gridTex("#ebe3d2", "#cfc5b0", 3, 3), roughness: .55 });
  const kitchenTileMat = mat("#ffffff", { map: gridTex("#f1ede4", "#d3cec2", 3, 1), roughness: .5 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0e1", frame: "#5c4130" }), roughness: .92, emissive: "#fff0d4", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e4", { transparent: true, opacity: .28, roughness: .16, side: "double" });
  const indigo = mat("#3e4e66", { map: textures.fabric({ photo: false, base: "#3e4e66", dark: "#2a3648", light: "#566b87", rx: 2, ry: 2 }), roughness: .94 });
  const ochre = mat("#b08b4d", { map: textures.fabric({ photo: false, base: "#b08b4d", dark: "#876433", light: "#cbab6d", rx: 2, ry: 2 }), roughness: .94 });
  const steel = mat("#aab2b6", { roughness: .32, metalness: .62 });
  const iron = mat("#2d3032", { roughness: .48, metalness: .45 });
  const white = mat("#f2efe7", { roughness: .55 });
  const cabinetMat = mat("#8b6745", { map: textures.wood({ base: "#8b6745", dark: "#62452d", light: "#aa8560", planks: 3, rx: 1, ry: 1, seed: 9 }), roughness: .78 });
  const cabinetDark = mat("#6b4d34", { roughness: .8 });
  const counterMat = mat("#d8d2c4", { roughness: .48 });
  const hinoki = mat("#d9b583", { map: textures.wood({ base: "#d9b583", dark: "#b58e5d", light: "#ecd0a2", planks: 5, rx: 2, ry: 1, seed: 12 }), roughness: .7 });
  const ceramic = mat("#44545a", { roughness: .34 });
  const cream = mat("#e9e1cd", { roughness: .4 });
  const ink = mat("#2a2e30", { roughness: .5, metalness: .2 });
  const ashMat = mat("#8f8b84", { roughness: .98 });

  const waterTex = textures.water({ base: "#3f6669", light: "#86a8a3", dark: "#274449", rx: 3, ry: 2, seed: 6 });
  const waterMat = mat("#9db2af", { map: waterTex, roughness: .16, metalness: .2 });

  const wallX = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t, m || extWall, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const wallZ = (z0, z1, x, y0, y1, t, m) => box(t, y1 - y0, z1 - z0, m || extWall, x, (y0 + y1) / 2, (z0 + z1) / 2);

  /* ---------- garden, lane and distant hills ---------- */
  plane(120, 120, grassMat, 0, -.26, 9, { rx: -M / 2 });
  plane(19.5, 11.6, gravelMat, .4, -.2, 6.2, { rx: -M / 2 });
  box(12.9, .5, 8.2, stoneMat, 0, -.26, 0);
  box(19.5, .05, .16, stoneMat, .4, -.19, .38, { cast: false });

  const hills = [
    [-26, 2.6, -48, 29, .42, .72, "#5d7f66"],
    [22, 3.4, -52, 31, .44, .7, "#58795f"],
    [0, 4.6, -70, 36, .48, .66, "#6b8b8c"]
  ];
  hills.forEach(([x, y, z, r, sy, sz, col]) => {
    sphere(r, mat(col, { roughness: .97 }), x, y, z, { sx: 1.18, sy, sz, seg: 20, cast: false, receive: false });
  });
  /* Low stone garden wall and open timber gate. */
  box(15.8, 1.05, .38, stoneMat, -6.1, .25, 15.4, { cast: false });
  box(15.8, .12, .54, mat("#aaa599", { roughness: .9 }), -6.1, .82, 15.4, { cast: false });
  box(11.0, 1.05, .38, stoneMat, 8.5, .25, 15.4, { cast: false });
  box(11.0, .12, .54, mat("#aaa599", { roughness: .9 }), 8.5, .82, 15.4, { cast: false });
  [1.8, 3.0].forEach(x => box(.2, 1.55, .2, postWood, x, .52, 15.4));
  box(1.45, .14, .16, postWood, 2.4, 1.24, 15.4);
  box(1.06, .09, .08, darkWood, 2.4, 1.02, 15.38, { cast: false });

  function cedar(x, z, h, tone) {
    cyl(.1, .15, h * .44, 7, darkWood, x, h * .22 - .2, z, { cast: false, receive: false });
    const greens = [mat("#406b54", { roughness: .95 }), mat("#4c7a5d", { roughness: .95 }), mat("#365f4b", { roughness: .95 })];
    const m = greens[tone % 3], rad = h * .2;
    for (let k = 0; k < 4; k++) {
      const rr = rad * (1 - k * .21), ch = h * (.3 - k * .034), yy = h * (.39 + k * .16) - .2;
      cyl(0, rr, ch, 10, m, x + (k % 2 ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, rad * .25, h * .15, 9, m, x, h * .88 - .2, z, { cast: false, receive: false });
  }
  [[-11.5, -8.5, 6.4, 0], [10.8, -9.5, 6.8, 1], [-14.5, 3.5, 5.6, 2], [13.8, 4.5, 5.9, 0], [-9.2, 12.5, 4.6, 1]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  /* Garden pond with stone edge. */
  plane(3.8, 2.3, waterMat, -4.7, -.17, 8.35, { rx: -M / 2 });
  const pondRocks = [[-7.0, 8.2, .5], [-6.4, 7.3, .38], [-5.4, 7.15, .32], [-3.8, 7.15, .4], [-2.75, 7.7, .36], [-2.6, 8.6, .44], [-3.3, 9.45, .4], [-4.5, 9.65, .48], [-5.8, 9.4, .42], [-6.9, 9.0, .36]];
  pondRocks.forEach(([x, z, r], i) => sphere(r, i % 2 ? stoneMat : mat("#7c7d72", { roughness: .96 }), x, -.19, z, { sx: 1.25, sy: .58, sz: 1, seg: 9, cast: false, receive: false }));
  const mossMat = mat("#5e7f4d", { roughness: .98 });
  [[-6.55, 7.65, .3], [-2.9, 9.15, .28], [-1.75, 8.35, .24], [-7.2, 8.8, .26]].forEach(([x, z, r]) => sphere(r, mossMat, x, -.2, z, { sx: 1.2, sy: .38, sz: 1, seg: 8, cast: false, receive: false }));

  /* Stepping stones from the engawa to the gate. */
  [[1.8, 6.35, .55, .42], [2.45, 7.05, .46, .36], [1.7, 7.75, .5, .4], [2.7, 8.4, .44, .36], [2.05, 9.15, .5, .4], [2.8, 9.9, .44, .36], [2.05, 10.7, .48, .38], [2.55, 11.6, .45, .36], [2.4, 12.6, .48, .38], [2.4, 13.6, .46, .36], [2.4, 14.6, .48, .4]].forEach(([x, z, w, d], i) => {
    box(w, .07, d, i % 2 ? stoneMat : mat("#a6a194", { roughness: .94 }), x, -.19, z, { ry: (i % 3 - 1) * .12, cast: false });
  });

  /* Stone lantern by the pond. */
  cyl(.3, .38, .24, 8, stoneMat, -1.3, -.15, 7.75);
  cyl(.14, .18, .72, 8, stoneMat, -1.3, .25, 7.75);
  box(.52, .1, .52, stoneMat, -1.3, .66, 7.75);
  box(.32, .34, .32, stoneMat, -1.3, .88, 7.75);
  box(.2, .18, .34, basic("#ffe5ac"), -1.3, .88, 7.75);
  cyl(0, .43, .28, 4, stoneMat, -1.3, 1.18, 7.75, { ry: M / 4 });
  sphere(.075, stoneMat, -1.3, 1.36, 7.75, { seg: 8 });

  /* Red maple and a small black pine in the garden. */
  const mapleLeaves = [];
  const mapleMats = [mat("#c54b2f", { roughness: .94 }), mat("#db7a38", { roughness: .94 }), mat("#b6382b", { roughness: .94 }), mat("#e09a4a", { roughness: .94 })];
  cyl(.15, .22, 2.2, 9, darkWood, -5.9, .85, 7.3);
  [[.6, 1.5, 0, 0, .46], [-.7, 1.85, .1, 0, -.5], [.1, 1.7, -.75, .5, .15]].forEach(([dx, dy, dz, rx, rz]) => {
    cyl(.05, .09, 1.55, 7, darkWood, -5.9 + dx * .55, 1.4 + dy * .45, 7.3 + dz * .55, { rx, rz });
  });
  const leafPts = [[0, 3.5, 0, 1.05], [-1.0, 3.3, .3, .85], [1.0, 3.4, .2, .9], [.3, 3.5, -1.0, .82], [-.4, 3.4, 1.0, .86], [-1.2, 3.9, -.5, .68], [1.15, 3.85, -.55, .72], [.1, 4.3, .2, .75], [-.6, 4.1, .7, .62], [.7, 4.05, .75, .66]];
  leafPts.forEach(([dx, dy, dz, r], i) => {
    const m = sphere(r, mapleMats[i % 4], -5.9 + dx, dy, 7.3 + dz, { sx: 1.12, sy: .78, sz: 1.08, seg: 10 });
    mapleLeaves.push({ m, rx: m.rotation.x, rz: m.rotation.z, ph: i * 1.37 });
  });
  cyl(.11, .17, 1.9, 8, darkWood, 7.6, .68, 6.6);
  [[.45, 2.55, .1, .82], [-.5, 2.35, -.15, .7], [.05, 2.95, -.25, .68], [.3, 2.25, .55, .62]].forEach(([dx, y, dz, r], i) => {
    sphere(r, mat(i % 2 ? "#3d6246" : "#496f50", { roughness: .95 }), 7.6 + dx, y, 6.6 + dz, { sx: 1.25, sy: .54, sz: 1.1, seg: 10 });
  });
  [[-3.6, 5.9, .55], [-2.25, 6.85, .42], [4.85, 6.3, .5], [6.05, 7.7, .42], [4.0, 11.9, .46], [-1.8, 11.2, .38]].forEach(([x, z, r], i) => {
    sphere(r, mat(i % 2 ? "#52764a" : "#638754", { roughness: .96 }), x, -.26 + r * .62, z, { sx: 1.2, sy: .82, sz: 1, seg: 9 });
  });

  /* ---------- house shell, tiled roof and engawa ---------- */
  /* Interior floors (left timber living/kitchen, right tatami room). */
  plane(7.15, 7.3, floorWood, -2.48, .012, 0, { rx: -M / 2 });
  plane(4.9, 7.3, tatamiMat, 3.62, .012, 0, { rx: -M / 2 });
  plane(4.7, 2.3, kitchenFloorMat, -3.65, .016, -2.5, { rx: -M / 2 });
  plane(2.0, 1.76, bathTileMat, -.125, .017, -2.78, { rx: -M / 2 });
  plane(12.25, 7.55, ceilingWood, 0, 2.69, 0, { rx: M / 2 });

  /* Back, left and right outer walls. */
  wallX(-6.2, 6.2, -3.8, 0, 2.7, .15, extWall);
  wallZ(-3.8, 3.8, -6.2, 0, 2.7, .15, extWall);
  wallZ(-3.8, 3.8, 6.2, 0, 2.7, .15, extWall);
  /* Front wall: posts, solid sections, open shoji bays and a header beam. */
  wallX(-6.2, 6.2, 3.8, 2.08, 2.7, .16, extWall);
  wallX(-6.2, -4.8, 3.8, 0, 2.08, .15, extWall);
  wallX(-3.5, -2.1, 3.8, 0, 2.08, .15, extWall);
  wallX(5.4, 6.2, 3.8, 0, 2.08, .15, extWall);
  wallX(-4.8, -3.5, 3.8, 0, .16, .15, darkWood);
  wallX(-2.1, -.7, 3.8, 0, .32, .15, extWall);
  box(.06, 2.08, .2, postWood, 1.1, 1.04, 3.8);
  [-6.2, -4.8, -3.5, -2.1, -.7, 5.4, 6.2].forEach(x => box(.17, 2.7, .17, postWood, x, 1.35, 3.8));
  [-6.2, 6.2].forEach(x => [-3.8].forEach(z => box(.18, 2.7, .18, postWood, x, 1.35, z)));
  /* Lower timber skirt on the outer walls. */
  box(12.35, .3, .06, timber, 0, .22, -3.89, { cast: false });
  box(.06, .3, 7.6, timber, -6.29, .22, 0, { cast: false });
  box(.06, .3, 7.6, timber, 6.29, .22, 0, { cast: false });
  box(4.4, .14, .14, timber, 3.5, 2.12, 3.68, { cast: false });
  /* Sliding shoji panels, drawn open. */
  box(.84, 1.96, .05, shojiMat, 4.22, 1.03, 3.72);
  box(.84, 1.96, .05, shojiMat, 5.04, 1.03, 3.72);
  box(1.18, 1.96, .05, shojiMat, 1.78, 1.03, 3.72);
  box(.68, 1.96, .05, shojiMat, -1.0, 1.03, 3.72);
  box(.66, 1.92, .06, darkWood, -4.35, 1.02, 3.72);
  box(.08, 1.9, .08, postWood, -4.72, 1.0, 3.72);
  box(.08, 1.9, .08, postWood, -3.98, 1.0, 3.72);

  /* Roof: two tiled slopes with a deep overhang over the engawa. */
  box(13.9, .18, 5.72, roofMat, 0, 4.12, 2.78, { rx: .336 });
  box(13.9, .18, 5.72, roofMat, 0, 4.12, -2.58, { rx: -.336 });
  box(14.1, .26, .42, ridgeMat, 0, 5.08, .1);
  box(13.95, .15, .14, timber, 0, 3.2, 5.42);
  box(13.95, .15, .14, timber, 0, 3.2, -5.22);
  function gable(x) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(new Float32Array([
      x, 2.66, -3.72, x, 2.66, 3.72, x, 4.88, .1
    ]), 3));
    geo.computeVertexNormals();
    ctx.scene.add(new T.Mesh(geo, gableWall));
  }
  gable(-6.12); gable(6.12);
  /* Engawa deck, step and roof posts. */
  box(8.3, .14, 1.55, floorWood, 1.9, -.05, 4.63);
  box(8.34, .16, .12, darkWood, 1.9, -.14, 4.63 - 0.76);
  box(8.34, .16, .12, darkWood, 1.9, -.14, 4.63 + 0.76);
  [-2.0, .75, 3.4, 6.05].forEach(x => box(.14, 3.42, .14, postWood, x, 1.45, 5.2));
  box(8.9, .15, .15, timber, 1.95, 3.14, 5.2);
  box(1.65, .18, .58, stoneMat, 1.8, -.15, 5.7);
  box(1.9, .07, .75, gravelMat, 1.8, -.24, 5.72, { cast: false });
  /* Potted plants on the engawa. */
  const potMat = mat("#7d5b43", { roughness: .82 });
  const leafA = mat("#3f674c", { roughness: .95 }), leafB = mat("#567e57", { roughness: .95 });
  [[-1.65, 4.95, .22], [5.55, 4.95, .26]].forEach(([x, z, r], i) => {
    cyl(r * .75, r, r * 1.35, 10, potMat, x, .01 + r * .68, z);
    sphere(r * 1.25, i ? leafA : leafB, x, .34 + r * 1.7, z, { sy: 1.15, sz: 1, seg: 9 });
    sphere(r * .85, leafB, x + .14, .45 + r * 2.1, z - .06, { seg: 8 });
  });
  rbox(.6, .09, .6, .035, indigo, 2.35, .075, 4.55);
  cyl(.14, .16, .09, 10, darkWood, 3.05, .09, 4.58);
  cyl(.05, .06, .11, 10, ceramic, 3.02, .17, 4.58);
  box(.08, .12, .02, basic("#f6f2e4"), 3.12, .17, 4.51, { cast: false });

  /* ---------- interior partitions and exposed timber ---------- */
  wallZ(-3.72, -.1, 1.1, 0, 2.7, .12, intWall);
  wallZ(2.0, 3.72, 1.1, 0, 2.7, .12, intWall);
  box(.15, .6, 2.1, timber, 1.1, 2.4, .95);
  box(.05, 1.98, .9, shojiMat, 1.1, 1.04, 1.5);
  box(.07, 2.04, .12, postWood, 1.1, 1.02, 2.0);
  wallX(-6.1, -4.9, -1.35, 0, 2.7, .12, intWall);
  wallX(-2.2, -1.15, -1.35, 0, 2.7, .12, intWall);
  box(2.8, .6, .15, timber, -3.55, 2.4, -1.35);
  wallZ(-3.72, -1.85, -1.15, 0, 2.7, .1, bathTileMat);
  wallZ(-3.72, -1.85, .9, 0, 2.7, .1, bathTileMat);
  wallX(-1.15, -.55, -1.85, 0, 2.7, .1, bathTileMat);
  wallX(.2, .9, -1.85, 0, 2.7, .1, bathTileMat);
  box(.75, .62, .11, postWood, -.175, 2.39, -1.85);
  box(.78, .06, .22, timber, -.175, 2.05, -1.85, { cast: false });
  [-4.5, -1.4, 2.4, 4.9].forEach(x => box(.17, .19, 7.5, timber, x, 2.58, 0));
  box(12.3, .17, .2, timber, 0, 2.6, 1.0);
  [-6.08, 6.08].forEach(x => [-3.68, 3.68].forEach(z => box(.15, 2.7, .15, postWood, x, 1.35, z)));

  /* ---------- zashiki: wide formal tatami room ---------- */
  box(2.5, .16, .68, darkWood, 3.2, .08, -3.36);
  box(.13, 2.26, .13, darkWood, 1.92, 1.13, -3.62);
  box(.13, 2.26, .13, darkWood, 4.48, 1.13, -3.62);
  box(2.7, .2, .16, timber, 3.2, 2.24, -3.62);
  const scrollTex = tex(96, 192, (g, w, h) => {
    g.fillStyle = "#efe7d5"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(185,178,160,.28)"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.fillStyle = "rgba(72,86,76,.17)";
    g.beginPath(); g.moveTo(8, h * .64); g.lineTo(30, h * .42); g.lineTo(44, h * .55); g.lineTo(62, h * .33); g.lineTo(84, h * .6); g.lineTo(84, h); g.lineTo(8, h); g.closePath(); g.fill();
    g.strokeStyle = "#3e4b43"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(8, h * .68); g.quadraticCurveTo(34, h * .5, 52, h * .6); g.quadraticCurveTo(70, h * .7, 88, h * .57); g.stroke();
    g.fillStyle = "#b33a26"; g.fillRect(w - 24, h - 30, 12, 12);
  }, { wrap: false });
  plane(.62, 1.35, mat("#ffffff", { map: scrollTex, roughness: .9 }), 3.2, 1.58, -3.69);
  cyl(.025, .025, .76, 8, darkWood, 3.2, 2.28, -3.68, { rz: M / 2 });
  cyl(.025, .025, .76, 8, darkWood, 3.2, .88, -3.68, { rz: M / 2 });
  cyl(.09, .14, .28, 12, ceramic, 2.22, .3, -3.32);
  cyl(.012, .018, .5, 6, darkWood, 2.24, .67, -3.32, { rz: .25 });
  cyl(.012, .015, .34, 6, darkWood, 2.3, .69, -3.3, { rz: -.45 });
  [[2.15, .93, -3.3, .055, "#d98a3d"], [2.38, .95, -3.32, .05, "#e5cf9a"], [2.28, .86, -3.24, .045, "#c76248"]].forEach(([x, y, z, r, c]) => sphere(r, mat(c, { roughness: .8 }), x, y, z, { seg: 8 }));
  plane(1.15, 1.4, shojiMat, 5.35, 1.45, -3.7);
  plane(2.0, 1.6, shojiMat, 6.11, 1.35, -1.7, { ry: -M / 2 });
  /* Low table and tea set. */
  box(1.6, .08, .9, darkWood, 3.5, .42, .3);
  [[2.85, -.1], [4.15, -.1], [2.85, .7], [4.15, .7]].forEach(([x, z]) => box(.08, .38, .08, darkWood, x, .19, z));
  box(.78, .025, .48, cabinetDark, 3.42, .475, .3, { cast: false });
  sphere(.095, ceramic, 3.38, .58, .3, { sy: .82, seg: 12 });
  cyl(.022, .028, .07, 10, ceramic, 3.38, .66, .3);
  cyl(.012, .016, .12, 6, ceramic, 3.29, .6, .27, { rz: 1.0 });
  cyl(.036, .03, .055, 10, cream, 3.7, .52, .18);
  cyl(.036, .03, .055, 10, cream, 3.62, .52, .43);
  cyl(.036, .03, .055, 10, ink, 3.15, .52, .44);
  rbox(.62, .09, .62, .04, indigo, 3.5, .055, -.62);
  rbox(.62, .09, .62, .04, ochre, 2.32, .055, .3);
  rbox(.62, .09, .62, .04, indigo, 4.68, .055, .3);
  rbox(.62, .09, .62, .04, ochre, 3.5, .055, 1.42);
  /* Paper pendant lantern. */
  cyl(.012, .012, .36, 6, darkWood, 3.4, 2.48, .5);
  cyl(.19, .21, .34, 12, basic("#ffe9c2"), 3.4, 2.16, .5);
  cyl(.22, .1, .06, 12, darkWood, 3.4, 2.36, .5);
  cyl(.1, .22, .06, 12, darkWood, 3.4, 1.96, .5);

  /* ---------- everyday living room and irori-style hearth ---------- */
  box(1.15, .05, 1.15, ashMat, -2.9, .03, 1.35);
  box(.13, .11, 1.42, darkWood, -3.57, .065, 1.35);
  box(.13, .11, 1.42, darkWood, -2.23, .065, 1.35);
  box(1.47, .11, .13, darkWood, -2.9, .065, .58);
  box(1.47, .11, .13, darkWood, -2.9, .065, 2.12);
  const emberMat = mat("#ff7a2a", { emissive: "#ff5818", emissiveIntensity: 2.1, roughness: .65 });
  const embers = [];
  [-.22, .05, .25, -.05, .18].forEach((dx, i) => {
    const e = sphere(.055 + (i % 2) * .015, emberMat, -2.9 + dx, .1, 1.35 + (i % 3 - 1) * .14, { sy: .55, seg: 8, cast: false, receive: false });
    embers.push(e);
  });
  box(1.55, .08, .08, darkWood, -2.9, 2.38, 1.35);
  cyl(.008, .008, 1.62, 6, iron, -2.9, 1.53, 1.35);
  cyl(.018, .018, .18, 6, iron, -2.9, 1.0, 1.35);
  sphere(.18, iron, -2.9, .66, 1.35, { sy: .84, seg: 14 });
  cyl(.025, .035, .16, 8, iron, -2.73, .68, 1.35, { rz: -.9 });
  cyl(.06, .07, .04, 10, iron, -2.9, .83, 1.35);
  sphere(.03, darkWood, -2.9, .87, 1.35, { seg: 8 });
  const bench = (x) => {
    box(.46, .09, 1.35, timber, x, .38, 1.35);
    box(.36, .34, .1, darkWood, x, .17, .82);
    box(.36, .34, .1, darkWood, x, .17, 1.88);
  };
  bench(-3.86); bench(-1.94);
  rbox(.6, .09, .6, .04, ochre, -2.9, .055, 2.62);
  rbox(.6, .09, .6, .04, indigo, -2.9, .055, .12);
  /* Tansu chest, shelf, art and a small round table. */
  box(.55, .92, 1.35, cabinetMat, -5.76, .46, .35);
  [.24, .46, .68].forEach(y => {
    box(.05, .16, 1.15, cabinetDark, -5.47, y, .35);
    box(.035, .035, .14, iron, -5.43, y, .35);
  });
  cyl(.1, .13, .26, 12, ceramic, -5.74, 1.05, .1);
  sphere(.11, leafB, -5.74, 1.27, .1, { sy: 1.2, seg: 8 });
  box(.22, .05, 1.65, timber, -6.03, 1.55, 1.35);
  [-.45, .45].forEach(dz => box(.2, .2, .06, darkWood, -6.02, 1.42, 1.35 + dz));
  [[1.05, .1, "#44545a"], [1.35, .26, "#d2c3a3"], [1.62, .2, "#9e5f3c"]].forEach(([z, r, c]) => cyl(r * .8, r, .22, 10, mat(c, { roughness: .38 }), -5.98, 1.68, z));
  box(.28, .32, .05, darkWood, -5.99, 1.75, 2.05, { cast: false });
  const artTex = tex(96, 96, (g, w, h) => {
    g.fillStyle = "#e9dfc8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#3d453f"; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(12, 66); g.quadraticCurveTo(34, 34, 48, 56); g.quadraticCurveTo(64, 42, 84, 62); g.stroke();
    g.fillStyle = "rgba(179,58,38,.85)"; g.beginPath(); g.arc(70, 26, 5, 0, 7); g.fill();
    g.strokeStyle = "rgba(61,69,63,.55)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(18, 78); g.lineTo(76, 78); g.stroke();
  }, { wrap: false });
  plane(.82, .98, mat("#ffffff", { map: artTex, roughness: .9 }), -6.11, 1.62, 2.25, { ry: M / 2 });
  box(.05, 1.06, .06, darkWood, -6.1, 1.62, 1.74, { cast: false });
  box(.05, 1.06, .06, darkWood, -6.1, 1.62, 2.76, { cast: false });
  box(.05, .06, 1.08, darkWood, -6.1, 2.14, 2.25, { cast: false });
  box(.05, .06, 1.08, darkWood, -6.1, 1.1, 2.25, { cast: false });
  cyl(.44, .44, .06, 20, darkWood, .15, .33, 1.95);
  [[.3, .24], [-.3, .24], [0, -.3]].forEach(([dx, dz]) => cyl(.035, .045, .31, 8, darkWood, .15 + dx, .155, 1.95 + dz));
  cyl(.08, .09, .1, 12, cream, .05, .41, 1.92);
  box(.34, .025, .24, cabinetDark, -.18, .37, 2.12, { cast: false });

  /* ---------- rebuilt kitchen ---------- */
  box(3.25, .86, .6, cabinetMat, -3.8, .43, -3.42);
  box(.6, .86, 1.45, cabinetMat, -5.8, .43, -2.35);
  box(3.32, .06, .66, counterMat, -3.8, .89, -3.42);
  box(.66, .06, 1.48, counterMat, -5.8, .89, -2.35);
  box(.58, .05, .42, steel, -4.32, .93, -3.42, { cast: false });
  box(.5, .03, .34, ink, -4.32, .935, -3.42, { cast: false });
  cyl(.022, .022, .3, 8, steel, -4.3, 1.08, -3.58);
  cyl(.018, .018, .22, 8, steel, -4.22, 1.21, -3.5, { rx: M / 2 });
  box(.76, .04, .46, ink, -2.95, .935, -3.42, { cast: false });
  cyl(.14, .14, .025, 14, mat("#3c4042", { roughness: .4 }), -3.1, .96, -3.42, { cast: false });
  cyl(.12, .12, .025, 14, mat("#3c4042", { roughness: .4 }), -2.78, .96, -3.42, { cast: false });
  cyl(.17, .19, .2, 14, steel, -3.1, 1.06, -3.42);
  cyl(.19, .17, .04, 14, steel, -3.15, 1.19, -3.42);
  cyl(.025, .025, .12, 8, darkWood, -2.92, 1.15, -3.42);
  box(2.15, .6, .32, cabinetMat, -3.7, 1.95, -3.56);
  [[-4.42, "#caa66d"], [-3.72, "#caa66d"], [-3.02, "#caa66d"]].forEach(([x, c]) => {
    box(.62, .52, .03, mat(c, { roughness: .6 }), x, 1.95, -3.39);
    cyl(.022, .022, .05, 8, steel, x + .22, 1.95, -3.36, { rx: M / 2 });
  });
  plane(3.15, .46, kitchenTileMat, -3.8, 1.2, -3.71);
  cyl(.012, .012, 2.9, 6, steel, -4.85, 1.6, -3.65, { rz: M / 2 });
  [[-5.3, .32], [-4.85, .26], [-4.35, .3], [-3.85, .24]].forEach(([x, len]) => cyl(.02, .03, len, 6, steel, x, 1.45, -3.63));
  /* Window over the sink. */
  plane(1.55, .9, basic("#e6f2f5"), -4.32, 1.76, -3.71);
  box(1.68, .08, .09, timber, -4.32, 2.25, -3.68);
  box(1.68, .08, .09, timber, -4.32, 1.27, -3.68);
  box(.08, 1.06, .09, timber, -5.16, 1.76, -3.68);
  box(.08, 1.06, .09, timber, -3.48, 1.76, -3.68);
  box(.045, .9, .05, timber, -4.32, 1.76, -3.66, { cast: false });
  box(1.55, .045, .05, timber, -4.32, 1.76, -3.66, { cast: false });
  /* Fridge, shelf and small kitchen props. */
  box(.72, 1.68, .68, white, -1.62, .84, -3.35);
  box(.03, 1.56, .62, mat("#d9d6ce", { roughness: .5 }), -1.98, .84, -3.35, { cast: false });
  box(.05, .42, .05, steel, -1.93, 1.2, -3.02, { cast: false });
  box(.05, .34, .05, steel, -1.93, .62, -3.02, { cast: false });
  box(.5, .09, .3, counterMat, -5.8, 1.42, -2.4);
  cyl(.14, .15, .22, 12, white, -5.82, 1.58, -2.4);
  cyl(.15, .13, .04, 12, cream, -5.82, 1.71, -2.4);
  [1.05, 1.3].forEach((z, i) => cyl(.06, .075, .16 + i * .04, 10, i ? ceramic : mat("#b65d41", { roughness: .4 }), -5.82, 1.5 + i * .02, z));
  sphere(.15, mat("#5c6d4a", { roughness: .9 }), -5.82, .17, -1.78, { sy: .85, seg: 9 });
  cyl(.13, .11, .19, 10, mat("#b08b5e", { roughness: .8 }), -5.82, .095, -1.78);
  cyl(.012, .012, .5, 6, darkWood, -3.6, 2.42, -2.5);
  cyl(.12, .16, .2, 12, basic("#ffe7bd"), -3.6, 2.08, -2.5);

  /* ---------- compact rebuilt bath ---------- */
  rbox(1.18, .64, .86, .07, hinoki, -.38, .32, -3.04);
  box(1.04, .02, .72, waterMat, -.38, .653, -3.04, { cast: false });
  box(1.22, .06, .09, hinoki, -.38, .66, -2.59, { cast: false });
  box(1.22, .06, .09, hinoki, -.38, .66, -3.49, { cast: false });
  box(.09, .06, .86, hinoki, -0.97, .66, -3.04, { cast: false });
  box(.09, .06, .86, hinoki, .21, .66, -3.04, { cast: false });
  cyl(.08, .1, .05, 10, darkWood, -.38, .675, -3.04, { cast: false });
  cyl(.2, .22, .25, 12, hinoki, .48, .125, -2.35);
  cyl(.13, .15, .19, 10, hinoki, .62, .095, -3.25);
  cyl(.022, .022, .34, 8, steel, .78, .95, -2.1);
  cyl(.022, .022, .2, 8, steel, .68, 1.11, -2.1, { rz: M / 2 });
  plane(.58, .72, basic("#c9d7db"), .35, 1.48, -3.7);
  box(.66, .05, .07, timber, .35, 1.87, -3.68, { cast: false });
  box(.06, .8, .07, timber, .04, 1.48, -3.68, { cast: false });
  box(.06, .8, .07, timber, .66, 1.48, -3.68, { cast: false });
  box(.38, .06, .24, counterMat, .32, 1.1, -3.52);
  [[.22, "#7a9b8a"], [.36, "#d7c7a7"]].forEach(([x, c]) => cyl(.04, .055, .17, 8, mat(c, { roughness: .45 }), x, 1.21, -3.5));
  plane(.95, .42, basic("#dcecef"), -.3, 2.0, -3.71);
  box(1.05, .06, .08, timber, -.3, 2.24, -3.68, { cast: false });
  box(1.05, .06, .08, timber, -.3, 1.76, -3.68, { cast: false });
  box(.45, .05, .34, counterMat, -.28, .92, -2.02, { cast: false });
  box(.06, .86, .3, timber, -.56, .43, -2.02, { cast: false });
  box(.06, .86, .3, timber, 0, .43, -2.02, { cast: false });

  /* ---------- lights, steam and gentle motion ---------- */
  const hearthLight = light.point("#ffb26e", .74, -2.9, 1.62, 1.35, { distance: 8, decay: 1.3 });
  const zashikiLight = light.point("#ffd39a", .6, 3.4, 2.08, .5, { distance: 9, decay: 1.3 });
  const kitchenLight = light.point("#ffe2bd", .52, -3.8, 2.2, -2.45, { distance: 6.5, decay: 1.3 });
  const bathLight = light.point("#e6f2ff", .34, -.1, 2.2, -2.76, { distance: 4.5, decay: 1.3 });
  const steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 5; i++) {
      const m = sphere(.08, basic("#fff4e0", { transparent: true, opacity: .1 }), -2.9, .8, 1.35, { seg: 8, cast: false, receive: false });
      steam.push({ m, ph: i / 5 });
    }
  }
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    hearthLight.intensity = .74 + Math.sin(t * 5.6) * .045 + Math.sin(t * 2.3) * .025;
    embers.forEach((e, i) => e.scale.setScalar(1 + Math.sin(t * 3.8 + i * 1.7) * .07));
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i];
      const p = ((t * .2 + s.ph) % 1 + 1) % 1;
      s.m.position.set(-2.9 + Math.sin(p * 6.283 + i * 1.4) * .07 + p * .1, .78 + p * .78, 1.35 + Math.cos(p * 5.2 + i) * .06);
      const sc = .5 + p * 1.25;
      s.m.scale.set(sc, sc, sc);
      s.m.material.opacity = Math.sin(p * Math.PI) * .14;
    }
    waterTex.offset.x = (waterTex.offset.x + dt * .012) % 1;
    waterTex.offset.y = (waterTex.offset.y + dt * .004) % 1;
    for (let i = 0; i < mapleLeaves.length; i++) {
      const l = mapleLeaves[i];
      l.m.rotation.z = l.rz + Math.sin(t * .72 + l.ph) * .045;
      l.m.rotation.x = l.rx + Math.cos(t * .58 + l.ph) * .03;
    }
  });

  return {
    fov: 62,
    shots: [
      {
        key: "Garden", title: "A tiled minka in the hills of Takahashi",
        text: "This sample tiled minka sits in the hills of Takahashi, with a deep tiled roof, plaster walls and a planted garden.",
        eye: V(9.2, 1.82, 11.0), look: V(.2, 1.75, 1.8), hold: 3.4
      },
      {
        key: "Engawa", title: "Engawa and the open garden",
        text: "Wide shoji panels slide back from this sample engawa, framing the garden and the maple tree beyond the deck.",
        eye: V(2.4, 1.72, 7.2), look: V(2.0, 1.3, 3.6), hold: 3.0, travel: 4.6,
        via: [V(5.2, 1.76, 9.2), V(3.4, 1.73, 8.0)]
      },
      {
        key: "Zashiki", title: "The wide formal tatami room",
        text: "This wide formal tatami room centres on a low table and tea set beside the tokonoma alcove and garden screens.",
        eye: V(5.15, 1.66, 2.9), look: V(2.6, .95, -1.4), hold: 3.1, travel: 4.8,
        via: [V(2.85, 1.69, 5.15), V(2.65, 1.66, 3.92), V(3.25, 1.65, 2.55), V(4.3, 1.65, 2.6)]
      },
      {
        key: "Living", title: "Everyday living around the hearth",
        text: "An irori-style hearth with an iron kettle warms the everyday living room beside a tansu chest and low benches.",
        eye: V(.45, 1.62, 2.75), look: V(-3.2, .75, 1.1), hold: 3.0, travel: 4.6,
        via: [V(4.5, 1.65, 1.55), V(3.1, 1.64, 1.25), V(1.7, 1.63, .65), V(1.15, 1.62, .55), V(.75, 1.62, 1.5)]
      },
      {
        key: "Kitchen", title: "A rebuilt kitchen in the old frame",
        text: "The sample kitchen pairs a rebuilt sink and cooktop with timber cabinets and a bright window over the counter.",
        eye: V(-2.55, 1.62, -.95), look: V(-4.15, 1.05, -3.2), hold: 3.0, travel: 4.6,
        via: [V(.1, 1.62, 2.2), V(-.9, 1.62, 1.7), V(-1.75, 1.62, .8), V(-2.15, 1.62, -.1)]
      },
      {
        key: "Bath", title: "A compact bath behind a sliding door",
        text: "A rebuilt bath holds a wooden soaking tub, a tiled floor and a small high window beside the everyday rooms.",
        eye: V(-.15, 1.58, -.95), look: V(-.25, .82, -3.05), hold: 3.0, travel: 4.4
      }
    ]
  };
};
