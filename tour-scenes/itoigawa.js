/* Itoigawa, Niigata — invented snow-country timber house (112 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["itoigawa"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex, scene } = ctx;
  const M = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, mountains, sea ---------- */
  sky("#9eb7ca", "#d3dfe5", "#edf0ee", { fog: "#dce5e9", fogNear: 38, fogFar: 130 });
  light.hemi("#d3e4f1", "#cfd6da", 0.74);
  const sun = light.dir("#ffe5c2", 1.85, -12, 11.5, 10, { tx: 0, ty: 1.2, tz: 0, size: 17, map: 1024 });
  const snowMat = mat("#eef3f6", { map: textures.plaster({ base: "#eef3f6", rx: 5, ry: 5, seed: 3 }), roughness: 0.94 });
  const snowShade = mat("#d7e2ea", { map: textures.plaster({ base: "#d7e2ea", rx: 5, ry: 5, seed: 4 }), roughness: 0.95 });
  const rock = mat("#6b7980", { map: textures.gravel({ photo: "mossyrock", base: "#6b7980", dark: "#4f5c62", light: "#8a979d", rx: 4, ry: 4, seed: 6 }), roughness: 0.95 });
  [[-42, -60, 30, 15], [-10, -66, 37, 19], [26, -62, 33, 17], [54, -58, 27, 13]].forEach(([x, z, r, h], i) => {
    cyl(r * 0.08, r, h, 18, i % 2 ? snowShade : rock, x, h / 2 - 1.0, z, { cast: false, receive: false });
    cyl(r * 0.045, r * 0.34, h * 0.36, 18, snowMat, x, h * 0.84 - 1.0, z, { cast: false, receive: false });
  });
  const seaTex = textures.water({ base: "#567780", light: "#9db6bd", dark: "#36535e", rx: 7, ry: 2, seed: 12 });
  const seaMat = mat("#9db2b8", { map: seaTex, roughness: 0.22, metalness: 0.18 });
  plane(180, 46, seaMat, 0, -0.45, -44, { rx: -M / 2, cast: false, receive: false });
  box(180, 0.9, 1.6, rock, 0, -0.68, -21.2, { cast: false, receive: false });
  box(179.6, 0.16, 1.7, snowMat, 0, -0.2, -21.2, { cast: false, receive: false });
  plane(120, 76, mat("#edf2f5", { map: textures.gravel({ base: "#e8eef2", dark: "#cdd9e1", light: "#f6f9fb", rx: 8, ry: 6, seed: 5 }), roughness: 0.93 }), 0, -0.04, 16, { rx: -M / 2, cast: false });

  /* ---------- road, snow banks and yard ---------- */
  const asphalt = mat("#5a6269", { map: textures.gravel({ base: "#5a6269", dark: "#434a50", light: "#737c83", rx: 6, ry: 2, seed: 8 }), roughness: 0.9 });
  box(90, 0.05, 2.9, asphalt, 0, -0.005, 6.2, { cast: false });
  box(90, 0.035, 0.55, mat("#e6eef3", { map: textures.plaster({ base: "#e6eef3", rx: 6, ry: 1, seed: 9 }), roughness: 0.9 }), 0, 0.02, 6.25, { cast: false });
  box(90, 0.045, 0.34, mat("#3f474d", { map: textures.gravel({ base: "#3f474d", dark: "#2c3237", light: "#565f66", rx: 6, ry: 1, seed: 10 }), roughness: 0.85 }), 0, 0.035, 5.45, { cast: false });
  box(90, 0.045, 0.34, mat("#3f474d", { map: textures.gravel({ base: "#3f474d", dark: "#2c3237", light: "#565f66", rx: 6, ry: 1, seed: 10 }), roughness: 0.85 }), 0, 0.035, 7.0, { cast: false });
  [-1, 1].forEach(side => {
    rbox(60, 0.44, 0.72, 0.16, snowMat, 0, 0.18, 6.2 + side * 1.75, { cast: false, receive: false });
    for (let i = 0; i < 10; i++) sphere(0.34 + (i % 3) * 0.1, snowMat, -22 + i * 4.9 + (i % 2) * 0.8, 0.28, 6.2 + side * (1.95 + (i % 3) * 0.1), { sx: 1.3, sy: 0.62, sz: 0.9, seg: 8, cast: false, receive: false });
  });
  const pathMat = mat("#7f8485", { map: textures.gravel({ base: "#7f8485", dark: "#666b6c", light: "#9a9fa0", rx: 2, ry: 2, seed: 9 }), roughness: 0.92 });
  box(0.9, 0.03, 2.0, pathMat, 1.05, 0.015, 3.85, { cast: false });
  [[0.04, 2.95, 0.3], [1.56, 3.05, 0.36], [0.06, 4.0, 0.42], [1.58, 4.1, 0.38]].forEach(([x, z, s]) => sphere(s, snowMat, x, s * 0.5, z, { sx: 0.8, sy: 0.55, sz: 1.15, seg: 8, cast: false, receive: false }));
  const stoneMat = mat("#8b8b82", { map: textures.stone({ base: "#8b8b82", dark: "#64645c", light: "#adaca1", rx: 2, ry: 1 }), roughness: 0.94 });
  box(4.6, 0.78, 0.32, stoneMat, -1.75, 0.39, 3.45, { cast: false });
  box(4.7, 0.16, 0.42, snowMat, -1.75, 0.84, 3.45, { cast: false, receive: false });

  /* ---------- neighbour houses and utility pole ---------- */
  const nbRoof = mat("#39434a", { map: textures.tile({ photo: "kawara", base: "#39434a", dark: "#242c32", light: "#5b666e", rx: 5, ry: 2 }), roughness: 0.82 });
  function neighbour(x, z, w, h, d, body) {
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: 17 }), roughness: 0.92 }), x, h / 2 - 0.02, z, { cast: false, receive: false });
    const ang = 0.55, sl = Math.hypot(d / 2 + 0.35, h * 0.36);
    [-1, 1].forEach(s => {
      box(w + 0.7, 0.16, sl + 0.1, nbRoof, x, h + h * 0.18 + 0.06, z + s * (d / 4 + 0.1), { rx: s * ang, cast: false, receive: false });
      box(w + 0.76, 0.13, sl * 0.96, snowMat, x, h + h * 0.18 + 0.2, z + s * (d / 4 + 0.1), { rx: s * ang, cast: false, receive: false });
    });
    box(w * 0.34, 0.58, 0.05, basic("#ffdf9f", { transparent: true, opacity: 0.82, depthWrite: false }), x - w * 0.18, h * 0.56, z + d / 2 + 0.03, { cast: false });
    box(w * 0.3, 0.5, 0.05, basic("#cfdde6"), x + w * 0.2, h * 0.55, z + d / 2 + 0.03, { cast: false });
  }
  neighbour(-11.5, -1.2, 5.4, 4.2, 5.2, "#dcd6ca");
  neighbour(12.6, -2.8, 5.0, 3.8, 5.0, "#e4ddd0");
  const poleMat = mat("#7c796f", { map: textures.wood({ base: "#7c796f", dark: "#5f5c54", light: "#99968b", rx: 1, ry: 4, seed: 12 }), roughness: 0.92 });
  cyl(0.09, 0.13, 6.8, 8, poleMat, -5.6, 3.4, 7.35, { cast: false });
  box(1.5, 0.09, 0.09, poleMat, -5.6, 5.9, 7.35, { cast: false });
  box(1.2, 0.08, 0.08, poleMat, -5.6, 5.45, 7.35, { cast: false });
  box(0.32, 0.22, 0.3, mat("#c9c4b6", { map: textures.plaster({ base: "#c9c4b6", rx: 1, ry: 1, seed: 47 }), roughness: 0.7 }), -5.6, 5.0, 7.05, { cast: false });
  [-0.62, -0.2, 0.24, 0.62].forEach((dx, i) => box(0.035, 0.035, 42, mat("#2e3236", { roughness: 0.7 }), -25 + 0.6 + dx, 6.15 - (i % 2) * 0.05, 7.35, { cast: false, receive: false }));

  /* ---------- house materials and helpers ---------- */
  const extWall = mat("#e8e2d5", { map: textures.plaster({ base: "#e8e2d5", rx: 3, ry: 2, seed: 7 }), roughness: 0.93 });
  const inWall = mat("#eee8dc", { map: textures.plaster({ base: "#eee8dc", rx: 2, ry: 1, seed: 11 }), roughness: 0.95 });
  const siding = mat("#584638", { map: textures.wood({ base: "#584638", dark: "#392d23", light: "#7b6350", planks: 8, rx: 3, ry: 1, seed: 4 }), roughness: 0.88 });
  const timber = mat("#4c392b", { map: textures.wood({ base: "#4c392b", dark: "#33261d", light: "#6a5240", rx: 2, ry: 2, seed: 13 }), roughness: 0.82 });
  const timberDark = mat("#33261d", { map: textures.wood({ base: "#33261d", dark: "#1f1712", light: "#4c3a2c", rx: 2, ry: 2, seed: 14 }), roughness: 0.8 });
  const floorWood = mat("#b78d61", { map: textures.wood({ base: "#b78d61", dark: "#8f6844", light: "#d3af83", planks: 7, rx: 3, ry: 3, seed: 5 }), roughness: 0.62 });
  const ceilWood = mat("#8d6c4f", { map: textures.wood({ base: "#8d6c4f", dark: "#6b4f38", light: "#ad8a67", planks: 7, rx: 4, ry: 3, seed: 8 }), roughness: 0.86 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#aea87a", dark: "#77734f", rx: 2, ry: 1 }), roughness: 0.95 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#3b464e", dark: "#242d33", light: "#5f6b74", rx: 6, ry: 3 }), roughness: 0.72 });
  const glassMat = basic("#c9dde9", { transparent: true, opacity: 0.25, side: "double", depthWrite: false });
  const frameMat = mat("#3f3024", { map: textures.wood({ base: "#3f3024", dark: "#291e16", light: "#5b4736", rx: 2, ry: 2, seed: 15 }), roughness: 0.8 });
  const metal = mat("#3a3e41", { map: textures.stone({ photo: "metal", base: "#3a3e41", dark: "#25282a", light: "#565b5f", rx: 2, ry: 2 }), roughness: 0.42, metalness: 0.55 });
  const whiteMetal = mat("#e7e9e7", { map: textures.plaster({ base: "#e7e9e7", rx: 2, ry: 2, seed: 16 }), roughness: 0.42, metalness: 0.18 });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#8d9293", dark: "#6f7576", light: "#a5a8a8", rx: 3, ry: 2 }), roughness: 0.82 });
  const kitchenFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#d7d1c4", dark: "#b6afa0", light: "#e6e0d4", rx: 4, ry: 2 }), roughness: 0.75 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#cdd5d3", dark: "#a7b2af", light: "#dfe5e3", rx: 3, ry: 2 }), roughness: 0.72 });
  const bathTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#e3e8e5", dark: "#c0cac7", light: "#f0f4f2", rx: 3, ry: 2 }), roughness: 0.5 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efdf", frame: "#4c392b" }), roughness: 0.9, side: "double" });
  const counterMat = mat("#9ca3a0", { map: textures.stone({ photo: "stonefloor", base: "#9ca3a0", dark: "#7c8380", light: "#b8bfbc", rx: 2, ry: 1 }), roughness: 0.5, metalness: 0.12 });

  function wallX(x0, x1, z, y0, y1, t, m) { return box(x1 - x0, y1 - y0, t, m || extWall, (x0 + x1) / 2, (y0 + y1) / 2, z, { cast: false, receive: true }); }
  function wallZ(z0, z1, x, y0, y1, t, m) { return box(t, y1 - y0, z1 - z0, m || extWall, x, (y0 + y1) / 2, (z0 + z1) / 2, { cast: false, receive: true }); }

  function windowAtZ(z, xc, w, y0, y1, out) {
    const h = y1 - y0, yc = (y0 + y1) / 2;
    box(w + 0.16, 0.09, 0.16, frameMat, xc, y1, z);
    box(w + 0.16, 0.09, 0.16, frameMat, xc, y0, z);
    box(0.09, h, 0.16, frameMat, xc - w / 2, yc, z);
    box(0.09, h, 0.16, frameMat, xc + w / 2, yc, z);
    box(0.045, h, 0.11, frameMat, xc, yc, z + out * 0.01);
    box(w, 0.045, 0.11, frameMat, xc, yc + 0.1, z + out * 0.01);
    plane(w, h, glassMat, xc, yc, z - out * 0.025, { ry: out < 0 ? M : 0 });
    box(w + 0.22, 0.09, 0.26, snowMat, xc, y0 - 0.05, z + out * 0.09, { cast: false, receive: false });
  }
  function windowAtX(x, zc, w, y0, y1, out) {
    const h = y1 - y0, yc = (y0 + y1) / 2;
    box(0.16, 0.09, w + 0.16, frameMat, x, y1, zc);
    box(0.16, 0.09, w + 0.16, frameMat, x, y0, zc);
    box(0.16, h, 0.09, frameMat, x, yc, zc - w / 2);
    box(0.16, h, 0.09, frameMat, x, yc, zc + w / 2);
    box(0.11, h, 0.045, frameMat, x + out * 0.01, yc, zc);
    box(0.11, 0.045, w, frameMat, x + out * 0.01, yc + 0.1, zc);
    plane(w, h, glassMat, x - out * 0.025, yc, zc, { ry: out > 0 ? M / 2 : -M / 2 });
    box(0.26, 0.09, w + 0.22, snowMat, x + out * 0.09, y0 - 0.05, zc, { cast: false, receive: false });
  }

  /* ---------- exterior shell (walls, openings, gable roof) ---------- */
  box(8.0, 0.38, 6.0, stoneMat, 0, -0.19, 0, { cast: false, receive: true });
  const extH = 2.72;
  /* front wall z = 2.7 */
  wallX(-3.8, -2.9, 2.7, 0, extH, 0.14); wallX(-2.9, -1.6, 2.7, 0, 0.95, 0.14); wallX(-2.9, -1.6, 2.7, 2.05, extH, 0.14);
  wallX(-1.6, 0.3, 2.7, 0, extH, 0.14); wallX(0.3, 1.3, 2.7, 2.05, extH, 0.14); wallX(1.3, 1.9, 2.7, 0, extH, 0.14);
  wallX(1.9, 2.9, 2.7, 0, 1.0, 0.14); wallX(1.9, 2.9, 2.7, 2.0, extH, 0.14); wallX(2.9, 3.8, 2.7, 0, extH, 0.14);
  /* back wall z = -2.7 */
  wallX(-3.8, -2.85, -2.7, 0, extH, 0.14); wallX(-2.85, -2.05, -2.7, 0, 1.25, 0.14); wallX(-2.85, -2.05, -2.7, 2.0, extH, 0.14);
  wallX(-2.05, 0.9, -2.7, 0, extH, 0.14); wallX(0.9, 2.6, -2.7, 0, 1.05, 0.14); wallX(0.9, 2.6, -2.7, 2.05, extH, 0.14);
  wallX(2.6, 3.8, -2.7, 0, extH, 0.14);
  /* west wall x = -3.8 */
  wallZ(-2.7, 0.5, -3.8, 0, extH, 0.14); wallZ(0.5, 1.6, -3.8, 0, 0.95, 0.14); wallZ(0.5, 1.6, -3.8, 2.05, extH, 0.14); wallZ(1.6, 2.7, -3.8, 0, extH, 0.14);
  /* east wall x = 3.8 */
  wallZ(-2.7, -1.8, 3.8, 0, extH, 0.14); wallZ(-1.8, -0.9, 3.8, 0, 1.15, 0.14); wallZ(-1.8, -0.9, 3.8, 2.0, extH, 0.14);
  wallZ(-0.9, 1.3, 3.8, 0, extH, 0.14); wallZ(1.3, 2.2, 3.8, 0, 1.0, 0.14); wallZ(1.3, 2.2, 3.8, 2.0, extH, 0.14); wallZ(2.2, 2.7, 3.8, 0, extH, 0.14);

  /* dark weatherboard skirt and corner posts */
  box(4.1, 0.78, 0.05, siding, -1.75, 0.39, 2.785, { cast: false }); box(2.5, 0.78, 0.05, siding, 2.55, 0.39, 2.785, { cast: false });
  box(7.62, 0.78, 0.05, siding, 0, 0.39, -2.785, { cast: false });
  box(0.05, 0.78, 5.42, siding, -3.885, 0.39, 0, { cast: false }); box(0.05, 0.78, 5.42, siding, 3.885, 0.39, 0, { cast: false });
  [[-3.84, -2.74], [3.84, -2.74], [-3.84, 2.74], [3.84, 2.74]].forEach(([x, z]) => box(0.2, extH, 0.2, timber, x, extH / 2, z));
  box(7.78, 0.14, 0.16, timber, 0, 2.64, 2.78); box(7.78, 0.14, 0.16, timber, 0, 2.64, -2.78);
  box(0.16, 0.14, 5.6, timber, -3.88, 2.64, 0); box(0.16, 0.14, 5.6, timber, 3.88, 2.64, 0);

  /* windows */
  windowAtZ(2.7, -2.25, 1.3, 0.95, 2.05, 1);
  windowAtZ(2.7, 2.4, 1.0, 1.0, 2.0, 1);
  windowAtZ(-2.7, -2.45, 0.8, 1.25, 2.0, -1);
  windowAtZ(-2.7, 1.75, 1.7, 1.05, 2.05, -1);
  windowAtX(-3.8, 1.05, 1.1, 0.95, 2.05, -1);
  windowAtX(3.8, -1.35, 0.9, 1.15, 2.0, 1);
  windowAtX(3.8, 1.75, 0.9, 1.0, 2.0, 1);

  /* front sliding entry door at x 0.3..1.3 */
  box(0.09, 2.05, 0.2, frameMat, 0.3, 1.025, 2.68); box(0.09, 2.05, 0.2, frameMat, 1.3, 1.025, 2.68);
  box(1.08, 0.09, 0.2, frameMat, 0.8, 2.08, 2.68);
  box(0.96, 2.05, 0.07, mat("#5b4636", { map: textures.wood({ base: "#5b4636", dark: "#3f3025", light: "#7a614c", rx: 1, ry: 2, seed: 21 }), roughness: 0.8 }), 0.8, 1.025, 2.67);
  plane(0.68, 1.2, glassMat, 0.8, 1.35, 2.625, { ry: 0 });
  box(0.68, 0.07, 0.05, frameMat, 0.8, 0.72, 2.62); box(0.04, 1.2, 0.05, frameMat, 0.48, 1.35, 2.62); box(0.04, 1.2, 0.05, frameMat, 1.12, 1.35, 2.62);
  box(0.04, 0.34, 0.06, metal, 1.12, 1.0, 2.58);
  box(1.1, 0.05, 0.28, snowMat, 0.8, 0.085, 2.84, { cast: false });

  /* gable roof with deep snow */
  const eaveY = 2.72, ridgeY = 5.07, halfSpan = 3.6, rise = ridgeY - eaveY;
  const roofAng = Math.atan2(rise, halfSpan);
  const slopeLen = Math.hypot(halfSpan, rise);
  const roofMidY = (eaveY + ridgeY) / 2;
  [-1, 1].forEach(s => {
    box(8.9, 0.17, slopeLen + 0.26, roofMat, 0, roofMidY + 0.05, s * 1.81, { rx: s * roofAng, cast: true, receive: true });
    box(9.0, 0.16, slopeLen * 0.965, snowMat, 0, roofMidY + 0.2, s * 1.89, { rx: s * roofAng, cast: false, receive: false });
    for (let i = 0; i < 6; i++) sphere(0.34, snowMat, -3.7 + i * 1.48, 2.82, s * 3.57, { sx: 1.35, sy: 0.55, sz: 0.72, seg: 8, cast: false, receive: false });
  });
  cyl(0.19, 0.19, 9.0, 10, snowMat, 0, ridgeY + 0.12, 0, { rz: M / 2, cast: false, receive: false });
  /* eave rafters, fascia, gutters, downpipes and bargeboards */
  for (let i = 0; i < 13; i++) {
    const rx = -3.72 + i * 0.62;
    [-1, 1].forEach(s => box(0.07, 0.09, 1.0, timber, rx, 3.0, s * 3.1, { rx: s * roofAng, cast: false }));
  }
  [-1, 1].forEach(s => {
    box(8.9, 0.16, 0.06, timber, 0, 2.7, s * 3.68, { cast: false });
    cyl(0.07, 0.07, 8.9, 8, metal, 0, 2.64, s * 3.74, { rz: M / 2, cast: false });
    [-4.2, 4.2].forEach(x => cyl(0.045, 0.045, 2.55, 8, metal, x, 1.38, s * 3.7, { cast: false }));
    [-1, 1].forEach(gx => box(0.08, 0.22, slopeLen + 0.2, timber, gx * 4.43, roofMidY + 0.02, s * 1.81, { rx: s * roofAng, cast: false }));
  });
  const gableShape = new T.Shape();
  gableShape.moveTo(-halfSpan, eaveY); gableShape.lineTo(0, ridgeY); gableShape.lineTo(halfSpan, eaveY); gableShape.closePath();
  const gableMat = mat("#e8e2d5", { map: textures.plaster({ base: "#e8e2d5", rx: 2, ry: 2, seed: 19 }), roughness: 0.93, side: "double" });
  [-3.75, 3.75].forEach(x => {
    const gm = new T.Mesh(new T.ShapeGeometry(gableShape), gableMat);
    gm.position.set(x, 0, 0); gm.rotation.y = x < 0 ? -M / 2 : M / 2; scene.add(gm);
    box(0.1, ridgeY - eaveY - 0.3, 0.16, timber, x + (x < 0 ? -0.06 : 0.06), (ridgeY + eaveY) / 2 - 0.1, 0);
  });
  const iceMat = basic("#d9ecf5", { transparent: true, opacity: 0.72, depthWrite: false });
  [-3.6, -2.7, -1.7, -0.5, 0.6, 1.8, 2.9, 3.7].forEach((x, i) => {
    const len = 0.28 + (i % 3) * 0.14;
    cyl(0.032, 0.002, len, 6, iceMat, x, 2.78 - len / 2, 3.52, { cast: false, receive: false });
  });
  /* small porch roof over the entry */
  box(2.1, 0.1, 0.95, roofMat, 0.8, 2.28, 3.05, { rx: 0.22, cast: true });
  box(2.16, 0.1, 0.88, snowMat, 0.8, 2.4, 3.07, { rx: 0.22, cast: false, receive: false });
  box(0.12, 2.2, 0.12, timber, 0.05, 1.1, 3.32); box(0.12, 2.2, 0.12, timber, 1.55, 1.1, 3.32);
  [-0.1, 0.45, 1.0, 1.55].forEach(x => box(0.06, 0.08, 0.9, timber, x, 2.19, 3.05, { rx: 0.22, cast: false }));
  [0.05, 1.55].forEach(x => box(0.08, 0.08, 0.5, timber, x, 2.12, 3.12, { rx: 0.22, cast: false }));
  [0.2, 0.7, 1.25].forEach((x, i) => cyl(0.025, 0.002, 0.2 + (i % 2) * 0.1, 6, iceMat, x, 2.12, 3.52, { cast: false, receive: false }));

  /* stovepipe and chimney cap showing above the snow roof */
  cyl(0.075, 0.075, 4.15, 10, metal, -0.45, 2.93, 0.25, { cast: false });
  cyl(0.16, 0.1, 0.16, 10, metal, -0.45, 5.06, 0.25, { cast: false });
  cyl(0.18, 0.18, 0.02, 10, snowMat, -0.45, 5.15, 0.25, { cast: false });

  /* ---------- interior floors, walls and ceiling ---------- */
  box(2.58, 0.05, 3.13, tatamiMat, -2.39, 0.025, 1.015);
  box(2.58, 0.05, 2.03, bathFloor, -2.39, 0.025, -1.565);
  box(4.78, 0.06, 1.85, floorWood, 1.29, 0.02, 0.375);
  box(0.2, 0.06, 1.28, floorWood, -1.0, 0.02, 1.94);
  box(1.48, 0.06, 1.28, floorWood, 2.94, 0.02, 1.94);
  box(4.78, 0.05, 2.03, kitchenFloor, 1.29, 0.015, -1.565);
  box(3.1, 0.05, 1.28, genkanTile, 0.65, -0.005, 1.94);
  box(3.1, 0.11, 0.12, timber, 0.65, 0.055, 1.3);
  /* tatami mat borders */
  [-3.06, -2.39, -1.72].forEach(x => box(0.035, 0.012, 3.05, mat("#3f4a3f", { map: textures.fabric({ base: "#3f4a3f", dark: "#2c352c", light: "#566356", rx: 2, ry: 2 }), roughness: 0.9 }), x, 0.057, 1.015, { cast: false }));
  [0.24, 0.99, 1.74].forEach(z => box(2.52, 0.012, 0.035, mat("#3f4a3f", { map: textures.fabric({ base: "#3f4a3f", dark: "#2c352c", light: "#566356", rx: 2, ry: 2 }), roughness: 0.9 }), -2.39, 0.0585, z, { cast: false }));

  /* tatami / living wall x = -1.1 with open shoji */
  wallZ(-0.55, 0.05, -1.1, 0, 2.4, 0.1, inWall);
  wallZ(1.55, 2.58, -1.1, 0, 2.4, 0.1, inWall);
  wallZ(0.05, 1.55, -1.1, 2.08, 2.4, 0.1, inWall);
  plane(0.77, 2.0, shojiMat, -1.07, 1.0, 0.44, { ry: M / 2 });
  plane(0.77, 2.0, shojiMat, -1.01, 1.0, 0.44, { ry: M / 2 });
  box(0.1, 0.09, 1.58, timber, -1.09, 2.07, 0.8);
  box(0.12, 0.04, 1.58, timber, -1.09, 0.04, 0.8);
  box(0.11, 2.04, 0.07, timber, -1.09, 1.02, 0.06); box(0.11, 2.04, 0.07, timber, -1.09, 1.02, 1.54);

  /* bath / kitchen wall x = -1.1 with open doorway */
  wallZ(-2.58, -1.72, -1.1, 0, 2.4, 0.1, inWall);
  wallZ(-0.86, -0.55, -1.1, 0, 2.4, 0.1, inWall);
  wallZ(-1.72, -0.86, -1.1, 2.02, 2.4, 0.1, inWall);
  box(0.16, 2.02, 0.11, timber, -1.1, 1.01, -1.72); box(0.16, 2.02, 0.11, timber, -1.1, 1.01, -0.86);
  box(0.16, 0.12, 0.97, timber, -1.1, 2.02, -1.29);
  /* short indigo noren over the bath doorway */
  const norenMat = mat("#3d4e63", { map: textures.fabric({ base: "#3d4e63", dark: "#293545", light: "#566b85", rx: 2, ry: 2 }), roughness: 0.94, side: "double" });
  [-1.6, -1.29, -0.98].forEach(z => plane(0.29, 0.34, norenMat, -1.075, 1.82, z, { ry: M / 2 }));

  /* kitchen / living wall z = -0.55 with wide opening */
  wallX(-3.8, -1.1, -0.55, 0, 2.4, 0.12, inWall);
  wallX(-1.1, 0.5, -0.55, 0, 2.4, 0.1, inWall);
  wallX(3.1, 3.68, -0.55, 0, 2.4, 0.1, inWall);
  wallX(0.5, 3.1, -0.55, 2.15, 2.4, 0.1, inWall);
  box(2.66, 0.12, 0.15, timber, 1.8, 2.15, -0.55);

  /* ceiling, beams and posts */
  box(7.5, 0.06, 5.16, ceilWood, 0, 2.5, 0, { cast: false, receive: true });
  [-2.1, -1.3, -0.55, 0.45, 1.5, 2.35].forEach(z => box(7.4, 0.11, 0.13, timberDark, 0, 2.4, z, { cast: false }));
  [[-3.66, -2.58], [3.66, -2.58], [-3.66, 2.58], [3.66, 2.58], [-1.1, -0.55], [-1.1, 1.55], [0.5, -0.55]].forEach(([x, z]) => box(0.13, 2.4, 0.13, timber, x, 1.2, z, { cast: false }));

  /* ---------- genkan furniture ---------- */
  rbox(0.9, 0.78, 0.34, 0.03, mat("#6f5540", { map: textures.wood({ base: "#6f5540", dark: "#4f3b2c", light: "#8f7157", rx: 1, ry: 2, seed: 22 }), roughness: 0.82 }), -0.38, 0.39, 2.44);
  box(0.98, 0.05, 0.4, timberDark, -0.38, 0.8, 2.42);
  box(0.32, 0.2, 0.04, timberDark, -0.65, 0.42, 2.245); box(0.32, 0.2, 0.04, timberDark, -0.12, 0.42, 2.245);
  box(0.1, 0.02, 0.025, metal, -0.65, 0.42, 2.215); box(0.1, 0.02, 0.025, metal, -0.12, 0.42, 2.215);
  /* boots, basket and umbrella stand */
  [[-0.05, 0.1, 2.15], [0.22, 0.1, 2.08]].forEach(([x, y, z], i) => {
    box(0.14, 0.26, 0.28, mat("#2f3337", { map: textures.plaster({ base: "#2f3337", rx: 1, ry: 1, seed: 23 }), roughness: 0.8 }), x, y + 0.13, z + i * 0.04);
    box(0.14, 0.1, 0.14, mat("#2f3337", { map: textures.plaster({ base: "#2f3337", rx: 1, ry: 1, seed: 23 }), roughness: 0.8 }), x, y + 0.05, z + i * 0.04 + 0.2);
  });
  cyl(0.13, 0.11, 0.36, 10, mat("#8d7a5f", { map: textures.wood({ photo: "bamboo", base: "#8d7a5f", dark: "#6b5b44", light: "#b09a78", rx: 2, ry: 2 }), roughness: 0.85 }), 0.95, 0.18, 2.32);
  cyl(0.035, 0.035, 0.86, 8, timberDark, 1.8, 0.44, 2.38);
  rbox(0.74, 0.42, 0.36, 0.03, mat("#7d6044", { map: textures.wood({ base: "#7d6044", dark: "#5b4430", light: "#9d7d5c", rx: 1, ry: 1, seed: 26 }), roughness: 0.82 }), 1.75, 0.21, 2.32);
  rbox(0.68, 0.08, 0.32, 0.03, mat("#41546b", { map: textures.fabric({ base: "#41546b", dark: "#2c3a4e", light: "#5d738e", rx: 2, ry: 1 }), roughness: 0.94 }), 1.75, 0.46, 2.3);
  /* wall hooks with a winter coat and scarf */
  box(0.08, 0.7, 0.5, mat("#4d5560", { map: textures.fabric({ base: "#4d5560", dark: "#363d46", light: "#687380", rx: 2, ry: 2 }), roughness: 0.94 }), 2.15, 1.3, 2.35);
  box(0.08, 0.08, 0.42, timberDark, 2.19, 1.75, 2.35);
  box(0.07, 0.62, 0.16, mat("#b1a07c", { map: textures.fabric({ base: "#b1a07c", dark: "#8c7d5f", light: "#cfc0a0", rx: 1, ry: 2 }), roughness: 0.92 }), 2.13, 1.38, 2.06);

  /* ---------- living room: wood stove, sofa, table ---------- */
  const stonePad = mat("#8d8a82", { map: textures.stone({ photo: "stonefloor", base: "#85827a", dark: "#615e57", light: "#a5a197", rx: 1, ry: 1 }), roughness: 0.95 });
  box(1.05, 0.06, 0.92, stonePad, -0.45, 0.085, 0.28);
  [-0.24, 0.24].forEach(dx => box(0.08, 0.08, 0.5, metal, -0.45 + dx, 0.14, 0.28));
  box(0.6, 0.76, 0.58, metal, -0.45, 0.5, 0.28);
  box(0.66, 0.06, 0.62, metal, -0.45, 0.9, 0.28);
  box(0.4, 0.42, 0.03, mat("#17191b", { map: textures.stone({ photo: "metal", base: "#17191b", dark: "#0d0f10", light: "#2a2e30", rx: 1, ry: 1 }), roughness: 0.35, metalness: 0.3 }), -0.45, 0.5, 0.58);
  const fireMat = basic("#ff9d45", { transparent: true, opacity: 0.9, depthWrite: false });
  box(0.26, 0.2, 0.02, fireMat, -0.45, 0.48, 0.6);
  box(0.34, 0.02, 0.04, metal, -0.45, 0.68, 0.61);
  /* kettle on the stove */
  cyl(0.21, 0.19, 0.2, 14, mat("#777d81", { map: textures.stone({ photo: "metal", base: "#777d81", dark: "#5a5f63", light: "#9aa0a4", rx: 1, ry: 1 }), roughness: 0.34, metalness: 0.5 }), -0.45, 1.03, 0.28);
  cyl(0.05, 0.08, 0.12, 10, metal, -0.45, 1.2, 0.28);
  const spout = cyl(0.025, 0.035, 0.24, 8, metal, -0.2, 1.06, 0.28, { rz: -0.9 });
  spout.castShadow = false;
  const fireLight = light.point("#ff9950", 0.86, -0.2, 1.15, 0.4, { distance: 6.5, decay: 1.4 });
  const fireGlow = basic("#ffb15c", { transparent: true, opacity: 0.55, depthWrite: false });
  box(0.14, 0.18, 0.015, fireGlow, -0.45, 0.51, 0.618);

  /* log basket beside the hearth */
  cyl(0.22, 0.19, 0.34, 12, mat("#8a765c", { map: textures.wood({ photo: "bamboo", base: "#8a765c", dark: "#665741", light: "#ad9878", rx: 2, ry: 2 }), roughness: 0.9 }), -0.96, 0.2, 0.92);
  [[0, 0], [0.08, 0.03], [-0.08, 0.02], [0.03, -0.08], [-0.04, 0.08]].forEach(([dx, dz], i) => {
    cyl(0.055, 0.06, 0.48 + (i % 2) * 0.06, 8, mat(i % 2 ? "#7b5b3f" : "#6b4e35", { map: textures.wood({ photo: "bark", base: i % 2 ? "#7b5b3f" : "#6b4e35", dark: "#4a3524", light: "#9a7754", rx: 1, ry: 1 }), roughness: 0.92 }), -0.96 + dx, 0.42, 0.92 + dz, { rz: (i - 2) * 0.06, cast: false });
  });
  /* sofa along the east wall */
  const sofaWood = mat("#7a5c40", { map: textures.wood({ base: "#7a5c40", dark: "#58412d", light: "#9a7a5a", rx: 1, ry: 2, seed: 27 }), roughness: 0.82 });
  const sofaFabric = mat("#aeb5b4", { map: textures.fabric({ base: "#aeb5b4", dark: "#8d9796", light: "#cfd4d2", rx: 3, ry: 2 }), roughness: 0.94 });
  box(0.78, 0.14, 1.9, sofaWood, 3.03, 0.45, 0.45);
  box(0.12, 0.72, 1.9, sofaWood, 3.43, 0.8, 0.45);
  [[2.72, -0.35], [2.72, 1.25], [3.32, -0.35], [3.32, 1.25]].forEach(([x, z]) => box(0.08, 0.4, 0.08, sofaWood, x, 0.2, z));
  rbox(0.68, 0.14, 0.86, 0.05, sofaFabric, 3.02, 0.56, 0.0); rbox(0.68, 0.14, 0.86, 0.05, sofaFabric, 3.02, 0.56, 0.9);
  rbox(0.14, 0.44, 0.44, 0.05, mat("#b07843", { map: textures.fabric({ base: "#b07843", dark: "#8d5d31", light: "#caa06d", rx: 2, ry: 2 }), roughness: 0.94 }), 3.28, 0.76, 0.35, { rz: -0.16 });
  rbox(0.14, 0.42, 0.42, 0.05, mat("#b07843", { map: textures.fabric({ base: "#b07843", dark: "#8d5d31", light: "#caa06d", rx: 2, ry: 2 }), roughness: 0.94 }), 3.28, 0.76, 0.95, { rz: -0.16 });
  /* rug and low table */
  const rugMat = mat("#a9b2ab", { map: textures.fabric({ base: "#9da8a0", dark: "#818c85", light: "#bfc7c0", rx: 4, ry: 3 }), roughness: 0.96 });
  box(2.3, 0.025, 1.55, rugMat, 1.45, 0.063, 0.45, { cast: false });
  const tableWood = mat("#5e452f", { map: textures.wood({ base: "#5e452f", dark: "#402e1f", light: "#806246", planks: 3, rx: 1, ry: 1, seed: 4 }), roughness: 0.7 });
  rbox(1.15, 0.075, 0.68, 0.035, tableWood, 1.15, 0.41, 0.55);
  [[0.68, 0.28], [1.62, 0.28], [0.68, 0.82], [1.62, 0.82]].forEach(([x, z]) => box(0.07, 0.32, 0.07, tableWood, x, 0.24, z));
  box(0.95, 0.06, 0.04, tableWood, 1.15, 0.35, 0.25); box(0.95, 0.06, 0.04, tableWood, 1.15, 0.35, 0.85);
  box(0.04, 0.06, 0.5, tableWood, 0.72, 0.35, 0.55); box(0.04, 0.06, 0.5, tableWood, 1.58, 0.35, 0.55);
  cyl(0.09, 0.11, 0.14, 12, mat("#454f52", { map: textures.stone({ photo: "metal", base: "#454f52", dark: "#333b3e", light: "#5f6a6e", rx: 1, ry: 1 }), roughness: 0.4, metalness: 0.25 }), 1.28, 0.52, 0.52);
  cyl(0.05, 0.05, 0.07, 10, mat("#d7d7cb", { map: textures.plaster({ base: "#d7d7cb", rx: 1, ry: 1, seed: 28 }), roughness: 0.4 }), 0.95, 0.49, 0.63); cyl(0.05, 0.05, 0.07, 10, mat("#d7d7cb", { map: textures.plaster({ base: "#d7d7cb", rx: 1, ry: 1, seed: 28 }), roughness: 0.4 }), 1.45, 0.49, 0.68);
  box(0.32, 0.035, 0.24, mat("#7e3f32", { map: textures.fabric({ base: "#7e3f32", dark: "#5e2d24", light: "#9c5848", rx: 1, ry: 1 }), roughness: 0.8 }), 0.82, 0.47, 0.44, { ry: 0.2 });
  rbox(0.46, 0.09, 0.46, 0.06, mat("#3e5068", { map: textures.fabric({ base: "#3e5068", dark: "#2a394f", light: "#5c728c", rx: 2, ry: 2 }), roughness: 0.94 }), 0.35, 0.14, 0.35);
  /* paper floor lamp in the corner */
  box(0.34, 0.06, 0.34, timberDark, 3.25, 0.05, 1.95);
  box(0.04, 1.15, 0.04, timberDark, 3.12, 0.62, 1.82); box(0.04, 1.15, 0.04, timberDark, 3.38, 0.62, 1.82);
  box(0.04, 1.15, 0.04, timberDark, 3.12, 0.62, 2.08); box(0.04, 1.15, 0.04, timberDark, 3.38, 0.62, 2.08);
  box(0.25, 0.56, 0.25, basic("#ffe2b0"), 3.25, 0.92, 1.95);
  box(0.3, 0.03, 0.04, timberDark, 3.25, 1.2, 1.82); box(0.3, 0.03, 0.04, timberDark, 3.25, 1.2, 2.08);
  box(0.04, 0.03, 0.3, timberDark, 3.12, 1.2, 1.95); box(0.04, 0.03, 0.3, timberDark, 3.38, 1.2, 1.95);
  /* wall art and coat pegs by the entry */
  box(0.62, 0.44, 0.04, mat("#e6dfd0", { map: textures.plaster({ base: "#e6dfd0", rx: 1, ry: 1, seed: 25 }), roughness: 0.8 }), 2.3, 1.62, 2.58, { cast: false });
  const artTex = tex(96, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fb4c4"); gr.addColorStop(0.55, "#d7dfe2"); gr.addColorStop(0.56, "#6f8a7a"); gr.addColorStop(1, "#3f5a52"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.moveTo(0, h * 0.56); g.lineTo(w * 0.3, h * 0.42); g.lineTo(w * 0.55, h * 0.55); g.lineTo(w * 0.8, h * 0.4); g.lineTo(w, h * 0.56); g.fill();
    g.fillStyle = "rgba(40,60,70,.35)"; g.fillRect(0, h * 0.78, w, 2); g.fillRect(0, h * 0.86, w, 1.5);
  }, { wrap: false });
  plane(0.52, 0.34, basic("#ffffff", { map: artTex }), 2.3, 1.62, 2.55, { ry: M });

  /* ---------- tatami room ---------- */
  const tatTable = mat("#4c3626", { map: textures.wood({ base: "#4c3626", dark: "#33241a", light: "#6b503a", planks: 3, rx: 1, ry: 1, seed: 6 }), roughness: 0.68 });
  rbox(1.15, 0.075, 0.7, 0.035, tatTable, -2.35, 0.37, 1.05);
  [[-2.82, 0.79], [-1.88, 0.79], [-2.82, 1.31], [-1.88, 1.31]].forEach(([x, z]) => box(0.07, 0.3, 0.07, tatTable, x, 0.2, z));
  box(0.95, 0.05, 0.04, tatTable, -2.35, 0.31, 0.79); box(0.95, 0.05, 0.04, tatTable, -2.35, 0.31, 1.31);
  rbox(0.5, 0.09, 0.5, 0.06, mat("#3e5068", { map: textures.fabric({ base: "#3e5068", dark: "#2a394f", light: "#5c728c", rx: 2, ry: 2 }), roughness: 0.94 }), -2.95, 0.095, 1.05);
  rbox(0.5, 0.09, 0.5, 0.06, mat("#a17640", { map: textures.fabric({ base: "#a17640", dark: "#7e5a2d", light: "#c39a63", rx: 2, ry: 2 }), roughness: 0.94 }), -1.75, 0.095, 1.05);
  cyl(0.08, 0.1, 0.13, 12, mat("#3d4a48", { map: textures.stone({ photo: "metal", base: "#3d4a48", dark: "#2b3634", light: "#566563", rx: 1, ry: 1 }), roughness: 0.38 }), -2.45, 0.48, 1.02);
  cyl(0.04, 0.045, 0.065, 10, mat("#e6e1d5", { map: textures.plaster({ base: "#e6e1d5", rx: 1, ry: 1, seed: 29 }), roughness: 0.45 }), -2.12, 0.46, 0.94); cyl(0.04, 0.045, 0.065, 10, mat("#e6e1d5", { map: textures.plaster({ base: "#e6e1d5", rx: 1, ry: 1, seed: 29 }), roughness: 0.45 }), -2.16, 0.46, 1.14);
  /* hanging scroll and alcove on the west wall */
  const scrollTex = tex(96, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#efe7d5"); bg.addColorStop(0.5, "#e8dfca"); bg.addColorStop(1, "#ddd2b9"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = "#c9bfa8"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.fillStyle = "rgba(120,104,78,.12)"; for (let i = 0; i < 40; i++) g.fillRect((i * 37) % w, (i * 53) % h, 1, 4 + (i % 5) * 2);
    g.fillStyle = "rgba(70,84,74,.22)"; g.beginPath(); g.moveTo(8, 128); g.quadraticCurveTo(26, 92, 42, 112); g.quadraticCurveTo(58, 82, 88, 124); g.lineTo(88, 140); g.lineTo(8, 140); g.fill();
    g.strokeStyle = "rgba(40,42,38,.72)"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(18, 132); g.quadraticCurveTo(36, 74, 48, 106); g.quadraticCurveTo(58, 66, 76, 122); g.stroke();
    g.lineWidth = 1.8; g.beginPath(); g.arc(66, 48, 11, 0, 7); g.stroke();
    g.fillStyle = "rgba(40,42,38,.52)"; g.fillRect(28, 146, 38, 3); g.fillRect(32, 154, 28, 2);
    g.fillStyle = "rgba(150,52,40,.78)"; g.fillRect(70, 150, 7, 7);
  }, { wrap: false });
  plane(0.5, 1.15, basic("#ffffff", { map: scrollTex }), -3.7, 1.55, 1.95, { ry: M / 2 });
  cyl(0.03, 0.03, 0.58, 8, timberDark, -3.69, 2.14, 1.95, { rx: M / 2 });
  cyl(0.025, 0.025, 0.56, 8, timberDark, -3.69, 0.97, 1.95, { rx: M / 2 });
  rbox(0.38, 0.4, 0.5, 0.02, mat("#6b5138", { map: textures.wood({ base: "#6b5138", dark: "#4b3827", light: "#8b6d4e", rx: 1, ry: 1, seed: 30 }), roughness: 0.8 }), -3.42, 0.2, 2.18);
  cyl(0.09, 0.07, 0.26, 10, mat("#53635e", { map: textures.stone({ photo: "stonefloor", base: "#53635e", dark: "#3a4844", light: "#71827c", rx: 1, ry: 1 }), roughness: 0.4 }), -3.42, 0.53, 2.18);
  for (let i = 0; i < 3; i++) cyl(0.008, 0.012, 0.42 + i * 0.06, 5, mat("#6b5a41", { map: textures.wood({ photo: "bark", base: "#6b5a41", dark: "#4a3d2c", light: "#8a7658", rx: 1, ry: 1 }), roughness: 0.9 }), -3.42 + (i - 1) * 0.04, 0.84, 2.18 + (i - 1) * 0.05, { rz: (i - 1) * 0.25 });
  /* paper andon in the tatami room */
  box(0.28, 0.05, 0.28, timberDark, -1.45, 0.06, 2.25);
  box(0.22, 0.5, 0.22, basic("#ffe0ae"), -1.45, 0.335, 2.25);
  box(0.3, 0.04, 0.3, timberDark, -1.45, 0.605, 2.25);
  [[-0.115, -0.115], [0.115, -0.115], [-0.115, 0.115], [0.115, 0.115]].forEach(([dx, dz]) => box(0.03, 0.52, 0.03, timberDark, -1.45 + dx, 0.33, 2.25 + dz));
  const tatamiLight = light.point("#ffd9a2", 0.5, -2.2, 1.95, 1.35, { distance: 5.5, decay: 1.6 });

  /* ---------- kitchen ---------- */
  const cabWood = mat("#8a6746", { map: textures.wood({ base: "#8a6746", dark: "#654a31", light: "#a98662", planks: 4, rx: 2, ry: 1, seed: 9 }), roughness: 0.78 });
  rbox(2.42, 0.82, 0.6, 0.02, cabWood, 2.1, 0.43, -2.27);
  box(2.36, 0.1, 0.52, timberDark, 2.1, 0.05, -2.3, { cast: false });
  box(2.5, 0.065, 0.68, counterMat, 2.1, 0.875, -2.27);
  for (let i = 0; i < 4; i++) {
    box(0.5, 0.66, 0.03, mat(i % 2 ? "#9a7651" : "#8f6b47", { map: textures.wood({ base: i % 2 ? "#9a7651" : "#8f6b47", dark: "#6b4f35", light: "#b8936c", planks: 2, rx: 1, ry: 1 }), roughness: 0.8 }), 1.12 + i * 0.58, 0.45, -1.95);
    box(0.16, 0.025, 0.04, metal, 1.12 + i * 0.58, 0.54, -1.925);
  }
  /* sink, faucet and sea-facing window above */
  box(0.6, 0.06, 0.06, mat("#c9d0cf", { map: textures.stone({ photo: "metal", base: "#c9d0cf", dark: "#a4abaa", light: "#e2e8e7", rx: 1, ry: 1 }), roughness: 0.32, metalness: 0.45 }), 2.25, 0.9, -2.44);
  box(0.6, 0.06, 0.06, mat("#c9d0cf", { map: textures.stone({ photo: "metal", base: "#c9d0cf", dark: "#a4abaa", light: "#e2e8e7", rx: 1, ry: 1 }), roughness: 0.32, metalness: 0.45 }), 2.25, 0.9, -2.08);
  box(0.06, 0.06, 0.3, mat("#c9d0cf", { map: textures.stone({ photo: "metal", base: "#c9d0cf", dark: "#a4abaa", light: "#e2e8e7", rx: 1, ry: 1 }), roughness: 0.32, metalness: 0.45 }), 1.98, 0.9, -2.26);
  box(0.06, 0.06, 0.3, mat("#c9d0cf", { map: textures.stone({ photo: "metal", base: "#c9d0cf", dark: "#a4abaa", light: "#e2e8e7", rx: 1, ry: 1 }), roughness: 0.32, metalness: 0.45 }), 2.52, 0.9, -2.26);
  box(0.48, 0.02, 0.3, mat("#68777a", { map: textures.stone({ photo: "metal", base: "#68777a", dark: "#4c585b", light: "#879699", rx: 1, ry: 1 }), roughness: 0.35, metalness: 0.3 }), 2.25, 0.92, -2.26);
  cyl(0.045, 0.05, 0.02, 10, metal, 1.95, 0.92, -2.49);
  cyl(0.022, 0.022, 0.3, 8, metal, 1.95, 1.0, -2.49);
  cyl(0.02, 0.02, 0.24, 8, metal, 2.06, 1.14, -2.49, { rz: M / 2 });
  cyl(0.018, 0.018, 0.09, 8, metal, 2.17, 1.1, -2.49);
  /* cooktop and kettle */
  box(0.56, 0.035, 0.44, mat("#25292c", { map: textures.stone({ photo: "metal", base: "#25292c", dark: "#17191b", light: "#3b4043", rx: 1, ry: 1 }), roughness: 0.45, metalness: 0.25 }), 1.15, 0.915, -2.27);
  [1.0, 1.3].forEach(x => cyl(0.11, 0.11, 0.012, 14, metal, x, 0.94, -2.27));
  cyl(0.13, 0.12, 0.16, 12, mat("#b4b9b9", { map: textures.stone({ photo: "metal", base: "#b4b9b9", dark: "#8f9595", light: "#d2d7d7", rx: 1, ry: 1 }), roughness: 0.3, metalness: 0.5 }), 1.3, 1.03, -2.27);
  cyl(0.03, 0.045, 0.08, 8, metal, 1.3, 1.15, -2.27);
  box(0.34, 0.03, 0.24, mat("#c9a777", { map: textures.wood({ base: "#c9a777", dark: "#a18155", light: "#e0c496", rx: 1, ry: 1, seed: 31 }), roughness: 0.8 }), 1.78, 0.93, -2.22, { ry: 0.16 });
  box(0.62, 0.13, 0.02, bathTile, 1.15, 0.975, -2.615, { cast: false }); box(0.66, 0.13, 0.02, bathTile, 2.25, 0.975, -2.615, { cast: false });
  /* shelf and jars above the counter */
  box(2.3, 0.055, 0.28, cabWood, 2.15, 1.72, -2.48);
  for (let i = 0; i < 6; i++) {
    const hh = 0.16 + (i % 3) * 0.05;
    cyl(0.055, 0.055, hh, 10, mat(["#c9b28b", "#8a9a8a", "#b67655", "#d3cabb"][i % 4], { map: textures.plaster({ base: ["#c9b28b", "#8a9a8a", "#b67655", "#d3cabb"][i % 4], rx: 1, ry: 1, seed: 32 + i }), roughness: 0.5 }), 1.15 + i * 0.36, 1.75 + hh / 2, -2.48);
    cyl(0.058, 0.058, 0.02, 10, timberDark, 1.15 + i * 0.36, 1.84 + hh / 2, -2.48);
  }
  /* fridge and pantry in the utility end */
  box(0.68, 1.78, 0.68, whiteMetal, -0.72, 0.9, -2.2);
  box(0.03, 0.46, 0.035, metal, -0.44, 1.26, -1.86); box(0.03, 0.34, 0.035, metal, -0.44, 0.72, -1.86);
  box(0.68, 0.03, 0.68, mat("#bfc5c4", { map: textures.plaster({ base: "#bfc5c4", rx: 1, ry: 1, seed: 36 }), roughness: 0.5 }), -0.72, 1.8, -2.2);
  rbox(0.52, 0.78, 0.5, 0.02, cabWood, 0.2, 0.4, -2.32);
  box(0.56, 0.05, 0.54, counterMat, 0.2, 0.81, -2.32);
  cyl(0.12, 0.1, 0.06, 12, mat("#b5a17f", { map: textures.wood({ base: "#b5a17f", dark: "#8f7c5c", light: "#d2c09c", rx: 1, ry: 1, seed: 37 }), roughness: 0.8 }), 0.2, 0.865, -2.32);
  box(0.1, 0.66, 0.06, timberDark, -1.0, 0.98, -1.0);
  box(0.34, 0.07, 0.13, mat("#6f6655", { map: textures.wood({ base: "#6f6655", dark: "#4f483c", light: "#8f8570", rx: 1, ry: 1, seed: 38 }), roughness: 0.8 }), -1.0, 0.07, -1.0);
  /* tea towel and pendant light */
  box(0.03, 0.3, 0.25, mat("#c2b9a7", { map: textures.fabric({ base: "#c2b9a7", dark: "#9c9484", light: "#ddd5c4", rx: 1, ry: 2 }), roughness: 0.92 }), 1.0, 0.66, -1.94);
  box(0.05, 0.5, 0.05, metal, 2.05, 2.22, -1.5);
  cyl(0.2, 0.28, 0.24, 14, basic("#ffe7bd"), 2.05, 1.94, -1.5);
  const kitchenLight = light.point("#ffe4bd", 0.68, 2.05, 1.75, -1.45, { distance: 6.5, decay: 1.5 });

  /* ---------- bath ---------- */
  box(2.56, 1.25, 0.035, bathTile, -2.39, 0.63, -2.62, { cast: false });
  box(0.035, 1.25, 2.0, bathTile, -3.66, 0.63, -1.58, { cast: false });
  box(0.035, 1.25, 2.0, bathTile, -1.14, 0.63, -1.58, { cast: false });
  const tubMat = mat("#dfe7e5", { map: textures.plaster({ base: "#dfe7e5", rx: 2, ry: 2, seed: 39 }), roughness: 0.35 });
  rbox(1.52, 0.58, 0.82, 0.12, tubMat, -2.87, 0.33, -2.1);
  const bathWaterMat = mat("#9db8bd", { map: textures.water({ base: "#6f8f95", light: "#a9c3c8", dark: "#4c6a70", rx: 2, ry: 1, seed: 40 }), transparent: true, opacity: 0.62, roughness: 0.15, metalness: 0.2, depthWrite: false });
  plane(1.34, 0.64, bathWaterMat, -2.87, 0.635, -2.1, { rx: -M / 2 });
  box(1.56, 0.05, 0.08, timber, -2.87, 0.64, -2.49); box(1.56, 0.05, 0.08, timber, -2.87, 0.64, -1.71);
  box(0.08, 0.05, 0.84, timber, -3.61, 0.64, -2.1); box(0.08, 0.05, 0.84, timber, -2.13, 0.64, -2.1);
  box(0.42, 0.05, 0.84, timber, -2.87, 0.69, -2.1, { cast: false });
  cyl(0.02, 0.02, 0.24, 8, metal, -3.56, 0.8, -2.1); cyl(0.018, 0.018, 0.18, 8, metal, -3.48, 0.93, -2.1, { rz: M / 2 });
  /* wash stool, bucket and mirror on the kitchen-side wall */
  rbox(0.42, 0.26, 0.3, 0.025, mat("#c4a77b", { map: textures.wood({ base: "#c4a77b", dark: "#9c8058", light: "#e0c79c", rx: 1, ry: 1, seed: 41 }), roughness: 0.85 }), -1.55, 0.17, -1.2);
  rbox(0.38, 0.05, 0.26, 0.02, mat("#b39266", { map: textures.wood({ base: "#b39266", dark: "#8c6f4a", light: "#d2b58c", rx: 1, ry: 1, seed: 42 }), roughness: 0.85 }), -1.55, 0.31, -1.2);
  cyl(0.16, 0.13, 0.24, 12, mat("#a6b8bd", { map: textures.stone({ photo: "metal", base: "#a6b8bd", dark: "#83959a", light: "#c4d4d8", rx: 1, ry: 1 }), roughness: 0.45 }), -2.0, 0.13, -0.85);
  box(0.05, 0.74, 0.5, mat("#2f3538", { map: textures.stone({ photo: "metal", base: "#2f3538", dark: "#1e2224", light: "#4a5256", rx: 1, ry: 1 }), roughness: 0.08, metalness: 0.85 }), -1.13, 1.5, -1.95, { cast: false });
  box(0.06, 0.05, 0.5, timber, -1.11, 1.1, -1.95);
  cyl(0.035, 0.035, 0.17, 8, mat("#b46d5b", { map: textures.plaster({ base: "#b46d5b", rx: 1, ry: 1, seed: 43 }), roughness: 0.45 }), -1.07, 1.2, -2.05);
  cyl(0.035, 0.035, 0.15, 8, mat("#7a9687", { map: textures.plaster({ base: "#7a9687", rx: 1, ry: 1, seed: 44 }), roughness: 0.45 }), -1.07, 1.19, -1.9);
  box(0.5, 0.02, 0.34, mat("#c2b9a7", { map: textures.fabric({ base: "#c2b9a7", dark: "#9c9484", light: "#ddd5c4", rx: 2, ry: 1 }), roughness: 0.95 }), -2.0, 0.06, -1.5, { cast: false });
  const bathLight = light.point("#ffe0b8", 0.6, -2.2, 2.0, -1.55, { distance: 5, decay: 1.6 });

  /* ---------- exterior details: snow-covered kei truck, tree, firewood, icicles ---------- */
  const truckWhite = mat("#e4e7e4", { map: textures.plaster({ base: "#e4e7e4", rx: 2, ry: 1, seed: 45 }), roughness: 0.45, metalness: 0.12 });
  const truckBlue = mat("#4c6475", { map: textures.plaster({ base: "#4c6475", rx: 2, ry: 1, seed: 46 }), roughness: 0.5 });
  box(2.9, 0.42, 1.34, truckWhite, 4.9, 0.66, 5.35);
  box(1.0, 0.82, 1.28, truckWhite, 4.15, 1.06, 5.35);
  box(0.05, 0.38, 1.02, basic("#2d3d48", { transparent: true, opacity: 0.8, depthWrite: false }), 3.63, 1.22, 5.35);
  box(0.64, 0.34, 0.04, basic("#334652"), 4.15, 1.22, 4.69); box(0.64, 0.34, 0.04, basic("#334652"), 4.15, 1.22, 6.01);
  box(1.5, 0.3, 0.05, truckBlue, 5.35, 0.86, 4.66); box(1.5, 0.3, 0.05, truckBlue, 5.35, 0.86, 6.04);
  box(0.05, 0.3, 1.34, truckBlue, 6.36, 0.86, 5.35);
  box(2.92, 0.08, 1.38, snowMat, 4.9, 1.52, 5.35, { cast: false, receive: false });
  box(1.0, 0.08, 1.3, snowMat, 4.15, 1.51, 5.35, { cast: false, receive: false });
  [[4.05, 4.74], [4.05, 5.96], [5.76, 4.74], [5.76, 5.96]].forEach(([x, z]) => cyl(0.27, 0.27, 0.17, 12, mat("#24282b", { map: textures.plaster({ base: "#24282b", rx: 1, ry: 1, seed: 48 }), roughness: 0.8 }), x, 0.29, z, { rx: M / 2 }));
  box(0.05, 0.12, 0.16, mat("#c44a36", { roughness: 0.4 }), 3.62, 0.68, 4.9); box(0.05, 0.12, 0.16, mat("#c44a36", { roughness: 0.4 }), 3.62, 0.68, 5.8);
  box(0.08, 0.12, 1.4, metal, 3.42, 0.42, 5.35);
  box(0.04, 0.14, 0.26, basic("#fff2c8"), 3.6, 0.72, 4.78); box(0.04, 0.14, 0.26, basic("#fff2c8"), 3.6, 0.72, 5.92);
  box(0.02, 0.16, 0.34, basic("#e8e6dc"), 3.58, 0.48, 5.35);
  box(0.12, 0.08, 0.06, metal, 3.75, 1.22, 4.62); box(0.12, 0.08, 0.06, metal, 3.75, 1.22, 6.08);
  [[4.05, 4.74], [4.05, 5.96], [5.76, 4.74], [5.76, 5.96]].forEach(([x, z]) => cyl(0.13, 0.13, 0.18, 10, mat("#9aa0a2", { map: textures.stone({ photo: "metal", base: "#9aa0a2", dark: "#7b8082", light: "#b8bec0", rx: 1, ry: 1 }), roughness: 0.4, metalness: 0.5 }), x, 0.29, z, { rx: M / 2 }));
  /* bare persimmon tree with snow on the branch tips */
  const bark = mat("#574538", { map: textures.wood({ photo: "bark", base: "#574538", dark: "#3b2e24", light: "#7a6250", rx: 1, ry: 2 }), roughness: 0.92 });
  cyl(0.1, 0.15, 2.2, 8, bark, 6.9, 1.1, 2.6, { cast: false });
  [[0.55, 0.45, 0.3], [-0.55, 0.55, -0.32], [0.3, 0.78, -0.25], [-0.4, 0.88, 0.28]].forEach(([dx, dy, rz], i) => {
    const br = cyl(0.03, 0.06, 1.4, 6, bark, 6.9 + dx * 0.8, 1.95 + dy * 0.35, 2.6 + dx * 0.2, { rz, ry: i * 1.7, cast: false });
    sphere(0.17, snowMat, 6.9 + dx * 1.4, 2.62 + dy * 0.36, 2.6 + dx * 0.25, { sx: 1.3, sy: 0.4, sz: 0.8, seg: 7, cast: false });
    br.castShadow = false;
  });
  sphere(0.26, snowMat, 6.9, 2.27, 2.6, { sx: 1.2, sy: 0.35, sz: 0.9, seg: 8, cast: false });
  /* firewood stacked under the east eave */
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    cyl(0.075, 0.08, 0.52, 8, mat(c % 2 ? "#7a5a3e" : "#654a34", { map: textures.wood({ photo: "bark", base: c % 2 ? "#7a5a3e" : "#654a34", dark: "#4a3524", light: "#9a7754", rx: 1, ry: 1 }), roughness: 0.92 }), 4.22 + c * 0.02, 0.16 + r * 0.14, 1.2 + c * 0.145, { rx: M / 2, cast: false });
  }
  box(0.72, 0.1, 1.02, snowMat, 4.28, 0.68, 1.6, { cast: false, receive: false });
  /* snow drifts along the front foundation */
  [[-3.2, 0.3], [-2.2, 0.24], [-1.2, 0.32], [2.5, 0.3], [3.3, 0.24]].forEach(([x, s]) => sphere(s, snowMat, x, s * 0.42, 3.02, { sx: 1.5, sy: 0.55, sz: 0.8, seg: 8, cast: false, receive: false }));

  /* ---------- falling snow, steam and fire animation ---------- */
  let flakes = null, flakeData = [];
  const puffs = [];
  if (!reduce) {
    let seed = 1234567;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const N = 96, fp = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      let x, z;
      const zone = i % 3;
      if (zone === 0) { x = -10 + rnd() * 20; z = 3.3 + rnd() * 5.6; }
      else if (zone === 1) { x = -10 + rnd() * 20; z = -12 + rnd() * 8.4; }
      else { x = (rnd() < 0.5 ? -1 : 1) * (4.6 + rnd() * 5.2); z = -4 + rnd() * 10; }
      const y = 0.2 + rnd() * 6.4;
      fp[i * 3] = x; fp[i * 3 + 1] = y; fp[i * 3 + 2] = z;
      flakeData.push({ x, z, y, sp: 0.65 + rnd() * 0.65, ph: rnd() * 6.28 });
    }
    const fg = new T.BufferGeometry();
    fg.setAttribute("position", new T.BufferAttribute(fp, 3));
    const snowSprite = tex(32, 32, (g, w, h) => {
      const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      rg.addColorStop(0, "rgba(255,255,255,.95)"); rg.addColorStop(0.45, "rgba(240,247,252,.6)"); rg.addColorStop(1, "rgba(240,247,252,0)");
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    }, { wrap: false });
    const fm = new T.PointsMaterial({ map: snowSprite, size: 0.095, transparent: true, opacity: 0.88, depthWrite: false, color: 0xffffff, sizeAttenuation: true });
    flakes = new T.Points(fg, fm);
    flakes.frustumCulled = false;
    scene.add(flakes);
    /* kettle steam puffs over the stove */
    for (let i = 0; i < 3; i++) {
      const sm = basic("#fff7ec", { transparent: true, opacity: 0.16, depthWrite: false });
      const sp = sphere(0.06, sm, -0.45, 1.32, 0.28, { seg: 8, cast: false, receive: false });
      sp.userData.phase = i / 3;
      puffs.push(sp);
    }
  }

  ctx.onFrame((now, time, dt) => {
    const t = now * 0.001;
    if (reduce) return;
    fireLight.intensity = 0.86;
    fireGlow.opacity = 0.5;
    if (flakes) {
      const arr = flakes.geometry.attributes.position.array;
      const step = Math.min(0.06, dt || 0.016);
      for (let i = 0; i < flakeData.length; i++) {
        const f = flakeData[i];
        let yy = f.y - step * f.sp;
        if (yy < 0.08) yy = 6.8;
        f.y = yy;
        arr[i * 3] = f.x + Math.sin(t * 0.55 + f.ph) * 0.32;
        arr[i * 3 + 1] = yy;
        arr[i * 3 + 2] = f.z + Math.cos(t * 0.4 + f.ph) * 0.2;
      }
      flakes.geometry.attributes.position.needsUpdate = true;
    }
    for (let i = 0; i < puffs.length; i++) {
      const sp = puffs[i];
      const p = ((now * 0.00024 + sp.userData.phase) % 1 + 1) % 1;
      sp.position.set(-0.45 + Math.sin(p * 6.283 + i * 2.1) * 0.07, 1.3 + p * 0.62, 0.28 + Math.cos(p * 5.2 + i) * 0.05);
      const sc = 0.7 + p * 2.5;
      sp.scale.set(sc, sc * 0.9, sc);
      sp.material.opacity = Math.min(0.18, p * 0.5) * (1 - p) * (1 - p) * 1.6;
    }
  });

  return {
    fov: 62,
    exposure: 1.0,
    shots: [
      {
        key: "Arrival", title: "A snow-road corner in Itoigawa",
        text: "This timber house stands on a snow-road corner in Itoigawa, between the mountains and the Sea of Japan.",
        eye: V(-6.6, 1.85, 6.6), look: V(0.0, 2.1, 0.5), hold: 3.4
      },
      {
        key: "Genkan", title: "Snow boots and a warm step inside",
        text: "Boots dry on the tile genkan below a cabinet and bench, with the sliding door shutting out the snow.",
        eye: V(1.6, 1.62, 1.55), look: V(-0.35, 0.85, 2.25), hold: 3.0, travel: 5.0,
        via: [V(1.7, 1.72, 4.7), V(0.85, 1.65, 3.35), V(0.8, 1.62, 2.1), V(1.25, 1.62, 1.62)],
        lookVia: [V(0.8, 1.5, 2.7), V(0.5, 1.1, 2.4)]
      },
      {
        key: "Living", title: "Wood stove and the living room",
        text: "A cast-iron stove and its long flue warm the timber living room, with a sofa and low table beside it.",
        eye: V(2.4, 1.62, 1.05), look: V(-0.4, 0.9, 0.3), hold: 3.1, travel: 4.2,
        via: [V(1.55, 1.64, 1.15), V(1.75, 1.64, 0.95)],
        lookVia: [V(0.8, 1.05, 0.75)]
      },
      {
        key: "Tatami", title: "Shoji open to the tatami room",
        text: "Sliding shoji reveal a tatami room with a low table, cushions and a hanging scroll on the plaster wall.",
        eye: V(0.35, 1.65, 0.95), look: V(-2.5, 0.85, 1.45), hold: 3.1, travel: 4.2,
        via: [V(1.1, 1.65, 1.0), V(0.15, 1.65, 1.05)],
        lookVia: [V(-0.6, 1.1, 1.2), V(-1.6, 0.9, 1.35)]
      },
      {
        key: "Kitchen", title: "A compact kitchen facing the sea",
        text: "The rebuilt kitchen keeps everything close: sink, cooktop and open shelves sit beneath a wide window facing the sea.",
        eye: V(2.2, 1.62, -0.25), look: V(2.2, 0.95, -2.4), hold: 3.0, travel: 4.4,
        via: [V(0.75, 1.65, 0.75), V(1.45, 1.64, 0.1), V(1.95, 1.62, -0.25)],
        lookVia: [V(1.7, 1.1, -1.2), V(2.1, 0.95, -2.1)]
      },
      {
        key: "Bath", title: "Warm tub behind an indigo curtain",
        text: "Beyond the short indigo curtain, a deep tub, tiled walls and a high window look out toward the winter sea.",
        eye: V(-0.3, 1.6, -1.3), look: V(-2.7, 0.82, -2.0), hold: 3.2, travel: 4.6,
        via: [V(2.2, 1.62, -0.25), V(1.2, 1.62, -0.95), V(0.25, 1.6, -1.25), V(-0.18, 1.6, -1.3)],
        lookVia: [V(0.8, 1.2, -1.5), V(-0.8, 1.0, -1.8), V(-1.7, 0.9, -1.95)]
      }
    ]
  };
};
