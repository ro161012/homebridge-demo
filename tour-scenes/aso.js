/* Aso, Kumamoto — invented 1928 thatched farmhouse on the Aso plateau.
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["aso"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const F = 0.30;
  let ambClock = 0;

  /* Sky and light: clean highland morning on the plateau */
  sky("#78a6cd", "#c9dde6", "#eee5cd", { fog: "#dde3d6", fogNear: 36, fogFar: 190, ground: "#8d9a6d" });
  light.hemi("#d9eaf6", "#6f6848", 0.58);
  light.dir("#ffefcf", 2.15, 13, 16, 13, { tx: 0, ty: 1.2, tz: 0.4, size: 17, map: 1024 });

  /* Palette and surfaces */
  const extPlaster = mat("#efe8d8", { map: textures.plaster({ base: "#efe8d8", seed: 12, rx: 3, ry: 1 }), roughness: .93 });
  const gablePlaster = mat("#efe8d8", { map: textures.plaster({ base: "#efe8d8", seed: 12, rx: 3, ry: 1 }), roughness: .93, side: "double" });
  const inPlaster = mat("#e9e1cd", { map: textures.plaster({ base: "#e9e1cd", seed: 14, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4c3828", { map: textures.wood({ photo: "wood", base: "#4c3828", dark: "#2f2117", light: "#6b513a", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#7a5f45", { map: textures.wood({ photo: "wood", base: "#7a5f45", dark: "#573d29", light: "#96724f", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const floorWood = mat("#a58a6a", { map: textures.wood({ photo: "oakfloor", base: "#a58a6a", dark: "#7d6248", light: "#c8ab88", planks: 7, rx: 4, ry: 3, seed: 4 }), roughness: .7 });
  const ceilWood = mat("#6d5a46", { map: textures.wood({ photo: "plank", base: "#6d5a46", dark: "#4b3727", light: "#8a6c50", planks: 8, rx: 5, ry: 4 }), roughness: .85 });
  const barkMat = mat("#6b5540", { map: textures.wood({ photo: "bark", base: "#6b5540", dark: "#4a3a2c", light: "#8a7058", rx: 1, ry: 2 }), roughness: .95 });
  const thatchMat = mat("#b89a62", { map: textures.thatch({ base: "#b89a62", dark: "#7e653e", light: "#d2b782", rx: 6, ry: 2, seed: 8 }), roughness: .96 });
  const thatchTrim = mat("#8b7147", { map: textures.thatch({ base: "#8b7147", dark: "#5d492b", light: "#ad9060", rx: 4, ry: 1, seed: 10 }), roughness: .96 });
  const stoneMat = mat("#9a9588", { map: textures.stone({ base: "#9a9588", dark: "#67635a", light: "#bbb5a6", rx: 3, ry: 1 }), roughness: .94 });
  const stoneDark = mat("#8a8578", { map: textures.stone({ photo: "stonefloor", base: "#8a8578", dark: "#6a6558", light: "#a8a294", rx: 2, ry: 1 }), roughness: .9 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#869561", dark: "#647447", light: "#a3b27c", rx: 26, ry: 24, seed: 17 }), roughness: .98 });
  const fieldMat = mat("#ffffff", { map: textures.grass({ base: "#93a062", dark: "#73824b", light: "#b0bd7e", rx: 34, ry: 30, seed: 21 }), roughness: .98 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b6ae7c", dark: "#7c7850", rx: 4, ry: 3, seed: 6 }), roughness: .94 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efdf", frame: "#5a4130" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe4ee", { transparent: true, opacity: .18, depthWrite: false, side: "double", fog: false });
  const frostedMat = mat("#e7f0f0", { transparent: true, opacity: .72, depthWrite: false, roughness: .35, emissive: "#e8f4f4", emissiveIntensity: .3, side: "double" });
  const hinoki = mat("#d9c19a", { map: textures.wood({ photo: "plank", base: "#d9c19a", dark: "#b89768", light: "#eed5ab", planks: 5, rx: 1, ry: 1, seed: 15 }), roughness: .62 });
  const counterMat = mat("#d6cfc0", { map: textures.stone({ photo: "stonefloor", base: "#d6cfc0", dark: "#b8b0a0", light: "#ece6d8", rx: 3, ry: 1 }), roughness: .5 });
  const steel = mat("#b8bdc0", { map: textures.gravel({ photo: "metal", base: "#b8bdc0", dark: "#8f969a", light: "#d8dee0", rx: 2, ry: 2 }), roughness: .32, metalness: .65 });
  const iron = mat("#3a3d40", { map: textures.gravel({ photo: "metal", base: "#3a3d40", dark: "#222528", light: "#5a5e62", rx: 2, ry: 2 }), roughness: .45, metalness: .55 });
  const white = mat("#f2eee4", { map: textures.plaster({ base: "#f2eee4", rx: 2, ry: 2, seed: 31 }), roughness: .55 });
  const ceramic = mat("#445a66", { map: textures.plaster({ photo: false, base: "#445a66", rx: 1, ry: 1, seed: 33 }), roughness: .3 });
  const indigo = mat("#3b4c66", { map: textures.fabric({ base: "#3b4c66", dark: "#29374c", light: "#53698b", rx: 2, ry: 2 }), roughness: .94 });
  const ochre = mat("#a8583c", { map: textures.fabric({ base: "#a8583c", dark: "#7c3d2a", light: "#c67758", rx: 2, ry: 2 }), roughness: .94 });
  const ashMat = mat("#9a958a", { map: textures.gravel({ photo: "ash", base: "#9a958a", dark: "#777268", light: "#b8b3a6", rx: 2, ry: 2 }), roughness: .95 });
  const emberMat = mat("#ff8a32", { emissive: "#ff5a18", emissiveIntensity: 1.6, roughness: .8 });
  const tileMat = mat("#4c5458", { map: textures.tile({ photo: "kawara", base: "#4c5458", dark: "#30373a", light: "#6d787d", rx: 4, ry: 2 }), roughness: .8 });
  const bathTileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#d4ddd9", dark: "#b8c4c0", light: "#eef4f0", rx: 4, ry: 4 }), roughness: .52 });
  const bathWaterMat = mat("#5f8f8c", { roughness: .1, metalness: .25, transparent: true, opacity: .92, depthWrite: false, side: "double" });
  const mirrorMat = mat("#bfd3d6", { roughness: .12, metalness: .85 });
  const leafMats = [mat("#3f6a3f", { map: textures.grass({ photo: "leaves", base: "#3f6a3f", dark: "#2c4f2e", light: "#5a8a52", rx: 2, ry: 2 }), roughness: .95 }), mat("#4f7c46", { map: textures.grass({ photo: "leaves", base: "#4f7c46", dark: "#355c33", light: "#6a9a5e", rx: 2, ry: 2 }), roughness: .95 }), mat("#628b50", { map: textures.grass({ photo: "leaves", base: "#628b50", dark: "#456a3a", light: "#7fa86a", rx: 2, ry: 2 }), roughness: .95 })];
  const autumnMats = [mat("#a3653a", { map: textures.grass({ photo: "leaves", base: "#a3653a", dark: "#7a4526", light: "#c98a4a", rx: 2, ry: 2 }), roughness: .95 }), mat("#bc8242", { map: textures.grass({ photo: "leaves", base: "#bc8242", dark: "#8f5c2c", light: "#d9a35e", rx: 2, ry: 2 }), roughness: .95 }), mat("#8d693c", { map: textures.grass({ photo: "leaves", base: "#8d693c", dark: "#664a28", light: "#ab8552", rx: 2, ry: 2 }), roughness: .95 })];
  const hillA = mat("#819a70", { map: textures.grass({ photo: "grass", base: "#819a70", dark: "#5f7a52", light: "#a3b98e", rx: 10, ry: 10 }), roughness: .97 });
  const hillB = mat("#6f8a66", { map: textures.grass({ photo: "grass", base: "#6f8a66", dark: "#506a4a", light: "#8fa886", rx: 10, ry: 10 }), roughness: .97 });
  const hillC = mat("#93a67f", { map: textures.grass({ photo: "grass", base: "#93a67f", dark: "#71865e", light: "#b3c49c", rx: 10, ry: 10 }), roughness: .97 });
  const ridgeMat = mat("#71877f", { map: textures.grass({ photo: "leaves", base: "#71877f", dark: "#53665f", light: "#8fa39a", rx: 10, ry: 10 }), roughness: .97 });

  /* Scroll paintings for the two alcoves */
  const scrollTex = tex(96, 160, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#f4ecd9"); bg.addColorStop(.55, "#efe4cd"); bg.addColorStop(1, "#e6d8bd");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? "rgba(255,252,240,.10)" : "rgba(120,100,70,.05)"; g.fillRect((i * 37) % w, (i * 53) % h, 1 + (i % 3), 1); }
    g.fillStyle = "#d8cab0"; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 18, w, 18);
    g.fillStyle = "rgba(90,72,48,.18)"; g.fillRect(0, 16, w, 2); g.fillRect(0, h - 20, w, 2);
    g.strokeStyle = "rgba(50,54,48,.75)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(18, 112); g.quadraticCurveTo(36, 74, 48, 86); g.quadraticCurveTo(62, 96, 76, 58); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(30, 86); g.lineTo(48, 52); g.lineTo(64, 70); g.stroke();
    g.fillStyle = "rgba(50,50,44,.55)"; g.beginPath(); g.arc(66, 34, 9, 0, 7); g.fill();
    g.fillStyle = "#a8442e"; g.fillRect(72, 130, 11, 11);
  }, { wrap: false });
  const scrollTex2 = tex(96, 160, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#f2e9d5"); bg.addColorStop(.55, "#ece0c8"); bg.addColorStop(1, "#e2d3b6");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? "rgba(255,252,240,.10)" : "rgba(120,100,70,.05)"; g.fillRect((i * 41) % w, (i * 29) % h, 1 + (i % 3), 1); }
    g.fillStyle = "#d6c6aa"; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 18, w, 18);
    g.fillStyle = "rgba(90,72,48,.18)"; g.fillRect(0, 16, w, 2); g.fillRect(0, h - 20, w, 2);
    g.strokeStyle = "rgba(46,48,42,.72)"; g.lineWidth = 4; g.lineCap = "round";
    g.beginPath(); g.moveTo(50, 130); g.quadraticCurveTo(42, 92, 58, 60); g.quadraticCurveTo(66, 44, 50, 30); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(54, 82); g.lineTo(26, 60); g.moveTo(55, 68); g.lineTo(82, 48); g.moveTo(54, 96); g.lineTo(76, 84); g.stroke();
    g.fillStyle = "rgba(120,54,42,.7)"; g.beginPath(); g.arc(28, 58, 5, 0, 7); g.fill(); g.beginPath(); g.arc(80, 46, 5, 0, 7); g.fill();
    g.fillStyle = "#a8442e"; g.fillRect(74, 132, 10, 10);
  }, { wrap: false });

  /* Helpers */
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function frameX(x0, x1, z, y0, y1) {
    box(x1 - x0 + .16, .08, .12, darkWood, (x0 + x1) / 2, y1 + .04, z);
    box(x1 - x0 + .16, .08, .12, darkWood, (x0 + x1) / 2, y0 - .04, z);
    box(.08, y1 - y0 + .08, .12, darkWood, x0 - .04, (y0 + y1) / 2, z);
    box(.08, y1 - y0 + .08, .12, darkWood, x1 + .04, (y0 + y1) / 2, z);
  }
  function frameZ(z0, z1, x, y0, y1) {
    box(.12, .08, z1 - z0 + .16, darkWood, x, y1 + .04, (z0 + z1) / 2);
    box(.12, .08, z1 - z0 + .16, darkWood, x, y0 - .04, (z0 + z1) / 2);
    box(.12, y1 - y0 + .08, .08, darkWood, x, (y0 + y1) / 2, z0 - .04);
    box(.12, y1 - y0 + .08, .08, darkWood, x, (y0 + y1) / 2, z1 + .04);
  }
  function gable(x, y, z, half, height, m) {
    const sh = new T.Shape(); sh.moveTo(-half, 0); sh.lineTo(half, 0); sh.lineTo(0, height); sh.closePath();
    const mesh = new T.Mesh(new T.ShapeGeometry(sh), m);
    mesh.position.set(x, y, z); mesh.rotation.y = M / 2; mesh.castShadow = false; mesh.receiveShadow = true;
    ctx.scene.add(mesh); return mesh;
  }
  const sway = [];
  function tree(x, z, h, leaves, far) {
    const tr = h * .045;
    cyl(tr * .55, tr, h * .58, 8, barkMat, x, h * .29, z, { cast: !far, receive: !far });
    if (!far) {
      [[.5, .3, .38], [-.45, -.25, .42], [.15, -.5, .34]].forEach(([dx, dz, len], i) => {
        cyl(tr * .22, tr * .38, h * len * .5, 6, barkMat, x + dx * h * .1, h * (.5 + i * .05), z + dz * h * .1, { rz: dx * .9, rx: -dz * .9, cast: false, receive: false });
      });
    }
    const n = far ? 4 : 7;
    for (let k = 0; k < n; k++) {
      const rr = h * (.19 - k * .016) * (1 + ((k * 7) % 3) * .06);
      const lx = x + (((k * 3) % 5) - 2) * h * .05, lz = z + (((k * 5) % 4) - 1.5) * h * .05;
      const ly = h * (.5 + k * .082);
      const m = sphere(rr, leaves[k % leaves.length], lx, ly, lz, { sy: .8, seg: 9, cast: !far, receive: !far });
      if (!far) sway.push({ m, x: lx, z: lz, y: ly, ph: x * .7 + z * .4 + k, amp: .018 });
    }
  }
  function shrub(x, z, s, leafMat) {
    const m = sphere(s, leafMat, x, s * .66, z, { sx: 1.25, sy: .8, sz: 1.0, seg: 9, cast: false });
    sway.push({ m, x, z, y: s * .66, ph: x * 1.3 + z * .6, amp: .012 });
  }

  /* Plateau ground and fields */
  plane(150, 150, grassMat, 0, -.06, 10, { rx: -M / 2, cast: false });
  plane(34, 26, fieldMat, 4, -.03, 28, { rx: -M / 2, cast: false });
  plane(30, 22, fieldMat, -28.5, -.03, 24, { rx: -M / 2, cast: false });
  plane(26, 18, fieldMat, 20, -.03, -22, { rx: -M / 2, cast: false });
  /* South plateau hills and volcanic cones seen from the engawa */
  sphere(34, hillA, -30, -1.2, 62, { sx: 1.2, sy: .2, sz: .8, seg: 16, cast: false, receive: false });
  sphere(30, hillB, 26, -1.0, 58, { sx: 1.25, sy: .22, sz: .85, seg: 16, cast: false, receive: false });
  sphere(24, hillC, -4, -1.2, 48, { sx: 1.4, sy: .17, sz: .7, seg: 16, cast: false, receive: false });
  cyl(5.5, 25, 17, 22, ridgeMat, 22, 8.5, 82, { cast: false, receive: false });
  cyl(4.2, 18, 12, 20, hillB, -30, 6, 78, { cast: false, receive: false });
  cyl(3.2, 14, 9, 18, ridgeMat, -2, 4.5, 88, { cast: false, receive: false });
  /* North ridge behind the farmhouse, seen on arrival */
  sphere(38, hillA, -24, -1.5, -58, { sx: 1.25, sy: .22, sz: .75, seg: 16, cast: false, receive: false });
  sphere(36, ridgeMat, 28, -1.8, -64, { sx: 1.2, sy: .26, sz: .7, seg: 16, cast: false, receive: false });
  cyl(5.2, 22, 15, 22, ridgeMat, 14, 7.5, -80, { cast: false, receive: false });
  cyl(4.5, 18, 11, 20, hillB, -28, 5.5, -74, { cast: false, receive: false });

  /* Field fence and hay bales on the plateau */
  for (let i = 0; i < 13; i++) box(.08, 1.0, .08, midWood, -12 + i * 2, .45, 14.5, { cast: false });
  box(24.2, .07, .05, midWood, 0, .78, 14.5, { cast: false });
  box(24.2, .07, .05, midWood, 0, .45, 14.5, { cast: false });
  rbox(1.0, .5, .6, .06, thatchMat, 6.0, .2, 20.0, { cast: false });
  rbox(1.0, .5, .6, .06, thatchMat, 7.2, .2, 20.4, { cast: false });
  rbox(1.0, .5, .6, .06, thatchMat, 6.5, .72, 20.2, { cast: false });

  /* Stone boundary wall, gate pillars, stepping stones and garden lantern */
  box(13.6, .78, .5, stoneMat, -9.2, .35, 8.2, { cast: false });
  box(15.6, .78, .5, stoneMat, 8.2, .35, 8.2, { cast: false });
  box(13.7, .08, .6, stoneDark, -9.2, .77, 8.2, { cast: false });
  box(15.7, .08, .6, stoneDark, 8.2, .77, 8.2, { cast: false });
  [-2.3, 0.3].forEach(x => {
    cyl(.19, .24, 1.28, 8, stoneMat, x, .63, 8.2);
    cyl(.26, .26, .08, 8, stoneDark, x, 1.3, 8.2, { cast: false });
    sphere(.11, stoneDark, x, 1.42, 8.2, { cast: false });
  });
  [[-9.7, .95], [-6.4, .7], [-4.4, 1.0], [2.1, .85], [4.9, .65], [7.4, 1.0], [10.8, .8], [13.3, .6]].forEach(([x, s], i) => {
    rbox(1.15 * s, .16, .56, .08, stoneMat, x, .8 + (i % 2) * .015, 7.93, { cast: false });
  });
  [[-2.82, .02, 4.36, .3], [-2.35, .0, 5.05, -.2], [-1.82, .0, 5.72, .18], [-1.42, .0, 6.42, -.15], [-1.14, .0, 7.12, .22], [-1.02, .0, 7.82, -.08]].forEach(([x, y, z, ry]) => {
    rbox(.96, .07, .56, .06, stoneMat, x, y + .015, z, { ry, cast: false });
  });
  /* Stone lantern by the path: base, post, open firebox with a glowing core, roof and finial */
  cyl(.3, .38, .18, 8, stoneMat, 1.35, .05, 5.5, { cast: false });
  cyl(.12, .15, .82, 8, stoneMat, 1.35, .54, 5.5, { cast: false });
  box(.46, .07, .46, stoneMat, 1.35, .97, 5.5, { cast: false });
  [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(([dx, dz]) => box(.07, .28, .07, stoneMat, 1.35 + dx, 1.14, 5.5 + dz, { cast: false }));
  box(.26, .2, .26, basic("#ffe7b0"), 1.35, 1.13, 5.5, { cast: false });
  box(.5, .07, .5, stoneDark, 1.35, 1.31, 5.5, { cast: false });
  cyl(0, .4, .22, 6, stoneDark, 1.35, 1.44, 5.5, { cast: false });
  sphere(.075, stoneDark, 1.35, 1.58, 5.5, { cast: false });

  /* Storehouse on the right of the house */
  box(3.25, .35, 3.45, stoneMat, 8.7, .13, -1.2, { cast: false });
  box(3.0, 2.6, 3.2, extPlaster, 8.7, 1.62, -1.2);
  box(3.05, .5, 3.25, midWood, 8.7, .56, -1.2, { cast: false });
  box(1.12, 1.82, .07, darkWood, 8.7, 1.42, 0.42);
  box(1.3, .12, .5, stoneMat, 8.7, .02, 0.7, { cast: false });
  box(.86, 1.56, .03, midWood, 8.7, 1.42, 0.46, { cast: false });
  box(.5, .6, .05, shojiMat, 9.55, 2.1, 0.42, { cast: false });
  const storeRoofS = box(3.8, .15, 2.2, tileMat, 8.7, 3.24, -0.22, { rx: .47 });
  const storeRoofN = box(3.8, .15, 2.2, tileMat, 8.7, 3.24, -2.18, { rx: -.47 });
  cyl(.1, .1, 3.85, 8, tileMat, 8.7, 3.74, -1.2, { rz: M / 2 });
  gable(8.7 + 1.5, 2.92, -1.2, 1.6, .86, gablePlaster);
  gable(8.7 - 1.5, 2.92, -1.2, 1.6, .86, gablePlaster);

  /* Garden trees, orchard fruit and shrubs along the wall */
  tree(-10.8, -5.8, 7.4, leafMats, false);
  tree(11.8, -5.5, 6.8, leafMats, false);
  tree(-13.4, 1.6, 6.2, leafMats, false);
  tree(12.8, 3.4, 5.6, leafMats, false);
  tree(-7.6, 5.4, 4.2, autumnMats, false);
  tree(7.3, 5.0, 3.8, autumnMats, false);
  [[-8.15, 2.6, 5.5], [-7.35, 2.9, 5.85], [-7.0, 2.5, 5.15], [-7.7, 3.25, 4.95], [-7.85, 2.7, 6.05]].forEach(([x, y, z]) => {
    sphere(.085, mat("#d9862f", { roughness: .7 }), x, y, z, { cast: false });
  });
  tree(-12, 21, 5.2, leafMats, true);
  tree(10, 24, 5.4, leafMats, true);
  tree(-3, 26, 4.6, leafMats, true);
  tree(22, 15, 4.8, leafMats, true);
  [[-9.2, .46], [-7.6, .38], [-5.9, .44], [-4.2, .36], [-2.85, .42], [1.25, .4], [2.75, .46], [4.4, .38], [5.9, .44], [7.7, .4], [9.5, .46], [11.3, .38], [13.0, .42]].forEach(([x, s], i) => shrub(x, 7.55, s, leafMats[i % 3]));
  [[-8.9, 4.2], [-9.6, 5.3], [6.2, 2.3], [6.4, 3.5]].forEach(([x, z], i) => shrub(x, z, .32 + (i % 2) * .08, i % 2 ? autumnMats[1] : leafMats[1]));

  /* ---------- main house shell, thatched roof and engawa ---------- */
  const ET = .14;
  box(11.1, .34, 6.25, stoneMat, 0, .13, -.35, { cast: false });

  /* Front wall (z = 2.6), facing engawa and plateau */
  wallX(-5.4, -3.5, 2.6, F, 2.86, ET);
  wallX(-3.5, -2.45, 2.6, 2.16, 2.86, ET);
  wallX(-2.45, -1.75, 2.6, F, 2.86, ET);
  wallX(-1.75, .45, 2.6, 2.38, 2.86, ET);
  wallX(.45, 1.0, 2.6, F, 2.86, ET);
  wallX(1.0, 4.8, 2.6, F, .92, ET);
  wallX(1.0, 4.8, 2.6, 2.25, 2.86, ET);
  wallX(4.8, 5.4, 2.6, F, 2.86, ET);
  plane(3.8, 1.33, shojiMat, 2.9, 1.585, 2.6);
  frameX(1.0, 4.8, 2.6, .92, 2.25);
  [1.95, 2.9, 3.85].forEach(x => box(.055, 1.33, .075, darkWood, x, 1.585, 2.55, { cast: false }));
  box(3.9, .07, .24, darkWood, 2.9, .91, 2.56, { cast: false });
  frameX(-3.5, -2.45, 2.6, F, 2.16);
  /* Small tiled canopy over the entry door */
  box(1.5, .08, .75, tileMat, -2.98, 2.32, 2.95, { rx: .28, cast: false });
  box(.06, .5, .06, darkWood, -3.55, 2.1, 2.75, { cast: false });
  box(.06, .5, .06, darkWood, -2.4, 2.1, 2.75, { cast: false });
  box(.96, 1.998, .05, midWood, -2.98, 1.33, 2.55);
  plane(.68, 1.16, glassMat, -2.98, 1.48, 2.52);
  [-3.14, -2.82].forEach(x => box(.045, 1.16, .04, darkWood, x, 1.48, 2.51, { cast: false }));
  [1.26, 1.7].forEach(y => box(.68, .045, .04, darkWood, -2.98, y, 2.51, { cast: false }));
  box(.035, .17, .05, iron, -2.62, 1.34, 2.49, { cast: false });
  box(.13, 2.1, .15, darkWood, -1.75, F + 1.05, 2.6);
  box(.13, 2.1, .15, darkWood, .45, F + 1.05, 2.6);
  box(2.42, .12, .16, darkWood, -.65, 2.33, 2.58);
  plane(.54, 1.96, shojiMat, -1.46, F + 1.02, 2.55);
  box(.04, 1.96, .05, darkWood, -1.73, F + 1.02, 2.54, { cast: false });

  /* East wall (x = 5.4) */
  wallZ(-3.3, -2.95, 5.4, F, 2.86, ET);
  wallZ(-2.95, -1.75, 5.4, F, 1.15, ET);
  wallZ(-2.95, -1.75, 5.4, 2.2, 2.86, ET);
  wallZ(-1.75, -.75, 5.4, F, 2.86, ET);
  wallZ(-.75, 2.6, 5.4, F, 2.86, ET);
  plane(1.2, 1.05, shojiMat, 5.4, 1.675, -2.35, { ry: -M / 2 });
  frameZ(-2.95, -1.75, 5.4, 1.15, 2.2);

  /* West wall (x = -5.4) */
  wallZ(-3.3, -2.9, -5.4, F, 2.86, ET);
  wallZ(-2.9, -1.9, -5.4, F, 1.25, ET);
  wallZ(-2.9, -1.9, -5.4, 2.2, 2.86, ET);
  wallZ(-1.9, -1.35, -5.4, F, 2.86, ET);
  wallZ(-1.35, -.5, -5.4, F, 2.86, ET);
  wallZ(-.5, 1.3, -5.4, F, 1.0, ET);
  wallZ(-.5, 1.3, -5.4, 2.2, 2.86, ET);
  wallZ(1.3, 2.6, -5.4, F, 2.86, ET);
  plane(1.0, .95, glassMat, -5.4, 1.725, -2.4, { ry: M / 2 });
  frameZ(-2.9, -1.9, -5.4, 1.25, 2.2);
  box(.06, .95, .05, darkWood, -5.35, 1.725, -2.4, { cast: false });
  box(.05, .05, 1.0, darkWood, -5.35, 1.725, -2.4, { cast: false });
  plane(1.8, 1.2, shojiMat, -5.4, 1.6, .4, { ry: M / 2 });
  frameZ(-.5, 1.3, -5.4, 1.0, 2.2);
  box(.14, .06, 1.92, darkWood, -5.31, 1.03, .4, { cast: false });

  /* Back wall (z = -3.3) */
  wallX(-5.4, -4.1, -3.3, F, 2.86, ET);
  wallX(-4.1, -2.8, -3.3, F, 1.3, ET);
  wallX(-4.1, -2.8, -3.3, 2.2, 2.86, ET);
  wallX(-2.8, -.6, -3.3, F, 2.86, ET);
  wallX(-.6, -.25, -3.3, F, 2.86, ET);
  wallX(-.25, .95, -3.3, F, 1.45, ET);
  wallX(-.25, .95, -3.3, 2.2, 2.86, ET);
  wallX(.95, 1.4, -3.3, F, 2.86, ET);
  wallX(1.4, 2.2, -3.3, F, 2.86, ET);
  wallX(2.2, 4.2, -3.3, F, 1.0, ET);
  wallX(2.2, 4.2, -3.3, 2.15, 2.86, ET);
  wallX(4.2, 5.4, -3.3, F, 2.86, ET);
  plane(1.3, .9, glassMat, -3.45, 1.75, -3.3);
  frameX(-4.1, -2.8, -3.3, 1.3, 2.2);
  box(.05, .9, .07, darkWood, -3.45, 1.75, -3.25, { cast: false });
  box(1.3, .05, .07, darkWood, -3.45, 1.75, -3.25, { cast: false });
  plane(1.2, .75, frostedMat, .35, 1.825, -3.3);
  frameX(-.25, .95, -3.3, 1.45, 2.2);
  plane(2.0, 1.15, shojiMat, 3.2, 1.575, -3.3);
  frameX(2.2, 4.2, -3.3, 1.0, 2.15);

  /* Corner posts and exterior timber bands */
  [[-5.4, -3.3], [5.4, -3.3], [-5.4, 2.6], [5.4, 2.6]].forEach(([x, z]) => box(.24, 2.6, .24, darkWood, x, F + 1.28, z));
  box(11.05, .14, .07, darkWood, 0, 2.74, 2.69, { cast: false });
  box(.07, .14, 6.0, darkWood, -5.47, 2.74, -.35, { cast: false });
  box(.07, .14, 6.0, darkWood, 5.47, 2.74, -.35, { cast: false });
  box(11.05, .14, .07, darkWood, 0, 2.74, -3.39, { cast: false });
  box(11.0, .16, .05, midWood, 0, F + .08, 2.68, { cast: false });
  box(.05, .16, 5.9, midWood, -5.48, F + .08, -.35, { cast: false });
  box(.05, .16, 5.9, midWood, 5.48, F + .08, -.35, { cast: false });
  box(11.0, .16, .05, midWood, 0, F + .08, -3.38, { cast: false });

  /* Thick thatched roof with ridge cap and crossed finials */
  box(12.9, .38, 5.1, thatchMat, 0, 4.02, 1.93, { rx: .441 });
  box(12.9, .38, 5.1, thatchMat, 0, 4.02, -2.63, { rx: -.441 });
  box(12.84, .12, 5.0, thatchTrim, 0, 4.22, 1.84, { rx: .441, cast: false });
  box(12.84, .12, 5.0, thatchTrim, 0, 4.22, -2.54, { rx: -.441, cast: false });
  cyl(.2, .2, 13.0, 10, thatchTrim, 0, 5.02, -.35, { rz: M / 2 });
  [-6.18, 6.18].forEach(x => {
    box(.1, 1.12, .1, darkWood, x, 5.32, -.35, { rz: .5, cast: false });
    box(.1, 1.12, .1, darkWood, x, 5.32, -.35, { rz: -.5, cast: false });
  });
  [.55, 1.9, 3.15].forEach(z => {
    const y = 4.163 - .472 * (z - 2.011);
    box(13.0, .055, .055, thatchTrim, 0, y, z, { rx: .441, cast: false });
  });
  /* Eave rafters, fascia boards, gutter and downpipe */
  for (let i = 0; i < 13; i++) {
    const rx = -6 + i;
    box(.07, .07, 1.2, darkWood, rx, 2.55, 4.0, { rx: .441, cast: false });
    box(.07, .07, 1.2, darkWood, rx, 2.55, -4.7, { rx: -.441, cast: false });
  }
  box(13.0, .26, .06, darkWood, 0, 2.56, 4.24, { cast: false });
  box(13.0, .26, .06, darkWood, 0, 2.56, -4.94, { cast: false });
  cyl(.07, .07, 13.0, 8, darkWood, 0, 2.36, 4.32, { rz: M / 2, cast: false });
  cyl(.045, .045, 2.25, 8, darkWood, 6.3, 1.2, 4.32, { cast: false });
  cyl(.05, .05, .3, 8, darkWood, 6.3, 2.33, 4.28, { rx: M / 2, cast: false });
  gable(5.4, 2.86, -.35, 4.02, 2.24, gablePlaster);
  gable(-5.4, 2.86, -.35, 4.02, 2.24, gablePlaster);
  box(.16, 2.08, .16, darkWood, 5.48, 3.9, -.35);
  box(.16, 2.08, .16, darkWood, -5.48, 3.9, -.35);
  box(.1, .12, 7.9, darkWood, 5.5, 2.92, -.35, { cast: false });
  box(.1, .12, 7.9, darkWood, -5.5, 2.92, -.35, { cast: false });

  /* Engawa deck, posts and low rails */
  box(10.6, .14, 1.5, floorWood, 0, .17, 3.34);
  box(10.7, .14, .06, darkWood, 0, .17, 4.12, { cast: false });
  box(10.7, .09, .08, darkWood, 0, .11, 4.08, { cast: false });
  box(10.6, .05, .05, midWood, 0, .245, 4.05, { cast: false });
  [-4.95, -1.75, .45, 4.9].forEach(x => {
    cyl(.06, .075, 2.6, 8, darkWood, x, 1.52, 3.98);
    box(.24, .13, .24, stoneMat, x, .02, 3.98, { cast: false });
  });
  box(10.7, .13, .13, darkWood, 0, 2.8, 3.98, { cast: false });
  box(1.05, .07, .07, midWood, -4.38, .77, 4.04, { cast: false });
  box(3.95, .07, .07, midWood, 2.86, .77, 4.04, { cast: false });
  [-4.9, -3.85, .9, 2.8, 4.8].forEach(x => box(.07, .55, .07, midWood, x, .51, 4.04, { cast: false }));
  box(.95, .11, .52, stoneMat, -2.98, .025, 4.38, { cast: false });
  box(1.1, .09, .5, stoneMat, -2.98, -.01, 4.86, { cast: false });

  /* ---------- floors, partitions and ceiling ---------- */
  plane(5.9, 3.88, floorWood, -2.35, F + .006, .59, { rx: -M / 2 });
  plane(4.7, 3.88, tatamiMat, 2.95, F + .008, .59, { rx: -M / 2 });
  plane(4.7, 1.88, floorWood, -2.95, F + .006, -2.29, { rx: -M / 2 });
  plane(2.0, 1.88, bathTileMat, .4, F + .008, -2.29, { rx: -M / 2 });
  plane(3.9, 1.88, tatamiMat, 3.35, F + .008, -2.29, { rx: -M / 2 });
  box(2.2, .04, .14, midWood, -.65, F + .012, 2.5, { cast: false });

  const IT = .11;
  /* Cross partition at z = -1.35: kitchen door, bath door and guest door */
  [[-5.3, -4.5], [-3.5, .7], [1.3, 2.4], [3.3, 5.3]].forEach(([a, b]) => wallX(a, b, -1.35, F, 2.86, IT, inPlaster));
  [[-4.5, -3.5, 2.15], [.7, 1.3, 2.10], [2.4, 3.3, 2.10]].forEach(([a, b, y0]) => wallX(a, b, -1.35, y0, 2.86, IT, inPlaster));
  [-.6, 1.4].forEach(x => wallZ(-3.23, -1.41, x, F, 2.86, IT, inPlaster));
  [[-4.5, -3.5], [.7, 1.3], [2.4, 3.3]].forEach(([a, b]) => {
    box(.09, 2.12, .16, darkWood, a, F + 1.06, -1.35);
    box(.09, 2.12, .16, darkWood, b, F + 1.06, -1.35);
    box(b - a + .09, .08, .16, darkWood, (a + b) / 2, 2.13, -1.35);
  });
  /* Living / tatami divider with a wide opening and parked shoji screen */
  wallZ(-1.35, .35, .6, F, 2.86, .10, inPlaster);
  box(.12, .20, 3.9, darkWood, .6, 2.74, .59, { cast: false });
  box(.14, 2.56, .14, darkWood, .6, F + 1.28, .38);
  box(.14, 2.56, .14, darkWood, .6, F + 1.28, 2.48);
  plane(1.62, 2.05, shojiMat, .535, F + 1.05, -.48, { ry: -M / 2 });
  box(.05, 2.05, .06, darkWood, .50, F + 1.05, -.48, { cast: false });
  /* Parked sliding doors and kitchen noren */
  box(.5, 2.0, .05, midWood, -4.76, F + 1.03, -1.29);
  plane(.42, 1.78, shojiMat, -4.76, F + 1.03, -1.26);
  box(.5, 2.0, .05, midWood, .34, F + 1.03, -1.29);
  plane(.36, 1.5, frostedMat, .34, F + 1.1, -1.26);
  plane(.8, 2.0, shojiMat, 3.72, F + 1.03, -1.29);
  box(.9, .04, .04, darkWood, -4.0, 2.43, -1.26, { cast: false });
  [-4.3, -4.0, -3.7].forEach((x, i) => box(.28, .42, .025, indigo, x, 2.19, -1.26, { cast: false }));
  /* Parallel ceiling beams and dark timber ceiling */
  box(10.8, .08, 5.86, ceilWood, 0, 2.84, -.35);
  [-2.4, -1.0, .35, 1.7].forEach(z => box(10.7, .16, .16, darkWood, 0, 2.74, z, { cast: false }));
  [-3.5, -1.2, .6, 2.9, 4.6].forEach(x => box(.14, .14, 5.8, darkWood, x, 2.73, -.35, { cast: false }));

  /* ---------- irori living room ---------- */
  const hx = -2.45, hz = .62;
  box(1.4, .16, .16, darkWood, hx, F + .08, hz - .62);
  box(1.4, .16, .16, darkWood, hx, F + .08, hz + .62);
  box(.16, .16, 1.08, darkWood, hx - .62, F + .08, hz);
  box(.16, .16, 1.08, darkWood, hx + .62, F + .08, hz);
  box(1.08, .05, 1.08, ashMat, hx, F + .025, hz, { cast: false });
  const embers = sphere(.23, emberMat, hx, F + .1, hz, { sx: 1.25, sy: .32, sz: 1.25, seg: 12, cast: false });
  cyl(.055, .065, .78, 8, darkWood, hx - .05, F + .16, hz, { rz: M / 2, ry: .4, cast: false });
  cyl(.05, .06, .72, 8, darkWood, hx + .06, F + .18, hz, { rz: M / 2, ry: -.55, cast: false });
  sphere(.25, iron, hx, F + .62, hz, { sy: .78, seg: 14, cast: false });
  cyl(.2, .23, .06, 14, iron, hx, F + .81, hz, { cast: false });
  cyl(.21, .21, .025, 14, iron, hx, F + .85, hz, { cast: false });
  box(.3, .03, .04, iron, hx, F + .88, hz, { cast: false });
  cyl(.012, .012, .2, 6, iron, hx, F + .94, hz, { cast: false });
  cyl(.014, .014, 1.64, 6, iron, hx, F + 1.66, hz, { cast: false });
  box(.32, .07, .09, midWood, hx, F + 1.02, hz, { cast: false });
  /* Benches and cushions around the hearth */
  [[1.6, -1], [-.38, 1]].forEach(([z, side]) => {
    box(1.9, .08, .45, midWood, hx, F + .29, z);
    box(.1, .28, .4, midWood, hx - .78, F + .14, z);
    box(.1, .28, .4, midWood, hx + .78, F + .14, z);
    if (side > 0) {
      rbox(.58, .09, .42, .04, indigo, hx - .45, F + .375, z);
      rbox(.58, .09, .42, .04, ochre, hx + .45, F + .375, z);
    }
  });
  /* Firewood stack beside the hearth */
  [-.1, .02, .14].forEach((dz, i) => cyl(.05, .055, .6, 8, barkMat, -4.2, F + .06 + (i === 1 ? .09 : 0), 1.6 + dz, { rz: M / 2, cast: false }));
  /* Tansu chest, scroll and low cabinet */
  rbox(.55, 1.0, 1.65, .025, darkWood, -4.96, F + .53, -.35);
  box(.6, .06, 1.7, darkWood, -4.96, F + .03, -.35, { cast: false });
  [.22, .52, .82].forEach(y => {
    box(.035, .25, 1.42, midWood, -4.665, F + y, -.35, { cast: false });
    box(.04, .07, .16, iron, -4.64, F + y, -.35, { cast: false });
  });
  plane(.56, 1.35, mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" }), -5.325, F + 1.72, -.35, { ry: M / 2 });
  box(.04, .04, .64, darkWood, -5.295, F + 2.39, -.35, { cast: false });
  box(.04, .04, .64, darkWood, -5.295, F + 1.05, -.35, { cast: false });
  rbox(1.25, .7, .36, .025, midWood, -1.25, F + .35, -1.12);
  box(1.1, .035, .3, darkWood, -1.25, F + .7175, -1.12, { cast: false });
  cyl(.1, .13, .34, 12, ceramic, -1.55, F + .9, -1.12);
  sphere(.055, ochre, -1.55, F + 1.14, -1.12, { sy: .8, seg: 8, cast: false });
  box(.32, .18, .24, darkWood, -.95, F + .81, -1.12);
  /* Entry bench, basket and umbrella stand */
  rbox(.45, .24, .32, .03, ochre, -3.75, F + .12, 2.2);
  box(.36, .08, .26, white, -3.75, F + .28, 2.2, { cast: false });
  cyl(.12, .14, .46, 10, midWood, -2.25, F + .23, 2.32);
  cyl(.02, .02, .78, 6, darkWood, -2.2, F + .68, 2.28, { rz: .08 });
  cyl(.02, .02, .72, 6, indigo, -2.31, F + .65, 2.34, { rz: -.1 });

  /* ---------- tatami room with alcove ---------- */
  const tx = 3.05, tz = .35;
  rbox(1.3, .07, .82, .025, midWood, tx, F + .30, tz);
  box(1.1, .05, .04, darkWood, tx, F + .24, tz - .32, { cast: false });
  box(1.1, .05, .04, darkWood, tx, F + .24, tz + .32, { cast: false });
  box(.04, .05, .62, darkWood, tx - .5, F + .24, tz, { cast: false });
  box(.04, .05, .62, darkWood, tx + .5, F + .24, tz, { cast: false });
  [[-.55, -.32], [.55, -.32], [-.55, .32], [.55, .32]].forEach(([dx, dz]) => box(.09, .27, .09, darkWood, tx + dx, F + .135, tz + dz));
  box(.52, .025, .32, darkWood, tx + .05, F + .345, tz, { cast: false });
  sphere(.085, ceramic, tx - .08, F + .4, tz, { sy: .8, seg: 12 });
  cyl(.026, .032, .05, 8, ceramic, tx - .08, F + .49, tz, { cast: false });
  box(.14, .02, .03, ceramic, tx + .07, F + .4, tz, { cast: false });
  cyl(.04, .032, .06, 10, white, tx + .2, F + .385, tz + .06, { cast: false });
  cyl(.04, .032, .06, 10, white, tx + .34, F + .385, tz - .06, { cast: false });
  rbox(.68, .1, .62, .04, indigo, tx, F + .06, tz + 1.0);
  rbox(.68, .1, .62, .04, ochre, tx, F + .06, tz - .85);
  /* Tokonoma platform, hanging scroll, vase and branches */
  box(.58, .14, 1.75, darkWood, 5.04, F + .07, .25);
  plane(.54, 1.28, mat("#ffffff", { map: scrollTex2, roughness: .9, side: "double" }), 5.325, F + 1.68, .25, { ry: -M / 2 });
  box(.04, .04, .62, darkWood, 5.295, F + 2.33, .25, { cast: false });
  box(.04, .04, .62, darkWood, 5.295, F + 1.03, .25, { cast: false });
  cyl(.1, .14, .42, 12, ceramic, 5.0, F + .35, .8);
  cyl(.012, .018, .72, 6, darkWood, 5.0, F + .72, .8, { rz: .2, rx: .1, cast: false });
  cyl(.01, .015, .62, 6, darkWood, 4.98, F + .7, .8, { rz: -.26, rx: -.1, cast: false });
  [[4.92, 1.07, .74], [5.06, 1.12, .86], [4.99, 1.0, .92]].forEach(([x, y, z]) => sphere(.052, ochre, x, F + y, z, { seg: 8, cast: false }));
  rbox(1.25, .82, .4, .025, midWood, 4.15, F + .41, -1.1);
  [.58, .28].forEach((y, i) => {
    box(.56, .25, .03, darkWood, 3.85, F + y, -.89, { cast: false });
    box(.56, .25, .03, darkWood, 4.45, F + y, -.89, { cast: false });
    box(.12, .05, .04, iron, 3.85, F + y, -.87, { cast: false });
    box(.12, .05, .04, iron, 4.45, F + y, -.87, { cast: false });
  });
  cyl(.14, .11, .16, 12, ceramic, 4.2, F + .9, -1.1);
  sphere(.07, white, 4.42, F + .89, -1.1, { sy: .7, seg: 10, cast: false });
  /* Paper floor lamp in the corner: timber frame around a paper shade */
  cyl(.16, .18, .04, 12, darkWood, 4.72, F + .02, 2.08);
  cyl(.022, .022, .95, 8, darkWood, 4.72, F + .5, 2.08);
  cyl(.2, .25, .42, 12, mat("#f6ead0", { map: textures.plaster({ base: "#f6ead0", rx: 1, ry: 1, seed: 41 }), emissive: "#ffe0a8", emissiveIntensity: .55, roughness: .9 }), 4.72, F + 1.18, 2.08);
  [[.24, 0], [-.24, 0], [0, .24], [0, -.24]].forEach(([dx, dz]) => box(.025, .44, .025, darkWood, 4.72 + dx, F + 1.18, 2.08 + dz, { cast: false }));
  cyl(.21, .21, .025, 12, darkWood, 4.72, F + 1.4, 2.08, { cast: false });
  cyl(.26, .26, .025, 12, darkWood, 4.72, F + .96, 2.08, { cast: false });

  /* ---------- guest room behind the tatami room ---------- */
  rbox(1.05, .13, 1.65, .04, white, 3.5, F + .07, -2.3);
  rbox(.98, .07, 1.05, .03, indigo, 3.5, F + .17, -2.02);
  rbox(.5, .12, .3, .05, white, 3.5, F + .19, -2.96);
  box(.35, .8, 1.0, midWood, 5.1, F + .4, -2.5);
  cyl(.11, .14, .3, 12, ceramic, 5.1, F + .95, -2.75);
  box(.26, .14, .2, darkWood, 5.1, F + .87, -2.25, { cast: false });

  /* ---------- kitchen ---------- */
  box(3.3, .82, .58, midWood, -3.2, F + .41, -2.93);
  box(3.3, .08, .04, darkWood, -3.2, F + .06, -2.62, { cast: false });
  box(3.42, .07, .66, counterMat, -3.2, F + .855, -2.93);
  box(1.2, .45, .02, bathTileMat, -2.15, F + 1.12, -3.215, { cast: false });
  box(.7, .45, .02, bathTileMat, -4.47, F + 1.12, -3.215, { cast: false });
  box(1.4, .04, .08, darkWood, -3.45, 1.29, -3.21, { cast: false });
  [-4.6, -3.75, -2.9, -2.05].forEach(x => {
    box(.72, .6, .035, midWood, x, F + .43, -2.625, { cast: false });
    box(.18, .035, .045, iron, x, F + .62, -2.6, { cast: false });
  });
  box(.64, .06, .4, steel, -3.85, F + .92, -2.92);
  box(.64, .035, .04, steel, -3.85, F + .9675, -2.74, { cast: false });
  box(.64, .035, .04, steel, -3.85, F + .9675, -3.10, { cast: false });
  box(.04, .035, .32, steel, -4.15, F + .9675, -2.92, { cast: false });
  box(.04, .035, .32, steel, -3.55, F + .9675, -2.92, { cast: false });
  box(.56, .02, .32, mat("#7d8a8d", { map: textures.gravel({ photo: "metal", base: "#7d8a8d", dark: "#5f6b6e", light: "#9aa7aa", rx: 2, ry: 2 }), roughness: .35, metalness: .5 }), -3.85, F + .955, -2.92, { cast: false });
  cyl(.018, .018, .34, 8, steel, -3.85, F + 1.06, -3.13, { cast: false });
  box(.22, .035, .035, steel, -3.74, F + 1.22, -3.13, { cast: false });
  box(.72, .055, .5, iron, -2.3, F + .915, -2.93, { cast: false });
  [-2.48, -2.12].forEach(x => {
    cyl(.13, .13, .028, 12, iron, x, F + .955, -2.93, { cast: false });
    [-.06, 0, .06].forEach(dz => box(.24, .012, .018, iron, x, F + .975, -2.93 + dz, { cast: false }));
  });
  cyl(.13, .15, .2, 12, iron, -2.14, F + 1.05, -2.9, { cast: false });
  cyl(.14, .14, .03, 12, iron, -2.14, F + 1.16, -2.9, { cast: false });
  box(.06, .025, .02, iron, -2.3, F + 1.1, -2.9, { cast: false });
  box(.06, .025, .02, iron, -1.98, F + 1.1, -2.9, { cast: false });
  rbox(.3, .26, .3, .04, white, -1.72, F + 1.02, -2.95);
  box(.4, .035, .28, hinoki, -4.55, F + .91, -2.92, { cast: false });
  box(.22, .18, .08, darkWood, -4.84, F + 1.02, -3.13, { cast: false });
  rbox(.62, 1.42, .64, .05, white, -1.03, F + .71, -2.93);
  box(.025, .5, .045, steel, -1.34, F + .95, -2.6, { cast: false });
  box(.6, .012, .01, darkWood, -1.03, F + .62, -2.6, { cast: false });
  [1.55, 1.98].forEach(y => box(1.05, .05, .24, midWood, -2.05, F + y, -3.13));
  [[-2.45, .18, ceramic], [-2.15, .24, ochre], [-1.85, .18, white]].forEach(([x, hh, m]) => cyl(.06, .07, hh, 10, m, x, F + 1.575 + hh / 2, -3.13, { cast: false }));
  [[-2.32, ceramic], [-2.04, white]].forEach(([x, m], i) => cyl(.11, .06, .08, 12, m, x, F + 2.045, -3.13, { cast: false }));
  box(1.36, .05, .14, darkWood, -3.45, 1.27, -3.22, { cast: false });
  cyl(.06, .07, .12, 8, ochre, -3.9, 1.355, -3.2, { cast: false });
  sphere(.075, leafMats[1], -3.9, 1.46, -3.2, { sy: .8, seg: 8, cast: false });
  cyl(.055, .065, .11, 8, white, -3.12, 1.35, -3.2, { cast: false });
  sphere(.06, leafMats[0], -3.12, 1.44, -3.2, { sy: .8, seg: 8, cast: false });

  /* ---------- rebuilt bath ---------- */
  box(1.98, 1.12, .02, bathTileMat, .4, F + .56, -3.225, { cast: false });
  box(.02, 1.3, 1.86, bathTileMat, -.54, F + .65, -2.33, { cast: false });
  box(.02, 1.3, 1.86, bathTileMat, 1.34, F + .65, -2.33, { cast: false });
  rbox(1.15, .62, .78, .08, hinoki, .35, F + .36, -2.82);
  box(1.15, .06, .07, hinoki, .35, F + .68, -2.45, { cast: false });
  box(1.15, .06, .07, hinoki, .35, F + .68, -3.19, { cast: false });
  box(.07, .06, .64, hinoki, -.205, F + .68, -2.82, { cast: false });
  box(.07, .06, .64, hinoki, .905, F + .68, -2.82, { cast: false });
  plane(.98, .62, bathWaterMat, .35, F + .685, -2.82, { rx: -M / 2 });
  box(.3, .025, .42, indigo, .82, F + .7275, -2.65, { cast: false });
  rbox(.46, .055, .3, .02, hinoki, 1.02, F + .21, -2.35);
  [[-.17, -.1], [.17, -.1], [-.17, .1], [.17, .1]].forEach(([dx, dz]) => box(.04, .18, .04, hinoki, 1.02 + dx, F + .09, -2.35 + dz, { cast: false }));
  cyl(.14, .12, .18, 12, hinoki, .98, F + .1, -2.05);
  box(.05, .02, .36, hinoki, 1.06, F + .24, -2.25, { ry: .5, cast: false });
  cyl(.016, .016, .4, 8, steel, 1.28, F + .7, -3.05, { cast: false });
  box(.2, .03, .03, steel, 1.19, F + .93, -3.05, { cast: false });
  cyl(.02, .02, .08, 8, steel, .95, F + .72, -3.05, { cast: false });
  plane(.55, .7, mirrorMat, 1.324, F + 1.45, -2.85, { ry: -M / 2 });
  box(.025, .05, .62, hinoki, 1.318, F + 1.825, -2.85, { cast: false });
  box(.025, .05, .62, hinoki, 1.318, F + 1.075, -2.85, { cast: false });
  box(.025, .75, .05, hinoki, 1.318, F + 1.45, -3.15, { cast: false });
  box(.025, .75, .05, hinoki, 1.318, F + 1.45, -2.55, { cast: false });
  box(.22, .04, .6, midWood, 1.23, F + 1.02, -2.85, { cast: false });
  cyl(.04, .045, .2, 8, white, 1.22, F + 1.14, -2.72, { cast: false });
  cyl(.04, .045, .18, 8, indigo, 1.22, F + 1.13, -2.96, { cast: false });

  /* ---------- engawa details ---------- */
  box(1.15, .07, .42, midWood, 2.95, .42, 3.32);
  box(.07, .16, .36, midWood, 2.45, .32, 3.32);
  box(.07, .16, .36, midWood, 3.45, .32, 3.32);
  box(.5, .025, .3, darkWood, 2.95, .4675, 3.3, { cast: false });
  sphere(.08, ceramic, 2.85, .55, 3.3, { sy: .8, seg: 10 });
  cyl(.04, .032, .05, 10, white, 3.1, .53, 3.25, { cast: false });
  cyl(.04, .032, .05, 10, white, 3.22, .53, 3.33, { cast: false });
  rbox(.55, .07, .5, .03, indigo, 3.82, .275, 3.35);
  cyl(.16, .2, .32, 12, ceramic, -4.5, .4, 3.4);
  const potLeafA = sphere(.26, leafMats[1], -4.5, .78, 3.4, { sy: .9, seg: 10 });
  sway.push({ m: potLeafA, x: -4.5, z: 3.4, y: .78, ph: 1.2, amp: .012 });
  cyl(.14, .18, .28, 12, darkWood, 4.55, .38, 3.42);
  const potLeafB = sphere(.22, leafMats[2], 4.55, .72, 3.42, { sy: .9, seg: 10 });
  sway.push({ m: potLeafB, x: 4.55, z: 3.42, y: .72, ph: 2.7, amp: .011 });
  rbox(.11, .05, .26, .02, darkWood, -2.62, .265, 3.25, { ry: .15, cast: false });
  rbox(.11, .05, .26, .02, darkWood, -2.4, .265, 3.32, { ry: -.1, cast: false });

  /* Interior point lights and gentle steam */
  light.point("#ffc98a", .85, hx, F + 1.0, hz, { distance: 8, decay: 1.35 });
  light.point("#ffe4b8", .55, 4.45, F + 1.4, 2.0, { distance: 6.5, decay: 1.3 });
  light.point("#ffe7c2", .65, -3.0, 2.5, -2.05, { distance: 7, decay: 1.3 });
  light.point("#e6f0f2", .4, .5, 2.25, -2.35, { distance: 5, decay: 1.4 });
  const steamMat = basic("#ffffff", { transparent: true, opacity: .1, side: "double", depthWrite: false, fog: false });
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const m = sphere(.13, steamMat, hx, F + .9, hz, { seg: 8, cast: false, receive: false });
    m.scale.setScalar(.35);
    steam.push(m);
  }

  ctx.onFrame(now => {
    if (reduceMotion) return;
    const t = now * .001;
    ambClock += .016;
    for (let i = 0; i < steam.length; i++) {
      const p = ((t * .15 + i / steam.length) % 1 + 1) % 1;
      const m = steam[i];
      m.position.set(hx + Math.sin(p * 5.6 + i * 1.7) * .08 + p * .1, F + .86 + p * 1.05, hz + Math.cos(p * 4.9 + i) * .06);
      const s = .16 + p * .34;
      m.scale.set(s, s * .9, s);
    }
    steamMat.opacity = .09;
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i], a = t * (.55 + (i % 4) * .07) + s.ph;
      s.m.position.x = s.x + Math.sin(a) * s.amp;
      s.m.position.z = s.z + Math.cos(a * .8 + .5) * s.amp * .7;
    }
    const pulse = 1 + Math.sin(t * 1.8) * .035;
    embers.scale.set(1.25 * pulse, .32 * pulse, 1.25 * pulse);
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Arrival", title: "A thatched farmhouse on the Aso plateau",
        text: "This 1920s farmhouse sits behind a low stone wall, its thick thatched roof framed by open grass fields.",
        eye: V(-1.7, 1.98, 11.3), look: V(.45, 2.35, .35), hold: 3.4
      },
      {
        key: "Irori", title: "Irori hearth at the centre of the home",
        text: "An iron pot hangs over the sunken hearth in the living room, with low benches, old beams and a garden view.",
        eye: V(-.35, 1.88, 1.95), look: V(hx, F + .42, hz), hold: 3.1, travel: 5.0,
        via: [V(-1.3, 1.98, 8.8), V(-1.05, 1.94, 6.2), V(-1.2, 1.9, 4.1), V(-1.02, 1.88, 3.25), V(-.68, 1.88, 2.35)]
      },
      {
        key: "Tatami", title: "Tatami room with an alcove",
        text: "New tatami mats cover the tatami room, where a low table and tea set sit beside the hanging scroll.",
        eye: V(1.6, 1.88, 1.85), look: V(3.35, .85, .25), hold: 3.1, travel: 3.8,
        via: [V(.62, 1.88, 1.9)]
      },
      {
        key: "Kitchen", title: "Kitchen with a window over the sink",
        text: "The renewed kitchen keeps a simple farmhouse layout, with a sink under the window, a gas stove and open shelves for jars.",
        eye: V(-3.95, 1.88, -1.72), look: V(-3.25, 1.05, -3.1), hold: 3.1, travel: 5.0,
        via: [V(.55, 1.88, 1.9), V(-1.2, 1.9, 1.8), V(-3.7, 1.9, .8), V(-4.05, 1.88, -.8)]
      },
      {
        key: "Bath", title: "Rebuilt bath with a hinoki tub",
        text: "The bath has a deep hinoki tub, tiled walls, a low stool and a bucket beside the frosted window.",
        eye: V(.98, 1.86, -1.75), look: V(.45, F + .5, -2.8), hold: 3.0, travel: 5.2,
        via: [V(-4.0, 1.88, -.8), V(-3.85, 1.9, .7), V(-1.2, 1.9, 1.7), V(.45, 1.88, 1.75), V(1.05, 1.86, .8), V(1.05, 1.86, -.85)]
      },
      {
        key: "Plateau", title: "The plateau beyond the engawa",
        text: "From the engawa, open grass fields roll toward the stone wall and the broad volcanic ridges of the Aso plateau.",
        eye: V(1.15, 1.86, 3.25), look: V(.55, 1.45, 26), hold: 3.4, travel: 5.4,
        via: [V(1.0, 1.86, -.6), V(.95, 1.9, .9), V(.15, 1.9, 2.0), V(-.85, 1.88, 2.95), V(.15, 1.86, 3.3)]
      }
    ]
  };
};
