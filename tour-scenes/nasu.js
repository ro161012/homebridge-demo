/* Nasu, Tochigi — sample 1920s thatched country house with a wild garden (132 m², 5 rooms).
   HomeBridge demo tour. Finishes, furniture and garden details are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["nasu"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, highland light and distant Nasu ridges ---------- */
  sky("#8eb9df", "#cfdfe5", "#eef0de", { fog: "#d8e3e2", fogNear: 26, fogFar: 120 });
  light.hemi("#d8e9f5", "#6d735a", 0.54);
  const sun = light.dir("#ffefcf", 2.06, -9.5, 11.0, 10.5, { tx: 0, ty: 0.7, tz: 0.8, size: 15, map: 1024 });
  const mountainMat = mat("#7c9494", { roughness: .97 });
  const ridgeFar = mat("#96aaad", { roughness: .97 });
  cyl(0.9, 19, 20, 12, ridgeFar, 36, 8.8, -74, { cast: false, receive: false });
  cyl(0.8, 21, 25, 12, mountainMat, -24, 10.6, -68, { cast: false, receive: false });
  cyl(1.0, 17, 21, 12, mat("#718a8a", { roughness: .97 }), 6, 8.9, -64, { cast: false, receive: false });
  cyl(0.7, 14, 16, 10, mat("#86a0a0", { roughness: .97 }), -52, 6.7, -82, { cast: false, receive: false });

  /* ---------- materials and procedural textures ---------- */
  const thatchMat = mat("#ffffff", { map: textures.thatch({ photo: false, base: "#ad935c", dark: "#7d6337", light: "#d3ba80", rx: 5, ry: 3, seed: 4 }), roughness: .96 });
  const ridgeMat = mat("#ffffff", { map: textures.thatch({ photo: false, base: "#6f5a3a", dark: "#4b3c25", light: "#927a52", rx: 4, ry: 1, seed: 9 }), roughness: .94 });
  const plasterExt = mat("#e6ddc8", { map: textures.plaster({ base: "#e6ddc8", rx: 2, ry: 1, seed: 3 }), roughness: .94 });
  const plasterInt = mat("#ece4d2", { map: textures.plaster({ base: "#ece4d2", rx: 2, ry: 1, seed: 5 }), roughness: .93 });
  const darkWood = mat("#4c3929", { map: textures.wood({ base: "#4c3929", dark: "#2f2318", light: "#6b533d", planks: 4, rx: 2, ry: 1, seed: 6 }), roughness: .84 });
  const midWood = mat("#7c5a3d", { map: textures.wood({ base: "#7c5a3d", dark: "#5a402c", light: "#987455", planks: 5, rx: 2, ry: 1, seed: 8 }), roughness: .78 });
  const floorWood = mat("#a97d52", { map: textures.wood({ base: "#a97d52", dark: "#7c5a3a", light: "#c0986c", planks: 7, rx: 3, ry: 3, seed: 2 }), roughness: .68 });
  const engawaWood = mat("#8b6745", { map: textures.wood({ base: "#8b6745", dark: "#624830", light: "#ad8760", planks: 9, rx: 4, ry: 2, seed: 11 }), roughness: .74 });
  const ceilingMat = mat("#ffffff", { map: textures.wood({ base: "#9c7a55", dark: "#72583c", light: "#b6956e", planks: 9, rx: 5, ry: 4, seed: 15 }), roughness: .86 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 1, base: "#b5ad7a", dark: "#7c7a52", seed: 5 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ photo: false, base: "#8d8a80", dark: "#65635b", light: "#aaa69a", rx: 2, ry: 2, seed: 7 }), roughness: .93 });
  const grassMat = mat("#ffffff", { map: textures.grass({ photo: false, base: "#789152", dark: "#526d3c", light: "#96ae6d", rx: 20, ry: 20, seed: 6 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ photo: false, base: "#b8b09f", dark: "#938b7b", light: "#d6cfbf", rx: 4, ry: 3, seed: 3 }), roughness: .96 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efdf", frame: "#5a4030" }), roughness: .9, emissive: "#fff2d6", emissiveIntensity: .18, side: "double" });
  const glassMat = basic("#cfe4ea", { transparent: true, opacity: .16, depthWrite: false, side: "double", fog: false });
  const ironMat = mat("#2e3032", { roughness: .5, metalness: .45 });
  const steelMat = mat("#b6bec2", { roughness: .34, metalness: .65 });
  const whiteMat = mat("#f2efe7", { roughness: .55 });
  const creamMat = mat("#e9e1d0", { roughness: .72 });
  const inkMat = mat("#2d3032", { roughness: .6 });
  const ceramicMat = mat("#3f4f49", { roughness: .38 });
  const indigoMat = mat("#35465f", { map: textures.fabric({ photo: false, base: "#35465f", dark: "#243144", light: "#4c5f7c", rx: 3, ry: 3, seed: 4 }), roughness: .93 });
  const rustMat = mat("#a65e43", { map: textures.fabric({ photo: false, base: "#a65e43", dark: "#7d412d", light: "#c17d61", rx: 3, ry: 3, seed: 6 }), roughness: .93 });
  const bambooMat = mat("#9c8450", { map: textures.wood({ base: "#9c8450", dark: "#76623a", light: "#bda36c", planks: 2, rx: 1, ry: 1, seed: 18 }), roughness: .82 });
  const hinokiMat = mat("#c9a777", { map: textures.wood({ base: "#c9a777", dark: "#a38257", light: "#debf90", planks: 6, rx: 2, ry: 2, seed: 13 }), roughness: .72 });
  const ashMat = mat("#b9b4a8", { roughness: .96 });
  const emberMat = basic("#ff8a32", { fog: false });
  const emberHot = basic("#ffd06a", { fog: false });
  const leafDark = mat("#3d5e39", { roughness: .95 });
  const leafMid = mat("#53794a", { roughness: .95 });
  const leafLight = mat("#6d9256", { roughness: .95 });
  const mapleMat = mat("#b45836", { roughness: .93 });
  const mapleGold = mat("#c38a3c", { roughness: .93 });
  const flowerMats = [basic("#f3eadb"), basic("#e8c45d"), basic("#b58ab5"), basic("#e39a86")];

  const tileTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#e6e1d5"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b9b1a1"; g.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.18)"; for (let i = 0; i < 10; i++) g.fillRect(2 + (i * 17) % 48, 2 + (i * 23) % 48, 8, 2);
  }, { rx: 4, ry: 4 });
  const wallTileMat = mat("#ffffff", { map: tileTex, roughness: .55 });
  const floorTileMat = mat("#ffffff", { map: tex(64, 64, (g, w, h) => {
    g.fillStyle = "#cfc7b7"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#aaa190"; g.lineWidth = 1.5;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 22; i++) { g.fillStyle = i % 2 ? "rgba(255,252,240,.10)" : "rgba(76,68,54,.08)"; g.fillRect((i * 13) % w, (i * 29) % h, 2, 2); }
  }, { rx: 4, ry: 4 }), roughness: .72 });
  const waterTex = textures.water({ base: "#4d7678", light: "#8fb4b2", dark: "#31555b", rx: 2, ry: 2, seed: 7 });
  const waterMat = mat("#a9bfbe", { map: waterTex, roughness: .18, metalness: .18 });
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#e9dfc8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(70,78,66,.55)";
    g.beginPath(); g.moveTo(4, 92); g.lineTo(24, 56); g.lineTo(42, 74); g.lineTo(58, 44); g.lineTo(62, 128); g.lineTo(4, 128); g.closePath(); g.fill();
    g.fillStyle = "rgba(35,44,42,.7)"; g.beginPath(); g.moveTo(14, 98); g.lineTo(28, 72); g.lineTo(38, 88); g.lineTo(48, 68); g.lineTo(58, 100); g.closePath(); g.fill();
    g.fillStyle = "#b0472f"; g.fillRect(41, 27, 7, 7);
    g.strokeStyle = "#4b463a"; g.lineWidth = 2; g.strokeRect(2, 2, w - 4, h - 4);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" });
  const photoView = tex(64, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fc3df"); gr.addColorStop(.55, "#d4dfd8"); gr.addColorStop(1, "#7f9a68");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(66,96,62,.65)"; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(4 + i * 9, 46 + (i % 2) * 3, 8, 0, 7); g.fill(); }
  }, { wrap: false });
  const windowViewMat = mat("#ffffff", { map: photoView, roughness: .5, emissive: "#fff3da", emissiveIntensity: .2, side: "double" });

  /* ---------- land and wild garden ---------- */
  plane(96, 96, grassMat, 0, -0.04, 0, { rx: -M / 2, cast: false, receive: true });
  box(2.6, 0.03, 3.4, gravelMat, -1.4, -0.025, 8.7, { cast: false });
  const pathStones = [[-1.5, 10.2, .62, .46], [-1.15, 9.0, .58, .42], [-1.35, 7.85, .64, .46], [-0.55, 6.8, .54, .42], [0.15, 5.95, .66, .46], [0.95, 5.35, .58, .42], [1.45, 4.92, .72, .46]];
  pathStones.forEach(([x, z, w, d], i) => box(w, .07, d, stoneMat, x, -.01, z, { ry: (i % 3 - 1) * .18, cast: false }));
  const pathRocks = [[-2.4, 8.4, .34], [0.45, 8.9, .28], [1.9, 6.5, .4], [-0.2, 5.25, .3], [-2.75, 5.6, .36], [2.45, 5.35, .3]];
  pathRocks.forEach(([x, z, r], i) => sphere(r, stoneMat, x, r * .5, z, { sx: 1.2, sy: .62, sz: 1, seg: 8, ry: i * .8, cast: false }));
  /* stone lantern beside the path */
  box(.72, .16, .72, stoneMat, 3.55, .06, 6.25, { cast: false });
  cyl(.19, .24, 1.0, 10, stoneMat, 3.55, .62, 6.25);
  box(.52, .1, .52, stoneMat, 3.55, 1.17, 6.25);
  box(.38, .36, .38, stoneMat, 3.55, 1.4, 6.25);
  box(.2, .18, .2, basic("#fff2cf", { fog: false }), 3.55, 1.4, 6.44, { cast: false });
  cyl(.06, .52, .28, 4, mat("#7d7b72", { roughness: .95 }), 3.55, 1.72, 6.25, { ry: M / 4 });
  sphere(.08, stoneMat, 3.55, 1.91, 6.25, { seg: 8 });
  sphere(.26, mat("#597a45", { roughness: .97 }), 3.2, .12, 6.42, { sx: 1.3, sy: .55, sz: 1, seg: 8, cast: false });
  /* low post-and-rail fence along the west edge */
  for (let i = 0; i < 6; i++) {
    const fx = -7.4 + i * 1.15, fz = 8.5 - i * .14;
    cyl(.06, .075, 1.05, 6, darkWood, fx, .48, fz, { cast: false });
  }
  box(5.9, .07, .09, darkWood, -4.55, .92, 8.15, { ry: -.12, cast: false });
  box(5.9, .07, .09, darkWood, -4.55, .52, 8.15, { ry: -.12, cast: false });

  /* trees and shrubs around the house */
  function tree(x, z, h, type, tone) {
    cyl(.14, .23, h * .52, 8, darkWood, x, h * .26, z, { cast: true });
    const fol = type === "maple" ? [mapleMat, mapleGold, mapleMat] : [leafDark, leafMid, leafLight];
    const base = type === "maple" ? tone % 2 : tone % 3;
    [[0, h * .78, 0, h * .25], [-h * .14, h * .67, .05, h * .18], [h * .16, h * .69, -.04, h * .19], [.03, h * .9, .04, h * .16]].forEach(([dx, y, dz, r], i) => {
      sphere(r, fol[(base + i) % 3], x + dx, y, z + dz, { sx: 1.12, sy: .82, sz: 1.08, seg: 10, cast: true, receive: false });
    });
    [[-h * .12, h * .6, .18, h * .13], [h * .2, h * .62, .1, h * .14]].forEach(([dx, y, dz, r], i) => {
      sphere(r, fol[(base + i + 1) % 3], x + dx, y, z + dz, { sx: 1.2, sy: .7, sz: 1.1, seg: 8, cast: false, receive: false });
    });
  }
  tree(-7.0, 5.2, 5.6, "leaf", 1);
  tree(7.6, 4.0, 5.2, "maple", 1);
  tree(-6.8, -2.2, 6.3, "leaf", 2);
  tree(6.4, -4.6, 5.7, "leaf", 0);
  tree(-2.4, 11.6, 4.6, "maple", 2);
  const shrubCols = [leafDark, leafMid, leafLight, leafMid];
  const shrubSpots = [[-5.4, 6.2, .68], [-4.5, 4.4, .5], [4.9, 6.8, .62], [5.6, 2.8, .72], [-5.2, 1.4, .58], [4.7, -3.1, .66], [-3.9, -4.4, .7], [-1.8, 5.0, .36], [3.2, 4.75, .34], [2.8, 3.0, .3]];
  shrubSpots.forEach(([x, z, r], i) => {
    sphere(r, shrubCols[i % 4], x, r * .62 - .03, z, { sx: 1.25, sy: .78, sz: 1.08, seg: 9, cast: true, receive: false });
    sphere(r * .66, shrubCols[(i + 1) % 4], x + r * .62, r * .42, z + r * .25, { sx: 1.1, sy: .8, sz: 1, seg: 8, cast: false, receive: false });
  });
  /* wildflowers in the meadow and along the path */
  const flowers = [];
  [[-4.6, 7.2, 0], [-3.5, 6.4, 1], [-2.8, 9.2, 2], [-0.9, 9.8, 3], [0.8, 8.4, 0], [2.2, 8.9, 1], [4.2, 7.7, 2], [5.0, 5.7, 3],
   [-3.2, 3.8, 2], [2.6, 5.2, 1], [-5.8, 3.6, 0], [3.9, 3.6, 3], [-1.9, 6.2, 3], [1.4, 7.3, 2], [4.4, 9.4, 0], [-4.9, 9.8, 1]].forEach(([x, z, c], i) => {
    const h = .28 + (i % 4) * .07;
    cyl(.008, .012, h, 5, leafMid, x, h / 2 - .02, z, { cast: false, receive: false });
    const bloom = sphere(.055 + (i % 3) * .012, flowerMats[c], x + (i % 2 ? .03 : -.03), h, z, { sx: 1.15, sy: .7, sz: 1.15, seg: 7, cast: false, receive: false });
    flowers.push({ m: bloom, x: bloom.position.x, z: bloom.position.z, ph: i * 1.37 });
  });
  /* wood store and stacked firewood to the east */
  box(2.5, 1.8, 2.0, midWood, 6.4, .9, -1.8, { cast: true });
  box(2.8, .18, 2.4, ridgeMat, 6.4, 1.95, -1.8, { rx: .12, cast: true });
  box(1.4, 1.35, .08, darkWood, 6.4, .7, -.76);
  for (let i = 0; i < 10; i++) {
    const row = i < 5 ? 0 : 1, col = i % 5;
    cyl(.095, .095, .62, 7, i % 2 ? midWood : bambooMat, 5.15 + col * .22, .15 + row * .2, 2.9 + (row ? .05 : 0), { rx: M / 2, cast: true });
  }
  for (let i = 0; i < 7; i++) cyl(.085, .085, .58, 7, i % 2 ? bambooMat : midWood, 5.2 + (i % 4) * .18, .17 + (i > 3 ? .19 : 0), 3.45, { rx: M / 2, cast: true });

  /* ---------- house shell and deep thatched roof ---------- */
  /* foundation and floors (floor top y = 0.12) */
  box(8.7, .34, 6.9, stoneMat, 0, .06, 0);
  box(6.86, .12, 6.4, floorWood, 0, .06, 0, { receive: true });
  box(8.05, .14, 1.6, engawaWood, 0, .09, 4.0, { receive: true });
  box(8.1, .1, .12, darkWood, 0, .04, 4.82);
  for (let i = 0; i < 8; i++) box(.075, .16, .08, darkWood, -3.5 + i * 1.0, 0, 4.82);
  box(.55, .14, .5, stoneMat, 1.4, .05, 4.98, { cast: false });
  box(.55, .14, .5, stoneMat, 1.4, .05, 5.04, { cast: false });
  /* perimeter posts and eave posts */
  [[-3.52, -3.2], [3.52, -3.2], [-3.52, 3.2], [3.52, 3.2], [-1.6, 3.2], [0.65, 3.2], [2.55, 3.2], [-3.95, 4.74], [-1.3, 4.74], [1.3, 4.74], [3.95, 4.74]].forEach(([x, z]) => {
    box(.17, 2.45, .17, darkWood, x, 1.345, z);
  });
  /* exterior west wall (full) */
  box(.16, 2.45, 6.56, plasterExt, -3.52, 1.345, 0);
  box(.07, .78, 6.5, midWood, -3.62, .5, 0, { cast: false });
  box(.2, .16, 6.72, darkWood, -3.52, 2.56, 0);
  /* exterior back wall */
  box(7.2, 2.45, .16, plasterExt, 0, 1.345, -3.2);
  box(7.1, .74, .07, midWood, 0, .48, -3.3, { cast: false });
  box(7.26, .16, .2, darkWood, 0, 2.56, -3.2);
  /* exterior east wall with a kitchen window opening */
  box(.16, 2.45, 4.0, plasterExt, 3.52, 1.345, -1.2);
  box(.16, 2.45, .95, plasterExt, 3.52, 1.345, 2.725);
  box(.16, .95, 1.45, plasterExt, 3.52, .595, 1.525);
  box(.16, .55, 1.45, plasterExt, 3.52, 2.295, 1.525);
  box(.07, .74, 2.9, midWood, 3.62, .48, -1.72, { cast: false });
  box(.2, .16, 6.72, darkWood, 3.52, 2.56, 0);
  plane(1.4, .9, glassMat, 3.47, 1.55, 1.525, { ry: -M / 2, cast: false });
  box(.22, .07, 1.52, darkWood, 3.48, 1.09, 1.525);
  box(.22, .07, 1.52, darkWood, 3.48, 2.0, 1.525);
  box(.22, .92, .08, darkWood, 3.48, 1.55, .79);
  box(.22, .92, .08, darkWood, 3.48, 1.55, 2.26);
  box(.12, .9, .05, darkWood, 3.48, 1.55, 1.525);
  /* front wall z = 3.2: sliding doors open to the engawa */
  box(.73, 2.45, .16, plasterExt, -3.215, 1.345, 3.2);
  box(.9, 2.45, .16, plasterExt, .2, 1.345, 3.2);
  box(1.03, 2.45, .16, plasterExt, 3.065, 1.345, 3.2);
  box(2.6, .47, .16, plasterExt, -1.55, 2.335, 3.2);
  box(1.9, .47, .16, plasterExt, 1.6, 2.335, 3.2);
  box(7.28, .17, .22, darkWood, 0, 2.13, 3.2);
  box(1.3, .12, .2, darkWood, -2.25, 2.085, 3.24);
  /* open sliding shoji panel at the irori room doorway */
  plane(.62, 1.88, shojiMat, -2.86, 1.16, 3.16, { cast: false });
  box(.66, .05, .05, darkWood, -2.86, 2.11, 3.16);
  box(.66, .05, .05, darkWood, -2.86, .21, 3.16);
  /* fixed shoji pair beside it */
  plane(.68, 1.88, shojiMat, -1.3, 1.16, 3.16, { cast: false });
  plane(.68, 1.88, shojiMat, -.6, 1.16, 3.16, { cast: false });
  box(1.42, .06, .06, darkWood, -.95, 2.11, 3.16);
  box(1.42, .06, .06, darkWood, -.95, .21, 3.16);
  box(.055, 1.9, .07, darkWood, -1.65, 1.16, 3.16);
  box(.055, 1.9, .07, darkWood, -.95, 1.16, 3.16);
  box(.055, 1.9, .07, darkWood, -.25, 1.16, 3.16);
  /* kitchen sliding glass doors */
  plane(1.86, 1.88, glassMat, 1.6, 1.16, 3.2, { cast: false });
  box(.08, 1.94, .1, darkWood, .66, 1.16, 3.2);
  box(.08, 1.94, .1, darkWood, 2.54, 1.16, 3.2);
  box(.06, 1.88, .08, darkWood, 1.6, 1.16, 3.2);
  box(1.9, .06, .1, darkWood, 1.6, .22, 3.2);
  /* roof gables */
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.5, 2.55); gableShape.lineTo(3.5, 2.55); gableShape.lineTo(.15, 4.5); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  [-3.59, 3.59].forEach(x => {
    const gm = new T.Mesh(gableGeo, mat("#e6ddc8", { map: textures.plaster({ base: "#e6ddc8", rx: 1, ry: 1, seed: 12 }), roughness: .93, side: "double" }));
    gm.rotation.y = M / 2; gm.position.x = x; gm.castShadow = false; gm.receiveShadow = true; ctx.scene.add(gm);
  });
  /* deep thatch roof: thick front and rear slopes, ridge and bamboo poles */
  box(9.9, .44, 5.34, thatchMat, 0, 3.46, 2.56, { rx: .43, cast: true, receive: true });
  box(9.9, .44, 4.78, thatchMat, 0, 3.58, -1.98, { rx: -.43, cast: true, receive: true });
  box(10.02, .36, .7, ridgeMat, 0, 4.63, .15);
  box(10.04, .16, .96, ridgeMat, 0, 4.44, .15);
  box(9.96, .14, .2, ridgeMat, 0, 2.38, 5.02);
  box(9.96, .14, .2, ridgeMat, 0, 2.63, -4.22);
  [0.0, .15, .31].forEach((dz, i) => cyl(.05, .05, 10.1, 6, darkWood, 0, 4.84 + (i === 1 ? .06 : 0), dz, { rz: M / 2 }));
  box(2.2, .22, .12, darkWood, 0, 4.54, .15);
  /* eave beams over the engawa */
  box(8.5, .14, .18, darkWood, 0, 2.38, 4.6);
  box(.14, .16, 1.7, darkWood, -3.95, 2.42, 4.0);
  box(.14, .16, 1.7, darkWood, 3.95, 2.42, 4.0);
  box(.12, .12, 1.7, darkWood, -1.3, 2.44, 4.0);
  box(.12, .12, 1.7, darkWood, 1.3, 2.44, 4.0);
  /* interior ceiling and exposed beams */
  box(6.84, .06, 6.4, ceilingMat, 0, 2.62, 0, { cast: false });
  [-2.4, -1.2, 0, 1.2, 2.4].forEach(z => box(6.84, .14, .17, darkWood, 0, 2.54, z, { cast: false }));
  box(.17, .16, 6.42, darkWood, .2, 2.52, 0, { cast: false });

  /* interior partitions: x = 0.2 wall with kitchen doorway, z = -0.8 wall with tatami doorway, z = 0.15 bath wall */
  box(.12, 2.45, 4.24, plasterInt, .2, 1.345, -1.0);
  box(.12, 2.45, .92, plasterInt, .2, 1.345, 2.66);
  box(.12, .4, 1.08, plasterInt, .2, 2.37, 1.65);
  box(.16, 2.1, .16, darkWood, .2, 1.17, 1.1);
  box(.16, 2.1, .16, darkWood, .2, 1.17, 2.2);
  box(.16, .12, 1.26, darkWood, .2, 2.14, 1.65);
  box(2.08, 2.45, .12, plasterInt, -2.36, 1.345, -.8);
  box(.35, 2.45, .12, plasterInt, .025, 1.345, -.8);
  box(1.15, .4, .12, plasterInt, -.725, 2.37, -.8);
  box(.14, 2.1, .16, darkWood, -1.3, 1.17, -.8);
  box(.14, 2.1, .16, darkWood, -.15, 1.17, -.8);
  box(1.2, .12, .18, darkWood, -.725, 2.14, -.8);
  box(.49, 2.45, .12, plasterInt, .505, 1.345, .15);
  box(1.77, 2.45, .12, plasterInt, 2.535, 1.345, .15);
  box(.9, .4, .12, plasterInt, 1.2, 2.37, .15);
  box(.16, 2.1, .16, darkWood, .75, 1.17, .15);
  box(.16, 2.1, .16, darkWood, 1.65, 1.17, .15);
  box(1.02, .12, .18, darkWood, 1.2, 2.14, .15);

  /* ---------- irori living room (west front) ---------- */
  /* sliding shoji panel slid open at the tatami doorway */
  plane(.95, 1.9, shojiMat, -1.98, 1.16, -.74, { cast: false });
  box(1.0, .055, .06, darkWood, -1.98, 2.12, -.74);
  box(1.0, .055, .06, darkWood, -1.98, .21, -.74);
  /* irori hearth */
  box(1.2, .12, 1.2, darkWood, -1.45, .17, .9);
  box(.95, .06, .95, ashMat, -1.45, .225, .9);
  [[-.95, .86], [-.82, 1.08], [-1.05, .74], [-.86, .68], [-.98, .98]].forEach(([x, z], i) => {
    sphere(.07 + (i % 2) * .02, i % 2 ? emberMat : emberHot, x, .25, z, { sx: 1.3, sy: .6, sz: 1.1, seg: 7, cast: false });
  });
  box(.42, .045, .42, darkWood, -1.45, .34, .9);
  [[-1.62, .76], [-1.28, .76], [-1.45, 1.06], [-1.45, .74]].forEach(([x, z]) => box(.055, .12, .055, darkWood, x, .27, z));
  cyl(.15, .19, .22, 16, ironMat, -1.45, .5, .9);
  cyl(.165, .165, .035, 16, ironMat, -1.45, .625, .9);
  sphere(.028, ironMat, -1.45, .66, .9, { seg: 8 });
  cyl(.024, .032, .16, 8, ironMat, -1.29, .55, .9, { rz: -.95 });
  box(.02, .42, .02, ironMat, -1.71, .44, .9);
  box(.54, .035, .02, ironMat, -1.45, .66, .9);
  cyl(.018, .018, .2, 6, ironMat, -1.2, .57, .9);
  /* jizai kagi pot hook */
  box(.035, 1.1, .035, darkWood, -1.45, 2.0, .9, { cast: false });
  box(.62, .055, .08, midWood, -1.45, 1.47, .9, { cast: false });
  cyl(.014, .014, .2, 6, ironMat, -1.45, 1.33, .9);
  sphere(.02, ironMat, -1.45, 1.24, .9, { seg: 6 });
  cyl(.022, .022, .42, 6, ironMat, -1.45, .96, .9);
  /* cushions around the hearth */
  [[-2.26, .18, .9, .12], [-.72, .18, .9, -.14], [-1.45, .18, 1.74, .06], [-1.45, .18, .12, -.08]].forEach(([x, y, z, ry], i) => {
    rbox(.62, .09, .62, .055, i % 2 ? rustMat : indigoMat, x, y, z, { ry, cast: false });
  });
  /* tansu chest, scroll and shoji window on the west wall */
  rbox(.52, .82, 1.18, .025, midWood, -3.02, .53, -.1);
  [.28, .52, .76].forEach(y => box(.54, .02, 1.14, darkWood, -3.02, y, -.1, { cast: false }));
  [.28, .52, .76].forEach(y => { [-.35, .35].forEach(z => box(.03, .05, .16, ironMat, -2.75, y + .04, -.1 + z, { cast: false })); });
  cyl(.07, .09, .24, 12, ceramicMat, -3.0, 1.07, -.42);
  cyl(.012, .016, .38, 6, darkWood, -3.0, 1.36, -.42, { rz: .12 });
  plane(.52, 1.18, scrollMat, -3.405, 1.62, 1.55, { ry: M / 2, cast: false });
  cyl(.022, .022, .6, 6, darkWood, -3.395, 2.23, 1.55, { rx: M / 2 });
  cyl(.022, .022, .6, 6, darkWood, -3.395, 1.01, 1.55, { rx: M / 2 });
  plane(1.5, 1.4, shojiMat, -3.4, 1.5, .85, { ry: M / 2, cast: false });
  box(.08, .09, 1.62, darkWood, -3.38, 2.24, .85, { cast: false });
  box(.08, .09, 1.62, darkWood, -3.38, .76, .85, { cast: false });
  box(.08, 1.5, .07, darkWood, -3.38, 1.5, .08, { cast: false });
  box(.08, 1.5, .07, darkWood, -3.38, 1.5, 1.62, { cast: false });
  /* small writing desk near the engawa door */
  box(.95, .05, .48, midWood, -2.95, .79, 2.75);
  box(.07, .68, .42, darkWood, -3.36, .46, 2.75);
  box(.07, .68, .42, darkWood, -2.54, .46, 2.75);
  box(.34, .025, .24, creamMat, -2.95, .83, 2.72);
  cyl(.02, .02, .16, 6, darkWood, -2.85, .9, 2.7, { rz: -.4 });
  cyl(.03, .03, .07, 8, ceramicMat, -3.18, .85, 2.65);
  /* wall-mounted heat pump (new heating) above the kitchen door */
  rbox(.24, .28, .95, .04, whiteMat, .12, 2.34, 2.66, { cast: false });
  box(.05, .05, .72, inkMat, .26, 2.25, 2.66, { cast: false });

  /* ---------- tatami guest room (west back) ---------- */
  box(1.1, .055, 2.14, tatamiMat, -2.82, .17, -1.96, { receive: true });
  box(1.1, .055, 2.14, tatamiMat, -1.65, .17, -1.96, { receive: true });
  box(.95, .055, 2.14, tatamiMat, -.57, .17, -1.96, { receive: true });
  box(.025, .06, 2.16, darkWood, -2.25, .17, -1.96, { cast: false });
  box(.025, .06, 2.16, darkWood, -1.08, .17, -1.96, { cast: false });
  /* tokonoma alcove with scroll and vase */
  box(1.28, .16, .5, darkWood, -2.68, .17, -2.86);
  plane(.54, 1.2, scrollMat, -2.68, 1.56, -3.105, { cast: false });
  cyl(.022, .022, .62, 6, darkWood, -2.68, 2.19, -3.09, { rx: M / 2 });
  cyl(.022, .022, .62, 6, darkWood, -2.68, .93, -3.09, { rx: M / 2 });
  cyl(.085, .11, .3, 12, ceramicMat, -3.02, 1.0, -2.82);
  cyl(.012, .016, .55, 6, darkWood, -3.0, 1.38, -2.84, { rz: .18 });
  cyl(.012, .014, .32, 6, darkWood, -2.87, 1.48, -2.84, { rz: -.55 });
  [[-3.06, 1.63, .06], [-2.94, 1.7, .07], [-2.84, 1.58, .055], [-2.8, 1.46, .05]].forEach(([x, y, r], i) => {
    sphere(r, i % 2 ? flowerMats[3] : flowerMats[2], x, y, -2.84, { seg: 7, cast: false });
  });
  /* low table, tea set and zabuton cushions */
  box(1.08, .06, .72, darkWood, -1.3, .46, -1.72);
  [[-1.76, -1.4], [-.84, -1.4], [-1.76, -2.04], [-.84, -2.04]].forEach(([x, z]) => box(.06, .28, .06, darkWood, x, .29, z));
  box(.46, .025, .32, darkWood, -1.32, .5, -1.72);
  cyl(.085, .1, .12, 12, ironMat, -1.24, .57, -1.72);
  cyl(.11, .08, .03, 12, ironMat, -1.24, .64, -1.72);
  cyl(.045, .035, .055, 10, ceramicMat, -1.48, .54, -1.66);
  cyl(.045, .035, .055, 10, ceramicMat, -1.46, .54, -1.79);
  rbox(.58, .085, .58, .05, indigoMat, -1.35, .585, -1.1, { cast: false });
  rbox(.58, .085, .58, .05, rustMat, -2.12, .21, -1.72, { cast: false });
  rbox(.58, .085, .58, .05, creamMat, -.5, .21, -1.72, { cast: false });
  /* andon paper lamp in the corner */
  box(.34, .05, .34, darkWood, -3.0, .2, -2.98);
  box(.3, .62, .3, mat("#fff1d0", { emissive: "#ffe4aa", emissiveIntensity: .65, roughness: .9 }), -3.0, .57, -2.98, { cast: false });
  box(.36, .06, .36, darkWood, -3.0, .92, -2.98);
  [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]].forEach(([dx, dz]) => box(.025, .72, .025, darkWood, -3.0 + dx, .56, -2.98 + dz, { cast: false }));
  /* folded futon in the east corner */
  rbox(.9, .16, .62, .04, creamMat, -.18, .3, -2.78);
  rbox(.88, .14, .6, .04, indigoMat, -.18, .45, -2.78);
  rbox(.86, .12, .58, .04, creamMat, -.18, .58, -2.78);
  /* shoji window on the west wall */
  plane(1.25, 1.1, shojiMat, -3.405, 1.52, -2.05, { ry: M / 2, cast: false });
  box(.07, .08, 1.36, darkWood, -3.39, 2.1, -2.05, { cast: false });
  box(.07, .08, 1.36, darkWood, -3.39, .95, -2.05, { cast: false });
  box(.07, 1.22, .07, darkWood, -3.39, 1.52, -2.72, { cast: false });
  box(.07, 1.22, .07, darkWood, -3.39, 1.52, -1.38, { cast: false });

  /* ---------- rebuilt kitchen (east front) ---------- */
  box(3.1, .035, 2.86, floorTileMat, 1.83, .14, 1.68, { receive: true });
  const cabMat = mat("#e7dfce", { roughness: .52 });
  const cabLight = mat("#f0e9da", { roughness: .48 });
  const worktopMat = mat("#ffffff", { map: textures.stone({ photo: false, base: "#cdc6b8", dark: "#aea79a", light: "#e1dccf", rx: 2, ry: 1, seed: 14 }), roughness: .6 });
  /* base cabinets along the east wall */
  box(.58, .84, 2.5, cabMat, 3.07, .54, 1.58);
  box(.64, .06, 2.58, worktopMat, 3.04, .99, 1.58);
  [.62, 1.18, 2.02, 2.55].forEach(z => box(.04, .72, .025, darkWood, 2.77, .54, z, { cast: false }));
  [0.7, 1.02, 1.34, 1.66, 1.98, 2.3, 2.62].forEach(z => box(.035, .17, .025, ironMat, 2.755, .84, z, { cast: false }));
  /* sink and faucet */
  box(.46, .035, .62, steelMat, 3.03, 1.03, .82);
  box(.4, .012, .54, inkMat, 3.03, 1.05, .82, { cast: false });
  cyl(.02, .02, .28, 8, steelMat, 3.26, 1.16, .82);
  box(.04, .035, .24, steelMat, 3.17, 1.28, .82);
  /* hob and pot */
  box(.5, .03, .62, inkMat, 3.03, 1.04, 1.88);
  cyl(.1, .1, .015, 14, mat("#505356", { metalness: .4, roughness: .5 }), 3.03, 1.06, 1.76);
  cyl(.1, .1, .015, 14, mat("#505356", { metalness: .4, roughness: .5 }), 3.03, 1.06, 2.0);
  cyl(.12, .13, .17, 14, steelMat, 3.03, 1.15, 1.78);
  cyl(.13, .13, .025, 14, steelMat, 3.03, 1.25, 1.78);
  sphere(.025, inkMat, 3.03, 1.28, 1.78, { seg: 7 });
  /* backsplash tiles and upper cabinet, open shelves with ceramics */
  box(.035, .38, 2.56, wallTileMat, 3.43, 1.2, 1.58, { cast: false });
  box(.36, .64, 1.15, cabLight, 3.24, 1.89, .82);
  box(.045, .58, 1.03, cabMat, 3.05, 1.89, .82, { cast: false });
  box(.045, .58, .025, ironMat, 3.04, 1.7, .82, { cast: false });
  [1.72, 2.08].forEach(y => box(.28, .04, 1.0, midWood, 3.27, y, 2.22));
  [1.78, 1.56].forEach((x, i) => cyl(.065, .075, .16, 10, i % 2 ? ceramicMat : mat("#d8cdb8", { roughness: .5 }), x + 1.3, 1.97 + (i % 2) * .36, 2.05 + i * .12));
  cyl(.075, .06, .12, 10, ceramicMat, 3.28, 1.87, 2.38);
  cyl(.07, .06, .11, 10, creamMat, 3.28, 1.87, 2.62);
  [1.78, 1.56].forEach((x, i) => cyl(.06, .07, .14, 10, i ? mat("#d8cdb8", { roughness: .5 }) : ceramicMat, 3.04, 1.82 + (i ? 0 : .36), 2.58));
  /* fridge by the doorway */
  rbox(.58, 1.62, .62, .035, whiteMat, .6, .96, 2.76);
  box(.045, .56, .03, steelMat, .34, 1.35, 3.05, { cast: false });
  box(.045, .3, .03, steelMat, .34, .92, 3.05, { cast: false });
  /* breakfast bar and two stools on the garden side */
  box(1.45, .06, .5, midWood, 1.95, .96, 2.86);
  box(.09, .86, .4, darkWood, 1.32, .55, 2.86);
  box(.09, .86, .4, darkWood, 2.58, .55, 2.86);
  [[1.55, 2.45], [2.35, 2.45]].forEach(([x, z]) => {
    cyl(.2, .22, .05, 12, midWood, x, .55, z);
    [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => cyl(.022, .026, .5, 6, darkWood, x + dx, .29, z + dz));
  });
  cyl(.06, .075, .1, 10, ceramicMat, 1.82, 1.04, 2.86);
  cyl(.05, .06, .08, 10, creamMat, 2.08, 1.03, 2.86);
  sphere(.075, mat("#c88439", { roughness: .7 }), 2.3, 1.06, 2.86, { seg: 9 });
  /* cutting board, bowl and kettle on the counter */
  rbox(.28, .025, .4, .015, hinokiMat, 3.02, 1.04, 1.35);
  cyl(.11, .07, .085, 12, creamMat, 3.02, 1.07, 1.45);
  cyl(.035, .03, .11, 8, ceramicMat, 2.86, 1.07, 1.15);
  /* pendant light over the breakfast bar */
  cyl(.012, .012, .9, 6, inkMat, 1.95, 2.12, 2.75);
  cyl(.11, .26, .22, 14, mat("#e4d6ba", { roughness: .6, side: "double" }), 1.95, 1.66, 2.75);
  sphere(.07, basic("#fff2d0", { fog: false }), 1.95, 1.54, 2.75, { seg: 8, cast: false });

  /* ---------- rebuilt bath and washing area (east back) ---------- */
  box(3.1, .04, 3.0, floorTileMat, 1.83, .145, -1.52, { receive: true });
  /* tiled lower walls */
  box(.035, 1.25, 3.0, wallTileMat, 3.4, .78, -1.52, { cast: false });
  box(3.08, 1.25, .035, wallTileMat, 1.83, .78, -3.105, { cast: false });
  box(.035, 1.25, 3.0, wallTileMat, .27, .78, -1.52, { cast: false });
  /* square hinoki soaking tub along the back wall */
  box(1.48, .68, 1.12, hinokiMat, 1.26, .5, -2.52);
  box(.06, .74, 1.16, darkWood, .5, .49, -2.52);
  box(.06, .74, 1.16, darkWood, 2.02, .49, -2.52);
  plane(1.34, .98, waterMat, 1.26, .83, -2.52, { rx: -M / 2, cast: false });
  box(1.46, .07, .12, hinokiMat, 1.26, .86, -1.98);
  box(1.46, .07, .12, hinokiMat, 1.26, .86, -3.06);
  box(.12, .07, 1.04, hinokiMat, .54, .86, -2.52);
  box(.12, .07, 1.04, hinokiMat, 1.98, .86, -2.52);
  /* wash area: mirror, basin, stool, bucket, shower */
  plane(.62, .82, mat("#d8e4e6", { roughness: .2, metalness: .35, emissive: "#e6f0f0", emissiveIntensity: .18 }), 3.39, 1.52, -1.35, { ry: -M / 2, cast: false });
  box(.07, .9, .72, darkWood, 3.37, 1.52, -1.35, { cast: false });
  box(.34, .06, .56, midWood, 3.18, 1.02, -1.35);
  rbox(.26, .1, .36, .03, whiteMat, 3.18, 1.12, -1.35);
  cyl(.018, .018, .2, 7, steelMat, 3.27, 1.28, -1.35);
  cyl(.38, .34, .3, 12, hinokiMat, 2.82, .3, -1.35);
  cyl(.33, .34, .03, 12, hinokiMat, 2.82, .46, -1.35);
  cyl(.11, .085, .16, 10, bambooMat, 1.9, .25, -1.3);
  cyl(.11, .085, .03, 10, bambooMat, 1.9, .34, -1.3);
  /* shower rail and head on the east wall */
  cyl(.02, .02, 1.05, 8, steelMat, 3.34, 1.68, -.72);
  box(.04, .04, .32, steelMat, 3.22, 2.2, -.72, { ry: 0 });
  cyl(.075, .04, .09, 10, steelMat, 3.08, 2.14, -.72, { rz: -.6 });
  cyl(.02, .02, .95, 8, steelMat, 3.34, 1.42, -1.95, { rx: .2 });
  /* washing machine in the back corner */
  rbox(.62, .86, .62, .04, whiteMat, 3.02, .59, -2.72);
  cyl(.2, .2, .045, 18, inkMat, 3.02, .62, -2.4, { rx: M / 2 });
  cyl(.14, .14, .05, 16, glassMat, 3.02, .62, -2.37, { rx: M / 2 });
  box(.05, .05, .03, steelMat, 2.84, .96, -2.4, { cast: false });
  /* small frosted window on the back wall */
  box(.96, .62, .05, darkWood, 2.1, 1.9, -3.12);
  plane(.84, .5, basic("#dfeaec", { transparent: true, opacity: .82, fog: false }), 2.1, 1.9, -3.085, { cast: false });
  box(.06, .58, .07, darkWood, 2.1, 1.9, -3.075, { cast: false });
  /* towel, soap bottles, bath mat */
  box(.26, .3, .04, creamMat, 3.2, 1.32, -.86, { ry: -.2 });
  cyl(.035, .035, .17, 8, ceramicMat, 2.98, 1.07, -1.02);
  cyl(.03, .03, .14, 8, creamMat, 3.08, 1.06, -1.04);
  box(.55, .025, .85, bambooMat, 2.75, .18, -1.95, { ry: .08, cast: false });
  sphere(.09, leafMid, 3.22, 1.08, -.5, { sx: .9, sy: 1.2, sz: .9, seg: 8, cast: false });
  cyl(.055, .045, .12, 8, ceramicMat, 3.22, .97, -.5);

  /* ---------- engawa details ---------- */
  rbox(.56, .085, .56, .05, rustMat, -2.25, .22, 4.16, { cast: false });
  rbox(.4, .06, .32, .03, darkWood, 1.75, .23, 4.5);
  cyl(.07, .085, .1, 10, ceramicMat, 1.6, .29, 4.5);
  cyl(.04, .035, .05, 8, creamMat, 1.78, .27, 4.46);
  cyl(.04, .035, .05, 8, creamMat, 1.87, .27, 4.53);
  /* rubber boots and a folded sun hat by the kitchen door */
  cyl(.09, .095, .3, 10, mat("#3d4c44", { roughness: .7 }), 2.72, .33, 4.58);
  cyl(.09, .095, .3, 10, mat("#3d4c44", { roughness: .7 }), 2.95, .33, 4.62);
  box(.18, .15, .18, mat("#3d4c44", { roughness: .7 }), 2.72, .2, 4.58);
  box(.18, .15, .18, mat("#3d4c44", { roughness: .7 }), 2.95, .2, 4.62);
  /* firewood stack at the west end of the deck */
  for (let i = 0; i < 9; i++) {
    const row = i > 4 ? 1 : 0, col = i % 5;
    cyl(.08, .08, .55, 7, i % 2 ? midWood : bambooMat, -3.62 + col * .17, .25 + row * .16, 4.18, { rx: M / 2, cast: false });
  }
  /* potted fern on the deck */
  cyl(.14, .18, .26, 12, ceramicMat, -3.05, .3, 4.62);
  [[0, .45, 0, .2], [-.17, .5, .05, .16], [.16, .52, -.04, .17], [.02, .62, .08, .15]].forEach(([dx, y, dz, r], i) => {
    sphere(r, i % 2 ? leafMid : leafLight, -3.05 + dx, y, 4.62 + dz, { sx: 1.15, sy: .65, sz: 1.05, seg: 8, cast: false });
  });
  /* wind chime under the eave */
  const chime = new T.Group();
  chime.position.set(1.2, 2.28, 4.56);
  const chimeLine = new T.Mesh(new T.CylinderGeometry(.008, .008, .26, 5), inkMat);
  chimeLine.position.y = -.13; chime.add(chimeLine);
  const chimeBell = new T.Mesh(new T.SphereGeometry(.085, 10, 8), basic("#bfe0e6", { transparent: true, opacity: .5, fog: false }));
  chimeBell.position.y = -.3; chimeBell.scale.y = 1.2; chime.add(chimeBell);
  const chimeTag = new T.Mesh(new T.BoxGeometry(.07, .22, .008), basic("#f2e6c8", { fog: false }));
  chimeTag.position.set(.02, -.55, 0); chime.add(chimeTag);
  ctx.scene.add(chime);

  /* ---------- interior lights and small animated details ---------- */
  const fireLight = light.point("#ff9b45", 0.72, -1.45, 0.75, .9, { distance: 6.5, decay: 1.4 });
  const kitchenLight = light.point("#ffe1b0", 0.5, 1.65, 2.05, 1.85, { distance: 6, decay: 1.3 });
  const tatamiLight = light.point("#ffdfa8", 0.4, -2.7, 1.15, -2.45, { distance: 4.5, decay: 1.4 });
  const steam = [];
  [[-1.42, .7, .9], [-1.38, .72, .94], [-1.47, .69, .86]].forEach(([x, y, z], i) => {
    const puffMat = basic("#fff7e8", { transparent: true, opacity: .2, depthWrite: false, fog: false });
    const puff = sphere(.06, puffMat, x, y, z, { seg: 7, cast: false, receive: false });
    steam.push({ o: puff, x, y, z, ph: i / 3 });
  });
  ctx.onFrame((now, time) => {
    if (reduceMotion) {
      fireLight.intensity = 0.72; chime.rotation.z = 0;
      steam.forEach(s => { s.o.material.opacity = 0.14; });
      return;
    }
    const t = now * .001;
    fireLight.intensity = 0.68 + Math.sin(now * .0041) * .05 + Math.sin(now * .011 + 1.2) * .025;
    kitchenLight.intensity = 0.5 + Math.sin(now * .0023) * .015;
    chime.rotation.z = Math.sin(t * .72) * .07;
    chime.rotation.x = Math.cos(t * .57) * .04;
    steam.forEach((s, i) => {
      const p = ((now * .00016 + s.ph) % 1 + 1) % 1;
      s.o.position.set(s.x + Math.sin(p * 5.6 + i * 1.7) * .06 + p * .04, s.y + p * .52, s.z + Math.cos(p * 4.9 + i) * .04);
      const sc = .5 + p * .8; s.o.scale.set(sc, sc * .9, sc);
      s.o.material.opacity = Math.min(.2, p * .5) * (1 - p) * (1 - p) * 1.6;
    });
    flowers.forEach(f => {
      f.m.position.x = f.x + Math.sin(t * .75 + f.ph) * .014;
      f.m.position.z = f.z + Math.cos(t * .62 + f.ph) * .01;
    });
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Arrival", title: "A thatched country house outside Nasu",
        text: "This sample 1920s house sits behind a wild garden, with a deep thatched roof and forested ridges rising in the distance.",
        eye: V(-6.8, 1.74, 10.4), look: V(0, 1.72, 0.6), hold: 3.4
      },
      {
        key: "Engawa", title: "Deep engawa under the thatch",
        text: "The long timber engawa faces the garden, with sliding shoji doors, a tea tray and a deep eave overhead.",
        eye: V(3.25, 1.62, 4.05), look: V(-2.4, 1.12, 3.2), hold: 3.1, travel: 4.8,
        via: [V(1.6, 1.7, 8.4), V(2.2, 1.66, 5.9), V(3.0, 1.62, 4.7)],
        lookVia: [V(0.2, 1.5, 2.4), V(-2.0, 1.25, 3.2)]
      },
      {
        key: "Hearth", title: "Irori hearth at the centre of the room",
        text: "A sunken irori with an iron kettle warms the sample living room, surrounded by cushions and old timber posts.",
        eye: V(-0.35, 1.58, 2.45), look: V(-1.6, 0.62, 0.82), hold: 3.2, travel: 5.2,
        via: [V(2.4, 1.62, 4.1), V(0.2, 1.62, 4.12), V(-2.15, 1.62, 4.02), V(-2.2, 1.6, 3.4), V(-2.1, 1.58, 2.75)],
        lookVia: [V(-2.6, 1.2, 3.0), V(-1.8, 0.9, 1.4)]
      },
      {
        key: "Tatami", title: "Tatami guest room and tokonoma alcove",
        text: "Three renewed tatami mats, a low tea table and a scroll alcove make this the quiet guest room of the sample home.",
        eye: V(-0.45, 1.55, -2.35), look: V(-2.35, 0.95, -1.78), hold: 3.1, travel: 5.0,
        via: [V(-0.55, 1.58, 1.3), V(-0.55, 1.56, 0.1), V(-0.55, 1.55, -0.48), V(-0.5, 1.55, -1.35)],
        lookVia: [V(-1.3, 1.2, -1.2), V(-2.2, 1.0, -1.7)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen open to the garden",
        text: "The sample renovation brings pale cabinets, a steel sink and a stone worktop beside a window looking into the trees.",
        eye: V(0.8, 1.6, 2.35), look: V(2.55, 1.05, 1.2), hold: 3.1, travel: 5.2,
        via: [V(-0.5, 1.55, -1.25), V(-0.55, 1.56, -0.45), V(-0.55, 1.58, 0.75), V(-0.35, 1.6, 1.65), V(0.45, 1.6, 1.65), V(0.72, 1.6, 2.02)],
        lookVia: [V(1.4, 1.35, 1.4), V(2.5, 1.1, 1.2)]
      },
      {
        key: "Bath", title: "Rebuilt bath with a timber soaking tub",
        text: "Timber boards, pale tile and a compact soaking tub fill the rebuilt bath, with a washing stool, mirror and new washing machine.",
        eye: V(1.2, 1.56, -0.75), look: V(1.25, 0.78, -2.52), hold: 3.2, travel: 5.0,
        via: [V(1.25, 1.6, 1.55), V(1.25, 1.6, 0.55), V(1.25, 1.58, 0.02)],
        lookVia: [V(1.8, 1.15, 0.7), V(1.4, 0.9, -1.5)]
      }
    ]
  };
};
