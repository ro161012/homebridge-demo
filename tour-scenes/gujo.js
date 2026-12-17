/* Gujo, Gifu — sample thatched riverside minka (124 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["gujo"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, hills and daylight ---------- */
  sky("#8db8d7", "#d5e5e1", "#edf0da", { fog: "#d8e5de", fogNear: 26, fogFar: 112 });
  light.hemi("#d6e9f4", "#65784f", 0.56);
  light.dir("#fff0cd", 2.05, -8.5, 10, 9.5, { tx: 0, ty: 0.5, tz: 0, size: 17, map: 1024 });
  const hillMat = mat("#5d7d63", { roughness: .97 });
  sphere(22, hillMat, -18, 3.4, 40, { sx: 1.2, sy: .44, sz: .8, seg: 20, cast: false, receive: false });
  sphere(24, mat("#66856a", { roughness: .97 }), 8, 4.2, 46, { sx: 1.3, sy: .4, sz: .82, seg: 20, cast: false, receive: false });
  sphere(21, mat("#55745d", { roughness: .97 }), 30, 3.0, 38, { sx: 1.1, sy: .38, sz: .76, seg: 20, cast: false, receive: false });

  /* ---------- materials ---------- */
  const extPlaster = mat("#f0e8d8", { map: textures.plaster({ base: "#f0e8d8", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const inPlaster = mat("#ede4d2", { map: textures.plaster({ base: "#ede4d2", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const darkWood = mat("#4c3626", { map: textures.wood({ base: "#4c3626", dark: "#2c1d13", light: "#674d39", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#8b6244", { map: textures.wood({ base: "#8b6244", dark: "#64462f", light: "#a67c5a", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const floorWood = mat("#b4895c", { map: textures.wood({ base: "#b4895c", dark: "#87623e", light: "#cfa475", planks: 7, rx: 4, ry: 3, seed: 4 }), roughness: .72 });
  const engawaWood = mat("#c19a6a", { map: textures.wood({ base: "#c19a6a", dark: "#98744c", light: "#d9b787", planks: 8, rx: 3, ry: 2, seed: 9 }), roughness: .7 });
  const ceilingMat = mat("#a98a67", { map: textures.wood({ base: "#a98a67", dark: "#7d6246", light: "#c2a17b", planks: 8, rx: 5, ry: 4 }), roughness: .86 });
  const thatchMat = mat("#b18c58", { map: textures.thatch({ base: "#b18c58", dark: "#735834", light: "#c9a872", rx: 6, ry: 3 }), roughness: .96 });
  const ridgeMat = mat("#6b5638", { map: textures.thatch({ base: "#6b5638", dark: "#4b3a25", light: "#8a7250", rx: 2, ry: 2 }), roughness: .96 });
  const stoneMat = mat("#8e8c82", { map: textures.stone({ base: "#8e8c82", dark: "#5f5e57", light: "#aeaa9e", rx: 2, ry: 2 }), roughness: .92 });
  const embankMat = mat("#77796f", { map: textures.stone({ base: "#77796f", dark: "#4e5149", light: "#9c9d90", rx: 4, ry: 1 }), roughness: .95 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7c955e", dark: "#566f43", light: "#9bb47b", rx: 24, ry: 18, seed: 11 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b7b09f", dark: "#8f897a", light: "#d3cdbe", rx: 5, ry: 1 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b3ac7c", dark: "#777450", rx: 3, ry: 2 }), roughness: .95 });
  const tileTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#d4cab2"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#a3967b"; g.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? "rgba(90,76,54,.08)" : "rgba(255,252,240,.08)"; g.fillRect((i * 17) % w, (i * 29) % h, 2, 2); }
  }, { rx: 4, ry: 3 });
  const kitchenTileMat = mat("#ffffff", { map: tileTex, roughness: .72 });
  const bathTileMat = mat("#ffffff", { map: tileTex, roughness: .58 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5a4231" }), emissive: "#fff0d2", emissiveIntensity: .16, roughness: .9, side: "double" });
  const glassMat = mat("#cfe0e4", { transparent: true, opacity: .32, roughness: .15, side: "double", depthWrite: false });
  const frostedMat = mat("#e8f2f1", { transparent: true, opacity: .72, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .3, side: "double" });
  const whiteMat = mat("#f2efe7", { roughness: .55 });
  const inkMat = mat("#2e3032", { roughness: .55, metalness: .2 });
  const ironMat = mat("#303235", { roughness: .42, metalness: .55 });
  const metalMat = mat("#9aa3a6", { roughness: .32, metalness: .62 });
  const ceramicMat = mat("#3b4c45", { roughness: .35 });
  const tubWood = mat("#a77e54", { map: textures.wood({ base: "#a77e54", dark: "#7f5c3b", light: "#c29a6f", planks: 6, rx: 2, ry: 1, seed: 15 }), roughness: .66 });
  const bambooMat = mat("#b69c62", { map: textures.wood({ base: "#b69c62", dark: "#8d7545", light: "#cfb57c", planks: 3, rx: 1, ry: 2 }), roughness: .8 });
  const foliageMats = [
    mat("#4d7a4c", { roughness: .95 }), mat("#5f8c56", { roughness: .95 }),
    mat("#3d684a", { roughness: .95 }), mat("#749b60", { roughness: .95 })
  ];
  const mapleMats = [mat("#b44b33", { roughness: .93 }), mat("#c86b3d", { roughness: .93 }), mat("#8f3c2b", { roughness: .93 })];

  /* ---------- ground, clear-water channel and bridge ---------- */
  plane(38, 16.6, grassMat, 0, -0.18, -3.0, { rx: -Math.PI / 2, cast: false });
  plane(38, 12.4, grassMat, 0, -0.18, 13.6, { rx: -Math.PI / 2, cast: false });
  plane(16, 0.72, gravelMat, 0, -0.166, 4.66, { rx: -Math.PI / 2, cast: false });
  /* channel bed, transparent water, stone embankments */
  const bedMat = mat("#6b847c", { map: textures.gravel({ base: "#73897e", dark: "#4f645d", light: "#93a79b", rx: 8, ry: 2, seed: 6 }), roughness: .9 });
  plane(38, 2.18, bedMat, 0, -0.62, 6.3, { rx: -Math.PI / 2, cast: false });
  const waterTex = textures.water({ base: "#3f7c78", light: "#a7d3c8", dark: "#244c4f", rx: 5, ry: 2, seed: 4 });
  const waterMat = mat("#a5c8c0", { map: waterTex, roughness: .16, metalness: .12, transparent: true, opacity: .82, depthWrite: false });
  plane(38, 2.18, waterMat, 0, -0.30, 6.3, { rx: -Math.PI / 2, cast: false, receive: false });
  box(38, .4, .26, embankMat, 0, -.38, 5.21, { cast: false });
  box(38, .4, .26, embankMat, 0, -.38, 7.39, { cast: false });
  box(38, .07, .34, stoneMat, 0, -.15, 5.2, { cast: false });
  box(38, .07, .34, stoneMat, 0, -.15, 7.4, { cast: false });
  /* pebbles in the channel */
  [[-9.2, 6.5, .22], [-6.4, 6.0, .16], [-3.8, 6.6, .26], [-1.2, 5.9, .18], [1.8, 6.7, .2], [3.9, 6.1, .24], [6.2, 6.6, .17], [8.8, 6.0, .23]].forEach(([x, z, r], i) => {
    sphere(r, i % 2 ? stoneMat : embankMat, x, -.56 + r * .3, z, { sy: .55, seg: 9, cast: false, receive: false });
  });
  /* koi in the clear water */
  const koiMats = [mat("#d96a2c", { roughness: .55 }), mat("#f0e8d8", { roughness: .55 }), mat("#e09a3a", { roughness: .55 }), mat("#c94b2e", { roughness: .55 })];
  const koi = [];
  [[-3.6, 6.1, .75, 0], [-1.4, 6.7, .9, 1], [1.6, 6.0, .65, 2], [3.4, 6.8, .8, 3], [5.7, 6.2, .7, 0]].forEach(([x, z, sp, mi], i) => {
    const m = sphere(.13, koiMats[mi], x, -.43, z, { sx: 1.7, sy: .34, sz: .58, seg: 10, cast: false, receive: false });
    koi.push({ m, x, z, sp, ph: i * 1.7, dir: i % 2 ? -1 : 1 });
  });
  /* wooden footbridge crossing the channel */
  box(1.2, .12, 2.38, engawaWood, .55, -.02, 6.3);
  [-0.05, 1.15].forEach(x => box(.1, .16, 2.5, darkWood, x, -.12, 6.3));
  [[-0.05, 5.22], [1.15, 5.22], [-0.05, 7.38], [1.15, 7.38]].forEach(([x, z]) => {
    box(.11, .95, .11, darkWood, x, .28, z);
    box(.08, .75, .08, midWood, x, .8, z);
  });
  [-0.05, 1.15].forEach(x => box(.07, .07, 2.2, midWood, x, .64, 6.3));
  [[5.36, 7.24], [5.88, 7.24], [6.4, 7.24], [6.92, 7.24], [5.36, 5.36], [5.88, 5.36], [6.4, 5.36], [6.92, 5.36]].forEach(([z, x]) => {
    box(.44, .035, 1.24, midWood, .55, .05, z, { cast: false });
  });

  /* ---------- garden: path, fence, lantern, maple, trees ---------- */
  [[.55, 3.95, .4], [.5, 4.38, .34], [.62, 4.82, .36], [.55, 5.02, .3], [.55, 7.6, .34], [.42, 8.0, .36], [.66, 8.42, .34], [.48, 8.84, .38], [.3, 9.25, .32], [.56, 9.65, .36], [.8, 10.05, .32], [1.05, 10.42, .34]].forEach(([x, z, r]) => cyl(r, r, .06, 9, stoneMat, x, -.155, z, { cast: false }));
  /* low timber rail along the near bank, open at the bridge */
  [[-10.2, .35], [-7.2, .35], [-4.2, .35], [-1.2, .35], [2.25, .35], [5.2, .35], [8.2, .35], [10.8, .35]].forEach(([x]) => box(.12, .62, .12, darkWood, x, -.02, 5.14));
  box(4.4, .07, .09, midWood, -8.7, .24, 5.14);
  box(4.4, .07, .09, midWood, -2.7, .24, 5.14);
  box(3.6, .07, .09, midWood, 3.85, .24, 5.14);
  box(3.6, .07, .09, midWood, 9.6, .24, 5.14);
  /* stone lantern near the path */
  {
    const lx = 2.9, lz = 4.55;
    box(.46, .14, .46, stoneMat, lx, -.11, lz);
    cyl(.11, .14, .72, 8, stoneMat, lx, .34, lz);
    box(.42, .34, .42, stoneMat, lx, .86, lz);
    box(.46, .07, .46, mat("#5b5851", { roughness: .9 }), lx, 1.06, lz);
    cyl(0, .34, .26, 4, stoneMat, lx, 1.22, lz, { ry: Math.PI / 4 });
    sphere(.06, mat("#605b50", { roughness: .9 }), lx, 1.39, lz);
    box(.15, .18, .15, basic("#ffe5ac", { transparent: true, opacity: .8 }), lx, .86, lz, { cast: false });
  }
  function shrub(x, z, r, tone, sy) {
    return { m: sphere(r, foliageMats[tone % 4], x, -.18 + r * (sy || .72), z, { sx: 1.15, sy: sy || .72, sz: 1.0, seg: 9, cast: false }), ph: x * .7 + z * .4, amp: .02 + (tone % 3) * .01 };
  }
  const sway = [];
  [[-4.7, 4.15, .5, 0], [-3.75, 4.32, .38, 1], [-2.5, 4.08, .32, 2], [1.95, 4.1, .33, 1], [4.45, 4.25, .42, 0], [5.0, 4.55, .3, 2], [-5.8, 3.95, .55, 3], [6.1, 4.35, .4, 1]].forEach(([x, z, r, t]) => {
    const s = shrub(x, z, r, t, .75); sway.push(s);
  });
  /* red maple by the water */
  {
    const tx = -4.15, tz = 4.32;
    cyl(.1, .16, 2.0, 8, darkWood, tx, .72, tz);
    [[-.45, 2.05, .25, -.45], [.42, 2.15, -.2, .4], [.05, 2.45, .08, .08]].forEach(([dx, y, dz, rz]) => cyl(.04, .07, 1.25, 6, darkWood, tx + dx * .7, y, tz + dz, { rz }));
    [[tx - .65, 2.62, tz - .1, .72, 0], [tx + .48, 2.72, tz + .22, .58, 1], [tx - .08, 3.02, tz, .62, 2], [tx + .85, 2.4, tz + .35, .42, 1]].forEach(([x, y, z, r, mi], i) => {
      sway.push({ m: sphere(r, mapleMats[mi], x, y, z, { sx: 1.1, sy: .74, sz: 1.0, seg: 10, cast: true }), ph: i * 1.3, amp: .026 });
    });
  }
  /* garden trees, reeds and far-bank cedars */
  function cedar(x, z, h, tone) {
    cyl(.1, .14, h * .46, 7, darkWood, x, -.18 + h * .23, z, { cast: false, receive: false });
    const m = foliageMats[tone % 4];
    for (let k = 0; k < 4; k++) {
      cyl(0, h * .18 * (1 - k * .2), h * .28, 9, m, x + (k % 2 ? .05 : -.04), -.18 + h * (.42 + k * .16), z, { cast: false, receive: false });
    }
    cyl(.02, h * .04, h * .14, 8, m, x, -.18 + h * .9, z, { cast: false, receive: false });
  }
  [[-8.2, 10.8, 5.4, 0], [-5.4, 12.2, 4.9, 1], [-2.6, 10.2, 5.8, 2], [2.6, 12.0, 5.2, 0], [6.2, 13.2, 5.5, 1], [-11.2, 9.6, 4.6, 2], [11.5, 11.0, 4.8, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  [[4.6, 5.35], [5.1, 5.45], [4.95, 5.75], [-6.3, 7.25], [-6.9, 7.35], [-2.0, 7.3]].forEach(([bx, bz], ci) => {
    for (let k = 0; k < 4; k++) {
      const hh = .7 + ((k * 7 + ci) % 5) * .12;
      const reed = cyl(.012, .022, hh, 5, foliageMats[2], bx + (k - 1.5) * .08, -.18 + hh / 2, bz + (k % 2) * .06, { rz: (k - 1.5) * .07, cast: false });
      sway.push({ m: reed, rx0: reed.rotation.x, rz0: reed.rotation.z, ph: bx * .6 + k * .8, amp: .03, reed: true });
    }
  });

  /* ---------- house shell ---------- */
  const X = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const Z = (z0, z1, x, y0, y1, t, m) => box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2);
  box(10.9, .2, 6.1, stoneMat, 0, -.1, -.6);
  /* exterior walls */
  X(-5.4, 5.4, -3.6, 0, 2.75, .14, extPlaster);
  Z(-3.6, 2.4, -5.4, 0, 2.75, .14, extPlaster);
  Z(-3.6, 2.4, 5.4, 0, 2.75, .14, extPlaster);
  X(-5.4, -4.8, 2.4, 0, 2.75, .14, extPlaster);
  X(-4.8, 0.8, 2.4, 2.25, 2.75, .14, extPlaster);
  X(0.8, 1.3, 2.4, 0, 2.75, .14, inPlaster);
  X(1.3, 4.7, 2.4, 2.25, 2.75, .14, extPlaster);
  X(4.7, 5.4, 2.4, 0, 2.75, .14, extPlaster);
  /* upper wall strips closing the gap between wall tops and thatch */
  box(10.66, 1.0, .12, extPlaster, 0, 3.18, 2.34);
  box(10.66, .72, .12, extPlaster, 0, 3.04, -3.54);
  /* lower timber siding on three sides */
  box(.03, .72, 5.9, darkWood, -5.48, .36, -.6);
  box(.03, .72, 5.9, darkWood, 5.48, .36, -.6);
  box(10.7, .72, .03, darkWood, 0, .36, -3.68);
  box(1.0, .72, .03, darkWood, -5.1, .36, 2.48);
  box(.65, .72, .03, darkWood, 5.05, .36, 2.48);
  /* exterior plaster gable ends */
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.0, 0); gableShape.lineTo(3.0, 0); gableShape.lineTo(0, 2.2); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#f0e8d8", { side: "double", map: textures.plaster({ base: "#f0e8d8", seed: 7 }) });
  [-5.33, 5.33].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat); g.position.set(x, 2.72, -.6); g.rotation.y = Math.PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
  });
  /* dark timber posts, sills and beams */
  [[-5.33, -3.53], [5.33, -3.53], [-5.33, 2.33], [5.33, 2.33], [-4.8, 2.33], [.8, 2.33], [1.3, 2.33], [4.7, 2.33], [1.15, -3.53], [1.15, 2.33], [-3.45, -1.75]].forEach(([x, z]) => box(.17, 2.75, .17, darkWood, x, 1.375, z));
  box(10.96, .18, .16, darkWood, 0, 2.66, 2.33);
  box(10.96, .18, .16, darkWood, 0, 2.66, -3.53);
  box(.16, .18, 6.0, darkWood, -5.33, 2.66, -.6);
  box(.16, .18, 6.0, darkWood, 5.33, 2.66, -.6);
  /* thatched roof: steep front slope over the engawa, shorter back slope */
  box(11.9, .34, 5.66, thatchMat, 0, 4.0, 2.0, { rx: .400 });
  box(11.9, .34, 4.58, thatchMat, 0, 4.0, -2.6, { rx: -.503 });
  cyl(.24, .24, 12.0, 10, ridgeMat, 0, 5.22, -.6, { rz: Math.PI / 2 });
  [[-4.7, 0], [-2.35, 0], [0, 0], [2.35, 0], [4.7, 0], [-5.85, 0], [5.85, 0]].forEach(([rx]) => box(.16, .1, 1.25, darkWood, rx, 5.23, -.6));
  [-5.72, -4.4, 4.4, 5.72].forEach(x => {
    box(.075, .95, .075, darkWood, x, 5.5, -.6, { rx: .62 });
    box(.075, .95, .075, darkWood, x, 5.5, -.6, { rx: -.62 });
  });
  /* bamboo poles laid across the thatch */
  [[1.0, 4.66], [2.9, 3.86]].forEach(([z, y]) => box(11.95, .06, .075, bambooMat, 0, y, z, { rx: .400 }));
  [[-1.65, 4.7], [-3.75, 3.55]].forEach(([z, y]) => box(11.95, .06, .075, bambooMat, 0, y, z, { rx: -.503 }));
  box(11.95, .16, .2, thatchMat, 0, 2.88, 4.55, { rx: .400 });
  box(11.95, .16, .2, thatchMat, 0, 2.88, -4.55, { rx: -.503 });
  [[-5.43, 2.0, 5.8, .4], [5.43, 2.0, 5.8, .4], [-5.43, -2.6, 4.7, -.503], [5.43, -2.6, 4.7, -.503]].forEach(([x, z, d, rx]) => box(.14, .2, d, darkWood, x, 4.02, z, { rx }));

  /* exterior windows and front shoji */
  plane(1.0, 1.0, shojiMat, -5.32, 1.6, -.3, { ry: Math.PI / 2 });
  box(.08, .07, 1.16, darkWood, -5.31, 2.12, -.3);
  box(.08, .07, 1.16, darkWood, -5.31, 1.08, -.3);
  plane(1.3, .72, glassMat, 2.55, 1.82, -3.52);
  box(1.46, .07, .1, darkWood, 2.55, 2.2, -3.5);
  box(1.46, .07, .1, darkWood, 2.55, 1.44, -3.5);
  box(.06, .78, .1, darkWood, 2.55, 1.82, -3.5);
  plane(.66, .56, frostedMat, -4.55, 1.76, -3.52);
  box(.82, .07, .1, darkWood, -4.55, 2.07, -3.5);
  box(.82, .07, .1, darkWood, -4.55, 1.45, -3.5);
  plane(.95, .72, glassMat, 5.32, 1.78, -1.75, { ry: -Math.PI / 2 });
  plane(1.6, 1.15, shojiMat, 5.32, 1.48, 1.35, { ry: -Math.PI / 2 });
  box(.08, .07, 1.78, darkWood, 5.31, 2.09, 1.35);
  box(.08, .07, 1.78, darkWood, 5.31, .88, 1.35);
  /* tatami-room shoji, slid open to let in the channel view */
  [1.78, 2.68].forEach(x => {
    plane(.9, 2.06, shojiMat, x, 1.09, 2.31);
    box(.96, .07, .06, darkWood, x, 2.12, 2.3);
    box(.96, .07, .06, darkWood, x, .08, 2.3);
    box(.06, 2.06, .06, darkWood, x - .45, 1.09, 2.3);
    box(.06, 2.06, .06, darkWood, x + .45, 1.09, 2.3);
  });
  box(2.08, .08, .1, darkWood, 2.23, 2.16, 2.29);

  /* ---------- engawa ---------- */
  box(10.7, .12, 1.46, engawaWood, 0, .02, 3.1);
  box(10.7, .3, .12, stoneMat, 0, -.15, 2.48, { cast: false });
  [-5.05, -1.75, 1.65, 5.05].forEach(x => {
    cyl(.075, .085, 2.56, 8, darkWood, x, 1.3, 3.72);
    box(.3, .12, .3, stoneMat, x, -.1, 3.72, { cast: false });
  });
  box(10.8, .16, .15, darkWood, 0, 2.63, 3.7);
  box(10.6, .13, .11, darkWood, 0, 2.4, 2.58);
  /* low rail, open at the steps */
  [-5.05, -3.5, -1.9, -.2, 1.35, 3.1, 5.05].forEach(x => box(.09, .62, .09, darkWood, x, .38, 3.74));
  box(4.85, .075, .09, midWood, -2.62, .66, 3.74);
  box(3.65, .075, .09, midWood, 3.2, .66, 3.74);
  box(.3, .1, .2, darkWood, -4.2, .34, 3.15);
  /* rolled bamboo blind and potted plant */
  cyl(.085, .085, 3.4, 10, bambooMat, -2.05, 2.34, 2.56, { rz: Math.PI / 2 });
  cyl(.19, .15, .34, 12, mat("#8d6c52", { roughness: .8 }), 4.35, .24, 2.78);
  sway.push({ m: sphere(.36, foliageMats[1], 4.35, .68, 2.78, { sy: .9, seg: 9 }), ph: 1.2, amp: .025 });
  box(.92, .08, .38, midWood, -4.15, .49, 3.06);
  [-4.5, -3.8].forEach(x => box(.07, .35, .32, darkWood, x, .3, 3.06));
  cyl(.085, .105, .13, 12, ceramicMat, -4.25, .6, 3.06);
  cyl(.035, .035, .045, 10, whiteMat, -3.95, .56, 3.06);
  cyl(.035, .035, .045, 10, whiteMat, -3.8, .56, 3.02);

  /* ---------- interior partitions, floors, ceiling ---------- */
  plane(10.66, 5.88, floorWood, 0, .004, -.6, { rx: -Math.PI / 2 });
  plane(4.02, 2.15, tatamiMat, 3.24, .014, 1.23, { rx: -Math.PI / 2 });
  plane(4.02, 3.35, kitchenTileMat, 3.24, .014, -1.62, { rx: -Math.PI / 2 });
  plane(1.8, 1.64, bathTileMat, -4.38, .014, -2.67, { rx: -Math.PI / 2 });
  box(10.66, .06, 5.88, ceilingMat, 0, 2.72, -.6);
  /* living / kitchen and living / tatami partition */
  Z(-3.6, -2.95, 1.15, 0, 2.75, .12, inPlaster);
  Z(-2.95, -1.75, 1.15, 2.05, 2.75, .12, inPlaster);
  Z(-1.75, 0.05, 1.15, 0, 2.75, .12, inPlaster);
  Z(0.05, 0.8, 1.15, 0, 2.75, .12, inPlaster);
  Z(0.8, 1.9, 1.15, 2.05, 2.75, .12, inPlaster);
  Z(1.9, 2.4, 1.15, 0, 2.75, .12, inPlaster);
  /* kitchen / tatami partition */
  X(1.15, 2.0, 0.05, 0, 2.75, .12, inPlaster);
  X(2.0, 3.1, 0.05, 2.05, 2.75, .12, inPlaster);
  X(3.1, 5.4, 0.05, 0, 2.75, .12, inPlaster);
  /* bath enclosure in the back-left corner */
  Z(-3.6, -2.9, -3.45, 0, 2.4, .12, inPlaster);
  Z(-2.9, -2.0, -3.45, 2.0, 2.4, .12, inPlaster);
  Z(-2.0, -1.75, -3.45, 0, 2.4, .12, inPlaster);
  X(-5.4, -3.45, -1.75, 0, 2.4, .12, inPlaster);
  /* dark timber doorway posts and interior beams */
  [[-2.95, 1.15], [-1.75, 1.15], [.8, 1.15], [1.9, 1.15], [2.0, .05], [3.1, .05], [-2.9, -3.45], [-2.0, -3.45]].forEach(([z, x]) => box(.16, 2.16, .16, darkWood, x, 1.08, z));
  box(6.4, .16, .16, darkWood, -2.1, 2.6, -1.15);
  box(6.4, .16, .16, darkWood, -2.1, 2.6, .15);
  box(6.4, .16, .16, darkWood, -2.1, 2.6, 1.55);
  box(4.1, .15, .15, darkWood, 3.25, 2.6, -1.65);
  box(4.1, .15, .15, darkWood, 3.25, 2.6, 1.3);
  /* open sliding doors parked by the doorways */
  plane(.92, 2.0, shojiMat, 1.22, 1.06, -1.55, { ry: Math.PI / 2 });
  box(.05, 2.06, .98, darkWood, 1.2, 1.08, -1.55);
  plane(.9, 2.0, shojiMat, 1.22, 1.06, 1.2, { ry: Math.PI / 2 });
  box(.05, 2.06, .96, darkWood, 1.2, 1.08, 1.2);
  plane(.86, 1.95, shojiMat, -3.36, 1.03, -2.42, { ry: Math.PI / 2 });

  /* ---------- living room: irori, tansu and furniture ---------- */
  box(1.56, .09, 1.56, stoneMat, -1.9, .045, .45);
  box(1.2, .07, 1.2, mat("#6f6b62", { map: textures.plaster({ photo: false, base: "#6f6b62", rx: 1, ry: 1, seed: 3 }), roughness: .96 }), -1.9, .105, .45);
  [[-1.9, .16, .45 - .72, 1.62, .14], [-1.9, .16, .45 + .72, 1.62, .14], [-1.9 - .72, .16, .45, .14, 1.3], [-1.9 + .72, .16, .45, .14, 1.3]].forEach(([x, y, z, w, d]) => box(w, .12, d, midWood, x, y + .04, z));
  box(.82, .05, .82, mat("#9b9488", { roughness: .95 }), -1.9, .15, .45);
  const flameMat = basic("#ff9d3d", { transparent: true, opacity: .82, side: "double" });
  const flames = [
    cyl(0, .065, .26, 6, flameMat, -2.02, .32, .45),
    cyl(0, .08, .32, 6, flameMat, -1.9, .35, .43),
    cyl(0, .055, .22, 6, flameMat, -1.77, .3, .5)
  ];
  [[-1.97, .2, .4], [-1.84, .2, .5], [-1.9, .2, .36]].forEach(([x, y, z]) => sphere(.05, basic("#ff7a2f", { transparent: true, opacity: .8 }), x, y, z, { sy: .5, seg: 8, cast: false }));
  cyl(.16, .19, .2, 16, ironMat, -1.9, .44, .45);
  cyl(.135, .135, .04, 14, ironMat, -1.9, .56, .45);
  cyl(.028, .04, .2, 8, ironMat, -1.71, .49, .45, { rz: -.82 });
  box(.34, .035, .035, ironMat, -1.9, .64, .45);
  cyl(.02, .02, 1.86, 8, darkWood, -1.9, 1.6, .45);
  cyl(.025, .025, .92, 8, bambooMat, -1.9, 1.24, .45, { rz: Math.PI / 2 });
  box(.04, .56, .04, inkMat, -1.9, .92, .45);
  /* tansu chest, low reading table and floor cushions */
  box(.5, .92, 1.34, midWood, -4.94, .48, -.72);
  [-.28, 0, .28].forEach((dz, i) => {
    box(.04, .24, 1.16, darkWood, -4.67, .26 + i * .28, -.72);
    cyl(.028, .028, .035, 8, ironMat, -4.64, .26 + i * .28, -.72, { rz: Math.PI / 2 });
  });
  box(.8, .06, .52, darkWood, -3.7, .3, 1.45);
  [[-4.02, 1.22], [-3.38, 1.22], [-4.02, 1.68], [-3.38, 1.68]].forEach(([x, z]) => box(.06, .3, .06, darkWood, x, .15, z));
  cyl(.09, .11, .1, 12, ceramicMat, -3.8, .38, 1.45);
  cyl(.03, .035, .05, 8, whiteMat, -3.55, .35, 1.48);
  const cushionMats = [mat("#3f4f68", { map: textures.fabric({ photo: false, base: "#3f4f68", dark: "#2c394e", light: "#546682", rx: 2, ry: 2 }), roughness: .93 }), mat("#b18a4c", { map: textures.fabric({ photo: false, base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 2, ry: 2 }), roughness: .93 })];
  [[-3.02, .12, .18, 0, 31], [-2.92, .12, .82, 0, -18], [-.82, .12, .12, 1, 12], [-.86, .12, .88, 1, -24]].forEach(([x, y, z, mi, ry]) => rbox(.56, .08, .56, .035, cushionMats[mi], x, y, z, { ry: ry * Math.PI / 180 }));
  /* hanging paper lamp */
  cyl(.012, .012, .55, 6, darkWood, -.4, 2.42, 1.25);
  cyl(.16, .25, .22, 16, mat("#fff0d2", { roughness: .8, emissive: "#ffdfa8", emissiveIntensity: .55, side: "double" }), -.4, 2.12, 1.25);

  /* ---------- kitchen ---------- */
  box(3.62, .82, .6, mat("#6d7b68", { map: textures.wood({ base: "#6d7b68", dark: "#4e5a4a", light: "#87957e", planks: 4, rx: 2, ry: 1 }), roughness: .8 }), 3.24, .41, -3.24);
  box(3.72, .08, .68, mat("#d4cdbe", { map: textures.stone({ photo: false, base: "#d4cdbe", dark: "#b4ad9f", light: "#e7e1d4", rx: 2, ry: 1 }), roughness: .62 }), 3.24, .86, -3.22);
  box(.58, .05, .4, metalMat, 2.3, .905, -3.18);
  box(.42, .02, .28, inkMat, 2.3, .88, -3.18);
  cyl(.022, .022, .3, 8, metalMat, 2.3, 1.06, -3.44);
  box(.035, .035, .2, metalMat, 2.3, 1.2, -3.34);
  box(.62, .035, .46, inkMat, 4.15, .916, -3.18);
  [3.98, 4.32].forEach(x => cyl(.105, .105, .025, 12, ironMat, x, .95, -3.18));
  cyl(.15, .14, .18, 14, metalMat, 4.15, 1.0, -3.16);
  cyl(.13, .13, .03, 14, metalMat, 4.15, 1.1, -3.16);
  [[1.7, .7], [2.6, .7], [3.5, .7], [4.4, .7]].forEach(([x, w]) => {
    box(w, .68, .04, midWood, x + .15, .44, -2.93);
    box(.12, .03, .03, metalMat, x + .15, .6, -2.9);
  });
  box(1.42, .05, .25, midWood, 4.58, 1.62, -3.38);
  [4.05, 4.38, 4.72, 5.02].forEach((x, i) => cyl(.06, .07, .16 + (i % 2) * .06, 10, i % 2 ? ceramicMat : whiteMat, x, 1.75 + (i % 2) * .03, -3.38));
  box(.62, 1.48, .6, whiteMat, 4.98, .74, -2.2);
  box(.6, .76, .03, mat("#e6e4de", { roughness: .5 }), 4.98, 1.1, -1.89);
  box(.03, .26, .05, metalMat, 4.7, 1.18, -1.87);
  cyl(.012, .012, .5, 6, darkWood, 3.25, 2.42, -1.55);
  cyl(.17, .25, .2, 16, mat("#eff0e4", { roughness: .7, emissive: "#ffe9c0", emissiveIntensity: .3, side: "double" }), 3.25, 2.14, -1.55);
  /* prep table and cutting board */
  box(1.1, .06, .55, midWood, 2.2, .86, -2.2);
  [[1.72, -1.98], [2.68, -1.98], [1.72, -2.42], [2.68, -2.42]].forEach(([x, z]) => box(.06, .84, .06, darkWood, x, .43, z));
  box(.36, .025, .26, tubWood, 2.1, .905, -2.2);
  cyl(.045, .05, .09, 10, ceramicMat, 2.45, .94, -2.25);

  /* ---------- tatami room ---------- */
  rbox(1.12, .09, .72, .03, midWood, 3.35, .34, 1.25);
  [[2.86, .95], [3.84, .95], [2.86, 1.55], [3.84, 1.55]].forEach(([x, z]) => box(.07, .3, .07, darkWood, x, .16, z));
  sphere(.1, ceramicMat, 3.35, .46, 1.25, { sx: 1.1, sy: .85, seg: 12 });
  cyl(.025, .03, .12, 8, ceramicMat, 3.48, .49, 1.25, { rz: -.9 });
  cyl(.06, .06, .025, 12, ceramicMat, 3.29, .435, 1.24);
  [[2.98, 1.08, .38], [3.55, 1.42, .3], [3.72, 1.1, .34]].forEach(([x, z, r]) => cyl(r * .55, r * .4, .055, 12, whiteMat, x, .43, z));
  rbox(.56, .075, .56, .035, cushionMats[0], 2.48, .11, 1.25);
  rbox(.56, .075, .56, .035, cushionMats[1], 4.12, .11, 1.25);
  /* tokonoma alcove with scroll, vase and branch */
  box(.48, .15, 1.25, darkWood, 5.03, .075, .95);
  plane(.5, 1.22, mat("#f4ecd8", { map: textures.shoji({ photo: false, cols: 1, rows: 1, paper: "#f4ecd8", frame: "#d7c9ad" }), roughness: .95 }), 5.315, 1.42, 1.0, { ry: -Math.PI / 2 });
  box(.035, 1.36, .06, darkWood, 5.3, 1.42, .36);
  box(.035, 1.36, .06, darkWood, 5.3, 1.42, 1.64);
  box(.035, .06, 1.34, darkWood, 5.3, 2.1, 1.0);
  box(.035, .06, 1.34, darkWood, 5.3, .74, 1.0);
  cyl(.11, .14, .3, 14, ceramicMat, 5.03, .3, 1.45);
  [[5.03, .72, 1.45], [4.94, .95, 1.35], [5.12, .98, 1.58]].forEach(([x, y, z], i) => cyl(.012, .018, .52, 6, darkWood, x, y + .08, z, { rz: (i - 1) * .3 }));
  [[4.94, .92, 1.35], [5.12, .94, 1.58], [5.02, 1.02, 1.48]].forEach(([x, y, z], i) => sphere(.1, foliageMats[i % 3], x, y, z, { sx: 1.2, sy: .7, seg: 8, cast: false }));

  /* ---------- bathroom ---------- */
  /* cedar soaking tub: open top, timber walls and visible water */
  box(1.18, .14, .88, tubWood, -4.6, .07, -2.85);
  [-5.09, -4.11].forEach(x => box(.1, .58, .88, tubWood, x, .35, -2.85));
  [-3.33, -2.37].forEach(z => box(1.08, .58, .1, tubWood, -4.6, .35, z));
  const tubWaterMat = mat("#9dc0bb", { map: waterTex, roughness: .12, metalness: .1, transparent: true, opacity: .78, depthWrite: false });
  plane(.9, .68, tubWaterMat, -4.6, .52, -2.85, { rx: -Math.PI / 2 });
  [-5.14, -4.06].forEach(x => box(.12, .08, .96, midWood, x, .66, -2.85));
  [-3.28, -2.42].forEach(z => box(1.2, .08, .12, midWood, -4.6, .66, z));
  rbox(.42, .3, .3, .025, midWood, -4.35, .16, -2.0);
  cyl(.15, .17, .24, 12, midWood, -3.75, .14, -2.95);
  cyl(.18, .14, .12, 12, whiteMat, -4.15, .07, -2.55);
  plane(.6, .78, mat("#d5e2e4", { roughness: .18, metalness: .45 }), -5.32, 1.5, -2.3, { ry: Math.PI / 2 });
  box(.05, .86, .68, darkWood, -5.31, 1.5, -2.3);
  box(.52, .035, .9, bambooMat, -3.75, .035, -2.25);
  box(.06, .05, .74, metalMat, -5.2, 1.15, -2.82);
  [[-5.2, 1.1, -3.05], [-5.2, 1.1, -2.6]].forEach(([x, y, z]) => box(.05, .28, .34, mat("#e9e2d2", { roughness: .9 }), x, y - .08, z));

  /* ---------- point lights and soft animation ---------- */
  const fireLight = light.point("#ffb067", .58, -1.9, .85, .45, { distance: 6.5, decay: 1.4 });
  const livingLamp = light.point("#ffe2b8", .42, -.4, 2.0, 1.25, { distance: 7, decay: 1.4 });
  const kitchenLamp = light.point("#ffe8c4", .38, 3.25, 2.02, -1.55, { distance: 6, decay: 1.4 });
  /* kettle steam */
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.09, basic("#fff6e8", { transparent: true, opacity: .1, depthWrite: false }), -1.82, .8, .45, { sx: 1, sy: 1, sz: 1, seg: 8, cast: false });
    sp.visible = false; steam.push({ m: sp, ph: i / 4 });
  }
  const steamBath = [];
  for (let i = 0; i < 3; i++) {
    const sp = sphere(.11, basic("#f2f7f7", { transparent: true, opacity: .08, depthWrite: false }), -4.6, .8, -2.85, { sx: 1, sy: 1, sz: 1, seg: 8, cast: false });
    sp.visible = false; steamBath.push({ m: sp, ph: i / 3 });
  }
  ctx.onFrame((now, time, dt) => {
    if (reduce) return;
    const t = now * .001;
    waterTex.offset.x = (waterTex.offset.x + dt * .012) % 1;
    waterTex.offset.y = (waterTex.offset.y + dt * .004) % 1;
    tubWaterMat.map.offset.x = Math.sin(t * .25) * .02;
    flames.forEach((f, i) => {
      f.scale.y = 1 + Math.sin(t * 4.2 + i * 2.1) * .16;
      f.scale.x = f.scale.z = 1 + Math.sin(t * 5.1 + i) * .08;
      f.material.opacity = .74 + Math.sin(t * 3.7 + i) * .08;
      f.rotation.y = t * .6 + i;
    });
    fireLight.intensity = .55 + Math.sin(t * 4.6) * .05;
    livingLamp.intensity = .4 + Math.sin(t * .9) * .025;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * .16 + s.ph) % 1 + 1) % 1;
      s.m.visible = true;
      s.m.position.set(-1.8 + Math.sin(p * 6.3 + i * 1.7) * .06 + p * .08, .72 + p * .62, .45 + Math.cos(p * 5.2 + i) * .04);
      const sc = .35 + p * 1.05;
      s.m.scale.set(sc, sc * .9, sc * .9);
      s.m.material.opacity = Math.max(0, Math.sin(p * Math.PI)) * .12;
    }
    for (let i = 0; i < steamBath.length; i++) {
      const s = steamBath[i], p = ((t * .1 + s.ph) % 1 + 1) % 1;
      s.m.visible = true;
      s.m.position.set(-4.6 + Math.sin(p * 6.3 + i) * .22, .7 + p * .7, -2.85 + Math.cos(p * 4.4 + i) * .12);
      const sc = .4 + p * 1.2;
      s.m.scale.set(sc, sc * .8, sc);
      s.m.material.opacity = Math.max(0, Math.sin(p * Math.PI)) * .075;
    }
    for (let i = 0; i < koi.length; i++) {
      const k = koi[i];
      k.m.position.x = k.x + Math.sin(t * .26 + k.ph) * 1.25;
      k.m.position.z = k.z + Math.cos(t * .2 + k.ph * 1.4) * .16;
      k.m.rotation.y = Math.sin(t * .26 + k.ph) * .55 * k.dir;
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i], a = t * .8 + s.ph;
      if (s.reed) {
        s.m.rotation.z = s.rz0 + Math.sin(a) * s.amp;
        s.m.rotation.x = s.rx0 + Math.cos(a * .8) * s.amp * .5;
      } else {
        s.m.rotation.z = Math.sin(a) * s.amp;
        s.m.rotation.x = Math.cos(a * .77 + .4) * s.amp * .6;
      }
    }
  });

  return {
    fov: 62,
    shots: [
      {
        key: "Arrival", title: "A thatched minka beside the channel",
        text: "A restored thatched minka sits beside a clear-water channel in Gujo, with hills behind and a small bridge leading to the garden.",
        eye: V(9.6, 1.95, 10.2), look: V(0.0, 1.9, 0.3), hold: 3.4
      },
      {
        key: "Engawa", title: "The wide engawa faces the water",
        text: "Sample wide engawa in cedar boards runs the full front of the house, with dark posts and open views over the garden channel.",
        eye: V(3.8, 1.7, 3.15), look: V(-3.5, 1.1, 3.05), hold: 3.1, travel: 5.0,
        via: [V(1.2, 1.85, 8.4), V(.6, 1.75, 6.8), V(.6, 1.68, 3.1), V(2.2, 1.7, 3.15)],
        lookVia: [V(1.2, 1.5, 4.2), V(.8, 1.4, 1.6)]
      },
      {
        key: "Irori", title: "Irori hearth at the centre of the room",
        text: "The sunken irori stays in the sample living room, with an iron kettle over the ash and cushions around the hearth.",
        eye: V(0.35, 1.68, 0.55), look: V(-2.1, 0.55, 0.5), hold: 3.1, travel: 4.6,
        via: [V(2.4, 1.7, 3.0), V(0.2, 1.7, 2.75), V(0.35, 1.68, 1.4)],
        lookVia: [V(-.4, 1.2, 1.0)]
      },
      {
        key: "Kitchen", title: "A compact kitchen with a new sink",
        text: "The renovated sample kitchen has a new stainless sink, pale counters and a window over the worktop, with open shelves and original timber beams above.",
        eye: V(1.8, 1.68, -0.65), look: V(4.2, 0.98, -3.0), hold: 3.1, travel: 4.6,
        via: [V(.55, 1.66, -.6), V(.7, 1.66, -2.3), V(1.3, 1.66, -2.35), V(1.65, 1.67, -1.5)],
        lookVia: [V(1.6, 1.15, -2.7)]
      },
      {
        key: "Tatami", title: "Tatami room open to the water",
        text: "Fresh tatami, a low table and tea set fill the sample room; shoji screens slide open to the channel and garden below.",
        eye: V(1.9, 1.61, 0.9), look: V(4.25, 0.95, 2.6), hold: 3.1, travel: 4.4,
        via: [V(2.55, 1.66, -.4), V(2.55, 1.66, .35)],
        lookVia: [V(2.8, 1.15, -.2)]
      },
      {
        key: "Bath", title: "A cedar bath facing the garden",
        text: "The renewed bath holds a cedar soaking tub, a low stool and a frosted window that softens the light over the tile floor.",
        eye: V(-3.9, 1.6, -2.15), look: V(-4.82, 0.78, -2.95), hold: 3.1, travel: 5.2,
        via: [V(1.55, 1.62, 1.25), V(.85, 1.63, 1.25), V(.2, 1.64, .5), V(-.6, 1.64, -1.0), V(-2.4, 1.64, -1.3), V(-2.75, 1.63, -2.45), V(-3.55, 1.61, -2.35)],
        lookVia: [V(1.2, 1.25, -.8), V(-1.4, 1.1, -1.5), V(-3.6, 1.0, -2.6)]
      }
    ]
  };
};
