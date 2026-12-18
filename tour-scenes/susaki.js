/* Susaki, Kochi — invented 1934 tiled merchant townhouse (118 m², 4 rooms).
   Sample tour for the HomeBridge demo. All finishes, goods and tools are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["susaki"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky and light: soft, bright afternoon on a Kochi lane ---------- */
  sky("#89bbdb", "#d3e6e8", "#eff1df", { fog: "#d9e5e1", fogNear: 28, fogFar: 118 });
  light.hemi("#d9ecf7", "#6d6758", 0.56);
  light.dir("#fff0d0", 2.05, -8.5, 10.5, 10.5, { tx: 0, ty: .8, tz: .4, size: 15, map: 1024 });
  const lampLiving = light.point("#ffd8a4", 0.54, 1.4, 2.3, 1.8, { distance: 6.5, decay: 1.35 });
  const lampPassage = light.point("#ffd4a0", 0.35, -3.25, 2.2, 1.0, { distance: 5.5, decay: 1.4 });

  /* ---------- palette and surfaces ---------- */
  const extPlaster = mat("#f1e9d9", { map: textures.plaster({ base: "#f1e9d9", seed: 14, rx: 3, ry: 2 }), roughness: .92 });
  const intPlaster = mat("#eae0cd", { map: textures.plaster({ base: "#eae0cd", seed: 19, rx: 2, ry: 1 }), roughness: .93 });
  const timber = mat("#4b3828", { map: textures.wood({ base: "#4b3828", dark: "#2e2115", light: "#664c36", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const timberMid = mat("#74563b", { map: textures.wood({ base: "#74563b", dark: "#503a27", light: "#8f6d4c", planks: 6, rx: 2, ry: 2 }), roughness: .78 });
  const timberWarm = mat("#9a7250", { map: textures.wood({ base: "#9a7250", dark: "#765436", light: "#b58c65", planks: 7, rx: 3, ry: 2 }), roughness: .72 });
  const tileRoof = mat("#3d4850", { map: textures.tile({ photo: "kawara", base: "#3d4850", dark: "#232b31", light: "#66747f", rx: 6, ry: 2 }), roughness: .71 });
  const ridgeMat = mat("#2b3339", { map: textures.tile({ photo: "kawara", base: "#2b3339", dark: "#141a1e", light: "#3c4952", rx: 8, ry: 2 }), roughness: .58 });
  const stoneMat = mat("#8d897e", { map: textures.stone({ photo: "stonefloor", base: "#8d897e", dark: "#5f5d55", light: "#aba79c", rx: 2, ry: 2 }), roughness: .93 });
  const stoneDark = mat("#6f6d65", { map: textures.stone({ photo: "stonefloor", base: "#6f6d65", dark: "#484740", light: "#8a877d", rx: 2, ry: 2 }), roughness: .95 });
  const mossMat = mat("#677f4a", { map: textures.grass({ photo: "moss", base: "#677f4a", dark: "#496137", light: "#819a60", rx: 5, ry: 4 }), roughness: .97 });
  const mossRock = mat("#6f7a5a", { map: textures.gravel({ photo: "mossyrock", base: "#6f7a5a", dark: "#4b533d", light: "#8b9774", rx: 2, ry: 2 }), roughness: .95 });
  const barkMat = mat("#5a4634", { map: textures.wood({ photo: "bark", base: "#5a4634", dark: "#3a2c20", light: "#7a6149", rx: 2, ry: 2 }), roughness: .92 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f1e2", frame: "#4b3828" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .14, side: "double" });
  const glassMat = mat("#cfe1e6", { transparent: true, opacity: .28, roughness: .15, side: "double", depthWrite: false });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#ada679", dark: "#77734f", rx: 3, ry: 2 }), roughness: .94 });
  const white = mat("#f4f1e8", { map: textures.plaster({ base: "#f4f1e8", rx: 1, ry: 1 }), roughness: .5 });
  const steel = mat("#a4acaf", { map: textures.stone({ photo: "metal", base: "#a4acaf", dark: "#7d8588", light: "#c2c9cc", rx: 1, ry: 1 }), roughness: .34, metalness: .62 });
  const ironMat = mat("#34383a", { map: textures.stone({ photo: "metal", base: "#34383a", dark: "#1f2224", light: "#4b5155", rx: 1, ry: 1 }), roughness: .38, metalness: .6 });
  const darkMetal = mat("#252729", { map: textures.stone({ photo: "metal", base: "#252729", rx: 1, ry: 1 }), roughness: .34, metalness: .45 });
  const burnerMat = mat("#3c4044", { map: textures.stone({ photo: "metal", base: "#3c4044", rx: 1, ry: 1 }), roughness: .42, metalness: .5 });
  const kettleMat = mat("#b7bfc2", { map: textures.stone({ photo: "metal", base: "#b7bfc2", dark: "#8f979a", light: "#d3d9db", rx: 1, ry: 1 }), roughness: .3, metalness: .65 });
  const sinkInner = mat("#7d8689", { map: textures.stone({ photo: "metal", base: "#7d8689", rx: 1, ry: 1 }), roughness: .28, metalness: .55 });
  const ceramic = mat("#3d5148", { map: textures.stone({ photo: "stonefloor", base: "#3d5148", dark: "#2a3932", light: "#536b60", rx: 1, ry: 1 }), roughness: .35 });
  const indigo = mat("#2f4059", { map: textures.fabric({ base: "#2f4059", dark: "#1f2c3f", light: "#485f7c", rx: 2, ry: 3 }), roughness: .93 });
  const rust = mat("#a4503f", { map: textures.fabric({ base: "#a4503f", dark: "#7b3a2e", light: "#bf6653", rx: 2, ry: 3 }), roughness: .86 });
  const leafGreen = mat("#54764d", { map: textures.grass({ photo: "leaves", base: "#54764d", dark: "#3d5a38", light: "#6f9366", rx: 2, ry: 2 }), roughness: .95 });
  const leafDark = mat("#3f5f3d", { map: textures.grass({ photo: "leaves", base: "#3f5f3d", dark: "#2e472d", light: "#577a54", rx: 2, ry: 2 }), roughness: .95 });
  const mapleLeaf = mat("#b8542f", { map: textures.grass({ base: "#e7c6ac", dark: "#c99a78", light: "#fff0e2", rx: 2, ry: 2 }), roughness: .92 });
  const mapleGold = mat("#c9842f", { map: textures.grass({ base: "#eed2a6", dark: "#d2ab74", light: "#fff3da", rx: 2, ry: 2 }), roughness: .92 });
  const woodDark = mat("#2c2b29", { map: textures.wood({ base: "#2c2b29", dark: "#1a1918", light: "#403e3b", planks: 3, rx: 1, ry: 1 }), roughness: .85 });
  const wireMat = mat("#3a3c3e", { map: textures.stone({ photo: "metal", base: "#3a3c3e", rx: 1, ry: 1 }), roughness: .6, metalness: .5 });
  const lampPaper = mat("#f3ead2", { map: textures.plaster({ photo: "paper", base: "#f3ead2", rx: 1, ry: 1 }), roughness: .7, emissive: "#ffe6b8", emissiveIntensity: .35, side: "double" });
  const cabinetMat = mat("#d9cfb9", { map: textures.wood({ photo: "plank", base: "#d9cfb9", dark: "#b3a78f", light: "#ebe2ce", planks: 2, rx: 2, ry: 1 }), roughness: .62 });
  const bambooMat = mat("#7e8b5a", { map: textures.wood({ photo: "bamboo", base: "#7e8b5a", dark: "#5d6a41", light: "#9aa874", rx: 1, ry: 2 }), roughness: .8 });
  const paperGlow = basic("#ffdca6", { transparent: true, opacity: .88, depthWrite: false, side: "double" });

  const earthMat = mat("#9b8a70", { map: textures.stone({ photo: "stonefloor", base: "#9b8a70", dark: "#6e604d", light: "#b7a58a", rx: 4, ry: 4 }), roughness: .95 });
  const laneMat = mat("#868a8c", { map: textures.stone({ photo: "stonefloor", base: "#868a8c", dark: "#5d6163", light: "#a3a8aa", rx: 10, ry: 3 }), roughness: .93 });
  const tileFloorMat = mat("#d7cfbb", { map: textures.stone({ photo: "stonefloor", base: "#d7cfbb", dark: "#ada38d", light: "#ece5d3", rx: 4, ry: 3 }), roughness: .55 });
  const norenTex = tex(128, 96, (g, w, h) => {
    g.fillStyle = "#2e3f59"; g.fillRect(0, 0, w, h);
    g.lineWidth = 4; g.strokeStyle = "rgba(240,236,220,.88)";
    g.beginPath(); g.arc(w * .5, h * .38, 15, 0, 7); g.stroke();
    g.fillStyle = "rgba(240,236,220,.88)";
    g.fillRect(w * .5 - 2, h * .38, 4, 26);
    g.fillRect(w * .26, h * .72, w * .48, 4);
    g.fillRect(w * .18, h * .84, w * .64, 3);
    g.fillStyle = "rgba(180,72,54,.9)"; g.fillRect(w * .82, h * .14, 9, 9);
  }, { rx: 1, ry: 1, wrap: false });
  const norenMat = mat("#ffffff", { map: norenTex, roughness: .94, side: "double" });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || intPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { receive: true }); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || intPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { receive: true }); }

  /* ---------- lane, gutter, far ground and trees ---------- */
  plane(42, 38, mat("#7e8c60", { map: textures.grass({ photo: "grass", base: "#7e8c60", dark: "#62724b", light: "#99a879", rx: 12, ry: 12 }), roughness: .96 }), 0, -0.03, -4, { rx: -M / 2, cast: false });
  plane(42, 7.4, laneMat, 0, 0.006, 7.9, { rx: -M / 2, cast: false });
  box(42, .08, .34, stoneMat, 0, .045, 4.34, { cast: false });
  for (let i = -10; i <= 10; i++) box(.28, .02, .22, stoneDark, i * 1.9, .092, 4.34, { cast: false });
  box(42, .012, .08, mat("#d8d5cc", { map: textures.plaster({ base: "#d8d5cc", rx: 1, ry: 1 }), roughness: .85 }), 0, .02, 9.4, { cast: false });
  sphere(23, mat("#5c7c5a", { map: textures.grass({ photo: "leaves", base: "#5c7c5a", dark: "#45604a", light: "#74946f", rx: 4, ry: 4 }), roughness: .97 }), -24, 4, -36, { sx: 1.35, sy: .38, sz: .8, seg: 20, cast: false, receive: false });
  sphere(26, mat("#557552", { map: textures.grass({ photo: "leaves", base: "#557552", dark: "#3f5c3d", light: "#6e906b", rx: 4, ry: 4 }), roughness: .97 }), 12, 5, -42, { sx: 1.4, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(19, mat("#638261", { map: textures.grass({ photo: "leaves", base: "#638261", dark: "#4a6649", light: "#7e9c7c", rx: 4, ry: 4 }), roughness: .97 }), 34, 3.5, -30, { sx: 1.2, sy: .36, sz: .75, seg: 20, cast: false, receive: false });
  function tree(x, z, h, tone, leaf) {
    cyl(.1, .15, h * .46, 7, barkMat, x, h * .23, z, { cast: false, receive: false });
    const m = leaf === "maple" ? mapleLeaf : (tone % 2 ? leafGreen : leafDark);
    for (let k = 0; k < 4; k++) {
      sphere(h * (.19 - k * .025), m, x + (k % 2 ? .22 : -.18), h * (.55 + k * .13), z + ((k % 3) - 1) * .18, { sx: 1.1, sy: .82, sz: 1.0, seg: 9, cast: false, receive: false });
    }
  }
  [[-18, -9, 5.2, 0], [-15, -22, 6.0, 1], [9, -24, 5.6, 0], [16, -14, 5.0, 2], [22, -22, 6.2, 1], [-15, 12, 4.6, 2], [15, 13, 4.8, 0]].forEach(([x, z, h, t]) => tree(x, z, h, t));

  /* ---------- neighbour houses along the quiet shopping lane ---------- */
  function neighbour(cx, w, d, h, bodyHex, roofHex, seed) {
    const body = mat(bodyHex, { map: textures.plaster({ base: bodyHex, seed, rx: 2, ry: 1 }), roughness: .92 });
    const roof = mat(roofHex, { map: textures.tile({ photo: "kawara", base: roofHex, dark: "#2b2d2e", light: "#646d71", rx: 5, ry: 2 }), roughness: .72 });
    const zf = 3.55;
    box(w, h, d, body, cx, h / 2, zf - d / 2, { receive: true });
    box(w + .5, .14, 2.9, roof, cx, h + .34, zf - d / 2 + 1.15, { rx: .36 });
    box(w + .5, .14, 2.9, roof, cx, h + .34, zf - d / 2 - 1.15, { rx: -.36 });
    box(w + .65, .18, .32, ridgeMat, cx, h + 1.03, zf - d / 2);
    box(w + .55, .1, .95, roof, cx, 2.82, zf + .35, { rx: .23 });
    box(w * .66, .72, .08, extPlaster, cx, .52, zf + .02);
    plane(w * .62, 1.15, glassMat, cx, 1.5, zf + .04, { cast: false });
    for (let i = 0; i < 9; i++) box(.05, 1.72, .06, timber, cx - w * .41 + i * (w * .82 / 8), 1.22, zf + .1, { cast: false });
    box(w * .8, .14, .16, timber, cx, 2.72, zf + .06);
    for (const dx of [-w * .22, w * .22]) {
      box(w * .26, .82, .06, woodDark, cx + dx, 3.72, zf + .01, { cast: false });
      box(w * .31, .09, .12, timber, cx + dx, 4.16, zf + .06);
      for (let k = -2; k <= 2; k++) box(.045, .8, .07, extPlaster, cx + dx + k * .11, 3.72, zf + .06, { cast: false });
    }
  }
  neighbour(-11.4, 7.6, 7.0, 4.5, "#e7decb", "#4a5058", 31);
  neighbour(9.3, 7.2, 7.2, 4.8, "#ebe2cf", "#54504a", 37);
  box(8.0, 4.3, 6.0, mat("#ded5c2", { map: textures.plaster({ base: "#ded5c2", rx: 2, ry: 1, seed: 43 }), roughness: .93 }), 20.5, 2.15, 1.0);
  box(9.0, .22, 7.0, tileRoof, 20.5, 4.62, 1.0);
  box(7.0, 4.4, 6.0, mat("#e8e0cf", { map: textures.plaster({ base: "#e8e0cf", rx: 2, ry: 1, seed: 47 }), roughness: .93 }), -21.0, 2.2, 1.0);
  box(8.0, .22, 7.0, tileRoof, -21.0, 4.72, 1.0);

  /* utility pole, wires and street pots */
  cyl(.1, .13, 7.2, 8, timber, 6.9, 3.6, 5.0, { cast: false });
  box(1.35, .08, .08, timber, 6.9, 6.1, 5.0, { cast: false });
  box(.06, .06, 11.0, wireMat, 6.9, 6.05, 10.4, { cast: false });
  [-0.5, 0.5].forEach(dx => cyl(.035, .045, .12, 6, white, 6.9 + dx, 6.2, 5.0, { cast: false }));
  cyl(.21, .17, .42, 10, ceramic, -4.9, .21, 4.85);
  sphere(.34, leafDark, -4.9, .86, 4.85, { sy: 1.05, seg: 9, cast: false });
  sphere(.24, leafGreen, -4.62, .72, 4.9, { sy: .9, seg: 8, cast: false });
  cyl(.2, .16, .38, 10, ceramic, 4.95, .19, 4.86);
  sphere(.3, leafGreen, 4.95, .72, 4.86, { sy: 1.1, seg: 9, cast: false });
  box(1.45, .07, .42, timberMid, 1.5, .44, 4.68);
  box(.08, .44, .38, timber, .86, .22, 4.68);
  box(.08, .44, .38, timber, 2.14, .22, 4.68);

  /* ---------- merchant house shell: front z=3.65, back z=-4.2, x=-4.2..4.2 ---------- */
  const FZ = 3.65, BZ = -4.2, LX = -4.2, RX = 4.2, WH = 2.7, UH = 5.0;
  box(8.7, .2, .34, stoneMat, 0, .1, FZ + .02);
  box(1.25, .11, .3, stoneMat, -3.25, .065, FZ + .36, { cast: false });
  wallZ(0, FZ, LX, .15, UH, .14, extPlaster);
  wallZ(BZ, 0, LX, .15, 3.0, .14, extPlaster);
  wallZ(0, FZ, RX, .15, UH, .14, extPlaster);
  wallX(LX, -3.78, FZ, .15, WH, .14, extPlaster);
  wallX(-2.72, -2.5, FZ, .15, WH, .14, extPlaster);
  wallX(-3.78, -2.72, FZ, 2.52, WH, .14, intPlaster);
  [-3.78, -2.72].forEach(x => box(.13, 2.52, .18, timber, x, 1.44, FZ + .03));
  [LX + .08, -2.58, 0.62, RX - .08].forEach(x => box(.15, 2.58, .22, timber, x, 1.44, FZ + .03));
  /* timber shopfront: plaster base, sill, shoji back, lattice bars, glass, transom */
  box(6.45, .62, .16, intPlaster, .68, .47, FZ);
  box(6.52, .09, .26, timber, .68, .82, FZ + .02);
  plane(6.45, 1.52, glassMat, .68, 1.62, FZ - .03, { cast: false });
  plane(6.35, 1.32, mat("#5b4c3b", { map: textures.shoji({ cols: 9, rows: 3, paper: "#d9ceb7", frame: "#4b3828" }), roughness: .95, emissive: "#ffe8be", emissiveIntensity: .07, side: "double" }), .68, 1.62, FZ - .085, { ry: M });
  for (let i = 0; i < 23; i++) box(.052, 1.58, .075, timber, -2.34 + i * .275, 1.62, FZ + .06);
  [.98, 1.62, 2.26].forEach(y => box(6.4, .055, .075, timber, .68, y, FZ + .06));
  box(6.5, .2, .2, timber, .68, 2.42, FZ + .02);
  box(6.5, .2, .2, timber, .68, 2.62, FZ + .02);
  wallX(-2.5, 4.2, FZ, 2.52, WH, .14, intPlaster);
  /* upper floor facade, beams and mushiko windows */
  box(8.4, 2.3, .14, extPlaster, 0, 3.85, FZ - .07);
  [LX + .1, -2.55, -0.45, .55, 2.15, RX - .1].forEach(x => box(.14, 2.32, .18, timber, x, 3.85, FZ + .01));
  [2.76, 4.94].forEach(y => box(8.42, .16, .2, timber, 0, y, FZ + .01));
  box(8.42, .1, .16, timber, 0, 3.44, FZ + .01);
  for (const wx of [-1.5, 2.35]) {
    box(1.9, 1.06, .08, woodDark, wx, 3.9, FZ + .005, { cast: false });
    box(2.02, .1, .18, timber, wx, 4.47, FZ + .04);
    box(2.02, .1, .18, timber, wx, 3.33, FZ + .04);
    box(.1, 1.2, .18, timber, wx - 1.0, 3.9, FZ + .04);
    box(.1, 1.2, .18, timber, wx + 1.0, 3.9, FZ + .04);
    for (let k = -3; k <= 3; k++) box(.065, 1.0, .1, extPlaster, wx + k * .24, 3.9, FZ + .06, { cast: false });
  }
  /* pent roof over shopfront with brackets, rafters, fascia, gutter and downpipes */
  box(9.05, .1, 1.28, tileRoof, 0, 2.99, 4.13, { rx: .235 });
  box(9.05, .13, .08, timber, 0, 2.84, 4.74);
  [-3.6, -1.8, 0, 1.8, 3.6].forEach(x => box(.11, .2, .5, timber, x, 2.83, 3.85));
  for (let i = 0; i < 9; i++) box(.075, .075, .72, timber, -4.0 + i * 1.0, 2.88, 4.24, { rx: .235, cast: false });
  box(9.12, .07, .1, steel, 0, 2.77, 4.78, { cast: false });
  [-4.42, 4.42].forEach(x => {
    cyl(.045, .045, 2.74, 8, steel, x, 1.38, 4.7, { cast: false });
    box(.1, .08, .14, steel, x, 2.74, 4.7, { cast: false });
  });
  /* main front-block gabled roof with eave rafters */
  box(9.55, .14, 2.86, tileRoof, 0, 5.52, 3.06, { rx: .385, cast: true });
  box(9.55, .14, 2.86, tileRoof, 0, 5.55, 0.5, { rx: -.37, cast: true });
  for (let i = 0; i < 13; i++) box(.075, .1, .52, timber, -4.5 + i * .75, 4.92, 4.28, { cast: false });
  box(9.6, .2, .34, ridgeMat, 0, 6.08, 1.78);
  for (const gx of [-4.72, 4.72]) {
    sphere(.17, ridgeMat, gx, 6.16, 1.78, { seg: 8, cast: false });
    cyl(.07, .11, .5, 8, ridgeMat, gx, 6.34, 1.78, { rz: gx > 0 ? -.35 : .35, cast: false });
  }
  box(9.56, .12, .2, timber, 0, 5.02, 4.43);
  /* upper rear wall of the front block */
  box(8.4, 2.3, .14, extPlaster, 0, 3.85, 0.02);

  /* ---------- rear wing shell and courtyard boundary ---------- */
  wallZ(BZ, 0.1, RX, 0.0, 2.25, .26, extPlaster);
  box(.38, .12, 4.45, tileRoof, RX, 2.32, -2.05);
  wallX(0.0, 1.12, BZ, 0.0, 2.25, .26, extPlaster);
  wallX(2.38, 4.2, BZ, 0.0, 2.25, .26, extPlaster);
  box(1.5, .14, .38, tileRoof, .56, 2.33, BZ);
  box(1.72, .14, .38, tileRoof, 3.15, 2.33, BZ);
  box(1.3, 2.0, .1, timber, 1.75, 1.02, BZ + .02);
  for (let i = 0; i < 5; i++) box(.06, 1.85, .13, timberMid, 1.25 + i * .25, 1.01, BZ + .07, { cast: false });
  box(1.55, .12, .22, timber, 1.75, 2.12, BZ + .04);
  wallX(LX, -3.78, BZ, .15, 2.95, .14, extPlaster);
  wallX(-2.72, -0.3, BZ, .15, 2.95, .14, extPlaster);
  box(1.06, 2.2, .06, timber, -3.25, 1.2, BZ + .07);
  /* rear wing east wall facing the courtyard: kitchen window and high bath window */
  const EW = -0.3;
  wallZ(BZ, -2.05, EW, .15, 2.95, .14, extPlaster);
  wallZ(-1.0, 0.05, EW, .15, 2.95, .14, extPlaster);
  wallZ(-2.05, -1.0, EW, .15, 1.02, .14, extPlaster);
  wallZ(-2.05, -1.0, EW, 2.05, 2.95, .14, extPlaster);
  wallZ(-4.05, -2.95, EW, .15, 1.42, .14, extPlaster);
  wallZ(-4.05, -2.95, EW, 2.05, 2.95, .14, extPlaster);
  wallZ(-2.95, -2.05, EW, .15, 2.95, .14, extPlaster);
  plane(1.0, 1.0, glassMat, EW + .085, 1.54, -1.52, { ry: M / 2, cast: false });
  box(.08, 1.1, .08, timber, EW + .1, 1.54, -2.05);
  box(.08, 1.1, .08, timber, EW + .1, 1.54, -1.0);
  box(.08, .08, 1.1, timber, EW + .1, 2.06, -1.52);
  box(.08, .08, 1.1, timber, EW + .1, 1.03, -1.52);
  box(.16, .05, 1.16, timberWarm, EW + .15, 1.0, -1.52, { cast: false });
  plane(.8, .55, glassMat, EW + .085, 1.74, -3.5, { ry: M / 2, cast: false });
  box(.07, .06, .94, timber, EW + .1, 2.03, -3.5, { cast: false });
  box(.07, .06, .94, timber, EW + .1, 1.45, -3.5, { cast: false });
  box(.07, .6, .06, timber, EW + .1, 1.74, -3.93, { cast: false });
  box(.07, .6, .06, timber, EW + .1, 1.74, -3.07, { cast: false });
  box(4.5, .13, 4.75, tileRoof, -2.32, 3.25, -2.16, { rx: -.12, cast: true });
  box(4.56, .12, .18, timber, -2.32, 2.74, -4.52);
  box(4.5, .16, .3, ridgeMat, -2.32, 3.58, -0.05);
  box(4.4, .06, .08, steel, -2.32, 2.62, -4.56, { cast: false });
  cyl(.04, .04, 2.5, 8, steel, -4.42, 1.32, -4.56, { cast: false });
  box(.1, .06, .12, steel, -4.42, 2.58, -4.5, { cast: false });

  /* ---------- floors ---------- */
  box(1.4, .04, 7.57, earthMat, -3.22, .02, -0.285, { cast: false });
  [[-3.22, 3.1, .62, .46], [-3.16, 2.3, .7, .48], [-3.25, 1.45, .6, .42], [-3.18, .6, .72, .5], [-3.24, -.25, .64, .46], [-3.15, -1.1, .7, .48], [-3.22, -1.95, .58, .44], [-3.18, -2.8, .72, .5], [-3.25, -3.65, .62, .44]].forEach(([x, z, w, d]) => box(w, .045, d, stoneMat, x, .042, z, { cast: false, ry: ((z * 3) % 5) * .08 }));
  box(6.5, .13, 3.4, timberMid, .75, .06, 1.8, { receive: true });
  plane(6.42, 3.32, tatamiMat, .75, .13, 1.8, { rx: -M / 2, cast: false });
  box(6.52, .045, .12, timber, .75, .115, 3.52);
  box(2.08, .05, 2.26, tileFloorMat, -1.45, .03, -1.06, { cast: false });
  plane(2.02, 2.2, tileFloorMat, -1.45, .06, -1.06, { rx: -M / 2, cast: false });
  box(2.08, .05, 1.88, tileFloorMat, -1.45, .03, -3.16, { cast: false });
  plane(2.02, 1.84, tileFloorMat, -1.45, .06, -3.16, { rx: -M / 2, cast: false });

  /* ---------- ceilings and beams ---------- */
  const ceilingMat = mat("#8c6c4d", { map: textures.wood({ base: "#8c6c4d", dark: "#674d35", light: "#a88662", planks: 8, rx: 5, ry: 4 }), roughness: .84 });
  box(8.4, .11, 3.56, ceilingMat, 0, 2.76, 1.82, { receive: false });
  box(3.92, .11, 4.26, ceilingMat, -2.25, 2.71, -2.06, { receive: false });
  [-1.6, -0.25, 1.1, 2.45].forEach(x => box(.15, .18, 3.4, timber, x, 2.62, 1.82, { cast: false }));
  [0.5, 1.9].forEach(z => box(8.3, .17, .16, timber, 0, 2.61, z, { cast: false }));

  /* ---------- interior partitions with doorways ---------- */
  wallZ(0.1, 0.85, -2.5, .15, WH, .12, intPlaster);
  wallZ(2.05, FZ - .1, -2.5, .15, WH, .12, intPlaster);
  box(.12, .55, 1.2, intPlaster, -2.5, 2.42, 1.45);
  box(.16, .1, 1.3, timber, -2.5, 2.14, 1.45);
  wallZ(-2.2, -1.9, -2.5, .15, WH, .12, intPlaster);
  wallZ(-1.0, 0.1, -2.5, .15, WH, .12, intPlaster);
  box(.12, .55, .9, intPlaster, -2.5, 2.42, -1.45);
  wallZ(BZ + .1, -3.55, -2.5, .15, WH, .12, intPlaster);
  wallZ(-2.75, -2.2, -2.5, .15, WH, .12, intPlaster);
  box(.12, .55, .8, intPlaster, -2.5, 2.42, -3.15);
  wallX(-2.5, -1.9, 0.1, .15, WH, .12, intPlaster);
  wallX(-0.9, -0.4, 0.1, .15, WH, .12, intPlaster);
  box(1.0, .55, .12, intPlaster, -1.4, 2.42, 0.1);
  box(1.05, .09, .17, timber, -1.4, 2.14, 0.1);
  wallX(-2.5, -1.3, -2.2, .15, WH, .12, intPlaster);
  wallX(-0.55, -0.4, -2.2, .15, WH, .12, intPlaster);
  box(.75, .55, .12, intPlaster, -0.93, 2.42, -2.2);
  box(.8, .09, .17, timber, -0.93, 2.14, -2.2);
  /* living room wall to the courtyard: shoji screens open in the middle */
  wallX(-0.4, 0.55, 0.06, .13, WH, .14, intPlaster);
  wallX(3.45, 4.0, 0.06, .13, WH, .14, intPlaster);
  box(2.9, .35, .14, intPlaster, 2.0, 2.52, 0.06);
  box(.16, 2.35, .2, timber, 0.55, 1.3, 0.06);
  box(.16, 2.35, .2, timber, 3.45, 1.3, 0.06);
  box(2.9, .07, .22, timber, 2.0, 2.32, 0.06);
  box(2.9, .06, .2, timber, 2.0, .16, 0.06);
  plane(.58, 2.14, shojiMat, 0.86, 1.26, 0.02, { cast: false });
  plane(.58, 2.14, shojiMat, 1.02, 1.26, -0.06, { cast: false });
  plane(.58, 2.14, shojiMat, 3.14, 1.26, 0.02, { cast: false });
  plane(.58, 2.14, shojiMat, 2.98, 1.26, -0.06, { cast: false });
  box(.045, 2.16, .065, timber, 0.58, 1.26, 0.05);
  box(.045, 2.16, .065, timber, 1.14, 1.26, 0.05);
  box(.045, 2.16, .065, timber, 2.86, 1.26, 0.05);
  box(.045, 2.16, .065, timber, 3.42, 1.26, 0.05);
  /* sliding shoji doors along the passage wall (on the passage-side tracks) */
  plane(.62, 2.0, shojiMat, -2.572, 1.17, 1.16, { ry: -M / 2, cast: false });
  plane(.62, 2.0, shojiMat, -2.592, 1.17, 1.74, { ry: -M / 2, cast: false });
  box(.045, 2.04, .05, timber, -2.57, 1.17, 0.8225);
  box(.045, 2.04, .05, timber, -2.57, 1.17, 2.0775);
  box(.02, .08, .05, timberWarm, -2.602, 1.22, 1.38);
  box(.02, .08, .05, timberWarm, -2.602, 1.22, 1.5);

  /* ---------- shopfront and passage details ---------- */
  const norenPanels = [];
  [-3.55, -3.25, -2.95].forEach((x, i) => {
    const p = plane(.3, .62, norenMat, x, 2.28, FZ + .1, { cast: false });
    p.userData = { ph: i * .8 };
    norenPanels.push(p);
  });
  box(1.05, .05, .06, timber, -3.25, 2.61, FZ + .12);
  /* paper lantern beside the door */
  cyl(.13, .13, .32, 12, basic("#fff0c9", { transparent: true, opacity: .9, depthWrite: false }), -2.42, 2.15, FZ + .28, { cast: false });
  cyl(.15, .15, .04, 12, timber, -2.42, 2.33, FZ + .28, { cast: false });
  cyl(.15, .15, .04, 12, timber, -2.42, 1.97, FZ + .28, { cast: false });
  cyl(.015, .015, .3, 6, timber, -2.42, 2.49, FZ + .28, { cast: false });
  /* passage wall shelves with cloth bundles and ceramics */
  box(.32, .05, 1.85, timberWarm, -4.02, 1.28, 2.35);
  box(.32, .05, 1.85, timberWarm, -4.02, 1.78, 2.35);
  box(.08, .12, 1.85, timber, -4.04, 1.21, 2.35);
  box(.08, .12, 1.85, timber, -4.05, 1.71, 2.35);
  [1.55, 1.9, 2.3, 2.7, 3.05].forEach((z, i) => {
    if (i % 2 === 0) rbox(.22, .26, .42, .04, i === 0 ? indigo : rust, -4.0, 1.43, z);
    else cyl(.1, .13, .28, 12, ceramic, -4.0, 1.44, z);
  });
  [1.7, 2.2, 2.65, 3.05].forEach((z, i) => cyl(.11 + (i % 2) * .03, .13, .3, 12, i % 2 ? white : ceramic, -4.0, 1.96, z));
  /* umbrella stand and geta by the entrance */
  cyl(.16, .18, .72, 12, timber, -3.82, .38, 3.22);
  cyl(.025, .03, 1.02, 6, timberMid, -3.85, .82, 3.22, { rz: .08 });
  cyl(.025, .03, .98, 6, indigo, -3.74, .8, 3.18, { rz: -.06 });
  box(.1, .05, .24, timberWarm, -3.42, .065, 3.0, { ry: .1 });
  box(.1, .05, .24, timberWarm, -3.32, .065, 2.84, { ry: -.12 });
  /* hanging paper lamps with warm light */
  function hangLamp(x, y, z, drop) {
    cyl(.012, .012, drop, 6, timber, x, y + drop / 2 + .12, z, { cast: false });
    cyl(.09, .24, .22, 12, lampPaper, x, y, z, { cast: false });
    sphere(.055, basic("#fff2d2"), x, y - .04, z, { seg: 8, cast: false });
  }
  hangLamp(-3.25, 2.05, 1.0, .38);
  hangLamp(-3.25, 2.05, -2.3, .38);
  hangLamp(1.35, 2.02, 1.8, .44);

  /* ---------- tatami living room ---------- */
  rbox(1.05, .07, .72, .022, timberWarm, .2, .46, 1.55);
  [[-.43, -.27], [.43, -.27], [-.43, .27], [.43, .27]].forEach(([dx, dz]) => rbox(.07, .3, .07, .012, timber, .2 + dx, .28, 1.55 + dz));
  box(.86, .05, .04, timber, .2, .4, 1.28, { cast: false });
  box(.86, .05, .04, timber, .2, .4, 1.82, { cast: false });
  box(.04, .05, .46, timber, -.23, .4, 1.55, { cast: false });
  box(.04, .05, .46, timber, .63, .4, 1.55, { cast: false });
  box(.5, .025, .32, mat("#3c3a33", { map: textures.wood({ photo: "lacquer", base: "#3c3a33", dark: "#1f1e1a", light: "#55524a", rx: 1, ry: 1 }), roughness: .5 }), .12, .512, 1.5);
  sphere(.09, ironMat, .03, .59, 1.5, { sy: .85, seg: 12 });
  cyl(.025, .035, .13, 8, ironMat, .03, .69, 1.5);
  cyl(.045, .035, .07, 10, ceramic, .22, .56, 1.44);
  cyl(.045, .035, .07, 10, white, .32, .56, 1.56);
  cyl(.045, .035, .07, 10, ceramic, .1, .56, 1.58);
  rbox(.6, .09, .6, .08, indigo, -.06, .18, .92, { ry: .08 });
  rbox(.6, .09, .6, .08, rust, .52, .18, 2.08, { ry: -.12 });
  rbox(.54, .08, .54, .07, mat("#b58d55", { map: textures.fabric({ base: "#b58d55", dark: "#8c6b3d", light: "#cfa86f", rx: 2, ry: 2 }), roughness: .92 }), -.68, .18, 1.85, { ry: .2 });
  /* tansu chest against the right wall */
  rbox(.52, .96, 1.42, .025, timber, 3.6, .66, 1.95);
  box(.06, 1.0, 1.46, timberMid, 3.33, .66, 1.95);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const yy = .34 + r * .3, zz = 1.62 + c * .66;
    rbox(.04, .24, .58, .008, timberWarm, 3.29, yy, zz);
    box(.045, .035, .12, steel, 3.25, yy, zz);
  }
  cyl(.13, .11, .16, 12, ceramic, 3.58, 1.22, 2.47);
  sphere(.19, leafDark, 3.58, 1.42, 2.47, { sy: .9, seg: 8, cast: false });
  /* hanging scroll on the passage-side wall */
  const scrollTex = tex(96, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, "#f3ead6"); gr.addColorStop(.55, "#e8dcc2"); gr.addColorStop(1, "#d9c9a9");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 3 ? "rgba(120,100,70,.07)" : "rgba(255,250,238,.09)"; g.fillRect((i * 29) % w, (i * 47) % h, 1 + (i % 2), 5 + (i % 7)); }
    g.strokeStyle = "#8f8778"; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "rgba(62,74,84,.18)"; g.beginPath(); g.moveTo(10, h * .58); g.quadraticCurveTo(w * .3, h * .34, w * .52, h * .52); g.quadraticCurveTo(w * .72, h * .66, w - 10, h * .44); g.lineTo(w - 10, h * .68); g.quadraticCurveTo(w * .5, h * .78, 10, h * .7); g.closePath(); g.fill();
    g.fillStyle = "rgba(38,44,48,.5)"; g.beginPath(); g.moveTo(10, h * .68); g.quadraticCurveTo(w * .32, h * .5, w * .58, h * .64); g.quadraticCurveTo(w * .8, h * .72, w - 10, h * .58); g.lineTo(w - 10, h * .74); g.lineTo(10, h * .76); g.closePath(); g.fill();
    g.strokeStyle = "rgba(40,40,38,.75)"; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(w * .2, h * .3); g.quadraticCurveTo(w * .42, h * .22, w * .52, h * .32); g.stroke();
    g.fillStyle = "#a94333"; g.fillRect(w * .74, h * .82, 9, 9);
    g.fillStyle = "rgba(240,230,210,.8)"; g.fillRect(w * .75, h * .82 + 2, 2, 5); g.fillRect(w * .78, h * .82 + 2, 2, 5);
  }, { rx: 1, ry: 1, wrap: false });
  plane(.5, 1.18, basic("#efe5cf", { map: scrollTex }), -2.43, 1.55, 2.74, { ry: M / 2 });
  cyl(.04, .05, .07, 8, timber, -2.43, 2.2, 2.74, { rx: M / 2, cast: false });
  cyl(.025, .025, .56, 8, timber, -2.43, .952, 2.74, { rx: M / 2, cast: false });
  /* flower vase on the tansu */
  box(.22, .07, .22, timber, 3.68, .17, 3.15);
  cyl(.06, .08, .3, 10, ceramic, 3.68, .35, 3.15);
  [[.35, .18, .08], [.42, .3, -.1], [.3, .38, .04]].forEach(([dy, hh, dx]) => cyl(.012, .016, hh, 6, timber, 3.68 + dx * .5, .48 + dy, 3.15 + dx, { rz: dx, cast: false }));

  /* ---------- renewed galley kitchen ---------- */
  rbox(1.78, .78, .56, .03, cabinetMat, -1.42, .46, -1.84);
  box(1.74, .1, .48, timber, -1.42, .125, -1.87, { cast: false });
  rbox(1.86, .06, .66, .02, timberWarm, -1.42, .87, -1.84);
  box(1.86, .05, .05, timber, -1.42, .9, -1.52);
  /* doors and handles on base cabinets */
  for (let i = 0; i < 3; i++) rbox(.54, .66, .035, .012, cabinetMat, -2.02 + i * .6, .46, -1.545);
  [0, 1, 2].forEach(i => box(.14, .025, .04, steel, -2.02 + i * .6, .46, -1.523));
  /* steel sink with rim and recessed basin, tap, cutting board, stove and kettle */
  box(.57, .03, .05, steel, -1.88, .915, -2.02);
  box(.57, .03, .05, steel, -1.88, .915, -1.66);
  box(.05, .03, .31, steel, -2.14, .915, -1.84);
  box(.05, .03, .31, steel, -1.62, .915, -1.84);
  box(.44, .02, .33, sinkInner, -1.88, .895, -1.84, { cast: false });
  cyl(.022, .022, .3, 8, steel, -1.88, 1.06, -2.02);
  cyl(.022, .022, .22, 8, steel, -1.88, 1.2, -1.93, { rx: M / 2 });
  box(.38, .028, .26, timberWarm, -1.24, .916, -1.82, { ry: .06 });
  box(.5, .022, .42, darkMetal, -.74, .91, -1.84);
  cyl(.12, .12, .012, 16, burnerMat, -.8, .927, -1.84);
  cyl(.1, .1, .012, 16, burnerMat, -.62, .927, -1.84);
  const kettle = sphere(.11, kettleMat, -.8, 1.02, -1.84, { sy: .72, seg: 12 });
  cyl(.025, .04, .1, 8, kettleMat, -.8, 1.11, -1.84);
  cyl(.018, .018, .16, 6, timber, -.64, 1.0, -1.84, { rz: 1.05 });
  cyl(.12, .1, .12, 12, white, -1.24, .99, -1.82);
  /* shelf with crockery and a rail of utensils */
  box(1.72, .05, .28, timberWarm, -1.45, 1.55, -2.02);
  box(.05, .16, .24, timber, -2.28, 1.46, -2.02);
  box(.05, .16, .24, timber, -0.62, 1.46, -2.02);
  [-2.12, -1.82, -1.52, -1.18, -.88].forEach((x, i) => {
    if (i % 2 === 0) { const hh = .16 + (i % 3) * .04; cyl(.085, .075, hh, 12, i === 0 ? ceramic : white, x, 1.575 + hh / 2, -2.0); }
    else rbox(.16, .18, .2, .03, i === 3 ? rust : indigo, x, 1.665, -2.0);
  });
  box(1.2, .025, .025, steel, -1.4, 1.19, -2.08);
  [-1.85, -1.55, -1.25, -.95].forEach((x, i) => {
    cyl(.02, .02, .25, 6, steel, x, 1.04, -2.08);
    box(.11, .08, .03, steel, x, .91, -2.06, { ry: (i - 1.5) * .1 });
  });
  /* herb pots on the courtyard window sill */
  box(.62, .045, .2, timberWarm, -0.11, 1.07, -1.52);
  [-0.32, -0.08, 0.12].forEach((z, i) => {
    cyl(.075, .06, .14, 10, i === 1 ? rust : ceramic, -0.11, 1.15, z);
    sphere(.11, leafGreen, -0.11, 1.3, z, { sy: .9, seg: 8, cast: false });
  });
  /* small pantry cupboard beside the passage wall */
  box(.44, 1.55, .66, timberMid, -2.3, .82, -0.85);
  rbox(.03, .62, .52, .01, cabinetMat, -2.07, 1.15, -0.85);
  cyl(.07, .07, .03, 12, steel, -2.045, 1.12, -1.02, { rz: M / 2 });
  box(.36, .24, .34, white, -2.28, 1.715, -0.85);
  cyl(.05, .2, .16, 12, lampPaper, -1.45, 2.16, -1.0, { cast: false });
  cyl(.015, .015, .38, 6, timber, -1.45, 2.42, -1.0, { cast: false });
  sphere(.05, basic("#fff2d2"), -1.45, 2.12, -1.0, { seg: 8, cast: false });

  /* ---------- rebuilt bath with hinoki tub ---------- */
  const bathTileMat = mat("#e4e8e4", { map: textures.tile({ photo: "walltile", base: "#e4e8e4", dark: "#b9bfba", light: "#f6f8f5", rx: 4, ry: 2 }), roughness: .6 });
  wallX(-2.5, -0.4, BZ + .09, .06, 1.72, .03, bathTileMat);
  wallZ(BZ + .06, -2.24, -2.43, .06, 1.72, .03, bathTileMat);
  const mirrorMat = mat("#c6d6da", { map: textures.stone({ photo: "metal", base: "#c6d6da", dark: "#9fb2b6", light: "#e2eef1", rx: 1, ry: 1 }), roughness: .08, metalness: .55 });
  plane(.55, .68, mirrorMat, -0.398, 1.3, -3.1, { ry: -M / 2, cast: false });
  box(.03, .04, .64, timberMid, -0.405, 1.66, -3.1, { cast: false });
  box(.03, .04, .64, timberMid, -0.405, .94, -3.1, { cast: false });
  box(.03, .68, .04, timberMid, -0.405, 1.3, -2.805, { cast: false });
  box(.03, .68, .04, timberMid, -0.405, 1.3, -3.395, { cast: false });
  box(.04, .72, .6, timber, -0.37, 1.3, -3.1);
  box(.12, .04, .48, timberWarm, -0.325, .98, -3.1);
  /* open stave tub: rim frame, half lid, visible water and iron hoops */
  rbox(1.18, .74, .92, .07, timberWarm, -1.72, .43, -3.62);
  box(1.06, .06, .08, timber, -1.72, .835, -4.04, { cast: false });
  box(1.06, .06, .08, timber, -1.72, .835, -3.20, { cast: false });
  box(.08, .06, .76, timber, -2.19, .835, -3.62, { cast: false });
  box(.08, .06, .76, timber, -1.25, .835, -3.62, { cast: false });
  rbox(.46, .035, .8, .015, timber, -1.5, .885, -3.62, { cast: false });
  plane(.92, .66, basic("#6f9891", { transparent: true, opacity: .78, depthWrite: false }), -1.72, .815, -3.62, { rx: -M / 2, cast: false });
  box(.07, .7, .06, steel, -2.32, .43, -3.62, { cast: false });
  box(.07, .7, .06, steel, -1.12, .43, -3.62, { cast: false });
  cyl(.022, .022, .42, 8, steel, -1.72, 1.05, BZ + .18);
  cyl(.022, .022, .26, 8, steel, -1.72, 1.22, BZ + .3, { rx: M / 2 });
  /* stool, bucket, towel rail and laundry basket */
  rbox(.4, .055, .3, .015, timberWarm, -0.86, .34, -3.38);
  [[-.15, -.1], [.15, -.1], [-.15, .1], [.15, .1]].forEach(([dx, dz]) => box(.045, .28, .045, timber, -0.86 + dx, .19, -3.38 + dz));
  cyl(.15, .12, .24, 12, timberMid, -0.78, .18, -3.02);
  box(.3, .02, .03, timber, -0.78, .305, -3.02, { cast: false });
  cyl(.14, .14, .015, 12, basic("#7a9b97", { transparent: true, opacity: .7, depthWrite: false }), -0.78, .25, -3.02);
  box(.45, .05, .08, timber, -0.86, 1.6, BZ + .145);
  rbox(.3, .52, .04, .02, white, -0.86, 1.36, BZ + .205);
  rbox(.26, .44, .04, .02, indigo, -0.57, 1.4, BZ + .2);
  rbox(.36, .34, .3, .05, mat("#c9b285", { map: textures.wood({ photo: "bamboo", base: "#c9b285", dark: "#a08a60", light: "#ddc99d", rx: 2, ry: 2 }), roughness: .9 }), -2.25, .24, -2.72, { ry: .2 });
  box(.42, .025, .3, mat("#4a4e50", { map: textures.fabric({ base: "#4a4e50", dark: "#33373a", light: "#646a6d", rx: 2, ry: 2 }), roughness: .8 }), -1.35, .075, -2.95, { cast: false });

  /* ---------- inner courtyard garden ---------- */
  plane(4.2, 4.16, mat("#c2baa8", { map: textures.gravel({ base: "#c2baa8", dark: "#9a9282", light: "#d9d2c2", rx: 3, ry: 3 }), roughness: .96 }), 1.94, .028, -2.02, { rx: -M / 2, cast: false });
  [[2.85, -0.95, .75, 1.3], [1.25, -2.6, .65, 1.1], [3.25, -3.4, .5, 1.2], [0.62, -3.55, .42, .9]].forEach(([x, z, sx, sz], i) => sphere(.42, i % 2 ? mossMat : mat("#5c7645", { map: textures.grass({ base: "#5c7645", dark: "#425a33", light: "#78905b", rx: 2, ry: 2 }), roughness: .97 }), x, .035, z, { sx, sy: .045, sz, seg: 12, cast: false, receive: false }));
  [[1.95, -0.48, .2], [1.72, -1.08, -.3], [2.04, -1.68, .25], [1.76, -2.28, -.15], [1.98, -2.88, .2], [1.8, -3.46, 0], [1.75, -3.92, .1]].forEach(([x, z, ry]) => rbox(.56, .05, .4, .06, stoneMat, x, .06, z, { ry, cast: false }));
  /* tsukubai stone basin and bamboo spout */
  cyl(.34, .4, .36, 12, stoneDark, .62, .18, -1.35);
  cyl(.26, .26, .03, 14, basic("#587b77", { transparent: true, opacity: .72, depthWrite: false }), .62, .365, -1.35, { cast: false });
  cyl(.045, .05, .95, 8, bambooMat, .18, .47, -1.35);
  cyl(.04, .045, .55, 8, bambooMat, .42, .93, -1.35, { rz: M / 2 });
  cyl(.03, .03, .46, 6, bambooMat, .8, .53, -1.2, { rz: 1.15, ry: .3 });
  /* stone lantern with warm paper panels */
  const lanternBase = stoneMat;
  cyl(.3, .38, .24, 10, lanternBase, 2.75, .12, -1.55);
  cyl(.1, .13, .86, 10, lanternBase, 2.75, .66, -1.55);
  box(.5, .1, .5, lanternBase, 2.75, 1.14, -1.55);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => box(.05, .34, .05, lanternBase, 2.75 + sx * .165, 1.36, -1.55 + sz * .165));
  plane(.3, .24, paperGlow, 2.75 - .175, 1.36, -1.55, { ry: -M / 2, cast: false });
  plane(.3, .24, paperGlow, 2.75 + .175, 1.36, -1.55, { ry: M / 2, cast: false });
  plane(.3, .24, paperGlow, 2.75, 1.36, -1.55 + .175, { cast: false });
  plane(.3, .24, paperGlow, 2.75, 1.36, -1.55 - .175, { ry: M, cast: false });
  sphere(.055, basic("#ffe2b0"), 2.75, 1.32, -1.55, { seg: 8, cast: false });
  cyl(.05, .42, .24, 4, lanternBase, 2.75, 1.65, -1.55, { ry: M / 4 });
  sphere(.08, lanternBase, 2.75, 1.82, -1.55, { seg: 8 });
  /* red maple and garden shrubs */
  const swayLeaves = [];
  const mapleTrunk = cyl(.14, .2, 2.35, 8, barkMat, 3.05, 1.18, -3.0);
  [[.35, .95, .3, .38], [-.4, 1.1, -.25, -.44], [.1, 1.35, .12, .2]].forEach(([dx, dy, dz, rz], i) => cyl(.045, .07, 1.1, 6, barkMat, 3.05 + dx * .5, 1.7 + dy * .5, -3.0 + dz * .5, { rz: rz + (i - 1) * .35, rx: dz, cast: false }));
  [[2.45, 2.85, -3.15, .78, mapleLeaf], [3.35, 2.7, -2.75, .72, mapleGold], [3.05, 3.25, -3.35, .8, mapleLeaf], [2.72, 3.1, -2.62, .6, mapleGold], [3.5, 2.35, -3.25, .58, mapleLeaf]].forEach(([x, y, z, r, m], i) => {
    const o = sphere(r, m, x, y, z, { sy: .68, seg: 10, cast: false, receive: false });
    o.userData = { x, y, z, ph: i * 1.3, amp: .02 + (i % 3) * .012 };
    swayLeaves.push(o);
  });
  tree(5.8, -2.5, 5.2, 1);
  tree(0.35, -5.75, 5.0, 0, "maple");
  /* garden shrubs, pots and storage box */
  [[1.05, -0.45, .32, leafGreen], [3.7, -0.75, .3, leafDark], [.42, -3.85, .3, leafGreen], [3.6, -3.9, .28, leafDark]].forEach(([x, z, r, m]) => sphere(r, m, x, r * .62, z, { sy: .9, seg: 9, cast: false }));
  rbox(.66, .48, .46, .05, timberMid, 3.38, .26, -3.75, { ry: .08 });
  cyl(.16, .2, .34, 12, ceramic, 3.58, .19, -1.0);
  [[1.42, -1.78, .24], [2.28, -3.2, .2], [.95, -3.0, .17]].forEach(([x, z, r]) => sphere(r, mossRock, x, r * .5, z, { sy: .72, seg: 9, cast: false }));
  /* bamboo screen along the east boundary */
  for (let i = 0; i < 15; i++) cyl(.035, .04, 1.85, 6, bambooMat, 3.97, .94, -3.9 + i * .2, { cast: false });
  [0.5, 1.2].forEach(y => box(.05, .045, 3.1, timber, 3.94, y, -2.5, { cast: false }));

  /* ---------- soft animation: noren, maple leaves, kettle steam ---------- */
  const steamPuffs = [];
  const steamMat = basic("#ffffff", { transparent: true, opacity: 0, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.08, steamMat.clone(), -0.8, 1.14, -1.84, { seg: 7, cast: false, receive: false });
    sp.userData.ph = i / 4;
    steamPuffs.push(sp);
  }
  ctx.onFrame((now, time) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < norenPanels.length; i++) {
      const p = norenPanels[i], ph = p.userData.ph;
      p.rotation.x = Math.sin(t * .95 + ph) * .055;
      p.rotation.y = Math.sin(t * .62 + ph * .7) * .045;
    }
    for (let i = 0; i < swayLeaves.length; i++) {
      const o = swayLeaves[i], u = o.userData;
      o.position.x = u.x + Math.sin(t * .72 + u.ph) * u.amp;
      o.position.y = u.y + Math.cos(t * .86 + u.ph * 1.4) * u.amp * .5;
      o.rotation.z = Math.sin(t * .6 + u.ph) * .02;
    }
    for (let i = 0; i < steamPuffs.length; i++) {
      const sp = steamPuffs[i];
      const p = ((now * .00021 + sp.userData.ph) % 1 + 1) % 1;
      sp.position.set(-0.8 + Math.sin(p * 6.2 + i * 1.7) * .05 + p * .04, 1.14 + p * .54, -1.84 + Math.cos(p * 5.1 + i) * .04);
      const sc = .55 + p * 1.6;
      sp.scale.set(sc, sc, sc);
      sp.material.opacity = Math.min(.2, p * .7) * (1 - p) * (1 - p) * 1.4;
    }
  });

  return {
    fov: 62,
    shots: [
      {
        key: "Lane", title: "A quiet lane in Susaki",
        text: "This 1934 merchant house keeps its dark timber shopfront, tiled roof and upper plaster walls on a quiet lane in Susaki.",
        eye: V(-6.6, 1.78, 8.6), look: V(0.8, 2.1, 1.4), hold: 3.4
      },
      {
        key: "Passage", title: "Earthen passage and timbers",
        text: "Step through the noren into the earthen passage, where stepping stones lead past old shop shelves toward the inner garden.",
        eye: V(-3.25, 1.62, 2.95), look: V(-3.1, 1.15, -3.2), hold: 3.0, travel: 5.2,
        via: [V(-4.6, 1.86, 8.4), V(-3.6, 1.74, 5.9), V(-3.25, 1.64, 4.7), V(-3.25, 1.62, 3.4)],
        lookVia: [V(0.2, 2.0, 2.0), V(-3.1, 1.2, 0.0)]
      },
      {
        key: "Living", title: "Tatami living room",
        text: "Tatami, a low tea table and an old tansu chest fill the living room, with shoji screens opening to the courtyard.",
        eye: V(2.25, 1.62, 2.75), look: V(-0.45, 0.82, 1.1), hold: 3.1, travel: 4.6,
        via: [V(-3.25, 1.62, 1.75), V(-2.8, 1.62, 1.45), V(-1.9, 1.62, 1.45), V(-0.8, 1.62, 1.75), V(0.6, 1.62, 2.3)]
      },
      {
        key: "Kitchen", title: "Renewed galley kitchen",
        text: "The renewed kitchen keeps a simple galley layout, with a stainless sink, gas ring and a window looking onto the garden.",
        eye: V(-0.85, 1.58, -0.35), look: V(-1.65, 0.82, -1.9), hold: 3.0, travel: 4.4,
        via: [V(1.2, 1.62, 1.8), V(0.0, 1.62, 1.0), V(-1.1, 1.62, 0.55), V(-1.4, 1.62, 0.25), V(-1.25, 1.6, -0.25)]
      },
      {
        key: "Bath", title: "Hinoki soaking bath",
        text: "The rebuilt bath holds a hinoki soaking tub, a tiled floor and a wooden stool, with a high window for garden light.",
        eye: V(-0.82, 1.55, -2.65), look: V(-1.72, 0.78, -3.62), hold: 3.1, travel: 4.2,
        via: [V(-1.3, 1.6, -1.1), V(-1.15, 1.58, -1.7), V(-1.0, 1.56, -2.2), V(-0.9, 1.55, -2.5)]
      },
      {
        key: "Garden", title: "Inner courtyard garden",
        text: "Through the open shoji, the small inner garden holds a stone lantern, red maple and raked gravel beneath the boundary wall.",
        eye: V(1.7, 1.58, 1.4), look: V(2.05, 0.82, -2.8), hold: 3.4, travel: 5.2,
        via: [V(-0.95, 1.56, -2.0), V(-1.05, 1.58, -1.2), V(-1.25, 1.6, -0.3), V(-1.32, 1.62, 0.45), V(-0.55, 1.62, 0.9), V(0.55, 1.62, 1.15), V(1.35, 1.6, 1.35)]
      }
    ]
  };
};
