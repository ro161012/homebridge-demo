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

  /* ---------- palette and materials (photo PBR scans on every visible surface) ---------- */
  const cedar = mat("#8a6a4e", { map: textures.wood({ base: "#8a6a4e", dark: "#614530", light: "#a7815d", planks: 6, rx: 3, ry: 1, seed: 12 }), roughness: .82 });
  const cedarDark = mat("#5a4433", { map: textures.wood({ base: "#5a4433", dark: "#3a281d", light: "#76563f", planks: 4, rx: 2, ry: 1, seed: 9 }), roughness: .84 });
  const cedarLight = mat("#a98a68", { map: textures.wood({ base: "#a98a68", dark: "#8c6948", light: "#c9a67d", planks: 6, rx: 3, ry: 3, seed: 5 }), roughness: .74 });
  const siding = mat("#6b4d38", { map: textures.wood({ base: "#6b4d38", dark: "#4b3426", light: "#86654b", planks: 10, rx: 4, ry: 1, seed: 3 }), roughness: .88 });
  const plaster = mat("#ebe2d0", { map: textures.plaster({ base: "#ebe2d0", rx: 2, ry: 1, seed: 7 }), roughness: .93 });
  const intPlaster = mat("#e8dfcc", { map: textures.plaster({ base: "#e8dfcc", rx: 2, ry: 1, seed: 11 }), roughness: .94 });
  const ceiling = mat("#a88862", { map: textures.wood({ base: "#a88862", dark: "#826644", light: "#c3a37c", planks: 8, rx: 5, ry: 4, seed: 6 }), roughness: .86 });
  const roofMat = mat("#c8cecf", { map: textures.tile({ photo: "kawara", base: "#4e5557", dark: "#333a3c", light: "#727a7b", rx: 3.5, ry: 2 }), roughness: .85 });
  const ridgeMat = mat("#8a9396", { map: textures.tile({ photo: "kawara", base: "#363c3e", dark: "#23282a", light: "#565e61", rx: 3, ry: 1 }), roughness: .7 });
  const stone = mat("#8b887e", { map: textures.stone({ base: "#8b887e", dark: "#615e56", light: "#aaa69a", rx: 2, ry: 2 }), roughness: .93 });
  const stepStone = mat("#8b887e", { map: textures.stone({ photo: "stonefloor", base: "#8b887e", dark: "#615e56", light: "#aaa69a", rx: 2, ry: 2 }), roughness: .9 });
  const stoneDark = mat("#6c6a63", { map: textures.stone({ photo: "stonefloor", base: "#6c6a63", dark: "#4e4c46", light: "#8a877f", rx: 3, ry: 1 }), roughness: .9 });
  const mossRock = mat("#7a7d6c", { map: textures.gravel({ photo: "mossyrock", base: "#7a7d6c", dark: "#575a4d", light: "#9a9d8a", rx: 2, ry: 2 }), roughness: .96 });
  const tatami = mat("#ffffff", { map: textures.tatami({ base: "#b1aa7c", dark: "#787650", rx: 2, ry: 2 }), roughness: .95 });
  const grass = mat("#cfe0c0", { map: textures.grass({ base: "#71855a", dark: "#526642", light: "#8c9f6d", rx: 10, ry: 8, seed: 5 }), roughness: .96 });
  const valleyGrass = mat("#7d9c6e", { map: textures.grass({ base: "#5b7353", dark: "#425a40", light: "#748a63", rx: 22, ry: 14, seed: 8 }), roughness: .97 });
  const gravel = mat("#ffffff", { map: textures.gravel({ base: "#b9b3a4", dark: "#918b7e", light: "#d3cec1", rx: 4, ry: 4 }), roughness: .95 });
  const shoji = mat("#fffdf5", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5c4130" }), roughness: .9, emissive: "#fff0d0", emissiveIntensity: .16, side: "double" });
  const glass = basic("#cfe4ea", { transparent: true, opacity: .2, depthWrite: false, side: "double", fog: false });
  const frosted = mat("#e9f2f0", { transparent: true, opacity: .5, emissive: "#eaf4f0", emissiveIntensity: .16, roughness: .42, side: "double" });
  const steel = mat("#b9c0c2", { map: textures.stone({ photo: "metal", base: "#b9c0c2", dark: "#939a9d", light: "#dde3e5", rx: 2, ry: 2 }), roughness: .32, metalness: .7 });
  const darkMetal = mat("#34383a", { map: textures.stone({ photo: "metal", base: "#34383a", dark: "#222527", light: "#565c5f", rx: 2, ry: 2 }), roughness: .42, metalness: .6 });
  const white = mat("#f2efe6", { map: textures.plaster({ base: "#f2efe6", rx: 1, ry: 1, seed: 5 }), roughness: .5 });
  const ceramic = mat("#445a5a", { map: textures.plaster({ base: "#4e6a6a", rx: 1, ry: 1, seed: 3 }), roughness: .28 });
  const ink = mat("#2c3032", { map: textures.plaster({ base: "#2c3032", rx: 1, ry: 1, seed: 2 }), roughness: .55 });
  const bark = mat("#b99a78", { map: textures.wood({ photo: "bark", base: "#57432f", dark: "#3a2b1e", light: "#715b42", planks: 8, rx: 2, ry: 1, seed: 4 }), roughness: .94 });
  const foliage = [
    mat("#7fb56a", { map: textures.grass({ base: "#3f5c3c", dark: "#2b4230", light: "#5f7f52", rx: 2, ry: 2, seed: 1 }), roughness: .95 }),
    mat("#8cbf74", { map: textures.grass({ base: "#4c6d45", dark: "#365233", light: "#6b8f5e", rx: 2, ry: 2, seed: 2 }), roughness: .95 }),
    mat("#6fa65c", { map: textures.grass({ base: "#5c7c4d", dark: "#435f3a", light: "#7b9c69", rx: 2, ry: 2, seed: 3 }), roughness: .95 }),
    mat("#98c77e", { map: textures.grass({ base: "#3a5538", dark: "#283d29", light: "#55734f", rx: 2, ry: 2, seed: 4 }), roughness: .95 })
  ];
  const leafMat = mat("#7fb56a", { map: textures.grass({ base: "#4d6f45", dark: "#365233", light: "#6b8f5e", rx: 1.5, ry: 1.5, seed: 21 }), roughness: .93, side: "double" });
  const indigo = mat("#3d516a", { map: textures.fabric({ base: "#3d516a", dark: "#2b3b50", light: "#546b88", rx: 2, ry: 2 }), roughness: .93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 2, ry: 2 }), roughness: .93 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#dcd6c8", dark: "#b3ab9a", light: "#f2ede2", rx: 4, ry: 2 }), roughness: .5 });
  const shadeMat = mat("#e8dcc2", { map: textures.plaster({ base: "#e8dcc2", rx: 1, ry: 1, seed: 9 }), roughness: .7, emissive: "#ffe8c0", emissiveIntensity: .32, side: "double" });
  const mirrorTex = tex(64, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#dbe8ec"); gr.addColorStop(.45, "#b9cdd4"); gr.addColorStop(.55, "#e8f1f3"); gr.addColorStop(1, "#9fb7c0");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(8, 54); g.lineTo(46, 10); g.stroke();
  }, { wrap: false });
  const mirrorMat = basic("#ffffff", { map: mirrorTex });
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#efe7d5"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#6d7564"; g.beginPath(); g.moveTo(4, 92); g.lineTo(24, 56); g.lineTo(38, 78); g.lineTo(52, 44); g.lineTo(60, 92); g.closePath(); g.fill();
    g.fillStyle = "rgba(60,56,48,.28)"; g.beginPath(); g.moveTo(8, 102); g.lineTo(28, 72); g.lineTo(44, 90); g.lineTo(56, 62); g.lineTo(60, 104); g.closePath(); g.fill();
    g.fillStyle = "#b0402c"; g.fillRect(48, 14, 5, 5);
  }, { wrap: false });
  const scrollMat = basic("#ffffff", { map: scrollTex, side: "double" });
  const waterTex = textures.water({ base: "#406b6d", light: "#8ab0aa", dark: "#24464b", rx: 2, ry: 1, seed: 4 });
  const bathWater = mat("#ffffff", { map: waterTex, roughness: .14, metalness: .18, transparent: true, opacity: .86 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || .14, m || plaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || .14, y1 - y0, z1 - z0, m || plaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- valley, grounds, cedar forest and ridges ---------- */
  plane(90, 34, grass, 0, -0.03, -9, { rx: -Math.PI / 2, cast: false });      // yard terrace
  plane(150, 76, valleyGrass, 0, -3.6, 43, { rx: -Math.PI / 2, cast: false }); // valley floor
  const retainingMat = mat("#8a877f", { map: textures.stone({ base: "#6c6a63", dark: "#4e4c46", light: "#8a877f", rx: 10, ry: 2 }), roughness: .92 });
  box(46, 3.7, .6, retainingMat, 0, -1.85, 8.05, { cast: false });                // mossy retaining wall below the deck
  box(1.5, .05, 10.65, gravel, 6.5, .012, -1.625, { cast: false });           // approach path along the east side
  box(1.5, .05, 3.2, gravel, 5.9, .012, 5.3, { cast: false });
  function ridge(x, y, z, r, sx, sy, sz, m) { sphere(r, m, x, y, z, { sx, sy, sz, seg: 20, cast: false, receive: false }); }
  const farMat = mat("#a9c4c6", { map: textures.grass({ base: "#708b85", dark: "#5c7772", light: "#88a29b", rx: 5, ry: 2, seed: 31 }), roughness: .98 });
  const nearHill = mat("#8fae86", { map: textures.grass({ base: "#587662", dark: "#45604e", light: "#6f8d79", rx: 5, ry: 2, seed: 33 }), roughness: .98 });
  const midHill = mat("#9bb8b0", { map: textures.grass({ base: "#648078", dark: "#4f6a63", light: "#7d9990", rx: 5, ry: 2, seed: 35 }), roughness: .98 });
  ridge(-28, -7, 64, 30, 1.5, .62, .85, farMat);
  ridge(26, -8, 68, 32, 1.6, .66, .9, farMat);
  ridge(0, -11, 72, 34, 1.7, .6, .85, midHill);
  ridge(-16, -5, 42, 20, 1.4, .42, .75, nearHill);
  ridge(19, -5.2, 46, 22, 1.5, .44, .8, nearHill);
  ridge(-42, -9, 82, 38, 1.6, .6, .8, farMat);
  ridge(44, -10, 86, 40, 1.7, .62, .8, midHill);
  function cedarTree(x, z, h, tone, baseY, far) {
    const by = baseY || 0;
    const tr = Math.max(.07, h * .024);
    cyl(tr * .5, tr, h * .72, 8, bark, x, by + h * .36, z, { cast: false, receive: false });
    if (!far) cyl(tr * 1.05, tr * 1.5, .22, 8, bark, x, by + .11, z, { cast: false, receive: false });
    const tiers = far ? 3 : 4;
    for (let k = 0; k < tiers; k++) {
      const f = k / (tiers - 1);
      const y = by + h * (.44 + f * .5);
      const rad = h * ((far ? .18 : .155) - f * (far ? .11 : .09)) * (far ? 1.05 : 1) * (.94 + ((tone + k) % 3) * .05);
      const m = foliage[(tone + k) % foliage.length];
      cyl(rad * .35, rad, h * (.27 - f * .06), 10, m, x, y, z, { cast: false, receive: false });
      if (!far) {
        const a = k * 1.4 + tone;
        sphere(rad * .58, foliage[(tone + k + 1) % foliage.length], x + Math.cos(a) * rad * .72, y - h * .035, z + Math.sin(a) * rad * .72, { sx: 1.2, sy: .5, sz: 1.1, seg: 8, cast: false, receive: false });
      }
    }
    sphere(h * .045, foliage[(tone + 1) % foliage.length], x, by + h * .96, z, { sx: .8, sy: 1.5, sz: .8, seg: 8, cast: false, receive: false });
  }
  [[-8.8, 2.6, 7.4, 0], [-11.2, -3.4, 8.2, 1], [-13.4, 5.2, 7.0, 2], [8.6, 3.6, 7.6, 1], [11.4, -2.8, 8.4, 0], [12.8, 6.0, 6.8, 2]].forEach(([x, z, h, t]) => cedarTree(x, z, h, t, 0, false));
  [[-20, 15, 11, 0], [-13, 17, 10, 1], [-7.5, 21, 12, 2], [8, 18, 11, 0], [14, 20, 12, 1], [21, 16, 10, 2], [-18, 27, 13, 1], [-4, 29, 13, 0], [9, 30, 14, 2], [23, 27, 12, 3]].forEach(([x, z, h, t]) => cedarTree(x, z, h, t, -3.6, true));
  /* low shrubs and mossy rocks around the garden */
  function shrub(x, y, z, r, tone) {
    sphere(r, foliage[tone % 4], x, y + r * .55, z, { sx: 1.25, sy: .8, sz: 1.1, seg: 9, cast: false, receive: false });
    sphere(r * .7, foliage[(tone + 1) % 4], x + r * .6, y + r * .45, z + r * .25, { sx: 1.15, sy: .75, sz: 1, seg: 8, cast: false, receive: false });
  }
  shrub(-7.8, 0, 2.4, .5, 1); shrub(-6.1, 0, 7.3, .42, 2); shrub(7.7, 0, 5.6, .52, 0);
  shrub(-2.4, 0, 7.5, .38, 3); shrub(8.3, 0, .4, .48, 1); shrub(2.7, 0, 7.7, .42, 2);
  [[-5.6, 6.9, .42], [6.9, 6.5, .48], [-8.6, 7.5, .36], [3.3, 7.9, .3]].forEach(([x, z, r]) => sphere(r, mossRock, x, r * .35, z, { sx: 1.3, sy: .65, sz: 1, seg: 7, cast: false, receive: false }));
  /* stepping stones and a rebuilt stone lantern in the garden */
  [[-4.6, 5.9], [-3.8, 6.6], [-4.2, 7.3], [5.4, 6.4], [4.9, 7.0], [-5.4, 6.4], [3.9, 6.9]].forEach(([x, z], i) => cyl(.3 + (i % 3) * .03, .34 + (i % 3) * .03, .07, 10, stepStone, x, .03, z, { ry: i * .7, cast: false }));
  cyl(.32, .4, .1, 10, stepStone, -7.0, .05, 5.7);
  cyl(.085, .11, .78, 8, stone, -7.0, .49, 5.7);
  rbox(.44, .08, .44, .02, stepStone, -7.0, .92, 5.7);
  [[-7.13, 5.57], [-6.87, 5.57], [-7.13, 5.83], [-6.87, 5.83]].forEach(([x, z]) => box(.07, .3, .07, stone, x, 1.11, z));
  box(.2, .24, .2, basic("#ffd28a"), -7.0, 1.11, 5.7);
  cyl(.07, .34, .16, 8, stoneDark, -7.0, 1.34, 5.7);
  sphere(.06, stepStone, -7.0, 1.48, 5.7);
  /* woodpile rack and a hooped rain barrel beside the east wall */
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - (r === 2 ? 1 : 0); c++) cyl(.09, .09, .62, 7, bark, 5.75 + c * .19 + r * .095, .1 + r * .17, 2.5, { rx: Math.PI / 2, cast: false });
  box(.07, .95, .07, cedarDark, 5.6, .47, 2.22); box(.07, .95, .07, cedarDark, 6.82, .47, 2.22);
  box(1.3, .06, .06, cedarDark, 6.21, .95, 2.22);
  cyl(.3, .33, .64, 12, cedarDark, 5.9, .32, 1.35);
  cyl(.328, .328, .035, 12, darkMetal, 5.9, .18, 1.35);
  cyl(.316, .316, .035, 12, darkMetal, 5.9, .48, 1.35);
  cyl(.27, .27, .02, 12, basic("#5d7f81"), 5.9, .625, 1.35);

  /* ---------- house shell: floors, walls, gable roof and deep eaves ---------- */
  box(10.05, .3, 7.05, stoneDark, 0, -.15, 0, { cast: false });
  box(12.0, .17, 4.95, roofMat, 0, 3.72, 2.34, { rx: .298 });
  box(12.0, .17, 4.95, roofMat, 0, 3.72, -2.34, { rx: -.298 });
  cyl(.16, .16, 12.25, 10, ridgeMat, 0, 4.47, 0, { rz: Math.PI / 2 });
  cyl(.175, .175, .09, 10, ridgeMat, 6.16, 4.47, 0, { rz: Math.PI / 2 });
  cyl(.175, .175, .09, 10, ridgeMat, -6.16, 4.47, 0, { rz: Math.PI / 2 });
  [-6.0, -4.0, -2.0, 0, 2.0, 4.0, 6.0].forEach(x => box(.12, .12, 1.0, cedarDark, x, 3.13, 4.24, { rx: .298 }));
  [-6.0, -3.0, 0, 3.0, 6.0].forEach(x => box(.12, .12, 1.0, cedarDark, x, 3.13, -4.24, { rx: -.298 }));
  box(12.02, .16, .07, cedarDark, 0, 2.99, 4.71);
  box(12.02, .16, .07, cedarDark, 0, 2.99, -4.71);
  [.4, .8, 1.2, 1.6, 2.0, 2.4].forEach(dz => {
    box(12.0, .035, .07, ridgeMat, 0, 3.72 - dz * .2936 + .101, 2.34 + dz * .956, { rx: .298, cast: false });
    box(12.0, .035, .07, ridgeMat, 0, 3.72 - dz * .2936 + .101, -2.34 - dz * .956, { rx: -.298, cast: false });
  });
  [1, -1].forEach(s => { box(.07, .22, 4.95, cedarDark, 6.03 * s, 3.68, 2.34, { rx: .298 }); box(.07, .22, 4.95, cedarDark, 6.03 * s, 3.68, -2.34, { rx: -.298 }); });
  cyl(.065, .065, 12.0, 10, darkMetal, 0, 2.86, 4.82, { rz: Math.PI / 2 });
  cyl(.045, .045, 2.74, 8, darkMetal, 5.58, 1.49, 4.9);
  cyl(.045, .045, .22, 8, darkMetal, 5.5, .14, 4.82, { rz: Math.PI / 2 });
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
  /* east wall (x = 5.0): split around the high bath slot window */
  wallZ(-3.5, 1.35, 5.0, 0, 2.65, ET);
  wallZ(1.85, 3.5, 5.0, 0, 2.65, ET);
  wallZ(1.35, 1.85, 5.0, 0, 1.14, ET);
  wallZ(1.35, 1.85, 5.0, 1.86, 2.65, ET);
  wallZ(-3.5, 3.5, -5.0, 0, 2.65, ET);
  /* exterior cedar cladding, battens, posts, sills and eave beams */
  box(.045, .92, 6.9, siding, -5.08, .5, 0);
  box(.045, .92, 6.9, siding, 5.08, .5, 0);
  box(4.9, .92, .045, siding, -2.5, .5, -3.58);
  box(1.575, .92, .045, siding, 2.6125, .5, -3.58);
  box(.5, .92, .045, siding, 4.75, .5, -3.58);
  box(1.2, .92, .045, siding, -4.4, .5, 3.58);
  box(4.85, .92, .045, siding, 2.58, .5, 3.58);
  for (let i = 0; i < 6; i++) box(.035, .9, .03, cedarDark, .45 + i * .82, .5, 3.615);
  for (let i = 0; i < 7; i++) box(.03, .9, .035, cedarDark, -5.115, .5, -3.1 + i * .98);
  for (let i = 0; i < 6; i++) box(.035, .9, .03, cedarDark, -4.75 + i * .84, .5, -3.615);
  for (let i = 0; i < 2; i++) box(.035, .9, .03, cedarDark, 2.05 + i * .7, .5, -3.615);
  box(4.85, .06, .05, cedarDark, 2.58, 1.0, 3.605);
  box(1.575, .06, .05, cedarDark, 2.6125, 1.0, -3.605);
  box(.5, .06, .05, cedarDark, 4.75, 1.0, -3.605);
  box(.05, .06, 6.9, cedarDark, -5.115, 1.0, 0);
  box(.05, .06, 6.9, cedarDark, 5.115, 1.0, 0);
  [[-5.06, -3.56], [5.06, -3.56], [-5.06, 3.56], [5.06, 3.56], [-.1, 3.56], [1.45, 3.56], [-1.75, -3.56], [3.95, -3.56]].forEach(([x, z]) => box(.2, 2.72, .2, cedarDark, x, 1.36, z));
  box(10.7, .16, .17, cedarDark, 0, 2.64, 3.58);
  box(10.7, .16, .17, cedarDark, 0, 2.64, -3.58);
  box(.17, .16, 7.2, cedarDark, 5.08, 2.64, 0);
  box(.17, .16, 7.2, cedarDark, -5.08, 2.64, 0);
  /* exposed timber frame on the plaster walls and gables */
  box(.16, 1.6, .16, cedarDark, 4.3, 1.8, 3.58);
  box(4.9, .14, .12, cedarDark, 2.58, 2.2, 3.58);
  box(.16, 1.6, .16, cedarDark, 2.62, 1.8, -3.58);
  box(1.55, .14, .12, cedarDark, 2.62, 2.08, -3.58);
  box(.16, 1.6, .16, cedarDark, -5.08, 1.8, -1.2);
  box(.16, 1.6, .16, cedarDark, -5.08, 1.8, 1.2);
  box(.12, .14, 6.9, cedarDark, -5.08, 2.08, 0);
  box(.16, 1.6, .16, cedarDark, 5.08, 1.8, -1.2);
  box(.16, 1.6, .16, cedarDark, 5.08, 1.8, 1.2);
  box(.12, .14, 6.9, cedarDark, 5.08, 2.08, 0);
  box(.12, .14, 3.5, cedarDark, -5.12, 2.78, 0);
  box(.12, 1.5, .12, cedarDark, -5.12, 3.5, 0);
  box(.12, .14, 3.5, cedarDark, 5.12, 2.78, 0);
  box(.12, 1.5, .12, cedarDark, 5.12, 3.5, 0);
  /* kitchen window (north): glass, sash, mullions and sill */
  plane(1.03, 1.06, glass, 1.325, 1.52, -3.46);
  box(1.18, .07, .12, cedarDark, 1.325, 2.08, -3.43);
  box(1.18, .07, .12, cedarDark, 1.325, .96, -3.43);
  box(.07, 1.12, .12, cedarDark, .8, 1.52, -3.43);
  box(.07, 1.12, .12, cedarDark, 1.85, 1.52, -3.43);
  box(.05, 1.08, .08, cedarDark, 1.325, 1.52, -3.43);
  box(1.05, .04, .06, cedar, 1.325, 1.52, -3.44);
  box(1.22, .04, .16, cedar, 1.325, .95, -3.4);
  cyl(.055, .07, .11, 10, ceramic, .98, 1.025, -3.36);
  sphere(.08, leafMat, .98, 1.12, -3.36, { sx: 1.1, sy: .8, sz: 1, seg: 8, cast: false });
  /* bath window (south, frosted): frame, sash and sill */
  plane(1.46, .82, frosted, 2.75, 1.6, 3.43);
  box(1.6, .07, .1, cedarDark, 2.75, 2.04, 3.44);
  box(1.6, .07, .1, cedarDark, 2.75, 1.16, 3.44);
  box(.07, .82, .1, cedarDark, 1.95, 1.6, 3.44);
  box(.07, .82, .1, cedarDark, 3.55, 1.6, 3.44);
  box(.04, .82, .07, cedar, 2.75, 1.6, 3.43);
  box(1.66, .04, .16, cedar, 2.75, 1.11, 3.4);
  /* high slot window on the east bath wall */
  box(.16, .06, .56, cedarDark, 5.0, 1.86, 1.6);
  box(.16, .06, .56, cedarDark, 5.0, 1.14, 1.6);
  box(.16, .78, .06, cedarDark, 5.0, 1.5, 1.35);
  box(.16, .78, .06, cedarDark, 5.0, 1.5, 1.85);
  plane(.46, .64, frosted, 5.0, 1.5, 1.6, { ry: Math.PI / 2 });
  box(.1, .04, .6, cedar, 4.95, 1.12, 1.6);
  box(.09, .04, .62, cedarDark, 5.09, 1.12, 1.6);
  /* sliding entry door on the north wall, parked open (cedar frame + glass) */
  box(.075, 2.0, .04, cedar, 2.88, 1.03, -3.405);
  box(.075, 2.0, .04, cedar, 3.82, 1.03, -3.405);
  box(.9, .09, .04, cedar, 3.35, 1.985, -3.405);
  box(.9, .12, .04, cedar, 3.35, .09, -3.405);
  box(.9, .06, .04, cedar, 3.35, 1.05, -3.405);
  plane(.86, 1.78, glass, 3.35, 1.045, -3.39);
  rbox(.025, .26, .03, .01, darkMetal, 3.79, 1.2, -3.375);
  box(2.2, .05, .07, darkMetal, 3.8, 2.11, -3.39);
  box(1.3, .08, .55, stepStone, 3.95, .04, -3.82, { cast: false });
  box(.1, 2.1, .16, cedarDark, 3.38, 1.05, -3.5);
  box(.1, 2.1, .16, cedarDark, 4.52, 1.05, -3.5);

  /* ---------- interior partitions, floors, ceiling and beams ---------- */
  plane(5.55, 3.84, cedarLight, -2.1, .03, -1.48, { rx: -Math.PI / 2 });
  plane(5.2, 2.92, tatami, -2.1, .035, 1.9, { rx: -Math.PI / 2 });
  box(5.25, .025, .06, indigo, -2.1, .05, 1.62);
  box(5.25, .025, .06, indigo, -2.1, .05, 2.88);
  box(.06, .025, 2.9, indigo, -2.1, .05, 1.9);
  plane(4.15, 2.5, cedarLight, 2.85, .03, -1.24, { rx: -Math.PI / 2 });
  plane(4.2, 2.52, bathTile, 2.86, .036, 2.2, { rx: -Math.PI / 2 });
  box(10.15, .07, 7.0, ceiling, 0, 2.68, 0);
  [-4.5, -2.2, 0, 2.2, 4.5].forEach(x => box(.16, .17, 7.1, cedarDark, x, 2.56, 0));
  /* partition x = 0.7 with opening z -1.1..0.1 */
  wallZ(-3.5, -1.1, 0.7, 0, 2.65, .12, intPlaster);
  wallZ(0.1, 3.5, 0.7, 0, 2.65, .12, intPlaster);
  box(.12, .55, 1.2, intPlaster, .7, 2.375, -.5);
  box(.17, 2.15, .1, cedarDark, .7, 1.07, -1.12);
  box(.17, 2.15, .1, cedarDark, .7, 1.07, .12);
  box(.17, .1, 1.35, cedarDark, .7, 2.14, -.5);
  /* sliding door parked over the wall (cedar frame + glass) */
  box(.04, 1.98, .07, cedar, .785, 1.03, -2.05);
  box(.04, 1.98, .07, cedar, .785, 1.03, -1.19);
  box(.04, .09, .78, cedar, .785, 1.97, -1.62);
  box(.04, .12, .78, cedar, .785, .09, -1.62);
  box(.04, .05, .78, cedar, .785, 1.04, -1.62);
  plane(.74, 1.78, glass, .81, 1.045, -1.62, { ry: Math.PI / 2 });
  rbox(.02, .22, .03, .008, darkMetal, .812, 1.15, -1.21);
  box(.05, .045, 1.05, darkMetal, .785, 2.12, -1.62);
  /* partition z = 0.9 between kitchen and bath, doorway x 1.2..2.1 */
  wallX(0.7, 1.2, 0.9, 0, 2.65, .12, intPlaster);
  wallX(2.1, 5.0, 0.9, 0, 2.65, .12, intPlaster);
  box(.9, .55, .12, intPlaster, 1.65, 2.375, .9);
  box(.1, 2.15, .17, cedarDark, 1.2, 1.07, .9);
  box(.1, 2.15, .17, cedarDark, 2.1, 1.07, .9);
  box(1.0, .1, .17, cedarDark, 1.65, 2.14, .9);
  /* sliding bath door parked on the kitchen side (cedar frame + frosted pane) */
  box(.07, 2.0, .04, cedar, 1.98, 1.03, .818);
  box(.07, 2.0, .04, cedar, 2.78, 1.03, .818);
  box(.87, .09, .04, cedar, 2.38, 1.985, .818);
  box(.87, .12, .04, cedar, 2.38, .09, .818);
  box(.87, .05, .04, cedar, 2.38, 1.06, .818);
  plane(.74, 1.78, frosted, 2.38, 1.045, .79, { ry: Math.PI });
  rbox(.025, .22, .025, .008, darkMetal, 2.74, 1.15, .787);
  box(1.0, .045, .05, darkMetal, 2.38, 2.12, .818);
  /* living-room shoji panels, parked open on the left of the wide opening */
  [-3.25, -2.28].forEach(x => {
    box(.9, 2.14, .03, shoji, x, 1.11, 3.47);
    box(.05, 2.2, .075, cedarDark, x - .435, 1.11, 3.47);
    box(.05, 2.2, .075, cedarDark, x + .435, 1.11, 3.47);
    box(.92, .06, .075, cedarDark, x, 2.19, 3.47);
    box(.92, .09, .075, cedarDark, x, .045, 3.47);
  });
  box(.12, 2.24, .15, cedarDark, -3.79, 1.12, 3.47);
  box(.12, 2.24, .15, cedarDark, .1, 1.12, 3.47);
  box(4.05, .12, .16, cedarDark, -1.82, 2.24, 3.47);

  /* ---------- engawa deck, rail, steps and valley furniture ---------- */
  box(10.9, .12, 1.62, cedarLight, 0, .24, 4.36);
  box(10.9, .09, .12, cedarDark, 0, .17, 5.12);
  box(10.9, .1, .05, cedarDark, 0, .24, 5.19);
  [[-5.25, 4.36], [-2.65, 4.36], [0, 4.36], [2.65, 4.36], [5.25, 4.36]].forEach(([x, z]) => box(.14, .32, .14, cedarDark, x, .1, z));
  const posts = [-5.2, -2.6, 0, 2.6, 5.2];
  posts.forEach(x => { cyl(.075, .085, 2.46, 8, cedarDark, x, 1.45, 5.1); cyl(.15, .18, .1, 8, stepStone, x, .05, 5.1, { cast: false }); });
  box(10.9, .16, .15, cedarDark, 0, 2.68, 5.08);
  /* low rail with a gap for the steps on the east side */
  [-5.2, -3.1, -1.0, 1.1, 3.45].forEach(x => { box(.08, .72, .08, cedarDark, x, .64, 5.12); rbox(.11, .03, .11, .01, cedarDark, x, 1.015, 5.12); });
  box(8.7, .07, .09, cedar, -.88, .94, 5.12);
  box(8.7, .06, .08, cedar, -.88, .58, 5.12);
  box(.14, .72, .08, cedarDark, 4.55, .64, 5.12);
  box(.4, .07, .09, cedar, 4.75, .94, 5.12);
  box(1.25, .14, .5, stepStone, 4.15, .1, 5.42);
  box(1.25, .14, .42, stepStone, 4.15, .03, 5.78, { cast: false });
  /* low table and two chairs on the deck */
  rbox(1.0, .06, .72, .018, cedar, 3.05, .72, 4.42);
  box(.86, .05, .58, cedarDark, 3.05, .665, 4.42);
  [[2.65, 4.16], [3.45, 4.16], [2.65, 4.68], [3.45, 4.68]].forEach(([x, z]) => rbox(.055, .38, .055, .012, cedarDark, x, .5, z));
  [[2.48, 4.42], [3.62, 4.42]].forEach(([x, z], i) => {
    rbox(.48, .08, .46, .03, indigo, x, .66, z);
    rbox(.08, .5, .46, .025, cedarDark, x + (i ? .23 : -.23), .88, z);
    [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(([dx, dz]) => rbox(.05, .34, .05, .01, cedarDark, x + dx, .48, z + dz));
  });
  rbox(.42, .025, .3, .01, cedarDark, 3.05, .765, 4.42);
  cyl(.08, .1, .12, 10, ceramic, 3.05, .84, 4.42);
  cyl(.035, .04, .09, 8, white, 2.82, .81, 4.35);
  cyl(.035, .04, .09, 8, white, 3.26, .81, 4.5);

  /* ---------- living room: tatami, table, cushions, tokonoma and tansu ---------- */
  rbox(1.42, .07, .84, .02, cedarDark, -1.75, .4, 1.86);
  rbox(1.24, .03, .66, .012, cedar, -1.75, .445, 1.86);
  [[-2.32, 1.57], [-1.18, 1.57], [-2.32, 2.15], [-1.18, 2.15]].forEach(([x, z]) => rbox(.08, .32, .08, .015, cedarDark, x, .2, z));
  box(1.2, .05, .62, cedarDark, -1.75, .345, 1.86);
  [[-2.35, 1.25, indigo], [-1.12, 1.3, ochre], [-2.32, 2.5, ochre], [-1.1, 2.46, indigo]].forEach(([x, z, m]) => rbox(.62, .09, .62, .045, m, x, .085, z));
  cyl(.085, .1, .13, 12, ceramic, -1.98, .525, 1.86);
  cyl(.03, .04, .1, 8, white, -1.6, .515, 1.74);
  cyl(.03, .04, .1, 8, white, -1.5, .515, 1.96);
  rbox(.42, .03, .28, .01, ceramic, -1.73, .47, 1.87);
  /* tokonoma alcove on the west wall */
  rbox(.58, .13, 2.0, .02, cedarDark, -4.7, .065, 1.9);
  box(.05, 1.4, 1.4, cedar, -4.92, 1.55, 1.9);
  plane(.54, 1.22, scrollMat, -4.88, 1.6, 1.9, { ry: Math.PI / 2 });
  cyl(.07, .1, .3, 12, ceramic, -4.62, .29, 2.55);
  [[.2, .26, 0], [-.22, .24, 1], [.05, .4, 2]].forEach(([oz, h, k]) => cyl(.012, .02, h, 6, bark, -4.64 + (k - 1) * .02, .43 + h / 2, 2.55 + oz * .35, { rz: (k - 1) * .22 }));
  sphere(.08, leafMat, -4.62, .66, 2.68, { sx: 1.2, sy: .4, sz: .8 });
  sphere(.07, leafMat, -4.7, .55, 2.4, { sx: 1.1, sy: .4, sz: .8 });
  /* tansu chest and a writing desk along the north wall */
  rbox(1.45, 1.0, .5, .025, cedarDark, -3.1, .52, -3.16);
  box(1.36, .05, .44, ink, -3.1, .03, -3.16);
  rbox(1.5, .055, .55, .018, cedar, -3.1, 1.045, -3.16);
  [.28, .55, .82].forEach(y => {
    rbox(1.3, .2, .03, .012, cedar, -3.1, y, -2.9);
    rbox(.16, .025, .03, .008, darkMetal, -3.45, y + .02, -2.875);
    rbox(.16, .025, .03, .008, darkMetal, -2.75, y + .02, -2.875);
  });
  rbox(.9, .05, .55, .015, cedar, -3.9, .75, 2.7);
  box(.82, .07, .46, cedarDark, -3.9, .695, 2.7);
  [[-4.26, 2.48], [-3.54, 2.48], [-4.26, 2.92], [-3.54, 2.92]].forEach(([x, z]) => rbox(.055, .7, .055, .012, cedarDark, x, .37, z));
  box(.24, .006, .32, white, -3.95, .778, 2.68);
  rbox(.08, .025, .11, .008, ink, -3.72, .791, 2.72);
  cyl(.006, .008, .22, 6, cedarDark, -3.83, .79, 2.62, { rz: 1.3 });
  /* potted fern near the opening to the deck */
  const swayLeaves = [];
  cyl(.19, .24, .34, 12, ceramic, .22, .2, 2.85);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2, leaf = sphere(.11, leafMat, .22 + Math.cos(a) * .2, .52 + (i % 2) * .1, 2.85 + Math.sin(a) * .2, { sx: 1.8, sy: .16, sz: .55, seg: 8, ry: a, cast: false });
    swayLeaves.push({ m: leaf, x: .22 + Math.cos(a) * .2, y: .52 + (i % 2) * .1, z: 2.85 + Math.sin(a) * .2, ph: i * 1.3, amp: .02 });
  }

  /* ---------- kitchen and dining ---------- */
  box(2.55, .86, .58, cedarLight, 2.05, .47, -3.13);
  box(2.5, .1, .46, ink, 2.05, .05, -3.17);
  [1.06, 1.58, 2.1, 2.62].forEach((x, i) => {
    rbox(.5, .68, .03, .012, cedarLight, x, .48, -2.86);
    rbox(.16, .025, .03, .008, steel, x + (i % 2 ? .12 : -.12), .72, -2.835);
  });
  rbox(2.62, .06, .64, .018, white, 2.05, .9, -3.09);
  rbox(.56, .025, .44, .012, steel, 1.32, .935, -3.13);
  box(.46, .02, .34, ink, 1.32, .95, -3.13);
  rbox(.07, .04, .07, .012, steel, 1.32, .955, -3.38);
  cyl(.022, .022, .3, 8, steel, 1.32, 1.12, -3.38);
  cyl(.022, .022, .22, 8, steel, 1.32, 1.27, -3.27, { rx: Math.PI / 2 });
  cyl(.022, .022, .06, 8, steel, 1.32, 1.24, -3.17);
  rbox(.52, .03, .44, .012, darkMetal, 2.62, .94, -3.13);
  cyl(.1, .1, .02, 14, ink, 2.5, .965, -3.13);
  cyl(.085, .085, .02, 14, ink, 2.74, .965, -3.13);
  cyl(.055, .055, .012, 12, darkMetal, 2.5, .98, -3.13);
  cyl(.045, .045, .012, 12, darkMetal, 2.74, .98, -3.13);
  [2.38, 2.5, 2.62].forEach(x => cyl(.022, .022, .03, 10, steel, x, .965, -2.92, { rx: Math.PI / 2 }));
  cyl(.13, .15, .16, 12, ceramic, 2.5, 1.04, -3.13);
  rbox(.7, .12, .46, .02, steel, 2.62, 2.0, -3.3);
  box(.22, .5, .2, steel, 2.62, 2.3, -3.4);
  box(.95, .05, .26, cedar, 2.05, 1.58, -3.35);
  [.86, 1.66].forEach((x, i) => cyl(.055, .07, .17 + (i % 2) * .05, 10, i % 2 ? ceramic : white, x, 1.7, -3.32));
  cyl(.11, .11, .04, 12, white, 2.9, 1.63, -3.32);
  box(.48, .05, .2, darkMetal, 2.65, .5, -3.42, { cast: false });
  [[1.14, .62], [2.86, .62]].forEach(x => box(.05, .5, .05, cedarDark, x, .5, -3.28));
  /* two-door fridge with plinth, handles and top vent */
  rbox(.74, 1.72, .7, .04, white, 4.5, .88, -3.08);
  box(.68, .08, .62, ink, 4.5, .04, -3.1);
  rbox(.7, .5, .035, .015, white, 4.5, 1.44, -2.72);
  rbox(.7, .9, .035, .015, white, 4.5, .72, -2.72);
  rbox(.03, .34, .035, .012, steel, 4.2, 1.44, -2.69);
  rbox(.03, .56, .035, .012, steel, 4.2, .98, -2.69);
  box(.56, .025, .02, darkMetal, 4.5, 1.74, -2.74);
  /* dining table and two stools */
  rbox(1.15, .055, .72, .018, cedar, 2.4, .73, -1.2);
  box(1.02, .06, .6, cedarDark, 2.4, .675, -1.2);
  [[1.95, -1.48], [2.85, -1.48], [1.95, -.92], [2.85, -.92]].forEach(([x, z]) => rbox(.055, .7, .055, .012, cedarDark, x, .35, z));
  [[1.75, -1.2], [3.05, -1.2]].forEach(([x, z]) => {
    rbox(.42, .07, .42, .03, ochre, x, .46, z);
    [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]].forEach(([dx, dz]) => rbox(.05, .44, .05, .01, cedarDark, x + dx, .22, z + dz));
    box(.36, .03, .03, cedarDark, x, .2, z);
  });
  cyl(.07, .085, .11, 12, ceramic, 2.4, .81, -1.2);
  cyl(.03, .035, .09, 8, white, 2.2, .81, -1.3);
  cyl(.03, .035, .09, 8, white, 2.62, .81, -1.1);
  /* pendant lamps over dining and living */
  cyl(.012, .012, .8, 6, ink, 2.4, 2.25, -1.2);
  cyl(.035, .035, .04, 10, darkMetal, 2.4, 2.64, -1.2);
  cyl(.2, .26, .22, 14, shadeMat, 2.4, 1.88, -1.2);
  sphere(.045, basic("#fff3d6"), 2.4, 1.77, -1.2, { seg: 10, cast: false, receive: false });
  const lampA = light.point("#ffe1b4", .7, 2.4, 1.8, -1.2, { distance: 6.5, decay: 1.2 });
  cyl(.012, .012, .95, 6, ink, -1.75, 2.15, 1.86);
  cyl(.035, .035, .04, 10, darkMetal, -1.75, 2.64, 1.86);
  cyl(.22, .28, .2, 14, shadeMat, -1.75, 1.75, 1.86);
  sphere(.045, basic("#fff3d6"), -1.75, 1.65, 1.86, { seg: 10, cast: false, receive: false });
  const lampB = light.point("#ffe1b4", .72, -1.75, 1.68, 1.86, { distance: 6.8, decay: 1.2 });

  /* ---------- rebuilt bath with cedar soaking tub ---------- */
  box(1.38, .1, 1.02, cedarDark, 3.72, .09, 2.72);
  box(1.38, .72, .12, cedar, 3.72, .46, 3.28);
  box(1.38, .72, .12, cedar, 3.72, .46, 2.16);
  box(.12, .72, 1.0, cedar, 3.06, .46, 2.72);
  box(.12, .72, 1.0, cedar, 4.38, .46, 2.72);
  [[3.06, 2.16], [4.38, 2.16], [3.06, 3.28], [4.38, 3.28]].forEach(([x, z]) => box(.09, .74, .09, cedarDark, x, .47, z));
  rbox(1.52, .06, .16, .02, cedarDark, 3.72, .835, 2.16);
  rbox(1.52, .06, .16, .02, cedarDark, 3.72, .835, 3.28);
  rbox(.16, .06, .96, .02, cedarDark, 3.06, .835, 2.72);
  rbox(.16, .06, .96, .02, cedarDark, 4.38, .835, 2.72);
  box(1.4, .035, .02, darkMetal, 3.72, .3, 2.095);
  box(1.4, .035, .02, darkMetal, 3.72, .62, 2.095);
  box(.02, .035, 1.02, darkMetal, 2.995, .3, 2.72);
  box(.02, .035, 1.02, darkMetal, 2.995, .62, 2.72);
  plane(1.16, .92, bathWater, 3.72, .78, 2.72, { rx: -Math.PI / 2 });
  cyl(.03, .03, .5, 8, cedar, 4.32, .95, 2.65, { rz: .25 });
  cyl(.022, .022, .26, 8, steel, 3.95, .93, 2.22);
  cyl(.022, .022, .2, 8, steel, 3.95, 1.05, 2.31, { rx: Math.PI / 2 });
  cyl(.022, .022, .05, 8, steel, 3.95, 1.02, 2.4);
  /* tiled splash panels on the south and east walls */
  plane(1.5, .9, bathTile, 3.75, .55, 3.425);
  plane(1.3, .9, bathTile, 4.925, .55, 2.75, { ry: -Math.PI / 2 });
  /* stool, bucket, towel rail, mirror and shelf */
  rbox(.42, .05, .3, .015, cedarLight, 1.75, .36, 2.92);
  [[1.58, 2.8], [1.92, 2.8], [1.58, 3.04], [1.92, 3.04]].forEach(([x, z]) => rbox(.05, .3, .05, .01, cedarDark, x, .18, z));
  cyl(.15, .12, .22, 12, cedar, 2.26, .15, 2.95);
  cyl(.155, .155, .025, 12, darkMetal, 2.26, .24, 2.95);
  cyl(.13, .11, .18, 12, white, 1.35, .13, 1.45);
  cyl(.022, .022, .7, 8, steel, 4.86, 1.45, 3.04, { rx: Math.PI / 2 });
  rbox(.05, .44, .28, .02, ochre, 4.82, 1.48, 3.04);
  rbox(.035, .58, .46, .02, cedarDark, 4.9, 1.55, 1.05);
  plane(.4, .52, mirrorMat, 4.875, 1.55, 1.05, { ry: -Math.PI / 2 });
  rbox(.14, .035, .5, .01, cedar, 4.86, 1.05, 1.05);
  cyl(.035, .04, .14, 10, ceramic, 4.84, 1.14, .95);
  const bathLamp = light.point("#ffe8c8", .55, 2.6, 1.95, 2.1, { distance: 5.5, decay: 1.2 });

  /* ---------- soft animation: steam, leaves and water (room lights stay steady) ---------- */
  const steam = [];
  const puffPos = [[-1.94, .64, 1.86], [-1.72, .66, 1.86], [3.58, .9, 2.68], [3.82, .92, 2.74], [3.96, .88, 2.62], [1.32, .88, -3.1]];
  puffPos.forEach(([x, y, z], i) => {
    const pm = basic("#f7f3ea", { transparent: true, opacity: .14, depthWrite: false });
    const puff = sphere(.06, pm, x, y, z, { seg: 8, cast: false, receive: false });
    steam.push({ m: puff, x, y, z, ph: i * .23, top: i === 5 ? .55 : .7 });
  });
  ctx.onFrame((now, time, dt) => {
    if (reduce) return;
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
    if (waterTex) waterTex.offset.x = Math.sin(now * .00035) * .02;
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
