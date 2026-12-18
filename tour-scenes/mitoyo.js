/* Mitoyo, Kagawa — invented tiled rural house with a red-maple garden (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes, furniture and garden details are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["mitoyo"] = function (ctx) {
  const { V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, distant hills and autumn light ---------- */
  sky("#8fb7d6", "#d7e2dc", "#eee2ca", { fog: "#dce3db", fogNear: 42, fogFar: 150 });
  light.hemi("#dfe9f0", "#7a6b53", 0.52);
  light.dir("#ffd9a0", 1.85, -9.5, 12.5, 10, { tx: 0, ty: 1.2, tz: 1.2, size: 17, map: 1024 });
  const hillMat = (c, d, l, s) => mat(c, { map: textures.grass({ photo: "grass", base: c, dark: d, light: l, rx: 6, ry: 6, seed: s }), roughness: .97 });
  const hillA = hillMat("#6f8a66", "#4f6a48", "#8aa47e", 71);
  sphere(22, hillA, -20, 1.5, -44, { sx: 1.35, sy: .36, sz: .8, seg: 20, cast: false, receive: false });
  sphere(26, hillMat("#7b9370", "#5a7350", "#98ad8c", 72), 24, 2.2, -48, { sx: 1.4, sy: .34, sz: .8, seg: 20, cast: false, receive: false });
  sphere(18, hillMat("#67825f", "#486043", "#819a78", 73), -30, 0.8, 22, { sx: 1.2, sy: .32, sz: .7, seg: 18, cast: false, receive: false });
  sphere(16, hillMat("#728c68", "#526b4a", "#8ea682", 74), 31, 1.2, 26, { sx: 1.25, sy: .3, sz: .7, seg: 18, cast: false, receive: false });

  /* ---------- shared materials ---------- */
  const extPlaster = mat("#efe7d7", { map: textures.plaster({ base: "#efe7d7", rx: 3, ry: 2, seed: 12 }), roughness: .92 });
  const intPlaster = mat("#f1ebdd", { map: textures.plaster({ base: "#f1ebdd", rx: 2, ry: 1, seed: 19 }), roughness: .94 });
  const timber = mat("#5a4231", { map: textures.wood({ photo: "wood", base: "#5a4231", dark: "#3a2a1f", light: "#7a5c44", rx: 2, ry: 2, seed: 3 }), roughness: .82 });
  const timberDark = mat("#3e2d22", { map: textures.wood({ photo: "wood", base: "#3e2d22", dark: "#241812", light: "#5a4334", rx: 2, ry: 2, seed: 5 }), roughness: .8 });
  const timberLight = mat("#9c7751", { map: textures.wood({ photo: "plank", base: "#9c7751", dark: "#7a5a3c", light: "#bd986e", rx: 2, ry: 2, seed: 7 }), roughness: .8 });
  const barkMat = mat("#4b382b", { map: textures.wood({ photo: "bark", base: "#4b382b", dark: "#2e2119", light: "#6b5442", rx: 2, ry: 2, seed: 73 }), roughness: .9 });
  const floorWood = mat("#d9c8b4", { map: textures.wood({ base: "#b68c5e", dark: "#8f6844", light: "#d0a878", planks: 7, rx: 4, ry: 4, seed: 4 }), roughness: .7 });
  const engawaWood = mat("#d2bda2", { map: textures.wood({ base: "#9f7850", dark: "#7b5a3b", light: "#be986c", planks: 6, rx: 5, ry: 1, seed: 8 }), roughness: .78 });
  const ceilWood = mat("#cbb69e", { map: textures.wood({ base: "#a0784f", dark: "#7d5c3d", light: "#bd966b", planks: 8, rx: 5, ry: 4, seed: 6 }), roughness: .86 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b5560", dark: "#2c343b", light: "#7a8792", rx: 5, ry: 3 }), roughness: .74 });
  const ridgeMat = mat("#39434d", { map: textures.tile({ photo: "kawara", base: "#39434d", dark: "#232a30", light: "#5b6772", rx: 2, ry: 1 }), roughness: .62 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#8f8b80", dark: "#5f5d55", light: "#ada99d", rx: 2, ry: 2 }), roughness: .94 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8f8b80", dark: "#5f5d55", light: "#ada99d", rx: 2, ry: 2, seed: 61 }), roughness: .95 });
  const stepMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8f8b80", dark: "#5f5d55", light: "#ada99d", rx: 2, ry: 2 }), roughness: .9 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7c8f5d", dark: "#5c6e44", light: "#99aa79", rx: 22, ry: 22, seed: 7 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b7b0a2", dark: "#928c80", light: "#d4cec2", rx: 4, ry: 4, seed: 5 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b1a978", dark: "#79764f", rx: 3, ry: 2 }), roughness: .95 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#d9d4c6", dark: "#b3ac9c", light: "#eeeae0", rx: 3, ry: 3 }), roughness: .58 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0e1", frame: "#5c4130" }), roughness: .9, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe2e6", { transparent: true, opacity: .22, depthWrite: false, side: "double", fog: false });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 2, ry: 2, seed: 31 }), roughness: .55 });
  const steel = mat("#b4bcc0", { map: textures.gravel({ photo: "metal", base: "#b4bcc0", dark: "#8f989d", light: "#d6dde0", rx: 2, ry: 2, seed: 33 }), roughness: .34, metalness: .6 });
  const dark = mat("#2e3033", { map: textures.gravel({ photo: "metal", base: "#2e3033", dark: "#1c1e20", light: "#4a4d50", rx: 2, ry: 2, seed: 35 }), roughness: .6, metalness: .25 });
  const ink = mat("#2b2d2f", { map: textures.gravel({ photo: "metal", base: "#2b2d2f", dark: "#191b1c", light: "#484b4e", rx: 2, ry: 2, seed: 37 }), roughness: .48, metalness: .25 });
  const ceramic = mat("#3a4a42", { map: textures.stone({ photo: "stonefloor", base: "#3a4a42", dark: "#26332d", light: "#52655b", rx: 2, ry: 2 }), roughness: .35 });
  const indigo = mat("#3d4c63", { map: textures.fabric({ base: "#3d4c63", dark: "#2a3648", light: "#566b87", rx: 2, ry: 2, seed: 41 }), roughness: .93 });
  const ochre = mat("#b28a4f", { map: textures.fabric({ base: "#b28a4f", dark: "#876333", light: "#cbab70", rx: 2, ry: 2, seed: 43 }), roughness: .93 });
  const cedar = mat("#d6c2a8", { map: textures.wood({ base: "#c49a68", dark: "#a17a4e", light: "#dcb585", planks: 5, rx: 2, ry: 1, seed: 9 }), roughness: .62 });
  const mapleMats = [
    mat("#ffffff", { map: textures.grass({ photo: false, base: "#b23a2a", dark: "#7e241a", light: "#d4663e", rx: 2, ry: 2, seed: 51 }), roughness: .9 }),
    mat("#ffffff", { map: textures.grass({ photo: false, base: "#c85a2e", dark: "#94401e", light: "#e2824e", rx: 2, ry: 2, seed: 52 }), roughness: .9 }),
    mat("#ffffff", { map: textures.grass({ photo: false, base: "#d6853a", dark: "#a25e22", light: "#eaa25e", rx: 2, ry: 2, seed: 53 }), roughness: .9 }),
    mat("#ffffff", { map: textures.grass({ photo: false, base: "#96332a", dark: "#6c211b", light: "#b85442", rx: 2, ry: 2, seed: 54 }), roughness: .9 })
  ];
  const shrubMats = [
    mat("#3f6336", { map: textures.grass({ photo: "grass", base: "#3f6336", dark: "#2c4a26", light: "#5a8048", rx: 2, ry: 2, seed: 55 }), roughness: .95 }),
    mat("#4d7440", { map: textures.grass({ photo: "grass", base: "#4d7440", dark: "#375a2e", light: "#6a9158", rx: 2, ry: 2, seed: 56 }), roughness: .95 }),
    mat("#5b8049", { map: textures.grass({ photo: "grass", base: "#5b8049", dark: "#426236", light: "#789c62", rx: 2, ry: 2, seed: 57 }), roughness: .95 })
  ];

  /* ---------- ground, garden beds and approach path ---------- */
  plane(95, 95, grassMat, 0, -0.22, 12, { rx: -M / 2, cast: false });
  plane(50, 2.4, gravelMat, 0, -0.205, -5.4, { rx: -M / 2, cast: false });
  box(10.3, 0.6, 6.3, stoneMat, 0, -0.3, -0.3);
  /* garden path from the engawa step out toward the pond and gate */
  const pathStones = [[0.3, 4.35, .78, .52, .08], [0.75, 5.25, .68, .5, -.14], [1.25, 6.1, .72, .48, .18], [1.75, 6.95, .66, .46, -.1], [2.35, 7.75, .62, .44, .22], [2.95, 8.6, .58, .4, -.16], [3.35, 9.6, .62, .42, .1], [3.05, 10.65, .66, .46, -.08]];
  pathStones.forEach(([x, z, w, d, r]) => box(w, .07, d, stepMat, x, -.18, z, { ry: r, cast: false }));
  box(2.6, .12, .62, stepMat, 0.15, -0.15, 4.02, { cast: false });
  /* gravel apron along the engawa */
  box(9.8, .05, 1.35, gravelMat, 0, -.2, 4.35, { cast: false });

  /* pond, rocks and a stone lantern in the maple garden */
  const waterTex = textures.water({ base: "#395e60", light: "#7b9d98", dark: "#213f43", rx: 4, ry: 3, seed: 14 });
  const waterMat = mat("#9fb3ad", { map: waterTex, roughness: .16, metalness: .18 });
  plane(4.6, 3.0, waterMat, 2.55, -0.14, 9.05, { rx: -M / 2, cast: false });
  const pondRocks = [[0.3, 9.0, .48], [0.7, 8.2, .36], [1.3, 10.2, .42], [2.6, 10.65, .5], [4.4, 10.1, .44], [4.85, 9.0, .5], [4.55, 7.95, .38], [3.55, 7.55, .34], [4.0, 10.6, .3], [1.5, 8.75, .28]];
  pondRocks.forEach(([x, z, r], i) => sphere(r, rockMat, x, -.18 + r * .35, z, { sy: .58, seg: 9, cast: false, receive: false, ry: i * .8 }));
  /* stone lantern (toro) */
  cyl(.28, .36, .22, 8, stepMat, 3.95, .01, 5.45);
  cyl(.12, .15, 1.05, 8, stepMat, 3.95, .64, 5.45);
  box(.52, .1, .52, stepMat, 3.95, 1.2, 5.45);
  box(.38, .36, .38, mat("#ffe7b0", { map: textures.plaster({ photo: "paper", base: "#ffe7b0", rx: 1, ry: 1, seed: 77 }), emissive: "#ffe0a0", emissiveIntensity: .35, roughness: .9 }), 3.95, 1.43, 5.45, { cast: false });
  [[-.19, -.19], [.19, -.19], [-.19, .19], [.19, .19]].forEach(([dx, dz]) => box(.06, .36, .06, stepMat, 3.95 + dx, 1.43, 5.45 + dz));
  cyl(.05, .46, .34, 4, stepMat, 3.95, 1.79, 5.45, { ry: M / 4 });
  sphere(.08, stepMat, 3.95, 2.0, 5.45);
  /* clipped shrubs and moss mounds around the pond and house */
  const shrubs = [[-5.8, 4.9, .62], [-5.1, 6.2, .52], [-6.3, 7.6, .72], [-4.2, 8.6, .48], [5.7, 5.7, .6], [6.6, 7.35, .74], [5.6, 10.8, .7], [-5.3, 10.4, .66], [-2.5, 11.6, .6], [0.6, 11.9, .55], [1.9, 5.1, .34], [-2.2, 4.8, .32]];
  shrubs.forEach(([x, z, r], i) => sphere(r, shrubMats[i % 3], x, -.2 + r * .48, z, { sx: 1.25, sy: .68, sz: 1.05, seg: 9, cast: false, receive: false, ry: i * .6 }));
  /* low stone garden wall and timber gate at the far edge */
  box(17, .72, .34, stoneMat, 0, .15, 12.5, { cast: false });
  box(17.3, .1, .5, ridgeMat, 0, .55, 12.5, { cast: false });
  [-4.2, 4.2].forEach(x => { box(.34, 2.15, .34, timber, x, 1.05, 12.5); box(.5, .16, .5, stoneMat, x, .02, 12.5); });
  box(8.7, .18, .24, timber, 0, 2.22, 12.5);
  box(8.4, .14, .18, timber, 0, 1.86, 12.5);

  /* red maples — the garden's main feature */
  const mapleGroups = [];
  function maple(x, z, h, spread, tone) {
    const trunk = cyl(.11, .19, h * .62, 8, barkMat, x, h * .31 - .1, z, { cast: true, receive: false });
    const crown = [];
    const blobs = [[0, h * .72, 0, spread], [.55 * spread, h * .62, .2 * spread, spread * .66], [-.5 * spread, h * .66, .3 * spread, spread * .62], [.1 * spread, h * .82, -.5 * spread, spread * .58], [-.2 * spread, h * .56, -.45 * spread, spread * .5]];
    blobs.forEach(([dx, y, dz, r], i) => {
      const b = sphere(r, mapleMats[(tone + i) % mapleMats.length], x + dx, y - .1, z + dz, { sx: 1.08, sy: .72, sz: 1.0, seg: 10, cast: true, receive: false });
      crown.push({ m: b, x: b.position.x, y: b.position.y, z: b.position.z, ph: x * .7 + i * 1.3 });
    });
    [[.7, .45], [-.55, .5], [.25, -.65]].forEach(([dx, dz], i) => cyl(.035, .06, h * .35, 5, barkMat, x + dx * spread * .4, h * .55 - .1, z + dz * spread * .4, { rz: dx * .75, rx: -dz * .65, cast: false }));
    mapleGroups.push({ trunk, crown, ph: x * .31 + z * .17 });
  }
  maple(-4.9, 7.6, 4.6, 1.35, 0);
  maple(5.25, 6.9, 5.0, 1.5, 1);
  maple(-1.65, 10.7, 4.2, 1.2, 2);
  maple(6.0, 10.6, 3.9, 1.15, 3);
  maple(-6.4, 3.6, 3.5, 1.0, 1);
  maple(-5.9, 9.8, 4.3, 1.3, 0);

  /* neighbors, hedge and utility pole beyond the garden */
  function neighbour(x, z, w, h, d, body, roof) {
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(x * 2 + z) }), roughness: .93 }), x, h / 2 - .21, z, { cast: false, receive: false });
    box(w + .9, .2, d + .9, mat(roof, { map: textures.tile({ photo: "kawara", base: roof, dark: "#2c343b", light: "#7a8792", rx: 4, ry: 2 }), roughness: .85 }), x, h - .12, z, { cast: false, receive: false });
    box(w * .5, .65, .06, basic("#dfe7ea"), x - w * .12, h * .62, z + d / 2 + .04, { cast: false });
  }
  neighbour(-12.5, 4.5, 6.4, 4.2, 6.0, "#e6dfd0", "#4b5560");
  neighbour(13.0, -1.5, 6.0, 4.8, 6.4, "#ded8cb", "#505a63");
  neighbour(-11.5, -9.0, 5.8, 3.8, 5.2, "#e7e0d2", "#48525c");
  for (let i = 0; i < 24; i++) {
    const hx = -11 + i * .95, hz = 13.5 + (i % 3) * .3;
    sphere(.52 + (i % 4) * .1, shrubMats[i % 3], hx, .15, hz, { sx: 1.15, sy: .85, sz: .9, seg: 8, cast: false, receive: false, ry: i * .7 });
  }
  cyl(.11, .14, 7.4, 7, mat("#8d8a82", { map: textures.plaster({ base: "#8d8a82", rx: 1, ry: 4, seed: 75 }), roughness: .95 }), 7.6, 3.5, 13.1, { cast: false });
  box(1.4, .1, .1, timber, 7.6, 6.75, 13.1, { cast: false });

  /* ---------- exterior walls, roof and engawa ---------- */
  function wallX(x0, x1, z, y0, y1, t, m) {
    if (x1 - x0 > 0.01 && y1 - y0 > 0.01) box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z);
  }
  function wallZ(z0, z1, x, y0, y1, t, m) {
    if (z1 - z0 > 0.01 && y1 - y0 > 0.01) box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2);
  }
  /* back wall with the central genkan doorway */
  wallX(-4.8, -0.58, -3.2, 0, 2.65, 0.14, extPlaster);
  wallX(0.58, 4.8, -3.2, 0, 2.65, 0.14, extPlaster);
  wallX(-0.58, 0.58, -3.2, 2.12, 2.65, 0.14, extPlaster);
  /* side walls */
  wallZ(-3.2, 2.6, -4.8, 0, 2.65, 0.14, extPlaster);
  wallZ(-3.2, 2.6, 4.8, 0, 2.65, 0.14, extPlaster);
  /* dark timber wainscot outside the plaster walls */
  box(4.1, 0.78, 0.05, timberDark, -2.7, 0.4, -3.28, { cast: false });
  box(4.1, 0.78, 0.05, timberDark, 2.7, 0.4, -3.28, { cast: false });
  box(0.05, 0.78, 5.7, timberDark, -4.88, 0.4, -0.3, { cast: false });
  box(0.05, 0.78, 5.7, timberDark, 4.88, 0.4, -0.3, { cast: false });
  /* corner posts and top plates */
  [[-4.77, -3.17], [-4.77, 2.57], [4.77, -3.17], [4.77, 2.57]].forEach(([x, z]) => box(0.18, 2.65, 0.18, timber, x, 1.325, z));
  box(9.8, 0.2, 0.16, timber, 0, 2.55, -3.2, { cast: false });
  box(0.16, 0.2, 5.63, timber, -4.8, 2.55, -0.305, { cast: false });
  box(0.16, 0.2, 5.63, timber, 4.8, 2.55, -0.305, { cast: false });

  /* front facade: shoji screens to the living room, glass doors and window to the kitchen */
  box(9.8, 0.2, 0.18, timber, 0, 2.55, 2.6, { cast: false });
  box(9.8, 0.1, 0.16, timber, 0, 0.06, 2.6, { cast: false });
  box(9.7, 0.08, 0.12, timber, 0, 2.27, 2.6, { cast: false });
  /* shoji panels, open gap between x = -1.95 and -0.45 for the engawa */
  [-4.2, -3.3, -2.4, 0.04].forEach(x => box(0.9, 2.16, 0.05, shojiMat, x, 1.18, 2.58, { cast: false, receive: false }));
  /* one panel slid open in front of its neighbour */
  box(0.9, 2.16, 0.05, shojiMat, -2.1, 1.18, 2.5, { cast: false, receive: false });
  [-4.76, -1.98, -0.45, 0.85, 4.76].forEach(x => box(0.11, 2.5, 0.14, timber, x, 1.25, 2.6));
  /* kitchen wall with glass sliding door and a wide garden window */
  wallX(0.85, 1.05, 2.6, 0, 2.65, 0.14, extPlaster);
  wallX(1.05, 2.35, 2.6, 2.2, 2.65, 0.14, extPlaster);
  wallX(2.35, 2.55, 2.6, 0, 2.65, 0.14, extPlaster);
  wallX(2.55, 4.2, 2.6, 0, 1.08, 0.14, extPlaster);
  wallX(2.55, 4.2, 2.6, 2.15, 2.65, 0.14, extPlaster);
  wallX(4.2, 4.8, 2.6, 0, 2.65, 0.14, extPlaster);
  box(1.4, 0.05, 0.06, dark, 1.7, 1.12, 2.58, { cast: false });
  box(1.4, 0.05, 0.06, dark, 1.7, 2.12, 2.58, { cast: false });
  plane(0.84, 2.02, glassMat, 1.5, 1.11, 2.58, { cast: false });
  box(0.06, 2.2, 0.12, timber, 1.05, 1.1, 2.6, { cast: false });
  box(0.06, 2.2, 0.12, timber, 2.34, 1.1, 2.6, { cast: false });
  box(0.08, 2.15, 0.14, timber, 1.7, 1.08, 2.58, { cast: false });
  plane(1.65, 1.05, glassMat, 3.375, 1.615, 2.58, { cast: false });
  box(1.75, 0.1, 0.16, timber, 3.375, 2.16, 2.6, { cast: false });
  box(1.75, 0.1, 0.16, timber, 3.375, 1.07, 2.6, { cast: false });
  box(0.08, 1.1, 0.18, timber, 3.375, 1.615, 2.6, { cast: false });
  box(0.09, 1.1, 0.18, timber, 2.55, 1.615, 2.6, { cast: false });
  box(0.09, 1.1, 0.18, timber, 4.2, 1.615, 2.6, { cast: false });
  box(1.65, 0.05, 0.05, timber, 3.375, 1.615, 2.62, { cast: false });

  /* engawa deck, posts, beam and step */
  box(9.9, 0.14, 1.2, engawaWood, 0, -0.05, 3.2);
  box(9.96, 0.16, 0.1, timberDark, 0, -0.09, 2.58, { cast: false });
  box(9.96, 0.16, 0.1, timberDark, 0, -0.08, 3.82, { cast: false });
  [-4.55, -1.55, 1.55, 4.55].forEach(x => {
    box(0.13, 2.55, 0.13, timber, x, 1.18, 3.64);
    box(0.32, 0.16, 0.32, stoneMat, x, -0.14, 3.64, { cast: false });
  });
  box(9.6, 0.17, 0.16, timber, 0, 2.45, 3.64, { cast: false });
  /* a sliding pair of rain shutters stored at the east end */
  box(0.12, 1.95, 0.75, timberLight, 4.55, 1.02, 2.22, { cast: false });

  /* tiled hip roof — four sloped panels around a ridge */
  box(12.4, 0.14, 5.02, roofMat, 0, 3.97, 2.0, { rx: 0.445, cast: false, receive: false });
  box(12.4, 0.14, 5.02, roofMat, 0, 3.97, -2.4, { rx: -0.445, cast: false, receive: false });
  box(3.78, 0.14, 8.6, roofMat, 4.55, 3.97, -0.2, { rz: -0.62, cast: false, receive: false });
  box(3.78, 0.14, 8.6, roofMat, -4.55, 3.97, -0.2, { rz: 0.62, cast: false, receive: false });
  box(7.4, 0.24, 0.4, ridgeMat, 0, 5.07, -0.2, { cast: false });
  box(0.44, 0.42, 0.54, ridgeMat, -3.72, 5.08, -0.2, { cast: false });
  box(0.44, 0.42, 0.54, ridgeMat, 3.72, 5.08, -0.2, { cast: false });
  box(12.3, 0.09, 0.14, dark, 0, 2.92, 4.23, { cast: false });
  box(12.3, 0.09, 0.14, dark, 0, 2.92, -4.63, { cast: false });
  /* exposed rafter tails under the front and back eaves, plus downpipes */
  for (let i = 0; i < 13; i++) box(0.09, 0.11, 1.15, timberDark, -4.8 + i * 0.8, 2.86, 3.0 + (i % 2) * 0.04, { cast: false });
  for (let i = 0; i < 13; i++) box(0.09, 0.11, 1.15, timberDark, -4.8 + i * 0.8, 2.86, -3.8 - (i % 2) * 0.04, { cast: false });
  [-4.7, 4.7].forEach(x => cyl(0.05, 0.05, 2.9, 8, dark, x, 1.45, 4.3, { cast: false }));

  /* small plaster storehouse at the west side */
  box(2.5, 2.9, 2.7, extPlaster, -7.3, 1.24, -1.1, { cast: false });
  box(3.1, 0.15, 3.3, roofMat, -7.3, 2.75, -1.1, { cast: false });
  box(3.2, 0.18, 0.3, ridgeMat, -7.3, 2.9, -1.1, { cast: false });
  box(0.9, 1.5, 0.08, timberDark, -7.3, 0.75, 0.27, { cast: false });
  box(1.1, 0.16, 0.5, stepMat, -7.3, 0.03, 0.5, { cast: false });
  box(0.62, 0.5, 0.04, basic("#2f3a40"), -7.3, 1.9, 0.27, { cast: false });
  box(0.72, 0.06, 0.08, timber, -7.3, 2.18, 0.27, { cast: false });
  box(0.72, 0.06, 0.08, timber, -7.3, 1.62, 0.27, { cast: false });
  box(0.06, 0.62, 0.08, timber, -7.62, 1.9, 0.27, { cast: false });
  box(0.06, 0.62, 0.08, timber, -6.98, 1.9, 0.27, { cast: false });


  /* ---------- interior rooms ---------- */
  /* timber floors, tatami fields, bath tile and genkan stone */
  plane(9.6, 5.8, floorWood, 0, 0.006, -0.3, { rx: -M / 2, cast: false });
  plane(5.28, 2.24, tatamiMat, -2.0, 0.014, 1.39, { rx: -M / 2, cast: false });
  box(5.3, 0.025, 0.07, timberDark, -2.0, 0.027, 0.28, { cast: false });
  box(5.3, 0.025, 0.07, timberDark, -2.0, 0.027, 2.5, { cast: false });
  box(0.07, 0.025, 2.2, timberDark, -4.64, 0.027, 1.39, { cast: false });
  box(0.07, 0.025, 2.2, timberDark, 0.64, 0.027, 1.39, { cast: false });
  box(0.035, 0.022, 2.2, mat("#8c8559", { map: textures.fabric({ base: "#8c8559", dark: "#6d6744", light: "#a9a173", rx: 1, ry: 4, seed: 91 }), roughness: .95 }), -2.35, 0.026, 1.39, { cast: false });
  box(0.035, 0.022, 2.2, mat("#8c8559", { map: textures.fabric({ base: "#8c8559", dark: "#6d6744", light: "#a9a173", rx: 1, ry: 4, seed: 92 }), roughness: .95 }), -1.2, 0.026, 1.39, { cast: false });
  plane(3.66, 2.98, tatamiMat, -2.8, 0.014, -1.54, { rx: -M / 2, cast: false });
  plane(1.46, 1.12, stepMat, 0, 0.016, -2.48, { rx: -M / 2, cast: false });
  plane(3.78, 3.08, bathTile, 2.82, 0.016, -1.51, { rx: -M / 2, cast: false });

  /* interior partitions, door openings and exposed beams */
  wallX(-4.74, -2.96, 0.15, 0, 2.45, 0.12, intPlaster);
  wallX(-1.94, -0.85, 0.15, 0, 2.45, 0.12, intPlaster);
  wallX(-2.96, -1.94, 0.15, 2.06, 2.45, 0.12, intPlaster);
  wallX(0.85, 1.95, 0.15, 0, 2.45, 0.12, intPlaster);
  wallX(2.75, 4.74, 0.15, 0, 2.45, 0.12, intPlaster);
  wallX(1.95, 2.75, 0.15, 2.06, 2.45, 0.12, intPlaster);
  wallZ(0.15, 1.19, 0.8, 0, 2.45, 0.12, intPlaster);
  wallZ(2.06, 2.54, 0.8, 0, 2.45, 0.12, intPlaster);
  wallZ(1.19, 2.06, 0.8, 2.1, 2.45, 0.12, intPlaster);
  wallZ(-3.13, -2.36, -0.85, 0, 2.45, 0.12, intPlaster);
  wallZ(-1.54, 0.15, -0.85, 0, 2.45, 0.12, intPlaster);
  wallZ(-2.36, -1.54, -0.85, 2.04, 2.45, 0.12, intPlaster);
  wallZ(-3.13, -1.26, 0.85, 0, 2.45, 0.12, intPlaster);
  wallZ(-0.44, 0.15, 0.85, 0, 2.45, 0.12, intPlaster);
  wallZ(-1.26, -0.44, 0.85, 2.04, 2.45, 0.12, intPlaster);
  /* dark posts at the corners of each opening */
  [[-2.96, 0.15], [-1.94, 0.15], [0.85, 1.19], [0.8, 2.06], [1.95, 0.15], [2.75, 0.15], [-0.85, -2.36], [-0.85, -1.54], [0.85, -1.26], [0.85, -0.44]].forEach(([x, z]) => box(0.15, 2.45, 0.15, timber, x, 1.225, z));
  /* flat timber ceilings and beams, kept off the shadow path for a bright interior */
  box(5.56, 0.06, 2.4, ceilWood, -1.97, 2.49, 1.375, { cast: false, receive: false });
  box(3.94, 0.06, 2.4, ceilWood, 2.8, 2.49, 1.375, { cast: false, receive: false });
  box(3.9, 0.06, 3.28, ceilWood, -2.8, 2.49, -1.49, { cast: false, receive: false });
  box(3.9, 0.06, 3.28, ceilWood, 2.8, 2.49, -1.49, { cast: false, receive: false });
  [-3.75, -2.0, -0.25, 2.0, 3.7].forEach(x => box(0.13, 0.15, 5.74, timber, x, 2.37, -0.28, { cast: false }));
  box(9.5, 0.13, 0.15, timber, 0, 2.37, -0.55, { cast: false });
  box(9.5, 0.13, 0.15, timber, 0, 2.37, 1.42, { cast: false });

  /* living room: sunken irori, hanging kettle, tansu chest and paper lamp */
  const emberMat = mat("#0e0806", { emissive: "#3a0e02", emissiveIntensity: .3, roughness: .9 });
  box(1.3, 0.08, 0.15, timberDark, -2.45, 0.054, 0.78);
  box(1.3, 0.08, 0.15, timberDark, -2.45, 0.054, 1.82);
  box(0.15, 0.08, 0.89, timberDark, -3.02, 0.054, 1.3);
  box(0.15, 0.08, 0.89, timberDark, -1.88, 0.054, 1.3);
  box(0.94, 0.05, 0.94, mat("#bdb5a4", { map: textures.gravel({ photo: "ash", base: "#bdb5a4", dark: "#8f8878", light: "#d8d1c2", rx: 2, ry: 2, seed: 93 }), roughness: .95 }), -2.45, 0.047, 1.3);
  [[-.24, -.16], [.18, -.22], [.06, .16], [.27, .05], [-.1, .03]].forEach(([dx, dz], i) => rbox(0.12, 0.055, 0.1, 0.02, emberMat, -2.45 + dx, 0.099, 1.3 + dz, { ry: i * .8 }));
  box(0.12, 0.42, 0.16, timberDark, -2.64, 2.36, 1.3, { cast: false });
  cyl(0.018, 0.018, 1.28, 6, ink, -2.45, 1.7, 1.3, { cast: false });
  cyl(0.17, 0.2, 0.19, 14, ink, -2.45, 1.04, 1.3, { cast: false });
  cyl(0.19, 0.19, 0.035, 14, ink, -2.45, 1.145, 1.3, { cast: false });
  cyl(0.025, 0.025, 0.3, 6, ink, -2.45, 1.31, 1.3, { cast: false });
  rbox(0.62, 0.09, 0.62, 0.035, indigo, -3.38, 0.059, 1.3);
  rbox(0.62, 0.09, 0.62, 0.035, ochre, -1.52, 0.059, 1.3);
  rbox(0.62, 0.09, 0.62, 0.035, indigo, -2.45, 0.059, 2.21);
  /* tea tray and pot by the hearth */
  rbox(0.44, 0.03, 0.3, 0.015, timberDark, -1.55, 0.03, 2.0, { cast: false });
  cyl(0.075, 0.06, 0.11, 12, ceramic, -1.62, 0.1, 2.0, { cast: false });
  cyl(0.035, 0.035, 0.055, 10, white, -1.46, 0.073, 1.95, { cast: false });
  cyl(0.035, 0.035, 0.055, 10, white, -1.46, 0.073, 2.06, { cast: false });
  /* tansu chest against the west wall, with a small ceramic vase */
  rbox(0.56, 0.92, 1.08, 0.03, mat("#4a3324", { map: textures.wood({ photo: "wood", base: "#4a3324", dark: "#2e1f16", light: "#6b4d38", rx: 2, ry: 2, seed: 81 }), roughness: .78 }), -4.42, 0.462, 0.86);
  box(0.04, 0.22, 0.44, timberDark, -4.125, 0.2, 0.6, { cast: false });
  box(0.04, 0.22, 0.44, timberDark, -4.125, 0.2, 1.12, { cast: false });
  box(0.04, 0.22, 0.44, timber, -4.125, 0.5, 0.6, { cast: false });
  box(0.04, 0.22, 0.44, timber, -4.125, 0.5, 1.12, { cast: false });
  [0.6, 1.12].forEach(z => box(0.04, 0.04, 0.12, steel, -4.095, 0.5, z, { cast: false }));
  cyl(0.09, 0.06, 0.22, 10, ceramic, -4.38, 1.03, 0.82);
  cyl(0.006, 0.006, 0.42, 5, barkMat, -4.38, 1.3, 0.82, { rz: .18 });
  /* andon paper floor lamp near the open shoji bay */
  cyl(0.15, 0.2, 0.6, 6, mat("#ffe7b8", { map: textures.plaster({ photo: "paper", base: "#ffe7b8", rx: 1, ry: 1, seed: 83 }), emissive: "#ffe0a0", emissiveIntensity: .3, roughness: .9 }), 0.34, 0.52, 2.0, { cast: false });
  [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]].forEach(([dx, dz]) => box(0.045, 0.86, 0.045, timberDark, 0.34 + dx, 0.43, 2.0 + dz));
  box(0.38, 0.04, 0.38, timberDark, 0.34, 0.86, 2.0, { cast: false });

  /* kitchen: rebuilt counters, sink under the window, cooktop, shelves and fridge */
  rbox(0.64, 0.86, 1.86, 0.02, white, 4.4, 0.435, 1.44);
  box(0.56, 0.1, 1.78, dark, 4.42, 0.05, 1.44, { cast: false });
  rbox(0.7, 0.07, 1.94, 0.015, mat("#b9b6ad", { map: textures.stone({ photo: "stonefloor", base: "#b9b6ad", dark: "#96938a", light: "#d6d3ca", rx: 2, ry: 2 }), roughness: .6 }), 4.4, 0.895, 1.44);
  box(0.02, 0.74, 0.78, mat("#d9d4c8", { map: textures.plaster({ base: "#d9d4c8", rx: 1, ry: 2, seed: 95 }), roughness: .55 }), 4.065, 0.47, 1.06, { cast: false });
  box(0.02, 0.74, 0.78, mat("#d9d4c8", { map: textures.plaster({ base: "#d9d4c8", rx: 1, ry: 2, seed: 96 }), roughness: .55 }), 4.065, 0.47, 1.88, { cast: false });
  box(0.04, 0.02, 0.28, steel, 4.04, 0.52, 1.2, { cast: false });
  box(0.04, 0.02, 0.28, steel, 4.04, 0.52, 1.9, { cast: false });
  box(0.38, 0.03, 0.46, steel, 4.38, 0.94, 0.96, { cast: false });
  cyl(0.022, 0.022, 0.3, 8, steel, 4.6, 1.05, 0.96, { cast: false });
  box(0.03, 0.03, 0.22, steel, 4.5, 1.2, 0.96, { rx: .35, cast: false });
  box(0.44, 0.025, 0.62, dark, 4.4, 0.94, 1.94, { cast: false });
  cyl(0.13, 0.13, 0.025, 14, ink, 4.4, 0.955, 1.76, { cast: false });
  cyl(0.14, 0.14, 0.025, 14, ink, 4.4, 0.955, 2.11, { cast: false });
  cyl(0.11, 0.13, 0.13, 12, mat("#8b8a80", { map: textures.gravel({ photo: "metal", base: "#8b8a80", dark: "#6a6962", light: "#adaca2", rx: 1, ry: 1, seed: 97 }), roughness: .45, metalness: .35 }), 4.4, 1.03, 1.76);
  cyl(0.115, 0.115, 0.016, 12, steel, 4.4, 1.105, 1.76, { cast: false });
  rbox(0.28, 0.025, 0.4, 0.01, timberLight, 4.38, 0.945, 1.35, { cast: false });
  cyl(0.1, 0.07, 0.08, 12, ceramic, 4.38, 0.998, 1.35, { cast: false });
  /* tiled backsplash and open shelves on the east wall */
  plane(1.35, 0.75, bathTile, 4.7, 1.32, 1.48, { ry: -M / 2, cast: false });
  box(0.28, 0.05, 1.5, timber, 4.55, 1.62, 1.46, { cast: false });
  box(0.28, 0.05, 1.5, timber, 4.55, 1.96, 1.46, { cast: false });
  [0.95, 1.25, 1.55, 1.85].forEach((z, i) => cyl(0.055, 0.05, 0.15 + (i % 2) * 0.04, 10, i % 2 ? white : ceramic, 4.53, 1.72, z));
  [1.05, 1.45, 1.8].forEach((z, i) => cyl(0.11, 0.11, 0.025, 12, white, 4.53, 1.998, z, { cast: false }));
  /* fridge near the kitchen doorway */
  rbox(0.7, 1.68, 0.68, 0.04, white, 1.22, 0.845, 0.56);
  box(0.7, 0.02, 0.02, dark, 1.22, 1.12, 0.9, { cast: false });
  box(0.04, 0.34, 0.04, steel, 1.46, 1.3, 0.915, { cast: false });
  box(0.04, 0.3, 0.04, steel, 1.46, 0.78, 0.915, { cast: false });
  /* pendant lamp over the working counter */
  cyl(0.012, 0.012, 0.5, 6, dark, 2.65, 2.21, 1.35, { cast: false });
  cyl(0.09, 0.24, 0.19, 12, mat("#e8dfc6", { map: textures.plaster({ base: "#e8dfc6", rx: 1, ry: 1, seed: 85 }), roughness: .8 }), 2.65, 1.93, 1.35, { cast: false });
  cyl(0.07, 0.07, 0.03, 10, basic("#ffe8bb"), 2.65, 1.83, 1.35, { cast: false });

  /* back-left tatami room with tokonoma alcove, scroll and low table */
  box(1.55, 0.14, 0.52, timberDark, -2.75, 0.07, -2.88);
  box(1.7, 0.16, 0.14, timber, -2.75, 0.12, -2.61);
  const scrollTex = tex(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f2ead6"); gr.addColorStop(.5, "#ece2cb"); gr.addColorStop(1, "#e6dbc2"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#c9b78e"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.fillStyle = "rgba(160,140,100,.18)"; for (let i = 0; i < 90; i++) g.fillRect((i * 37) % w, (i * 53) % h, 1, 3 + (i % 5));
    g.fillStyle = "rgba(70,74,66,.20)"; g.beginPath(); g.moveTo(8, 196); g.quadraticCurveTo(38, 150, 58, 168); g.quadraticCurveTo(84, 128, 120, 150); g.lineTo(120, 214); g.lineTo(8, 214); g.fill();
    g.fillStyle = "rgba(52,56,50,.42)"; g.beginPath(); g.moveTo(14, 204); g.quadraticCurveTo(44, 162, 70, 178); g.quadraticCurveTo(92, 148, 116, 166); g.lineTo(116, 216); g.lineTo(14, 216); g.fill();
    g.strokeStyle = "#3a3934"; g.lineWidth = 3; g.beginPath(); g.moveTo(34, 150); g.quadraticCurveTo(56, 104, 44, 66); g.quadraticCurveTo(76, 96, 94, 52); g.stroke();
    g.fillStyle = "rgba(74,78,66,.55)"; g.beginPath(); g.moveTo(34, 150); g.quadraticCurveTo(88, 104, 96, 60); g.quadraticCurveTo(72, 122, 44, 160); g.fill();
    g.fillStyle = "#a83425"; g.fillRect(86, 196, 18, 18);
  }, { wrap: false });
  plane(0.5, 1.16, mat("#ffffff", { map: scrollTex, roughness: .92 }), -2.75, 1.48, -3.11, { cast: false });
  cyl(0.02, 0.02, 0.56, 8, timberDark, -2.75, 0.9, -3.11, { rz: M / 2, cast: false });
  cyl(0.02, 0.02, 0.56, 8, timberDark, -2.75, 2.06, -3.11, { rz: M / 2, cast: false });
  cyl(0.1, 0.06, 0.26, 10, ceramic, -3.25, 0.27, -2.85);
  cyl(0.01, 0.01, 0.58, 5, barkMat, -3.25, 0.62, -2.85, { rz: .2 });
  sphere(0.075, mapleMats[1], -3.16, 0.9, -2.85, { sx: 1.2, sy: .65, sz: 1, cast: false });
  /* low table and cushions in the back room */
  rbox(0.92, 0.06, 0.66, 0.02, timberLight, -2.15, 0.344, -1.25);
  box(0.8, 0.07, 0.54, timberDark, -2.15, 0.29, -1.25, { cast: false });
  [[-.36, -.24], [.36, -.24], [-.36, .24], [.36, .24]].forEach(([dx, dz]) => box(0.06, 0.3, 0.06, timberDark, -2.15 + dx, 0.164, -1.25 + dz));
  cyl(0.045, 0.05, 0.13, 10, ceramic, -2.3, 0.444, -1.25);
  cyl(0.035, 0.035, 0.06, 10, white, -2.1, 0.404, -1.18);
  rbox(0.55, 0.08, 0.55, 0.03, ochre, -2.15, 0.054, -0.55);
  /* a shoji window inset on the west wall of the back room */
  plane(1.35, 1.15, shojiMat, -4.71, 1.42, -1.55, { ry: M / 2, cast: false });
  box(0.05, 1.25, 0.09, timber, -4.69, 1.42, -2.28, { cast: false });
  box(0.05, 1.25, 0.09, timber, -4.69, 1.42, -0.82, { cast: false });
  box(0.05, 0.09, 1.37, timber, -4.69, 2.0, -1.55, { cast: false });
  box(0.05, 0.09, 1.37, timber, -4.69, 0.84, -1.55, { cast: false });

  /* corridor and genkan */
  box(1.48, 0.16, 0.24, timber, 0, 0.08, -1.86);
  box(1.56, 0.1, 0.4, stoneMat, 0, -0.17, -3.46, { cast: false });
  /* sliding entrance doors at the back */
  box(0.52, 1.98, 0.05, shojiMat, -0.28, 1.04, -3.14, { cast: false, receive: false });
  box(0.52, 1.98, 0.05, shojiMat, 0.28, 1.04, -3.14, { cast: false, receive: false });
  box(1.2, 0.1, 0.14, timber, 0, 2.08, -3.14, { cast: false });
  rbox(0.28, 0.86, 0.78, 0.02, timberLight, -0.64, 0.432, -1.0);
  box(0.3, 0.05, 0.64, timber, -0.64, 0.887, -1.0, { cast: false });
  for (let i = 0; i < 3; i++) box(0.18, 0.06, 0.34, i % 2 ? indigo : ochre, -0.62, 0.942, -1.2 + i * 0.2, { cast: false });
  cyl(0.12, 0.14, 0.46, 10, mat("#8d7c66", { map: textures.stone({ photo: "stonefloor", base: "#8d7c66", dark: "#6b5d4c", light: "#ab9a82", rx: 1, ry: 1 }), roughness: .85 }), 0.56, 0.245, -2.76);
  cyl(0.014, 0.014, 1.05, 6, timber, 0.6, 0.78, -2.78, { rz: -.1, cast: false });
  cyl(0.014, 0.014, 0.98, 6, ink, 0.5, 0.76, -2.74, { rz: .12, cast: false });
  /* shoes on the sunken stone floor */
  box(0.12, 0.07, 0.28, timberDark, -0.28, 0.049, -2.35, { ry: .1 });
  box(0.12, 0.07, 0.28, timberDark, -0.12, 0.049, -2.3, { ry: -.08 });

  /* bath: cedar tub, tile, stool and bucket, vanity and washer */
  const bathWater = mat("#7fa9a7", { map: textures.water({ base: "#3f6a6a", light: "#8fb8b4", dark: "#274a4c", rx: 2, ry: 2, seed: 21 }), roughness: .08, metalness: .15, transparent: true, opacity: .78, depthWrite: false });
  box(0.04, 1.48, 3.0, bathTile, 4.66, 0.75, -1.5, { cast: false });
  box(3.7, 1.48, 0.04, bathTile, 2.8, 0.75, -3.06, { cast: false });
  /* tile wainscot leaves both bath doorways open */
  box(0.04, 1.48, 1.78, bathTile, 0.98, 0.75, -2.15, { cast: false });
  box(0.04, 1.48, 0.5, bathTile, 0.98, 0.75, -0.2, { cast: false });
  box(1.0, 1.48, 0.04, bathTile, 1.46, 0.75, 0.06, { cast: false });
  box(1.9, 1.48, 0.04, bathTile, 3.7, 0.75, 0.06, { cast: false });
  box(1.62, 0.12, 0.98, cedar, 3.72, 0.076, -2.12);
  rbox(1.66, 0.72, 0.1, 0.03, cedar, 3.72, 0.376, -1.66);
  rbox(1.66, 0.72, 0.1, 0.03, cedar, 3.72, 0.376, -2.58);
  rbox(0.1, 0.72, 0.82, 0.03, cedar, 2.94, 0.376, -2.12);
  rbox(0.1, 0.72, 0.82, 0.03, cedar, 4.5, 0.376, -2.12);
  box(1.68, 0.035, 0.035, ink, 3.72, 0.5, -1.6, { cast: false });
  box(1.68, 0.035, 0.035, ink, 3.72, 0.5, -2.64, { cast: false });
  box(1.76, 0.08, 0.12, timberDark, 3.72, 0.76, -1.6, { cast: false });
  box(1.76, 0.08, 0.12, timberDark, 3.72, 0.76, -2.64, { cast: false });
  box(0.12, 0.08, 1.16, timberDark, 2.87, 0.76, -2.12, { cast: false });
  box(0.12, 0.08, 1.16, timberDark, 4.57, 0.76, -2.12, { cast: false });
  plane(1.46, 0.82, bathWater, 3.72, 0.64, -2.12, { rx: -M / 2, cast: false });
  cyl(0.025, 0.025, 0.32, 8, steel, 4.45, 0.98, -2.12, { rz: M / 2, cast: false });
  cyl(0.022, 0.022, 0.2, 8, steel, 4.58, 0.88, -2.12, { cast: false });
  cyl(0.02, 0.02, 0.1, 8, steel, 4.3, 0.93, -2.12, { cast: false });
  rbox(0.5, 0.07, 0.42, 0.02, cedar, 2.42, 0.31, -1.95);
  [[-.19, -.15], [.19, -.15], [-.19, .15], [.19, .15]].forEach(([dx, dz]) => box(0.06, 0.26, 0.06, cedar, 2.42 + dx, 0.146, -1.95 + dz, { cast: false }));
  cyl(0.14, 0.16, 0.24, 12, cedar, 2.95, 0.136, -1.25);
  cyl(0.16, 0.16, 0.02, 12, steel, 2.95, 0.266, -1.25, { cast: false });
  /* vanity and mirror on the back wall */
  rbox(0.9, 0.8, 0.48, 0.03, white, 1.55, 0.416, -2.74);
  cyl(0.22, 0.17, 0.1, 14, white, 1.55, 0.85, -2.74);
  rbox(0.98, 0.06, 0.54, 0.015, mat("#d8d1c2", { map: textures.stone({ photo: "stonefloor", base: "#d8d1c2", dark: "#b4ad9e", light: "#eee8db", rx: 2, ry: 1 }), roughness: .55 }), 1.55, 0.83, -2.74);
  cyl(0.02, 0.02, 0.22, 8, steel, 1.55, 0.97, -2.95, { cast: false });
  box(0.03, 0.03, 0.16, steel, 1.55, 1.07, -2.88, { cast: false });
  plane(0.74, 0.9, basic("#b8c8cf"), 1.55, 1.55, -3.03, { cast: false });
  box(0.84, 0.08, 0.07, timber, 1.55, 2.02, -3.05, { cast: false });
  box(0.08, 1.0, 0.07, timber, 1.15, 1.55, -3.05, { cast: false });
  box(0.08, 1.0, 0.07, timber, 1.95, 1.55, -3.05, { cast: false });
  /* high frosted window */
  plane(0.86, 0.5, mat("#e8f2f4", { map: textures.plaster({ photo: "paper", base: "#e8f2f4", rx: 1, ry: 1, seed: 87 }), emissive: "#e8f2f4", emissiveIntensity: .22, roughness: .6 }), 2.95, 1.88, -3.03, { cast: false });
  box(0.94, 0.07, 0.08, timber, 2.95, 2.15, -3.05, { cast: false });
  box(0.94, 0.07, 0.08, timber, 2.95, 1.61, -3.05, { cast: false });
  box(0.07, 0.6, 0.08, timber, 2.5, 1.88, -3.05, { cast: false });
  box(0.07, 0.6, 0.08, timber, 3.4, 1.88, -3.05, { cast: false });
  /* washer, towels and shelf */
  rbox(0.62, 0.86, 0.62, 0.03, white, 4.25, 0.446, -0.42);
  cyl(0.18, 0.18, 0.03, 16, dark, 4.25, 0.48, -0.74, { rx: M / 2, cast: false });
  box(0.5, 0.08, 0.02, dark, 4.25, 0.82, -0.745, { cast: false });
  cyl(0.03, 0.03, 0.02, 10, steel, 4.42, 0.82, -0.755, { rx: M / 2, cast: false });
  box(0.58, 0.04, 0.24, timber, 4.4, 1.36, -0.98, { cast: false });
  rbox(0.24, 0.09, 0.18, 0.03, white, 4.34, 1.425, -1.04, { cast: false });
  rbox(0.24, 0.09, 0.18, 0.03, indigo, 4.34, 1.425, -0.92, { cast: false });

  /* potted maples on the engawa at each end */
  [-3.95, 3.95].forEach((x, i) => {
    cyl(0.2, 0.16, 0.32, 10, ceramic, x, 0.16, 3.28);
    cyl(0.035, 0.045, 0.52, 6, barkMat, x, 0.58, 3.28);
    [[0, 0.95, 0, .36], [.18, .86, .06, .25], [-.17, .88, -.04, .26]].forEach(([dx, y, dz, r], j) => sphere(r, mapleMats[(j + i) % 4], x + dx, y, 3.28 + dz, { sx: 1.1, sy: .7, sz: 1, seg: 8, cast: false, receive: false }));
  });
  /* warm room lights */
  const livingLamp = light.point("#ffd2a0", 0.55, -2.1, 2.15, 1.25, { distance: 8, decay: 1.4 });
  const kitchenLamp = light.point("#ffe0b8", 0.42, 2.8, 2.15, 1.35, { distance: 7.5, decay: 1.4 });
  const bathLamp = light.point("#ffe4c4", 0.32, 2.8, 2.1, -1.6, { distance: 6.5, decay: 1.4 });


  /* ---------- animation and tour stops ---------- */
  let ambClock = 0;
  ctx.onFrame((now, time, dt) => {
    if (reduce) {
      livingLamp.intensity = 0.55; kitchenLamp.intensity = 0.42; bathLamp.intensity = 0.32;
      emberMat.emissiveIntensity = .3;
      return;
    }
    const step = dt || 0.016;
    ambClock += step;
    const t = ambClock;
    /* red maples sway a little in the garden breeze */
    for (let i = 0; i < mapleGroups.length; i++) {
      const g = mapleGroups[i];
      for (let j = 0; j < g.crown.length; j++) {
        const c = g.crown[j], a = t * (0.55 + (i % 3) * 0.06) + c.ph;
        c.m.position.x = c.x + Math.sin(a) * 0.055;
        c.m.position.y = c.y + Math.cos(a * 0.8) * 0.025;
        c.m.position.z = c.z + Math.sin(a * 0.7 + 1.1) * 0.045;
        c.m.rotation.z = Math.sin(a * 0.9) * 0.035;
      }
    }
    /* pond surface drifts and the hearth embers breathe gently */
    waterTex.offset.x = (waterTex.offset.x + step * 0.012) % 1;
    waterTex.offset.y = (waterTex.offset.y + step * 0.004) % 1;
    emberMat.emissiveIntensity = .3;
    livingLamp.intensity = 0.55;
  });

  return {
    fov: 61,
    exposure: 0.98,
    shots: [
      {
        key: "Arrival", title: "A tiled house behind a red-maple garden",
        text: "This tiled farmhouse in Mitoyo sits behind a red-maple garden, with plaster walls and a deep engawa facing the autumn sun.",
        eye: V(8.6, 1.85, 10.2), look: V(0.2, 1.75, 1.1), hold: 3.4
      },
      {
        key: "Engawa", title: "The engawa opens onto the maple garden",
        text: "A deep timber veranda runs along the house, framing the tatami rooms, the maple leaves and the garden pond.",
        eye: V(-3.6, 1.7, 5.45), look: V(-2.0, 1.15, 1.7), hold: 3.1, travel: 4.4,
        via: [V(5.6, 1.8, 8.2), V(0.8, 1.8, 6.2), V(-1.6, 1.76, 5.8)],
        lookVia: [V(2.4, 1.3, 5.0), V(-1.2, 1.2, 3.0)]
      },
      {
        key: "Hearth", title: "Irori hearth in the tatami living room",
        text: "The living room keeps a sunken irori hearth, tatami mats and low beams, with shoji screens open to the garden.",
        eye: V(-4.05, 1.62, 2.05), look: V(-2.4, 0.75, 1.25), hold: 3.2, travel: 5.0,
        via: [V(-2.6, 1.68, 3.95), V(-2.55, 1.65, 3.05), V(-1.4, 1.63, 2.7), V(-1.75, 1.64, 2.25), V(-3.3, 1.63, 2.15), V(-4.0, 1.62, 2.08)],
        lookVia: [V(-2.3, 1.05, 1.8), V(-2.45, 0.85, 1.3)]
      },
      {
        key: "Kitchen", title: "A rebuilt kitchen facing the garden",
        text: "The renewed kitchen has pale counters, a sink under the garden window and open shelves, keeping the old timber posts.",
        eye: V(1.35, 1.65, 2.05), look: V(3.85, 1.05, 1.15), hold: 3.1, travel: 4.2,
        via: [V(-3.5, 1.64, 1.9), V(-2.0, 1.65, 1.65), V(-0.5, 1.65, 1.6), V(0.55, 1.65, 1.6), V(1.1, 1.65, 1.85)],
        lookVia: [V(-2.4, 0.8, 1.3), V(0.2, 0.9, 1.5), V(2.6, 1.1, 1.2)]
      },
      {
        key: "Bath", title: "Cedar tub in the rebuilt bath",
        text: "The bath has a deep cedar tub, pale tile, a wooden stool and a bucket, with a small high window for daylight.",
        eye: V(1.55, 1.7, -1.85), look: V(3.65, 0.85, -2.05), hold: 3.1, travel: 4.8,
        via: [V(1.2, 1.65, 1.85), V(1.7, 1.66, 1.25), V(2.25, 1.66, 0.6), V(2.25, 1.68, -0.3), V(1.95, 1.7, -1.3)],
        lookVia: [V(3.0, 1.05, 1.2), V(2.3, 1.0, 0.2), V(3.5, 0.9, -1.8)]
      },
      {
        key: "Garden", title: "Red maples around the garden pond",
        text: "The garden ends at a small pond, stone lantern and clipped shrubs, with red maples framing the path back to the house.",
        eye: V(0.25, 1.75, 4.65), look: V(2.35, 0.85, 8.8), hold: 3.4, travel: 5.2,
        via: [V(1.7, 1.7, -1.3), V(2.2, 1.68, -0.4), V(2.25, 1.66, 0.6), V(1.1, 1.65, 1.85), V(0.55, 1.65, 1.6), V(-0.25, 1.66, 1.7), V(-1.2, 1.68, 2.2), V(-1.4, 1.7, 2.85), V(-0.7, 1.73, 3.65), V(0.0, 1.75, 4.2)],
        lookVia: [V(3.5, 0.9, -1.8), V(2.3, 1.0, 0.3), V(1.5, 1.1, 1.6), V(0.2, 0.9, 2.8), V(1.2, 0.9, 5.2)]
      }
    ]
  };
};
