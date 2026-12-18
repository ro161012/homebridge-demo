/* Miyoshi, Tokushima — invented 1926 thatched mountain farmhouse (112 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["miyoshi"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const PI = Math.PI;
  let ambClock = 0;

  /* ---------- sky, valley light and weather ---------- */
  sky("#8bbbd8", "#d2e4df", "#eef1dc", { fog: "#d7e4dc", fogNear: 34, fogFar: 155 });
  light.hemi("#d8ecf7", "#6d6e48", 0.60);
  light.dir("#fff1d4", 2.15, -10, 11.5, 9, { tx: 0, ty: 0.8, tz: 0, size: 19, map: 1024 });

  /* ---------- materials ---------- */
  const extPlaster = mat("#efe8d8", { map: textures.plaster({ base: "#efe8d8", seed: 11, rx: 3, ry: 1 }), roughness: .93 });
  const inPlaster = mat("#ece5d4", { map: textures.plaster({ base: "#ece5d4", seed: 13, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4d4238", { map: textures.wood({ base: "#4d4238", dark: "#332a23", light: "#685a4d", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#725f4e", { map: textures.wood({ base: "#725f4e", dark: "#544437", light: "#8c7864", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const cedarFloor = mat("#93806a", { map: textures.wood({ base: "#93806a", dark: "#705f4c", light: "#ac9880", planks: 8, rx: 3, ry: 3, seed: 4 }), roughness: .66 });
  const engawaWood = mat("#9d896f", { map: textures.wood({ base: "#9d896f", dark: "#7c6a54", light: "#b5a287", planks: 7, rx: 2, ry: 1, seed: 7 }), roughness: .7 });
  const ceilingWood = mat("#867463", { map: textures.wood({ base: "#867463", dark: "#645444", light: "#a08e7b", planks: 8, rx: 5, ry: 4 }), roughness: .86 });
  const thatchMat = mat("#d9bd92", { map: textures.thatch({ base: "#9b7b4b", dark: "#654f30", light: "#c1a16b", rx: 7, ry: 3, seed: 24 }), roughness: .97 });
  const thatchDark = mat("#7d623c", { map: textures.thatch({ base: "#7d623c", dark: "#4f3c24", light: "#9a7c51", rx: 4, ry: 2, seed: 26 }), roughness: .97 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#aca578", dark: "#6e6b4b" }), roughness: .95 });
  const stoneMat = mat("#8d897f", { map: textures.stone({ base: "#8d897f", dark: "#5f5d55", light: "#aba79b", rx: 3, ry: 2 }), roughness: .94 });
  const flatStone = mat("#9e9a8e", { map: textures.stone({ photo: "stonefloor", base: "#9e9a8e", dark: "#78756b", light: "#bab6a9", rx: 1, ry: 1 }), roughness: .9 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7d994f", dark: "#5a7739", light: "#9bb267", rx: 12, ry: 8, seed: 17 }), roughness: .96 });
  const gardenGravel = mat("#ffffff", { map: textures.gravel({ base: "#b7ae9c", dark: "#918977", light: "#d2c9b7", rx: 4, ry: 3 }), roughness: .96 });
  const earthMat = mat("#9a8565", { map: textures.gravel({ base: "#9a8565", dark: "#756349", light: "#b7a383", rx: 3, ry: 2 }), roughness: .97 });
  const ridgeMat = mat("#6f5838", { map: textures.thatch({ photo: "thatch", base: "#6f5838", dark: "#4a3a24", light: "#8c724a", rx: 5, ry: 1, seed: 28 }), roughness: .9 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#faf4e4", frame: "#5c4130" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .18, side: "double" });
  const shojiSide = mat("#ffffff", { map: textures.shoji({ cols: 3, rows: 5, paper: "#f8f2e2", frame: "#5c4130" }), roughness: .92, side: "double" });
  const glassMat = mat("#cfe1e4", { transparent: true, opacity: .24, roughness: .08, metalness: .05, side: "double", depthWrite: false });
  const frostedMat = mat("#e8f2f2", { transparent: true, opacity: .72, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .3, side: "double", depthWrite: false });
  const indigo = mat("#34445d", { map: textures.fabric({ base: "#34445d", dark: "#232f42", light: "#4c5f7c", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#b28a4c", { map: textures.fabric({ base: "#b28a4c", dark: "#876333", light: "#ccab70", rx: 3, ry: 3 }), roughness: .93 });
  const rust = mat("#9c5a3c", { map: textures.fabric({ base: "#9c5a3c", dark: "#703d28", light: "#bb7654", rx: 3, ry: 3 }), roughness: .93 });
  const towelMat = mat("#e7e0d2", { map: textures.fabric({ photo: "linen", base: "#e7e0d2", dark: "#c7bfae", light: "#f5efe3", rx: 2, ry: 2 }), roughness: .95 });
  const white = mat("#f3f0e7", { map: textures.plaster({ base: "#f3f0e7", seed: 7, rx: 1, ry: 1 }), roughness: .55 });
  const ceramic = mat("#3a4a42", { map: textures.stone({ photo: "stonefloor", base: "#3a4a42", dark: "#26332d", light: "#55685d", rx: 1, ry: 1 }), roughness: .35 });
  const ink = mat("#2b2e31", { map: textures.stone({ photo: "metal", base: "#2b2e31", dark: "#1c1f21", light: "#42474b", rx: 1, ry: 1 }), roughness: .5, metalness: .2 });
  const iron = mat("#2b2c2d", { map: textures.stone({ photo: "metal", base: "#2b2c2d", dark: "#1b1c1d", light: "#4b4e50", rx: 2, ry: 1 }), roughness: .48, metalness: .55 });
  const steel = mat("#aeb4b7", { map: textures.stone({ photo: "metal", base: "#aeb4b7", dark: "#868d90", light: "#d3d9dc", rx: 2, ry: 1 }), roughness: .34, metalness: .62 });
  const hinoki = mat("#c6a888", { map: textures.wood({ base: "#c6a888", dark: "#9f8362", light: "#dec6a4", planks: 9, rx: 2, ry: 2, seed: 12 }), roughness: .62 });
  const leafGreen = mat("#557748", { map: textures.grass({ photo: "grass", base: "#557748", dark: "#3d5c34", light: "#749560", rx: 2, ry: 2, seed: 31 }), roughness: .95 });
  const leafDark = mat("#3f603d", { map: textures.grass({ photo: "grass", base: "#3f603d", dark: "#2b462c", light: "#587d54", rx: 2, ry: 2, seed: 32 }), roughness: .95 });
  const leafMid = mat("#4b704f", { map: textures.grass({ photo: "grass", base: "#4b704f", dark: "#35553a", light: "#668c69", rx: 2, ry: 2, seed: 30 }), roughness: .95 });
  const leafMaple = mat("#b7632f", { map: textures.grass({ photo: false, base: "#b7632f", dark: "#8a4620", light: "#d4823f", rx: 2, ry: 2, seed: 33 }), roughness: .94 });
  const leafMaple2 = mat("#cc8239", { map: textures.grass({ photo: false, base: "#cc8239", dark: "#a05f26", light: "#e3a05a", rx: 2, ry: 2, seed: 34 }), roughness: .94 });
  const trunkMat = mat("#594638", { map: textures.wood({ photo: "bark", base: "#594638", dark: "#3a2c22", light: "#75604d", rx: 1, ry: 2 }), roughness: .92 });
  const hillMat = mat("#4c7355", { map: textures.grass({ photo: "grass", base: "#4c7355", dark: "#355a3e", light: "#638b6c", rx: 8, ry: 8, seed: 41 }), roughness: .97 });
  const hillBlue = mat("#64856c", { map: textures.grass({ photo: "grass", base: "#64856c", dark: "#49674f", light: "#7fa084", rx: 8, ry: 8, seed: 42 }), roughness: .97 });
  const rockMat = mat("#7d7c6c", { map: textures.gravel({ photo: "mossyrock", base: "#7d7c6c", dark: "#56584c", light: "#9a9988", rx: 2, ry: 2 }), roughness: .96 });
  const mossMat = mat("#5f7940", { map: textures.grass({ photo: "moss", base: "#5f7940", dark: "#425a2e", light: "#7d9658", rx: 3, ry: 3 }), roughness: .97 });
  const shootMat = mat("#6f8f43", { map: textures.grass({ photo: "grass", base: "#6f8f43", dark: "#4f6e2f", light: "#8fae5c", rx: 1, ry: 1, seed: 51 }), roughness: .9 });
  const waterTex = textures.water({ base: "#78968d", light: "#b4c9c0", dark: "#5d7c75", rx: 3, ry: 2, seed: 9 });
  const paddyMat = mat("#e6efe8", { map: waterTex, roughness: .2, metalness: .08 });
  const bathWaterTex = textures.water({ base: "#7fa19c", light: "#c4d8d2", dark: "#648680", rx: 2, ry: 1, seed: 15 });
  const bathWater = mat("#eff6f4", { map: bathWaterTex, roughness: .18, metalness: .08 });
  const emberMat = basic("#ff8a3a", { transparent: true, opacity: .85, depthWrite: false });
  const flameMat = basic("#ffb04e", { transparent: true, opacity: .7, depthWrite: false, side: "double" });

  /* photographic ash and tile surfaces */
  const ashMat = mat("#ffffff", { map: textures.gravel({ photo: "ash", base: "#57514a", dark: "#2f2b27", light: "#8b8377", rx: 2, ry: 2 }), roughness: .95 });
  const kitchenTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e5e0d2", dark: "#beb6a2", light: "#f5f1e6", rx: 5, ry: 1 }), roughness: .55 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#d9dfd8", dark: "#aeb8b0", light: "#eef2ec", rx: 3, ry: 2 }), roughness: .5 });

  /* ---------- shell helpers ---------- */
  const ET = 0.14;
  const FLOOR = 0.34;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || ET, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { receive: true }); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || ET, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { receive: true }); }

  /* ---------- valley, rice terraces, kura and forest edge ---------- */
  plane(100, 100, grassMat, 0, -0.06, -8, { rx: -PI / 2 });
  /* stepped rice paddies on the left of the house, falling toward the lane */
  const paddies = [
    { x: -11.0, y: 0.02, z: 4.85, w: 9.4, d: 3.4 },
    { x: -11.3, y: -0.28, z: 8.35, w: 9.8, d: 3.4 },
    { x: -11.7, y: -0.58, z: 11.85, w: 10.2, d: 3.5 }
  ];
  paddies.forEach((p, i) => {
    box(p.w, 0.26, p.d, earthMat, p.x, p.y - 0.12, p.z, { cast: false, receive: true });
    plane(p.w - 0.7, p.d - 0.7, i === 1 ? grassMat : paddyMat, p.x, p.y + 0.035, p.z, { rx: -PI / 2, cast: false });
    box(p.w + 0.15, 0.16, 0.22, grassMat, p.x, p.y + 0.06, p.z - p.d / 2 - 0.02, { cast: false });
    box(p.w + 0.15, 0.16, 0.22, grassMat, p.x, p.y + 0.06, p.z + p.d / 2 + 0.02, { cast: false });
    box(0.22, 0.16, p.d, grassMat, p.x - p.w / 2 - 0.02, p.y + 0.06, p.z, { cast: false });
    box(0.22, 0.16, p.d, grassMat, p.x + p.w / 2 + 0.02, p.y + 0.06, p.z, { cast: false });
  });
  box(9.2, 0.55, 0.26, stoneMat, -11.0, 0.0, 6.65, { cast: false });
  box(9.6, 0.5, 0.26, stoneMat, -11.35, -0.3, 10.15, { cast: false });
  /* young rice shoots in the flooded paddies */
  for (let i = 0; i < 28; i++) {
    const row = i % 2 ? 0 : 2, px = -14.8 + (i % 7) * 1.15 + row * 0.3, pz = 4.15 + Math.floor(i / 7) * 0.62;
    cyl(0.012, 0.02, 0.2, 4, shootMat, px, 0.15, pz, { cast: false, receive: false });
  }

  /* white-walled kura storehouse to the left */
  box(3.0, 0.32, 2.7, stoneMat, -8.3, 0.16, -3.3, { cast: false });
  box(2.8, 2.25, 2.5, extPlaster, -8.3, 1.44, -3.3, { receive: true });
  box(3.35, 0.14, 1.65, ridgeMat, -8.3, 2.92, -4.02, { rx: -0.48 });
  box(3.35, 0.14, 1.65, ridgeMat, -8.3, 2.92, -2.58, { rx: 0.48 });
  cyl(0.09, 0.09, 3.45, 8, ridgeMat, -8.3, 3.31, -3.3, { rz: PI / 2 });
  box(1.0, 1.75, 0.05, darkWood, -8.3, 1.24, -2.03);
  box(0.08, 0.32, 0.06, ink, -7.95, 1.24, -2.0);
  box(0.72, 0.06, 0.75, stoneMat, -8.3, 0.05, -1.82, { cast: false });
  /* kura eave rolls, door frame and lintel */
  cyl(0.08, 0.08, 3.4, 8, thatchDark, -8.3, 2.54, -4.76, { rz: PI / 2, cast: false });
  cyl(0.08, 0.08, 3.4, 8, thatchDark, -8.3, 2.54, -1.84, { rz: PI / 2, cast: false });
  box(0.08, 1.82, 0.1, darkWood, -8.84, 1.24, -2.02);
  box(0.08, 1.82, 0.1, darkWood, -7.76, 1.24, -2.02);
  box(1.16, 0.08, 0.1, darkWood, -8.3, 2.14, -2.02);
  box(1.06, 0.07, 0.04, darkWood, -8.3, 1.22, -2.05);

  /* far hills closing the Shikoku valley */
  sphere(23, hillMat, -24, 3.4, -38, { sx: 1.35, sy: .42, sz: .8, seg: 22, cast: false, receive: false });
  sphere(26, hillBlue, 6, 4.6, -46, { sx: 1.3, sy: .45, sz: .8, seg: 22, cast: false, receive: false });
  sphere(21, hillMat, 32, 3.0, -34, { sx: 1.15, sy: .4, sz: .78, seg: 22, cast: false, receive: false });
  sphere(18, hillMat, -34, 2.4, -8, { sx: .9, sy: .42, sz: 1.4, seg: 20, cast: false, receive: false });
  sphere(17, hillBlue, 35, 2.0, -6, { sx: .85, sy: .36, sz: 1.35, seg: 20, cast: false, receive: false });

  function cedar(x, z, h, tone) {
    cyl(0.08, 0.12, h * 0.46, 7, trunkMat, x, h * 0.23, z, { cast: false, receive: false });
    const m = tone % 3 === 0 ? leafGreen : tone % 3 === 1 ? leafDark : leafMid;
    const rad = h * 0.19;
    for (let k = 0; k < 4; k++) {
      const rr = rad * (1 - k * 0.21), ch = h * (0.30 - k * 0.035), yy = h * (0.40 + k * 0.16);
      cyl(0, rr, ch, 10, m, x + (k % 2 ? 0.055 : -0.045) * (1 + k * 0.2), yy, z + ((k % 3) - 1) * 0.04, { cast: false, receive: false });
    }
    cyl(0.02, rad * 0.26, h * 0.16, 10, m, x, h * 0.9, z, { cast: false, receive: false });
  }
  [[-13.5, -8.2, 5.2, 0], [-10.2, -9.6, 4.4, 1], [-6.6, -8.6, 5.6, 2], [3.4, -9.4, 4.8, 0], [7.6, -8.3, 5.4, 1], [11.4, -9.2, 4.5, 2], [-17.2, -2.5, 5.8, 0], [15.2, -4.6, 5.0, 1], [18.2, -12.5, 6.0, 2], [-16.5, -14.5, 6.2, 1], [0.5, -13.5, 5.6, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  function maple(x, z, h, tone) {
    cyl(0.07, 0.11, h * 0.5, 7, trunkMat, x, h * 0.25, z, { cast: false, receive: false });
    cyl(0.035, 0.05, h * 0.34, 6, trunkMat, x + h * 0.1, h * 0.56, z + h * 0.02, { rz: -0.62, cast: false, receive: false });
    cyl(0.03, 0.045, h * 0.3, 6, trunkMat, x - h * 0.09, h * 0.52, z - h * 0.05, { rz: 0.68, rx: 0.25, cast: false, receive: false });
    const mats = tone ? [leafMaple2, leafMaple] : [leafMaple, leafMaple2];
    sphere(h * 0.26, mats[0], x, h * 0.66, z, { sx: 1.15, sy: 0.82, sz: 1.05, seg: 9, cast: false, receive: false });
    sphere(h * 0.2, mats[1], x + h * 0.18, h * 0.78, z - h * 0.06, { sx: 1.1, sy: 0.85, sz: 1.0, seg: 9, cast: false, receive: false });
    sphere(h * 0.18, leafGreen, x - h * 0.14, h * 0.6, z + h * 0.12, { sx: 1.05, sy: 0.78, sz: 0.95, seg: 8, cast: false, receive: false });
    sphere(h * 0.13, mats[0], x + h * 0.02, h * 0.58, z + h * 0.15, { sx: 1.0, sy: 0.78, sz: 0.95, seg: 8, cast: false, receive: false });
    sphere(h * 0.12, mats[1], x - h * 0.18, h * 0.72, z - h * 0.1, { sx: 1.0, sy: 0.8, sz: 1.0, seg: 8, cast: false, receive: false });
  }
  maple(12.2, 6.2, 3.1, 0);
  maple(-6.6, 8.6, 3.8, 1);
  maple(12.6, 5.8, 3.1, 0);

  /* moss garden, path stones and a stone lantern */
  plane(13.5, 6.2, gardenGravel, 2.2, 0.008, 7.0, { rx: -PI / 2, cast: false });
  [[-1.6, 7.4, 1.5, 1.0], [2.4, 8.3, 1.2, 0.8], [6.6, 6.1, 1.1, 0.75], [-4.0, 7.8, 1.3, 0.85]].forEach(([x, z, sx, sz]) => {
    sphere(0.8, mossMat, x, 0.025, z, { sx, sy: 0.035, sz, seg: 12, cast: false, receive: false });
  });
  const pathPts = [[8.6, 10.1], [7.4, 9.4], [6.2, 8.8], [5.0, 8.2], [3.8, 7.6], [2.6, 7.1], [1.4, 6.6], [0.2, 6.2], [-1.0, 5.85], [-2.2, 5.6], [-3.15, 5.5], [-3.85, 5.45]];
  pathPts.forEach(([x, z], i) => {
    const s = i === pathPts.length - 1 ? 0.6 : 0.38 + (i % 3) * 0.045;
    cyl(s * 0.88, s, 0.09, 9, flatStone, x, 0.045, z, { ry: i * 0.8, cast: false });
  });
  /* stone lantern beside the path, with an open firebox and paper light panels */
  (function lantern(x, z) {
    const lampPaper = basic("#ffe4a8");
    cyl(0.2, 0.28, 0.18, 9, stoneMat, x, 0.09, z, { cast: false });
    cyl(0.085, 0.11, 0.78, 8, stoneMat, x, 0.56, z);
    rbox(0.42, 0.09, 0.42, 0.02, stoneMat, x, 0.99, z, { cast: false });
    [[-0.13, -0.13], [-0.13, 0.13], [0.13, -0.13], [0.13, 0.13]].forEach(([dx, dz]) => box(0.055, 0.3, 0.055, rockMat, x + dx, 1.17, z + dz, { cast: false }));
    box(0.2, 0.24, 0.2, lampPaper, x, 1.17, z, { cast: false });
    box(0.21, 0.025, 0.21, stoneMat, x, 1.02, z, { cast: false });
    box(0.4, 0.045, 0.4, stoneMat, x, 1.33, z, { cast: false });
    cyl(0.04, 0.37, 0.2, 4, stoneMat, x, 1.45, z, { ry: PI / 4 });
    sphere(0.07, stoneMat, x, 1.6, z, { seg: 8 });
  })(3.1, 6.3);

  /* shrubs, rocks and a small kitchen garden along the front wall */
  const shrubPos = [[-5.9, 5.1, 0.42], [-4.7, 5.0, 0.34], [5.3, 4.9, 0.38], [6.2, 5.2, 0.3], [-2.6, 5.35, 0.28], [2.2, 5.2, 0.3], [7.6, 6.9, 0.44], [-4.5, 8.4, 0.5]];
  shrubPos.forEach(([x, z, r], i) => sphere(r, i % 2 ? leafGreen : leafDark, x, r * 0.72, z, { sx: 1.15, sy: 0.85, sz: 1.0, seg: 9, ry: i, cast: false, receive: false }));
  [[8.2, 7.5, 0.34], [-2.3, 8.4, 0.28], [3.9, 9.4, 0.4]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * 0.58, z, { sx: 1.2, sy: 0.75, sz: 1.0, seg: 9, cast: false }));

  /* ---------- foundation, exterior walls and built-in openings ---------- */
  box(10.96, 0.34, 7.76, stoneMat, 0, 0.17, -0.2, { receive: true });
  [-4.5, -2.2, 0.1, 2.4, 4.6].forEach(vx => {
    box(0.5, 0.14, 0.03, ink, vx, 0.19, 3.695, { cast: false, receive: false });
    box(0.5, 0.14, 0.03, ink, vx, 0.19, -4.095, { cast: false, receive: false });
  });

  /* back wall (z = -4.0): living-room shoji window and kitchen window */
  wallX(-5.4, -2.2, -4.0, FLOOR, 2.85, ET, extPlaster);
  wallX(-2.2, -0.8, -4.0, FLOOR, 1.25, ET, extPlaster);
  wallX(-2.2, -0.8, -4.0, 2.35, 2.85, ET, extPlaster);
  box(1.48, 0.08, 0.12, darkWood, -1.5, 1.22, -3.92);
  box(1.48, 0.08, 0.12, darkWood, -1.5, 2.38, -3.92);
  box(0.06, 1.16, 0.1, darkWood, -2.2, 1.8, -3.92);
  box(0.06, 1.16, 0.1, darkWood, -0.8, 1.8, -3.92);
  box(0.04, 1.08, 0.08, darkWood, -1.5, 1.8, -3.93);
  box(1.36, 0.04, 0.08, darkWood, -1.5, 1.8, -3.93);
  plane(1.36, 1.06, shojiSide, -1.5, 1.8, -3.94);
  wallX(-0.8, 2.4, -4.0, FLOOR, 2.85, ET, extPlaster);
  wallX(2.4, 4.0, -4.0, FLOOR, 1.55, ET, extPlaster);
  wallX(2.4, 4.0, -4.0, 2.5, 2.85, ET, extPlaster);
  box(1.68, 0.08, 0.12, darkWood, 3.2, 1.52, -3.92);
  box(1.68, 0.08, 0.12, darkWood, 3.2, 2.52, -3.92);
  box(0.06, 1.0, 0.1, darkWood, 2.4, 2.02, -3.92);
  box(0.06, 1.0, 0.1, darkWood, 4.0, 2.02, -3.92);
  box(0.04, 0.92, 0.08, darkWood, 3.2, 2.02, -3.93);
  box(1.56, 0.04, 0.08, darkWood, 3.2, 2.02, -3.93);
  plane(1.54, 0.92, glassMat, 3.2, 2.02, -3.94);
  wallX(4.0, 5.4, -4.0, FLOOR, 2.85, ET, extPlaster);

  /* left wall (x = -5.4): living-room window */
  wallZ(-4.0, -0.8, -5.4, FLOOR, 2.85, ET, extPlaster);
  wallZ(-0.8, 0.6, -5.4, FLOOR, 1.3, ET, extPlaster);
  wallZ(-0.8, 0.6, -5.4, 2.45, 2.85, ET, extPlaster);
  box(0.1, 0.08, 1.5, darkWood, -5.31, 1.27, -0.1);
  box(0.1, 0.08, 1.5, darkWood, -5.31, 2.48, -0.1);
  box(0.1, 1.2, 0.06, darkWood, -5.31, 1.88, -0.8);
  box(0.1, 1.2, 0.06, darkWood, -5.31, 1.88, 0.6);
  box(0.08, 1.1, 0.04, darkWood, -5.32, 1.88, -0.1);
  box(0.08, 0.04, 1.36, darkWood, -5.32, 1.88, -0.1);
  plane(1.36, 1.1, glassMat, -5.33, 1.88, -0.1, { ry: PI / 2 });
  wallZ(0.6, 3.6, -5.4, FLOOR, 2.85, ET, extPlaster);

  /* right wall (x = 5.4): bath window and tatami-room shoji window */
  wallZ(-4.0, -0.9, 5.4, FLOOR, 2.85, ET, extPlaster);
  wallZ(-0.9, 0.2, 5.4, FLOOR, 1.55, ET, extPlaster);
  wallZ(-0.9, 0.2, 5.4, 2.35, 2.85, ET, extPlaster);
  box(0.1, 0.07, 1.24, darkWood, 5.31, 1.52, -0.35);
  box(0.1, 0.07, 1.24, darkWood, 5.31, 2.38, -0.35);
  box(0.1, 0.8, 0.06, darkWood, 5.31, 1.95, -0.9);
  box(0.1, 0.8, 0.06, darkWood, 5.31, 1.95, 0.2);
  plane(1.06, 0.78, frostedMat, 5.32, 1.95, -0.35, { ry: -PI / 2 });
  wallZ(0.2, 1.6, 5.4, FLOOR, 2.85, ET, extPlaster);
  wallZ(1.6, 2.9, 5.4, FLOOR, 1.1, ET, extPlaster);
  wallZ(1.6, 2.9, 5.4, 2.4, 2.85, ET, extPlaster);
  box(0.1, 0.08, 1.46, darkWood, 5.31, 1.07, 2.25);
  box(0.1, 0.08, 1.46, darkWood, 5.31, 2.43, 2.25);
  box(0.1, 1.36, 0.06, darkWood, 5.31, 1.75, 1.6);
  box(0.1, 1.36, 0.06, darkWood, 5.31, 1.75, 2.9);
  box(0.08, 1.26, 0.04, darkWood, 5.32, 1.75, 2.25);
  box(0.08, 0.04, 1.32, darkWood, 5.32, 1.75, 2.25);
  plane(1.3, 1.24, shojiSide, 5.33, 1.75, 2.25, { ry: -PI / 2 });
  wallZ(2.9, 3.6, 5.4, FLOOR, 2.85, ET, extPlaster);

  /* front wall (z = 3.6): genkan, wide shoji screens and tatami window */
  wallX(-5.4, -4.4, 3.6, FLOOR, 2.85, ET, extPlaster);
  wallX(-4.4, -3.3, 3.6, 2.35, 2.85, ET, extPlaster);
  box(0.1, 2.06, 0.16, darkWood, -4.4, 1.37, 3.6);
  box(0.1, 2.06, 0.16, darkWood, -3.3, 1.37, 3.6);
  box(1.22, 0.1, 0.16, darkWood, -3.85, 2.37, 3.6);
  /* sliding timber-and-glass entry door parked open to the left, built as a real frame */
  const entryZ = 3.49;
  [-5.3, -4.46].forEach(sx => box(0.07, 1.96, 0.05, darkWood, sx, 1.34, entryZ));
  [0.42, 1.02, 2.28].forEach(ry => box(0.77, ry === 1.02 ? 0.055 : 0.085, 0.05, darkWood, -4.88, ry, entryZ));
  plane(0.76, 1.72, glassMat, -4.88, 1.36, entryZ);
  /* indigo noren panels at the entrance */
  [-4.08, -3.85, -3.62].forEach((x, i) => box(0.22, 0.46, 0.02, indigo, x, 2.12 - (i === 1 ? 0.02 : 0), 3.5));
  wallX(-3.3, -1.9, 3.6, FLOOR, 2.85, ET, extPlaster);
  wallX(-1.9, 2.5, 3.6, 2.35, 2.85, ET, extPlaster);
  /* wide bank of four shoji panels along the engawa */
  box(4.55, 0.08, 0.16, darkWood, 0.3, 2.36, 3.57);
  box(4.55, 0.07, 0.16, darkWood, 0.3, 0.38, 3.57);
  [-1.35, -0.25, 0.85, 1.95].forEach((cx, i) => box(1.05, 1.93, 0.04, shojiMat, cx, 1.365, i % 2 ? 3.585 : 3.545));
  wallX(2.5, 3.2, 3.6, FLOOR, 2.85, ET, extPlaster);
  wallX(3.2, 4.6, 3.6, FLOOR, 1.1, ET, extPlaster);
  wallX(3.2, 4.6, 3.6, 2.4, 2.85, ET, extPlaster);
  box(1.48, 0.08, 0.12, darkWood, 3.9, 1.07, 3.54);
  box(1.48, 0.08, 0.12, darkWood, 3.9, 2.43, 3.54);
  box(0.06, 1.4, 0.1, darkWood, 3.2, 1.75, 3.54);
  box(0.06, 1.4, 0.1, darkWood, 4.6, 1.75, 3.54);
  box(0.04, 1.3, 0.08, darkWood, 3.9, 1.75, 3.55);
  box(1.34, 0.04, 0.08, darkWood, 3.9, 1.75, 3.55);
  plane(1.36, 1.26, shojiSide, 3.9, 1.75, 3.56);
  wallX(4.6, 5.4, 3.6, FLOOR, 2.85, ET, extPlaster);

  /* timber wainscot boards on the front wall */
  box(1.4, 0.85, 0.04, midWood, -2.6, 0.78, 3.69);
  box(0.7, 0.86, 0.04, midWood, 2.85, 0.77, 3.69);
  box(1.4, 0.72, 0.04, midWood, 3.9, 0.7, 3.69);
  [-3.1, -2.6, -2.1].forEach(bx => box(0.035, 0.85, 0.05, darkWood, bx, 0.78, 3.7, { cast: false }));
  [2.65, 3.05, 3.5, 3.9, 4.3].forEach(bx => box(0.035, 0.72, 0.05, darkWood, bx, 0.7, 3.7, { cast: false }));
  /* window sills under the exterior frames */
  box(1.7, 0.05, 0.16, darkWood, 3.2, 1.45, -3.87);
  box(1.56, 0.05, 0.16, darkWood, -1.5, 1.15, -3.87);
  box(0.16, 0.05, 1.56, darkWood, -5.3, 1.19, -0.1);
  box(0.16, 0.05, 1.34, darkWood, 5.3, 1.45, -0.35);
  box(0.16, 0.05, 1.56, darkWood, 5.3, 1.0, 2.25);
  box(1.56, 0.05, 0.18, darkWood, 3.9, 1.0, 3.51);
  /* small thatch canopy on brackets over the entrance */
  box(1.6, 0.09, 0.8, thatchDark, -3.85, 2.58, 4.0, { rx: 0.2, receive: true });
  box(1.64, 0.07, 0.08, darkWood, -3.85, 2.49, 4.38);
  [-4.42, -3.28].forEach(bx => box(0.07, 0.07, 0.62, darkWood, bx, 2.46, 3.98));
  cyl(0.055, 0.055, 1.6, 8, iron, -3.85, 2.43, 4.44, { rz: PI / 2, cast: false });
  /* corner posts, wall plates and lower timber cladding */
  [[-5.4, -4.0], [5.4, -4.0], [-5.4, 3.6], [5.4, 3.6]].forEach(([x, z]) => box(0.2, 2.56, 0.2, darkWood, x, 1.62, z));
  box(11.2, 0.16, 0.2, darkWood, 0, 2.82, -4.0);
  box(0.2, 0.16, 7.4, darkWood, -5.4, 2.82, -0.2);
  box(0.2, 0.16, 7.4, darkWood, 5.4, 2.82, -0.2);
  box(11.2, 0.16, 0.2, darkWood, 0, 2.82, 3.6);
  box(10.8, 0.5, 0.04, midWood, 0, 0.62, -4.08);
  box(0.04, 0.5, 7.4, midWood, -5.48, 0.62, -0.2);
  box(0.04, 0.5, 7.4, midWood, 5.48, 0.62, -0.2);

  /* ---------- big thatched gable roof ---------- */
  box(12.4, 0.24, 5.45, thatchMat, 0, 3.59, 2.22, { rx: 0.435, receive: true });
  box(12.4, 0.24, 5.45, thatchMat, 0, 3.59, -2.62, { rx: -0.435, receive: true });
  cyl(0.19, 0.19, 12.6, 10, ridgeMat, 0, 4.73, -0.2, { rz: PI / 2 });
  [-5.6, -4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2, 5.6].forEach(x => box(0.34, 0.16, 0.64, ridgeMat, x, 4.74, -0.2));
  box(12.5, 0.12, 0.14, darkWood, 0, 2.42, -5.12);
  /* crossed ridge timbers at both gable ends */
  [-6.05, 6.05].forEach(x => {
    box(0.11, 0.11, 1.32, darkWood, x, 4.93, -0.2, { rx: 0.62 });
    box(0.11, 0.11, 1.32, darkWood, x, 4.93, -0.2, { rx: -0.62 });
  });
  /* thatch eave rolls, bargeboards, eave rafters and rain gutters */
  cyl(0.11, 0.11, 12.5, 10, thatchDark, 0, 2.43, -5.14, { rz: PI / 2, cast: false });
  cyl(0.1, 0.1, 11.6, 10, thatchDark, 0, 2.45, 5.44, { rz: PI / 2, cast: false });
  [-6.14, 6.14].forEach(x => {
    box(0.09, 0.18, 4.9, darkWood, x, 3.52, 2.22, { rx: 0.435, cast: false });
    box(0.09, 0.18, 4.9, darkWood, x, 3.52, -2.62, { rx: -0.435, cast: false });
  });
  for (let i = 0; i < 13; i++) {
    box(0.085, 0.1, 0.9, darkWood, -4.8 + i * 0.8, 2.73, -4.2, { rx: -0.435, cast: false });
    box(0.085, 0.09, 0.82, darkWood, -4.8 + i * 0.8, 2.44, 5.04, { rx: 0.17, cast: false });
  }
  cyl(0.06, 0.06, 12.2, 8, iron, 0, 2.31, -5.27, { rz: PI / 2, cast: false });
  cyl(0.06, 0.06, 11.5, 8, iron, 0, 2.35, 5.52, { rz: PI / 2, cast: false });
  [[5.85, -5.27], [-5.85, -5.27], [5.3, 5.52], [-5.3, 5.52]].forEach(([dx, dz]) => {
    cyl(0.05, 0.05, 2.15, 8, iron, dx, 1.22, dz, { cast: false });
    cyl(0.06, 0.06, 0.3, 8, iron, dx, 2.26, dz + (dz > 0 ? 0.07 : -0.07), { rz: PI / 2, cast: false });
  });
  /* plaster gable ends with tie beams */
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.55, 0); gableShape.lineTo(3.55, 0); gableShape.lineTo(0, 1.86); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#efe8d8", { side: "double", map: textures.plaster({ base: "#efe8d8", seed: 15, rx: 2, ry: 1 }), roughness: .93 });
  [-5.39, 5.39].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 2.85, -0.2); g.rotation.y = PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
    box(0.1, 0.14, 4.6, darkWood, x + Math.sign(x) * 0.05, 3.46, -0.2);
    box(0.1, 1.8, 0.12, darkWood, x + Math.sign(x) * 0.05, 3.77, -0.2);
  });

  /* ---------- engawa veranda, lean-to roof and posts ---------- */
  box(10.9, 0.12, 1.42, engawaWood, 0, 0.3, 4.34, { receive: true });
  box(10.9, 0.1, 0.06, darkWood, 0, 0.3, 5.06);
  rbox(0.5, 0.07, 0.5, 0.04, indigo, 0.6, 0.39, 4.5, { ry: 0.1 });
  rbox(0.5, 0.07, 0.5, 0.04, ochre, 1.5, 0.39, 4.5, { ry: -0.08 });
  rbox(0.36, 0.025, 0.26, 0.01, darkWood, 1.05, 0.395, 4.55);
  [-5.1, -1.75, 1.75, 5.1].forEach(x => box(0.3, 0.22, 0.3, stoneMat, x, 0.11, 4.86, { cast: false }));
  box(11.6, 0.13, 1.95, thatchDark, 0, 2.62, 4.45, { rx: 0.17, receive: true });
  box(11.2, 0.09, 0.12, darkWood, 0, 2.58, 4.94);
  [-5.15, -1.75, 1.75, 5.15].forEach(x => {
    cyl(0.065, 0.075, 2.2, 8, darkWood, x, 1.44, 4.86, { cast: true });
    box(0.24, 0.1, 0.24, stoneMat, x, 0.41, 4.86, { cast: false });
  });
  /* low rail along the right half of the veranda */
  [[-1.75, 1.75], [1.75, 5.15]].forEach(([a, b]) => {
    box(b - a, 0.065, 0.08, midWood, (a + b) / 2, 0.95, 4.87);
    for (let x = a + 0.45; x < b - 0.2; x += 0.55) box(0.055, 0.58, 0.055, midWood, x, 0.64, 4.87);
  });
  /* stone step down from the veranda to the garden path */
  box(1.16, 0.22, 0.58, stoneMat, -3.85, 0.11, 5.25, { cast: false });
  box(1.34, 0.12, 0.56, flatStone, -3.85, 0.05, 5.76, { cast: false });
  /* potted plants on the veranda */
  [[-4.95, 4.45], [4.85, 4.35], [2.45, 4.62]].forEach(([x, z], i) => {
    cyl(0.16, 0.12, 0.28, 12, ceramic, x, 0.48, z);
    sphere(0.22, i % 2 ? leafGreen : leafDark, x, 0.78, z, { sx: 1.05, sy: 0.9, sz: 1.0, seg: 8, cast: false });
    sphere(0.14, leafGreen, x + 0.1, 0.94, z - 0.05, { seg: 8, cast: false });
  });

  /* ---------- interior floors, ceiling and dark beams ---------- */
  plane(5.98, 6.18, tatamiMat, -2.4, FLOOR + 0.004, -0.91, { rx: -PI / 2 });
  plane(5.98, 1.4, cedarFloor, -2.4, FLOOR + 0.004, 2.9, { rx: -PI / 2 });
  plane(1.24, 1.12, kitchenTile, -3.85, FLOOR + 0.014, 3.0, { rx: -PI / 2 });
  plane(4.78, 2.6, cedarFloor, 3.0, FLOOR + 0.004, -2.7, { rx: -PI / 2 });
  plane(2.28, 5.0, tatamiMat, 1.76, FLOOR + 0.004, 1.1, { rx: -PI / 2 });
  plane(2.46, 3.0, tatamiMat, 4.16, FLOOR + 0.004, 2.1, { rx: -PI / 2 });
  plane(2.46, 2.0, bathTile, 4.16, FLOOR + 0.008, -0.4, { rx: -PI / 2 });
  box(1.8, 0.06, 0.14, darkWood, 1.5, FLOOR + 0.025, -1.4);
  box(10.78, 0.06, 7.58, ceilingWood, 0, 2.85, -0.2, { cast: false });
  [-2.6, -0.2, 2.2].forEach(z => box(10.65, 0.16, 0.16, darkWood, 0, 2.72, z));
  [-2.4, 0.6, 3.0].forEach(x => box(0.16, 0.16, 7.5, darkWood, x, 2.72, -0.2));
  box(0.14, 2.48, 0.14, darkWood, -2.4, 1.59, 0.35);
  box(0.14, 2.48, 0.14, darkWood, -2.4, 1.59, 2.2);

  /* ---------- interior partitions ---------- */
  const PT = 0.12;
  /* x = 0.6 partition: kitchen doorway and tatami-room doorway */
  wallZ(-4.0, -3.4, 0.6, FLOOR, 2.85, PT, inPlaster);
  wallZ(-3.4, -2.2, 0.6, 2.2, 2.85, PT, inPlaster);
  wallZ(-2.2, 1.5, 0.6, FLOOR, 2.85, PT, inPlaster);
  wallZ(1.5, 2.6, 0.6, 2.2, 2.85, PT, inPlaster);
  wallZ(2.6, 3.6, 0.6, FLOOR, 2.85, PT, inPlaster);
  [[-3.4, -2.2, -2.8], [1.5, 2.6, 2.05]].forEach(([z1, z2, mid]) => {
    box(0.18, 1.95, 0.1, darkWood, 0.6, FLOOR + 0.975, z1);
    box(0.18, 1.95, 0.1, darkWood, 0.6, FLOOR + 0.975, z2);
    box(0.18, 0.1, z2 - z1, darkWood, 0.6, 2.24, mid);
  });
  /* bath block walls and doorway from the tatami room */
  wallX(2.4, 5.4, -1.4, FLOOR, 2.85, PT, inPlaster);
  wallZ(-1.4, 0.6, 2.9, FLOOR, 2.85, PT, inPlaster);
  wallX(2.9, 3.3, 0.6, FLOOR, 2.85, PT, inPlaster);
  wallX(4.2, 5.4, 0.6, FLOOR, 2.85, PT, inPlaster);
  wallX(3.3, 4.2, 0.6, 2.1, 2.85, PT, inPlaster);
  box(0.12, 1.8, 0.16, darkWood, 3.3, 1.28, 0.6);
  box(0.12, 1.8, 0.16, darkWood, 4.2, 1.28, 0.6);
  box(1.02, 0.1, 0.16, darkWood, 3.75, 2.14, 0.6);
  /* frosted sliding bath door parked open against the wall, built as a timber frame with one pane */
  const bathDoorZ = 0.51;
  [4.28, 5.04].forEach(sx => box(0.07, 1.68, 0.045, darkWood, sx, 1.25, bathDoorZ));
  [0.44, 1.12, 2.05].forEach(ry => box(0.7, ry === 1.12 ? 0.05 : 0.08, 0.045, darkWood, 4.66, ry, bathDoorZ));
  plane(0.68, 1.52, frostedMat, 4.66, 1.26, bathDoorZ - 0.004);
  box(0.86, 0.05, 0.08, darkWood, 4.66, 1.74, 0.53);

  /* ---------- living room: sunken irori, tansu, alcove and small things ---------- */
  const paperGlow = basic("#ffe7b4");
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#f3e8cf"); bg.addColorStop(.55, "#e9dcc0"); bg.addColorStop(1, "#ddceaf");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? "rgba(255,250,238,.14)" : "rgba(120,102,74,.06)"; g.fillRect((i * 37) % w, (i * 53) % h, 2 + (i % 3), 1); }
    g.fillStyle = "#cdb994"; g.fillRect(0, 0, w, 13); g.fillRect(0, h - 13, w, 13);
    g.fillStyle = "rgba(60,46,28,.25)"; g.fillRect(0, 13, w, 1.5); g.fillRect(0, h - 14.5, w, 1.5);
    const mist = g.createLinearGradient(0, 114, 0, 156);
    mist.addColorStop(0, "rgba(244,236,220,0)"); mist.addColorStop(.5, "rgba(244,236,220,.62)"); mist.addColorStop(1, "rgba(244,236,220,0)");
    g.fillStyle = mist; g.fillRect(12, 114, w - 24, 42);
    g.strokeStyle = "rgba(40,34,26,.82)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.arc(62, 66, 28, 0.55, 5.15); g.stroke();
    g.strokeStyle = "rgba(46,38,28,.7)"; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(24, 132); g.quadraticCurveTo(44, 102, 58, 124); g.quadraticCurveTo(70, 108, 88, 130); g.lineTo(104, 140); g.stroke();
    g.beginPath(); g.moveTo(36, 160); g.quadraticCurveTo(60, 148, 72, 162); g.quadraticCurveTo(84, 152, 98, 164); g.stroke();
    g.fillStyle = "rgba(160,58,42,.9)"; g.fillRect(92, 168, 12, 12);
    g.strokeStyle = "rgba(50,40,28,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(104, 24); g.lineTo(104, 168); g.stroke();
  }, { rx: 1, ry: 1 });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .95, side: "double" });

  /* sunken hearth at the heart of the room */
  box(1.5, 0.12, 0.18, darkWood, -2.3, FLOOR + 0.06, 0.66);
  box(1.5, 0.12, 0.18, darkWood, -2.3, FLOOR + 0.06, -0.66);
  box(0.18, 0.12, 1.14, darkWood, -2.96, FLOOR + 0.06, 0);
  box(0.18, 0.12, 1.14, darkWood, -1.64, FLOOR + 0.06, 0);
  box(1.16, 0.05, 1.16, ashMat, -2.3, FLOOR + 0.03, 0);
  /* charred logs and glowing coals */
  cyl(0.06, 0.07, 0.62, 7, darkWood, -2.3, FLOOR + 0.135, 0.06, { rz: 1.25 });
  cyl(0.055, 0.065, 0.58, 7, darkWood, -2.3, FLOOR + 0.16, -0.02, { rz: 1.86, ry: 0.25 });
  [[-2.62, 0.2], [-2.5, -0.18], [-2.08, 0.16], [-1.94, -0.14], [-2.24, 0.28], [-2.32, -0.28], [-1.98, 0.02]].forEach(([ex, ez], i) => {
    sphere(0.075, emberMat, ex, FLOOR + 0.105 + (i % 2) * 0.015, ez, { sy: 0.55, seg: 8, cast: false });
  });
  const flames = [];
  [-0.19, 0, 0.19].forEach((fz, i) => {
    const fm = flameMat.clone(); fm.opacity = .68; fm.needsUpdate = true;
    const f = cyl(0, 0.085 + (i % 2) * 0.015, 0.28 + i * 0.05, 7, fm, -2.3 + (i - 1) * 0.21, FLOOR + 0.29, fz, { cast: false, receive: false });
    flames.push({ m: f, mat: fm, ph: i * 1.7 });
  });
  /* jizaikagi pot hook and iron kettle */
  cyl(0.03, 0.036, 1.15, 8, darkWood, -2.3, 2.15, 0.02);
  box(0.055, 0.055, 0.62, midWood, -2.3, 1.56, 0.1);
  cyl(0.018, 0.018, 0.42, 6, iron, -2.3, 1.34, 0.02);
  sphere(0.205, iron, -2.3, FLOOR + 0.63, 0.02, { sy: 0.82, seg: 14 });
  cyl(0.12, 0.135, 0.04, 14, iron, -2.3, FLOOR + 0.805, 0.02);
  sphere(0.035, iron, -2.3, FLOOR + 0.845, 0.02, { seg: 8 });
  cyl(0.028, 0.052, 0.22, 8, iron, -2.07, FLOOR + 0.67, 0.02, { rz: -1.05 });
  [-0.15, 0.15].forEach(dz => box(0.035, 0.22, 0.035, iron, -2.3, FLOOR + 0.83, 0.02 + dz, { rx: dz * 1.3 }));
  box(0.34, 0.03, 0.03, iron, -2.3, FLOOR + 0.95, 0.02);
  /* floor cushions around the hearth */
  rbox(0.62, 0.09, 0.62, 0.055, indigo, -3.42, FLOOR + 0.05, 0.48, { ry: 0.14 });
  rbox(0.62, 0.09, 0.62, 0.055, ochre, -1.18, FLOOR + 0.05, 0.52, { ry: -0.1 });
  rbox(0.62, 0.09, 0.62, 0.055, rust, -3.38, FLOOR + 0.05, -0.72, { ry: -0.08 });
  rbox(0.62, 0.09, 0.62, 0.055, indigo, -1.2, FLOOR + 0.05, -0.68, { ry: 0.12 });
  rbox(0.58, 0.085, 0.58, 0.05, ochre, -2.28, FLOOR + 0.048, 1.25, { ry: 0.04 });
  /* tea tray beside the hearth */
  rbox(0.42, 0.028, 0.3, 0.01, darkWood, -3.15, FLOOR + 0.075, 1.15);
  cyl(0.04, 0.042, 0.06, 10, white, -3.26, FLOOR + 0.12, 1.12);
  cyl(0.04, 0.042, 0.06, 10, white, -3.06, FLOOR + 0.12, 1.2);
  sphere(0.08, ceramic, -3.15, FLOOR + 0.13, 1.09, { sy: 0.8, seg: 10 });

  /* tansu chest along the left wall */
  rbox(0.5, 0.92, 1.46, 0.025, midWood, -5.04, FLOOR + 0.46, 1.68);
  rbox(0.56, 0.035, 1.52, 0.012, darkWood, -5.04, FLOOR + 0.935, 1.68);
  [0.18, 0.46, 0.74].forEach((yy, i) => {
    rbox(0.045, 0.23, 1.32, 0.012, darkWood, -4.775, FLOOR + yy, 1.68);
    box(0.035, 0.035, 0.22, steel, -4.75, FLOOR + yy, 1.22);
    box(0.035, 0.035, 0.22, steel, -4.75, FLOOR + yy, 2.14);
  });
  cyl(0.1, 0.125, 0.28, 12, ceramic, -5.0, FLOOR + 1.09, 1.34);
  cyl(0.012, 0.018, 0.5, 5, darkWood, -5.0, FLOOR + 1.46, 1.38, { rz: 0.16 });
  sphere(0.1, leafGreen, -4.92, FLOOR + 1.66, 1.42, { sx: 1.1, sy: 0.8, seg: 8 });
  box(0.34, 0.06, 0.26, ink, -5.02, FLOOR + 0.98, 2.0);

  /* low alcove cabinet and hanging scroll on the back wall */
  plane(0.54, 1.12, scrollMat, -4.55, 1.98, -3.91);
  box(0.64, 0.045, 0.06, darkWood, -4.55, 1.4, -3.9);
  box(0.64, 0.045, 0.06, darkWood, -4.55, 2.56, -3.9);
  rbox(1.08, 0.52, 0.36, 0.02, darkWood, -4.55, FLOOR + 0.26, -3.74);
  rbox(1.16, 0.045, 0.42, 0.015, midWood, -4.55, FLOOR + 0.54, -3.72);
  cyl(0.075, 0.1, 0.24, 12, ceramic, -4.85, FLOOR + 0.69, -3.72);
  cyl(0.014, 0.02, 0.42, 5, darkWood, -4.84, FLOOR + 1.0, -3.74, { rz: 0.12 });
  sphere(0.08, leafGreen, -4.78, FLOOR + 1.18, -3.76, { sx: 1.1, sy: 0.85, seg: 8 });
  sphere(0.055, leafMaple, -4.9, FLOOR + 1.12, -3.7, { seg: 7 });
  cyl(0.13, 0.15, 0.09, 12, white, -4.25, FLOOR + 0.6, -3.72);

  /* paper andon lamp in the back corner and a potted fern by the window */
  box(0.38, 0.06, 0.38, darkWood, -4.82, FLOOR + 0.03, -2.78);
  box(0.28, 0.6, 0.28, paperGlow, -4.82, FLOOR + 0.385, -2.78, { cast: false });
  [[-0.17, -0.17], [-0.17, 0.17], [0.17, -0.17], [0.17, 0.17]].forEach(([dx, dz]) => box(0.04, 0.7, 0.04, darkWood, -4.82 + dx, FLOOR + 0.37, -2.78 + dz));
  box(0.38, 0.05, 0.38, darkWood, -4.82, FLOOR + 0.72, -2.78);
  box(0.36, 0.04, 0.36, darkWood, -4.82, FLOOR + 0.07, -2.78);
  cyl(0.15, 0.12, 0.26, 12, ceramic, -4.92, FLOOR + 0.13, -0.95);
  sphere(0.22, leafGreen, -4.92, FLOOR + 0.42, -0.95, { sx: 1.1, sy: 0.85, seg: 8 });
  sphere(0.15, leafDark, -4.78, FLOOR + 0.55, -0.88, { seg: 8 });
  sphere(0.13, leafGreen, -5.04, FLOOR + 0.5, -1.02, { seg: 8 });

  /* ---------- tatami guest room: low table, cushions, alcove, chest ---------- */
  rbox(1.32, 0.065, 0.84, 0.028, midWood, 3.85, FLOOR + 0.305, 1.9);
  rbox(1.38, 0.035, 0.9, 0.014, darkWood, 3.85, FLOOR + 0.272, 1.9);
  [[-0.52, -0.3], [0.52, -0.3], [-0.52, 0.3], [0.52, 0.3]].forEach(([dx, dz]) => rbox(0.075, 0.27, 0.075, 0.012, darkWood, 3.85 + dx, FLOOR + 0.135, 1.9 + dz));
  rbox(0.44, 0.026, 0.31, 0.01, darkWood, 3.76, FLOOR + 0.352, 1.88);
  sphere(0.085, ceramic, 3.68, FLOOR + 0.425, 1.84, { sy: 0.82, seg: 12 });
  cyl(0.014, 0.02, 0.11, 6, ceramic, 3.58, FLOOR + 0.45, 1.84, { rz: -1.0 });
  cyl(0.04, 0.043, 0.055, 10, white, 3.86, FLOOR + 0.398, 1.95);
  cyl(0.04, 0.043, 0.055, 10, white, 3.98, FLOOR + 0.398, 1.84);
  rbox(0.6, 0.09, 0.6, 0.055, ochre, 3.85, FLOOR + 0.05, 2.72, { ry: 0.04 });
  rbox(0.6, 0.09, 0.6, 0.055, indigo, 3.85, FLOOR + 0.05, 1.08, { ry: -0.05 });
  rbox(0.58, 0.09, 0.58, 0.05, rust, 2.86, FLOOR + 0.05, 1.9, { ry: 0.08 });
  rbox(0.58, 0.09, 0.58, 0.05, indigo, 4.82, FLOOR + 0.05, 1.9, { ry: -0.06 });
  /* small alcove with scroll and vase on the bath wall */
  plane(0.36, 0.92, scrollMat, 3.1, 1.8, 0.672);
  box(0.44, 0.04, 0.05, darkWood, 3.1, 1.31, 0.675);
  box(0.44, 0.04, 0.05, darkWood, 3.1, 2.29, 0.675);
  box(0.46, 0.055, 0.22, darkWood, 3.1, 1.22, 0.735);
  cyl(0.055, 0.07, 0.19, 12, ceramic, 3.1, 1.34, 0.735);
  sphere(0.065, leafGreen, 3.1, 1.49, 0.735, { sx: 1.05, sy: 0.9, seg: 8 });
  sphere(0.045, leafMaple, 3.04, 1.55, 0.72, { seg: 7 });
  /* tansu chest in the front-right corner */
  rbox(0.42, 0.9, 0.82, 0.025, midWood, 5.06, FLOOR + 0.45, 3.05);
  rbox(0.46, 0.035, 0.88, 0.012, darkWood, 5.06, FLOOR + 0.918, 3.05);
  [0.2, 0.48, 0.74].forEach((yy, i) => {
    rbox(0.04, 0.21, 0.72, 0.012, darkWood, 4.84, FLOOR + yy, 3.05);
    box(0.035, 0.035, 0.16, steel, 4.82, FLOOR + yy, 2.84);
    box(0.035, 0.035, 0.16, steel, 4.82, FLOOR + yy, 3.26);
  });
  cyl(0.09, 0.11, 0.24, 12, white, 5.06, FLOOR + 1.05, 2.84);
  sphere(0.09, leafDark, 5.06, FLOOR + 1.2, 2.84, { sx: 1.0, sy: 0.8, seg: 8 });
  /* paper andon lamp near the bath corner */
  box(0.32, 0.05, 0.32, darkWood, 4.92, FLOOR + 0.025, 0.96);
  box(0.25, 0.5, 0.25, paperGlow, 4.92, FLOOR + 0.32, 0.96, { cast: false });
  [[-0.14, -0.14], [-0.14, 0.14], [0.14, -0.14], [0.14, 0.14]].forEach(([dx, dz]) => box(0.035, 0.58, 0.035, darkWood, 4.92 + dx, FLOOR + 0.31, 0.96 + dz));
  box(0.32, 0.045, 0.32, darkWood, 4.92, FLOOR + 0.6, 0.96);
  /* potted plant by the front shoji window */
  cyl(0.16, 0.13, 0.28, 12, ceramic, 2.15, FLOOR + 0.14, 3.18);
  sphere(0.24, leafGreen, 2.15, FLOOR + 0.48, 3.18, { sx: 1.1, sy: 0.9, seg: 8 });
  sphere(0.16, leafDark, 2.28, FLOOR + 0.64, 3.1, { seg: 8 });
  sphere(0.14, leafGreen, 2.02, FLOOR + 0.58, 3.24, { seg: 8 });

  /* ---------- rebuilt kitchen: counter, sink, hob, shelves and window ---------- */
  const counterMat = mat("#c9c2b2", { map: textures.stone({ photo: "stonefloor", base: "#c9c2b2", dark: "#a8a294", light: "#ded9cc", rx: 3, ry: 1 }), roughness: .5 });
  rbox(3.35, 0.8, 0.58, 0.02, midWood, 2.95, FLOOR + 0.4, -3.63);
  rbox(3.45, 0.07, 0.66, 0.025, counterMat, 2.95, FLOOR + 0.835, -3.63);
  [1.6, 2.3, 3.0, 3.7, 4.4].forEach((cx, i) => {
    rbox(0.6, 0.62, 0.04, 0.012, white, cx, FLOOR + 0.42, -3.325);
    box(0.26, 0.03, 0.035, steel, cx, FLOOR + 0.68, -3.3);
    if (i === 0 || i === 3) rbox(0.58, 0.17, 0.04, 0.012, midWood, cx, FLOOR + 0.08, -3.325);
  });
  box(3.42, 0.33, 0.04, kitchenTile, 2.95, 1.385, -3.91);
  /* sink and tap */
  box(0.62, 0.05, 0.42, ink, 2.15, 1.215, -3.58);
  box(0.52, 0.03, 0.32, steel, 2.15, 1.245, -3.58);
  cyl(0.03, 0.036, 0.12, 8, steel, 2.15, 1.27, -3.82);
  cyl(0.022, 0.022, 0.26, 8, steel, 2.15, 1.42, -3.82);
  box(0.05, 0.045, 0.27, steel, 2.15, 1.54, -3.69);
  box(0.16, 0.03, 0.04, steel, 2.05, 1.05, -3.88);
  /* hob, pot and extractor hood */
  box(0.58, 0.045, 0.44, ink, 3.85, 1.242, -3.62);
  cyl(0.2, 0.2, 0.02, 14, iron, 3.85, 1.28, -3.62);
  cyl(0.17, 0.155, 0.24, 14, steel, 3.85, 1.4, -3.62);
  cyl(0.176, 0.176, 0.02, 14, steel, 3.85, 1.53, -3.62);
  sphere(0.035, ink, 3.85, 1.56, -3.62, { seg: 8 });
  box(0.24, 0.045, 0.06, ink, 3.63, 1.43, -3.44);
  box(0.74, 0.3, 0.5, steel, 3.85, 2.3, -3.62);
  box(0.28, 0.4, 0.28, steel, 3.85, 2.64, -3.72);
  /* rice cooker, cutting board, jars and hanging utensils */
  cyl(0.15, 0.17, 0.24, 12, white, 3.08, 1.33, -3.62);
  cyl(0.155, 0.155, 0.03, 12, ink, 3.08, 1.465, -3.62);
  sphere(0.03, ink, 3.08, 1.49, -3.62, { seg: 8 });
  rbox(0.42, 0.03, 0.27, 0.02, hinoki, 1.5, 1.245, -3.58);
  cyl(0.14, 0.1, 0.07, 12, ceramic, 2.72, 1.245, -3.55);
  [[2.66, -3.52, leafMaple], [2.76, -3.58, leafMaple2], [2.72, -3.5, ochre]].forEach(([fx, fz, fm]) => sphere(0.045, fm, fx, 1.3, fz, { seg: 8, cast: false }));
  box(0.92, 0.05, 0.22, midWood, 1.35, 1.96, -3.78);
  [[1.05, 0.07, 0.16, white], [1.33, 0.065, 0.19, leafGreen], [1.62, 0.075, 0.14, ochre]].forEach(([jx, jr, jh, jm]) => cyl(jr, jr, jh, 10, jm, jx, 1.985 + jh / 2, -3.78));
  box(0.86, 0.035, 0.03, steel, 1.38, 1.74, -3.88);
  [1.1, 1.38, 1.66].forEach((ux, i) => {
    cyl(0.014, 0.014, 0.36, 6, steel, ux, 1.56, -3.86);
    if (i === 0) box(0.11, 0.12, 0.025, steel, ux, 1.35, -3.86);
    else if (i === 1) cyl(0.07, 0.05, 0.05, 10, steel, ux, 1.34, -3.86, { rx: PI / 2 });
    else box(0.09, 0.14, 0.025, steel, ux, 1.34, -3.86);
  });
  /* compact fridge in the right corner, with two doors and handles */
  rbox(0.6, 1.52, 0.58, 0.035, white, 4.98, FLOOR + 0.78, -3.62);
  rbox(0.58, 0.9, 0.045, 0.02, white, 4.98, FLOOR + 0.48, -3.315);
  rbox(0.58, 0.52, 0.045, 0.02, white, 4.98, FLOOR + 1.23, -3.315);
  box(0.035, 0.42, 0.04, steel, 4.74, FLOOR + 1.0, -3.28);
  box(0.035, 0.34, 0.04, steel, 4.74, FLOOR + 0.46, -3.28);
  /* small wall calendar beside the window */
  box(0.26, 0.34, 0.015, white, 4.32, 1.88, -3.91);
  box(0.26, 0.07, 0.02, rust, 4.32, 2.01, -3.9);

  /* ---------- rebuilt bath: hinoki tub, stool, shelf and mirror ---------- */
  box(1.3, 0.09, 0.95, hinoki, 4.38, FLOOR + 0.045, -0.55, { receive: true });
  box(1.3, 0.57, 0.08, hinoki, 4.38, FLOOR + 0.375, -0.985);
  box(1.3, 0.57, 0.08, hinoki, 4.38, FLOOR + 0.375, -0.115);
  box(0.08, 0.57, 0.79, hinoki, 3.77, FLOOR + 0.375, -0.55);
  box(0.08, 0.57, 0.79, hinoki, 4.99, FLOOR + 0.375, -0.55);
  rbox(1.34, 0.05, 0.12, 0.02, hinoki, 4.38, FLOOR + 0.675, -1.01);
  rbox(1.34, 0.05, 0.12, 0.02, hinoki, 4.38, FLOOR + 0.675, -0.09);
  rbox(0.12, 0.05, 0.8, 0.02, hinoki, 3.75, FLOOR + 0.675, -0.55);
  rbox(0.12, 0.05, 0.8, 0.02, hinoki, 5.01, FLOOR + 0.675, -0.55);
  box(1.28, 0.025, 0.06, darkWood, 4.38, FLOOR + 0.42, -1.03);
  box(1.28, 0.025, 0.06, darkWood, 4.38, FLOOR + 0.42, -0.07);
  plane(1.14, 0.82, bathWater, 4.38, FLOOR + 0.57, -0.55, { rx: -PI / 2, cast: false });
  /* tap on the right wall above the tub */
  cyl(0.03, 0.03, 0.22, 8, steel, 5.24, 1.38, -0.55, { rz: PI / 2 });
  cyl(0.022, 0.022, 0.18, 8, steel, 5.14, 1.3, -0.55);
  box(0.1, 0.05, 0.05, steel, 5.09, 1.38, -0.55);
  /* wooden stool, bucket and soap bottle */
  rbox(0.44, 0.06, 0.32, 0.018, hinoki, 3.34, FLOOR + 0.2, -0.68);
  [[-0.17, -0.11], [0.17, -0.11], [-0.17, 0.11], [0.17, 0.11]].forEach(([dx, dz]) => rbox(0.06, 0.17, 0.06, 0.012, hinoki, 3.34 + dx, FLOOR + 0.085, -0.68 + dz));
  cyl(0.14, 0.115, 0.18, 12, hinoki, 3.42, FLOOR + 0.09, -0.24);
  cyl(0.12, 0.12, 0.015, 12, bathWater, 3.42, FLOOR + 0.175, -0.24);
  cyl(0.035, 0.04, 0.13, 8, white, 3.3, FLOOR + 0.295, -0.68);
  /* shelf, bottles and mirror on the north wall */
  rbox(1.0, 0.05, 0.22, 0.012, hinoki, 4.25, 1.45, -1.29);
  rbox(0.52, 0.025, 0.36, 0.01, towelMat, 3.6, FLOOR + 0.09, -0.55);
  cyl(0.018, 0.018, 0.52, 8, steel, 5.29, 1.62, 0.0, { rx: PI / 2 });
  rbox(0.035, 0.44, 0.32, 0.012, towelMat, 5.27, 1.39, 0.0);
  [[3.92, white, 0.17], [4.12, leafGreen, 0.14], [4.3, ochre, 0.19], [4.52, white, 0.15]].forEach(([bx, bm, bh]) => cyl(0.04, 0.045, bh, 10, bm, bx, 1.475 + bh / 2, -1.29));
  box(0.5, 0.62, 0.04, darkWood, 4.42, 1.98, -1.31);
  plane(0.42, 0.54, basic("#cfe0e3", { transparent: true, opacity: .68 }), 4.42, 1.98, -1.285);
  box(0.4, 0.04, 0.12, hinoki, 4.42, 1.58, -1.26);

  /* firewood stacked against the right wall */
  const logMat = mat("#7a5c3d", { map: textures.wood({ photo: "bark", base: "#7a5c3d", dark: "#58412a", light: "#96754f", rx: 1, ry: 1 }), roughness: .92 });
  for (let r = 0; r < 3; r++) {
    for (let j = 0; j < 4; j++) {
      if (r === 2 && j === 3) continue;
      cyl(0.092, 0.1, 0.6, 9, logMat, 5.76, 0.12 + r * 0.17, -3.1 + j * 0.23 + (r % 2) * 0.08, { rz: PI / 2 });
    }
  }

  /* ---------- interior lights ---------- */
  light.point("#ffb46c", 0.95, -2.3, 1.8, 0.2, { distance: 7.5, decay: 1.35 });
  light.point("#ffe1ba", 0.55, 2.9, 2.35, -2.5, { distance: 6.0, decay: 1.4 });
  light.point("#ffe5bf", 0.5, 3.6, 2.35, 1.95, { distance: 6.5, decay: 1.4 });
  light.point("#e8f2ff", 0.38, 4.15, 2.3, -0.4, { distance: 5.0, decay: 1.3 });

  /* soft steam puffs above the kitchen pot */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const sm = basic("#ffffff", { transparent: true, opacity: 0.08, depthWrite: false });
    const sp = sphere(0.12, sm, 3.85, 1.58 + i * 0.16, -3.62, { seg: 8, cast: false, receive: false });
    steam.push({ sp, mat: sm, ph: i / 3 });
  }

  /* collect leaf clusters for a very light breeze */
  const sway = [];
  ctx.scene.traverse(o => {
    if (o.isMesh && o.position.y > 0.3 && (o.material === leafGreen || o.material === leafDark || o.material === leafMaple || o.material === leafMaple2)) {
      sway.push({ o, rx: o.rotation.x, rz: o.rotation.z, phase: o.position.x * 1.3 + o.position.z * 0.7, amp: 0.012 + (sway.length % 5) * 0.003 });
    }
  });

  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    ambClock += dt;
    const t = ambClock;
    /* paddy water and bath water ripple slowly */
    waterTex.offset.x = (waterTex.offset.x + dt * 0.012) % 1;
    waterTex.offset.y = (waterTex.offset.y + dt * 0.004) % 1;
    bathWaterTex.offset.x = Math.sin(t * 0.22) * 0.02;
    bathWaterTex.offset.y = (bathWaterTex.offset.y + dt * 0.018) % 1;
    /* irori flames and coals breathe; the room lights stay steady */
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i].m;
      flames[i].mat.opacity = 0.6 + Math.sin(now * 0.0046 + flames[i].ph) * 0.1;
      f.scale.set(1 + Math.sin(now * 0.004 + i) * 0.08, 1 + Math.sin(now * 0.005 + i * 2.1) * 0.16, 1 + Math.cos(now * 0.0037 + i) * 0.08);
      f.rotation.y = now * 0.0005 + i;
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i], a = t * 0.8 + s.phase;
      s.o.rotation.z = s.rz + Math.sin(a) * s.amp;
      s.o.rotation.x = s.rx + Math.cos(a * 0.8 + 0.5) * s.amp * 0.7;
    }
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((now * 0.00017 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(3.85 + Math.sin(p * 6.2 + i * 1.7) * 0.06 + p * 0.1, 1.58 + p * 0.72, -3.62 + Math.cos(p * 5.1 + i) * 0.04);
      const sc = 0.5 + p * 1.9;
      s.sp.scale.set(sc, sc * 0.9, sc);
      s.mat.opacity = Math.sin(p * PI) * 0.15;
    }
  });

  return {
    fov: 61,
    exposure: 0.97,
    shots: [
      {
        key: "Arrival", title: "A thatched farmhouse above the rice terraces",
        text: "This farmhouse sits in a Miyoshi mountain valley, its broad thatched roof above flooded rice terraces and a mossy garden.",
        eye: V(9.4, 1.95, 10.2), look: V(0, 1.8, -0.2), hold: 3.2
      },
      {
        key: "Engawa", title: "The wide veranda faces the garden",
        text: "Along the timber engawa, shoji screens open the living room to the garden path, rice fields and afternoon valley light.",
        eye: V(-4.3, 1.67, 4.35), look: V(-0.4, 1.15, 3.55), hold: 3.0, travel: 4.6,
        via: [V(6.6, 1.9, 9.0), V(2.4, 1.78, 7.4), V(-1.6, 1.72, 6.2), V(-3.6, 1.68, 5.2)],
        lookVia: [V(4.2, 1.4, 6.4), V(0.4, 1.25, 4.6)]
      },
      {
        key: "Irori", title: "A sunken hearth anchors the living room",
        text: "A square sunken irori holds ash, charcoal and a hanging iron kettle, framed by dark beams, tatami and old wooden chests.",
        eye: V(-4.05, 1.68, 2.35), look: V(-2.2, 0.94, -0.12), hold: 3.1, travel: 4.2,
        via: [V(-4.15, 1.67, 4.05), V(-3.86, 1.67, 3.72), V(-3.86, 1.67, 3.05), V(-4.02, 1.68, 2.55)],
        lookVia: [V(-1.2, 1.2, 4.6), V(-1.6, 1.0, 1.2)]
      },
      {
        key: "Tatami", title: "A quiet guest room with garden windows",
        text: "Tatami mats, a low table and floor cushions fill the guest room, beside a hanging scroll and a paper-screened garden window.",
        eye: V(1.35, 1.65, 2.95), look: V(3.85, 0.95, 1.7), hold: 3.0, travel: 4.4,
        via: [V(-3.5, 1.67, 2.15), V(-1.5, 1.66, 2.05), V(0.15, 1.66, 2.05), V(1.0, 1.66, 2.4)],
        lookVia: [V(-1.2, 1.1, 1.6), V(0.6, 1.0, 1.8)]
      },
      {
        key: "Kitchen", title: "A compact kitchen with a garden window",
        text: "New cabinets and a tiled splashback line the kitchen, with a sink, gas hob, hanging utensils and a window over the counter.",
        eye: V(1.2, 1.68, -1.85), look: V(3.85, 1.08, -3.2), hold: 3.0, travel: 4.3,
        via: [V(1.3, 1.66, 2.25), V(1.45, 1.66, 0.7), V(1.45, 1.66, -0.75), V(1.25, 1.68, -1.7)],
        lookVia: [V(1.6, 1.1, 0.6), V(2.2, 1.1, -2.6)]
      },
      {
        key: "Bath", title: "A rebuilt hinoki bath at the back",
        text: "A compact hinoki soaking tub sits on pale tile beside a wooden stool, bucket and shelf of bottles under a frosted window.",
        eye: V(3.3, 1.64, 0.22), look: V(4.4, 0.92, -0.55), hold: 3.1, travel: 4.6,
        via: [V(1.6, 1.67, -1.2), V(1.7, 1.67, -0.1), V(2.05, 1.66, 0.9), V(3.75, 1.65, 1.05), V(3.75, 1.64, 0.32)],
        lookVia: [V(2.4, 1.2, -0.8), V(3.6, 1.05, 0.2), V(4.1, 0.95, -0.4)]
      }
    ]
  };
};

