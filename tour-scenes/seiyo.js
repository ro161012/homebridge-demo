/* Seiyo, Ehime — invented 1928 thatched farmhouse (124 m², 5 rooms) with a citrus garden.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["seiyo"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const M = Math.PI;

  /* ---------- sky and light: clear afternoon in the hills of Seiyo ---------- */
  sky("#86bcdb", "#d4e7e2", "#f3eed8", { fog: "#dce8dd", fogNear: 30, fogFar: 132 });
  light.hemi("#dceef6", "#6e6c4e", 0.60);
  light.dir("#ffe7bc", 2.08, 11.5, 14.5, 9.2, { tx: 0, ty: 0.4, tz: 0.4, size: 16, map: 1024 });

  /* ---------- palette ---------- */
  const extPlaster = mat("#f1e9d9", { map: textures.plaster({ base: "#f1e9d9", rx: 4, ry: 1, seed: 12 }), roughness: .93 });
  const inPlaster = mat("#ece3d1", { map: textures.plaster({ base: "#ece3d1", rx: 2, ry: 1, seed: 15 }), roughness: .94 });
  const darkWood = mat("#513c2b", { map: textures.wood({ base: "#513c2b", dark: "#33251a", light: "#6f5440", planks: 4, rx: 2, ry: 1, seed: 5 }), roughness: .82 });
  const midWood = mat("#7b5a3d", { map: textures.wood({ base: "#7b5a3d", dark: "#553d29", light: "#9a7654", planks: 5, rx: 2, ry: 1, seed: 7 }), roughness: .78 });
  const warmWood = mat("#a2774f", { map: textures.wood({ base: "#a2774f", dark: "#7d5a3a", light: "#bf9367", planks: 7, rx: 3, ry: 2, seed: 9 }), roughness: .72 });
  const floorWood = mat("#b58a5e", { map: textures.wood({ base: "#b58a5e", dark: "#8e6643", light: "#cea274", planks: 8, rx: 4, ry: 3, seed: 13 }), roughness: .64 });
  const ceilingMat = mat("#8e6c4a", { map: textures.wood({ base: "#8e6c4a", dark: "#6b4f35", light: "#aa8660", planks: 10, rx: 4, ry: 3, seed: 17 }), roughness: .86 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#9f7f4e", dark: "#6c5231", light: "#c4a36c", rx: 5, ry: 3, seed: 34 }), roughness: .96 });
  const ridgeMat = mat("#7c603c", { map: textures.thatch({ base: "#7c603c", dark: "#554021", light: "#9c7d52", rx: 8, ry: 1, seed: 35 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#948f81", dark: "#69655b", light: "#b6b0a0", rx: 2, ry: 2, seed: 18 }), roughness: .95 });
  const stoneDark = mat("#ffffff", { map: textures.stone({ base: "#817c70", dark: "#5b584f", light: "#a29d90", rx: 3, ry: 2, seed: 22 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#6d8b4c", dark: "#4b6834", light: "#8fa761", rx: 14, ry: 12, seed: 14 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b7b0a1", dark: "#8e887b", light: "#d4cec1", rx: 4, ry: 3, seed: 21 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#aaa271", dark: "#6c6947", rx: 2, ry: 2, seed: 23 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6efdf", frame: "#59412e", rx: 1, ry: 1 }), roughness: .93, emissive: "#ffe9c4", emissiveIntensity: .10, side: "double" });
  const glassMat = mat("#cfe4e2", { transparent: true, opacity: .26, roughness: .15, side: "double", depthWrite: false });
  const hinokiMat = mat("#d2b083", { map: textures.wood({ base: "#d2b083", dark: "#aa875c", light: "#e3c59b", planks: 4, rx: 2, ry: 2, seed: 27 }), roughness: .58 });
  const indigo = mat("#35465e", { map: textures.fabric({ base: "#35465e", dark: "#253247", light: "#4c617e", rx: 2, ry: 2, seed: 41 }), roughness: .93 });
  const ochre = mat("#b38a4b", { map: textures.fabric({ base: "#b38a4b", dark: "#876434", light: "#ceac6f", rx: 2, ry: 2, seed: 43 }), roughness: .93 });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 1, ry: 1, seed: 29 }), roughness: .55 });
  const metal = mat("#9aa2a4", { map: textures.stone({ photo: "metal", base: "#9aa2a4", dark: "#737a7c", light: "#c2c9ca", rx: 2, ry: 2, seed: 33 }), roughness: .35, metalness: .62 });
  const iron = mat("#2f3335", { map: textures.stone({ photo: "metal", base: "#2f3335", dark: "#17191b", light: "#4b5154", rx: 2, ry: 2, seed: 36 }), roughness: .5, metalness: .4 });
  const ceramic = mat("#3c4f4b", { map: textures.stone({ photo: "stonefloor", base: "#3c4f4b", dark: "#263532", light: "#557069", rx: 1, ry: 1, seed: 38 }), roughness: .32 });
  const ink = mat("#2a2e2e", { map: textures.stone({ photo: "metal", base: "#2a2e2e", dark: "#141616", light: "#444a4a", rx: 2, ry: 2, seed: 39 }), roughness: .6, metalness: .2 });
  const leafMat = [
    mat("#6fa866", { map: textures.grass({ photo: "leaves", base: "#6fa866", dark: "#4d7f49", light: "#8fc283", rx: 2, ry: 2, seed: 40 }), roughness: .92 }),
    mat("#7db672", { map: textures.grass({ photo: "leaves", base: "#7db672", dark: "#5a8c53", light: "#9dd08f", rx: 2, ry: 2, seed: 41 }), roughness: .92 }),
    mat("#8bc47f", { map: textures.grass({ photo: "leaves", base: "#8bc47f", dark: "#679a5e", light: "#aadb9b", rx: 2, ry: 2, seed: 42 }), roughness: .92 })
  ];
  const leafBackMat = mat("#5f9459", { map: textures.grass({ photo: "leaves", base: "#5f9459", dark: "#446e41", light: "#7cb074", rx: 2, ry: 2, seed: 43 }), roughness: .94 });
  const orangeMat = mat("#e58a28", { map: textures.plaster({ base: "#ee9836", rx: 1, ry: 1, seed: 44 }), roughness: .55 });
  const trunkMat = mat("#5a4534", { map: textures.wood({ photo: "bark", base: "#5a4534", dark: "#3b2c20", light: "#7c644c", rx: 1, ry: 2, seed: 45 }), roughness: .92 });
  const hillMat = mat("#6f9a70", { map: textures.grass({ photo: "leaves", base: "#6f9a70", dark: "#527a55", light: "#8db88c", rx: 9, ry: 9, seed: 46 }), roughness: .96 });
  const hillMat2 = mat("#82ad7c", { map: textures.grass({ photo: "leaves", base: "#82ad7c", dark: "#618a5e", light: "#9fc898", rx: 9, ry: 9, seed: 47 }), roughness: .96 });
  const bambooMat = mat("#a69058", { map: textures.wood({ photo: "bamboo", base: "#a69058", dark: "#7e6c40", light: "#c4ab73", rx: 1, ry: 3, seed: 48 }), roughness: .72 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#959083", dark: "#6b675d", light: "#b8b2a3", rx: 1, ry: 1, seed: 49 }), roughness: .96 });
  const doorWood = mat("#6c4f36", { map: textures.wood({ base: "#6c4f36", dark: "#4b3726", light: "#8a6a4c", planks: 5, rx: 1, ry: 2, seed: 29 }), roughness: .8 });
  const kitchenFloorMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#b9ad97", dark: "#918670", light: "#d6ccb8", rx: 5, ry: 3, seed: 51 }), roughness: .8 });
  const genkanMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8b8880", dark: "#68665f", light: "#aaa79e", rx: 3, ry: 2, seed: 52 }), roughness: .78 });
  const tileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e5dcc8", dark: "#bdb199", light: "#f5eee0", rx: 4, ry: 2, seed: 53 }), roughness: .5 });
  const waterMat = mat("#6e9a9c", { map: textures.water({ base: "#4f8a90", light: "#a8d6d4", dark: "#2a5f68", rx: 2, ry: 2, seed: 54 }), roughness: .12, metalness: .15, transparent: true, opacity: .82, depthWrite: false });
  const scrollTex = tex(64, 128, (g, w, h) => {
    const pg = g.createLinearGradient(0, 0, w, h); pg.addColorStop(0, "#f3ead4"); pg.addColorStop(.5, "#e9dec5"); pg.addColorStop(1, "#ded2b7");
    g.fillStyle = pg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const x = (i * 17) % w, y = (i * 31) % h; g.fillStyle = i % 2 ? "rgba(120,104,78,.10)" : "rgba(255,252,240,.22)"; g.fillRect(x, y, 2 + (i % 3), 1); }
    const mist = g.createLinearGradient(0, 70, 0, 118); mist.addColorStop(0, "rgba(232,224,205,0)"); mist.addColorStop(.55, "rgba(232,224,205,.72)"); mist.addColorStop(1, "rgba(222,212,190,.35)");
    g.fillStyle = mist; g.fillRect(4, 70, w - 8, 48);
    g.fillStyle = "rgba(46,48,44,.58)"; g.beginPath(); g.moveTo(5, 104); g.quadraticCurveTo(18, 82, 30, 98); g.quadraticCurveTo(42, 80, 59, 102); g.lineTo(59, 118); g.lineTo(5, 118); g.fill();
    g.fillStyle = "rgba(34,36,34,.72)"; g.beginPath(); g.moveTo(5, 112); g.quadraticCurveTo(22, 96, 36, 108); g.quadraticCurveTo(48, 98, 59, 110); g.lineTo(59, 120); g.lineTo(5, 120); g.fill();
    g.strokeStyle = "rgba(30,28,26,.8)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(34, 22); g.quadraticCurveTo(45, 38, 33, 52); g.quadraticCurveTo(24, 62, 34, 72); g.stroke();
    g.strokeStyle = "rgba(30,28,26,.55)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(24, 30); g.quadraticCurveTo(16, 44, 22, 58); g.stroke();
    g.strokeStyle = "#5a4a38"; g.lineWidth = 2; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = "#a94532"; g.fillRect(44, 84, 8, 8);
    g.fillStyle = "rgba(240,230,210,.8)"; g.fillRect(46, 85, 4, 1.5); g.fillRect(46, 89, 4, 1.5);
  }, { rx: 1, ry: 1 });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" });
  const flameMat = mat("#ff9a3a", { emissive: "#ff6a1c", emissiveIntensity: 1.7, roughness: .5 });

  /* ---------- helpers ---------- */
  const wallX = (x0, x1, z, y0, y1, m, t) => box(x1 - x0, y1 - y0, t || 0.13, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { receive: true });
  const wallZ = (z0, z1, x, y0, y1, m, t) => box(t || 0.13, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { receive: true });
  function frameZ(cx, cy, w, h, z, m) {
    const fm = m || darkWood;
    box(w + .12, .08, .10, fm, cx, cy + h / 2, z); box(w + .12, .08, .10, fm, cx, cy - h / 2, z);
    box(.08, h, .10, fm, cx - w / 2, cy, z); box(.08, h, .10, fm, cx + w / 2, cy, z);
    box(.055, h, .085, fm, cx, cy, z); box(w, .055, .085, fm, cx, cy, z);
  }
  function frameX(zc, cy, w, h, x, m) {
    const fm = m || darkWood;
    box(.10, .08, w + .12, fm, x, cy + h / 2, zc); box(.10, .08, w + .12, fm, x, cy - h / 2, zc);
    box(.10, h, .08, fm, x, cy, zc - w / 2); box(.10, h, .08, fm, x, cy, zc + w / 2);
    box(.085, h, .055, fm, x, cy, zc); box(.085, .055, w, fm, x, cy, zc);
  }

  /* ---------- distant hills, orchard and ground ---------- */
  plane(90, 90, grassMat, 0, -0.07, 8, { rx: -M / 2, receive: true });
  sphere(22, hillMat, -24, 3.2, 46, { sx: 1.25, sy: .36, sz: .72, seg: 22, cast: false, receive: false });
  sphere(20, hillMat2, 5, 3.8, 52, { sx: 1.3, sy: .40, sz: .78, seg: 22, cast: false, receive: false });
  sphere(18, hillMat, 29, 2.8, 42, { sx: 1.1, sy: .34, sz: .7, seg: 22, cast: false, receive: false });
  sphere(16, mat("#7aa67c", { map: textures.grass({ photo: "leaves", base: "#7aa67c", dark: "#5b845e", light: "#97c197", rx: 8, ry: 8, seed: 50 }), roughness: .96 }), -30, 2.6, 18, { sx: .95, sy: .32, sz: .8, seg: 20, cast: false, receive: false });
  sphere(15, hillMat2, 31, 2.2, 14, { sx: .9, sy: .3, sz: .8, seg: 20, cast: false, receive: false });

  const sway = [];
  function citrusTree(x, z, h, seed, fruitCount) {
    const tone = seed % 3;
    cyl(0.07, 0.13, h * 0.42, 7, trunkMat, x, h * 0.21, z, { cast: true, receive: true });
    const puffs = [];
    const blobs = [[0, h * .62, 0, h * .30], [-h * .20, h * .55, h * .06, h * .24], [h * .20, h * .58, -h * .05, h * .25], [h * .02, h * .78, h * .06, h * .22], [-h * .05, h * .52, -h * .20, h * .22]];
    blobs.forEach(([dx, dy, dz, r], i) => {
      const b = sphere(r, leafMat[(tone + i) % 3], x + dx, dy, z + dz, { sx: 1.12, sy: .82, sz: 1.02, seg: 10, cast: true, receive: true });
      puffs.push(b);
    });
    for (let i = 0; i < fruitCount; i++) {
      const a = i * 2.399 + seed, rr = h * (0.19 + 0.07 * ((i * 7) % 5) / 5);
      const fx = x + Math.cos(a) * rr, fy = h * (0.52 + 0.22 * (((i * 11) % 7) / 7)), fz = z + Math.sin(a) * rr;
      const f = sphere(0.062, orangeMat, fx, fy, fz, { seg: 7, cast: false, receive: false });
      if (i % 3 === 0) puffs.push(f);
    }
    sway.push({ o: puffs[1], x: x - h * .20, z: z + h * .06, ph: seed * .7, amp: .018, baseRx: 0, baseRz: 0 });
    sway.push({ o: puffs[2], x: x + h * .20, z: z - h * .05, ph: seed * 1.1 + 1.3, amp: .016, baseRx: 0, baseRz: 0 });
  }
  /* yard trees around the garden */
  citrusTree(-6.2, 5.9, 3.3, 2, 14);
  citrusTree(5.4, 5.4, 3.0, 5, 12);
  citrusTree(-7.1, 1.1, 3.7, 8, 16);
  citrusTree(6.7, 1.9, 3.4, 11, 13);
  citrusTree(-6.6, 8.8, 2.9, 14, 11);
  citrusTree(5.9, 9.1, 3.2, 17, 14);
  citrusTree(-1.6, 7.9, 2.6, 20, 10);
  /* orchard rows in the middle distance */
  [[-15, -1, 4.1], [-13, 3.5, 3.7], [-12, 8, 4.0], [13, -2, 4.2], [14, 4.5, 3.8], [12.5, 9.5, 4.1], [-21, 7, 4.4], [21, 6, 4.3], [-9, 17, 4.0], [10, 18, 4.2]].forEach(([x, z, h], i) => citrusTree(x, z, h, i * 3 + 1, 8));

  /* ---------- stone wall, gate, path and garden details ---------- */
  const pathX = -0.42;
  box(14.7, 1.02, 0.58, stoneMat, -8.65, 0.44, 10.2, { receive: true });
  box(15.5, 1.02, 0.58, stoneMat, 8.25, 0.44, 10.2, { receive: true });
  box(14.82, 0.10, 0.70, stoneDark, -8.65, 0.99, 10.2);
  box(15.62, 0.10, 0.70, stoneDark, 8.25, 0.99, 10.2);
  box(14.56, 0.36, 0.5, stoneDark, -8.65, -0.02, 10.2, { cast: false });
  box(15.36, 0.36, 0.5, stoneDark, 8.25, -0.02, 10.2, { cast: false });
  /* timber gate in the gap of the wall */
  [-1.32, 0.48].forEach(x => box(0.20, 2.15, 0.20, darkWood, x, 1.08, 10.2, { cast: true }));
  box(2.25, 0.16, 0.24, darkWood, -0.42, 2.16, 10.2, { cast: true });
  box(2.42, 0.12, 0.46, ridgeMat, -0.42, 2.32, 10.2, { rx: 0.08 });
  box(1.9, 0.10, 0.14, darkWood, -0.42, 1.72, 10.18);
  box(1.86, 0.07, 0.06, midWood, -0.42, 1.87, 10.2);
  /* low stone border along the front garden beds */
  [[-4.2, 5.8, 3.6], [3.9, 5.9, 3.9]].forEach(([x, z, w]) => box(w, 0.34, 0.28, stoneMat, x, 0.12, z, { receive: true }));
  /* stepping-stone path from veranda to gate */
  for (let i = 0; i < 8; i++) {
    const z = 4.72 + i * 0.72;
    const x = pathX + ((i % 3) - 1) * 0.10;
    cyl(0.42 - (i % 2) * 0.05, 0.46 - (i % 2) * 0.04, 0.07, 9, i % 2 ? stoneMat : stoneDark, x, 0.015, z, { cast: false, receive: true });
  }
  /* gravel apron under the veranda and around the path */
  plane(5.6, 1.8, gravelMat, -0.4, -0.035, 4.85, { rx: -M / 2, receive: true });
  /* stone lantern beside the path (open firebox) */
  rbox(0.46, 0.16, 0.46, 0.03, stoneMat, 1.45, 0.06, 6.45);
  cyl(0.11, 0.16, 0.70, 8, stoneMat, 1.45, 0.49, 6.45);
  rbox(0.44, 0.10, 0.44, 0.025, stoneDark, 1.45, 0.90, 6.45);
  [[-0.115, -0.115], [0.115, -0.115], [-0.115, 0.115], [0.115, 0.115]].forEach(([dx, dz]) => box(0.06, 0.30, 0.06, stoneMat, 1.45 + dx, 1.10, 6.45 + dz));
  box(0.16, 0.24, 0.16, basic("#ffe7b5"), 1.45, 1.10, 6.45, { cast: false });
  cyl(0.09, 0.44, 0.22, 6, stoneDark, 1.45, 1.36, 6.45);
  sphere(0.07, stoneDark, 1.45, 1.51, 6.45, { seg: 8 });
  /* garden boulders and small shrubs */
  [[-4.6, 7.2, .42], [3.5, 7.4, .5], [-8.0, 6.4, .55], [7.8, 7.0, .48], [-3.1, 4.9, .3]].forEach(([x, z, r], i) => {
    sphere(r, i % 2 ? rockMat : stoneDark, x, r * .34 - .04, z, { sx: 1.25, sy: .62, sz: 1.0, seg: 11, cast: false });
  });
  [[-3.0, 5.0, .55], [2.3, 5.2, .6], [-5.2, 7.8, .62], [3.0, 8.4, .58], [-2.2, 9.0, .5], [6.9, 4.2, .66]].forEach(([x, z, s], i) => {
    sphere(s, leafBackMat, x, s * 0.62, z, { sx: 1.15, sy: .72, sz: 1.05, seg: 10, cast: true, receive: true });
    if (i < 4) sphere(.45, leafMat[i % 3], x + .35, .42, z - .1, { sx: 1.1, sy: .75, sz: 1, seg: 9, cast: false });
  });

  /* ---------- house exterior ---------- */
  box(10.7, 0.35, 7.5, stoneDark, 0, -0.18, 0, { cast: false, receive: true });
  plane(10.0, 6.8, floorWood, 0, 0.02, 0, { rx: -M / 2, receive: true });
  box(10.5, 0.34, 7.1, darkWood, 0, -0.16, 0, { cast: false });
  /* back wall z = -3.4 with bath and kitchen windows */
  wallX(-5, -4.25, -3.4, 0, 2.72);
  wallX(-4.25, -3.45, -3.4, 0, 1.05); wallX(-4.25, -3.45, -3.4, 2.05, 2.72);
  plane(0.8, 1.0, glassMat, -3.85, 1.55, -3.44, { ry: M });
  frameZ(-3.85, 1.55, 0.8, 1.0, -3.42);
  wallX(-3.45, 1.05, -3.4, 0, 2.72);
  wallX(1.05, 2.65, -3.4, 0, 1.05); wallX(1.05, 2.65, -3.4, 2.05, 2.72);
  plane(1.6, 1.0, glassMat, 1.85, 1.55, -3.44, { ry: M });
  frameZ(1.85, 1.55, 1.6, 1.0, -3.42);
  wallX(2.65, 5, -3.4, 0, 2.72);
  /* left wall x = -5 with living room window */
  wallZ(-3.4, 0.5, -5, 0, 2.72);
  wallZ(0.5, 1.9, -5, 0, 1.0); wallZ(0.5, 1.9, -5, 2.05, 2.72);
  plane(1.4, 1.05, glassMat, -4.95, 1.525, 1.2, { ry: M / 2 });
  frameX(1.2, 1.525, 1.4, 1.05, -4.92);
  wallZ(1.9, 3.4, -5, 0, 2.72);
  /* right wall x = 5 with kitchen window and tatami shoji window */
  wallZ(-3.4, -2.5, 5, 0, 2.72);
  wallZ(-2.5, -1.3, 5, 0, 1.05); wallZ(-2.5, -1.3, 5, 2.05, 2.72);
  plane(1.2, 1.0, glassMat, 4.95, 1.55, -1.9, { ry: -M / 2 });
  frameX(-1.9, 1.55, 1.2, 1.0, 4.92);
  wallZ(-1.3, 1.1, 5, 0, 2.72);
  wallZ(1.1, 2.5, 5, 0, 1.0); wallZ(1.1, 2.5, 5, 2.05, 2.72);
  plane(1.4, 1.05, shojiMat, 4.94, 1.525, 1.8, { ry: -M / 2 });
  frameX(1.8, 1.525, 1.4, 1.05, 4.92);
  wallZ(2.5, 3.4, 5, 0, 2.72);
  /* front wall z = 3.4: genkan door, open shoji bay, tatami shoji window */
  wallX(-5, -4.5, 3.4, 0, 2.72);
  wallX(-4.5, -3.4, 3.4, 2.05, 2.72);
  box(1.06, 2.02, 0.06, doorWood, -3.95, 1.03, 3.37, { cast: false });
  for (let i = 0; i < 5; i++) box(0.045, 1.9, 0.04, darkWood, -4.38 + i * 0.215, 1.03, 3.33, { cast: false });
  box(1.0, 0.05, 0.04, darkWood, -3.95, 1.55, 3.33, { cast: false });
  box(1.0, 0.05, 0.04, darkWood, -3.95, 0.55, 3.33, { cast: false });
  cyl(0.025, 0.025, 0.14, 6, metal, -3.52, 1.02, 3.3, { rz: M / 2 });
  wallX(-3.4, -2.85, 3.4, 0, 2.72);
  wallX(-2.85, 1.85, 3.4, 2.3, 2.72);
  box(4.72, 0.10, 0.16, darkWood, -0.5, 2.33, 3.42);
  /* stacked shoji panels on the left of the bay and one glass panel on the right */
  plane(1.04, 2.18, shojiMat, -2.38, 1.16, 3.385);
  frameZ(-2.38, 1.16, 1.04, 2.18, 3.35);
  plane(1.04, 2.18, shojiMat, -1.52, 1.16, 3.345);
  frameZ(-1.52, 1.16, 1.04, 2.18, 3.31);
  plane(1.0, 2.18, glassMat, 1.34, 1.16, 3.36);
  frameZ(1.34, 1.16, 1.0, 2.18, 3.33);
  wallX(1.85, 2.25, 3.4, 0, 2.72);
  wallX(2.25, 3.95, 3.4, 0, 1.0); wallX(2.25, 3.95, 3.4, 2.1, 2.72);
  plane(1.66, 1.06, shojiMat, 3.1, 1.55, 3.385);
  frameZ(3.1, 1.55, 1.66, 1.06, 3.35);
  box(0.05, 2.1, 0.05, darkWood, 3.1, 1.55, 3.44, { cast: false });
  wallX(3.95, 5, 3.4, 0, 2.72);
  /* corner and bay posts, exterior beams */
  [[-5, 3.48], [5, 3.48], [-5, -3.48], [5, -3.48], [-2.9, 3.46], [1.88, 3.46], [-0.5, 3.46]].forEach(([x, z]) => box(0.16, 2.86, 0.16, darkWood, x, 1.42, z, { cast: true }));
  box(10.12, 0.16, 0.16, darkWood, 0, 2.7, 3.46);
  box(10.12, 0.16, 0.16, darkWood, 0, 2.7, -3.46);
  box(10.12, 0.12, 0.12, darkWood, 0, 0.14, 3.42);
  /* gable ends: stepped plaster infill and dark timber barge boards */
  [-5.03, 5.03].forEach(x => {
    [[2.94, 6.4], [3.48, 5.2], [4.02, 4.0], [4.56, 2.65]].forEach(([yc, d]) => box(0.13, 0.58, d, inPlaster, x, yc, 0));
    box(0.16, 2.15, 0.20, darkWood, x + (x > 0 ? .02 : -.02), 3.72, 0);
    box(0.16, 0.16, 6.9, darkWood, x + (x > 0 ? .02 : -.02), 2.74, 0);
    box(0.18, 0.22, 5.0, darkWood, x + (x > 0 ? .04 : -.04), 3.72, 2.2, { rx: 0.44 });
    box(0.18, 0.22, 5.0, darkWood, x + (x > 0 ? .04 : -.04), 3.72, -2.2, { rx: -0.44 });
  });
  /* thatched roof slabs, ridge and bamboo ridge poles */
  box(11.05, 0.46, 5.02, thatchMat, 0, 3.7, 2.22, { rx: 0.44, cast: true, receive: true });
  box(11.05, 0.46, 5.02, thatchMat, 0, 3.7, -2.22, { rx: -0.44, cast: true, receive: true });
  box(11.15, 0.30, 0.72, ridgeMat, 0, 4.84, 0, { cast: true });
  box(11.2, 0.16, 0.36, ridgeMat, 0, 5.0, 0, { cast: true });
  box(11.15, 0.09, 0.09, darkWood, 0, 5.09, 0.27, { rx: 0.44, cast: false });
  box(11.15, 0.09, 0.09, darkWood, 0, 5.09, -0.27, { rx: -0.44, cast: false });
  /* gutters along the eaves, eave rafters under both roof slopes, downpipes and ridge end boards */
  box(11.1, 0.08, 0.14, metal, 0, 2.36, 4.49);
  box(11.1, 0.08, 0.14, metal, 0, 2.36, -4.49);
  for (let i = 0; i < 13; i++) {
    const x = -4.8 + i * 0.8;
    box(0.07, 0.08, 1.05, darkWood, x, 2.58, 3.98, { rx: 0.44, cast: false });
    box(0.07, 0.08, 1.05, darkWood, x, 2.58, -3.98, { rx: -0.44, cast: false });
  }
  [-5.53, 5.53].forEach(x => box(0.12, 0.62, 0.86, darkWood, x, 4.93, 0));
  [-5.22, 5.22].forEach(x => {
    cyl(0.035, 0.035, 2.38, 6, metal, x, 1.12, 4.38, { cast: false });
    cyl(0.035, 0.035, 0.24, 6, metal, x, 2.33, 4.4, { rx: 0.7, cast: false });
  });
  [-5.35, 5.35].forEach(x => {
    box(0.10, 0.9, 0.10, darkWood, x, 5.0, 0.16, { rz: 0.5, cast: false });
    box(0.10, 0.9, 0.10, darkWood, x, 5.0, -0.16, { rz: -0.5, cast: false });
  });
  /* veranda (engawa) with posts and beam */
  box(4.82, 0.15, 0.98, warmWood, -0.5, 0.2, 3.88, { cast: true, receive: true });
  for (let i = 0; i < 6; i++) box(4.8, 0.02, 0.012, darkWood, -0.5, 0.28, 3.46 + i * 0.16, { cast: false });
  [[-2.86, 4.3], [1.86, 4.3]].forEach(([x, z]) => box(0.14, 2.5, 0.14, darkWood, x, 1.25, z, { cast: true }));
  box(4.9, 0.14, 0.14, darkWood, -0.5, 2.42, 4.3);
  box(0.14, 0.18, 0.9, darkWood, -2.86, 2.34, 3.86);
  box(0.14, 0.18, 0.9, darkWood, 1.86, 2.34, 3.86);
  rbox(0.24, 0.16, 0.24, 0.03, stoneDark, -2.86, 0.045, 4.3);
  rbox(0.24, 0.16, 0.24, 0.03, stoneDark, 1.86, 0.045, 4.3);
  box(1.25, 0.09, 0.42, stoneDark, -0.5, 0.03, 4.62, { cast: false });
  box(0.8, 0.07, 0.34, stoneMat, -0.5, 0.10, 4.56, { cast: false });

  /* ---------- interior shell ---------- */
  plane(10, 6.8, ceilingMat, 0, 2.66, 0, { rx: M / 2 });
  [-3.3, -1.4, 0.7, 2.9, 4.35].forEach(x => box(0.15, 0.18, 6.8, darkWood, x, 2.5, 0));
  box(9.9, 0.2, 0.17, darkWood, 0, 2.52, 0.05);
  /* partition between living room and right-hand rooms (x = 0.7) */
  wallZ(-3.4, -1.35, 0.7, 0, 2.5, inPlaster, 0.10);
  wallZ(-0.15, 1.15, 0.7, 0, 2.5, inPlaster, 0.10);
  wallZ(2.35, 3.4, 0.7, 0, 2.5, inPlaster, 0.10);
  box(0.12, 0.22, 6.8, darkWood, 0.7, 2.58, 0);
  box(0.14, 2.35, 0.12, darkWood, 0.7, 1.2, 1.15);
  box(0.14, 2.35, 0.12, darkWood, 0.7, 1.2, 2.35);
  box(0.14, 0.16, 1.08, darkWood, 0.7, 2.25, 1.75);
  box(0.14, 2.35, 0.12, darkWood, 0.7, 1.2, -1.35);
  box(0.14, 2.35, 0.12, darkWood, 0.7, 1.2, -0.15);
  box(0.14, 0.16, 1.08, darkWood, 0.7, 2.25, -0.75);
  /* wall between kitchen and tatami room (z = 0.05) */
  box(4.2, 2.5, 0.10, inPlaster, 2.85, 1.25, 0.05, { receive: true });
  /* bath room enclosure in the back-left corner */
  wallZ(-3.4, -2.75, -2.75, 0, 2.4, inPlaster, 0.10);
  wallZ(-1.85, -1.55, -2.75, 0, 2.4, inPlaster, 0.10);
  box(0.10, 0.30, 0.95, inPlaster, -2.75, 2.25, -2.3);
  wallX(-5, -2.75, -1.55, 0, 2.4, inPlaster, 0.10);
  /* floor finishes: tatami room, kitchen, genkan doma and bath tile */
  for (let ix = 0; ix < 2; ix++) for (let iz = 0; iz < 3; iz++) {
    box(1.92, 0.055, 1.03, tatamiMat, 1.82 + ix * 2.04, 0.052, 0.62 + iz * 1.08, { receive: true });
  }
  plane(4.0, 3.28, kitchenFloorMat, 2.85, 0.045, -1.68, { rx: -M / 2, receive: true });
  box(1.62, 0.055, 1.02, genkanMat, -3.92, 0.04, 2.92, { receive: true });
  plane(2.15, 1.78, tileMat, -3.88, 0.05, -2.48, { rx: -M / 2, receive: true });
  /* bath wainscot tiles on the three inside walls */
  box(0.05, 1.25, 1.78, tileMat, -4.92, 0.65, -2.48, { receive: true });
  box(2.1, 1.25, 0.05, tileMat, -3.86, 0.65, -3.32, { receive: true });
  box(0.05, 1.25, 1.78, tileMat, -2.82, 0.65, -2.48, { receive: true });
  /* interior timber posts and trim */
  [[-2.75, -1.55], [0.7, 3.35], [-5, 3.28], [0.7, -3.35], [-2.75, -3.35]].forEach(([x, z]) => box(0.13, 2.5, 0.13, darkWood, x, 1.25, z));
  box(0.08, 2.35, 0.08, darkWood, -0.2, 1.18, 3.38, { cast: false });

  /* ---------- living room: irori hearth, kettle and tansu ---------- */
  const lampPaperMat = mat("#fff0cd", { map: textures.plaster({ base: "#fff0cd", rx: 1, ry: 2, seed: 56 }), emissive: "#ffcf8a", emissiveIntensity: .55, roughness: .9 });
  const ashMat = mat("#8c8478", { map: textures.gravel({ photo: "ash", base: "#8c8478", dark: "#666057", light: "#aaa297", rx: 1, ry: 1, seed: 55 }), roughness: .98 });
  const emberMat = mat("#ff7b2e", { emissive: "#ff5a1c", emissiveIntensity: 1.4, roughness: .8 });
  box(1.46, 0.075, 0.16, darkWood, -1.15, 0.075, -0.25);
  box(1.46, 0.075, 0.16, darkWood, -1.15, 0.075, 1.15);
  box(0.16, 0.075, 1.24, darkWood, -1.88, 0.075, 0.45);
  box(0.16, 0.075, 1.24, darkWood, -0.42, 0.075, 0.45);
  box(1.12, 0.04, 1.12, ashMat, -1.15, 0.065, 0.45, { cast: false });
  box(0.3, 0.032, 0.22, emberMat, -1.15, 0.10, 0.45, { cast: false });
  [[-1.34, 0.45], [-1.05, 0.33], [-1.02, 0.57], [-1.22, 0.57]].forEach(([x, z], i) => cyl(0.045, 0.035, 0.2, 6, i % 2 ? ink : iron, x, 0.13, z, { rx: M / 2, rz: i * 0.8, cast: false }));
  const flames = [
    cyl(0, 0.085, 0.24, 6, flameMat, -1.15, 0.22, 0.45, { cast: false }),
    cyl(0, 0.06, 0.17, 6, flameMat, -1.28, 0.17, 0.38, { cast: false }),
    cyl(0, 0.055, 0.16, 6, flameMat, -1.02, 0.16, 0.52, { cast: false })
  ];
  sphere(0.17, iron, -1.15, 0.45, 0.45, { sy: .8, seg: 12, cast: false });
  sphere(0.04, iron, -1.15, 0.60, 0.45, { seg: 8, cast: false });
  cyl(0.025, 0.035, 0.17, 6, iron, -0.94, 0.43, 0.45, { rz: -0.95, cast: false });
  box(0.025, 0.22, 0.025, iron, -1.33, 0.62, 0.45, { cast: false });
  box(0.025, 0.22, 0.025, iron, -0.97, 0.62, 0.45, { cast: false });
  box(0.39, 0.028, 0.028, iron, -1.15, 0.735, 0.45, { cast: false });
  cyl(0.035, 0.045, 1.15, 8, bambooMat, -1.15, 1.98, 0.45, { cast: false });
  cyl(0.012, 0.012, 0.58, 5, iron, -1.15, 1.1, 0.45, { cast: false });
  box(0.16, 0.035, 0.035, darkWood, -1.08, 1.38, 0.45, { cast: false });
  rbox(0.62, 0.085, 0.62, 0.055, indigo, -2.08, 0.0625, 0.45);
  rbox(0.62, 0.085, 0.62, 0.055, ochre, -0.24, 0.0625, 0.45);
  rbox(0.58, 0.085, 0.58, 0.05, ochre, -1.15, 0.0625, 1.34);
  rbox(1.45, 0.95, 0.46, 0.025, midWood, -4.15, 0.51, -1.25, { receive: true });
  rbox(1.5, 0.07, 0.5, 0.02, darkWood, -4.15, 1.02, -1.25);
  [0.28, 0.55, 0.82].forEach(y => box(1.2, 0.015, 0.02, darkWood, -4.15, y, -1.015, { cast: false }));
  [-4.5, -3.8].forEach(x => [0.42, 0.68, 0.9].forEach(y => cyl(0.025, 0.025, 0.06, 6, metal, x, y, -1.0, { rx: M / 2, cast: false })));
  cyl(0.07, 0.10, 0.28, 10, ceramic, -3.68, 1.20, -1.26);
  sphere(0.08, leafMat[1], -3.68, 1.40, -1.26, { sy: .8, seg: 8, cast: false });
  /* firewood stack beside the tansu */
  [[-3.33, 0.075, 0.46], [-3.21, 0.075, 0.46], [-3.27, 0.18, 0.44], [-3.27, 0.29, 0.4]].forEach(([x, y, l], i) => cyl(0.055, 0.06, l, 7, i % 2 ? trunkMat : darkWood, x, y, -1.22, { rx: M / 2, rz: 0.08 * ((i % 3) - 1), cast: false }));
  /* standing paper lamp in the living room corner */
  rbox(0.36, 0.05, 0.36, 0.015, darkWood, -4.45, 0.045, 2.12);
  rbox(0.32, 0.62, 0.32, 0.02, lampPaperMat, -4.45, 0.42, 2.12);
  [[-4.63, 1.94], [-4.27, 1.94], [-4.63, 2.3], [-4.27, 2.3]].forEach(([x, z]) => box(0.04, 0.78, 0.04, darkWood, x, 0.42, z));

  /* ---------- renewed kitchen ---------- */
  rbox(3.12, 0.82, 0.62, 0.02, midWood, 2.46, 0.45, -3.02, { receive: true });
  box(3.24, 0.07, 0.68, stoneDark, 2.46, 0.895, -3.0, { receive: true });
  box(1.3, 0.66, 0.03, tileMat, 3.33, 1.30, -3.32, { cast: false });
  for (let i = 0; i < 5; i++) {
    const cx = 1.24 + i * 0.57;
    rbox(0.50, 0.62, 0.035, 0.015, warmWood, cx, 0.44, -2.70, { cast: false });
    box(0.16, 0.028, 0.03, metal, cx, 0.62, -2.675, { cast: false });
  }
  box(0.64, 0.035, 0.44, iron, 1.56, 0.935, -3.0, { cast: false });
  box(0.52, 0.025, 0.32, mat("#6f7778", { map: textures.stone({ photo: "metal", base: "#6f7778", dark: "#4f5556", light: "#8f9899", rx: 1, ry: 1, seed: 64 }), roughness: .32, metalness: .6 }), 1.56, 0.958, -3.0, { cast: false });
  cyl(0.022, 0.028, 0.24, 7, metal, 1.56, 1.03, -3.22);
  cyl(0.018, 0.018, 0.2, 6, metal, 1.47, 1.13, -3.15, { rz: -1.15, cast: false });
  /* range hood and duct over the stove */
  rbox(0.82, 0.12, 0.52, 0.02, metal, 1.56, 2.20, -3.10);
  box(0.24, 0.4, 0.24, metal, 1.56, 2.44, -3.22);
  box(0.42, 0.028, 0.28, warmWood, 2.55, 0.945, -2.96, { cast: false });
  cyl(0.12, 0.14, 0.16, 10, ceramic, 2.95, 0.98, -2.96);
  cyl(0.16, 0.145, 0.20, 12, metal, 3.42, 1.02, -2.98);
  cyl(0.155, 0.155, 0.03, 12, metal, 3.42, 1.135, -2.98);
  sphere(0.035, iron, 3.42, 1.17, -2.98, { seg: 7, cast: false });
  box(1.3, 0.05, 0.28, midWood, 3.62, 1.72, -3.19, { receive: true });
  [[3.15, "#c9b28b"], [3.42, "#8c6e4e"], [3.68, "#b7b6a0"], [3.98, "#7b8b6e"]].forEach(([x, col], i) => cyl(0.065, 0.075, 0.19 + i * 0.02, 9, mat(col, { map: textures.plaster({ base: col, rx: 1, ry: 1, seed: 60 + i }), roughness: .6 }), x, 1.85 + i * 0.01, -3.18, { cast: false }));
  rbox(0.64, 1.38, 0.64, 0.03, white, 4.48, 0.72, -2.94);
  const fridgeDoor = mat("#e9e6de", { map: textures.plaster({ base: "#e9e6de", rx: 1, ry: 1, seed: 65 }), roughness: .45 });
  rbox(0.60, 0.55, 0.035, 0.015, fridgeDoor, 4.48, 1.09, -2.61, { cast: false });
  rbox(0.60, 0.68, 0.035, 0.015, fridgeDoor, 4.48, 0.40, -2.61, { cast: false });
  box(0.03, 0.28, 0.04, metal, 4.22, 1.20, -2.585, { cast: false });
  box(0.03, 0.32, 0.04, metal, 4.22, 0.54, -2.585, { cast: false });
  cyl(0.013, 0.013, 0.42, 6, ink, 2.6, 2.42, -1.45, { cast: false });
  cyl(0.08, 0.22, 0.2, 12, lampPaperMat, 2.6, 2.13, -1.45, { cast: false });

  /* ---------- tatami guest room ---------- */
  rbox(1.25, 0.075, 0.78, 0.025, darkWood, 2.75, 0.41, 1.78);
  box(1.08, 0.06, 0.055, darkWood, 2.75, 0.355, 1.44);
  box(1.08, 0.06, 0.055, darkWood, 2.75, 0.355, 2.12);
  [[2.20, 1.48], [3.30, 1.48], [2.20, 2.08], [3.30, 2.08]].forEach(([x, z]) => rbox(0.075, 0.38, 0.075, 0.012, darkWood, x, 0.22, z));
  sphere(0.10, ceramic, 2.55, 0.53, 1.70, { sy: .82, seg: 10, cast: false });
  cyl(0.03, 0.035, 0.12, 7, ceramic, 2.46, 0.55, 1.66, { rz: -1.2, cast: false });
  cyl(0.045, 0.04, 0.07, 10, ceramic, 2.92, 0.485, 1.70);
  cyl(0.045, 0.04, 0.07, 10, ceramic, 2.86, 0.485, 1.93);
  rbox(0.62, 0.085, 0.62, 0.055, indigo, 2.0, 0.122, 1.78);
  rbox(0.62, 0.085, 0.62, 0.055, ochre, 3.5, 0.122, 1.78);
  box(1.46, 0.13, 0.5, darkWood, 3.95, 0.085, 0.36, { receive: true });
  plane(0.54, 1.06, scrollMat, 3.95, 1.58, 0.115);
  box(0.64, 0.035, 0.035, darkWood, 3.95, 2.14, 0.13, { cast: false });
  box(0.64, 0.035, 0.035, darkWood, 3.95, 1.02, 0.13, { cast: false });
  cyl(0.09, 0.12, 0.32, 12, ceramic, 4.36, 0.31, 0.36);
  [[0.12, 0.3, 0.1, 0.3], [-0.05, 0.38, -0.12, -0.2], [0.2, 0.4, 0.05, 0.5]].forEach(([dx, dy, dz, rz], i) => {
    cyl(0.012, 0.018, 0.5, 5, darkWood, 4.36 + dx * 0.5, 0.62 + dy * 0.5, 0.36 + dz * 0.5, { rz, rx: i * 0.2, cast: false });
    sphere(0.045, mat("#e6a8ae", { map: textures.plaster({ base: "#e6a8ae", rx: 1, ry: 1, seed: 66 }), roughness: .8 }), 4.36 + dx, 0.86 + dy * 0.2, 0.36 + dz, { seg: 7, cast: false });
  });
  rbox(1.18, 0.86, 0.4, 0.02, midWood, 1.78, 0.51, 0.36);
  rbox(1.24, 0.06, 0.44, 0.02, darkWood, 1.78, 0.965, 0.36);
  [0.3, 0.56, 0.78].forEach(y => box(0.98, 0.014, 0.02, darkWood, 1.78, y, 0.57, { cast: false }));
  [[4.26, 2.67], [4.6, 2.67], [4.26, 3.0], [4.6, 3.0]].forEach(([x, z]) => box(0.035, 0.8, 0.035, darkWood, x, 0.42, z));
  box(0.34, 0.58, 0.34, lampPaperMat, 4.43, 0.52, 2.84);
  box(0.4, 0.04, 0.4, darkWood, 4.43, 0.09, 2.84);

  /* ---------- hinoki bath ---------- */
  box(1.42, 0.56, 0.075, hinokiMat, -4.05, 0.35, -1.91);
  box(1.42, 0.56, 0.075, hinokiMat, -4.05, 0.35, -3.195);
  box(0.075, 0.56, 1.21, hinokiMat, -4.7225, 0.35, -2.5525);
  box(0.075, 0.56, 1.21, hinokiMat, -3.3775, 0.35, -2.5525);
  box(1.40, 0.08, 1.26, hinokiMat, -4.05, 0.05, -2.55);
  const bathWater = plane(1.18, 1.04, waterMat, -4.05, 0.57, -2.55, { rx: -M / 2 });
  /* hinoki rim boards and iron hoops */
  rbox(1.265, 0.045, 0.11, 0.015, hinokiMat, -4.05, 0.645, -1.905);
  rbox(1.265, 0.045, 0.11, 0.015, hinokiMat, -4.05, 0.645, -3.195);
  rbox(0.11, 0.045, 1.16, 0.015, hinokiMat, -4.725, 0.645, -2.55);
  rbox(0.11, 0.045, 1.16, 0.015, hinokiMat, -3.375, 0.645, -2.55);
  box(1.265, 0.05, 0.012, iron, -4.05, 0.42, -1.865, { cast: false });
  box(1.265, 0.05, 0.012, iron, -4.05, 0.42, -3.235, { cast: false });
  box(0.012, 0.05, 1.265, iron, -4.764, 0.42, -2.55, { cast: false });
  box(0.012, 0.05, 1.265, iron, -3.336, 0.42, -2.55, { cast: false });
  /* low stool, bucket, bath tray, wall faucet and shelf bottles */
  rbox(0.44, 0.30, 0.34, 0.025, hinokiMat, -3.12, 0.20, -2.92);
  cyl(0.16, 0.13, 0.26, 10, hinokiMat, -3.08, 0.18, -2.50);
  cyl(0.145, 0.145, 0.012, 10, waterMat, -3.08, 0.314, -2.50, { cast: false });
  rbox(0.22, 0.045, 0.34, 0.02, white, -3.375, 0.69, -2.7);
  rbox(0.08, 0.035, 0.06, 0.012, ochre, -3.375, 0.7325, -2.72, { cast: false });
  box(0.07, 0.07, 0.05, metal, -3.25, 0.74, -3.27, { cast: false });
  cyl(0.018, 0.018, 0.14, 6, metal, -3.25, 0.80, -3.27, { cast: false });
  cyl(0.016, 0.016, 0.16, 6, metal, -3.25, 0.87, -3.20, { rx: M / 2, cast: false });
  box(0.16, 0.04, 0.72, darkWood, -2.9, 1.08, -2.45);
  [[-2.94, 1.2, -2.62, "#d8d2c0"], [-2.94, 1.2, -2.38, "#7e9a86"]].forEach(([x, y, z, col], i) => cyl(0.04, 0.045, 0.2, 8, mat(col, { map: textures.plaster({ base: col, rx: 1, ry: 1, seed: 67 + i }), roughness: .5 }), x, y, z, { cast: false }));
  box(1.6, 0.05, 0.14, darkWood, -3.92, 0.05, 2.4);
  rbox(0.24, 0.7, 0.8, 0.02, midWood, -4.64, 0.4, 2.92);
  box(0.12, 0.06, 0.26, indigo, -4.35, 0.1, 2.74, { cast: false });
  box(0.12, 0.06, 0.26, ink, -4.35, 0.1, 2.92, { cast: false });
  cyl(0.11, 0.13, 0.45, 10, ceramic, -3.16, 0.275, 3.15);
  cyl(0.03, 0.035, 0.82, 6, warmWood, -3.16, 0.65, 3.15, { rz: 0.12, cast: false });

  /* ---------- engawa details ---------- */
  rbox(0.55, 0.08, 0.55, 0.05, ochre, -1.72, 0.32, 3.88);
  rbox(0.55, 0.08, 0.55, 0.05, indigo, -2.34, 0.32, 3.86);
  box(0.46, 0.035, 0.3, darkWood, -0.35, 0.31, 3.86);
  sphere(0.08, ceramic, -0.45, 0.40, 3.85, { sy: .82, seg: 9, cast: false });
  cyl(0.038, 0.033, 0.06, 9, ceramic, -0.2, 0.355, 3.8);
  cyl(0.038, 0.033, 0.06, 9, ceramic, -0.2, 0.355, 3.93);
  cyl(0.15, 0.11, 0.26, 10, ceramic, 1.46, 0.41, 3.88);
  const engawaLeaves = [
    sphere(0.21, leafMat[0], 1.46, 0.70, 3.88, { sx: 1.1, sy: .9, sz: 1, seg: 9, cast: false }),
    sphere(0.16, leafMat[1], 1.28, 0.80, 3.82, { sx: 1.05, sy: .9, sz: 1, seg: 8, cast: false }),
    sphere(0.15, leafMat[2], 1.62, 0.82, 3.94, { sx: 1.05, sy: .9, sz: 1, seg: 8, cast: false })
  ];
  [[-0.32, 4.78], [0.02, 4.82]].forEach(([x, z]) => { box(0.11, 0.045, 0.25, darkWood, x, 0.05, z); box(0.03, 0.025, 0.15, ink, x, 0.085, z - 0.01); });

  /* ---------- interior lights ---------- */
  const hearthLight = light.point("#ffb56b", 0.78, -1.15, 1.85, 0.45, { distance: 8, decay: 1.4 });
  const kitchenLight = light.point("#ffe4bd", 0.62, 2.6, 2.0, -1.5, { distance: 7, decay: 1.6 });
  const tatamiLight = light.point("#ffdca8", 0.68, 4.05, 1.3, 2.7, { distance: 6.5, decay: 1.6 });
  const bathLight = light.point("#ffe7cb", 0.46, -3.8, 2.05, -2.25, { distance: 5, decay: 1.6 });

  /* kettle steam puffs */
  const steamPuffs = [];
  for (let i = 0; i < 4; i++) {
    const sm = basic("#fff8ec", { transparent: true, opacity: 0.12, depthWrite: false });
    const sp = sphere(0.09, sm, -1.15, 0.9 + i * 0.16, 0.45, { seg: 8, cast: false, receive: false });
    steamPuffs.push({ sp, ph: i / 4 });
  }

  ctx.onFrame((now, time) => {
    if (reduce) {
      hearthLight.intensity = 0.78;
      return;
    }
    const t = now * 0.001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i], s = 1 + Math.sin(t * 5.2 + i * 1.9) * 0.13;
      f.scale.y = s; f.scale.x = f.scale.z = 1 + Math.sin(t * 6.1 + i) * 0.06;
    }
    hearthLight.intensity = 0.78;
    for (let i = 0; i < steamPuffs.length; i++) {
      const s = steamPuffs[i], p = ((t * 0.13 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(-1.15 + Math.sin(p * 6.283 + i * 1.6) * 0.07 + p * 0.12, 0.68 + p * 0.62, 0.45 + Math.cos(p * 5.1 + i) * 0.05);
      const sc = 0.55 + p * 1.5;
      s.sp.scale.set(sc, sc * 0.9, sc);
      s.sp.material.opacity = Math.min(0.15, p * 0.5) * (1 - p) * (1 - p) * 1.5;
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.o.rotation.z = s.baseRz + Math.sin(t * 0.8 + s.ph) * s.amp;
      s.o.rotation.x = s.baseRx + Math.sin(t * 0.63 + s.ph * 1.2) * s.amp * 0.7;
    }
    for (let i = 0; i < engawaLeaves.length; i++) {
      const l = engawaLeaves[i];
      l.position.y = 0.72 + Math.sin(t * 0.7 + i * 1.4) * 0.008;
      l.rotation.z = Math.sin(t * 0.55 + i) * 0.03;
    }
    if (bathWater) bathWater.position.y = 0.57 + Math.sin(t * 0.85) * 0.004;
  });

  return {
    fov: 61,
    exposure: 1.0,
    shots: [
      {
        key: "Arrival", title: "Thatched farmhouse in the Seiyo hills",
        text: "A thatched farmhouse stands behind a low stone wall, citrus trees around the garden and the gate open to the path.",
        eye: V(-0.4, 1.74, 13.3), look: V(0.1, 1.95, 0.6), hold: 3.4
      },
      {
        key: "Engawa", title: "Engawa facing the citrus garden",
        text: "From the timber veranda, the garden opens onto citrus trees, stepping stones and a lane wall warmed by afternoon sun.",
        eye: V(-2.12, 1.68, 4.02), look: V(2.5, 1.0, 6.6), hold: 3.1, travel: 4.8,
        via: [V(-0.42, 1.72, 8.2), V(-0.8, 1.7, 5.4), V(-1.6, 1.68, 4.35)],
        lookVia: [V(0.2, 1.7, 4.0), V(0.6, 1.2, 5.8)]
      },
      {
        key: "Hearth", title: "Irori hearth at the centre",
        text: "Inside, a sunken irori hearth anchors the main room, its iron kettle hanging above charcoal beside indigo floor cushions.",
        eye: V(-0.18, 1.6, 2.6), look: V(-1.52, 0.62, 0.38), hold: 3.1, travel: 4.4,
        via: [V(-1.3, 1.68, 4.05), V(-0.85, 1.64, 3.5), V(-0.55, 1.62, 2.95)],
        lookVia: [V(-1.2, 1.2, 2.0), V(-1.35, 0.8, 0.8)]
      },
      {
        key: "Tatami", title: "Tatami room and scroll alcove",
        text: "The tatami guest room holds a low table, a scroll alcove and paper shoji screens facing the citrus garden.",
        eye: V(1.35, 1.6, 2.78), look: V(3.25, 0.82, 1.45), hold: 3.1, travel: 4.2,
        via: [V(-0.35, 1.6, 2.25), V(0.4, 1.6, 1.85), V(0.72, 1.6, 1.72), V(1.05, 1.6, 2.15)],
        lookVia: [V(0.9, 1.3, 1.7), V(1.8, 1.0, 1.5)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen with a garden window",
        text: "The renewed kitchen pairs a timber counter and deep sink with a window over the worktop and shelves for everyday dishes.",
        eye: V(1.38, 1.62, -0.55), look: V(3.1, 0.98, -2.98), hold: 3.1, travel: 5.0,
        via: [V(1.05, 1.6, 2.1), V(0.42, 1.6, 1.5), V(0.18, 1.6, 0.5), V(0.38, 1.62, -0.72), V(0.98, 1.62, -0.48)],
        lookVia: [V(1.2, 1.3, 1.5), V(0.8, 1.2, -1.0), V(2.2, 1.0, -2.6)]
      },
      {
        key: "Bath", title: "Hinoki bath with soft light",
        text: "A compact hinoki soaking tub fills the tiled bath, with a low stool, bucket and warm timber walls beside the garden window.",
        eye: V(-3.05, 1.6, -1.98), look: V(-4.12, 0.62, -2.62), hold: 3.3, travel: 4.8,
        via: [V(0.28, 1.62, -0.62), V(-0.9, 1.62, -0.75), V(-2.05, 1.62, -1.45), V(-2.72, 1.62, -2.3), V(-3.02, 1.6, -2.0)],
        lookVia: [V(-1.5, 1.4, -1.0), V(-3.4, 1.2, -1.9), V(-4.0, 0.7, -2.4)]
      }
    ]
  };
};
