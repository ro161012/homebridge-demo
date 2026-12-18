/* Otari, Nagano — invented 1930s snow-country thatched farmhouse (132 m², 6 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["otari"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- winter sky, snow light and distant ridges ---------- */
  sky("#7c9fc6", "#c9d9e6", "#e9eef2", { fog: "#dbe5ee", fogNear: 24, fogFar: 95 });
  light.hemi("#d7e7f6", "#767169", 0.56);
  light.dir("#ffe9cb", 1.78, -9, 11, 8, { tx: 0, ty: .4, tz: 0, size: 15, map: 1024 });
  light.dir("#cfe0f0", 0.32, 8, 6, -7, { tx: 0, ty: 1.2, tz: 0, shadow: false });
  const fireLight = light.point("#ffb067", 0.92, -1.2, 0.92, 0.75, { distance: 7.5, decay: 1.4 });
  const kitchenLamp = light.point("#ffdfb0", 0.52, 3.15, 2.1, -1.6, { distance: 6.4, decay: 1.35 });
  const tatamiLamp = light.point("#ffe4bd", 0.4, -0.4, 2.1, 2.75, { distance: 6, decay: 1.4 });

  /* ---------- procedural materials ---------- */
  const snowTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#e9eff4"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 150; i++) {
      g.fillStyle = i % 3 ? "rgba(255,255,255,.35)" : "rgba(166,186,206,.16)";
      g.fillRect((i * 29) % w, (i * 47) % h, 2 + (i % 4), 1 + (i % 2));
    }
    for (let i = 0; i < 10; i++) {
      const x = (i * 41) % w, y = (i * 23) % h;
      const rg = g.createRadialGradient(x, y, 0, x, y, 24);
      rg.addColorStop(0, "rgba(150,176,201,.13)"); rg.addColorStop(1, "rgba(150,176,201,0)");
      g.fillStyle = rg; g.fillRect(x - 24, y - 24, 48, 48);
    }
  }, { rx: 28, ry: 28 });
  const snowMat = mat("#eef3f7", { map: snowTex, roughness: .9 });
  const snowCap = mat("#f4f8fb", { map: snowTex, roughness: .85 });
  const extWall = mat("#e9e1d2", { map: textures.plaster({ base: "#e9e1d2", seed: 7, rx: 3, ry: 1 }), roughness: .93 });
  const inWall = mat("#ece4d5", { map: textures.plaster({ base: "#ece4d5", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const thatchTop = mat("#8d7048", { map: textures.thatch({ base: "#8d7048", dark: "#5d4629", light: "#b0905f", rx: 6, ry: 3, seed: 4 }), roughness: .92 });
  const thatchEdge = mat("#60482b", { map: textures.thatch({ base: "#60482b", dark: "#3e2e1b", light: "#82683f", rx: 6, ry: 2, seed: 9 }), roughness: .94 });
  const darkWood = mat("#4d3827", { map: textures.wood({ base: "#4d3827", dark: "#2f2117", light: "#6b5038", planks: 4, rx: 2, ry: 1, seed: 3 }), roughness: .82 });
  const midWood = mat("#7c5a3c", { map: textures.wood({ base: "#7c5a3c", dark: "#5d422c", light: "#997552", planks: 5, rx: 2, ry: 1, seed: 8 }), roughness: .78 });
  const floorWood = mat("#a57b52", { map: textures.wood({ base: "#a57b52", dark: "#7d5a3a", light: "#c29a6f", planks: 8, rx: 4, ry: 4, seed: 12 }), roughness: .68 });
  const kitchenWood = mat("#b28b62", { map: textures.wood({ base: "#b28b62", dark: "#8b6946", light: "#ceaa80", planks: 7, rx: 3, ry: 3, seed: 17 }), roughness: .66 });
  const deckWood = mat("#8d6a48", { map: textures.wood({ base: "#8d6a48", dark: "#664a31", light: "#ad8a63", planks: 10, rx: 6, ry: 1, seed: 21 }), roughness: .8 });
  const ceilingMat = mat("#6b5038", { map: textures.wood({ base: "#6b5038", dark: "#4b3727", light: "#86694c", planks: 9, rx: 6, ry: 5, seed: 14 }), roughness: .86 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b3ab78", dark: "#74714c", rx: 3, ry: 1 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#98958c", dark: "#6d6a62", light: "#b8b4a9", rx: 2, ry: 2 }), roughness: .95 });
  const pathStone = mat("#8e9296", { map: textures.stone({ photo: "stonefloor", base: "#8e9296", rx: 1, ry: 1 }), roughness: .9 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0e1", frame: "#523b2a" }), roughness: .92, emissive: "#fff0d4", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#d7e6ee", { transparent: true, opacity: .28, depthWrite: false, roughness: .16, side: "double" });
  const frostedMat = mat("#e7f0f4", { transparent: true, opacity: .74, depthWrite: false, roughness: .42, emissive: "#e6f1f6", emissiveIntensity: .28, side: "double" });
  const indigo = mat("#3d4e68", { map: textures.fabric({ base: "#3d4e68", dark: "#29364a", light: "#586c8b", rx: 2, ry: 2 }), roughness: .94 });
  const ochre = mat("#b0854b", { map: textures.fabric({ base: "#b0854b", dark: "#856033", light: "#cba86f", rx: 2, ry: 2 }), roughness: .94 });
  const cabinetWood = mat("#c49a67", { map: textures.wood({ base: "#c49a67", dark: "#9b7549", light: "#dcb585", planks: 2, rx: 1, ry: 1, seed: 25 }), roughness: .64 });
  const counterMat = mat("#d9d4c8", { map: textures.stone({ base: "#d9d4c8", dark: "#bdb7a9", light: "#ebe7dc", rx: 2, ry: 1, seed: 6 }), roughness: .48 });
  const metal = mat("#a8b0b5", { map: textures.stone({ photo: "metal", base: "#a8b0b5", rx: 1, ry: 1 }), roughness: .32, metalness: .62 });
  const iron = mat("#2e3032", { map: textures.stone({ photo: "metal", base: "#3a3d40", rx: 1, ry: 1 }), roughness: .48, metalness: .42 });
  const white = mat("#f2efe8", { map: textures.plaster({ base: "#f2efe8", rx: 2, ry: 1 }), roughness: .56 });
  const black = mat("#26292c", { map: textures.stone({ photo: "metal", base: "#2b2e31", rx: 1, ry: 1 }), roughness: .55 });
  const greenDark = mat("#3f5c46", { map: textures.grass({ photo: "leaves", base: "#3f5c46", dark: "#2b4331", light: "#5f7d62", rx: 2, ry: 2 }), roughness: .95 });
  const greenMid = mat("#537156", { map: textures.grass({ photo: "leaves", base: "#537156", dark: "#3a523e", light: "#75946f", rx: 2, ry: 2 }), roughness: .95 });
  const bark = mat("#5a4737", { map: textures.wood({ photo: "bark", base: "#5a4737", dark: "#3d3025", light: "#77614c", rx: 2, ry: 2 }), roughness: .9 });
  const bathTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#e9e8e2", rx: 4, ry: 2 }), roughness: .46 });
  const bathFloorMat = mat("#e2e0d8", { map: textures.stone({ photo: "stonefloor", base: "#e2e0d8", rx: 3, ry: 2 }), roughness: .62 });
  const hinoki = mat("#c8a273", { map: textures.wood({ photo: "wood", base: "#c8a273", dark: "#a17d51", light: "#dfc094", planks: 5, rx: 1, ry: 1, seed: 31 }), roughness: .6 });
  const ceramic = mat("#3c4d49", { map: textures.stone({ photo: "stonefloor", base: "#3c4d49", rx: 1, ry: 1 }), roughness: .38 });
  const cabDoor = mat("#d2ab7c", { map: textures.wood({ base: "#d2ab7c", dark: "#ad8657", light: "#e6c190", planks: 2, rx: 1, ry: 1, seed: 41 }), roughness: .62 });
  const scrollMat = mat("#f1ead8", { map: textures.plaster({ photo: "paper", base: "#f1ead8", rx: 1, ry: 2 }), roughness: .9, side: "double" });
  const scrollMat2 = mat("#f2ecdb", { map: textures.plaster({ photo: "paper", base: "#f2ecdb", rx: 1, ry: 2 }), roughness: .92, side: "double" });
  const ashBed = mat("#b0aca1", { map: textures.gravel({ photo: "ash", base: "#b0aca1", rx: 2, ry: 2 }), roughness: .98 });
  const emberBed = mat("#343230", { map: textures.gravel({ photo: "ash", base: "#343230", rx: 2, ry: 2 }), roughness: .95 });
  const bathWaterMat = mat("#7b979b", { map: textures.water({ base: "#6f9298", light: "#c9e2e4", dark: "#3f6570", rx: 1, ry: 1 }), roughness: .12, metalness: .15 });
  const mirrorMat = mat("#c9d7dd", { map: textures.stone({ photo: "metal", base: "#c9d7dd", rx: 1, ry: 1 }), roughness: .14, metalness: .72 });
  const towelMat = mat("#e8e1d4", { map: textures.fabric({ base: "#e8e1d4", dark: "#c7bfae", light: "#f6f1e7", rx: 2, ry: 2 }), roughness: .95 });
  const lampMat = mat("#f4e3c4", { map: textures.plaster({ photo: "paper", base: "#f4e3c4", rx: 2, ry: 1 }), emissive: "#ffdb9c", emissiveIntensity: .64, roughness: .82, side: "double" });

  /* ---------- helpers ---------- */
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extWall, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extWall, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  const H = 2.8, FY = 0.18, ET = 0.16;

  /* ---------- snowy ground, path, wall and distant hills ---------- */
  plane(130, 130, snowMat, 0, -0.02, 12, { rx: -Math.PI / 2, cast: false });
  box(26, 0.05, 4.2, mat("#dfe7ed", { map: snowTex, roughness: .92 }), 0, 0.015, 6.2, { cast: false });
  const hillMat = mat("#a9bccd", { map: textures.plaster({ base: "#a9bccd", rx: 5, ry: 5 }), roughness: .96 });
  sphere(30, hillMat, -30, 3.0, 64, { sx: 1.25, sy: .4, sz: .8, seg: 22, cast: false, receive: false });
  sphere(34, mat("#b8c9d8", { roughness: .96 }), 26, 3.4, 70, { sx: 1.3, sy: .4, sz: .8, seg: 22, cast: false, receive: false });
  sphere(26, mat("#9db2c5", { roughness: .96 }), 4, 4.8, 82, { sx: 1.2, sy: .46, sz: .85, seg: 22, cast: false, receive: false });
  sphere(12, snowCap, 4, 8.6, 82, { sx: 1.2, sy: .32, sz: .85, seg: 18, cast: false, receive: false });
  sphere(11, snowCap, -30, 6.2, 64, { sx: 1.1, sy: .3, sz: .8, seg: 18, cast: false, receive: false });
  /* low stone boundary wall with snow cap */
  box(0.55, 1.25, 22, stoneMat, -13.2, 0.62, 2.0, { cast: false });
  box(0.72, 0.18, 22.2, snowCap, -13.2, 1.33, 2.0, { cast: false });
  box(15, 1.05, 0.55, stoneMat, -6.2, 0.52, 14.2, { cast: false });
  box(15.3, 0.16, 0.7, snowCap, -6.2, 1.12, 14.2, { cast: false });
  /* cleared stepping-stone path from engawa into the garden */
  const pathStones = [[-0.9, 5.72], [-1.15, 6.55], [-0.55, 7.35], [-0.95, 8.2], [-1.5, 9.0], [-0.8, 9.8], [-0.4, 10.65], [-0.85, 11.5], [-1.25, 12.4]];
  pathStones.forEach(([x, z], i) => box(0.7 + (i % 3) * 0.08, 0.07, 0.52 + (i % 2) * 0.08, pathStone, x, 0.035, z, { ry: (i % 4 - 1.5) * .14, cast: false }));
  box(1.3, 0.12, 0.65, pathStone, -0.95, 0.08, 5.42, { cast: false });

  /* ---------- trees: snow-laden pines, cedars and bare maple ---------- */
  function pine(x, z, h, tone) {
    cyl(0.1, 0.17, h * 0.62, 8, bark, x, h * 0.31, z, { cast: false });
    const m = tone ? greenMid : greenDark;
    for (let k = 0; k < 5; k++) {
      const rr = h * (0.26 - k * 0.038), yy = h * (0.38 + k * 0.135);
      cyl(0.01, rr, h * 0.2, 9, m, x + (k % 2 ? 0.05 : -0.04), yy, z, { cast: false });
      sphere(rr * 0.62, snowCap, x + (k % 2 ? 0.05 : -0.04), yy + h * 0.11, z, { sx: 1.15, sy: .3, sz: 1.1, seg: 9, cast: false, receive: false });
    }
  }
  pine(-12.6, 10.6, 5.2, 0);
  pine(4.8, 10.6, 4.5, 1);
  pine(8.4, 6.1, 5.8, 0);
  pine(-9.8, 12.0, 6.4, 1);
  function cedar(x, z, h, tone) {
    cyl(0.11, 0.19, h * 0.55, 7, bark, x, h * 0.27, z, { cast: false, receive: false });
    const m = tone % 2 ? greenDark : greenMid;
    for (let k = 0; k < 4; k++) {
      const rr = h * (0.24 - k * 0.04), ch = h * (0.3 - k * 0.035), yy = h * (0.36 + k * 0.17);
      cyl(0.01, rr, ch, 9, m, x, yy, z, { cast: false, receive: false });
      sphere(rr * 0.55, snowCap, x, yy + ch * 0.3, z, { sx: 1.05, sy: .22, sz: 1.05, seg: 8, cast: false, receive: false });
    }
  }
  [[-16, 17, 7.5, 0], [-10.5, 18.5, 8.2, 1], [-4.2, 19.5, 7.1, 0], [1.8, 20, 8.6, 1], [7.4, 18.8, 7.4, 0], [13, 17.4, 8.1, 1], [17, 11, 7.0, 0], [-17, 5, 7.8, 1]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  /* bare maple with snow on its branches */
  cyl(0.11, 0.2, 2.7, 8, bark, -11.8, 1.35, 4.6);
  [[0.7, 1.9, 2.9, .5], [-0.8, 1.6, 2.5, -.6], [0.2, 1.4, 2.4, .2]].forEach(([ox, oy, len, rz], i) => {
    cyl(0.035, 0.085, len, 6, bark, -11.8 + ox * 0.55, 2.5 + oy * 0.5, 4.6 + (i - 1) * 0.18, { rz: rz + (i - 1) * 0.35, rx: (i - 1) * .3 });
    sphere(0.24, snowCap, -11.8 + ox * 1.15, 3.25 + oy * 0.55, 4.6 + (i - 1) * 0.5, { sx: 1.5, sy: .34, sz: 1.1, seg: 9, cast: false });
  });
  /* snow-covered shrubs and drifts */
  const bushes = [[-10.2, 5.6, .75], [-9.0, 8.3, .6], [-5.8, 11.3, .85], [2.1, 12.4, .7], [5.4, 7.2, .65], [7.6, 12.0, .9], [-3.8, 13.1, .7], [2.8, 5.9, .5], [10.2, 4.6, .8]];
  bushes.forEach(([x, z, r], i) => {
    sphere(r, i % 2 ? greenDark : greenMid, x, r * 0.55, z, { sx: 1.2, sy: .72, sz: 1.05, seg: 10, cast: false });
    sphere(r * 0.94, snowCap, x, r * 0.88, z, { sx: 1.22, sy: .4, sz: 1.05, seg: 10, cast: false, receive: false });
  });
  [[-4.0, 4.6, 1.1], [5.9, 4.5, 1.2], [-11.4, 2.2, 1.4], [10.9, 9.2, 1.5], [1.6, 13.4, 1.25]].forEach(([x, z, r]) => sphere(r, snowCap, x, r * 0.28, z, { sx: 1.5, sy: .36, sz: 1.2, seg: 12, cast: false }));

  /* garden stone lantern */
  const lantern = [-5.2, 0, 8.0];
  box(0.62, 0.16, 0.62, stoneMat, lantern[0], 0.08, lantern[2]);
  cyl(0.13, 0.17, 0.9, 8, stoneMat, lantern[0], 0.61, lantern[2]);
  box(0.62, 0.12, 0.62, stoneMat, lantern[0], 1.12, lantern[2]);
  box(0.42, 0.42, 0.42, stoneMat, lantern[0], 1.39, lantern[2]);
  const lanternGlow = mat("#ffe2a8", { emissive: "#ffc870", emissiveIntensity: .72, roughness: .7 });
  box(0.25, 0.24, 0.26, lanternGlow, lantern[0], 1.4, lantern[2] + 0.22, { cast: false });
  cyl(0.05, 0.55, 0.34, 4, stoneMat, lantern[0], 1.79, lantern[2], { ry: Math.PI / 4 });
  sphere(0.34, snowCap, lantern[0], 1.94, lantern[2], { sx: 1.05, sy: .26, sz: 1.05, seg: 10, cast: false });

  /* ---------- storehouse (kura) on the east side ---------- */
  box(3.1, 0.72, 2.9, darkWood, 8.3, 0.36, -1.25);
  box(3.0, 2.3, 2.8, mat("#ece7dc", { map: textures.plaster({ base: "#ece7dc", seed: 27, rx: 2, ry: 1 }), roughness: .92 }), 8.3, 1.87, -1.25);
  box(3.12, 0.14, 2.92, darkWood, 8.3, 3.03, -1.25);
  box(3.7, 0.18, 2.3, thatchEdge, 8.3, 3.47, -1.82, { rx: -0.5 });
  box(3.7, 0.18, 2.3, thatchEdge, 8.3, 3.47, -0.68, { rx: 0.5 });
  box(3.55, 0.12, 2.05, snowCap, 8.3, 3.66, -1.8, { rx: -0.5, cast: false });
  box(3.55, 0.12, 2.05, snowCap, 8.3, 3.66, -0.7, { rx: 0.5, cast: false });
  box(3.6, 0.16, 0.34, darkWood, 8.3, 4.08, -1.25);
  box(3.2, 0.1, 0.32, snowCap, 8.3, 4.21, -1.25, { cast: false });
  box(1.15, 1.75, 0.09, darkWood, 8.3, 1.05, 0.17);
  box(0.9, 1.55, 0.05, mat("#6f5238", { map: textures.wood({ base: "#6f5238", planks: 3, rx: 1, ry: 2, seed: 5 }), roughness: .8 }), 8.3, 1.05, 0.23);
  box(0.78, 0.58, 0.06, mat("#dfe7ec", { map: textures.plaster({ photo: "paper", base: "#dfe7ec", rx: 1, ry: 1 }), roughness: .9 }), 8.3, 2.25, 0.17, { cast: false });
  [7.2, 7.7, 8.3, 8.9, 9.4].forEach(x => box(0.05, 1.5, 0.05, darkWood, x, 1.6, 0.05, { cast: false }));
  box(1.3, 0.13, 0.42, pathStone, 8.3, 0.07, 0.55, { cast: false });

  /* ---------- exterior walls with openings ---------- */
  /* north wall z = -3.9: entry door, living shoji, kitchen window */
  wallX(-5.3, -4.45, -3.9, 0, H, ET);
  wallX(-4.45, -3.15, -3.9, 2.08, H, ET);
  wallX(-3.15, -1.95, -3.9, 0, H, ET);
  wallX(-1.95, -0.3, -3.9, 0, 1.05, ET);
  wallX(-1.95, -0.3, -3.9, 2.15, H, ET);
  wallX(-0.3, 2.35, -3.9, 0, H, ET);
  wallX(2.35, 4.15, -3.9, 0, 1.15, ET);
  wallX(2.35, 4.15, -3.9, 2.1, H, ET);
  wallX(4.15, 5.3, -3.9, 0, H, ET);
  /* south wall z = 3.7: tatami window, wide engawa opening, bath window */
  wallX(-5.3, -4.6, 3.7, 0, H, ET);
  wallX(-4.6, -3.0, 3.7, 0, 0.95, ET);
  wallX(-4.6, -3.0, 3.7, 2.15, H, ET);
  wallX(-3.0, -2.7, 3.7, 0, H, ET);
  wallX(-2.7, 1.2, 3.7, 2.35, H, ET);
  wallX(1.2, 3.1, 3.7, 0, H, ET);
  wallX(3.1, 4.3, 3.7, 0, 1.5, ET);
  wallX(3.1, 4.3, 3.7, 2.25, H, ET);
  wallX(4.3, 5.3, 3.7, 0, H, ET);
  /* west wall x = -5.3: living and tatami shoji windows */
  wallZ(-3.9, -2.4, -5.3, 0, H, ET);
  wallZ(-2.4, -0.4, -5.3, 0, 1.0, ET);
  wallZ(-2.4, -0.4, -5.3, 2.15, H, ET);
  wallZ(-0.4, 2.65, -5.3, 0, H, ET);
  wallZ(2.65, 3.35, -5.3, 0, 1.1, ET);
  wallZ(2.65, 3.35, -5.3, 2.1, H, ET);
  wallZ(3.35, 3.7, -5.3, 0, H, ET);
  /* east wall x = 5.3: kitchen window */
  wallZ(-3.9, -2.0, 5.3, 0, H, ET);
  wallZ(-2.0, -0.4, 5.3, 0, 1.15, ET);
  wallZ(-2.0, -0.4, 5.3, 2.05, H, ET);
  wallZ(-0.4, 3.7, 5.3, 0, H, ET);

  /* corner posts and exterior trim */
  [[-5.3, -3.9], [5.3, -3.9], [-5.3, 3.7], [5.3, 3.7]].forEach(([x, z]) => box(0.24, H + 0.1, 0.24, darkWood, x, (H + 0.1) / 2, z));
  box(10.9, 0.16, 0.16, darkWood, 0, 2.72, 3.78);
  box(10.9, 0.16, 0.16, darkWood, 0, 2.72, -3.98);
  box(10.8, 0.54, 0.05, darkWood, 0, 0.45, -3.99);
  box(0.05, 0.54, 7.6, darkWood, -5.39, 0.45, -0.1);

  /* ---------- thatched roof, snow cap and gables ---------- */
  const roofAng = Math.atan2(2.15, 4.35);
  box(11.9, 0.28, 5.18, thatchTop, 0, 3.96, 2.18, { rx: roofAng, receive: false });
  box(11.9, 0.28, 5.18, thatchTop, 0, 3.96, -2.38, { rx: -roofAng, receive: false });
  box(11.5, 0.13, 4.9, snowCap, 0, 4.15, 2.2, { rx: roofAng, cast: false, receive: false });
  box(11.5, 0.13, 4.9, snowCap, 0, 4.15, -2.36, { rx: -roofAng, cast: false, receive: false });
  box(11.95, 0.36, 0.24, thatchEdge, 0, 2.88, 4.43);
  box(11.95, 0.36, 0.24, thatchEdge, 0, 2.88, -4.63);
  box(12.0, 0.36, 0.62, thatchEdge, 0, 5.12, -0.1);
  box(11.8, 0.15, 0.56, snowCap, 0, 5.36, -0.1, { cast: false, receive: false });
  box(11.9, 0.2, 0.44, darkWood, 0, 4.74, -0.1);
  /* crossed ridge sticks */
  [-4.5, -1.5, 1.5, 4.5].forEach(x => {
    cyl(0.035, 0.035, 0.85, 6, darkWood, x, 5.24, -0.38, { rx: 0.55 });
    cyl(0.035, 0.035, 0.85, 6, darkWood, x, 5.24, 0.18, { rx: -0.55 });
  });
  /* triangular gable ends */
  const gableShape = new T.Shape();
  gableShape.moveTo(-4.1, 0); gableShape.lineTo(4.1, 0); gableShape.lineTo(0, 2.18); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#e9e1d2", { side: "double", map: textures.plaster({ base: "#e9e1d2", seed: 33 }) });
  [-5.28, 5.28].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 2.8, -0.1); g.rotation.y = Math.PI / 2; g.castShadow = true; g.receiveShadow = true;
    ctx.scene.add(g);
    box(0.16, 2.3, 0.18, darkWood, x + (x > 0 ? 0.06 : -0.06), 3.82, -0.1);
    box(0.16, 0.16, 4.95, darkWood, x + (x > 0 ? 0.06 : -0.06), 3.92, 2.2, { rx: roofAng });
    box(0.16, 0.16, 4.95, darkWood, x + (x > 0 ? 0.06 : -0.06), 3.92, -2.38, { rx: -roofAng });
  });

  /* ---------- engawa deck, lean-to roof and posts ---------- */
  box(9.9, 0.13, 1.22, deckWood, 0, 0.155, 4.36);
  box(9.96, 0.12, 0.12, darkWood, 0, 0.08, 5.0);
  box(10.5, 0.13, 1.85, thatchEdge, 0, 2.58, 4.47, { rx: 0.17 });
  box(10.4, 0.12, 1.68, snowCap, 0, 2.74, 4.47, { rx: 0.17, cast: false, receive: false });
  const postXs = [-4.75, -2.35, 0, 2.35, 4.75];
  postXs.forEach(x => {
    cyl(0.07, 0.085, 2.1, 8, darkWood, x, 1.27, 4.88);
    box(0.3, 0.1, 0.3, stoneMat, x, 0.05, 4.88, { cast: false });
  });
  box(9.55, 0.08, 0.09, midWood, 0, 2.28, 4.88);
  box(9.65, 0.07, 0.08, midWood, 0, 0.94, 4.92);
  [-3.55, -1.25, 1.2, 3.55].forEach(x => box(0.045, 0.72, 0.045, midWood, x, 0.58, 4.92));
  /* bench, folded blanket and potted pine on the engawa */
  rbox(1.35, 0.08, 0.46, 0.025, midWood, 2.6, 0.68, 4.38);
  [-1.25, 1.25].forEach(ox => [-.15, .15].forEach(oz => box(0.08, 0.42, 0.08, darkWood, 2.6 + ox, 0.46, 4.38 + oz)));
  rbox(0.44, 0.11, 0.36, 0.04, indigo, 2.85, 0.78, 4.38);
  cyl(0.19, 0.15, 0.34, 10, ceramic, -4.35, 0.42, 4.45);
  sphere(0.26, greenDark, -4.35, 0.78, 4.45, { sx: 1.0, sy: 1.15, sz: 1.0, seg: 10 });
  sphere(0.18, snowCap, -4.35, 0.98, 4.45, { sx: 1.05, sy: .35, sz: 1.05, seg: 9, cast: false });
  /* hanging paper lantern on the engawa */
  box(0.06, 0.06, 0.5, darkWood, -1.9, 2.36, 4.62, { cast: false });
  cyl(0.012, 0.012, 0.2, 5, darkWood, -1.9, 2.24, 4.62, { cast: false });
  cyl(0.1, 0.1, 0.26, 12, lampMat, -1.9, 2.02, 4.62);

  /* ---------- window and door details ---------- */
  /* entry sliding door parked left, with step */
  box(1.05, 1.94, 0.055, darkWood, -4.86, 1.14, -3.84);
  box(0.78, 1.62, 0.06, mat("#6f7f6e", { map: textures.wood({ base: "#6f7f6e", dark: "#55654f", light: "#8b9b86", planks: 3, rx: 1, ry: 2, seed: 7 }), roughness: .7 }), -4.88, 1.18, -3.82);
  box(0.08, 1.98, 0.12, darkWood, -4.45, 1.17, -3.85);
  box(0.08, 1.98, 0.12, darkWood, -3.15, 1.17, -3.85);
  box(1.4, 0.09, 0.18, darkWood, -3.8, 2.1, -3.85);
  box(1.25, 0.14, 0.55, pathStone, -3.8, 0.06, -4.3);
  /* living north shoji window */
  plane(1.55, 1.05, shojiMat, -1.1, 1.6, -3.8);
  box(1.7, 0.07, 0.1, darkWood, -1.1, 1.1, -3.82);
  box(1.7, 0.07, 0.1, darkWood, -1.1, 2.11, -3.82);
  box(0.07, 1.05, 0.1, darkWood, -1.91, 1.6, -3.82);
  box(0.07, 1.05, 0.1, darkWood, -0.29, 1.6, -3.82);
  box(0.05, 1.02, 0.06, darkWood, -1.1, 1.6, -3.79);
  /* kitchen north window */
  plane(1.72, 0.88, glassMat, 3.25, 1.62, -3.8);
  box(1.88, 0.08, 0.11, darkWood, 3.25, 1.16, -3.83);
  box(1.88, 0.08, 0.11, darkWood, 3.25, 2.08, -3.83);
  box(0.07, 0.88, 0.1, darkWood, 2.37, 1.62, -3.83);
  box(0.07, 0.88, 0.1, darkWood, 4.13, 1.62, -3.83);
  box(0.045, 0.85, 0.06, darkWood, 3.25, 1.62, -3.78);
  /* west living shoji window */
  plane(1.95, 1.1, shojiMat, -5.2, 1.58, -1.4, { ry: Math.PI / 2 });
  box(0.1, 0.07, 2.1, darkWood, -5.23, 1.03, -1.4);
  box(0.1, 0.07, 2.1, darkWood, -5.23, 2.13, -1.4);
  box(0.1, 1.1, 0.07, darkWood, -5.23, 1.58, -2.37);
  box(0.1, 1.1, 0.07, darkWood, -5.23, 1.58, -0.43);
  /* west tatami small shoji */
  plane(0.66, 0.95, shojiMat, -5.2, 1.6, 3.0, { ry: Math.PI / 2 });
  box(0.1, 0.07, 0.78, darkWood, -5.23, 1.11, 3.0);
  box(0.1, 0.07, 0.78, darkWood, -5.23, 2.09, 3.0);
  /* south tatami window */
  plane(1.55, 1.15, shojiMat, -3.8, 1.55, 3.61);
  box(1.7, 0.07, 0.1, darkWood, -3.8, 0.95, 3.63);
  box(1.7, 0.07, 0.1, darkWood, -3.8, 2.15, 3.63);
  box(0.07, 1.15, 0.1, darkWood, -4.61, 1.55, 3.63);
  box(0.07, 1.15, 0.1, darkWood, -2.99, 1.55, 3.63);
  /* wide south opening to the engawa: parked shoji panel and tracks */
  box(2.0, 0.08, 0.14, darkWood, -2.72, 2.36, 3.7);
  box(0.08, 2.2, 0.14, darkWood, -2.72, 1.28, 3.7);
  box(0.08, 2.2, 0.14, darkWood, 1.22, 1.28, 3.7);
  box(4.0, 0.05, 0.1, midWood, -0.75, 0.2, 3.72);
  box(0.82, 2.12, 0.06, shojiMat, 0.72, 1.25, 3.66);
  /* east kitchen window */
  plane(1.52, 0.85, glassMat, 5.2, 1.6, -1.2, { ry: -Math.PI / 2 });
  box(0.1, 0.07, 1.68, darkWood, 5.23, 1.14, -1.2);
  box(0.1, 0.07, 1.68, darkWood, 5.23, 2.06, -1.2);
  box(0.1, 0.85, 0.07, darkWood, 5.23, 1.6, -2.01);
  box(0.1, 0.85, 0.07, darkWood, 5.23, 1.6, -0.39);
  /* bath frosted window */
  plane(1.16, 0.66, frostedMat, 3.7, 1.87, 3.61);
  box(1.3, 0.07, 0.1, darkWood, 3.7, 1.51, 3.63);
  box(1.3, 0.07, 0.1, darkWood, 3.7, 2.23, 3.63);
  box(0.07, 0.66, 0.1, darkWood, 3.11, 1.87, 3.63);
  box(0.07, 0.66, 0.1, darkWood, 4.29, 1.87, 3.63);
  /* exterior window sills with snow */
  box(1.36, 0.06, 0.18, darkWood, 3.7, 1.45, 3.76, { cast: false });
  box(1.06, 0.05, 0.14, snowCap, 3.7, 1.505, 3.8, { cast: false });
  box(1.92, 0.06, 0.16, darkWood, 3.25, 1.09, -3.95, { cast: false });
  box(1.86, 0.055, 0.14, snowCap, 3.25, 1.147, -3.96, { cast: false });
  box(0.16, 0.06, 1.72, darkWood, 5.35, 1.07, -1.2, { cast: false });
  box(0.14, 0.05, 1.66, snowCap, 5.36, 1.125, -1.2, { cast: false });
  box(1.7, 0.06, 0.16, darkWood, -3.8, 0.88, 3.75, { cast: false });
  box(1.64, 0.05, 0.14, snowCap, -3.8, 0.935, 3.76, { cast: false });

  /* ---------- interior partitions ---------- */
  /* x = 1.62 partition with kitchen and corridor openings */
  wallZ(-3.9, -2.8, 1.62, FY, H, 0.12, inWall);
  wallZ(-2.8, -1.65, 1.62, 2.08, H, 0.12, inWall);
  wallZ(-1.65, 2.25, 1.62, FY, H, 0.12, inWall);
  wallZ(2.25, 3.1, 1.62, 2.08, H, 0.12, inWall);
  wallZ(3.1, 3.7, 1.62, FY, H, 0.12, inWall);
  /* z = 2.1 partition between living room and tatami room */
  wallX(-5.3, -2.8, 2.1, FY, H, 0.12, inWall);
  wallX(-2.8, 0.6, 2.1, 2.22, H, 0.12, inWall);
  wallX(0.6, 1.62, 2.1, FY, H, 0.12, inWall);
  /* bath walls: z = 2.1 and x = 2.6 with doorway */
  wallX(2.66, 5.3, 2.1, FY, H, 0.12, inWall);
  wallZ(2.1, 2.65, 2.6, FY, H, 0.12, inWall);
  wallZ(2.65, 3.35, 2.6, 2.05, H, 0.12, inWall);
  wallZ(3.35, 3.7, 2.6, FY, H, 0.12, inWall);
  /* door frames: kitchen, tatami-corridor, bath */
  box(0.18, 2.0, 0.09, darkWood, 1.62, 1.16, -2.8);
  box(0.18, 2.0, 0.09, darkWood, 1.62, 1.16, -1.65);
  box(0.18, 0.1, 1.24, darkWood, 1.62, 2.1, -2.225);
  box(0.18, 2.0, 0.09, darkWood, 1.62, 1.16, 2.25);
  box(0.18, 2.0, 0.09, darkWood, 1.62, 1.16, 3.1);
  box(0.18, 0.1, 0.94, darkWood, 1.62, 2.1, 2.675);
  box(0.09, 1.95, 0.18, darkWood, 2.6, 1.14, 2.65);
  box(0.09, 1.95, 0.18, darkWood, 2.6, 1.14, 3.35);
  box(0.09, 0.1, 0.78, darkWood, 2.6, 2.07, 3.0);
  box(0.09, 0.08, 1.2, darkWood, 2.6, 2.34, 2.9);
  /* parked kitchen sliding door on the kitchen side of the partition */
  box(0.055, 1.9, 0.08, darkWood, 1.72, 1.14, -1.59);
  box(0.055, 1.9, 0.08, darkWood, 1.72, 1.14, -0.71);
  box(0.055, 0.11, 0.8, darkWood, 1.72, 2.04, -1.15);
  box(0.055, 0.16, 0.8, darkWood, 1.72, 0.25, -1.15);
  plane(0.8, 1.68, glassMat, 1.72, 1.18, -1.15, { ry: Math.PI / 2, cast: false });
  /* parked bath sliding door over the wall south of its opening */
  box(0.055, 1.86, 0.62, frostedMat, 2.53, 1.12, 2.35);
  box(0.07, 1.94, 0.07, darkWood, 2.53, 1.14, 2.04);
  /* half-drawn fusuma at the living-to-tatami opening */
  box(0.02, 1.94, 0.72, mat("#d8d0bc", { map: textures.fabric({ base: "#d8d0bc", dark: "#b3a98f", light: "#ece4d0", rx: 1, ry: 2 }), roughness: .9, side: "double" }), 0.22, 1.17, 2.1, { ry: Math.PI / 2 });
  box(0.06, 0.08, 2.5, darkWood, -1.1, 2.24, 2.1);

  /* ---------- floors ---------- */
  plane(6.92, 5.92, floorWood, -1.84, FY + 0.003, -0.9, { rx: -Math.PI / 2 });
  plane(6.92, 1.52, tatamiMat, -1.84, FY + 0.006, 2.94, { rx: -Math.PI / 2 });
  box(6.92, 0.045, 0.1, darkWood, -1.84, FY + 0.02, 2.14);
  plane(3.58, 5.9, kitchenWood, 3.45, FY + 0.003, -0.9, { rx: -Math.PI / 2 });
  plane(0.9, 1.63, kitchenWood, 2.14, FY + 0.003, 2.865, { rx: -Math.PI / 2 });
  plane(2.56, 1.5, bathFloorMat, 3.95, FY + 0.006, 2.9, { rx: -Math.PI / 2 });
  plane(1.62, 1.06, mat("#b9bab8", { map: textures.stone({ photo: "stonefloor", base: "#b9bab8", rx: 3, ry: 2 }), roughness: .74 }), -3.82, FY + 0.012, -3.25, { rx: -Math.PI / 2 });

  /* ---------- ceiling, exposed beams, posts and lamp fittings ---------- */
  box(10.7, 0.09, 7.7, ceilingMat, 0, 2.79, -0.1);
  [-2.55, -0.7, 1.15, 2.85].forEach(z => box(10.4, 0.18, 0.17, darkWood, 0, 2.62, z));
  box(0.17, 0.17, 7.4, darkWood, -2.0, 2.61, -0.1);
  box(0.17, 0.17, 7.4, darkWood, 1.0, 2.61, -0.1);
  box(0.17, 0.17, 7.4, darkWood, 3.55, 2.61, -0.1);
  [[-4.4, 3.55], [-4.4, -2.1], [4.4, -2.3], [4.4, 1.8]].forEach(([x, z]) => box(0.15, 2.57, 0.15, darkWood, x, 1.465, z));

  /* ---------- living room: sunken irori, cushions, tansu and winter light ---------- */
  const IX = -1.2, IZ = 0.75;
  box(1.72, 0.18, 1.72, darkWood, IX, FY + 0.09, IZ, { cast: false });
  box(1.42, 0.1, 1.42, emberBed, IX, FY + 0.2, IZ, { cast: false });
  box(1.18, 0.06, 1.18, ashBed, IX, FY + 0.25, IZ, { cast: false });
  /* raised wooden rim */
  box(1.85, 0.14, 0.16, darkWood, IX, FY + 0.29, IZ - 0.86);
  box(1.85, 0.14, 0.16, darkWood, IX, FY + 0.29, IZ + 0.86);
  box(0.16, 0.14, 1.56, darkWood, IX - 0.86, FY + 0.29, IZ);
  box(0.16, 0.14, 1.56, darkWood, IX + 0.86, FY + 0.29, IZ);
  /* embers and ash */
  const emberMat = mat("#ff8a38", { emissive: "#ff6a1c", emissiveIntensity: 2.1, roughness: .7 });
  const embers = [];
  [[-.26, -.12, .12], [.2, -.18, .1], [-.05, .22, .13], [.3, .12, .09], [-.34, .16, .08], [.05, -.32, .1]].forEach(([ox, oz, r]) => {
    const e = sphere(r, emberMat, IX + ox, FY + 0.3, IZ + oz, { sx: 1.3, sy: .55, sz: 1.1, seg: 8, cast: false });
    embers.push(e);
  });
  box(0.85, 0.05, 0.12, black, IX, FY + 0.3, IZ - 0.18, { ry: 0.35, cast: false });
  box(0.78, 0.05, 0.1, black, IX, FY + 0.31, IZ + 0.14, { ry: -0.5, cast: false });
  /* iron kettle and pot hook */
  const pot = cyl(0.21, 0.25, 0.29, 16, iron, IX, 0.84, IZ);
  sphere(0.21, iron, IX, 1.0, IZ, { sy: .28, sx: 1.0, sz: 1.0, seg: 12 });
  cyl(0.035, 0.045, 0.3, 8, iron, IX + 0.25, 0.92, IZ, { rz: -0.9 });
  cyl(0.14, 0.1, 0.07, 12, iron, IX, 1.11, IZ);
  box(0.3, 0.04, 0.04, iron, IX, 0.72, IZ);
  cyl(0.022, 0.022, 0.62, 6, iron, IX, 1.35, IZ);
  cyl(0.012, 0.012, 1.2, 6, iron, IX, 2.0, IZ);
  box(0.64, 0.07, 0.06, midWood, IX, 2.28, IZ);
  cyl(0.055, 0.045, 1.0, 6, darkWood, IX + 0.27, 1.5, IZ, { rz: 0.26 });
  /* round cushions around the hearth */
  rbox(0.66, 0.11, 0.66, 0.05, indigo, IX - 1.05, FY + 0.075, IZ);
  rbox(0.66, 0.11, 0.66, 0.05, indigo, IX + 1.05, FY + 0.075, IZ);
  rbox(0.66, 0.11, 0.66, 0.05, ochre, IX, FY + 0.075, IZ - 1.05);
  rbox(0.66, 0.11, 0.66, 0.05, ochre, IX, FY + 0.075, IZ + 1.05);
  /* tansu chest and small shelves along the west wall */
  box(0.56, 1.02, 1.38, midWood, -4.93, FY + 0.51, 0.95);
  [0.28, 0.53, 0.78].forEach((y, i) => {
    box(0.05, 0.21, 1.2, cabinetWood, -4.64, FY + y, 0.95);
    box(0.035, 0.04, 0.22, iron, -4.61, FY + y, 0.95 + (i % 2 ? -0.22 : 0.22));
  });
  cyl(0.11, 0.14, 0.32, 12, ceramic, -4.87, FY + 1.17, 0.62);
  cyl(0.04, 0.055, 0.28, 8, ceramic, -4.87, FY + 1.48, 0.62);
  box(0.14, 0.22, 0.14, darkWood, -4.8, FY + 1.28, 1.28);
  /* wall scroll and low bench in the north-west corner */
  plane(0.5, 1.15, scrollMat, -2.35, 1.72, -3.8);
  box(0.62, 0.05, 0.06, darkWood, -2.35, 2.31, -3.79);
  box(0.06, 0.34, 0.4, mat("#8c8470", { roughness: .9 }), -2.35, 1.95, -3.78, { cast: false });
  box(0.06, 0.06, 0.26, mat("#3b403e", { roughness: .9 }), -2.35, 1.56, -3.78, { cast: false });
  box(1.15, 0.12, 0.36, midWood, -1.1, FY + 0.45, -3.55);
  [[-1.58, -3.55], [-.62, -3.55]].forEach(([x, z]) => box(0.1, 0.36, 0.3, darkWood, x, FY + 0.18, z));
  rbox(0.8, 0.08, 0.36, 0.04, indigo, -1.1, FY + 0.55, -3.55);
  /* firewood stack along the north wall */
  [[-2.62, 0.265], [-2.47, 0.265], [-2.32, 0.265], [-2.545, 0.385], [-2.395, 0.385], [-2.47, 0.505]].forEach(([x, y]) => cyl(0.07, 0.07, 0.46, 8, bark, x, y, -3.58, { rx: Math.PI / 2 }));
  /* hanging lamp over the living room */
  cyl(0.018, 0.018, 0.58, 6, darkWood, -2.95, 2.42, -1.1);
  cyl(0.05, 0.28, 0.28, 16, lampMat, -2.95, 2.02, -1.1);
  /* steam puffs above the kettle */
  const steam = [];
  for (let i = 0; i < 6; i++) {
    const sp = sphere(0.12 + i * 0.014, basic("#ffffff", { transparent: true, opacity: 0.0, depthWrite: false }), IX, 1.2 + i * 0.14, IZ, { seg: 8, cast: false, receive: false });
    steam.push(sp);
  }

  /* ---------- kitchen: rebuilt cabinets, sink, cooktop and window ---------- */
  /* base cabinets along the north wall */
  rbox(2.5, 0.82, 0.58, 0.02, cabinetWood, 3.45, FY + 0.41, -3.45);
  box(2.42, 0.07, 0.66, counterMat, 3.35, FY + 0.86, -3.43);
  box(2.36, 0.09, 0.46, darkWood, 3.45, FY + 0.065, -3.5, { cast: false });
  [2.45, 3.1, 3.75, 4.4].forEach((x, i) => {
    if (i === 1) return;
    box(0.56, 0.68, 0.035, cabDoor, x, FY + 0.42, -3.15);
    box(0.16, 0.03, 0.03, iron, x, FY + 0.7, -3.11);
  });
  /* sink and faucet */
  box(0.8, 0.06, 0.46, metal, 3.42, FY + 0.88, -3.43);
  box(0.66, 0.03, 0.34, metal, 3.42, FY + 0.875, -3.43);
  cyl(0.025, 0.03, 0.34, 8, metal, 3.08, FY + 1.08, -3.55);
  cyl(0.022, 0.022, 0.36, 8, metal, 3.25, FY + 1.23, -3.55, { rz: Math.PI / 2 });
  cyl(0.02, 0.025, 0.16, 8, metal, 3.43, FY + 1.17, -3.55);
  /* base cabinets and counter along the east wall */
  rbox(0.58, 0.82, 2.95, 0.02, cabinetWood, 4.92, FY + 0.41, -1.7);
  box(0.66, 0.07, 3.07, counterMat, 4.89, FY + 0.86, -1.7);
  box(0.46, 0.09, 2.85, darkWood, 4.94, FY + 0.065, -1.7, { cast: false });
  [-2.75, -2.1, -1.45, -0.8, -0.3].forEach((z, i) => {
    box(0.035, 0.68, 0.56, cabDoor, 4.61, FY + 0.42, z);
    box(0.03, 0.03, 0.16, iron, 4.57, FY + 0.7, z + 0.14);
  });
  /* cooktop, burner rings and a pot */
  box(0.52, 0.04, 0.68, black, 4.89, FY + 0.915, -1.35);
  [[4.89, -1.52], [4.89, -1.16]].forEach(([x, z]) => cyl(0.15, 0.15, 0.025, 14, iron, x, FY + 0.95, z));
  cyl(0.17, 0.19, 0.2, 14, metal, 4.89, FY + 1.06, -1.52);
  sphere(0.16, metal, 4.89, FY + 1.17, -1.52, { sy: .3, seg: 10 });
  cyl(0.1, 0.11, 0.12, 12, iron, 4.89, FY + 1.01, -1.16);
  /* range hood and duct over the cooktop */
  rbox(0.62, 0.2, 0.8, 0.03, metal, 4.92, 2.1, -1.35);
  box(0.22, 0.58, 0.22, metal, 5.08, 2.5, -1.35);
  /* utensil crock, cutting board, jars on the counter */
  cyl(0.09, 0.075, 0.24, 10, white, 4.55, FY + 1.02, -2.5);
  [-0.05, 0.02, 0.07].forEach((o, i) => cyl(0.015, 0.015, 0.26, 5, midWood, 4.55 + o, FY + 1.23, -2.5 + o * 0.5, { rz: o * 2.2 }));
  box(0.42, 0.035, 0.28, midWood, 2.35, FY + 0.93, -3.42, { ry: 0.08 });
  [[2.72, -3.5, 0.1, 0.2], [2.94, -3.5, 0.09, 0.16]].forEach(([x, z, r, h]) => {
    cyl(r, r, h, 10, ceramic, x, FY + 0.92 + h / 2, z);
    cyl(r * .8, r * .8, 0.025, 10, darkWood, x, FY + 0.93 + h, z);
  });
  /* open wall shelf and mugs on the east wall */
  box(0.3, 0.055, 1.2, midWood, 5.13, FY + 1.72, 0.35);
  [0.0, 0.32, 0.65].forEach((z, i) => {
    cyl(0.085, 0.075, 0.11, 10, i % 2 ? white : ceramic, 5.1, FY + 1.8, z + 0.16);
    cyl(0.07, 0.07, 0.035, 10, midWood, 5.1, FY + 1.875, z + 0.16);
  });
  cylinderShelfHooks();
  function cylinderShelfHooks() {
    [0.1, 0.58].forEach(z => box(0.26, 0.04, 0.05, iron, 5.13, FY + 1.65, z));
  }
  /* prep table, stools and a bowl */
  box(1.05, 0.07, 0.7, midWood, 2.85, FY + 0.78, 0.65);
  [[2.42, 0.38], [3.28, 0.38], [2.42, 0.92], [3.28, 0.92]].forEach(([x, z]) => box(0.075, 0.74, 0.075, darkWood, x, FY + 0.39, z));
  [2.62, 3.05].forEach(x => {
    cyl(0.17, 0.15, 0.045, 12, darkWood, x, FY + 0.47, 1.12);
    [[-.12, -.1], [.12, -.1], [-.12, .1], [.12, .1]].forEach(([ox, oz]) => cyl(0.022, 0.026, 0.44, 6, darkWood, x + ox, FY + 0.24, 1.12 + oz));
  });
  cyl(0.14, 0.09, 0.075, 12, ceramic, 2.95, FY + 0.86, 0.62);
  sphere(0.055, mat("#d9a54f", { roughness: .7 }), 2.9, FY + 0.92, 0.6, { seg: 8 });
  sphere(0.055, mat("#d9a54f", { roughness: .7 }), 2.98, FY + 0.92, 0.65, { seg: 8 });
  /* fridge near the south-east corner of the kitchen */
  rbox(0.68, 1.62, 0.66, 0.045, white, 4.83, FY + 0.81, 1.12);
  box(0.03, 0.74, 0.58, white, 4.485, FY + 1.18, 1.12);
  box(0.03, 0.72, 0.58, white, 4.485, FY + 0.42, 1.12);
  box(0.028, 0.28, 0.03, iron, 4.455, FY + 1.26, 0.88);
  box(0.028, 0.24, 0.03, iron, 4.455, FY + 0.5, 0.88);
  /* kitchen pendant and counter light */
  cyl(0.016, 0.016, 0.42, 6, darkWood, 3.15, 2.48, -1.6);
  cyl(0.04, 0.25, 0.25, 14, lampMat, 3.15, 2.14, -1.6);

  /* ---------- tatami room: low table, tea set, cushions and alcove ---------- */
  rbox(1.15, 0.085, 0.72, 0.02, midWood, -1.85, FY + 0.4, 2.9);
  box(1.0, 0.07, 0.05, darkWood, -1.85, FY + 0.33, 2.59);
  box(1.0, 0.07, 0.05, darkWood, -1.85, FY + 0.33, 3.21);
  box(0.05, 0.07, 0.5, darkWood, -2.36, FY + 0.33, 2.9);
  box(0.05, 0.07, 0.5, darkWood, -1.34, FY + 0.33, 2.9);
  [[-2.36, 2.62], [-1.34, 2.62], [-2.36, 3.18], [-1.34, 3.18]].forEach(([x, z]) => box(0.07, 0.34, 0.07, darkWood, x, FY + 0.19, z));
  const teapot = sphere(0.1, ceramic, -1.98, FY + 0.5, 2.9, { sy: .92, seg: 12 });
  sphere(0.065, ceramic, -1.98, FY + 0.59, 2.9, { sy: .4, seg: 10 });
  cyl(0.02, 0.028, 0.16, 8, ceramic, -1.87, FY + 0.52, 2.9, { rz: -0.95 });
  cyl(0.024, 0.02, 0.08, 8, ceramic, -2.08, FY + 0.54, 2.9, { rz: 1.0 });
  [[-1.58, 2.82], [-1.46, 3.0]].forEach(([x, z]) => {
    cyl(0.04, 0.032, 0.075, 10, white, x, FY + 0.48, z);
    cyl(0.032, 0.032, 0.012, 10, mat("#7f8f6c", { roughness: .5 }), x, FY + 0.52, z);
  });
  box(0.42, 0.025, 0.24, darkWood, -1.86, FY + 0.465, 2.9);
  rbox(0.66, 0.11, 0.66, 0.05, ochre, -2.8, FY + 0.075, 2.9);
  rbox(0.66, 0.11, 0.66, 0.05, indigo, -0.95, FY + 0.075, 2.9);
  /* shallow alcove with hanging scroll and branch vase */
  box(1.35, 0.16, 0.52, midWood, -4.35, FY + 0.08, 2.72);
  box(0.22, 2.02, 0.12, darkWood, -5.0, 1.19, 2.42);
  box(0.22, 2.02, 0.12, darkWood, -3.68, 1.19, 2.42);
  box(1.55, 0.16, 0.16, darkWood, -4.34, 2.29, 2.44);
  plane(0.55, 1.15, scrollMat2, -4.34, 1.62, 2.42);
  box(0.06, 0.38, 0.04, mat("#363d3a", { roughness: .9 }), -4.38, 1.82, 2.394, { cast: false });
  box(0.05, 0.05, 0.04, mat("#8f3e2a", { roughness: .8 }), -4.32, 1.44, 2.394, { cast: false });
  cyl(0.11, 0.14, 0.34, 12, ceramic, -3.98, FY + 0.34, 2.72);
  cyl(0.015, 0.02, 0.7, 5, bark, -3.96, FY + 0.78, 2.72, { rz: 0.12 });
  cyl(0.01, 0.014, 0.42, 5, bark, -3.82, FY + 0.92, 2.72, { rz: -0.65 });
  [[-3.86, FY + 1.0], [-3.72, FY + 0.86], [-3.94, FY + 1.08]].forEach(([x, y]) => sphere(0.035, basic("#d9c5bd"), x, y, 2.72, { seg: 7, cast: false }));
  /* ceiling light in the tatami room */
  cyl(0.015, 0.015, 0.34, 6, darkWood, -0.4, 2.6, 2.75);
  cyl(0.3, 0.36, 0.18, 18, lampMat, -0.4, 2.34, 2.75);

  /* ---------- bath: tiles, hinoki tub, washing stool and mirror ---------- */
  /* tiled walls on the inside faces of the bath */
  plane(2.5, 2.3, bathTile, 3.95, FY + 1.2, 3.61, { ry: Math.PI });
  plane(1.5, 2.3, bathTile, 2.67, FY + 1.2, 2.9, { ry: Math.PI / 2 });
  box(0.16, 0.05, 2.56, bathTile, 3.95, FY + 0.9, 2.1);
  /* wooden soaking tub with open rim and water */
  rbox(1.72, 0.62, 0.88, 0.07, hinoki, 4.15, FY + 0.37, 3.08);
  plane(1.5, 0.66, bathWaterMat, 4.15, FY + 0.705, 3.08, { rx: -Math.PI / 2, cast: false });
  box(1.76, 0.12, 0.12, hinoki, 4.15, FY + 0.68, 2.66);
  box(1.76, 0.12, 0.12, hinoki, 4.15, FY + 0.68, 3.5);
  box(0.12, 0.12, 0.66, hinoki, 3.29, FY + 0.68, 3.08);
  box(0.12, 0.12, 0.66, hinoki, 5.01, FY + 0.68, 3.08);
  cyl(0.022, 0.022, 0.24, 6, metal, 4.15, FY + 0.9, 2.86);
  /* washing stool, bucket, faucet and mirror */
  box(0.42, 0.06, 0.28, hinoki, 3.0, FY + 0.3, 2.92);
  [[-0.16, -0.1], [0.16, -0.1], [-0.16, 0.1], [0.16, 0.1]].forEach(([ox, oz]) => box(0.045, 0.2, 0.045, hinoki, 3.0 + ox, FY + 0.15, 2.92 + oz));
  cyl(0.14, 0.11, 0.24, 12, hinoki, 2.83, FY + 0.14, 2.52);
  cyl(0.018, 0.022, 0.26, 6, metal, 3.0, FY + 1.08, 2.2, { rx: Math.PI / 2 });
  box(0.55, 0.7, 0.035, mirrorMat, 3.0, FY + 1.55, 2.16);
  box(0.59, 0.045, 0.05, darkWood, 3.0, FY + 1.9, 2.17);
  box(0.59, 0.045, 0.05, darkWood, 3.0, FY + 1.2, 2.17);
  /* towel rail and folded towels on the south wall */
  cyl(0.018, 0.018, 0.72, 6, metal, 2.95, FY + 1.42, 2.4, { rz: Math.PI / 2 });
  rbox(0.22, 0.4, 0.1, 0.04, towelMat, 2.95, FY + 1.22, 2.4);
  rbox(0.22, 0.42, 0.1, 0.04, indigo, 3.28, FY + 1.23, 2.4);
  /* small wooden shelf with soap bottles */
  box(0.72, 0.045, 0.2, hinoki, 2.88, FY + 0.78, 2.58);
  [2.65, 2.85, 3.05].forEach((x, i) => {
    cyl(0.035, 0.04, 0.16 + (i % 2) * 0.04, 8, i % 2 ? ceramic : white, x, FY + 0.89, 2.58);
  });

  /* ---------- soft snow-country animation: fire, steam and lantern glow ---------- */
  if (!reduce) {
    fireLight.intensity = 0.92;
    lanternGlow.emissiveIntensity = 0.72;
    ctx.onFrame((now) => {
      const t = now * 0.001;
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        const s = 1 + Math.sin(t * 4.2 + i * 1.7) * 0.12;
        e.scale.set(1.3 * s, 0.55 * s, 1.1 * s);
      }
      for (let i = 0; i < steam.length; i++) {
        const p = ((t * 0.16 + i / steam.length) % 1 + 1) % 1;
        const sp = steam[i];
        sp.position.set(IX + Math.sin(p * 6.3 + i * 1.9) * 0.08 + p * 0.06, 1.22 + p * 0.78, IZ + Math.cos(p * 5.1 + i) * 0.06);
        const sc = 0.7 + p * 1.8;
        sp.scale.set(sc, sc * 0.9, sc);
        sp.material.opacity = Math.max(0, Math.min(0.15, p * 0.42) * (1 - p) * (1 - p));
      }
    });
  }

  return {
    fov: 61,
    exposure: 0.94,
    shots: [
      {
        key: "Arrival", title: "A snow-country farmhouse in Otari",
        text: "A steep thatched roof and deep snowy yard mark this Otari farmhouse, with the storehouse beside the cedar hills.",
        eye: V(-9.4, 1.8, 9.0), look: V(-0.4, 2.1, 0.2), hold: 3.4
      },
      {
        key: "Irori", title: "The sunken irori and iron kettle",
        text: "The sunken irori sits at the centre of this living room, its iron kettle hanging above glowing embers and smoke-stained beams.",
        eye: V(-3.6, 1.72, 1.25), look: V(-1.15, 1.0, 0.75), hold: 3.2, travel: 5.2,
        via: [V(-5.8, 1.78, 6.9), V(-2.8, 1.74, 5.8), V(-1.0, 1.7, 4.4), V(-1.0, 1.68, 3.2), V(-1.35, 1.68, 2.25)],
        lookVia: [V(-1.2, 1.4, 4.2), V(-1.2, 1.1, 1.5)]
      },
      {
        key: "Kitchen", title: "A rebuilt kitchen for winter cooking",
        text: "The renovation rebuilds the kitchen with warm wood cabinets, a compact sink, a new cooktop and a bright window over the counter.",
        eye: V(2.55, 1.72, 0.65), look: V(4.1, 1.05, -2.8), hold: 3.1, travel: 4.8,
        via: [V(-1.6, 1.7, 1.0), V(-0.2, 1.7, -0.6), V(0.3, 1.7, -2.25), V(1.62, 1.7, -2.25), V(2.3, 1.7, -1.6)],
        lookVia: [V(2.4, 1.3, -1.4), V(3.6, 1.1, -2.4)]
      },
      {
        key: "Tatami", title: "Tatami room facing the engawa",
        text: "New tatami mats cover the south room of the home, where a low table and tea set sit beside shoji screens facing the engawa.",
        eye: V(0.2, 1.66, 2.95), look: V(-2.4, 0.95, 2.85), hold: 3.1, travel: 4.6,
        via: [V(2.15, 1.68, 1.3), V(2.13, 1.68, 2.55), V(1.62, 1.68, 2.7)],
        lookVia: [V(2.0, 1.3, 2.6), V(-.8, 1.05, 2.85)]
      },
      {
        key: "Bath", title: "A warm bath after the snow",
        text: "The bath pairs pale tiles with a deep wooden soaking tub, a washing stool and a frosted window against the snow.",
        eye: V(2.15, 1.62, 2.95), look: V(4.15, 0.9, 3.0), hold: 3.0, travel: 4.0,
        via: [V(1.0, 1.64, 2.9), V(1.62, 1.64, 2.72)],
        lookVia: [V(1.9, 1.1, 2.95), V(3.4, 0.95, 3.0)]
      },
      {
        key: "Engawa", title: "Engawa overlooking the snow garden",
        text: "The wide engawa of this home looks over the snowy garden, stone lantern and cedars, a sheltered place for tea even in winter.",
        eye: V(-0.6, 1.68, 4.42), look: V(-2.4, 1.05, 12.5), hold: 3.4, travel: 4.8,
        via: [V(2.1, 1.64, 2.8), V(1.62, 1.64, 2.72), V(0.9, 1.66, 3.0), V(-0.4, 1.68, 3.3)],
        lookVia: [V(0.2, 1.2, 4.8), V(-1.2, 1.1, 8.0)]
      }
    ]
  };
};
