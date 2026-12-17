/* Yoshino, Nara — invented 1938 cedar-mountain house above the valley (132 m², 4 rooms).
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["yoshino"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, light and distant ridges ---------- */
  sky("#88aecb", "#c7d9d8", "#e9e4d2", { fog: "#d6dfda", fogNear: 28, fogFar: 112 });
  light.hemi("#d5e7f5", "#5d6b4a", 0.56);
  const sun = light.dir("#ffe6c0", 1.85, 9, 12, 10, { tx: 0, ty: .8, tz: 0, size: 16, map: 1024 });

  /* ---------- palette and materials ---------- */
  const cedar = mat("#8a6546", { map: textures.wood({ base: "#8a6546", dark: "#614530", light: "#a7815d", planks: 6, rx: 3, ry: 1, seed: 12 }), roughness: .82 });
  const cedarDark = mat("#5a4030", { map: textures.wood({ base: "#5a4030", dark: "#3a281d", light: "#76563f", planks: 4, rx: 2, ry: 1, seed: 9 }), roughness: .84 });
  const cedarLight = mat("#b08a63", { map: textures.wood({ base: "#b08a63", dark: "#8c6948", light: "#c9a67d", planks: 6, rx: 3, ry: 3, seed: 5 }), roughness: .74 });
  const siding = mat("#6b4d38", { map: textures.wood({ base: "#6b4d38", dark: "#4b3426", light: "#86654b", planks: 10, rx: 4, ry: 1, seed: 3 }), roughness: .88 });
  const plaster = mat("#ebe2d0", { map: textures.plaster({ base: "#ebe2d0", rx: 2, ry: 1, seed: 7 }), roughness: .93 });
  const intPlaster = mat("#e8dfcc", { map: textures.plaster({ base: "#e8dfcc", rx: 2, ry: 1, seed: 11 }), roughness: .94 });
  const ceiling = mat("#a88862", { map: textures.wood({ base: "#a88862", dark: "#826644", light: "#c3a37c", planks: 8, rx: 5, ry: 4, seed: 6 }), roughness: .86 });
  const roofMat = mat("#4e5557", { map: textures.tile({ photo: false, base: "#4e5557", dark: "#333a3c", light: "#727a7b", rx: 6, ry: 2 }), roughness: .75 });
  const ridgeMat = mat("#363c3e", { roughness: .6 });
  const stone = mat("#8b887e", { map: textures.stone({ base: "#8b887e", dark: "#615e56", light: "#aaa69a", rx: 2, ry: 2 }), roughness: .93 });
  const stoneDark = mat("#6c6a63", { roughness: .9 });
  const tatami = mat("#ffffff", { map: textures.tatami({ base: "#b1aa7c", dark: "#787650", rx: 2, ry: 2 }), roughness: .95 });
  const grass = mat("#ffffff", { map: textures.grass({ base: "#71855a", dark: "#526642", light: "#8c9f6d", rx: 14, ry: 10, seed: 5 }), roughness: .96 });
  const valleyGrass = mat("#5b7353", { map: textures.grass({ photo: false, base: "#5b7353", dark: "#425a40", light: "#748a63", rx: 26, ry: 16, seed: 8 }), roughness: .97 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#b9b3a4", dark: "#918b7e", light: "#d3cec1", rx: 4, ry: 4 }), roughness: .95 });
  const shoji = mat("#fffdf5", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5c4130" }), roughness: .9, emissive: "#fff0d0", emissiveIntensity: .16, side: "double" });
  const glass = basic("#cfe4ea", { transparent: true, opacity: .22, depthWrite: false, side: "double", fog: false });
  const frosted = mat("#e9f2f0", { transparent: true, opacity: .64, emissive: "#eaf4f0", emissiveIntensity: .3, roughness: .42, side: "double" });
  const steel = mat("#b9c0c2", { roughness: .35, metalness: .6 });
  const darkMetal = mat("#2e3234", { roughness: .45, metalness: .4 });
  const white = mat("#f2efe6", { roughness: .55 });
  const ceramic = mat("#445a5a", { roughness: .35 });
  const ink = mat("#2c3032", { roughness: .55 });
  const bark = mat("#57432f", { map: textures.wood({ base: "#57432f", dark: "#3a2b1e", light: "#715b42", planks: 8, rx: 2, ry: 1, seed: 4 }), roughness: .92 });
  const foliage = [mat("#3f5c3c", { roughness: .95 }), mat("#4c6d45", { roughness: .95 }), mat("#5c7c4d", { roughness: .95 }), mat("#71875a", { roughness: .95 })];
  const leafMat = mat("#4d6f45", { roughness: .95, side: "double" });
  const indigo = mat("#3d516a", { map: textures.fabric({ photo: false, base: "#3d516a", dark: "#2b3b50", light: "#546b88", rx: 2, ry: 2 }), roughness: .93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ photo: false, base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 2, ry: 2 }), roughness: .93 });
  const bathTileTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#dcd6c8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b3ab9a"; g.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 28; i++) { g.fillStyle = i % 2 ? "rgba(90,82,66,.08)" : "rgba(255,252,240,.10)"; g.fillRect((i * 17) % w, (i * 29) % h, 2, 2); }
  }, { rx: 4, ry: 2 });
  const bathTile = mat("#ffffff", { map: bathTileTex, roughness: .55 });
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#efe7d5"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#6d7564"; g.beginPath(); g.moveTo(4, 92); g.lineTo(24, 56); g.lineTo(38, 78); g.lineTo(52, 44); g.lineTo(60, 92); g.closePath(); g.fill();
    g.fillStyle = "rgba(60,56,48,.28)"; g.beginPath(); g.moveTo(8, 102); g.lineTo(28, 72); g.lineTo(44, 90); g.lineTo(56, 62); g.lineTo(60, 104); g.closePath(); g.fill();
    g.fillStyle = "#b0402c"; g.fillRect(48, 14, 5, 5);
  }, { wrap: false });
  const scrollMat = basic("#ffffff", { map: scrollTex, side: "double" });
  const waterTex = textures.water({ base: "#406b6d", light: "#8ab0aa", dark: "#24464b", rx: 2, ry: 1, seed: 4 });
  const bathWater = mat("#ffffff", { map: waterTex, roughness: .2, metalness: .15, transparent: true, opacity: .86 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || .14, m || plaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || .14, y1 - y0, z1 - z0, m || plaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- valley, grounds, cedar forest and ridges ---------- */
  plane(90, 34, grass, 0, -0.03, -9, { rx: -Math.PI / 2, cast: false });      // yard terrace
  plane(150, 76, valleyGrass, 0, -3.6, 43, { rx: -Math.PI / 2, cast: false }); // valley floor
  box(46, 3.6, .6, stoneDark, 0, -1.9, 8.0, { cast: false });                 // retaining wall below the deck
  box(1.5, .05, 11.5, gravel, 6.5, .012, -1.2, { cast: false });              // approach path along the east side
  box(1.5, .05, 3.2, gravel, 5.9, .014, 5.3, { cast: false });
  function ridge(x, y, z, r, sx, sy, sz, m) { sphere(r, m, x, y, z, { sx, sy, sz, seg: 20, cast: false, receive: false }); }
  const farMat = mat("#708b85", { roughness: .98 }), nearHill = mat("#587662", { roughness: .98 });
  ridge(-28, -7, 64, 30, 1.5, .62, .85, farMat);
  ridge(26, -8, 68, 32, 1.6, .66, .9, farMat);
  ridge(0, -11, 72, 34, 1.7, .6, .85, mat("#648078", { roughness: .98 }));
  ridge(-16, -5, 42, 20, 1.4, .42, .75, nearHill);
  ridge(19, -5.2, 46, 22, 1.5, .44, .8, nearHill);
  function cedarTree(x, z, h, tone, baseY) {
    const by = baseY || 0;
    cyl(.1 * (h / 6), .17 * (h / 6), h * .55, 7, bark, x, by + h * .275, z, { cast: false, receive: false });
    for (let k = 0; k < 4; k++) {
      const rr = h * .16 * (1 - k * .18), ch = h * .32, yy = by + h * (.42 + k * .16);
      cyl(0, rr, ch, 9, foliage[(tone + k) % 4], x + (k % 2 ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, h * .045, h * .15, 8, foliage[tone % 4], x, by + h * .92, z, { cast: false, receive: false });
  }
  [[-8.8, 2.6, 7.4, 0], [-11.2, -3.4, 8.2, 1], [-13.4, 5.2, 7.0, 2], [8.6, 3.6, 7.6, 1], [11.4, -2.8, 8.4, 0], [12.8, 6.0, 6.8, 2], [-15, -7.5, 7.8, 3], [10.8, -9.5, 8.6, 2]].forEach(([x, z, h, t]) => cedarTree(x, z, h, t, 0));
  [[-20, 15, 11, 0], [-13, 17, 10, 1], [-7.5, 21, 12, 2], [8, 18, 11, 0], [14, 20, 12, 1], [21, 16, 10, 2], [-18, 27, 13, 1], [-4, 29, 13, 0], [9, 30, 14, 2], [23, 27, 12, 3]].forEach(([x, z, h, t]) => cedarTree(x, z, h, t, -3.6));
  /* stepping stones and a small stone lantern in the garden */
  [[-4.6, 5.9], [-3.8, 6.6], [-4.2, 7.3], [5.4, 6.4], [4.9, 7.0]].forEach(([x, z], i) => cyl(.34, .38, .07, 9, stone, x, .03, z, { ry: i * .7, cast: false }));
  cyl(.26, .34, .12, 10, stone, -7.0, .06, 5.7);
  cyl(.09, .11, .86, 8, stone, -7.0, .55, 5.7);
  box(.36, .34, .36, stone, -7.0, 1.15, 5.7);
  box(.2, .2, .38, basic("#ffe6b8"), -7.0, 1.15, 5.7);
  cyl(.03, .33, .22, 8, stoneDark, -7.0, 1.43, 5.7);
  sphere(.07, stone, -7.0, 1.57, 5.7);
  /* woodpile and a rain barrel beside the east wall */
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5 - r; c++) cyl(.09, .09, .62, 7, bark, 5.75 + c * .19 + r * .095, .1 + r * .17, 2.5, { rx: Math.PI / 2, cast: false });
  cyl(.3, .33, .64, 12, cedarDark, 5.9, .32, 1.35);
  cyl(.26, .26, .03, 12, basic("#6b8a8b"), 5.9, .65, 1.35);

  /* ---------- house shell: floors, walls, gable roof and deep eaves ---------- */
  box(10.05, .3, 7.05, stoneDark, 0, -.15, 0, { cast: false });
  box(12.0, .17, 4.95, roofMat, 0, 3.72, 2.34, { rx: .298 });
  box(12.0, .17, 4.95, roofMat, 0, 3.72, -2.34, { rx: -.298 });
  cyl(.16, .16, 12.25, 10, ridgeMat, 0, 4.47, 0, { rz: Math.PI / 2 });
  [-6.0, -4.0, -2.0, 0, 2.0, 4.0, 6.0].forEach(x => box(.12, .12, 1.0, cedarDark, x, 3.13, 4.24, { rx: .298 }));
  [-6.0, -3.0, 0, 3.0, 6.0].forEach(x => box(.12, .12, 1.0, cedarDark, x, 3.13, -4.24, { rx: -.298 }));
  const gShape = new T.Shape(); gShape.moveTo(-3.55, 0); gShape.lineTo(3.55, 0); gShape.lineTo(0, 1.72); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  const gMat = mat("#d9cdb7", { side: "double", map: textures.plaster({ base: "#d9cdb7", seed: 4 }) });
  [-5.08, 5.08].forEach(x => { const g = new T.Mesh(gGeo, gMat); g.position.set(x, 2.65, 0); g.rotation.y = Math.PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g); });
  [-1.8, -.9, 0, .9, 1.8].forEach(z => { box(12.0, .04, .07, cedarDark, 0, 3.42 - Math.abs(z) * .3, z, { rx: z > 0 ? .298 : -.298, cast: false }); });
  const ET = .14;
  /* south wall (z = 3.5): wide shoji opening to deck + bath window */
  wallX(-5.0, -3.8, 3.5, 0, 2.65, ET);
  wallX(-3.8, 0.1, 3.5, 2.22, 2.65, ET);
  wallX(0.1, 1.5, 3.5, 0, 2.65, ET);
  wallX(1.5, 5.0, 3.5, 0, 1.12, ET);
  wallX(1.5, 5.0, 3.5, 2.08, 2.65, ET);
  wallX(1.5, 1.95, 3.5, 1.12, 2.08, ET);
  wallX(3.55, 5.0, 3.5, 1.12, 2.08, ET);
  /* north wall (z = -3.5): kitchen window and entry door */
  wallX(-5.0, 0.8, -3.5, 0, 2.65, ET);
  wallX(0.8, 1.85, -3.5, 0, .98, ET);
  wallX(0.8, 1.85, -3.5, 2.06, 2.65, ET);
  wallX(1.85, 3.4, -3.5, 0, 2.65, ET);
  wallX(3.4, 4.5, -3.5, 2.08, 2.65, ET);
  wallX(4.5, 5.0, -3.5, 0, 2.65, ET);
  wallZ(-3.5, 3.5, 5.0, 0, 2.65, ET);
  wallZ(-3.5, 3.5, -5.0, 0, 2.65, ET);
  /* exterior cedar cladding, posts, sills and eave beams */
  box(.045, .92, 6.9, siding, -5.08, .5, 0);
  box(.045, .92, 6.9, siding, 5.08, .5, 0);
  box(4.9, .92, .045, siding, -2.5, .5, -3.58);
  box(3.15, .92, .045, siding, 3.4, .5, -3.58);
  box(1.2, .92, .045, siding, -4.4, .5, 3.58);
  box(4.85, .92, .045, siding, 2.58, .5, 3.58);
  [[-5.06, -3.56], [5.06, -3.56], [-5.06, 3.56], [5.06, 3.56], [-.1, 3.56], [1.45, 3.56], [-1.75, -3.56], [3.95, -3.56]].forEach(([x, z]) => box(.2, 2.72, .2, cedarDark, x, 1.36, z));
  box(10.7, .16, .17, cedarDark, 0, 2.64, 3.58);
  box(10.7, .16, .17, cedarDark, 0, 2.64, -3.58);
  box(.17, .16, 7.2, cedarDark, 5.08, 2.64, 0);
  box(.17, .16, 7.2, cedarDark, -5.08, 2.64, 0);
  /* windows: kitchen north, bath south frosted, living west high slot */
  plane(1.05, 1.08, glass, 1.325, 1.52, -3.42);
  box(1.18, .07, .12, cedarDark, 1.325, 2.08, -3.43);
  box(1.18, .07, .12, cedarDark, 1.325, .96, -3.43);
  box(.07, 1.12, .12, cedarDark, .8, 1.52, -3.43);
  box(.07, 1.12, .12, cedarDark, 1.85, 1.52, -3.43);
  box(.05, 1.08, .08, cedarDark, 1.325, 1.52, -3.43);
  plane(1.46, .82, frosted, 2.75, 1.6, 3.43);
  box(1.6, .07, .1, cedarDark, 2.75, 2.04, 3.44);
  box(1.6, .07, .1, cedarDark, 2.75, 1.16, 3.44);
  /* sliding entry door on the north wall, parked open */
  box(1.02, 2.02, .055, cedar, 3.32, 1.05, -3.42);
  box(.8, 1.6, .06, glass, 3.32, 1.16, -3.4, { cast: false });
  box(1.25, .1, .5, stone, 3.95, .05, -3.78, { cast: false });

  /* ---------- interior partitions, floors, ceiling and beams ---------- */
  plane(5.55, 3.9, cedarLight, -2.1, .03, -1.45, { rx: -Math.PI / 2 });
  plane(5.2, 2.92, tatami, -2.1, .035, 1.9, { rx: -Math.PI / 2 });
  box(5.25, .025, .06, indigo, -2.1, .05, 1.62);
  box(5.25, .025, .06, indigo, -2.1, .05, 2.88);
  box(.06, .025, 2.9, indigo, -2.1, .05, 1.9);
  plane(4.15, 2.5, cedarLight, 2.85, .03, -1.24, { rx: -Math.PI / 2 });
  plane(4.2, 2.52, bathTile, 2.86, .036, 2.2, { rx: -Math.PI / 2 });
  box(10.15, .07, 7.0, ceiling, 0, 2.68, 0);
  [-4.5, -2.2, 0, 2.2, 4.5].forEach(x => box(.16, .17, 7.1, cedarDark, x, 2.56, 0));
  [1.0, -2.1, 2.6].forEach(x => { box(.12, .14, .12, cedarDark, x, 1.2, 3.5); });
  /* partition x = 0.7 with opening z -1.1..0.1 */
  wallZ(-3.5, -1.1, 0.7, 0, 2.65, .12, intPlaster);
  wallZ(0.1, 3.5, 0.7, 0, 2.65, .12, intPlaster);
  box(.12, .55, 1.2, intPlaster, .7, 2.375, -.5);
  box(.17, 2.15, .1, cedarDark, .7, 1.07, -1.12);
  box(.17, 2.15, .1, cedarDark, .7, 1.07, .12);
  box(.17, .1, 1.35, cedarDark, .7, 2.14, -.5);
  box(.05, 1.9, .9, cedar, .78, 1.05, -1.62);
  box(.055, 1.65, .74, glass, .78, 1.08, -1.62, { cast: false });
  /* partition z = 0.9 between kitchen and bath, doorway x 1.2..2.1 */
  wallX(0.7, 1.2, 0.9, 0, 2.65, .12, intPlaster);
  wallX(2.1, 5.0, 0.9, 0, 2.65, .12, intPlaster);
  box(.9, .55, .12, intPlaster, 1.65, 2.375, .9);
  box(.1, 2.15, .17, cedarDark, 1.2, 1.07, .9);
  box(.1, 2.15, .17, cedarDark, 2.1, 1.07, .9);
  box(1.0, .1, .17, cedarDark, 1.65, 2.14, .9);
  box(.8, 1.95, .05, cedar, 2.35, 1.04, .88);
  box(.66, 1.65, .055, frosted, 2.35, 1.1, .87, { cast: false });
  /* living-room shoji panels, parked open on the left of the wide opening */
  [-3.25, -2.28].forEach(x => { box(.92, 2.16, .05, shoji, x, 1.11, 3.47); });
  box(.12, 2.24, .15, cedarDark, -3.79, 1.12, 3.47);
  box(.12, 2.24, .15, cedarDark, .1, 1.12, 3.47);
  box(4.05, .12, .16, cedarDark, -1.82, 2.24, 3.47);

  /* ---------- engawa deck, rail, steps and valley furniture ---------- */
  box(10.9, .12, 1.62, cedarLight, 0, .24, 4.36);
  box(10.9, .09, .12, cedarDark, 0, .17, 5.12);
  [[-5.25, 4.36], [-2.65, 4.36], [0, 4.36], [2.65, 4.36], [5.25, 4.36]].forEach(([x, z]) => box(.14, .32, .14, cedarDark, x, .1, z));
  const posts = [-5.2, -2.6, 0, 2.6, 5.2];
  posts.forEach(x => { cyl(.075, .085, 2.46, 8, cedarDark, x, 1.45, 5.1); cyl(.15, .18, .1, 8, stone, x, .05, 5.1, { cast: false }); });
  box(10.9, .16, .15, cedarDark, 0, 2.68, 5.08);
  /* low rail with a gap for the steps on the east side */
  [-5.2, -3.1, -1.0, 1.1, 3.45].forEach(x => box(.08, .72, .08, cedarDark, x, .64, 5.12));
  box(8.7, .07, .09, cedar, -.88, .94, 5.12);
  box(8.7, .06, .08, cedar, -.88, .58, 5.12);
  box(.14, .72, .08, cedarDark, 4.55, .64, 5.12);
  box(.4, .07, .09, cedar, 4.75, .94, 5.12);
  box(1.25, .14, .5, stone, 4.15, .1, 5.42);
  box(1.25, .14, .42, stone, 4.15, .03, 5.78, { cast: false });
  /* low table and two chairs on the deck */
  box(1.0, .06, .72, cedar, 3.05, .72, 4.42);
  [[2.65, 4.16], [3.45, 4.16], [2.65, 4.68], [3.45, 4.68]].forEach(([x, z]) => box(.06, .38, .06, cedarDark, x, .5, z));
  [[2.48, 4.42], [3.62, 4.42]].forEach(([x, z], i) => {
    box(.48, .08, .46, indigo, x, .66, z);
    box(.08, .5, .46, cedarDark, x + (i ? .23 : -.23), .88, z);
    [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(([dx, dz]) => box(.05, .34, .05, cedarDark, x + dx, .48, z + dz));
  });
  cyl(.08, .1, .12, 10, ceramic, 3.05, .83, 4.42);
  cyl(.035, .04, .09, 8, white, 2.82, .8, 4.35);
  cyl(.035, .04, .09, 8, white, 3.26, .8, 4.5);
  box(.3, .03, .22, ceramic, 3.08, .765, 4.46);

  /* ---------- living room: tatami, table, cushions, tokonoma and tansu ---------- */
  const table = box(1.4, .08, .82, cedarDark, -1.75, .38, 1.86);
  [[-2.32, 1.57], [-1.18, 1.57], [-2.32, 2.15], [-1.18, 2.15]].forEach(([x, z]) => box(.09, .32, .09, cedarDark, x, .2, z));
  box(1.22, .035, .64, cedar, -1.75, .435, 1.86);
  [[-2.35, 1.25, indigo], [-1.12, 1.3, ochre], [-2.32, 2.5, ochre], [-1.1, 2.46, indigo]].forEach(([x, z, m]) => box(.62, .085, .62, m, x, .085, z));
  cyl(.085, .1, .13, 12, ceramic, -1.98, .52, 1.86);
  cyl(.03, .04, .1, 8, white, -1.6, .51, 1.74);
  cyl(.03, .04, .1, 8, white, -1.5, .51, 1.96);
  box(.42, .045, .28, ceramic, -1.73, .46, 1.87);
  /* tokonoma alcove on the west wall */
  box(.58, .13, 2.0, cedarDark, -4.7, .065, 1.9);
  box(.05, 1.4, 1.4, cedar, -4.92, 1.55, 1.9);
  plane(.54, 1.22, scrollMat, -4.88, 1.6, 1.9, { ry: Math.PI / 2 });
  cyl(.07, .1, .3, 12, ceramic, -4.62, .29, 2.55);
  [[.2, .26, 0], [-.22, .24, 1], [.05, .4, 2]].forEach(([oz, h, k]) => cyl(.012, .02, h, 6, bark, -4.64 + (k - 1) * .02, .43 + h / 2, 2.55 + oz * .35, { rz: (k - 1) * .22 }));
  sphere(.08, leafMat, -4.62, .66, 2.68, { sx: 1.2, sy: .4, sz: .8 });
  sphere(.07, leafMat, -4.7, .55, 2.4, { sx: 1.1, sy: .4, sz: .8 });
  /* tansu chest and a writing desk along the north wall */
  box(1.45, 1.02, .5, cedarDark, -3.1, .51, -3.16);
  box(1.5, .05, .55, cedar, -3.1, 1.04, -3.16);
  [.28, .52, .76].forEach(y => { box(1.28, .012, .02, ink, -3.1, y, -2.9); box(.12, .03, .025, darkMetal, -3.5, y + .08, -2.88); box(.12, .03, .025, darkMetal, -2.7, y + .08, -2.88); });
  box(.9, .06, .55, cedar, -3.9, .74, 2.7);
  [[-4.26, 2.48], [-3.54, 2.48], [-4.26, 2.92], [-3.54, 2.92]].forEach(([x, z]) => box(.06, .7, .06, cedarDark, x, .37, z));
  box(.34, .04, .24, white, -3.92, .8, 2.66);
  /* potted fern near the opening to the deck */
  const swayLeaves = [];
  cyl(.19, .24, .34, 12, ceramic, .22, .2, 2.85);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2, leaf = sphere(.11, leafMat, .22 + Math.cos(a) * .2, .52 + (i % 2) * .1, 2.85 + Math.sin(a) * .2, { sx: 1.8, sy: .16, sz: .55, seg: 8, ry: a, cast: false });
    swayLeaves.push({ m: leaf, x: .22 + Math.cos(a) * .2, y: .52 + (i % 2) * .1, z: 2.85 + Math.sin(a) * .2, ph: i * 1.3, amp: .02 });
  }

  /* ---------- kitchen and dining ---------- */
  box(2.55, .86, .62, cedarLight, 2.05, .43, -3.14);
  box(2.62, .06, .66, white, 2.05, .89, -3.14);
  box(.56, .05, .44, steel, 1.32, .94, -3.13);
  cyl(.022, .022, .3, 8, steel, 1.32, 1.08, -3.36);
  box(.055, .05, .2, steel, 1.32, 1.22, -3.25);
  box(.52, .035, .44, darkMetal, 2.62, .94, -3.13);
  cyl(.1, .1, .025, 14, ink, 2.5, .965, -3.13);
  cyl(.085, .085, .025, 14, ink, 2.74, .965, -3.13);
  cyl(.13, .15, .16, 12, ceramic, 2.5, 1.04, -3.13);
  box(.95, .05, .26, cedar, 2.05, 1.58, -3.35);
  [.86, 1.24, 1.66, 2.32].forEach((x, i) => cyl(.055, .07, .17 + (i % 2) * .05, 10, i % 2 ? ceramic : white, x, 1.7, -3.32));
  box(.48, .05, .2, darkMetal, 2.65, .5, -3.42, { cast: false });
  [[1.14, .62], [2.86, .62]].forEach(x => box(.05, .5, .05, cedarDark, x, .5, -3.28));
  rbox(.74, 1.78, .72, .05, white, 4.5, .89, -3.05);
  box(.03, .9, .03, steel, 4.15, 1.08, -2.68);
  /* dining table and two stools */
  box(1.15, .06, .72, cedar, 2.4, .73, -1.2);
  [[1.95, -1.48], [2.85, -1.48], [1.95, -.92], [2.85, -.92]].forEach(([x, z]) => box(.06, .7, .06, cedarDark, x, .35, z));
  [[1.75, -1.2], [3.05, -1.2]].forEach(([x, z]) => { box(.42, .07, .42, ochre, x, .46, z); [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]].forEach(([dx, dz]) => box(.05, .44, .05, cedarDark, x + dx, .22, z + dz)); });
  cyl(.07, .085, .11, 12, ceramic, 2.4, .81, -1.2);
  cyl(.03, .035, .09, 8, white, 2.2, .81, -1.3);
  cyl(.03, .035, .09, 8, white, 2.62, .81, -1.1);
  /* pendant lamps over dining and living */
  const cord1 = cyl(.012, .012, .8, 6, ink, 2.4, 2.25, -1.2);
  cyl(.2, .26, .22, 14, mat("#e8dcc2", { roughness: .75, emissive: "#ffe8c0", emissiveIntensity: .35 }), 2.4, 1.88, -1.2);
  const lampA = light.point("#ffe1b4", .7, 2.4, 1.8, -1.2, { distance: 6.5, decay: 1.2 });
  cyl(.012, .012, .95, 6, ink, -1.75, 2.15, 1.86);
  cyl(.22, .28, .2, 14, mat("#e8dcc2", { roughness: .75, emissive: "#ffe8c0", emissiveIntensity: .35 }), -1.75, 1.75, 1.86);
  const lampB = light.point("#ffe1b4", .72, -1.75, 1.68, 1.86, { distance: 6.8, decay: 1.2 });

  /* ---------- rebuilt bath with cedar soaking tub ---------- */
  box(1.38, .1, 1.02, cedarDark, 3.72, .09, 2.72);
  box(1.38, .72, .12, cedar, 3.72, .46, 3.28);
  box(1.38, .72, .12, cedar, 3.72, .46, 2.16);
  box(.12, .72, 1.0, cedar, 3.06, .46, 2.72);
  box(.12, .72, 1.0, cedar, 4.38, .46, 2.72);
  plane(1.18, .84, bathWater, 3.72, .78, 2.72, { rx: -Math.PI / 2 });
  box(1.3, .05, .05, darkMetal, 3.72, .82, 2.16);
  box(1.3, .05, .05, darkMetal, 3.72, .82, 3.28);
  box(.05, .05, .95, darkMetal, 3.06, .82, 2.72);
  box(.05, .05, .95, darkMetal, 4.38, .82, 2.72);
  cyl(.03, .03, .5, 8, cedar, 4.32, .95, 2.65, { rz: .25 });
  box(.42, .3, .32, cedarLight, 1.75, .19, 2.92);
  cyl(.15, .12, .22, 12, cedar, 2.26, .15, 2.95);
  cyl(.13, .11, .18, 12, white, 1.35, .13, 1.45);
  box(.04, .72, .5, glass, 4.94, 1.5, 1.6);
  box(.05, .08, .56, cedarDark, 4.9, 1.12, 1.6);
  box(.05, .08, .56, cedarDark, 4.9, 1.88, 1.6);
  cyl(.022, .022, .9, 8, steel, 4.85, 1.45, 3.04, { rx: Math.PI / 2 });
  box(.28, .44, .06, ochre, 4.8, 1.48, 3.04);
  const bathLamp = light.point("#ffe8c8", .55, 2.6, 1.95, 2.1, { distance: 5.5, decay: 1.2 });

  /* ---------- soft animation: steam, leaves and lamps ---------- */
  const steam = [];
  const puffPos = [[-1.94, .64, 1.86], [-1.72, .66, 1.86], [3.58, .9, 2.68], [3.82, .92, 2.74], [3.96, .88, 2.62], [1.32, .88, -3.1]];
  puffPos.forEach(([x, y, z], i) => {
    const pm = basic("#f7f3ea", { transparent: true, opacity: .14, depthWrite: false });
    const puff = sphere(.06, pm, x, y, z, { seg: 8, cast: false, receive: false });
    steam.push({ m: puff, x, y, z, ph: i * .23, top: i === 5 ? .55 : .7 });
  });
  ctx.onFrame((now, time, dt) => {
    if (reduce) { lampA.intensity = .66; lampB.intensity = .68; return; }
    const t = now * .001;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], k = ((now * .00016 + s.ph) % 1 + 1) % 1;
      s.m.position.set(s.x + Math.sin(k * 6.28 + i) * .05, s.y + k * s.top, s.z + Math.cos(k * 5 + i) * .04);
      s.m.scale.setScalar(.07 + k * .15);
      s.m.material.opacity = Math.sin(k * Math.PI) * .2;
    }
    for (let i = 0; i < swayLeaves.length; i++) {
      const l = swayLeaves[i], sw = Math.sin(t * .8 + l.ph) * l.amp;
      l.m.position.x = l.x + sw; l.m.position.z = l.z + Math.cos(t * .65 + l.ph) * l.amp * .7;
    }
    lampA.intensity = .7 + Math.sin(now * .0016) * .025;
    lampB.intensity = .72 + Math.sin(now * .0013 + 1.4) * .025;
    if (waterTex) waterTex.offset.x = Math.sin(now * .00035) * .02;
    sun.intensity = 1.85;
  });

  return {
    fov: 62,
    exposure: .98,
    shots: [
      {
        key: "Arrival", title: "A cedar house above the Yoshino valley",
        text: "A cedar-clad mountain house sits above the Yoshino valley, with deep eaves shading a long timber deck and mossy garden.",
        eye: V(-9.8, 1.78, 6.7), look: V(0.2, 1.6, 0.2), hold: 3.4
      },
      {
        key: "Deck", title: "The valley-view deck runs along the south side",
        text: "The valley-view deck runs along the south side, where two chairs and a low table face the forested ridge.",
        eye: V(-3.6, 1.66, 4.45), look: V(1.8, 1.12, 9.0), hold: 3.1, travel: 4.2,
        via: [V(-6.6, 1.74, 5.9), V(-4.8, 1.68, 4.85)]
      },
      {
        key: "Tatami", title: "Tatami and cedar in the living room",
        text: "Tatami mats and cedar boards meet in the living room, with a low table, cushions and sliding shoji open to the deck.",
        eye: V(-4.15, 1.68, -0.35), look: V(0.2, 0.92, 1.75), hold: 3.1, travel: 4.6,
        via: [V(-2.7, 1.66, 3.6), V(-3.0, 1.66, 2.5), V(-3.9, 1.67, 1.0)],
        lookVia: [V(-1.5, 1.0, 3.0), V(-1.2, 0.95, 1.8)]
      },
      {
        key: "Kitchen", title: "A rebuilt kitchen with a north window",
        text: "The rebuilt kitchen pairs a compact sink and cooktop with open shelves, a wide north window and a small dining table.",
        eye: V(1.5, 1.64, 0.55), look: V(2.55, 0.95, -3.05), hold: 3.0, travel: 4.4,
        via: [V(-1.8, 1.67, -0.4), V(-0.5, 1.66, -0.45), V(0.55, 1.64, -0.45), V(1.0, 1.64, 0.05)],
        lookVia: [V(0.2, 1.15, -1.4), V(2.1, 1.05, -2.6)]
      },
      {
        key: "Bath", title: "Cedar soaking tub in the rebuilt bath",
        text: "A cedar soaking tub fills the rebuilt bath beside pale tile, a wooden stool and a frosted window onto the garden.",
        eye: V(1.32, 1.62, 1.5), look: V(3.78, 0.78, 2.72), hold: 3.0, travel: 4.2,
        via: [V(1.5, 1.64, 0.5), V(1.62, 1.64, 1.16)]
      },
      {
        key: "Valley", title: "Layers of cedar forest beyond the deck",
        text: "From the deck, the garden drops away to layers of cedar forest and blue ridges under the Yoshino sky.",
        eye: V(0.55, 1.7, 4.92), look: V(3.0, 1.0, 17.5), hold: 3.4, travel: 5.0,
        via: [V(1.6, 1.64, 0.92), V(1.55, 1.65, 0.3), V(0.65, 1.66, -0.5), V(-0.6, 1.66, -0.15), V(-1.75, 1.68, 1.5), V(-1.55, 1.7, 3.25), V(-0.35, 1.7, 4.45)],
        lookVia: [V(1.9, 1.2, -1.8), V(0.4, 1.2, 2.4), V(-1.5, 1.2, 5.5), V(1.0, 1.1, 11.0)]
      }
    ]
  };
};
