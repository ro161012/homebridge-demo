/* Oi, Fukui — invented sample coastal tiled farmhouse with a bright veranda room.
   All finishes, props and details are illustrative for the HomeBridge demo. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["oi"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and light: clean afternoon on the Fukui coast */
  sky("#7fb4d8", "#cfe3e8", "#eef0e2", { fog: "#d8e5e3", fogNear: 34, fogFar: 132 });
  light.hemi("#d7ebf7", "#716b58", 0.56);
  light.dir("#fff0d4", 2.05, -9, 10.6, 9, { tx: 0, ty: .6, tz: 1.5, size: 16, map: 1024 });

  /* Palette and surfaces */
  const extPlaster = mat("#f0ede2", { map: textures.plaster({ base: "#f0ede2", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const intPlaster = mat("#ece7d8", { map: textures.plaster({ base: "#ece7d8", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const darkWood = mat("#4d3d2f", { map: textures.wood({ base: "#4d3d2f", dark: "#30251d", light: "#6c5846", planks: 4, rx: 3, ry: 1 }), roughness: .82 });
  const midWood = mat("#8b6748", { map: textures.wood({ base: "#8b6748", dark: "#654a33", light: "#ad8561", planks: 5, rx: 2, ry: 1 }), roughness: .76 });
  const floorWood = mat("#ffffff", { map: textures.wood({ photo: "oakfloor", base: "#c69a68", dark: "#9d7448", light: "#dcb584", planks: 7, rx: 3, ry: 3, seed: 4 }), roughness: .68 });
  const deckWood = mat("#ffffff", { map: textures.wood({ photo: "plank", base: "#a07850", dark: "#7b5938", light: "#c29a6d", planks: 8, rx: 4, ry: 2, seed: 9 }), roughness: .8 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#aaa374", dark: "#6d6a48" }), roughness: .95 });
  const ceilingMat = mat("#e7dfce", { map: textures.wood({ photo: "plank", base: "#e7dfce", dark: "#c9bda5", light: "#f5eee0", planks: 6, rx: 4, ry: 3, seed: 15 }), roughness: .9 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b5a63", dark: "#2c373e", light: "#7c8d96", rx: 6, ry: 3 }), roughness: .7 });
  const ridgeMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#35414a", dark: "#232c33", light: "#55636d", rx: 6, ry: 1 }), roughness: .58 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#97958c", dark: "#67645d", light: "#b7b1a4", rx: 3, ry: 2 }), roughness: .93 });
  const cutStone = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#a09c90", dark: "#77736a", light: "#c2bcb0", rx: 2, ry: 1 }), roughness: .86 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7f9060", dark: "#5d7146", light: "#9ca878", rx: 12, ry: 8, seed: 5 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#bfb8a8", dark: "#968e80", light: "#dcd5c5", rx: 4, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0e2", frame: "#594333" }), roughness: .9, emissive: "#fff0d4", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#d5e7ee", { transparent: true, opacity: .13, depthWrite: false, side: "double" });
  const fabricIndigo = mat("#3d516a", { map: textures.fabric({ base: "#3d516a", dark: "#2a3a4e", light: "#586f8b", rx: 2, ry: 2 }), roughness: .93 });
  const fabricOchre = mat("#b28a52", { map: textures.fabric({ base: "#b28a52", dark: "#876436", light: "#cfaa70", rx: 2, ry: 2 }), roughness: .93 });
  const white = mat("#f3f0e8", { map: textures.plaster({ base: "#f3f0e8", rx: 2, ry: 1 }), roughness: .55 });
  const metal = mat("#b4bcc0", { map: textures.stone({ photo: "metal", base: "#b4bcc0", dark: "#8f989d", light: "#d6dde0", rx: 2, ry: 1 }), roughness: .35, metalness: .62 });
  const darkMetal = mat("#3a3f42", { map: textures.stone({ photo: "metal", base: "#3a3f42", dark: "#25292b", light: "#5f666a", rx: 2, ry: 1 }), roughness: .42, metalness: .45 });
  const ceramic = mat("#3f5149", { map: textures.plaster({ base: "#3f5149", rx: 2, ry: 2 }), roughness: .34 });
  const barkMat = mat("#6b5847", { map: textures.wood({ photo: "bark", base: "#6b5847", dark: "#3f3127", light: "#8b7560", rx: 1, ry: 2 }), roughness: .92 });
  const pineMat = mat("#ffffff", { map: textures.grass({ base: "#5b7650", dark: "#3d5639", light: "#7e976c", rx: 2, ry: 2, seed: 12, photo: "grass" }), roughness: .96 });
  const shrubMat = mat("#ffffff", { map: textures.grass({ base: "#617d53", dark: "#42593b", light: "#849e70", rx: 2, ry: 2, seed: 14, photo: "grass" }), roughness: .96 });
  const bambooMat = mat("#b1a167", { map: textures.wood({ photo: "bamboo", base: "#c2b47c", dark: "#8f8352", light: "#d9cd97", rx: 1, ry: 2 }), roughness: .85 });
  const potMat = mat("#ffffff", { map: textures.plaster({ base: "#b08d6e", rx: 2, ry: 1 }), roughness: .86 });

  const kitchenTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e9e5da", dark: "#bdb6a6", light: "#fffaf0", rx: 3, ry: 3 }), roughness: .55 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#dcd9cc", dark: "#b2ad9e", light: "#f6f3e8", rx: 2, ry: 2 }), roughness: .5 });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8c8d88", dark: "#6c6d68", light: "#b2b3ad", rx: 3, ry: 3 }), roughness: .78 });
  const hinoki = mat("#d2a878", { map: textures.wood({ base: "#d2a878", dark: "#ad8154", light: "#e7c397", planks: 5, rx: 2, ry: 2, seed: 19 }), roughness: .62 });
  const waterTex = textures.water({ base: "#2f5a68", light: "#6f9aa1", dark: "#1b3c48", rx: 6, ry: 3, seed: 8 });
  const seaMat = mat("#8ba9ad", { map: waterTex, roughness: .14, metalness: .2 });
  const bathWaterMat = mat("#8bb6ba", { map: textures.water({ base: "#4d7f84", light: "#9cc3c2", dark: "#2f5a60", rx: 2, ry: 2, seed: 21 }), transparent: true, opacity: .66, roughness: .12, metalness: .12, depthWrite: false, side: "double" });
  const sandMat = mat("#d7c7a4", { map: textures.gravel({ photo: "gravel", base: "#d7c7a4", dark: "#b8a886", light: "#efe2c4", rx: 14, ry: 2 }), roughness: .97 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || intPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || intPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- coast, garden, stone wall and lane ---------- */
  plane(110, 34, grassMat, 0, -.03, 0, { rx: -M / 2, cast: false });
  plane(140, 5.0, sandMat, 0, -.13, 19.2, { rx: -M / 2, cast: false });
  plane(200, 120, seaMat, 0, -.27, 81, { rx: -M / 2, cast: false });
  [[-34, 96, 15, 4.4, "#6f8790"], [-23, 98, 9, 3.1, "#7a9199"], [25, 104, 13, 3.6, "#738b94"], [34, 106, 8, 2.6, "#82979e"]].forEach(([x, z, r, h, c]) => {
    const m = mat(c, { map: textures.gravel({ photo: "mossyrock", base: c, dark: "#4c6168", light: "#93a8ae", rx: 2, ry: 1 }), roughness: .96 });
    sphere(r, m, x, h - r * .34, z, { sx: 1.5, sy: .34, sz: .8, seg: 16, cast: false });
  });
  /* small fishing boat offshore */
  rbox(2.6, .5, 1.0, .18, white, 8.5, 0, 46, { cast: false });
  rbox(.8, .55, .7, .06, white, 8.1, .48, 46, { cast: false });
  box(.48, .2, .03, basic("#4a6b7c"), 8.1, .54, 46.36, { cast: false });
  rbox(.92, .06, .82, .02, darkMetal, 8.1, .78, 46, { cast: false });
  cyl(.03, .04, 1.6, 6, darkWood, 8.95, .8, 46, { cast: false });
  sphere(.05, basic("#ffe9b8"), 8.95, 1.62, 46, { seg: 8, cast: false });
  box(1.4, .06, .05, darkWood, 8.5, .26, 46.46, { cast: false });
  /* low stone sea wall with a gap and stepping-stone path */
  [[-9.2, 6.2], [-2.4, 6.2], [3.6, 5.6], [9.6, 5.2]].forEach(([x, w]) => {
    box(w, .72, .46, stoneMat, x, .33, 15.4, { cast: false });
    box(w + .2, .1, .58, cutStone, x, .74, 15.4, { cast: false });
  });
  box(1.5, .22, .7, cutStone, 0, -.13, 15.4, { cast: false });
  [[-.4, 5.4], [.32, 6.3], [-.2, 7.3], [.28, 8.4], [-.14, 9.5], [.18, 10.7], [0, 11.9], [-.1, 13.1], [.1, 14.4]].forEach(([x, z], i) => box(.62 + (i % 3) * .08, .09, .46, cutStone, x, .005, z, { cast: false }));
  /* garden pines, clipped shrubs, moss and a stone lantern */
  function pine(x, z, h, tone) {
    cyl(.08, .13, h * .62, 8, barkMat, x, h * .31, z, { cast: false });
    [[0, 0, .46, .22], [.32, .12, .38, .18], [-.34, .05, .4, .19], [.08, .32, .34, .17], [-.06, .52, .28, .15]].forEach(([dx, dz, rr, sy], i) => {
      sphere(rr * h * .48, tone ? shrubMat : pineMat, x + dx * h * .42, h * (.58 + i * .1), z + dz * h * .42, { sy, seg: 10, cast: false });
    });
    [[x + .28, z + .12, h * .72], [x - .24, z - .1, h * .82], [x + .12, z - .16, h * .92]].forEach(([lx, lz, ly], i) => cyl(.035, .05, h * .76, 6, barkMat, lx, ly * .56, lz, { rz: (i - 1) * .42, cast: false }));
  }
  pine(-6.4, 9.6, 3.4, 0);
  pine(6.8, 11.2, 2.8, 1);
  [[-4.6, 6.4, .42, 0], [-3.4, 6.8, .3, 1], [-5.8, 7.1, .38, 1], [4.4, 6.2, .4, 0], [5.4, 7.6, .32, 1], [4.9, 5.2, .28, 0], [-6.2, 12.8, .36, 0], [5.6, 13.7, .34, 1]].forEach(([x, z, r, t], i) => {
    sphere(r, t ? shrubMat : pineMat, x, r * .74, z, { sy: .72, seg: 10, cast: false });
  });
  /* stone lantern with an open firebox near the path */
  cyl(.28, .34, .18, 8, cutStone, 1.8, .09, 9.0);
  cyl(.1, .13, .78, 8, cutStone, 1.8, .57, 9.0);
  cyl(.3, .3, .07, 8, cutStone, 1.8, .99, 9.0);
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => box(.07, .36, .07, cutStone, 1.8 + sx * .16, 1.2, 9.0 + sz * .16, { cast: false }));
  box(.27, .27, .02, basic("#fff2cf"), 1.8, 1.2, 9.0 + .165, { cast: false });
  box(.27, .27, .02, basic("#fff2cf"), 1.8, 1.2, 9.0 - .165, { cast: false });
  box(.02, .27, .27, basic("#fff2cf"), 1.8 + .165, 1.2, 9.0, { cast: false });
  box(.02, .27, .27, basic("#fff2cf"), 1.8 - .165, 1.2, 9.0, { cast: false });
  cyl(.05, .48, .3, 4, cutStone, 1.8, 1.48, 9.0, { ry: M / 4 });
  sphere(.085, cutStone, 1.8, 1.68, 9.0, { sy: 1.1 });
  /* mossy garden rocks */
  const rockMat = mat("#ffffff", { map: textures.gravel({ photo: "mossyrock", base: "#8e9184", dark: "#666a5e", light: "#b4b3a2", rx: 2, ry: 1 }), roughness: .95 });
  [[-7.2, 8.4, .34], [-2.2, 6.2, .28], [2.9, 7.4, .26], [6.2, 9.1, .3], [-5.2, 13.4, .32], [5.0, 14.4, .28]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .55, z, { sx: 1.25, sy: .72, sz: .95, seg: 9, cast: false }));
  /* low bamboo fence along the garden sides */
  [[-7.2, 4.6], [-7.2, 15.2], [7.2, 4.6], [7.2, 15.2]].forEach(([x, z], i) => {
    const along = i % 2 ? 10.4 : 10.4, cz = (4.6 + 15.2) / 2;
    for (let k = 0; k < 14; k++) cyl(.03, .035, 1.05, 6, bambooMat, x, .53, 5.2 + k * .72, { cast: false });
    box(.07, .06, 9.8, darkWood, x + (i < 2 ? .04 : -.04), .84, cz, { cast: false });
    box(.07, .06, 9.8, darkWood, x + (i < 2 ? .04 : -.04), .32, cz, { cast: false });
  });
  /* garden bench and potted plants near the engawa */
  rbox(1.5, .075, .42, .03, deckWood, -2.8, .48, 5.4);
  [[-3.45, 5.28], [-2.15, 5.28], [-3.45, 5.52], [-2.15, 5.52]].forEach(([x, z]) => rbox(.08, .44, .08, .02, darkWood, x, .24, z));
  [[-3.45, 5.57], [-2.15, 5.57]].forEach(([x, z]) => box(.07, .58, .07, darkWood, x, .79, z));
  rbox(1.5, .16, .05, .02, deckWood, -2.8, .95, 5.57, { rx: -.09 });
  box(1.5, .09, .04, darkWood, -2.8, .72, 5.55);
  [[-4.2, 4.9, .22], [3.9, 4.9, .24], [4.55, 3.95, .2]].forEach(([x, z, r]) => {
    cyl(r, r * .86, r * 1.35, 12, potMat, x, r * .68, z);
    cyl(r * .2, r * .26, r * 1.15, 7, barkMat, x, r * 1.9, z);
    sphere(r * 1.3, pineMat, x, r * 3.0, z, { sy: .9, seg: 9 });
    sphere(r * .85, shrubMat, x + r * .7, r * 2.6, z - r * .3, { sy: .9, seg: 8, cast: false });
  });
  /* lane behind the house and three neighbours */
  plane(70, 3.2, gravelMat, 0, .004, -6.2, { rx: -M / 2 });
  box(70, .09, .15, cutStone, 0, .03, -4.55, { cast: false });
  function neighbour(x, z, w, h, d, body, seed) {
    const wallM = mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: seed }), roughness: .93 });
    box(w + .3, .26, d + .3, stoneMat, x, .13, z, { cast: false });
    box(w, h, d, wallM, x, h / 2 + .26, z, { cast: false });
    const ang = .42, slope = (d / 2 + .32) / Math.cos(ang), cy = h + .26 + (slope / 2) * Math.sin(ang) + .05;
    box(w + .8, .14, slope, roofMat, x, cy, z + d / 4, { rx: ang, cast: false });
    box(w + .8, .14, slope, roofMat, x, cy, z - d / 4, { rx: -ang, cast: false });
    box(w + .9, .16, .24, ridgeMat, x, cy + (slope / 2) * Math.sin(ang) + .02, z, { cast: false });
    const wy = .26 + h * .6, ww = w * .42, wh = .68, wz = z + d / 2 + .035;
    box(ww, wh, .06, basic("#dfe7ea"), x - w * .08, wy, wz, { cast: false });
    box(ww + .14, .07, .09, darkWood, x - w * .08, wy + wh / 2 + .035, wz + .005, { cast: false });
    box(ww + .14, .07, .09, darkWood, x - w * .08, wy - wh / 2 - .035, wz + .005, { cast: false });
    box(.07, wh + .14, .09, darkWood, x - w * .08 - ww / 2 - .035, wy, wz + .005, { cast: false });
    box(.07, wh + .14, .09, darkWood, x - w * .08 + ww / 2 + .035, wy, wz + .005, { cast: false });
  }
  neighbour(-14.5, 1.8, 6.2, 4.4, 5.4, "#e7e0d2", 3);
  neighbour(14.6, 2.4, 5.8, 4.0, 5.2, "#eae3d5", 5);
  neighbour(13.6, -9.5, 5.2, 4.2, 5.6, "#e1dccf", 7);
  cyl(.11, .14, 7.2, 7, mat("#9d9a92", { map: textures.plaster({ base: "#aaa79f", rx: 1, ry: 4 }), roughness: .9 }), 7.6, 3.6, -5.2);
  box(1.3, .07, .07, darkWood, 7.6, 6.9, -5.2);
  [-.5, 0, .5].forEach(dx => cyl(.045, .055, .14, 8, white, 7.6 + dx, 7.0, -5.2, { cast: false }));

  /* ---------- house shell, engawa and tiled roof ---------- */
  box(9.9, .34, 7.2, stoneMat, 0, -.17, 0, { receive: true });
  plane(4.9, 3.9, tatamiMat, -2.25, .012, 1.35, { rx: -M / 2 });
  plane(4.4, 2.7, floorWood, 2.5, .014, 1.95, { rx: -M / 2 });
  plane(4.4, 3.85, floorWood, 2.5, .01, -1.42, { rx: -M / 2 });
  plane(1.84, 2.6, genkanTile, -.725, .012, -1.95, { rx: -M / 2 });
  plane(3.05, 2.65, bathTile, -3.17, .012, -1.98, { rx: -M / 2 });

  /* back wall (north) with a sliding entrance door */
  wallX(-4.85, -1.4, -3.3, 0, 2.45, .14, extPlaster);
  wallX(.4, 4.85, -3.3, 0, 2.45, .14, extPlaster);
  wallX(-1.4, .4, -3.3, 2.08, 2.45, .14, extPlaster);
  box(.86, 2.05, .05, midWood, -1.0, 1.03, -3.33);
  box(.86, 2.05, .05, darkWood, -.2, 1.03, -3.27);
  box(.06, 2.05, .06, midWood, -.62, 1.03, -3.255);
  const kitchenView = tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fc3dc"); gr.addColorStop(.5, "#dbe7e6"); gr.addColorStop(.56, "#8fb0b4"); gr.addColorStop(.62, "#6f9160"); gr.addColorStop(1, "#4d6a46");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(40,66,72,.5)"; g.beginPath(); g.moveTo(0, h * .56); g.quadraticCurveTo(w * .3, h * .47, w * .62, h * .55); g.quadraticCurveTo(w * .85, h * .5, w, h * .55); g.lineTo(w, h * .6); g.lineTo(0, h * .6); g.fill();
    g.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 5; i++) g.fillRect((i * 37 + 9) % w, h * .59 + (i % 2) * 3, 16 + (i % 3) * 8, 1.2);
    g.fillStyle = "rgba(52,82,46,.55)"; for (let i = 0; i < 8; i++) g.fillRect((i * 19 + 4) % w, h * .66 + (i % 3) * 9, 5, 16 + (i % 4) * 6);
  }, { wrap: false });
  box(.56, 1.3, .04, basic("#ffffff", { map: kitchenView }), 2.4, 1.4, -3.215, { cast: false });
  box(.7, .08, .12, darkWood, 2.4, 2.1, -3.22);
  box(.7, .08, .12, darkWood, 2.4, .72, -3.22);
  box(.08, 1.46, .12, darkWood, 2.08, 1.41, -3.22);
  box(.08, 1.46, .12, darkWood, 2.72, 1.41, -3.22);
  /* east and west walls */
  wallZ(-3.3, 3.3, -4.82, 0, 2.45, .14, extPlaster);
  wallZ(-3.3, 3.3, 4.82, 0, 2.45, .14, extPlaster);
  box(.07, .85, 6.5, darkWood, -4.89, .44, 0);
  box(.07, .85, 6.5, darkWood, 4.89, .44, 0);
  /* front (south) wall: low sill, lintel, posts and glazed veranda doors */
  wallX(-4.78, 4.78, 3.3, 0, .42, .14, extPlaster);
  wallX(-4.78, 4.78, 3.3, 2.08, 2.45, .14, extPlaster);
  [-4.72, -2.36, .28, 3.2, 4.72].forEach(x => box(.13, 2.1, .17, darkWood, x, 1.25, 3.3));
  /* shoji and single-plane glass panels across the south face */
  [[-4.02, 1.18, true], [-2.78, 1.18, true], [-1.5, 1.2, false], [-.28, 1.14, false]].forEach(([x, w, isShoji]) => {
    if (isShoji) box(w, 1.62, .04, shojiMat, x, 1.25, 3.3);
    else {
      plane(w, 1.62, glassMat, x, 1.25, 3.3);
      box(.045, 1.62, .06, darkWood, x - w / 2, 1.25, 3.32, { cast: false });
    }
    box(w, .07, .07, darkWood, x, .47, 3.32);
    box(w, .06, .07, darkWood, x, 2.04, 3.32);
  });
  [[1.42, 1.18], [3.68, 1.1], [4.5, .52]].forEach(([x, w]) => {
    plane(w, 1.62, glassMat, x, 1.25, 3.31);
    box(.06, 1.66, .08, darkWood, x - w / 2, 1.25, 3.32);
    box(.06, .07, .08, darkWood, x, .46, 3.32);
    box(w, .07, .08, darkWood, x, 2.04, 3.32);
  });
  box(1.25, .05, .09, metal, 2.57, .44, 3.32);
  /* engawa deck, posts and eaves */
  box(9.9, .14, 1.45, deckWood, 0, .08, 4.02, { receive: true });
  box(9.9, .16, .12, darkWood, 0, -.02, 4.76);
  [-4.7, -2.36, 0, 2.36, 4.7].forEach(x => {
    rbox(.22, .1, .22, .03, cutStone, x, .2, 4.48, { cast: false });
    box(.12, 2.42, .12, darkWood, x, 1.21, 4.48);
  });
  box(9.9, .13, .15, darkWood, 0, 2.36, 4.48);
  box(9.9, .13, .15, darkWood, 0, 2.36, -4.48);
  box(1.6, .16, .52, cutStone, 0, .02, 5.02, { cast: false });
  box(1.2, .12, .42, cutStone, 0, -.05, 5.48, { cast: false });

  /* main roof: tiled gable with deep eaves, bargeboards, rafters and gable walls */
  const pitch = .31, slopeLen = 4.82;
  box(10.8, .15, slopeLen, roofMat, 0, 3.17, 2.22, { rx: pitch });
  box(10.8, .15, slopeLen, roofMat, 0, 3.17, -2.22, { rx: -pitch });
  box(10.9, .22, .34, ridgeMat, 0, 3.92, 0);
  /* gable end walls and round gable windows */
  const gableShape = new T.Shape();
  gableShape.moveTo(-4.52, 2.45); gableShape.lineTo(4.52, 2.45); gableShape.lineTo(0, 3.72); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  [-4.86, 4.86].forEach(x => {
    const g = new T.Mesh(gableGeo, extPlaster);
    g.rotation.y = x < 0 ? -M / 2 : M / 2;
    g.position.set(x, 0, 0);
    ctx.add(g, { cast: false });
    box(.08, .12, 2.5, darkWood, x < 0 ? x - .05 : x + .05, 3.1, 0, { cast: false });
    cyl(.34, .34, .06, 16, darkWood, x < 0 ? x - .03 : x + .03, 3.02, 0, { rz: M / 2, cast: false });
    cyl(.25, .25, .05, 16, basic("#5e7078"), x < 0 ? x - .065 : x + .065, 3.02, 0, { rz: M / 2, cast: false });
  });
  /* bargeboards along both gable edges */
  [[-5.36, 2.22, pitch], [5.36, 2.22, pitch], [-5.36, -2.22, -pitch], [5.36, -2.22, -pitch]].forEach(([x, z, rx]) => box(.08, .22, slopeLen + .1, darkWood, x, 3.14, z, { rx: rx, cast: false }));
  /* eave rafters front and back */
  [-4.4, -3.3, -2.2, -1.1, 0, 1.1, 2.2, 3.3, 4.4].forEach(x => {
    box(.055, .075, 1.1, darkWood, x, 2.52, 3.89, { rx: pitch, cast: false });
    box(.055, .075, 1.1, darkWood, x, 2.52, -3.89, { rx: -pitch, cast: false });
  });
  /* gutters and downpipes */
  cyl(.055, .055, 10.3, 8, metal, 0, 2.36, 4.6, { rz: M / 2 });
  cyl(.055, .055, 10.3, 8, metal, 0, 2.36, -4.6, { rz: M / 2 });
  cyl(.045, .045, 2.3, 8, metal, 4.78, 1.2, 4.6);
  cyl(.045, .045, 2.3, 8, metal, -4.78, 1.2, 4.6);

  /* interior walls, partitions, ceiling and beams */
  box(9.7, .08, 6.9, ceilingMat, 0, 2.48, 0, { cast: false, receive: true });
  [-3.2, -1.1, 1.0, 3.0].forEach(x => box(.1, .14, 6.7, darkWood, x, 2.38, 0, { cast: false }));
  box(9.6, .13, .14, darkWood, 0, 2.34, 2.1, { cast: false });
  /* living / bath-and-hall wall at z = -.68 */
  wallX(-4.74, -2.85, -.68, 0, 2.45, .12, intPlaster);
  wallX(-2.1, -.85, -.68, 0, 2.45, .12, intPlaster);
  wallX(-2.85, -2.1, -.68, 2.04, 2.45, .12, intPlaster);
  box(.7, 2.0, .05, midWood, -2.47, 1.0, -.67);
  box(.7, 2.0, .05, darkWood, -.5, 1.0, -.67, { ry: .18 });
  /* living / bright veranda room partition at x = .3 */
  wallZ(.55, 1.15, .3, 0, 2.45, .12, intPlaster);
  wallZ(2.5, 3.3, .3, 0, 2.45, .12, intPlaster);
  wallZ(1.15, 2.5, .3, 2.04, 2.45, .12, intPlaster);
  box(.05, 2.0, .7, shojiMat, .3, 1.0, 1.5);
  /* veranda room / kitchen wall at z = .55 */
  wallX(1.4, 4.74, .55, 0, 2.45, .12, intPlaster);
  /* hall / kitchen wall at x = .3 */
  wallZ(-3.3, -1.35, .3, 0, 2.45, .12, intPlaster);
  wallZ(-1.35, -.55, .3, 2.05, 2.45, .12, intPlaster);
  /* hall / bath wall at x = -1.65 */
  wallZ(-3.3, -2.35, -1.65, 0, 2.45, .12, intPlaster);
  wallZ(-1.05, -.68, -1.65, 0, 2.45, .12, intPlaster);
  wallZ(-2.35, -1.05, -1.65, 2.04, 2.45, .12, intPlaster);
  box(.05, 2.0, .45, midWood, -1.64, 1.0, -2.1);
  /* bath interior tile lining */
  plane(3.0, 2.3, bathTile, -3.17, 1.22, -3.22);
  plane(2.6, 2.3, bathTile, -4.74, 1.22, -1.98, { ry: M / 2 });
  box(.04, 2.3, 2.6, bathTile, -1.72, 1.22, -1.98);
  /* kitchen backsplash tile */
  plane(3.0, .95, kitchenTile, 4.74, 1.38, -1.15, { ry: -M / 2 });

  /* ---------- living room furnishings ---------- */
  rbox(1.45, .08, .86, .03, darkWood, -2.4, .37, 1.45);
  box(1.2, .07, .05, darkWood, -2.4, .3, 1.08, { cast: false });
  box(1.2, .07, .05, darkWood, -2.4, .3, 1.82, { cast: false });
  [[-3.02, 1.1], [-1.78, 1.1], [-3.02, 1.8], [-1.78, 1.8]].forEach(([x, z]) => rbox(.08, .33, .08, .02, darkWood, x, .17, z));
  rbox(.6, .09, .6, .04, fabricIndigo, -3.28, .05, 1.28);
  rbox(.6, .09, .6, .04, fabricOchre, -1.48, .05, 1.82);
  cyl(.1, .13, .16, 14, ceramic, -2.25, .49, 1.42);
  cyl(.045, .05, .07, 10, white, -2.0, .48, 1.35);
  cyl(.04, .045, .06, 10, white, -2.1, .48, 1.58);
  box(.32, .025, .2, midWood, -2.68, .47, 1.52);
  /* tansu chest against the west wall */
  rbox(.55, 1.02, 1.5, .025, midWood, -4.36, .51, 1.35);
  rbox(.6, .05, 1.56, .02, darkWood, -4.36, 1.04, 1.35);
  [.22, .46, .7, .94].forEach(y => {
    box(.03, .2, 1.32, darkWood, -4.075, y, 1.35, { cast: false });
    box(.05, .035, .16, metal, -4.05, y, 1.35, { cast: false });
  });
  rbox(.42, .14, .8, .04, fabricIndigo, -4.36, 1.09, 1.35);
  /* hanging scroll on the north partition */
  const scrollTex = ctx.tex(96, 176, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f6efdc"); gr.addColorStop(.55, "#eee5cd"); gr.addColorStop(1, "#e4d9bf");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(255,255,246,.12)" : "rgba(128,110,82,.07)"; g.fillRect(r() * w, r() * h, 1 + r() * 9, .7); }
    g.fillStyle = "#a8977a"; g.fillRect(0, 0, w, 13); g.fillRect(0, h - 15, w, 15);
    g.fillStyle = "rgba(255,250,238,.18)"; g.fillRect(0, 0, w, 2); g.fillRect(0, h - 15, w, 2);
    g.fillStyle = "rgba(96,104,96,.30)"; g.beginPath(); g.moveTo(12, 118); g.quadraticCurveTo(30, 86, 48, 104); g.quadraticCurveTo(64, 80, 84, 112); g.lineTo(84, 128); g.lineTo(12, 128); g.fill();
    g.fillStyle = "rgba(70,78,70,.25)"; g.beginPath(); g.moveTo(8, 132); g.quadraticCurveTo(36, 112, 60, 126); g.quadraticCurveTo(74, 116, 88, 130); g.lineTo(88, 140); g.lineTo(8, 140); g.fill();
    g.strokeStyle = "#3d3831"; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(24, 96); g.bezierCurveTo(32, 52, 52, 62, 58, 30);
    g.moveTo(36, 74); g.bezierCurveTo(46, 80, 58, 70, 64, 82); g.stroke();
    g.fillStyle = "rgba(255,236,196,.5)"; g.beginPath(); g.arc(72, 40, 7, 0, 7); g.fill();
    g.fillStyle = "#9e3b2c"; g.fillRect(52, 138, 8, 10);
  }, { wrap: false });
  plane(.56, 1.15, mat("#ffffff", { map: scrollTex, roughness: .92 }), -3.65, 1.48, -.605);
  rbox(.66, .05, .05, .015, darkWood, -3.65, 2.08, -.6);
  rbox(.66, .05, .05, .015, darkWood, -3.65, .89, -.6);
  /* living potted plant and andon floor lamp */
  cyl(.23, .18, .36, 12, potMat, -4.25, .2, 2.82);
  cyl(.025, .035, .62, 8, barkMat, -4.25, .64, 2.82);
  [[0, 1.05, 0, .36], [.22, 1.26, .08, .25], [-.2, 1.34, -.06, .23], [.04, 1.52, .04, .2]].forEach(([dx, y, dz, r], i) => {
    sphere(r, pineMat, -4.25 + dx, y, 2.82 + dz, { sy: .82, seg: 9, cast: false });
  });
  rbox(.42, .045, .44, .015, darkWood, -3.9, .03, 2.7);
  [[-4.06, 2.54], [-3.74, 2.54], [-4.06, 2.86], [-3.74, 2.86]].forEach(([x, z]) => box(.05, .92, .05, darkWood, x, .46, z));
  box(.34, .54, .02, basic("#ffe8c2"), -3.9, .64, 2.89, { cast: false });
  box(.34, .54, .02, basic("#ffe8c2"), -3.9, .64, 2.51, { cast: false });
  box(.02, .54, .32, basic("#ffe8c2"), -4.07, .64, 2.7, { cast: false });
  box(.02, .54, .32, basic("#ffe8c2"), -3.73, .64, 2.7, { cast: false });
  box(.38, .05, .4, darkWood, -3.9, .94, 2.7);

  /* ---------- bright veranda room ---------- */
  plane(2.5, 1.7, mat("#cfc0a8", { map: textures.fabric({ base: "#cfc0a8", dark: "#ad9c84", light: "#e4d8c4", rx: 3, ry: 2 }), roughness: .96 }), 2.75, .026, 2.0, { rx: -M / 2 });
  function loungeChair(x, z) {
    rbox(.72, .14, .66, .05, deckWood, x, .3, z);
    rbox(.64, .14, .58, .04, fabricOchre, x, .42, z);
    rbox(.72, .62, .12, .05, deckWood, x, .74, z - .28, { rx: -.14 });
    rbox(.64, .56, .1, .04, fabricOchre, x, .76, z - .23, { rx: -.14 });
    [[-.3, -.26], [.3, -.26], [-.3, .26], [.3, .26]].forEach(([dx, dz]) => box(.07, .3, .07, darkWood, x + dx, .16, z + dz));
  }
  loungeChair(1.95, 2.25);
  loungeChair(3.55, 2.25);
  cyl(.38, .38, .05, 18, midWood, 2.75, .43, 2.25);
  cyl(.055, .075, .42, 10, darkWood, 2.75, .21, 2.25);
  cyl(.09, .12, .15, 14, ceramic, 2.7, .53, 2.2);
  cyl(.04, .045, .06, 10, white, 2.95, .48, 2.32);
  rbox(.38, .82, 1.15, .025, midWood, 4.48, .41, 1.95);
  box(.025, .68, .5, darkWood, 4.275, .44, 1.68, { cast: false });
  box(.025, .68, .5, darkWood, 4.275, .44, 2.22, { cast: false });
  box(.04, .035, .16, metal, 4.255, .58, 1.68, { cast: false });
  box(.04, .035, .16, metal, 4.255, .58, 2.22, { cast: false });
  cyl(.1, .14, .26, 12, ceramic, 4.48, .99, 1.6);
  cyl(.07, .09, .2, 10, mat("#d9d2c2", { map: textures.plaster({ base: "#d9d2c2", rx: 2, ry: 1 }), roughness: .8 }), 4.48, .95, 2.25);
  box(.3, .05, .22, fabricIndigo, 4.48, .85, 1.95);
  /* potted plant by the sea window */
  cyl(.24, .19, .36, 12, potMat, 4.25, .2, 2.95);
  cyl(.025, .035, .64, 8, barkMat, 4.25, .65, 2.95);
  const vLeaves = [];
  [[0, 1.02, 0, .34], [.2, 1.28, -.05, .25], [-.2, 1.35, .06, .24], [.03, 1.54, .02, .2]].forEach(([dx, y, dz, r], i) => {
    const leaf = sphere(r, i % 2 ? shrubMat : pineMat, 4.25 + dx, y, 2.95 + dz, { sy: .85, seg: 9, cast: false });
    vLeaves.push({ m: leaf, x: 4.25 + dx, y, z: 2.95 + dz, ph: i * 1.37 + .4 });
  });
  /* off-white linen curtains (single planes) and paper pendant */
  const curtainMat = mat("#f3ede2", { map: textures.plaster({ base: "#f3ede2", rx: 2, ry: 3 }), roughness: .92, transparent: true, opacity: .82, depthWrite: false, side: "double" });
  const curtains = [plane(.42, 2.1, curtainMat, 1.04, 1.26, 3.08), plane(.42, 2.1, curtainMat, 4.46, 1.26, 3.08)];
  cyl(.018, .018, 3.9, 8, darkWood, 2.75, 2.33, 3.08, { rz: M / 2 });
  cyl(.02, .02, .05, 6, darkWood, .82, 2.33, 3.08, { rz: M / 2, cast: false });
  cyl(.02, .02, .05, 6, darkWood, 4.68, 2.33, 3.08, { rz: M / 2, cast: false });
  cyl(.012, .012, .5, 6, darkWood, 2.7, 2.2, 2.0);
  cyl(.22, .3, .24, 16, basic("#ffe6bc"), 2.7, 1.94, 2.0, { cast: false });
  box(.36, .05, .36, darkWood, 2.7, 2.08, 2.0, { cast: false });

  /* ---------- rebuilt kitchen ---------- */
  box(.58, .82, 2.95, midWood, 4.45, .41, -1.35);
  box(.52, .1, 2.87, darkWood, 4.475, .055, -1.35, { cast: false });
  box(.68, .07, 3.05, cutStone, 4.42, .855, -1.35);
  [-2.45, -1.7, -.95, -.2].forEach(z => {
    rbox(.03, .62, .66, .012, darkWood, 4.14, .44, z, { cast: false });
    box(.05, .035, .2, metal, 4.115, .62, z, { cast: false });
  });
  /* recessed sink: basin plate, rim bars and faucet */
  box(.34, .012, .42, darkMetal, 4.4, .896, -2.1, { cast: false });
  box(.05, .035, .52, metal, 4.215, .905, -2.1);
  box(.05, .035, .52, metal, 4.585, .905, -2.1);
  box(.32, .035, .05, metal, 4.4, .905, -2.335);
  box(.32, .035, .05, metal, 4.4, .905, -1.865);
  cyl(.025, .03, .3, 8, metal, 4.62, 1.02, -2.1);
  box(.22, .035, .035, metal, 4.53, 1.16, -2.1);
  box(.04, .08, .04, metal, 4.64, .99, -2.24, { cast: false });
  box(.48, .025, .54, darkMetal, 4.38, .902, -.48);
  cyl(.11, .11, .018, 14, darkMetal, 4.38, .922, -.63);
  cyl(.11, .11, .018, 14, darkMetal, 4.38, .922, -.33);
  cyl(.1, .14, .19, 14, ceramic, 4.38, 1.026, -.63);
  cyl(.035, .045, .14, 8, metal, 4.38, 1.018, -.33);
  /* open shelf, jars and utensils */
  box(.28, .05, 2.6, midWood, 4.6, 1.62, -1.3);
  [-2.3, -1.3, -.3].forEach(z => box(.22, .05, .05, darkWood, 4.62, 1.56, z));
  [-2.15, -1.85, -.95, -.62].forEach((z, i) => cyl(.06, .06, .17 + (i % 2) * .04, 10, i % 2 ? ceramic : white, 4.56, 1.73, z));
  rbox(.22, .25, .34, .018, midWood, 4.63, 2.03, -1.3);
  box(.04, .2, .26, darkWood, 4.505, 2.03, -1.3, { cast: false });
  /* small dining table and stools */
  rbox(1.2, .07, .78, .03, midWood, 2.0, .75, -1.55);
  box(1.0, .07, .05, darkWood, 2.0, .69, -1.88, { cast: false });
  box(1.0, .07, .05, darkWood, 2.0, .69, -1.22, { cast: false });
  [[1.48, -1.88], [2.52, -1.88], [1.48, -1.22], [2.52, -1.22]].forEach(([x, z]) => rbox(.075, .72, .075, .02, darkWood, x, .36, z));
  rbox(.36, .42, .36, .04, midWood, 2.0, .23, -.95);
  rbox(.36, .42, .36, .04, midWood, 2.0, .23, -2.15);
  cyl(.12, .09, .07, 12, ceramic, 1.85, .82, -1.5);
  cyl(.11, .08, .06, 12, white, 2.2, .815, -1.62);
  cyl(.045, .05, .07, 10, ceramic, 2.25, .82, -1.38);
  /* fridge and noren at the doorway */
  box(.68, 1.76, .68, white, 4.3, .88, -2.9);
  box(.62, 1.12, .05, white, 4.3, .60, -2.55, { cast: false });
  box(.62, .52, .05, white, 4.3, 1.44, -2.55, { cast: false });
  box(.04, .44, .05, metal, 4.02, 1.02, -2.505);
  box(.04, .3, .05, metal, 4.02, 1.44, -2.505);
  const noren = [];
  [-1.22, -.97, -.72].forEach((z, i) => {
    const panel = box(.035, .52, .23, fabricIndigo, .19, 1.93, z, { ry: .05 });
    noren.push({ m: panel, ph: i * .8 });
  });
  cyl(.018, .018, 1.0, 6, darkWood, .19, 2.21, -.97, { rx: M / 2 });
  cyl(.012, .012, .34, 6, darkWood, 2.0, 2.29, -1.55);
  cyl(.08, .26, .22, 16, basic("#ffe8c4"), 2.0, 2.04, -1.55, { cast: false });

  /* ---------- hinoki bath: open stave tub with water, metal hoops and mirror ---------- */
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * M * 2;
    box(.045, .72, .172, hinoki, -3.75 + Math.cos(a) * .525, .4, -2.35 + Math.sin(a) * .525, { ry: -a });
  }
  cyl(.5, .5, .05, 20, hinoki, -3.75, .07, -2.35);
  const tubRim = new T.Mesh(new T.TorusGeometry(.548, .022, 6, 28), hinoki);
  tubRim.rotation.x = M / 2; tubRim.position.set(-3.75, .755, -2.35); ctx.add(tubRim, { cast: false });
  [.21, .63].forEach(y => {
    const band = new T.Mesh(new T.TorusGeometry(.552, .02, 6, 28), darkMetal);
    band.rotation.x = M / 2; band.position.set(-3.75, y, -2.35); ctx.add(band, { cast: false });
  });
  cyl(.5, .5, .02, 20, bathWaterMat, -3.75, .695, -2.35, { cast: false });
  rbox(.4, .24, .32, .02, hinoki, -2.5, .12, -2.55);
  cyl(.16, .13, .22, 12, midWood, -2.5, .11, -1.85);
  cyl(.035, .04, .16, 10, white, -2.45, .32, -2.55);
  cyl(.03, .035, .14, 10, ceramic, -2.35, .31, -2.5);
  cyl(.06, .085, .42, 10, darkWood, -3.3, .21, -3.05);
  cyl(.075, .075, .03, 12, metal, -3.3, .43, -3.05);
  /* mirror, shelf and bottles on the solid east bath wall */
  const mirrorMat = mat("#c9d6da", { map: textures.plaster({ base: "#c9d6da", rx: 1, ry: 1 }), roughness: .1, metalness: .35 });
  plane(.48, .66, mirrorMat, -1.68, 1.52, -2.78, { ry: -M / 2 });
  box(.05, .05, .6, midWood, -1.69, 1.9, -2.78);
  box(.05, .05, .6, midWood, -1.69, 1.14, -2.78);
  box(.05, .71, .05, midWood, -1.69, 1.52, -3.05);
  box(.05, .71, .05, midWood, -1.69, 1.52, -2.51);
  rbox(.2, .04, .62, .015, midWood, -1.82, 1.02, -2.78);
  box(.04, .16, .04, darkWood, -1.8, .93, -3.0, { cast: false });
  box(.04, .16, .04, darkWood, -1.8, .93, -2.56, { cast: false });
  cyl(.04, .05, .12, 10, white, -1.84, 1.1, -2.92);
  cyl(.035, .045, .1, 10, ceramic, -1.84, 1.09, -2.72);
  box(.12, .025, .08, white, -1.84, 1.055, -2.54, { cast: false });
  /* frosted bath window */
  box(.84, .62, .04, basic("#ffefcf"), -3.35, 1.76, -3.195, { cast: false });
  box(.94, .06, .08, darkWood, -3.35, 2.1, -3.195);
  box(.94, .06, .08, darkWood, -3.35, 1.42, -3.195);
  box(.05, .62, .08, darkWood, -3.78, 1.76, -3.195);
  box(.05, .62, .08, darkWood, -2.92, 1.76, -3.195);

  /* ---------- genkan and hall ---------- */
  rbox(.46, .84, 1.0, .025, midWood, -1.37, .42, -2.72);
  box(.03, .66, .42, darkWood, -1.115, .45, -2.96, { cast: false });
  box(.03, .66, .42, darkWood, -1.115, .45, -2.48, { cast: false });
  box(.05, .035, .16, metal, -1.088, .5, -2.96, { cast: false });
  box(.05, .035, .16, metal, -1.088, .5, -2.48, { cast: false });
  cyl(.09, .11, .24, 12, ceramic, -1.37, .96, -2.95);
  cyl(.13, .15, .48, 10, ceramic, -.08, .24, -3.02);
  box(.035, .8, .035, darkWood, -.02, .58, -3.05, { rz: .08 });
  box(.035, .72, .035, darkWood, -.14, .55, -2.98, { rz: -.06 });
  rbox(.28, .06, .13, .025, fabricIndigo, -.62, .035, -2.48);
  rbox(.28, .06, .13, .025, fabricIndigo, -1.02, .035, -2.58);
  /* hall coat rail and hanging coats on the solid kitchen wall */
  box(.06, .08, .52, darkWood, .205, 1.72, -1.68, { cast: false });
  [-1.82, -1.68, -1.54].forEach(z => box(.05, .12, .035, metal, .17, 1.7, z, { cast: false }));
  rbox(.1, .5, .2, .03, fabricOchre, .12, 1.4, -1.82);
  rbox(.1, .46, .19, .03, fabricIndigo, .12, 1.42, -1.54);

  /* ---------- engawa details and wind chime ---------- */
  rbox(.27, .055, .12, .025, fabricOchre, 2.55, .165, 4.22);
  rbox(.27, .055, .12, .025, fabricOchre, 2.95, .165, 4.22);
  cyl(.12, .14, .26, 10, metal, -3.9, .29, 4.3);
  box(.03, .03, .3, metal, -3.72, .34, 4.42, { rx: .35 });
  cyl(.024, .028, .32, 8, metal, -3.6, .4, 4.52, { rx: 1.05 });
  cyl(.006, .006, .3, 5, metal, 3.2, 2.31, 4.42);
  const chime = cyl(.085, .055, .13, 12, basic("#d9eef4", { transparent: true, opacity: .62, depthWrite: false, side: "double" }), 3.2, 2.12, 4.42);
  box(.03, .18, .02, white, 3.2, 1.95, 4.42, { cast: false });

  /* ---------- lights ---------- */
  const livingLamp = light.point("#ffd8a8", .6, -2.3, 2.05, 1.55, { distance: 11, decay: 1.35 });
  const verandaLamp = light.point("#ffe0b8", .5, 2.7, 2.0, 1.75, { distance: 9, decay: 1.4 });
  const kitchenLamp = light.point("#ffe4c0", .5, 2.2, 2.05, -1.45, { distance: 9, decay: 1.4 });

  /* ---------- subtle life: sea drift, foliage, curtains, noren, steam ---------- */
  const steamTex = tex(48, 48, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,248,238,.8)"); rg.addColorStop(.45, "rgba(255,244,228,.28)"); rg.addColorStop(1, "rgba(255,244,228,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { wrap: false });
  const steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 3; i++) {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false, color: 0xfff3df }));
      sp.position.set(4.36, 1.12, -.33);
      ctx.scene.add(sp);
      steam.push({ sp, ph: i / 3 });
    }
  }
  const curtainBase = curtains.map(c => c.rotation.z);
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    if (seaMat.map) { seaMat.map.offset.x = (seaMat.map.offset.x + dt * .008) % 1; seaMat.map.offset.y = (seaMat.map.offset.y + dt * .002) % 1; }
    for (let i = 0; i < vLeaves.length; i++) {
      const l = vLeaves[i];
      l.m.position.x = l.x + Math.sin(t * .72 + l.ph) * .028;
      l.m.rotation.z = Math.sin(t * .6 + l.ph) * .05;
    }
    for (let i = 0; i < curtains.length; i++) curtains[i].rotation.z = curtainBase[i] + Math.sin(t * .68 + i * 1.7) * .016;
    for (let i = 0; i < noren.length; i++) noren[i].m.rotation.x = Math.sin(t * 1.1 + noren[i].ph) * .045;
    chime.rotation.z = Math.sin(t * 1.35) * .055;
    chime.rotation.x = Math.cos(t * 1.05) * .03;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((now * .00021 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(4.36 + Math.sin(p * 6.2 + i * 1.5) * .05, 1.12 + p * .5, -.33 + Math.cos(p * 5.1 + i) * .04);
      const sc = .12 + p * .34;
      s.sp.scale.set(sc, sc * .92, 1);
      s.sp.material.opacity = Math.min(.12, p * .5) * (1 - p) * (1 - p) * 1.5;
    }
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Garden", title: "A tiled coastal farmhouse in Oi",
        text: "This tiled farmhouse in Oi faces the sea, with a deep engawa, a stone garden wall and a stepping-stone path.",
        eye: V(5.8, 1.78, 11.2), look: V(-.4, 1.45, 1.6), hold: 3.4
      },
      {
        key: "Veranda", title: "A bright veranda room facing the sea",
        text: "Low chairs and a small table sit beside sliding glass doors, where the veranda room catches sea light across the garden.",
        eye: V(2.55, 1.68, 1.6), look: V(2.75, .95, 8.8), hold: 3.2, travel: 5.0,
        via: [V(4.6, 1.76, 8.8), V(3.0, 1.72, 5.4), V(2.55, 1.7, 3.7), V(2.55, 1.68, 2.5)],
        lookVia: [V(1.2, 1.3, 2.5), V(2.6, 1.1, 4.8)]
      },
      {
        key: "Living", title: "Tatami living room with a low table",
        text: "Tatami mats, a low dark table and floor cushions shape this living room, with a tansu chest and paper screens nearby.",
        eye: V(-1.05, 1.68, .55), look: V(-2.8, .72, 1.75), hold: 3.1, travel: 4.4,
        via: [V(1.3, 1.68, 2.1), V(.32, 1.68, 2.1), V(-.42, 1.68, 1.35)],
        lookVia: [V(-.4, 1.1, 2.6), V(-2.5, .95, 2.4)]
      },
      {
        key: "Kitchen", title: "A compact rebuilt kitchen",
        text: "The compact rebuilt kitchen has a deep sink, timber cabinets, tiled walls and open shelves, with a small table set for two.",
        eye: V(1.05, 1.68, .02), look: V(4.05, .95, -1.4), hold: 3.0, travel: 4.0,
        via: [V(.7, 1.68, .25), V(.75, 1.68, -.55)]
      },
      {
        key: "Bath", title: "Hinoki tub in the rebuilt bath",
        text: "A hinoki soaking tub, pale tile walls and a wooden stool make this bath practical and calm after a day by the sea.",
        eye: V(-3.55, 1.66, -1.15), look: V(-3.68, .78, -2.36), hold: 3.1, travel: 5.0,
        via: [V(.1, 1.68, .02), V(-.55, 1.68, -.35), V(-.95, 1.68, -1.35), V(-1.66, 1.68, -1.66), V(-2.5, 1.68, -1.45), V(-3.2, 1.66, -1.05)],
        lookVia: [V(-3.0, .9, -1.7), V(-3.6, .8, -2.2)]
      },
      {
        key: "Sea wall", title: "Garden wall and a glimpse of the sea",
        text: "A low stone wall separates the coastal garden from the beach, with pines, a lantern and a clear view toward the sea.",
        eye: V(.5, 1.7, 8.4), look: V(.6, .9, 17.8), hold: 3.3, travel: 5.2,
        via: [V(-2.45, 1.66, -1.3), V(-1.66, 1.68, -1.66), V(-.95, 1.68, -1.15), V(-.45, 1.68, .15), V(-.45, 1.68, 1.6), V(.3, 1.68, 2.15), V(1.4, 1.7, 2.15), V(2.55, 1.7, 2.3), V(2.55, 1.7, 3.9), V(2.0, 1.72, 5.6), V(1.2, 1.72, 7.2)],
        lookVia: [V(-1.5, 1.1, 1.4), V(.8, 1.0, 5.0), V(.5, 1.0, 12)]
      }
    ]
  };
};
