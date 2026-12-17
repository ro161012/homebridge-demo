/* Hachimantai, Iwate — sample L-shaped thatched magariya with stable wing, irori, tatami rooms and mountain garden.
   Sample 3D tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["hachimantai"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, Hachimantai ridges and daylight ---------- */
  sky("#86acd4", "#cfdfe6", "#e9e5d6", { fog: "#dbe3e2", fogNear: 40, fogFar: 155 });
  light.hemi("#d3e4f2", "#5d5847", 0.52);
  const sun = light.dir("#ffe3b4", 2.1, -10, 13, 10, { tx: 0, ty: 1.5, tz: 0, size: 18, map: 1024 });
  const fireLight = light.point("#ffb46c", 1.05, -3.9, 0.95, -0.2, { distance: 6.5, decay: 1.35 });
  const kitchenLight = light.point("#ffe4bd", 0.55, 0.1, 2.2, 0.8, { distance: 6, decay: 1.5 });
  const bathLight = light.point("#f4ead8", 0.48, 2.15, 2.15, -2.1, { distance: 4.5, decay: 1.6 });
  const stableLight = light.point("#ffd39a", 0.62, 4.55, 2.05, 1.45, { distance: 5.5, decay: 1.5 });

  const hillMat = mat("#5d7863", { roughness: .97 });
  const hillMat2 = mat("#6b816b", { roughness: .97 });
  const farMat = mat("#7f95a1", { roughness: .98 });
  const snowCapMat = mat("#e8eef0", { roughness: .9 });
  cyl(3, 26, 20, 20, hillMat2, -26, 8, -68, { cast: false, receive: false });
  cyl(4, 22, 16, 20, hillMat, -8, 6, -62, { cast: false, receive: false });
  cyl(30, 30, 15, 20, hillMat, 22, 5, -76, { cast: false, receive: false });
  cyl(2, 18, 22, 20, farMat, 3, 9, -90, { cast: false, receive: false });
  cyl(1.1, 4.7, 3.8, 20, snowCapMat, 3, 18.9, -90, { cast: false, receive: false });
  cyl(2.5, 17, 17, 18, farMat, -34, 6.5, -84, { cast: false, receive: false });
  sphere(24, mat("#7d8f94", { roughness: .98 }), 34, 2.2, -48, { sx: 1.25, sy: .38, sz: .8, seg: 20, cast: false, receive: false });

  /* ---------- shared materials and procedural textures ---------- */
  const ext = mat("#e7dfce", { map: textures.plaster({ base: "#e7dfce", seed: 7, rx: 3, ry: 1 }), roughness: .93 });
  const intPlaster = mat("#e9e1d1", { map: textures.plaster({ base: "#e9e1d1", seed: 11, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4a3729", { map: textures.wood({ base: "#4a3729", dark: "#30231a", light: "#634b39", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#ffffff", { map: textures.wood({ base: "#987151", dark: "#755438", light: "#b38c69", planks: 5, rx: 3, ry: 2, seed: 4 }), roughness: .78 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#b2855a", dark: "#8a6340", light: "#c9a074", planks: 7, rx: 4, ry: 4, seed: 3 }), roughness: .7 });
  const boardClad = mat("#3f3227", { map: textures.wood({ base: "#3f3227", dark: "#2a2018", light: "#574535", planks: 8, rx: 4, ry: 1, seed: 6 }), roughness: .9 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#a18152", dark: "#6f5736", light: "#c2a272", rx: 5, ry: 3, seed: 8 }), roughness: .96 });
  const ridgeMat = mat("#3d2f23", { roughness: .85 });
  const stoneMat = mat("#8e8c82", { map: textures.stone({ base: "#8e8c82", dark: "#65635b", light: "#aaa79c", rx: 2, ry: 2 }), roughness: .95 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#76895a", dark: "#566b42", light: "#93a576", rx: 20, ry: 20, seed: 5 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b8b0a0", dark: "#8f8779", light: "#d5cfc2", rx: 4, ry: 3 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b3ac7d", dark: "#78754f", rx: 2, ry: 2, seed: 14 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efe0", frame: "#5a4231" }), roughness: .9, emissive: "#fff4dc", emissiveIntensity: .18, side: "double" });
  const glassMat = mat("#d7e8ee", { transparent: true, opacity: .22, roughness: .2, side: "double" });
  const frostedMat = mat("#dcebef", { transparent: true, opacity: .58, roughness: .3, emissive: "#e8f4f4", emissiveIntensity: .3, side: "double" });
  const earthTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#8d7758"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 360; i++) { g.fillStyle = i % 3 ? "rgba(60,45,28,.16)" : "rgba(205,188,156,.13)"; g.fillRect((i * 37) % w, (i * 53) % h, 2, 2); }
    for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(40,30,18,.08)"; g.fillRect((i * 43) % w, 0, 3, h); }
  }, { rx: 4, ry: 4 });
  const earthMat = mat("#ffffff", { map: earthTex, roughness: .98 });
  const tileTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#ddd3bf"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b8ac95"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(3, 3, 26, 3);
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(120,104,82,.07)"; g.fillRect((i * 19) % w, (i * 31) % h, 3, 2); }
  }, { rx: 2, ry: 2 });
  const bathTileMat = mat("#ffffff", { map: tileTex, roughness: .5 });
  const waterMat = mat("#8fb4b2", { map: textures.water({ base: "#6f9794", light: "#b7d1cb", dark: "#3e6160", rx: 2, ry: 1, seed: 5 }), roughness: .15, metalness: .1, transparent: true, opacity: .84 });
  const whiteMat = mat("#f2efe7", { roughness: .55 });
  const ceramicMat = mat("#e8e1d3", { roughness: .35 });
  const ironMat = mat("#2e3032", { roughness: .5, metalness: .45 });
  const steelMat = mat("#a8afb3", { roughness: .35, metalness: .65 });
  const copperMat = mat("#b07b52", { roughness: .4, metalness: .55 });
  const ashMat = mat("#8b857b", { roughness: .98 });
  const strawMat = mat("#c8ac6c", { map: textures.grass({ base: "#c8ac6c", dark: "#9f8548", light: "#dfc78b", rx: 3, ry: 2, seed: 17 }), roughness: .96 });
  const plantMats = [mat("#3f5f38", { roughness: .95 }), mat("#4c6e42", { roughness: .95 }), mat("#335231", { roughness: .95 })];
  const pineMats = [mat("#355540", { roughness: .96 }), mat("#42654a", { roughness: .96 })];
  const trunkMat = mat("#5a4332", { roughness: .9 });
  const mapleMats = [mat("#b4532a", { roughness: .92 }), mat("#c9752f", { roughness: .92 }), mat("#9b3f28", { roughness: .92 })];
  const scrollTex = tex(96, 160, (g, w, h) => {
    g.fillStyle = "#f2ead8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(70,62,48,.22)"; g.lineWidth = 2; g.strokeRect(7, 7, w - 14, h - 14);
    g.strokeStyle = "rgba(34,32,28,.72)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(30, 118); g.quadraticCurveTo(46, 62, 62, 108); g.quadraticCurveTo(68, 84, 58, 52); g.stroke();
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(44, 112); g.quadraticCurveTo(32, 96, 28, 84); g.moveTo(55, 92); g.quadraticCurveTo(70, 88, 74, 76); g.stroke();
    g.fillStyle = "rgba(170,58,38,.7)"; g.beginPath(); g.arc(34, 62, 4, 0, 7); g.fill();
  }, { wrap: false });
  const scrollMat = basic("#f7f1e3", { map: scrollTex });
  const fusumaTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#e6dcc9"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(92,74,52,.20)"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8);
    g.fillStyle = "rgba(92,74,52,.14)"; for (let i = 0; i < 4; i++) g.fillRect(18, 20 + i * 22, w - 36, 2);
    g.fillStyle = "rgba(255,252,240,.22)"; g.fillRect(8, 10, w - 16, h - 20);
    g.fillStyle = "rgba(48,64,54,.55)"; g.beginPath(); g.arc(92, 92, 15, 0, 7); g.fill();
    g.fillStyle = "rgba(48,64,54,.38)"; g.beginPath(); g.arc(72, 82, 8, 0, 7); g.fill();
  }, { rx: 1, ry: 1 });
  const fusumaMat = mat("#ffffff", { map: fusumaTex, roughness: .9, side: "double" });
  const cabinetMat = mat("#cbb896", { map: textures.wood({ base: "#cbb896", dark: "#a38d6c", light: "#dfcfb1", planks: 3, rx: 1, ry: 1, seed: 13 }), roughness: .72 });
  const counterMat = mat("#ffffff", { map: textures.wood({ base: "#8f7152", dark: "#6b523a", light: "#af9270", planks: 4, rx: 2, ry: 1, seed: 22 }), roughness: .66 });
  const tansuMat = mat("#ffffff", { map: textures.wood({ base: "#5b3e2d", dark: "#3e2a1e", light: "#755540", planks: 2, rx: 1, ry: 1, seed: 19 }), roughness: .74 });
  const lampShade = mat("#fff0cf", { emissive: "#ffdca0", emissiveIntensity: .75, roughness: .9 });
  const paperGlow = basic("#ffe7b5", { side: "double" });
  const cushionIndigo = mat("#3d4e68", { map: textures.fabric({ base: "#3d4e68", dark: "#2a374e", light: "#566983", rx: 2, ry: 2, seed: 21 }), roughness: .94 });
  const cushionRust = mat("#9c5c3f", { map: textures.fabric({ base: "#9c5c3f", dark: "#763f29", light: "#b9795b", rx: 2, ry: 2, seed: 23 }), roughness: .94 });
  const towelMat = mat("#e9e2d2", { roughness: .96 });

  /* ---------- shell helpers ---------- */
  function wallX(x0, x1, z, y0, y1, t, m) { return box(x1 - x0, y1 - y0, t, m, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { return box(t, y1 - y0, z1 - z0, m, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function post(x, z, h, y, m) { return box(.16, h, .16, m || darkWood, x, (y || 0) + h / 2, z); }

  /* ---------- grounds, garden wall and gate ---------- */
  plane(200, 200, grassMat, 0, -.035, 0, { rx: -M / 2, cast: false });
  plane(2.5, 10.8, gravelMat, 1.15, -.012, 8.6, { rx: -M / 2, cast: false });
  plane(5.8, 3.2, gravelMat, -2.8, -.01, 4.9, { rx: -M / 2, cast: false });
  box(13.4, .78, .36, stoneMat, -7.1, .39, 14.0, { cast: false });
  box(11.0, .78, .36, stoneMat, 8.1, .39, 14.0, { cast: false });
  box(13.5, .1, .46, mat("#aaa79b", { roughness: .95 }), -7.1, .8, 14.0, { cast: false });
  box(11.1, .1, .46, mat("#aaa79b", { roughness: .95 }), 8.1, .8, 14.0, { cast: false });
  post(-.45, 14.0, 1.38, 0, darkWood);
  post(2.65, 14.0, 1.38, 0, darkWood);
  box(1.15, .12, .62, ridgeMat, -.45, 1.44, 14.0);
  box(1.15, .12, .62, ridgeMat, 2.65, 1.44, 14.0);
  [[1.15, 12.5], [1.25, 11.35], [1.05, 10.2], [1.2, 9.1], [1.1, 8.0], [1.3, 6.9], [1.15, 5.8], [1.05, 4.7], [1.2, 3.75]].forEach(([x, z], i) => {
    box(.72 + (i % 3) * .1, .07, .52 + (i % 2) * .08, stoneMat, x, .015, z, { ry: (i % 3 - 1) * .14, cast: false });
  });
  [[-2.4, 4.0], [-2.5, 4.85], [-2.3, 5.7]].forEach(([x, z], i) => box(.66, .07, .48, stoneMat, x, .06, z, { ry: (i - 1) * .16, cast: false }));

  /* garden fence on the west side */
  for (let i = 0; i < 5; i++) cyl(.055, .065, 1.1, 7, darkWood, -8.6, .55, 4.2 + i * 2.15, { cast: false });
  box(.06, .07, 8.9, darkWood, -8.6, .82, 8.5, { cast: false });
  box(.06, .07, 8.9, midWood, -8.6, .42, 8.5, { cast: false });

  /* stone lantern, water basin and kitchen garden */
  const lanternX = -5.3, lanternZ = 7.5;
  cyl(.4, .46, .18, 10, stoneMat, lanternX, .09, lanternZ);
  cyl(.09, .13, .78, 8, stoneMat, lanternX, .57, lanternZ);
  box(.46, .1, .46, stoneMat, lanternX, 1.0, lanternZ);
  box(.26, .3, .26, stoneMat, lanternX, 1.2, lanternZ);
  box(.16, .16, .16, paperGlow, lanternX, 1.2, lanternZ, { cast: false, receive: false });
  sphere(.43, stoneMat, lanternX, 1.47, lanternZ, { sy: .36, seg: 8 });
  sphere(.08, stoneMat, lanternX, 1.66, lanternZ, { seg: 8 });
  cyl(.33, .39, .4, 12, stoneMat, -5.9, .2, 4.15);
  cyl(.26, .26, .03, 12, mat("#7aa2a0", { roughness: .12, metalness: .15 }), -5.9, .42, 4.15, { cast: false });
  cyl(.03, .035, 1.15, 7, mat("#83905a", { roughness: .8 }), -5.15, .58, 4.15, { rz: 1.15 });
  for (let r = 0; r < 3; r++) {
    box(3.6, .12, .62, mat("#5b4a34", { roughness: .98 }), 5.5, .02, 7.5 + r * 1.15, { cast: false });
    for (let k = 0; k < 4; k++) sphere(.17, plantMats[(r + k) % 3], 4.1 + k * .9, .2, 7.5 + r * 1.15, { seg: 8, cast: false });
  }

  /* ---------- trees and shrubs ---------- */
  function cedar(x, z, h, s) {
    cyl(.13 * s, .18 * s, h * .44, 8, trunkMat, x, h * .22, z, { cast: false, receive: false });
    for (let k = 0; k < 4; k++) {
      const rr = h * .2 * (1 - k * .19);
      cyl(0, rr, h * .27, 9, pineMats[k % 2], x + (k % 2 ? .12 : -.1), h * (.43 + k * .15), z, { cast: false, receive: false });
    }
  }
  function maple(x, z, s) {
    cyl(.1 * s, .14 * s, 1.8 * s, 7, trunkMat, x, .9 * s, z);
    sphere(.95 * s, mapleMats[0], x, 2.1 * s, z, { sx: 1.15, sy: .72, sz: 1.05, seg: 10 });
    sphere(.62 * s, mapleMats[1], x + .72 * s, 1.8 * s, z + .15, { sx: 1.0, sy: .74, sz: .95, seg: 9 });
    sphere(.56 * s, mapleMats[2], x - .6 * s, 1.75 * s, z - .18, { sx: 1.0, sy: .7, sz: .9, seg: 9 });
  }
  cedar(-12.5, 1.5, 8.5, 1.1);
  cedar(-10.8, -7.5, 9.5, 1.15);
  cedar(8.6, -9.5, 9.0, 1.1);
  cedar(11.8, -1.5, 7.8, 1.0);
  cedar(-6.0, -12.0, 10.5, 1.2);
  cedar(13.5, 10.5, 7.0, .95);
  maple(-7.4, 8.6, 1.05);
  maple(7.6, 9.2, .95);
  const shrubs = [];
  [[-7.2, 2.9, .5], [-8.7, 3.2, .7], [-4.4, 3.6, .38], [6.6, 4.0, .55], [8.3, 3.6, .68], [-9.2, 10.5, .8], [3.9, 11.5, .5], [9.6, 6.2, .62], [-11.0, 6.8, .72], [-3.8, 10.6, .42]].forEach(([x, z, r], i) => {
    const s = sphere(r, plantMats[i % 3], x, r * .62, z, { sx: 1.2, sy: .85, sz: 1.05, seg: 9 });
    shrubs.push({ m: s, rz: 0, ph: i * 1.7 });
  });

  /* ---------- main house exterior shell ---------- */
  const EXT = .14, Y0 = .12, WH = 2.95;
  /* north wall (z = -3.9) with tatami shoji window and bath window openings */
  wallX(-5.8, -1.6, -3.9, .1, WH, EXT, ext);
  wallX(-1.6, 1.3, -3.9, .1, 1.02, EXT, ext);
  wallX(-1.6, 1.3, -3.9, 2.16, WH, EXT, ext);
  wallX(1.3, 1.36, -3.9, .1, WH, EXT, darkWood);
  wallX(1.36, 3.0, -3.9, .1, 1.15, EXT, ext);
  wallX(1.36, 3.0, -3.9, 2.05, WH, EXT, ext);
  /* west wall */
  wallZ(-3.9, 2.2, -5.8, .1, WH, EXT, ext);
  /* east wall shared with the stable wing, with wide doorway to the doma */
  wallZ(-3.9, -2.2, 3.0, .1, WH, EXT, ext);
  wallZ(-2.2, .55, 3.0, .1, WH, EXT, ext);
  wallZ(.55, 1.95, 3.0, 2.05, WH, EXT, ext);
  wallZ(1.95, 2.2, 3.0, .1, WH, EXT, ext);
  /* south wall (z = 2.2) with engawa doorway, kitchen window and corridor window */
  wallX(-5.8, -3.2, 2.2, .1, WH, EXT, ext);
  wallX(-3.2, -2.0, 2.2, 2.15, WH, EXT, ext);
  wallX(-2.0, -1.6, 2.2, .1, WH, EXT, ext);
  wallX(-1.6, .2, 2.2, .1, 1.0, EXT, ext);
  wallX(-1.6, .2, 2.2, 2.2, WH, EXT, ext);
  wallX(.2, 1.3, 2.2, .1, WH, EXT, ext);
  wallX(1.3, 2.05, 2.2, .1, 1.05, EXT, ext);
  wallX(1.3, 2.05, 2.2, 2.1, WH, EXT, ext);
  wallX(2.05, 3.0, 2.2, .1, WH, EXT, ext);

  /* stone foundation, timber posts and lower board cladding */
  box(8.95, .22, .26, stoneMat, -1.4, .11, 2.24, { cast: false });
  box(8.95, .22, .26, stoneMat, -1.4, .11, -3.95, { cast: false });
  box(.26, .22, 6.15, stoneMat, -5.86, .11, -.85, { cast: false });
  [[-5.8, -3.9], [-5.8, 2.2], [3.0, -3.9], [3.0, 2.2]].forEach(([x, z]) => box(.2, WH, .2, darkWood, x, 1.5, z));
  box(8.95, .18, .12, darkWood, -1.4, 2.86, 2.27);
  box(8.95, .18, .12, darkWood, -1.4, 2.86, -3.97);
  box(6.3, .18, .12, darkWood, -5.87, 2.86, -.85);
  box(1.5, .62, .035, boardClad, -4.45, .55, 2.285, { cast: false });
  box(1.5, .62, .035, boardClad, 2.5, .55, 2.285, { cast: false });
  box(.035, .62, 5.8, boardClad, -5.885, .55, -.85, { cast: false });
  box(1.9, .62, .035, boardClad, -4.65, .55, -3.985, { cast: false });

  /* main thatched roof, ridge and gables */
  box(9.8, .28, 4.72, thatchMat, -1.4, 4.175, 1.05, { rx: .621 });
  box(9.8, .28, 4.72, thatchMat, -1.4, 4.175, -2.65, { rx: -.621 });
  box(9.9, .26, .46, ridgeMat, -1.4, 5.62, -.8);
  box(9.86, .12, .18, ridgeMat, -1.4, 2.88, 2.9);
  box(9.86, .12, .18, ridgeMat, -1.4, 2.88, -4.5);
  [ -6.1, 3.3 ].forEach(x => {
    box(.5, .1, .1, ridgeMat, x, 5.82, -.62, { rz: .55 });
    box(.5, .1, .1, ridgeMat, x, 5.82, -.98, { rz: -.55 });
  });
  const gableShape = new T.Shape();
  gableShape.moveTo(-2.2, 2.95); gableShape.lineTo(3.9, 2.95); gableShape.lineTo(.8, 5.4); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#e7dfce", { map: textures.plaster({ base: "#e7dfce", rx: 2, ry: 1, seed: 15 }), roughness: .93, side: "double" });
  [-5.86, 3.06].forEach(x => {
    const gm = new T.Mesh(gableGeo, gableMat);
    gm.rotation.y = M / 2; gm.position.x = x; gm.castShadow = true; gm.receiveShadow = true; ctx.scene.add(gm);
  });
  box(.16, .24, 5.8, darkWood, -5.82, 4.15, -.8);
  box(.16, .24, 5.8, darkWood, 3.02, 4.15, -.8);

  /* exterior windows and frames */
  [-0.9, .6].forEach(x => plane(1.42, 1.14, shojiMat, x, 1.58, -3.82));
  box(2.94, .08, .12, darkWood, -.15, 1.04, -3.8);
  box(2.94, .08, .12, darkWood, -.15, 2.13, -3.8);
  box(.08, 1.16, .12, darkWood, -1.6, 1.58, -3.8);
  box(.08, 1.16, .12, darkWood, -.15, 1.58, -3.8);
  box(.08, 1.16, .12, darkWood, 1.3, 1.58, -3.8);
  plane(1.58, .86, frostedMat, 2.18, 1.6, -3.82);
  box(1.66, .07, .12, darkWood, 2.18, 1.17, -3.8);
  box(1.66, .07, .12, darkWood, 2.18, 2.03, -3.8);
  box(.07, .92, .12, darkWood, 1.39, 1.6, -3.8);
  box(.07, .92, .12, darkWood, 2.97, 1.6, -3.8);
  box(.05, .86, .1, darkWood, 2.18, 1.6, -3.79, { cast: false });
  [-1.15, -.25].forEach(x => plane(.88, 1.16, shojiMat, x, 1.6, 2.12));
  box(1.84, .08, .14, darkWood, -.7, 1.02, 2.13);
  box(1.84, .08, .14, darkWood, -.7, 2.18, 2.13);
  box(.08, 1.24, .14, darkWood, -1.6, 1.6, 2.13);
  box(.08, 1.24, .14, darkWood, .2, 1.6, 2.13);
  box(.08, 1.2, .14, darkWood, -.65, 1.6, 2.13);
  plane(.62, .92, frostedMat, 1.67, 1.57, 2.13);
  box(.78, .07, .12, darkWood, 1.67, 1.06, 2.13);
  box(.78, .07, .12, darkWood, 1.67, 2.08, 2.13);
  box(.07, 1.0, .12, darkWood, 1.3, 1.57, 2.13);
  box(.07, 1.0, .12, darkWood, 2.05, 1.57, 2.13);
  box(.05, .92, .1, darkWood, 1.67, 1.57, 2.14, { cast: false });

  /* engawa deck, posts, beam and low rail */
  box(3.9, .12, 1.15, midWood, -3.65, .24, 2.78);
  box(.22, .26, .26, stoneMat, -5.3, .13, 3.15, { cast: false });
  box(.22, .26, .26, stoneMat, -2.0, .13, 3.15, { cast: false });
  box(.16, 2.3, .16, darkWood, -5.3, 1.45, 3.28);
  box(.16, 2.3, .16, darkWood, -2.0, 1.45, 3.28);
  box(3.6, .13, .13, darkWood, -3.65, 2.56, 3.28);
  [-5.3, -4.85, -4.4, -3.95, -3.5].forEach(x => box(.07, .58, .07, midWood, x, .59, 3.32, { cast: false }));
  box(2.15, .07, .08, midWood, -4.4, .86, 3.32, { cast: false });
  plane(1.05, 1.93, shojiMat, -4.15, 1.15, 2.1);

  /* ---------- interior partitions, floors and ceiling ---------- */
  box(8.66, .12, 6.0, floorWood, -1.4, .06, -.85);
  plane(2.82, 3.24, tatamiMat, -.11, .126, -2.19, { rx: -M / 2, cast: false });
  plane(1.56, 3.25, bathTileMat, 2.15, .127, -2.19, { rx: -M / 2, cast: false });
  box(8.66, .08, 6.0, mat("#9a7b58", { map: textures.wood({ base: "#9a7b58", dark: "#72583e", light: "#b4946e", planks: 8, rx: 5, ry: 4, seed: 29 }), roughness: .86 }), -1.4, 2.9, -.85, { cast: false, receive: false });
  [-2.55, -.85, .75].forEach(z => box(8.62, .16, .18, darkWood, -1.4, 2.79, z, { cast: false }));
  box(.18, .2, 5.9, darkWood, -1.4, 2.77, -.85, { cast: false });

  /* irori room / tatami room partition at x = -1.6, with doorway z .45..1.75 */
  wallZ(-3.9, .45, -1.6, Y0, 2.9, .12, intPlaster);
  wallZ(1.75, 2.2, -1.6, Y0, 2.9, .12, intPlaster);
  box(.12, .75, 1.3, intPlaster, -1.6, 2.525, 1.1);
  post(-1.6, .45, 2.78, Y0);
  post(-1.6, 1.75, 2.78, Y0);
  box(.14, .1, 1.42, darkWood, -1.6, 2.18, 1.1);
  /* tatami room / kitchen partition at z = -0.55, with doorway x -0.85..0.15 */
  wallX(-1.54, -.85, -.55, Y0, 2.9, .12, intPlaster);
  wallX(.15, 1.32, -.55, Y0, 2.9, .12, intPlaster);
  box(.99, .85, .12, intPlaster, -.35, 2.475, -.55);
  post(-.85, -.55, 2.78, Y0);
  post(.15, -.55, 2.78, Y0);
  box(1.1, .1, .14, darkWood, -.35, 2.08, -.55);
  box(.7, 1.95, .05, fusumaMat, -1.18, 1.1, -.64);
  box(.06, .08, .6, darkWood, -.9, .35, -.55);
  /* bath west wall and south wall with door x 1.8..2.5 */
  wallZ(-3.9, -.55, 1.32, Y0, 2.9, .12, intPlaster);
  wallX(1.32, 1.8, -.55, Y0, 2.9, .12, intPlaster);
  wallX(2.5, 3.0, -.55, Y0, 2.9, .12, intPlaster);
  box(.7, .85, .12, intPlaster, 2.15, 2.475, -.55);
  post(1.8, -.55, 2.78, Y0);
  post(2.5, -.55, 2.78, Y0);
  box(.78, .1, .14, darkWood, 2.15, 2.08, -.55);
  box(.44, 1.95, .05, glassMat, 2.73, 1.1, -.48, { cast: false });

  /* ---------- L-shaped stable wing and doma ---------- */
  const SY = .05;
  box(2.86, .1, 5.26, earthMat, 4.4, 0, .4, { cast: false });
  wallX(3.0, 5.8, -2.2, .02, 2.68, .12, boardClad);
  wallZ(-2.2, 3.0, 5.8, .02, 2.68, .12, boardClad);
  wallZ(2.2, 3.0, 3.0, .02, 2.68, .12, boardClad);
  wallX(3.0, 3.34, 3.0, .02, 2.68, .12, boardClad);
  wallX(5.58, 5.8, 3.0, .02, 2.68, .12, boardClad);
  wallX(3.34, 5.58, 3.0, 2.28, 2.68, .12, darkWood);
  [[3.06, -2.2], [5.72, -2.2], [3.06, 3.0], [5.72, 3.0], [5.72, .4], [3.06, .4]].forEach(([x, z]) => box(.18, 2.68, .18, darkWood, x, 1.36, z));
  box(.16, .16, 5.1, darkWood, 5.72, 2.62, .4);
  box(.16, .16, 5.1, darkWood, 3.06, 2.62, .4);
  box(2.74, .16, .16, darkWood, 4.4, 2.58, -1.2);
  box(2.74, .16, .16, darkWood, 4.4, 2.58, .6);
  box(2.74, .16, .16, darkWood, 4.4, 2.58, 2.3);
  box(2.74, .12, .12, darkWood, 4.4, 2.28, 3.0);
  /* stone threshold and step from the corridor */
  box(.36, .1, 1.4, stoneMat, 3.0, .05, 1.25, { cast: false });
  box(.18, .1, 1.42, darkWood, 3.0, .12, 1.25, { cast: false });
  box(2.8, .2, .26, stoneMat, 4.4, .1, 3.05, { cast: false });
  /* stable roof, lower ridge running north-south */
  box(2.42, .24, 6.0, thatchMat, 5.275, 3.435, .4, { rz: -.686 });
  box(2.42, .24, 6.0, thatchMat, 3.525, 3.435, .4, { rz: .686 });
  box(.36, .24, 6.12, ridgeMat, 4.4, 4.27, .4);
  box(.16, .12, 6.08, darkWood, 6.17, 2.74, .4);
  box(.16, .12, 6.08, darkWood, 2.63, 2.74, .4);
  /* stalls along the east wall */
  [-1.7, -.55, .55, 1.75, 2.75].forEach(z => box(.12, 1.42, .12, midWood, 4.98, .76, z));
  [.92, 1.28].forEach(y => {
    box(.09, .12, 4.5, midWood, 4.98, y, .52);
    box(.08, .1, 4.3, midWood, 5.66, y, .52, { cast: false });
  });
  box(.86, .08, 1.05, strawMat, 5.3, .11, -1.1, { cast: false });
  box(.86, .08, 1.05, strawMat, 5.3, .11, 1.15, { cast: false });
  box(.36, .26, .7, darkWood, 5.38, .19, -.1);
  box(.32, .05, .62, mat("#6d5338", { roughness: .9 }), 5.38, .34, -.1, { cast: false });
  rbox(.82, .48, .56, .04, strawMat, 5.18, .29, -1.95);
  rbox(.78, .44, .52, .04, strawMat, 5.2, .72, -1.95);
  rbox(.64, .42, .5, .04, strawMat, 4.42, .25, -1.92);
  /* tools, sacks and a low workbench in the doma */
  rbox(.68, .72, .5, .05, mat("#c9b58e", { roughness: .96 }), 3.38, .41, -.85);
  rbox(.62, .58, .46, .05, mat("#bfa982", { roughness: .96 }), 3.42, .34, -.25);
  box(1.25, .09, .52, midWood, 3.55, .66, 1.55);
  [[-1.25, -1.68], [1.25, -1.68], [-1.25, 1.68], [1.25, 1.68]].forEach(([dx, dz]) => box(.09, .64, .09, darkWood, 3.55 + dx, .32, 1.55 + dz));
  box(.28, .16, .42, darkWood, 3.45, .78, 1.5);
  box(.06, .08, .32, steelMat, 3.62, .8, 1.44);
  cyl(.018, .022, 1.55, 6, midWood, 3.25, 1.05, .25, { rz: -.16 });
  box(.22, .05, .05, ironMat, 3.1, 1.8, .25, { rz: -.16 });
  cyl(.15, .12, .26, 10, midWood, 4.25, .17, -.4);
  cyl(.012, .012, .9, 6, steelMat, 4.3, .58, -.42, { rz: .1 });
  box(.2, 1.15, .04, mat("#36322d", { roughness: .85 }), 4.95, .6, 2.86, { cast: false });
  /* hanging lantern in the stable bay */
  cyl(.01, .01, .56, 6, ironMat, 4.55, 2.3, 1.45);
  box(.22, .3, .22, darkWood, 4.55, 1.98, 1.45);
  box(.16, .22, .16, paperGlow, 4.55, 1.98, 1.45, { cast: false, receive: false });
  /* firewood stacked outside the stable east wall */
  for (let r = 0; r < 3; r++) {
    for (let k = 0; k < 4 - r; k++) {
      cyl(.09, .09, .95, 7, r % 2 ? mat("#70573e", { roughness: .92 }) : mat("#5d4734", { roughness: .92 }), 6.16 + r * .01, .1 + r * .17, -.75 + k * .2, { rx: M / 2, cast: false });
    }
  }

  /* ---------- irori living room ---------- */
  const HX = -3.9, HZ = -.2;
  box(1.62, .14, .14, darkWood, HX, .19, HZ - .76);
  box(1.62, .14, .14, darkWood, HX, .19, HZ + .76);
  box(.14, .14, 1.38, darkWood, HX - .74, .19, HZ);
  box(.14, .14, 1.38, darkWood, HX + .74, .19, HZ);
  box(1.34, .05, 1.18, ashMat, HX, .175, HZ, { cast: false });
  box(.46, .03, .32, mat("#3a1f12", { emissive: "#ff5a1a", emissiveIntensity: .9, roughness: .9 }), HX, .21, HZ, { cast: false, receive: false });
  rbox(.78, .11, .16, .05, darkWood, HX - .08, .27, HZ - .12, { ry: .34 });
  rbox(.7, .1, .15, .05, darkWood, HX + .12, .27, HZ + .16, { ry: -.42 });
  const flames = [];
  [[-.2, .08, .44, .1], [.12, -.08, .36, .085], [0, .2, .3, .075]].forEach(([dx, dz, fh, fr], i) => {
    const fl = cyl(.004, fr, fh, 6, basic(i === 1 ? "#ffd067" : "#ff9a3c", { transparent: true, opacity: .82, depthWrite: false }), HX + dx, .25 + fh / 2, HZ + dz, { cast: false, receive: false });
    flames.push({ m: fl, y: .25 + fh / 2, ph: i * 1.9, bt: i });
  });
  /* jizai hook, kettle and rising steam */
  box(.62, .07, .1, darkWood, HX, 2.62, HZ);
  cyl(.018, .018, 1.05, 6, ironMat, HX, 2.05, HZ);
  const hook = new T.Mesh(new T.TorusGeometry(.075, .014, 6, 12), ironMat);
  hook.position.set(HX, 1.52, HZ); hook.castShadow = false; ctx.scene.add(hook);
  sphere(.2, ironMat, HX, 1.19, HZ, { sy: .78, seg: 14 });
  cyl(.085, .095, .035, 12, ironMat, HX, 1.35, HZ, { cast: false });
  cyl(.022, .022, .16, 8, ironMat, HX + .21, 1.2, HZ + .06, { rz: -1.05, cast: false });
  box(.04, .04, .05, ironMat, HX, 1.0, HZ, { rz: Math.PI / 4, cast: false });
  const handle = new T.Mesh(new T.TorusGeometry(.21, .016, 6, 14, Math.PI), ironMat);
  handle.position.set(HX, 1.31, HZ); handle.castShadow = false; ctx.scene.add(handle);
  const steamMat = basic("#fff0dc", { transparent: true, opacity: .2, depthWrite: false });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.055, steamMat, HX + .22, 1.45 + i * .11, HZ + .07, { cast: false, receive: false, seg: 8 });
    steam.push({ m: sp, ph: i / 4 });
  }
  rbox(.62, .1, .62, .05, cushionIndigo, -5.0, .17, -.68);
  rbox(.62, .1, .62, .05, cushionRust, -4.95, .17, .42);
  rbox(.6, .1, .6, .05, cushionIndigo, -2.82, .17, -.8);
  /* tansu chest, low bench, shelves and hanging scroll */
  rbox(1.42, .96, .55, .03, tansuMat, -5.0, .6, -3.5);
  for (let r = 0; r < 3; r++) {
    box(1.3, .03, .03, darkWood, -5.0, .38 + r * .28, -3.2, { cast: false });
    box(.24, .035, .03, ironMat, -5.0, .52 + r * .28, -3.18, { cast: false });
  }
  box(1.4, .06, .58, midWood, -5.0, 1.1, -3.5, { cast: false });
  cyl(.1, .12, .16, 12, ceramicMat, -5.35, 1.21, -3.5);
  rbox(1.25, .08, .42, .03, midWood, -5.18, .48, 1.45);
  [[-1.05, .24], [1.05, .24]].forEach(([dx]) => box(.08, .46, .34, darkWood, -5.18 + dx, .24, 1.45));
  box(.7, .06, .36, midWood, -2.35, .78, -3.48);
  [[-2.65, -3.48], [-2.05, -3.48]].forEach(([x, z]) => box(.06, .78, .06, darkWood, x, .4, z));
  cyl(.08, .1, .22, 10, ceramicMat, -2.5, .92, -3.45);
  cyl(.06, .07, .18, 10, ceramicMat, -2.22, .9, -3.45);
  plane(.64, 1.26, scrollMat, -5.72, 1.78, -.45, { ry: M / 2 });
  box(.74, .045, .055, darkWood, -5.71, 2.43, -.45, { cast: false });
  box(.74, .045, .055, darkWood, -5.71, 1.13, -.45, { cast: false });
  plane(1.36, 1.02, shojiMat, -5.72, 1.72, -2.65, { ry: M / 2 });
  box(.1, 1.1, .07, darkWood, -5.7, 1.72, -3.35, { cast: false });
  box(.1, 1.1, .07, darkWood, -5.7, 1.72, -1.95, { cast: false });
  const andon = box(.4, .56, .4, lampShade, -2.06, .5, -3.42);
  box(.44, .07, .44, darkWood, -2.06, .22, -3.42, { cast: false });
  box(.44, .07, .44, darkWood, -2.06, .79, -3.42, { cast: false });
  for (let i = 0; i < 5; i++) cyl(.065, .065, .82, 7, trunkMat, -5.32 + (i % 2) * .13, .22 + Math.floor(i / 2) * .13, -2.4 + (i % 2) * .02, { rx: M / 2, ry: i * .2, cast: false });

  /* ---------- tatami guest room ---------- */
  box(1.16, .07, .72, tansuMat, -.25, .46, -2.05);
  [[-.77, -2.34], [.27, -2.34], [-.77, -1.76], [.27, -1.76]].forEach(([x, z]) => box(.07, .38, .07, darkWood, x, .29, z));
  rbox(.58, .09, .58, .04, cushionRust, -.25, .17, -1.34);
  rbox(.58, .09, .58, .04, cushionIndigo, -.25, .17, -2.84);
  cyl(.085, .1, .18, 12, ironMat, -.5, .6, -2.05, { cast: false });
  cyl(.04, .045, .07, 10, ceramicMat, .04, .54, -2.16);
  cyl(.04, .045, .07, 10, ceramicMat, .05, .54, -1.94);
  box(.86, .15, .42, midWood, .72, .2, -3.55);
  cyl(.07, .09, .24, 12, ceramicMat, .72, .41, -3.55);
  cyl(.02, .03, .62, 6, darkWood, .7, .76, -3.55, { rz: .22 });
  sphere(.09, mapleMats[0], .83, .98, -3.55, { seg: 8 });
  sphere(.07, mapleMats[1], .61, .9, -3.5, { seg: 8 });
  rbox(.46, .86, .92, .03, tansuMat, -1.3, .56, -2.55);
  for (let r = 0; r < 2; r++) box(.03, .03, .82, darkWood, -1.06, .42 + r * .28, -2.55, { cast: false });
  box(.4, .66, .4, lampShade, .86, .5, -1.02);
  box(.44, .07, .44, darkWood, .86, .2, -1.02, { cast: false });
  box(.44, .07, .44, darkWood, .86, .82, -1.02, { cast: false });
  plane(1.06, 1.95, fusumaMat, 1.14, 1.1, -.66, { ry: 0 });
  box(1.16, .09, .1, darkWood, 1.14, 2.08, -.66, { cast: false });

  /* ---------- kitchen and corridor ---------- */
  box(1.52, .82, .56, cabinetMat, -.6, .53, 1.9);
  box(1.6, .06, .64, counterMat, -.6, .97, 1.9, { cast: false });
  for (let i = 0; i < 2; i++) {
    box(.7, .03, .03, darkWood, -1.0 + i * .8, .7, 1.61, { cast: false });
    box(.05, .16, .04, steelMat, -.72 + i * .8, .78, 1.59, { cast: false });
  }
  box(.5, .035, .4, steelMat, -.95, .995, 1.89, { cast: false });
  box(.42, .02, .32, mat("#4d5052", { roughness: .3, metalness: .5 }), -.95, 1.01, 1.89, { cast: false });
  cyl(.018, .018, .3, 8, steelMat, -.95, 1.16, 2.06);
  box(.3, .035, .04, steelMat, -.95, 1.3, 1.92, { cast: false });
  box(.44, .025, .28, midWood, -.28, 1.01, 1.88, { ry: .08 });
  box(.2, .04, .05, steelMat, -.2, 1.04, 1.84, { ry: -.3, cast: false });
  cyl(.08, .07, .07, 12, ceramicMat, -.38, 1.05, 2.02);
  cyl(.05, .045, .06, 10, ceramicMat, -.18, 1.04, 2.02);
  box(1.28, .06, .24, midWood, -.65, 1.94, 2.05);
  cyl(.06, .065, .16, 10, ceramicMat, -1.12, 2.05, 2.05);
  cyl(.055, .06, .14, 10, ceramicMat, -.86, 2.04, 2.05);
  cyl(.06, .065, .18, 10, mat("#8c6a4a", { roughness: .5 }), -.58, 2.06, 2.05);
  rbox(.55, 1.44, .58, .06, whiteMat, .86, .85, 1.87);
  box(.04, .52, .03, steelMat, .59, 1.02, 1.87, { cast: false });
  box(.04, .3, .03, steelMat, .59, 1.42, 1.87, { cast: false });
  cyl(.008, .008, .62, 6, ironMat, .05, 2.6, .7);
  cyl(.12, .22, .2, 14, lampShade, .05, 2.27, .7, { cast: false });
  sphere(.075, paperGlow, .05, 2.15, .7, { seg: 8, cast: false, receive: false });
  /* short corridor by the doma doorway */
  rbox(.82, .86, .36, .03, cabinetMat, 2.47, .54, 1.96);
  box(.86, .05, .4, counterMat, 2.47, .99, 1.96, { cast: false });
  cyl(.135, .115, .48, 10, darkWood, 2.84, .26, .42);
  cyl(.016, .016, .92, 6, midWood, 2.8, .72, .45, { rz: .08 });
  box(.22, .075, .34, darkWood, 2.78, .16, 1.15, { cast: false });
  box(.22, .075, .34, darkWood, 2.78, .16, 1.45, { cast: false });
  box(.75, .09, .5, midWood, 2.4, .52, .45);
  [[-.32, -.19], [.32, -.19], [-.32, .19], [.32, .19]].forEach(([dx, dz]) => box(.06, .42, .06, darkWood, 2.4 + dx, .26, .45 + dz));

  /* ---------- rebuilt bath ---------- */
  box(1.55, .98, .03, bathTileMat, 2.15, .65, -3.82, { cast: false });
  box(.03, 2.1, 3.2, bathTileMat, 1.39, 1.18, -2.19, { cast: false });
  box(.03, 2.1, 3.2, bathTileMat, 2.91, 1.18, -2.19, { cast: false });
  rbox(1.14, .6, 1.64, .1, whiteMat, 2.15, .43, -2.86);
  box(1.02, .04, 1.5, waterMat, 2.15, .735, -2.86, { cast: false });
  box(1.26, .08, .14, midWood, 2.15, .76, -3.68);
  box(1.26, .08, .14, midWood, 2.15, .76, -2.04);
  box(.13, .08, 1.76, midWood, 1.57, .76, -2.86);
  box(.13, .08, 1.76, midWood, 2.73, .76, -2.86);
  box(.42, .26, .34, midWood, 1.58, .26, -1.5);
  cyl(.16, .13, .22, 12, midWood, 1.68, .24, -1.92);
  cyl(.14, .14, .02, 12, mat("#7d8f94", { roughness: .4 }), 1.68, .35, -1.92, { cast: false });
  cyl(.022, .022, 1.15, 8, steelMat, 2.88, 1.4, -1.25);
  cyl(.06, .045, .09, 10, steelMat, 2.82, 1.96, -1.25, { rz: -.7, cast: false });
  box(.26, .05, .7, midWood, 2.86, 1.42, -.85);
  cyl(.025, .03, .18, 8, mat("#7d9b86", { roughness: .4 }), 2.84, 1.54, -1.02);
  cyl(.03, .03, .15, 8, mat("#c9a777", { roughness: .4 }), 2.84, 1.52, -.8);
  box(.04, .04, .62, steelMat, 2.87, 1.72, -1.25, { cast: false });
  box(.05, .48, .34, towelMat, 2.85, 1.5, -1.25, { cast: false });

  /* ---------- subtle animation: hearth, steam, shrubs ---------- */
  ctx.onFrame((now, time) => {
    const t = time || now * .001;
    if (reduceMotion) {
      fireLight.intensity = 1.05;
      return;
    }
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i], k = Math.sin(t * (5.2 + i * .7) + f.ph), k2 = Math.sin(t * (8.1 + i) + f.ph * 1.3);
      f.m.scale.set(1 + k2 * .07, 1 + k * .16, 1 + k2 * .06);
      f.m.position.y = f.y + k * .025;
      f.m.material.opacity = .74 + k * .12;
    }
    fireLight.intensity = 1.0 + Math.sin(t * 6.4) * .08 + Math.sin(t * 2.7 + 1.1) * .05;
    for (let i = 0; i < steam.length; i++) {
      const sp = steam[i], p = ((t * .22 + sp.ph) % 1 + 1) % 1;
      sp.m.position.set(HX + .24 + p * .1 + Math.sin(p * 6.3 + i) * .04, 1.42 + p * .48, HZ + .07 + Math.cos(p * 5.1 + i) * .04);
      const sc = .5 + p * .75;
      sp.m.scale.set(sc, sc * .92, sc);
      sp.m.material.opacity = .22 * Math.sin(p * M) * (1 - p * .4);
    }
    for (let i = 0; i < shrubs.length; i++) {
      const s = shrubs[i];
      s.m.rotation.z = s.rz + Math.sin(t * .62 + s.ph) * .012;
      s.m.rotation.x = Math.cos(t * .47 + s.ph * .8) * .008;
    }
  });

  return {
    fov: 60,
    shots: [
      {
        key: "Arrival", title: "An L-shaped magariya below the hills",
        text: "This sample L-shaped thatched magariya sits below the Hachimantai hills, its main house and stable wing joined under one roofline.",
        eye: V(1.2, 1.72, 13.2), look: V(0.2, 2.4, 0.5), hold: 3.4
      },
      {
        key: "Stable", title: "Doma and the stable wing",
        text: "The sample tour enters the doma, an earthen stable aisle with timber stalls, feed bins, hay bales and a hanging lantern under the thatch.",
        eye: V(4.55, 1.65, 2.35), look: V(4.2, 0.82, -1.35), hold: 3.2, travel: 4.8,
        via: [V(2.4, 1.72, 7.5), V(4.55, 1.67, 4.6)],
        lookVia: [V(1.2, 1.8, 2.0), V(4.4, 1.0, 0.4)]
      },
      {
        key: "Irori", title: "Kettle over the sunken hearth",
        text: "An iron kettle hangs over the sunken irori hearth, where embers glow and smoke rises toward the dark cedar beams of the sample living room.",
        eye: V(-2.15, 1.66, 1.45), look: V(-3.9, 0.82, -0.2), hold: 3.3, travel: 5.0,
        via: [V(3.0, 1.65, 1.4), V(1.7, 1.65, 1.3), V(0.2, 1.65, 1.25), V(-1.0, 1.65, 1.3), V(-1.72, 1.65, 1.38)],
        lookVia: [V(1.6, 1.1, 0.7), V(-2.6, 0.95, 0.1)]
      },
      {
        key: "Tatami", title: "Shoji light across the tatami",
        text: "Shoji screens filter mountain light across new tatami mats, a low table and two zabuton cushions in this quiet sample guest room.",
        eye: V(-0.35, 1.64, 0.35), look: V(-0.35, 0.82, -3.2), hold: 3.1, travel: 3.8,
        via: [V(-1.15, 1.64, 1.2), V(-0.2, 1.64, 0.55)],
        lookVia: [V(-0.35, 0.95, -0.9)]
      },
      {
        key: "Bath", title: "Rebuilt bath with a deep tub",
        text: "The rebuilt sample bath pairs pale tile walls with a deep wooden tub, a washing stool and bucket, and a frosted window onto the garden.",
        eye: V(2.15, 1.64, -1.0), look: V(2.15, 0.78, -2.95), hold: 3.1, travel: 4.4,
        via: [V(-0.35, 1.64, 0.6), V(0.9, 1.64, 0.7), V(1.85, 1.64, 0.1), V(2.15, 1.64, -0.35)],
        lookVia: [V(1.5, 1.15, 0.3), V(2.15, 0.95, -1.8)]
      },
      {
        key: "Garden", title: "Mountain garden from the engawa",
        text: "From the engawa, the sample mountain garden opens past a stone lantern and maple trees toward the forested Hachimantai ridgeline.",
        eye: V(-2.2, 1.68, 2.82), look: V(-3.8, 1.05, 11.5), hold: 3.4, travel: 5.2,
        via: [V(2.15, 1.65, -0.4), V(1.4, 1.65, 0.35), V(0.2, 1.65, 1.1), V(-1.05, 1.65, 1.25), V(-1.85, 1.65, 1.35), V(-2.45, 1.66, 1.9), V(-2.55, 1.67, 2.35)],
        lookVia: [V(1.2, 1.2, 0.6), V(-1.8, 1.2, 1.2), V(-3.0, 1.05, 6.5)]
      }
    ]
  };
};
