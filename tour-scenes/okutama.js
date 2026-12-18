/* Okutama, Tokyo — invented two-story timber house in the forest.
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["okutama"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, mountain air and soft afternoon sun ---------- */
  sky("#8fb4d0", "#cbdde5", "#e8ecdf", { fog: "#d8e3e1", fogNear: 36, fogFar: 120 });
  light.hemi("#d7e4ee", "#56624e", 0.60);
  const sun = light.dir("#fff1d6", 1.95, 9, 14, 8, { tx: 0, ty: 2, tz: 0, size: 18, map: 1024 });

  /* ---------- materials: photo PBR scans with realistic fallbacks ---------- */
  const extPlaster = mat("#e7e1d4", { map: textures.plaster({ base: "#e7e1d4", rx: 3, ry: 1, seed: 3 }), roughness: .92 });
  const inPlaster = mat("#ede8dc", { map: textures.plaster({ base: "#ede8dc", rx: 2, ry: 1, seed: 11 }), roughness: .94 });
  const ceiling = mat("#f1ede4", { map: textures.plaster({ base: "#f1ede4", rx: 3, ry: 2, seed: 31 }), roughness: .92 });
  const siding = mat("#ffffff", { map: textures.wood({ base: "#7f6146", dark: "#604836", light: "#9a7a5a", planks: 8, rx: 4, ry: 2, seed: 4, rotation: M / 2 }), roughness: .82, side: "double" });
  const cedar = mat("#7f6146", { map: textures.wood({ base: "#7f6146", dark: "#604836", light: "#9a7a5a", planks: 6, rx: 3, ry: 1, seed: 4 }), roughness: .82 });
  const cedarDark = mat("#5a4332", { map: textures.wood({ base: "#5a4332", dark: "#3f2f23", light: "#755b45", planks: 5, rx: 2, ry: 1, seed: 9 }), roughness: .82 });
  const darkTimber = mat("#3b3027", { map: textures.wood({ base: "#3b3027", dark: "#241c16", light: "#55463a", rx: 2, ry: 1, seed: 33 }), roughness: .78 });
  const trim = mat("#292725", { map: textures.wood({ photo: "metal", base: "#292725", dark: "#1a1918", light: "#3d3a37", rx: 2, ry: 1 }), roughness: .62, metalness: .18 });
  const roofMat = mat("#3a4245", { map: textures.tile({ photo: "kawara", base: "#3a4245", dark: "#252c2f", light: "#566166", rx: 8, ry: 4 }), roughness: .52, metalness: .22 });
  const roofEdge = mat("#222728", { map: textures.tile({ photo: "kawara", base: "#222728", dark: "#15191a", light: "#343c3e", rx: 4, ry: 1 }), roughness: .5, metalness: .22 });
  const concrete = mat("#b8b3a7", { map: textures.plaster({ base: "#b8b3a7", rx: 2, ry: 1, seed: 21 }), roughness: .95 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#9a7a58", dark: "#7a5e42", light: "#b3906c", planks: 8, rx: 4, ry: 2, seed: 6 }), roughness: .64 });
  const midOak = mat("#8a6a4a", { map: textures.wood({ base: "#8a6a4a", dark: "#6a5038", light: "#a58460", planks: 4, rx: 2, ry: 1, seed: 14 }), roughness: .7 });
  const deckWood = mat("#8a6a48", { map: textures.wood({ base: "#8a6a48", dark: "#6a5038", light: "#a58460", planks: 10, rx: 5, ry: 1, seed: 15 }), roughness: .78 });
  const cabinetWood = mat("#5f4733", { map: textures.wood({ base: "#5f4733", dark: "#453224", light: "#7a5d45", planks: 4, rx: 2, ry: 1, seed: 18 }), roughness: .72 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#b7b183", dark: "#7e7a55" }), roughness: .95 });
  const tatamiEdge = mat("#3f4a3b", { map: textures.fabric({ base: "#3f4a3b", dark: "#2c3529", light: "#55624f", rx: 2, ry: 2 }), roughness: .9 });
  const tileFloorMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#9a9da0", dark: "#7c8082", light: "#b4b8ba", rx: 2, ry: 2 }), roughness: .72 });
  const bathFloorMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#8d9290", dark: "#727776", light: "#a5aaa8", rx: 4, ry: 4 }), roughness: .62 });
  const bathTileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#eae4d7", dark: "#cfc6b4", light: "#f7f2e8", rx: 3, ry: 3 }), roughness: .42 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8f9189", dark: "#666860", light: "#b1b1a6", rx: 2, ry: 2 }), roughness: .94 });
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8f9189", dark: "#666860", light: "#b1b1a6", rx: 2, ry: 2 }), roughness: .94 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#68824e", dark: "#4a6337", light: "#8aa268", rx: 36, ry: 36, seed: 5 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b3ae9f", dark: "#8d887b", light: "#d0cab9", rx: 4, ry: 3 }), roughness: .96 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 3, rows: 5, paper: "#f5efe0", frame: "#5c4130" }), roughness: .9, side: "double", emissive: "#fff0d2", emissiveIntensity: .16 });
  const glassMat = basic("#cfe2e8", { transparent: true, opacity: .20, depthWrite: false, side: "double" });
  const darkGlass = basic("#5e7880", { transparent: true, opacity: .42, depthWrite: false, side: "double" });
  const frosted = mat("#e8f2f2", { map: textures.plaster({ base: "#e8f2f2", rx: 1, ry: 1, seed: 37 }), transparent: true, opacity: .72, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .35, side: "double", depthWrite: false });
  const metal = mat("#b9c0c4", { map: textures.stone({ photo: "metal", base: "#b9c0c4", dark: "#8f979b", light: "#d8dee1", rx: 2, ry: 2 }), roughness: .32, metalness: .65 });
  const steelDark = mat("#565c60", { map: textures.stone({ photo: "metal", base: "#565c60", dark: "#3a3f42", light: "#727a7e", rx: 2, ry: 2 }), roughness: .4, metalness: .55 });
  const white = mat("#f2f0e9", { map: textures.plaster({ base: "#f2f0e9", rx: 1, ry: 1, seed: 41 }), roughness: .55 });
  const ink = mat("#25282a", { map: textures.stone({ photo: "metal", base: "#25282a", dark: "#17191a", light: "#3a3e40", rx: 2, ry: 2 }), roughness: .55 });
  const ceramic = mat("#374a46", { map: textures.stone({ photo: "stonefloor", base: "#374a46", dark: "#263431", light: "#4c625d", rx: 1, ry: 1 }), roughness: .35 });
  const stoneTop = mat("#6e7270", { map: textures.stone({ photo: "stonefloor", base: "#6e7270", dark: "#4e5250", light: "#8d918e", rx: 2, ry: 1 }), roughness: .35, metalness: .12 });
  const glaze = mat("#7d9aa4", { map: textures.plaster({ base: "#7d9aa4", rx: 1, ry: 1, seed: 43 }), roughness: .45 });
  const linen = mat("#cfc7b7", { map: textures.fabric({ photo: false, base: "#cfc7b7", dark: "#b2a894", light: "#e4ded0", rx: 3, ry: 3 }), roughness: .94 });
  const linen2 = mat("#8a9a8a", { map: textures.fabric({ photo: false, base: "#8a9a8a", dark: "#6d7c6d", light: "#a5b4a5", rx: 3, ry: 3 }), roughness: .94 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ photo: false, base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 3, ry: 3 }), roughness: .93 });
  const rugMat = mat("#d8d0bf", { map: textures.fabric({ photo: false, base: "#d8d0bf", dark: "#bdb39e", light: "#ece5d6", rx: 4, ry: 3 }), roughness: .97 });
  const paperLamp = mat("#fff0d2", { map: textures.plaster({ photo: "paper", base: "#fff0d2", rx: 1, ry: 1 }), emissive: "#ffd9a0", emissiveIntensity: .9, roughness: .8 });
  const mirrorMat = mat("#bfd3d6", { roughness: .08, metalness: .85 });
  const leafGreen = mat("#5c8054", { map: textures.grass({ photo: "leaves", base: "#5c8054", dark: "#44633f", light: "#7a9e70", rx: 2, ry: 2 }), roughness: .92 });
  const leafDeep = mat("#476a48", { map: textures.grass({ photo: "leaves", base: "#476a48", dark: "#334f35", light: "#5f8560", rx: 2, ry: 2 }), roughness: .92 });
  const leafMaple = mat("#f08a3c", { map: textures.grass({ photo: "leaves", base: "#f08a3c", dark: "#c86a2a", light: "#ffb070", rx: 2, ry: 2 }), roughness: .9 });
  const leafMaple2 = mat("#ffb060", { map: textures.grass({ photo: "leaves", base: "#ffb060", dark: "#d88a3a", light: "#ffd090", rx: 2, ry: 2 }), roughness: .9 });
  const leafMaple3 = mat("#d86a3a", { map: textures.grass({ photo: "leaves", base: "#d86a3a", dark: "#aa4a24", light: "#f08a58", rx: 2, ry: 2 }), roughness: .9 });
  const trunkMat = mat("#4a3a2c", { map: textures.wood({ photo: "bark", base: "#4a3a2c", dark: "#2e231a", light: "#66513e", rx: 2, ry: 2 }), roughness: .9 });
  const logMat = mat("#8a6a48", { map: textures.wood({ photo: "bark", base: "#8a6a48", dark: "#5f4630", light: "#a98560", rx: 2, ry: 1 }), roughness: .9 });
  const bathWater = mat("#eef6f4", { map: textures.water({ base: "#6a8f8d", light: "#a9c4c0", dark: "#557b7b", rx: 2, ry: 1, seed: 14 }), roughness: .12, metalness: .18 });

  /* ---------- ground, gravel apron, path and forest garden ---------- */
  plane(110, 110, grassMat, 0, -.035, 0, { rx: -M / 2, cast: false });
  plane(10.8, 9.0, gravelMat, 0, -.016, .7, { rx: -M / 2, cast: false });
  plane(1.2, 5.2, gravelMat, -3.0, -.004, 5.9, { rx: -M / 2, cast: false });
  [[-2.9, 3.58], [-3.1, 4.35], [-2.86, 5.12], [-3.14, 5.9], [-2.9, 6.68], [-3.04, 7.45]].forEach(([x, z], i) => {
    cyl(.4 + (i % 3) * .04, .45, .055, 8, rockMat, x, .014, z, { ry: i * .7, cast: false });
  });
  /* timber fence with a gate gap at the path */
  box(2.9, .09, .07, darkTimber, -5.55, .86, 8.15, { cast: false });
  box(2.9, .07, .06, darkTimber, -5.55, .42, 8.15, { cast: false });
  box(8.7, .09, .07, darkTimber, 2.45, .86, 8.15, { cast: false });
  box(8.7, .07, .06, darkTimber, 2.45, .42, 8.15, { cast: false });
  for (let x = -7; x <= 7.01; x += 1.4) {
    if (x > -4.05 && x < -1.95) continue;
    box(.11, 1.16, .11, darkTimber, x, .58, 8.15, { cast: false });
  }
  for (let x = -6.5; x <= -4.1; x += .52) box(.07, .78, .05, cedarDark, x, .64, 8.15, { cast: false });
  for (let x = -1.5; x <= 6.8; x += .62) box(.07, .78, .05, cedarDark, x, .64, 8.15, { cast: false });
  [-4.0, -2.0].forEach(x => box(.17, 1.62, .17, darkTimber, x, .81, 8.15));
  box(2.32, .13, .15, darkTimber, -3.0, 1.62, 8.15);
  box(.86, .78, .06, cedar, -4.34, .86, 8.56, { ry: .95 });
  box(.12, 1.0, .12, darkTimber, -1.78, .5, 7.92, { cast: false });
  box(.42, .3, .32, cedarDark, -1.78, 1.12, 7.92);
  box(.32, .04, .05, trim, -1.78, 1.2, 8.09);
  /* stone lantern beside the path */
  box(.52, .2, .52, rockMat, -4.42, .1, 5.25, { cast: false });
  cyl(.1, .13, .62, 6, rockMat, -4.42, .52, 5.25);
  box(.42, .32, .42, rockMat, -4.42, 1.0, 5.25);
  box(.16, .16, .05, paperLamp, -4.42, 1.0, 5.48);
  cyl(.05, .42, .2, 4, rockMat, -4.42, 1.27, 5.25, { ry: M / 4 });

  /* ---------- house shell: ground floor walls (z = -3 .. 3, x = -4.2 .. 4.2) ---------- */
  const ET = .14, GH = 2.75;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || ET, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || ET, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  box(8.9, .28, 6.5, concrete, 0, -.15, 0);
  /* front (z = 3.0): entry door, sliding glass and kitchen window */
  wallX(-4.2, -3.5, 3.0, 0, GH);
  wallX(-3.5, -2.45, 3.0, 2.15, GH);
  wallX(-2.45, -1.6, 3.0, 0, GH);
  wallX(-1.6, 0.15, 3.0, 2.2, GH);
  wallX(0.15, 2.0, 3.0, 0, GH);
  wallX(2.0, 3.4, 3.0, 0, 1.05);
  wallX(2.0, 3.4, 3.0, 2.05, GH);
  wallX(3.4, 4.2, 3.0, 0, GH);
  /* back (z = -3.0): bath wall, living window and tatami shoji */
  wallX(-4.2, -2.15, -3.0, 0, GH);
  wallX(-2.15, -0.9, -3.0, 0, GH);
  wallX(-0.9, 0.65, -3.0, 0, .35);
  wallX(-0.9, 0.65, -3.0, 2.25, GH);
  wallX(0.65, 1.8, -3.0, 0, GH);
  wallX(1.8, 3.6, -3.0, 0, .55);
  wallX(1.8, 3.6, -3.0, 2.15, GH);
  wallX(3.6, 4.2, -3.0, 0, GH);
  /* west wall (x = -4.2): frosted bath window */
  wallZ(-3.0, -2.2, -4.2, 0, GH);
  wallZ(-2.2, -1.2, -4.2, 0, 1.25);
  wallZ(-2.2, -1.2, -4.2, 2.0, GH);
  wallZ(-1.2, 3.0, -4.2, 0, GH);
  /* east wall (x = 4.2): tatami room window */
  wallZ(-3.0, -2.0, 4.2, 0, GH);
  wallZ(-2.0, -0.8, 4.2, 0, 1.05);
  wallZ(-2.0, -0.8, 4.2, 2.05, GH);
  wallZ(-0.8, 3.0, 4.2, 0, GH);
  /* corner posts and cedar siding accents on the plaster base */
  [[-4.2, -3.0], [4.2, -3.0], [-4.2, 3.0], [4.2, 3.0]].forEach(([x, z]) => box(.2, GH + .06, .2, darkTimber, x, GH / 2, z));
  box(1.84, GH - .04, .04, siding, 1.075, GH / 2, 3.085);
  box(.78, GH - .04, .04, siding, 3.8, GH / 2, 3.085);
  box(.04, GH - .04, 3.8, siding, 4.285, GH / 2, 1.1);
  box(.04, GH - .04, 2.9, siding, -4.285, GH / 2, 1.55);
  /* bare timber deck, steps and garden furniture */
  box(5.95, .14, 2.0, deckWood, 1.17, -.05, 4.1);
  box(5.99, .16, .1, darkTimber, 1.17, -.1, 5.08);
  box(1.12, .09, .44, deckWood, -1.15, -.04, 5.34);
  box(1.12, .08, .44, stoneMat, -1.15, -.095, 5.76, { cast: false });
  [[-1.65, 3.25], [3.95, 3.25], [-1.65, 5.0], [3.95, 5.0]].forEach(([x, z]) => cyl(.08, .09, .36, 7, darkTimber, x, -.2, z, { cast: false }));
  /* deck railing */
  const railPosts = [[-0.32, 5.08], [1.25, 5.08], [2.72, 5.08], [4.12, 5.08], [4.12, 4.1], [4.12, 3.15]];
  railPosts.forEach(([x, z]) => box(.09, 1.02, .09, darkTimber, x, .51, z));
  box(4.5, .07, .08, darkTimber, 1.9, 1.03, 5.08);
  box(.08, .07, 2.0, darkTimber, 4.12, 1.03, 4.11);
  for (let x = -0.02; x < 4.05; x += .3) box(.032, .94, .032, darkTimber, x, .52, 5.08, { cast: false });
  for (let z = 3.3; z < 4.95; z += .3) box(.032, .94, .032, darkTimber, 4.12, .52, z, { cast: false });
  /* ---------- exterior windows, sliding door and porch ---------- */
  box(1.18, .08, .16, darkTimber, -2.975, 2.17, 3.0);
  box(.08, 2.15, .16, darkTimber, -3.52, 1.075, 3.0);
  box(.08, 2.15, .16, darkTimber, -2.43, 1.075, 3.0);
  box(.08, 2.08, .055, cedarDark, -4.18, 1.04, 2.88);
  box(.08, 2.08, .055, cedarDark, -3.54, 1.04, 2.88);
  box(.56, .12, .055, cedarDark, -3.86, 2.02, 2.88);
  box(.56, .5, .055, cedarDark, -3.86, .25, 2.88);
  box(.56, .06, .055, cedarDark, -3.86, .5, 2.88);
  box(.56, 1.42, .02, frosted, -3.86, 1.245, 2.88);
  box(.05, .22, .05, metal, -3.62, 1.02, 2.83);
  box(1.45, .085, .6, stoneMat, -2.975, -.005, 3.34, { cast: false });
  box(.16, .28, .08, trim, -2.17, 1.98, 3.1);
  box(.1, .16, .045, paperLamp, -2.17, 1.98, 3.15);
  /* front sliding glass doors */
  box(1.86, .07, .16, darkTimber, -.725, .035, 3.0);
  box(1.86, .07, .16, darkTimber, -.725, 2.235, 3.0);
  box(.07, 2.16, .16, darkTimber, -1.6, 1.13, 3.0);
  box(.07, 2.16, .16, darkTimber, .15, 1.13, 3.0);
  box(.05, 2.08, .1, darkTimber, -.725, 1.13, 2.98);
  plane(.84, 2.02, glassMat, -1.15, 1.13, 2.94);
  plane(.84, 2.02, glassMat, -.295, 1.13, 2.94);
  [-1.22, -.22].forEach(x => box(.025, .36, .06, darkTimber, x, 1.12, 2.95));
  /* kitchen window over the sink */
  box(1.5, .07, .14, darkTimber, 2.7, 2.08, 3.0);
  box(1.5, .06, .14, darkTimber, 2.7, 1.02, 3.0);
  box(.07, .99, .14, darkTimber, 2.0, 1.55, 3.0);
  box(.07, .99, .14, darkTimber, 3.4, 1.55, 3.0);
  box(.05, .98, .1, darkTimber, 2.7, 1.55, 2.98);
  plane(1.32, .94, glassMat, 2.7, 1.55, 2.94);
  box(1.55, .05, .22, midOak, 2.7, .995, 3.06);
  /* living-room forest window on the back wall */
  box(1.62, .07, .14, darkTimber, -.125, 2.27, -3.0);
  box(1.62, .06, .14, darkTimber, -.125, .33, -3.0);
  box(.07, 1.94, .14, darkTimber, -.9, 1.3, -3.0);
  box(.07, 1.94, .14, darkTimber, .65, 1.3, -3.0);
  box(.05, 1.88, .1, darkTimber, -.125, 1.3, -2.98);
  box(1.62, .05, .2, darkTimber, -.125, .29, -3.06, { cast: false });
  plane(1.48, 1.86, glassMat, -.125, 1.3, -2.94);
  /* tatami room shoji on the back wall */
  box(1.88, .07, .14, darkTimber, 2.7, 2.18, -3.0);
  box(1.88, .06, .14, darkTimber, 2.7, .52, -3.0);
  box(.07, 1.66, .14, darkTimber, 1.8, 1.35, -3.0);
  box(.07, 1.66, .14, darkTimber, 3.6, 1.35, -3.0);
  box(.05, 1.58, .1, darkTimber, 2.7, 1.35, -2.98);
  plane(.86, 1.56, shojiMat, 2.245, 1.35, -2.935);
  plane(.86, 1.56, shojiMat, 3.155, 1.35, -2.935);
  /* east tatami window and frosted bath window */
  box(.08, .07, 1.28, darkTimber, 4.2, 2.09, -1.4);
  box(.08, .06, 1.28, darkTimber, 4.2, 1.02, -1.4);
  box(.08, 1.1, .07, darkTimber, 4.2, 1.55, -2.0);
  box(.08, 1.1, .07, darkTimber, 4.2, 1.55, -.8);
  box(.1, 1.0, .05, darkTimber, 4.16, 1.55, -1.4);
  box(.2, .05, 1.28, darkTimber, 4.28, .975, -1.4, { cast: false });
  plane(1.14, .96, glassMat, 4.13, 1.55, -1.4, { ry: -M / 2 });
  box(.08, .07, 1.08, darkTimber, -4.2, 2.03, -1.7);
  box(.08, .06, 1.08, darkTimber, -4.2, 1.22, -1.7);
  box(.08, .79, .07, darkTimber, -4.2, 1.63, -2.2);
  box(.08, .79, .07, darkTimber, -4.2, 1.63, -1.2);
  box(.2, .05, 1.08, darkTimber, -4.28, 1.175, -1.7, { cast: false });
  plane(.94, .72, frosted, -4.13, 1.63, -1.7, { ry: M / 2 });
  /* ---------- deck furniture, planters and firewood ---------- */
  box(1.32, .06, .78, deckWood, 2.35, .73, 4.0);
  [[-.56, -.3], [.56, -.3], [-.56, .3], [.56, .3]].forEach(([dx, dz]) => box(.07, .7, .07, darkTimber, 2.35 + dx, .36, 4.0 + dz));
  rbox(.42, .02, .28, .01, ochre, 2.35, .77, 4.0);
  cyl(.05, .04, .08, 10, white, 2.14, .8, 3.95);
  cyl(.05, .04, .08, 10, ceramic, 2.52, .8, 4.08);
  sphere(.075, ceramic, 2.34, .8, 4.0, { sx: 1.25, sy: .8, seg: 10 });
  cyl(.025, .02, .07, 8, ceramic, 2.34, .87, 4.0);
  cyl(.04, .05, .16, 10, white, 2.72, .83, 3.93);
  sphere(.09, leafMaple2, 2.72, 1.0, 3.93, { sx: 1.1, sy: .8, seg: 8 });
  function deckChair(cx, cz, dir) {
    const bx = cx + dir * .62;
    box(.5, .05, .52, midOak, cx, .46, cz);
    [[-.2, -.21], [.2, -.21], [-.2, .21], [.2, .21]].forEach(([dx, dz]) => box(.045, .44, .045, darkTimber, cx + dx, .23, cz + dz));
    box(.06, .5, .54, midOak, bx, .76, cz);
    box(.5, .04, .5, linen, cx, .51, cz);
    box(.06, .04, .54, midOak, bx, 1.03, cz);
    box(.05, .04, .5, midOak, cx - .25, .68, cz);
    box(.05, .04, .5, midOak, cx + .25, .68, cz);
    box(.04, .2, .04, darkTimber, cx - .25, .58, cz - .2);
    box(.04, .2, .04, darkTimber, cx + .25, .58, cz - .2);
  }
  deckChair(1.35, 4.0, -1); deckChair(3.35, 4.0, 1);
  rbox(.72, .34, .34, .03, cedarDark, 3.78, .19, 4.72);
  sphere(.22, leafGreen, 3.6, .48, 4.72, { sy: .75, seg: 8, cast: false });
  sphere(.18, leafMaple2, 3.94, .5, 4.72, { sy: .75, seg: 8, cast: false });
  rbox(.62, .3, .32, .03, cedarDark, .12, .17, 4.78);
  sphere(.2, leafDeep, .02, .42, 4.78, { sy: .8, seg: 8, cast: false });
  sphere(.16, leafGreen, .26, .44, 4.78, { sy: .8, seg: 8, cast: false });
  cyl(.08, .1, .26, 8, trim, -.7, .15, 3.55);
  box(.14, .2, .14, paperLamp, -.7, .38, 3.55);
  cyl(.05, .17, .08, 8, trim, -.7, .52, 3.55);
  box(1.1, .05, .4, darkTimber, -1.45, .05, 3.38);
  [0, 1, 2, 3, 4].forEach(i => cyl(.075, .075, .7, 7, logMat, -1.45, .14 + (i % 2) * .14, 3.28 + Math.floor(i / 2) * .14, { rz: M / 2, cast: false }));
  /* ---------- garden trees, cedars and distant ridges ---------- */
  const sway = [];
  function addSway(mesh, amp) { sway.push({ m: mesh, y: mesh.position.y, rx: mesh.rotation.x, rz: mesh.rotation.z, ph: mesh.position.x * .7 + mesh.position.z * .9, amp: amp || .035 }); }
  function maple(x, z, h, tone) {
    cyl(.1, .15, h * .42, 7, trunkMat, x, h * .21, z);
    [[.5, .3, .4], [-.45, .55, .35], [.12, .8, .5]].forEach(([dx, dy, dz]) => cyl(.035, .055, h * .34, 6, trunkMat, x + dx * .55, h * .5 + dy * h * .25, z + dz * .45, { rx: dz * .5, rz: -dx * .7 }));
    const leaves = tone === 0 ? leafMaple : tone === 1 ? leafMaple2 : leafMaple3;
    [[0, h * .82, 0, .62], [-.55, h * .72, .2, .45], [.5, h * .75, -.15, .48], [.1, h * .95, .3, .4], [-.2, h * .7, -.5, .42]].forEach(([dx, dy, dz, r], i) => {
      const m = sphere(r, i % 2 ? (tone === 1 ? leafMaple : leafMaple2) : leaves, x + dx, dy, z + dz, { sx: 1.12, sy: .8, sz: 1.05, seg: 9, cast: false });
      addSway(m, .03);
    });
  }
  maple(5.25, 4.75, 4.3, 1);
  maple(-5.75, 3.65, 3.4, 0);
  const treeMats = [
    mat("#4a6b4f", { map: textures.grass({ photo: "leaves", base: "#4a6b4f", dark: "#36523b", light: "#638a68", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#557a58", { map: textures.grass({ photo: "leaves", base: "#557a58", dark: "#3f5e43", light: "#6f9672", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#45664a", { map: textures.grass({ photo: "leaves", base: "#45664a", dark: "#324d37", light: "#5e8463", rx: 2, ry: 2 }), roughness: .95 })
  ];
  function cedarTree(x, z, h, t) {
    cyl(.09, .16, h * .5, 7, trunkMat, x, h * .25, z, { cast: false });
    const m = treeMats[t % 3], rad = h * .2;
    for (let k = 0; k < 4; k++) {
      cyl(0, rad * (1 - k * .2), h * (.3 - k * .03), 9, m, x + ((k % 2) ? .05 : -.05), h * (.38 + k * .16), z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, rad * .24, h * .15, 8, m, x, h * .91, z, { cast: false, receive: false });
  }
  [[-11.5, -9.2, 8.6, 0], [-7.6, -8.4, 7.4, 1], [-3.6, -9.0, 8.8, 2], [.8, -9.6, 7.6, 0], [4.8, -8.8, 8.2, 1], [9.2, -9.5, 7.5, 2], [12.4, -5.0, 8.4, 0], [-12.3, -3.2, 8.8, 1], [-10.6, 1.2, 7.6, 2], [10.8, .8, 8.2, 1], [-8.8, 6.2, 7.2, 0], [9.0, 6.4, 7.4, 2], [6.8, -5.6, 6.8, 1], [-6.4, -5.8, 6.6, 2]].forEach(([x, z, h, t]) => cedarTree(x, z, h, t));
  sphere(24, mat("#6f8b86", { map: textures.grass({ photo: "leaves", base: "#6f8b86", dark: "#5a7470", light: "#87a29d", rx: 10, ry: 5 }), roughness: .96 }), -22, 3.6, -52, { sx: 1.4, sy: .34, sz: .6, seg: 18, cast: false, receive: false });
  sphere(27, mat("#78918c", { map: textures.grass({ photo: "leaves", base: "#78918c", dark: "#627a76", light: "#90a9a4", rx: 10, ry: 5 }), roughness: .96 }), 8, 4.2, -58, { sx: 1.35, sy: .36, sz: .6, seg: 18, cast: false, receive: false });
  sphere(22, mat("#67827f", { map: textures.grass({ photo: "leaves", base: "#67827f", dark: "#536b69", light: "#7e9996", rx: 10, ry: 5 }), roughness: .96 }), 36, 3.2, -48, { sx: 1.2, sy: .32, sz: .55, seg: 18, cast: false, receive: false });
  const shrubMat2 = mat("#567a4f", { map: textures.grass({ photo: "leaves", base: "#567a4f", dark: "#405f3b", light: "#70966a", rx: 2, ry: 2 }), roughness: .92 });
  [[-6.2, 1.2, .55, 0], [-6.9, 2.3, .42, 1], [4.8, 6.4, .5, 0], [5.6, 5.6, .42, 2], [6.1, 2.6, .6, 1], [-4.9, 7.2, .48, 2], [-1.2, 7.4, .4, 0], [1.8, 7.2, .52, 1], [3.2, 6.9, .45, 2], [-7.6, 4.9, .62, 0]].forEach(([x, z, s, t]) => {
    sphere(s, t % 3 === 0 ? leafGreen : t % 3 === 1 ? leafDeep : shrubMat2, x, s * .55, z, { sx: 1.15, sy: .78, sz: 1.05, seg: 8, cast: false, receive: false });
  });
  [[-5.1, 4.3, .34], [-5.6, 7.4, .26], [5.9, 5.0, .3], [4.6, 6.8, .24], [-4.6, 8.7, .22]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .32, z, { sx: 1.25, sy: .55, sz: 1.0, seg: 7, cast: false }));
  /* ---------- ground-floor floors, partitions, ceiling and stairs ---------- */
  box(8.4, .22, 6.0, darkTimber, 0, -.13, 0);
  plane(3.45, 6.0, floorWood, -.425, .004, 0, { rx: -M / 2 });
  plane(2.05, 3.85, floorWood, -3.175, .004, 1.075, { rx: -M / 2 });
  plane(1.95, 1.48, tileFloorMat, -3.175, .012, 2.24, { rx: -M / 2 });
  box(1.98, .025, .12, darkTimber, -3.175, .016, 1.5, { cast: false });
  plane(2.85, 2.8, floorWood, 2.775, .004, 1.6, { rx: -M / 2 });
  plane(2.85, 3.2, tatamiMat, 2.775, .014, -1.4, { rx: -M / 2 });
  [-2.72, -1.4, -.08].forEach(z => box(2.84, .008, .04, tatamiEdge, 2.775, .02, z, { cast: false }));
  [2.08, 3.47].forEach(x => box(.04, .008, 3.18, tatamiEdge, x, .02, -1.4, { cast: false }));
  plane(1.91, 2.01, bathFloorMat, -3.175, .008, -1.925, { rx: -M / 2 });
  /* partition x = -2.15: bath door, hall opening and genkan wall */
  wallZ(-3.0, -.85, -2.15, 0, GH, .12, inPlaster);
  wallZ(-.85, 0.0, -2.15, 0, GH, .12, inPlaster);
  wallZ(0.0, 1.2, -2.15, 2.25, GH, .12, inPlaster);
  wallZ(1.2, 3.0, -2.15, 0, GH, .12, inPlaster);
  box(.16, 2.25, .09, darkTimber, -2.15, 1.125, 0.0);
  box(.16, 2.25, .09, darkTimber, -2.15, 1.125, 1.2);
  box(.16, .1, 1.2, darkTimber, -2.15, 2.27, .6);
  /* bath wall z = -0.85 with a sliding door opening */
  wallX(-4.2, -3.4, -.85, 0, GH, .12, inPlaster);
  wallX(-3.4, -2.5, -.85, 2.05, GH, .12, inPlaster);
  wallX(-2.5, -2.15, -.85, 0, GH, .12, inPlaster);
  box(.09, 2.05, .16, darkTimber, -3.4, 1.025, -.85);
  box(.09, 2.05, .16, darkTimber, -2.5, 1.025, -.85);
  box(.95, .09, .16, darkTimber, -2.95, 2.08, -.85);
  box(.08, 1.96, .045, cedarDark, -4.17, 1.0, -.74);
  box(.08, 1.96, .045, cedarDark, -3.43, 1.0, -.74);
  box(.66, .12, .045, cedarDark, -3.8, 1.92, -.74);
  box(.66, .5, .045, cedarDark, -3.8, .27, -.74);
  box(.66, .06, .045, cedarDark, -3.8, .55, -.74);
  box(.66, 1.27, .02, frosted, -3.8, 1.22, -.74);
  /* partition x = 1.35 with a wide opening to the kitchen */
  wallZ(-3.0, 0.2, 1.35, 0, GH, .12, inPlaster);
  wallZ(0.2, 0.55, 1.35, 0, GH, .12, inPlaster);
  wallZ(0.55, 2.45, 1.35, 2.25, GH, .12, inPlaster);
  wallZ(2.45, 3.0, 1.35, 0, GH, .12, inPlaster);
  box(.16, 2.25, .09, darkTimber, 1.35, 1.125, .55);
  box(.16, 2.25, .09, darkTimber, 1.35, 1.125, 2.45);
  box(.16, .1, 1.95, darkTimber, 1.35, 2.27, 1.5);
  /* partition z = 0.2 with a doorway to the tatami room */
  wallX(1.35, 1.5, .2, 0, GH, .12, inPlaster);
  wallX(1.5, 2.5, .2, 2.1, GH, .12, inPlaster);
  wallX(2.5, 4.2, .2, 0, GH, .12, inPlaster);
  box(.09, 2.1, .16, darkTimber, 1.5, 1.05, .2);
  box(.09, 2.1, .16, darkTimber, 2.5, 1.05, .2);
  box(1.06, .09, .16, darkTimber, 2.0, 2.13, .2);
  plane(.82, 1.94, shojiMat, 2.92, 1.03, .275);
  box(.9, .07, .05, darkTimber, 2.92, 2.02, .275);
  box(.9, .07, .05, darkTimber, 2.92, .04, .275);
  box(.06, 2.02, .05, darkTimber, 2.48, 1.03, .275);
  box(.06, 2.02, .05, darkTimber, 3.36, 1.03, .275);
  /* decorative shoji screen on the living side of the tatami wall */
  plane(1.72, 1.84, shojiMat, 1.284, 1.36, -1.25, { ry: -M / 2 });
  box(.06, .07, 1.84, darkTimber, 1.278, 2.32, -1.25);
  box(.06, .07, 1.84, darkTimber, 1.278, .4, -1.25);
  box(.06, 2.0, .07, darkTimber, 1.278, 1.36, -2.16);
  box(.06, 2.0, .07, darkTimber, 1.278, 1.36, -.34);
  /* ceiling panels around the stairwell, plus exposed beams */
  box(8.4, .12, 4.5, ceiling, 0, 2.81, .75);
  box(2.1, .12, 1.5, ceiling, -3.15, 2.81, -2.25);
  box(5.25, .12, 1.5, ceiling, 1.575, 2.81, -2.25);
  [0.2, 1.9].forEach(z => box(8.3, .14, .16, darkTimber, 0, 2.68, z));
  box(.1, .16, 1.5, darkTimber, -1.03, 2.68, -2.25);
  box(.1, .16, 1.5, darkTimber, -2.1, 2.68, -2.25);
  /* open timber staircase along the west side of the living room */
  for (let i = 0; i < 10; i++) box(.86, .12, .28, floorWood, -1.55, .215 + i * .275, -.62 - i * .248);
  [1, 3, 5, 7, 9].forEach(i => box(.045, .92, .045, trim, -1.08, .275 * (i + 1) + .46, -.62 - i * .248));
  box(.065, .075, 3.35, darkTimber, -1.08, 2.32, -1.68, { rx: .868 });
  cyl(.035, .045, 1.0, 8, darkTimber, -1.08, .5, -.56);
  /* ---------- upper storey, balcony and gable roof ---------- */
  box(8.72, .26, 6.22, darkTimber, 0, 2.90, 0);
  box(8.4, 2.32, .14, siding, 0, 4.17, 3.0);
  box(8.4, 2.32, .14, siding, 0, 4.17, -3.0);
  box(.14, 2.32, 6.0, siding, -4.2, 4.17, 0);
  box(.14, 2.32, 6.0, siding, 4.2, 4.17, 0);
  [[-4.2, -3.0], [4.2, -3.0], [-4.2, 3.0], [4.2, 3.0]].forEach(([x, z]) => box(.22, 2.45, .22, darkTimber, x, 4.17, z));
  box(8.62, .12, .06, darkTimber, 0, 3.02, 3.09, { cast: false });
  box(8.62, .12, .06, darkTimber, 0, 3.02, -3.09, { cast: false });
  /* upper front sliding glass door and windows */
  box(2.56, .08, .12, darkTimber, 1.35, 5.05, 3.09);
  box(2.56, .08, .12, darkTimber, 1.35, 3.29, 3.09);
  box(.08, 1.84, .12, darkTimber, .15, 4.16, 3.09);
  box(.08, 1.84, .12, darkTimber, 2.55, 4.16, 3.09);
  box(.06, 1.76, .1, darkTimber, 1.35, 4.16, 3.1);
  plane(1.16, 1.68, darkGlass, .735, 4.16, 3.085);
  plane(1.16, 1.68, darkGlass, 1.965, 4.16, 3.085);
  box(.06, .28, .05, metal, .38, 4.1, 3.1);
  box(1.46, .07, .1, darkTimber, -2.65, 4.76, 3.09);
  box(1.46, .07, .1, darkTimber, -2.65, 3.58, 3.09);
  box(.07, 1.2, .1, darkTimber, -3.36, 4.17, 3.09);
  box(.07, 1.2, .1, darkTimber, -1.94, 4.17, 3.09);
  box(.04, 1.14, .09, darkTimber, -2.65, 4.17, 3.1);
  box(1.46, .05, .18, darkTimber, -2.65, 3.55, 3.12, { cast: false });
  plane(1.36, 1.12, darkGlass, -2.65, 4.17, 3.085);
  /* east, west and back upper windows */
  box(.1, .07, 1.86, darkTimber, 4.28, 4.82, -.7);
  box(.1, .07, 1.86, darkTimber, 4.28, 3.64, -.7);
  box(.1, 1.24, .07, darkTimber, 4.28, 4.23, -1.66);
  box(.1, 1.24, .07, darkTimber, 4.28, 4.23, .26);
  box(.09, 1.18, .04, darkTimber, 4.29, 4.23, -.7);
  box(.18, .05, 1.86, darkTimber, 4.34, 3.61, -.7, { cast: false });
  plane(1.76, 1.12, darkGlass, 4.275, 4.23, -.7, { ry: M / 2 });
  box(.1, .07, 1.86, darkTimber, -4.28, 4.78, .15);
  box(.1, .07, 1.86, darkTimber, -4.28, 3.6, .15);
  box(.1, 1.24, .07, darkTimber, -4.28, 4.19, -.74);
  box(.1, 1.24, .07, darkTimber, -4.28, 4.19, 1.04);
  box(.09, 1.18, .04, darkTimber, -4.29, 4.19, .15);
  box(.18, .05, 1.86, darkTimber, -4.34, 3.57, .15, { cast: false });
  plane(1.7, 1.12, darkGlass, -4.275, 4.19, .15, { ry: -M / 2 });
  box(2.08, .07, .1, darkTimber, 0, 4.82, -3.09);
  box(2.08, .07, .1, darkTimber, 0, 3.66, -3.09);
  box(.07, 1.2, .1, darkTimber, -1.04, 4.24, -3.09);
  box(.07, 1.2, .1, darkTimber, 1.04, 4.24, -3.09);
  box(.04, 1.14, .09, darkTimber, 0, 4.24, -3.1);
  box(2.08, .05, .18, darkTimber, 0, 3.63, -3.12, { cast: false });
  plane(1.98, 1.12, darkGlass, 0, 4.24, -3.085, { ry: M });
  /* upper balcony with timber rail */
  box(3.18, .12, 1.18, deckWood, 1.47, 2.85, 3.66);
  box(.1, .12, 1.02, darkTimber, .25, 2.69, 3.6);
  box(.1, .12, 1.02, darkTimber, 2.68, 2.69, 3.6);
  [[-.05, 4.22], [1.47, 4.22], [2.99, 4.22], [-.05, 3.15], [2.99, 3.15]].forEach(([x, z]) => box(.07, 1.02, .07, darkTimber, x, 3.4, z));
  box(3.12, .07, .08, darkTimber, 1.47, 3.93, 4.22);
  box(.08, .07, 1.12, darkTimber, -.05, 3.93, 3.69);
  box(.08, .07, 1.12, darkTimber, 2.99, 3.93, 3.69);
  for (let x = .12; x < 2.95; x += .33) box(.03, .96, .03, darkTimber, x, 3.43, 4.22, { cast: false });
  for (let z = 3.32; z < 4.15; z += .32) { box(.03, .96, .03, darkTimber, -.05, 3.43, z, { cast: false }); box(.03, .96, .03, darkTimber, 2.99, 3.43, z, { cast: false }); }
  cyl(.11, .14, .26, 10, ceramic, 2.72, 3.04, 3.72);
  sphere(.16, leafGreen, 2.72, 3.3, 3.72, { sy: .85, seg: 8, cast: false });
  /* low-pitch gable roof, ridge cap and gable ends */
  const roofRise = 1.15, halfSpan = 3.55;
  const slopeLen = Math.hypot(halfSpan, roofRise), slopeAng = Math.atan2(roofRise, halfSpan);
  box(9.6, .16, slopeLen + .35, roofMat, 0, 5.3 + roofRise / 2, halfSpan / 2 + .04, { rx: slopeAng });
  box(9.6, .16, slopeLen + .35, roofMat, 0, 5.3 + roofRise / 2, -halfSpan / 2 - .04, { rx: -slopeAng });
  cyl(.13, .13, 9.7, 8, roofEdge, 0, 6.44, 0, { rz: M / 2 });
  box(9.62, .13, .11, roofEdge, 0, 5.25, 3.62);
  box(9.62, .13, .11, roofEdge, 0, 5.25, -3.62);
  for (let x = -4.2; x <= 4.21; x += 1.4) {
    box(.07, .09, .72, darkTimber, x, 5.2, 3.42, { rx: slopeAng, cast: false });
    box(.07, .09, .72, darkTimber, x, 5.2, -3.42, { rx: -slopeAng, cast: false });
  }
  cyl(.06, .06, 9.6, 8, steelDark, 0, 5.13, 3.78, { rz: M / 2 });
  cyl(.045, .045, 5.1, 8, steelDark, 4.62, 2.55, 3.78);
  cyl(.06, .06, 9.6, 8, steelDark, 0, 5.13, -3.78, { rz: M / 2 });
  cyl(.045, .045, 5.1, 8, steelDark, -4.62, 2.55, -3.78);
  box(.16, .16, .16, roofEdge, 4.86, 6.44, 0);
  box(.16, .16, .16, roofEdge, -4.86, 6.44, 0);
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.55, 0); gableShape.lineTo(3.55, 0); gableShape.lineTo(0, 1.15); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  [-4.23, 4.23].forEach(x => {
    const g = new T.Mesh(gableGeo, siding);
    g.position.set(x, 5.33, 0); g.rotation.y = M / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
  });
  cyl(.07, .07, 1.35, 8, steelDark, 1.1, 6.12, -2.52);
  cyl(.13, .13, .07, 10, steelDark, 1.1, 6.82, -2.52);
  /* ---------- genkan and hall ---------- */
  rbox(.38, 1.0, 1.05, .03, cabinetWood, -3.91, .5, 2.12);
  for (let i = 0; i < 8; i++) box(.02, .78, .032, darkTimber, -3.705, .62, 1.68 + i * .12, { cast: false });
  box(.4, .04, 1.08, darkTimber, -3.9, 1.02, 2.12);
  cyl(.07, .09, .2, 10, ceramic, -3.9, 1.14, 1.8);
  sphere(.1, leafGreen, -3.9, 1.3, 1.8, { sy: .8, seg: 8, cast: false });
  cyl(.15, .12, .48, 12, ceramic, -2.42, .24, 2.72);
  cyl(.018, .018, .82, 6, darkTimber, -2.38, .55, 2.7, { rz: .08 });
  cyl(.018, .018, .78, 6, darkTimber, -2.47, .53, 2.74, { rz: -.1 });
  box(.7, .018, .45, rugMat, -2.89, .022, 2.55, { ry: .05, cast: false });
  rbox(.4, .42, 1.05, .04, cabinetWood, -3.93, .21, .5);
  rbox(.38, .07, .95, .03, linen, -3.93, .46, .5);
  [.12, .42, .72].forEach(y => box(.04, .06, .2, darkTimber, -4.12, 1.45 + y, .5, { cast: false }));
  rbox(.05, .46, .34, .02, linen2, -4.1, 1.5, .55);
  /* ---------- living and dining room ---------- */
  plane(2.95, 2.25, rugMat, -.38, .012, -.7, { rx: -M / 2, cast: false });
  [[-1.42, -1.68], [.52, -1.68], [-1.42, -1.08], [.52, -1.08]].forEach(([x, z]) => cyl(.035, .045, .12, 7, darkTimber, x, .06, z));
  rbox(2.2, .34, .86, .08, linen, -.45, .33, -1.38);
  [[-1.45, -1.72], [.55, -1.72], [-1.45, -1.04], [.55, -1.04]].forEach(([x, z]) => cyl(.035, .045, .16, 7, darkTimber, x, .08, z));
  rbox(1.02, .2, .72, .07, linen, -.97, .6, -1.32);
  rbox(1.02, .2, .72, .07, linen, .07, .6, -1.32);
  rbox(2.2, .62, .22, .07, linen, -.45, .78, -1.77);
  rbox(.98, .45, .16, .06, linen, -.98, .84, -1.64);
  rbox(.98, .45, .16, .06, linen, .08, .84, -1.64);
  rbox(.2, .52, .88, .06, linen, -1.49, .62, -1.36);
  rbox(.2, .52, .88, .06, linen, .59, .62, -1.36);
  rbox(.42, .14, .42, .05, ochre, -1.12, .84, -1.42, { ry: .2 });
  rbox(.4, .14, .4, .05, linen2, .22, .84, -1.45, { ry: -.22 });
  rbox(.46, .035, .7, .025, ochre, -1.3, .57, -.99, { ry: .1 });
  /* coffee table and tea things */
  rbox(1.15, .06, .62, .06, midOak, -.35, .42, -.35);
  rbox(1.0, .025, .5, .02, midOak, -.35, .17, -.35);
  [[-.48, -.23], [.48, -.23], [-.48, .23], [.48, .23]].forEach(([dx, dz]) => box(.055, .4, .055, darkTimber, -.35 + dx, .21, -.35 + dz));
  box(.42, .025, .28, trim, -.35, .463, -.35);
  sphere(.085, ceramic, -.4, .56, -.35, { sx: 1.2, sy: .8, seg: 12 });
  cyl(.025, .03, .055, 8, ceramic, -.4, .64, -.35);
  cyl(.014, .018, .11, 6, ceramic, -.29, .55, -.33, { rz: -1.0 });
  cyl(.038, .032, .06, 10, white, -.17, .51, -.36);
  cyl(.038, .032, .06, 10, white, -.08, .51, -.28);
  rbox(.23, .03, .17, .015, ochre, -.08, .47, -.43, { ry: .25 });
  /* accent armchair facing the sofa */
  [[-.62, .06], [-.08, .06], [-.62, .64], [-.08, .64]].forEach(([x, z]) => cyl(.03, .04, .14, 7, darkTimber, x, .07, z));
  rbox(.7, .36, .7, .08, linen2, -.35, .34, .35);
  rbox(.7, .52, .16, .05, linen2, -.35, .74, .66);
  rbox(.1, .4, .66, .04, linen2, -.72, .58, .35);
  rbox(.1, .4, .66, .04, linen2, .02, .58, .35);
  /* floor lamp by the stairs */
  cyl(.16, .18, .035, 12, trim, -1.78, .02, .35);
  cyl(.022, .024, 1.62, 8, trim, -1.78, .84, .35);
  cyl(.18, .27, .28, 14, paperLamp, -1.78, 1.72, .35);
  /* freestanding wood stove on a stone hearth */
  box(.96, .05, .96, stoneMat, 1.1, .03, -2.5);
  cyl(.25, .28, .72, 14, ink, 1.1, .43, -2.5);
  cyl(.28, .28, .045, 14, steelDark, 1.1, .81, -2.5);
  box(.27, .25, .035, mat("#ffb25e", { emissive: "#ff8b3a", emissiveIntensity: 1.15, roughness: .3 }), 1.1, .45, -2.22);
  box(.32, .04, .05, trim, 1.1, .65, -2.2);
  cyl(.07, .07, 1.9, 8, steelDark, 1.1, 1.8, -2.5);
  cyl(.24, .22, .34, 10, mat("#8a6b45", { map: textures.wood({ photo: "bamboo", base: "#8a6b45", dark: "#6b5133", light: "#a8845c", rx: 2, ry: 1 }), roughness: .92 }), .42, .17, -2.58);
  [0, 1, 2].forEach(i => cyl(.055, .055, .42, 6, logMat, .38 + (i - 1) * .08, .28 + (i % 2) * .06, -2.56, { rz: M / 2 + (i - 1) * .25 }));
  /* window bench under the forest window */
  box(1.45, .34, .38, floorWood, -.125, .17, -2.78);
  rbox(1.36, .08, .36, .035, linen, -.125, .395, -2.78);
  rbox(.32, .22, .16, .04, ochre, -.62, .54, -2.82);
  rbox(.32, .22, .16, .04, linen2, .36, .54, -2.82);
  /* low console against the tatami wall */
  rbox(.32, .62, 1.15, .03, cabinetWood, 1.17, .31, -1.72);
  box(.34, .035, 1.19, midOak, 1.17, .64, -1.72);
  box(.26, .05, .3, ink, 1.17, .69, -1.95);
  cyl(.12, .12, .02, 14, trim, 1.17, .69, -2.2, { rx: M / 2 });
  sphere(.085, ceramic, 1.17, .76, -1.5, { sy: 1.1, seg: 10 });
  sphere(.11, leafGreen, 1.17, .9, -1.5, { seg: 8, cast: false });
  /* potted fiddle-leaf fig by the sliding door */
  cyl(.17, .14, .38, 12, ceramic, -1.86, .19, 2.55);
  cyl(.024, .028, .78, 7, darkTimber, -1.86, .72, 2.55);
  [[-.12, 1.2, .04, .2], [.14, 1.3, -.04, .18], [-.06, 1.48, -.04, .17], [.1, 1.58, .05, .15], [-.14, 1.4, -.08, .13]].forEach(([dx, y, dz, r]) => {
    const m = sphere(r, leafGreen, -1.86 + dx, y, 2.55 + dz, { sx: 1.15, sy: .72, sz: 1.0, seg: 8, cast: false });
    addSway(m, .025);
  });
  /* dining table, four chairs and two pendants */
  box(1.65, .06, .9, midOak, -.75, .74, 1.95);
  [[-.72, -.36], [.72, -.36], [-.72, .36], [.72, .36]].forEach(([dx, dz]) => box(.065, .71, .065, darkTimber, -.75 + dx, .36, 1.95 + dz));
  rbox(.62, .02, .28, .01, ochre, -.75, .775, 1.95);
  sphere(.1, white, -.9, .83, 1.95, { sy: .55, seg: 12 });
  [[-.86, 1.9], [-.78, 2.0], [-.7, 1.9], [-.94, 2.0]].forEach(([x, z], i) => sphere(.045, i % 2 ? leafMaple2 : leafGreen, x, .85, z, { seg: 7 }));
  cyl(.045, .055, .18, 10, ceramic, -.35, .84, 1.88);
  sphere(.085, leafMaple2, -.35, 1.0, 1.88, { sx: 1.1, sy: .8, seg: 8 });
  function diningChair(cx, cz, dir) {
    box(.42, .05, .42, midOak, cx, .46, cz);
    box(.42, .48, .06, midOak, cx, .76, cz + dir * .22);
    [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].forEach(([dx, dz]) => box(.045, .45, .045, darkTimber, cx + dx, .225, cz + dz));
    box(.4, .035, .38, linen, cx, .5, cz);
  }
  diningChair(-1.2, 1.36, -1); diningChair(-.3, 1.36, -1);
  diningChair(-1.2, 2.54, 1); diningChair(-.3, 2.54, 1);
  [-1.06, -.44].forEach(x => {
    cyl(.01, .01, .56, 6, ink, x, 2.47, 1.95);
    cyl(.09, .21, .2, 14, paperLamp, x, 2.08, 1.95);
  });
  /* ---------- new kitchen ---------- */
  box(2.3, .82, .58, cabinetWood, 2.9, .41, 2.68);
  box(2.34, .08, .54, ink, 2.9, .05, 2.69, { cast: false });
  box(2.4, .05, .64, stoneTop, 2.9, .845, 2.67);
  box(2.3, .14, .02, bathTileMat, 2.9, .94, 2.925, { cast: false });
  [2.02, 2.44, 3.32, 3.78].forEach(x => {
    box(.4, .68, .025, midOak, x, .45, 2.375);
    box(.16, .022, .03, metal, x, .76, 2.355);
  });
  box(.56, .03, .42, metal, 2.72, .876, 2.65);
  box(.46, .014, .32, ink, 2.72, .888, 2.65);
  cyl(.022, .022, .3, 8, metal, 2.72, 1.04, 2.87);
  cyl(.018, .018, .2, 8, metal, 2.72, 1.195, 2.77, { rx: M / 2 });
  cyl(.014, .014, .12, 6, metal, 2.86, 1.04, 2.87, { rz: 1.2 });
  box(.3, .025, .3, metal, 2.22, .885, 2.66);
  [0, 1, 2].forEach(i => cyl(.07, .07, .02, 12, white, 2.13 + i * .09, .905, 2.63));
  cyl(.045, .04, .16, 10, glaze, 2.98, .95, 2.82);
  cyl(.025, .025, .06, 8, white, 2.98, 1.05, 2.82);
  box(.56, .02, .42, ink, 3.6, .875, 2.66);
  cyl(.1, .1, .012, 14, steelDark, 3.48, .887, 2.64);
  cyl(.1, .1, .012, 14, steelDark, 3.74, .887, 2.64);
  cyl(.12, .11, .15, 14, ink, 3.48, .97, 2.63);
  cyl(.13, .13, .02, 14, steelDark, 3.48, 1.055, 2.63);
  cyl(.085, .1, .13, 14, white, 3.74, .96, 2.64);
  cyl(.02, .025, .12, 8, white, 3.82, .99, 2.58, { rz: 1.0 });
  rbox(.26, .22, .25, .04, white, 1.95, .98, 2.69);
  box(.22, .1, .2, ink, 1.99, 1.08, 2.69);
  /* shelves and hanging pans on the tatami partition wall */
  box(1.2, .04, .24, midOak, 2.3, 1.86, .39);
  [0, 1, 2, 3].forEach(i => cyl(.06, .06, .18, 10, i % 2 ? white : ceramic, 1.8 + i * .17, 1.97, .39));
  cyl(.085, .085, .07, 12, white, 2.55, 1.915, .39);
  cyl(.015, .015, 1.25, 6, metal, 2.3, 1.52, .31, { rz: M / 2 });
  [1.95, 2.28, 2.62].forEach(x => { box(.2, .02, .03, metal, x, 1.44, .34); box(.03, .26, .22, ink, x, 1.25, .38); });
  /* prep island with fruit bowl and kettle */
  rbox(1.42, .07, .68, .04, midOak, 2.65, .84, 1.45);
  rbox(1.24, .72, .54, .03, cabinetWood, 2.65, .45, 1.45);
  box(.4, .025, .26, midOak, 2.35, .887, 1.42);
  rbox(.34, .022, .24, .01, midOak, 2.2, .888, 1.42, { ry: .12 });
  sphere(.12, white, 2.95, .99, 1.48, { sy: .72, seg: 12 });
  [[2.86, 1.43], [2.98, 1.5], [3.03, 1.4], [2.92, 1.56]].forEach(([x, z]) => sphere(.055, mat("#e0913b", { map: textures.plaster({ base: "#e0913b", rx: 1, ry: 1, seed: 47 }), roughness: .75 }), x, 1.05, z, { seg: 8 }));
  cyl(.085, .1, .15, 12, ceramic, 2.68, .96, 1.62);
  cyl(.025, .025, .06, 8, ceramic, 2.68, 1.06, 1.62);
  [[2.3, .98], [3.03, .98]].forEach(([x, z]) => {
    cyl(.2, .17, .06, 12, midOak, x, .64, z);
    [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]].forEach(([dx, dz]) => cyl(.025, .03, .62, 6, darkTimber, x + dx, .31, z + dz));
  });
  /* full-height fridge on the east wall */
  rbox(.7, 1.86, .72, .05, metal, 3.8, .93, .78);
  box(.025, 1.76, .03, trim, 3.44, .93, .78, { cast: false });
  box(.03, .5, .045, steelDark, 3.43, 1.35, 1.02);
  box(.03, .4, .045, steelDark, 3.43, .78, 1.02);
  /* two dark pendants over the prep island */
  [2.32, 2.98].forEach(x => {
    cyl(.01, .01, .55, 6, ink, x, 2.47, 1.45);
    cyl(.08, .22, .2, 14, trim, x, 2.1, 1.45);
    sphere(.055, paperLamp, x, 1.985, 1.45, { seg: 10 });
  });
  /* ---------- tatami room ---------- */
  rbox(1.05, .06, .72, .04, midOak, 2.85, .34, -1.45);
  [[-.44, -.28], [.44, -.28], [-.44, .28], [.44, .28]].forEach(([dx, dz]) => box(.07, .31, .07, darkTimber, 2.85 + dx, .155, -1.45 + dz));
  box(.4, .025, .28, trim, 2.85, .385, -1.45);
  sphere(.075, ceramic, 2.93, .46, -1.44, { sx: 1.15, sy: .8, seg: 10 });
  cyl(.022, .028, .05, 8, ceramic, 2.93, .54, -1.44);
  cyl(.012, .016, .1, 6, ceramic, 3.0, .45, -1.4, { rz: -1.0 });
  cyl(.035, .03, .055, 10, white, 2.74, .43, -1.52);
  cyl(.035, .03, .055, 10, white, 2.66, .43, -1.41);
  rbox(.54, .07, .54, .04, ochre, 2.04, .045, -1.45, { ry: .1 });
  rbox(.54, .07, .54, .04, linen2, 3.66, .045, -1.45, { ry: -.08 });
  /* tokonoma alcove with a hanging scroll and ikebana */
  box(.44, .16, 1.05, darkTimber, 1.65, .08, -2.35);
  const scrollTex = ctx.tex(96, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f3ecdc"); bg.addColorStop(.5, "#ece3cf"); bg.addColorStop(1, "#e4d9c2");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 160; i++) { g.fillStyle = r() > .5 ? "rgba(255,252,240,.10)" : "rgba(120,104,80,.06)"; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1); }
    g.strokeStyle = "rgba(38,36,32,.82)"; g.lineWidth = 5; g.lineCap = "round";
    g.beginPath(); g.arc(w * .5, h * .36, w * .24, .5, 5.6); g.stroke();
    g.strokeStyle = "rgba(38,36,32,.5)"; g.lineWidth = 2.2;
    g.beginPath(); g.arc(w * .5, h * .36, w * .16, 1.1, 4.9); g.stroke();
    g.fillStyle = "rgba(38,36,32,.78)"; g.fillRect(w * .5 - 2, h * .58, 4, h * .16);
    g.fillStyle = "rgba(150,44,34,.85)"; g.fillRect(w * .62, h * .78, 9, 9);
  }, { wrap: false });
  plane(.52, 1.1, mat("#ffffff", { roughness: .95, map: scrollTex }), 1.425, 1.6, -2.35, { ry: M / 2 });
  box(.035, .04, .62, darkTimber, 1.43, 2.18, -2.35);
  box(.035, .04, .62, darkTimber, 1.43, 1.02, -2.35);
  cyl(.065, .05, .22, 10, ceramic, 1.66, .27, -2.02);
  [[0, .18, 0, .09], [-.08, .28, .03, .075], [.06, .34, -.02, .065]].forEach(([dx, dy, dz, r], i) => {
    cyl(.012, .018, .36, 6, darkTimber, 1.66 + dx, .42 + dy * .5, -2.02 + dz, { rz: (i - 1) * .25 });
    const lf = sphere(r, i % 2 ? leafGreen : leafDeep, 1.66 + dx, .6 + dy * .5, -2.02 + dz, { sx: 1.25, sy: .7, seg: 7, cast: false });
    addSway(lf, .02);
  });
  /* low tansu chest in the front corner */
  rbox(.42, .82, .95, .03, cabinetWood, 3.88, .41, -.4);
  box(.44, .045, 1.0, darkTimber, 3.88, .84, -.4);
  [.28, .5, .72].forEach(y => { box(.025, .16, .82, midOak, 3.66, y, -.4, { cast: false }); box(.035, .025, .14, trim, 3.64, y, -.4); });
  cyl(.06, .05, .16, 10, ceramic, 3.88, .95, -.72);
  sphere(.1, leafMaple2, 3.88, 1.12, -.72, { sx: 1.1, sy: .8, seg: 8, cast: false });
  /* ---------- rebuilt bathroom ---------- */
  box(.03, 1.82, .73, bathTileMat, -4.11, .91, -2.565);
  box(.03, 1.82, .28, bathTileMat, -4.11, .91, -1.06);
  box(.03, .62, .98, bathTileMat, -4.11, .31, -1.7);
  box(.03, 1.82, 2.01, bathTileMat, -2.24, .91, -1.925);
  box(1.88, 1.82, .03, bathTileMat, -3.175, .91, -2.9);
  box(1.88, 1.82, .03, bathTileMat, -3.175, .91, -.95);
  /* deep soaking tub along the west wall */
  rbox(.86, .64, 1.54, .1, white, -3.62, .32, -2.06);
  plane(.68, 1.34, bathWater, -3.62, .645, -2.06, { rx: -M / 2, cast: false });
  box(.88, .05, .08, white, -3.62, .655, -2.81);
  box(.88, .05, .08, white, -3.62, .655, -1.31);
  box(.08, .05, 1.5, white, -4.04, .655, -2.06);
  box(.08, .05, 1.5, white, -3.2, .655, -2.06);
  rbox(.55, .025, .38, .02, linen2, -2.75, .025, -1.55);
  box(.78, .03, .22, deckWood, -3.6, .675, -1.75);
  cyl(.035, .03, .09, 8, glaze, -3.7, .735, -1.75);
  rbox(.22, .035, .14, .01, white, -3.38, .71, -1.75);
  /* shower corner with stool and bucket */
  cyl(.013, .013, .9, 8, metal, -2.62, 1.55, -2.87);
  cyl(.075, .075, .03, 12, metal, -2.62, 1.98, -2.8, { rx: .9 });
  cyl(.012, .012, .7, 6, metal, -2.68, 1.3, -2.84, { rz: .2 });
  box(.22, .06, .1, metal, -2.62, 1.05, -2.84);
  rbox(.36, .28, .3, .03, deckWood, -2.62, .16, -2.3);
  cyl(.14, .11, .16, 12, mat("#c9d3d2", { map: textures.plaster({ base: "#c9d3d2", rx: 1, ry: 1, seed: 45 }), roughness: .5 }), -2.32, .1, -2.12);
  cyl(.03, .035, .12, 8, glaze, -2.68, .36, -2.27);
  rbox(.26, .04, .2, .01, white, -2.52, .34, -2.28);
  cyl(.09, .09, .012, 12, steelDark, -2.9, .02, -1.95);
  /* timber vanity, basin, mirror and towel */
  box(.9, .7, .42, cabinetWood, -3.25, .36, -1.12);
  box(.95, .05, .46, stoneTop, -3.25, .735, -1.12);
  cyl(.2, .17, .12, 16, white, -3.25, .8, -1.12);
  cyl(.018, .018, .22, 8, metal, -3.25, .9, -1.0);
  cyl(.015, .015, .16, 8, metal, -3.25, 1.0, -1.08, { rx: M / 2 });
  box(.86, .98, .04, trim, -3.25, 1.65, -.985);
  plane(.76, .88, mirrorMat, -3.25, 1.65, -1.008, { ry: M });
  cyl(.012, .012, .6, 6, metal, -2.62, 1.32, -1.02, { rz: M / 2 });
  rbox(.3, .52, .035, .015, linen, -2.62, 1.02, -1.04);
  box(.5, .035, .18, deckWood, -3.92, 1.25, -.98);
  [0, 1, 2].forEach(i => cyl(.03, .035, .16, 8, i % 2 ? white : glaze, -4.06 + i * .12, 1.35, -.98));
  /* ---------- interior lights ---------- */
  const livingLight = light.point("#ffd39a", .78, -.35, 2.2, -.8, { distance: 8, decay: 1.35 });
  const kitchenLight = light.point("#ffe2bd", .55, 2.7, 2.15, 1.5, { distance: 6.5, decay: 1.35 });
  const diningLight = light.point("#ffd8a6", .48, -.75, 2.0, 1.95, { distance: 6, decay: 1.35 });
  const bathLight = light.point("#e6f2ff", .48, -3.15, 2.15, -1.65, { distance: 5.2, decay: 1.3 });
  /* soft dust motes drifting through the living-room light */
  let motes = null, moteBase = null, motePhase = null;
  if (!reduceMotion) {
    const N = 14, pos = new Float32Array(N * 3);
    moteBase = new Float32Array(N * 3); motePhase = new Float32Array(N);
    let seed = 0x0c7a3a11;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < N; i++) {
      const x = -1.9 + rnd() * 3.0, y = .55 + rnd() * 1.9, z = -2.4 + rnd() * 4.2;
      pos[i * 3] = moteBase[i * 3] = x;
      pos[i * 3 + 1] = moteBase[i * 3 + 1] = y;
      pos[i * 3 + 2] = moteBase[i * 3 + 2] = z;
      motePhase[i] = rnd() * Math.PI * 2;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    const moteTex = ctx.tex(32, 32, (g, w, h) => {
      const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      rg.addColorStop(0, "rgba(255,246,220,.95)");
      rg.addColorStop(.45, "rgba(255,238,198,.4)");
      rg.addColorStop(1, "rgba(255,238,198,0)");
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    }, { wrap: false });
    const pm = new T.PointsMaterial({ map: moteTex, color: 0xfff0cf, size: .04, sizeAttenuation: true, transparent: true, opacity: .44, depthWrite: false, blending: T.AdditiveBlending });
    motes = new T.Points(geo, pm);
    motes.frustumCulled = false;
    motes.renderOrder = 2;
    ctx.scene.add(motes);
  }
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    if (bathWater.map) {
      bathWater.map.offset.x = Math.sin(t * .22) * .02;
      bathWater.map.offset.y = (bathWater.map.offset.y + dt * .012) % 1;
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.m.rotation.z = s.rz + Math.sin(t * .85 + s.ph) * s.amp;
      s.m.rotation.x = s.rx + Math.cos(t * .68 + s.ph * .8) * s.amp * .6;
      s.m.position.y = s.y + Math.sin(t * .74 + s.ph * .5) * .008;
    }
    if (motes) {
      const arr = motes.geometry.attributes.position.array;
      for (let i = 0, n = motePhase.length; i < n; i++) {
        const ph = motePhase[i];
        arr[i * 3] = moteBase[i * 3] + Math.sin(t * .15 + ph) * .22;
        arr[i * 3 + 1] = moteBase[i * 3 + 1] + Math.sin(t * .21 + ph * 1.6) * .11;
        arr[i * 3 + 2] = moteBase[i * 3 + 2] + Math.cos(t * .13 + ph * .6) * .18;
      }
      motes.geometry.attributes.position.needsUpdate = true;
    }
  });
  return {
    fov: 61,
    shots: [
      { key: "Arrival", title: "A forest house at the edge of Okutama", text: "A cedar-clad two-story house at the edge of Okutama forest, with a timber deck, garden path and deep eaves above the trees.", eye: V(-3.4, 2.9, 13.6), look: V(.2, 2.2, 1.2), hold: 3.4 },
      { key: "Genkan", title: "Tile and cedar at the entrance", text: "The genkan has a tiled floor, slatted shoe cabinet and a sliding cedar door that opens from the garden path.", eye: V(-2.62, 1.62, 1.78), look: V(-3.45, .95, 2.62), hold: 3.0, travel: 5.4, via: [V(-3.0, 1.68, 6.4), V(-3.0, 1.63, 3.35), V(-2.95, 1.62, 2.45)] },
      { key: "Living", title: "Open living room with a forest window", text: "The living room faces the forest through a broad window, with a linen sofa, low table, armchair and a cast-iron wood stove.", eye: V(-1.58, 1.7, .78), look: V(.1, 1.0, -1.95), hold: 3.2, travel: 4.8, via: [V(-2.85, 1.62, 1.25), V(-2.02, 1.66, .72)] },
      { key: "Kitchen", title: "A new kitchen under the garden window", text: "The new kitchen has a pale counter under the garden window, a small island for prep and a full-height fridge beside the tatami room.", eye: V(1.82, 1.66, .82), look: V(3.15, 1.02, 2.35), hold: 3.1, travel: 4.4, via: [V(.7, 1.68, 1.15), V(1.42, 1.67, 1.25)] },
      { key: "Tatami", title: "Tatami room and paper screens", text: "A calm tatami room holds a low table, floor cushions and a scroll alcove, with paper screens and a window onto the trees.", eye: V(2.05, 1.62, -.22), look: V(3.05, .82, -1.95), hold: 3.1, travel: 4.2, via: [V(2.0, 1.66, .5), V(2.05, 1.64, .05)] },
      { key: "Bath", title: "Rebuilt bath with a soaking tub", text: "The rebuilt bath pairs a compact tiled room with a deep soaking tub, shower corner and timber vanity beside a frosted window.", eye: V(-2.82, 1.62, -1.66), look: V(-3.55, .78, -2.05), hold: 3.2, travel: 5.6, via: [V(2.05, 1.64, .45), V(1.45, 1.66, .86), V(.5, 1.68, 1.1), V(-1.7, 1.7, .95), V(-2.04, 1.67, .65), V(-2.55, 1.64, .15), V(-2.95, 1.62, -.35), V(-2.95, 1.62, -.92)] }
    ]
  };
};
