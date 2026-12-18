/* Iiyama snow-country house — sample 3D scene for the HomeBridge demo.
   Invented 1980 house, 115 m2, 5 rooms. Not a real property. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["iiyama"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, onFrame } = ctx;
  const R = Math.PI / 2;

  /* ---------- materials ---------- */
  /* soft snow canvas: fine blue-white mottling with tiny sparkle */
  function drawSnow(g, w, h) {
    g.fillStyle = "#c6d5e5"; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < 24; i++) { const x = r() * w, y = r() * h, rad = 14 + r() * 34; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, r() > .5 ? "rgba(255,255,255,.26)" : "rgba(120,146,176,.16)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    for (let i = 0; i < 900; i++) { g.fillStyle = r() > .55 ? "rgba(255,255,255,.5)" : "rgba(150,174,200,.26)"; g.fillRect(r() * w, r() * h, 1 + r() * 1.6, 1 + r() * 1.2); }
    for (let i = 0; i < 80; i++) { g.fillStyle = "rgba(255,255,255,.8)"; g.fillRect(r() * w, r() * h, 1, 1); }
  }
  const snow = mat("#c2d2e3", { map: ctx.tex(128, 128, drawSnow, { rx: 24, ry: 24 }), roughness: .94 });
  const roofSnow = mat("#c8d5e4", { map: ctx.tex(128, 128, drawSnow, { rx: 6, ry: 3 }), roughness: .92 });
  const bankSnow = mat("#c4d3e4", { map: ctx.tex(128, 128, drawSnow, { rx: 3, ry: 2 }), roughness: .95 });
  const lane = mat("#b9c8d6", { map: ctx.tex(128, 64, (g, w, h) => {
    drawSnow(g, w, h);
    g.fillStyle = "rgba(92,112,134,.34)"; g.fillRect(0, h * .22, w, h * .16); g.fillRect(0, h * .62, w, h * .16);
    g.fillStyle = "rgba(255,255,255,.34)"; g.fillRect(0, h * .40, w, h * .18);
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(80,100,122,.18)"; g.fillRect((i * 37) % w, h * .24 + (i % 5) * 2, 10 + (i % 4) * 6, 1.5); }
  }, { rx: 4, ry: 1 }), roughness: .9 });
  const plasterIn = mat("#efe6d6", { map: textures.plaster({ base: "#efe6d6", rx: 2, ry: 1.5 }), roughness: .93 });
  const plasterOut = mat("#e5dccb", { map: textures.plaster({ base: "#e5dccb", rx: 2, ry: 1.2 }), roughness: .93 });
  const timber = mat("#433024", { map: textures.wood({ base: "#4b3527", dark: "#2c1e15", light: "#604535", rx: 2, ry: 1, planks: 3 }), roughness: .82 });
  const beam = mat("#33261d", { map: textures.wood({ photo: "wood", base: "#33261d", dark: "#1c130e", light: "#4a382b", rx: 2, ry: 1 }), roughness: .86 });
  const smokeBeam = mat("#2b231e", { map: textures.wood({ photo: "wood", base: "#2b231e", dark: "#17110d", light: "#43362c", rx: 2, ry: 1 }), roughness: .9 });
  const cedar = mat("#9c724b", { map: textures.wood({ base: "#a0784f", dark: "#765335", light: "#bd9367", rx: 2, ry: 1, planks: 4 }), roughness: .8 });
  const floorWood = mat("#b58a5c", { map: textures.wood({ base: "#b68b5e", dark: "#8a613d", light: "#cfa475", rx: 5, ry: 4, planks: 8 }), roughness: .74 });
  const hallWood = mat("#a57b52", { map: textures.wood({ base: "#a67c53", dark: "#7b5839", light: "#bf9468", rx: 3, ry: 2, planks: 7 }), roughness: .78 });
  const tatami = mat("#aeaa7a", { map: textures.tatami({ base: "#aba676", dark: "#6d6a48", rx: 4, ry: 3 }), roughness: .95 });
  const stoneFloor = mat("#9b9992", { map: textures.stone({ base: "#9c9992", dark: "#66635d", light: "#bbb7ae", rx: 2, ry: 2 }), roughness: .9 });
  const ceilingWood = mat("#b18960", { map: textures.wood({ base: "#b28a61", dark: "#8a6845", light: "#c7a179", rx: 5, ry: 2, planks: 10, endJoints: false }), roughness: .86 });
  const smokeCeil = mat("#5a4737", { map: textures.wood({ base: "#5c4938", dark: "#3b2d21", light: "#725c48", rx: 4, ry: 2, planks: 8, endJoints: false }), roughness: .9 });
  const thatch = mat("#ab8655", { map: textures.thatch({ base: "#a98453", dark: "#6c5330", light: "#c5a26b", rx: 5, ry: 3 }), roughness: .96 });
  const tinRidge = mat("#5c646b", { map: textures.stone({ photo: "metal", base: "#5c646b", dark: "#3a4046", light: "#7d868e", rx: 4, ry: 1 }), roughness: .45, metalness: .55 });
  const glass = mat("#b9d2e4", { transparent: true, opacity: .07, roughness: .08, metalness: 0, depthWrite: false, side: "double" });
  const shoji = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efe0", frame: "#5c4230" }), emissive: "#ffe8c2", emissiveIntensity: .2, roughness: .9, side: "double" });
  const indigo = mat("#2e4664", { map: textures.fabric({ base: "#2e4664", dark: "#1e3147", light: "#466182", rx: 3, ry: 3 }), roughness: .93 });
  const rust = mat("#a4513b", { map: textures.fabric({ base: "#a4513b", dark: "#7a3929", light: "#c26d54", rx: 3, ry: 3 }), roughness: .93 });
  const creamCloth = mat("#d9cdb7", { map: textures.fabric({ base: "#d9cdb7", dark: "#b5a88e", light: "#ece2cf", rx: 3, ry: 3 }), roughness: .95 });
  const iron = mat("#45484c", { map: textures.stone({ photo: "metal", base: "#4c5054", dark: "#25282b", light: "#74787c", rx: 2, ry: 2 }), roughness: .42, metalness: .55 });
  const emberMat = mat("#b83e12", { emissive: "#ff4a10", emissiveIntensity: 1.7, roughness: .7 });
  const charcoal = mat("#2e241c", { map: textures.wood({ photo: "bark", base: "#2e241c", dark: "#120e0b", light: "#4f3d30", rx: 1, ry: 2 }), roughness: .96 });
  const mountainMat = mat("#5f7891", { map: textures.gravel({ photo: "mossyrock", base: "#5f7891", dark: "#465c74", light: "#7b92a9", rx: 5, ry: 5 }), roughness: .95 });
  const mountainMat2 = mat("#7b92a9", { map: textures.gravel({ photo: "mossyrock", base: "#7b92a9", dark: "#5f7891", light: "#9bb0c4", rx: 5, ry: 5 }), roughness: .95 });
  const snowCapMat = mat("#c8d6e4", { map: ctx.tex(128, 128, drawSnow, { rx: 3, ry: 3 }), roughness: .95 });
  const pine = mat("#2f4a3c", { map: textures.grass({ photo: "leaves", base: "#2f4a3c", dark: "#22382c", light: "#466351", rx: 3, ry: 4 }), roughness: .95 });
  const skiRed = mat("#d74a3a", { roughness: .5 });
  const skiTeal = mat("#2b8a99", { roughness: .5 });
  const barkMat = mat("#584537", { map: textures.wood({ photo: "bark", base: "#584537", dark: "#3a2c22", light: "#7a6450", rx: 1, ry: 2 }), roughness: .9 });
  const iceMat = mat("#d6e7f2", { roughness: .15, metalness: .05 });

  /* ---------- sky and exterior setting ---------- */
  sky("#7ea5cf", "#c8dceb", "#edf2f4", { fog: "#e1eaf1", fogNear: 26, fogFar: 135 });
  light.hemi("#d4e6f8", "#888a92", 0.42);
  light.dir("#ffdfb8", 1.68, -10, 8.6, 11, { tx: 0, ty: 1.2, tz: 0, size: 16, map: 1024 });
  plane(140, 140, snow, 0, -0.24, 0, { rx: -R, receive: true });
  plane(24, 2.2, lane, -4.2, -0.228, 6.05, { rx: -R, receive: true });
  /* cleared path from the lane to the genkan door, with stone pavers */
  plane(1.35, 1.3, mat("#c9d6e2", { map: ctx.tex(64, 64, drawSnow, { rx: 2, ry: 2 }), roughness: .93 }), -3.8, -0.222, 4.42, { rx: -R, receive: true });
  const paverMat = mat("#9c9a93", { map: textures.stone({ photo: "stonefloor", base: "#9c9a93", dark: "#77746d", light: "#bdb9b0", rx: 1, ry: 1 }), roughness: .88 });
  [[-4.15, 4.15, .42, .34], [-3.55, 4.55, .38, .3], [-4.05, 4.85, .4, .32], [-3.5, 5.15, .36, .3]].forEach(([x, z, w, d], i) => rbox(w, .05, d, .03, paverMat, x, -0.2, z, { ry: i * .18, cast: false }));
  /* low timber fence along the far side of the lane, with snow caps */
  [-9.4, -7.6, -5.8, -2.4, -.6, 1.2].forEach((x, i) => {
    box(.1, .78, .1, timber, x, .15, 7.32, { cast: true });
    sphere(.13, bankSnow, x, .56, 7.32, { sy: .55, seg: 8, cast: false });
    if (i < 5) box(1.7, .07, .05, timber, x + .9, .36, 7.32, { cast: false });
  });
  /* snow-covered stone lantern by the path */
  const lanternStone = mat("#8f8d86", { map: textures.stone({ photo: "stonefloor", base: "#8f8d86", dark: "#6b6963", light: "#b0ada4", rx: 1, ry: 1 }), roughness: .9 });
  cyl(.2, .26, .14, 8, lanternStone, -5.35, -.17, 4.55, { cast: true });
  cyl(.09, .11, .62, 8, lanternStone, -5.35, .21, 4.55, { cast: true });
  rbox(.34, .1, .34, .03, lanternStone, -5.35, .57, 4.55, { cast: true });
  box(.24, .22, .24, lanternStone, -5.35, .73, 4.55, { cast: true });
  cyl(.02, .3, .2, 4, lanternStone, -5.35, .94, 4.55, { ry: Math.PI / 4, cast: true });
  sphere(.2, bankSnow, -5.35, 1.06, 4.55, { sy: .42, seg: 8, cast: false });

  /* snow banks along the lane, with a gap for the entry path */
  const bankPositions = [[-10.2, 4.75], [-8.7, 4.7], [-7.2, 4.75], [-5.8, 4.8], [-2.1, 4.85], [-.4, 4.8], [-9.8, 7.5], [-7.8, 7.6], [-5.8, 7.55], [-3.8, 7.6], [-1.8, 7.55], [.8, 7.5]];
  bankPositions.forEach(([x, z], i) => sphere(1, bankSnow, x, -0.08, z, { sx: 1.2 + (i % 3) * .2, sy: .42 + (i % 2) * .12, sz: .85, seg: 8, cast: true, receive: true }));
  [[-7.2, 11.5, 2.2], [3.8, 12.5, 2.8]].forEach(([x, z, s]) => sphere(1, bankSnow, x, -0.05, z, { sx: s * 1.3, sy: s * .35, sz: s, seg: 8, cast: false }));

  /* trees: snowy conifers and one bare tree */
  function conifer(x, z, s) {
    cyl(.09 * s, .14 * s, 1.1 * s, 8, barkMat, x, -0.24 + .55 * s, z, { cast: true });
    sphere(.52 * s, bankSnow, x, -.2, z, { sx: 1.15, sy: .2, sz: 1.15, seg: 8, cast: false });
    for (let k = 0; k < 4; k++) {
      const rr = (.95 - k * .2) * s, ch = (1.02 - k * .07) * s, yy = (.98 + k * .58) * s;
      const px = x + (k % 2 ? .08 : -.06) * s, pz = z + ((k % 3) - 1) * .07 * s;
      cyl(.02, rr, ch, 12, pine, px, yy, pz, { cast: true });
      cyl(.02, rr * .62, ch * .36, 12, snowCapMat, px, yy + ch * .3, pz, { cast: false });
    }
    cyl(.02, .4 * s, .48 * s, 12, snowCapMat, x, 3.05 * s, z, { cast: false });
  }
  conifer(-8.7, 0.4, 1.05);
  conifer(8.2, 1.6, 1.2);
  conifer(-6.4, -6.8, 1.3);
  conifer(1.3, -19, 1.05);
  conifer(5.9, -21, 1.15);
  conifer(3.4, -23, .9);
  conifer(2.5, -9.5, .95);
  conifer(6.1, -11.5, 1.05);
  conifer(4.4, -12.5, .85);
  function bareTree(x, z, s) {
    cyl(.07 * s, .12 * s, 2.2 * s, 7, barkMat, x, -0.24 + 1.1 * s, z, { cast: true });
    sphere(.42 * s, bankSnow, x, -.2, z, { sx: 1.1, sy: .2, sz: 1.1, seg: 8, cast: false });
    [[-.35, .9, .5], [.4, 1.25, -.45], [-.2, 1.65, -.2], [.25, 1.9, .35], [-.5, 1.45, -.15], [.55, 1.6, .2]].forEach(([dx, h, dz]) => cyl(.018 * s, .04 * s, 1.05 * s, 6, barkMat, x + dx * s, h * s, z + dz * s, { rz: dx > 0 ? -.6 : .6, rx: dz > 0 ? .35 : -.25, cast: true }));
  }
  bareTree(-7.9, 8.8, 1.0);

  /* north mountains, ski slopes and lift (seen from the work-nook window) */
  cyl(.2, 28, 14, 20, mat("#93a8bd", { map: textures.gravel({ photo: "mossyrock", base: "#93a8bd", dark: "#6f8499", light: "#b3c4d6", rx: 6, ry: 6 }), roughness: .96 }), -8, 6.2, -62, { cast: false, receive: false });
  sphere(17, mat("#a9bbcd", { map: ctx.tex(128, 128, drawSnow, { rx: 5, ry: 5 }), roughness: .96 }), -14, 2.4, -36, { sx: 1.35, sy: .34, sz: .8, seg: 20, cast: false, receive: false });
  sphere(15, mat("#bccbdb", { map: ctx.tex(128, 128, drawSnow, { rx: 5, ry: 5 }), roughness: .96 }), 15, 2.0, -33, { sx: 1.3, sy: .32, sz: .8, seg: 20, cast: false, receive: false });
  [[-19, -43, 15, 12, mountainMat, .34], [4, -47, 19, 15, mountainMat2, .27], [26, -40, 14, 11, mountainMat, .3]].forEach(([x, z, r, h, m, sr]) => {
    cyl(.1, r, h, 20, m, x, h / 2 - .24, z, { cast: false, receive: false });
    cyl(.1, r * sr, h * sr, 20, snowCapMat, x, h - .24 - h * sr * .5, z, { cast: false, receive: false });
  });
  const skiHillMat = mat("#8ca2b7", { map: ctx.tex(128, 128, drawSnow, { rx: 6, ry: 6 }), roughness: .96 });
  cyl(.1, 11, 8.4, 16, skiHillMat, 3, 3.96, -28, { cast: false });
  cyl(.1, 4.6, 3.6, 16, snowCapMat, 3, 6.9, -28, { cast: false });
  const piste = mat("#becfe0", { map: ctx.tex(128, 128, drawSnow, { rx: 3, ry: 6 }), roughness: .9 });
  /* two pistes laid on the visible front face of the hill */
  [[1.5, .14], [4.5, -.12]].forEach(([x, ry]) => box(1.15, .07, 6.8, piste, x, 4.78, -23.7, { ry, rx: .62, cast: false }));
  /* lift towers, cables and chairs along the slope */
  [[5.9, -21.4, 3.55], [5.9, -25.4, 6.55]].forEach(([x, z, y]) => {
    cyl(.05, .06, 1.25, 6, iron, x, y, z, { cast: false });
    box(.5, .06, .08, iron, x, y + .62, z, { cast: false });
  });
  cyl(.035, .035, 7.4, 6, iron, 5.9, 5.55, -23.4, { rx: -.92, cast: false });
  cyl(.035, .035, 7.4, 6, iron, 6.55, 5.75, -23.4, { rx: -.92, cast: false });
  [[5.9, 4.25, -22.0], [5.9, 5.25, -23.3], [5.9, 6.25, -24.6]].forEach(([x, y, z]) => {
    box(.34, .3, .34, rust, x, y - .22, z, { cast: false });
    cyl(.02, .02, .3, 5, iron, x, y - .04, z, { cast: false });
  });
  /* soft hills to the south so the living-room window has a horizon */
  cyl(.1, 16, 7, 14, mountainMat2, 15, 3.2, 34, { cast: false });
  cyl(.1, 6.8, 3.1, 14, snowCapMat, 15, 6.4, 34, { cast: false });

  /* ---------- house shell ---------- */
  rbox(11.1, .16, 8.0, .05, stoneFloor, 0, -.18, 0, { cast: true, receive: true });
  box(10.9, .14, .24, stoneFloor, 0, -.07, 3.65, { cast: false });
  box(10.9, .14, .24, stoneFloor, 0, -.07, -3.65, { cast: false });
  box(.24, .14, 7.06, stoneFloor, -5.25, -.07, 0, { cast: false });
  box(.24, .14, 7.06, stoneFloor, 5.25, -.07, 0, { cast: false });

  /* steep snow-country roof: thick thatch, snow load and timber snow guards */
  const th = Math.atan2(3.5, 4.45), L = Math.sqrt(3.5 * 3.5 + 4.45 * 4.45), RIDGE = 6.3;
  const sT = Math.sin(th), cT = Math.cos(th);
  function roofSlope(sign, len, thick, material, dist, off, w) {
    const y = RIDGE - sT * dist + cT * off;
    return box(w || 11.9, thick, len, material, 0, y, sign * (cT * dist + sT * off), { rx: sign * th, cast: true, receive: true });
  }
  [1, -1].forEach(s => {
    roofSlope(s, L, .34, thatch, L / 2, -.17, 12.1);
    roofSlope(s, L * .78, .17, roofSnow, L * .39, .095, 12.25);
    [1.0, 2.25].forEach(d => roofSlope(s, .09, .09, timber, d, d < 2 ? .22 : .225, 12.3));
  });
  cyl(.34, .34, 12.3, 12, tinRidge, 0, RIDGE + .06, 0, { rz: R });
  cyl(.2, .2, 12.35, 10, roofSnow, 0, RIDGE + .42, 0, { rz: R, cast: false });
  [1, -1].forEach(s => {
    const sh = new T.Shape();
    sh.moveTo(-3.6, 2.7); sh.lineTo(0, 6.26); sh.lineTo(3.6, 2.7);
    const g = new T.Mesh(new T.ShapeGeometry(sh), mat("#e4dbc9", { map: textures.plaster({ rx: 2, ry: 1 }), side: "double", roughness: .93 }));
    g.rotation.y = -R; g.position.set(s * 5.2, 0, 0);
    ctx.add(g, { cast: false, receive: true });
    box(.18, .2, 7.5, beam, s * 5.23, 2.72, 0);
    box(.17, 2.75, .17, timber, s * 5.12, 1.36, 3.52);
    box(.17, 2.75, .17, timber, s * 5.12, 1.36, -3.52);
    /* bargeboards along the gable edges */
    [1, -1].forEach(zs => box(.09, .24, L, timber, s * 5.28, 4.55, zs * 2.225, { rx: zs * th, cast: false }));
    /* eave rafters, gutter, downpipe and icicles */
    for (let i = 0; i < 6; i++) box(.075, .1, .82, timber, -5.0 + i * 2.0, 2.62, s * 3.95, { rx: s * th, cast: false });
    cyl(.07, .07, 12.2, 8, tinRidge, 0, 2.72, s * 4.42, { rz: R, cast: false });
    cyl(.05, .05, 2.85, 8, tinRidge, 5.15, 1.28, s * 4.42, { cast: false });
    [-5.2, -3.6, -2.0, -.4, 1.2, 2.8, 4.4].forEach((x, i) => {
      const len = .16 + ((i * 7 + (s > 0 ? 3 : 5)) % 5) * .06;
      cyl(.028, .004, len, 5, iceMat, x, 2.63 - len / 2, s * 4.4, { cast: false });
    });
  });
  /* snow drifts against the foundation walls */
  [[-4.6, 3.95], [-2.2, 4.0], [.4, 3.98], [2.8, 4.02], [4.8, 3.95], [-4.8, -3.95], [-2.4, -4.0], [.2, -3.98], [2.6, -4.02], [4.6, -3.95]].forEach(([x, z], i) => sphere(1, bankSnow, x, -.16, z, { sx: .95 + (i % 3) * .18, sy: .26 + (i % 2) * .06, sz: .42, seg: 8, cast: false }));

  /* front wall (z = 3.65): genkan door on the left, warm-room window on the right */
  const H = 2.75, wallY = H / 2;
  function wallX(x0, x1, z, y0 = 0, y1 = H, material = plasterIn, thick = .16) {
    box(x1 - x0, y1 - y0, thick, material, (x0 + x1) / 2, (y0 + y1) / 2, z);
  }
  function wallZ(z0, z1, x, y0 = 0, y1 = H, material = plasterIn, thick = .14) {
    box(thick, y1 - y0, z1 - z0, material, x, (y0 + y1) / 2, (z0 + z1) / 2);
  }
  wallX(-5.25, -4.5, 3.65, 0, H, plasterOut);
  wallX(-4.5, -3.1, 3.65, 2.15, H, plasterOut);
  wallX(-3.1, 2.1, 3.65, 0, H, plasterOut);
  wallX(2.1, 4.3, 3.65, 0, .85, plasterOut);
  wallX(2.1, 4.3, 3.65, 2.15, H, plasterOut);
  wallX(4.3, 5.25, 3.65, 0, H, plasterOut);
  /* back wall (z = -3.65): work-nook window x 2.6..4.4 */
  wallX(-5.25, 2.6, -3.65, 0, H, plasterOut);
  wallX(2.6, 4.4, -3.65, 0, .9, plasterOut);
  wallX(2.6, 4.4, -3.65, 2.15, H, plasterOut);
  wallX(4.4, 5.25, -3.65, 0, H, plasterOut);
  wallZ(-3.65, 3.65, -5.25, 0, H, plasterOut);
  wallZ(-3.65, 3.65, 5.25, 0, H, plasterOut);
  /* exterior timber wainscot, corner boards and a small porch roof over the genkan door */
  box(.75, .78, .06, timber, -4.875, .39, 3.75, { cast: false });
  box(8.35, .78, .06, timber, 1.075, .39, 3.75, { cast: false });
  box(10.5, .78, .06, timber, 0, .39, -3.75, { cast: false });
  box(.06, .78, 7.3, timber, -5.35, .39, 0, { cast: false });
  box(.06, .78, 7.3, timber, 5.35, .39, 0, { cast: false });
  [[-5.3, 3.7], [5.3, 3.7], [-5.3, -3.7], [5.3, -3.7]].forEach(([x, z]) => box(.14, H, .14, timber, x, wallY, z, { cast: false }));
  box(2.1, .1, 1.05, thatch, -3.8, 2.42, 4.02, { rx: .32, cast: true });
  box(2.16, .08, 1.0, roofSnow, -3.8, 2.52, 4.0, { rx: .32, cast: false });
  [-4.75, -2.85].forEach(x => box(.1, 2.5, .1, timber, x, 1.01, 4.35, { cast: true }));
  box(2.0, .1, .1, timber, -3.8, 2.24, 4.35, { cast: false });
  /* genkan partition: wall at z = 0.9 with a wide opening into the irori room */
  wallX(-5.25, -4.5, .9);
  wallX(-2.7, -2.2, .9);
  wallX(-4.5, -2.7, .9, 2.15, H);
  wallZ(.9, 3.65, -2.2); // separates genkan from the raised hall
  /* partition at x = 1.2 between the irori room and the east rooms, with a 2 m opening */
  wallZ(-3.65, -2.2, 1.2);
  wallZ(-.2, .9, 1.2);
  wallZ(-2.2, -.2, 1.2, 2.15, H);
  box(.18, H, .18, timber, 1.2, wallY, .9);
  box(.18, H, .18, timber, 1.2, wallY, -2.2);

  /* interior floors */
  plane(6.4, 4.5, tatami, -2.0, .004, -1.35, { rx: -R, receive: true });
  plane(4.0, 7.2, floorWood, 3.2, .004, 0, { rx: -R, receive: true });
  plane(3.4, 2.7, hallWood, -.5, .004, 2.25, { rx: -R, receive: true });
  plane(3.0, 2.75, stoneFloor, -3.7, -.08, 2.28, { rx: -R, receive: true });
  rbox(1.95, .15, .24, .03, timber, -3.6, .075, .87, { cast: false });
  /* threshold along the genkan door and step at the opening */
  box(.14, 2.18, .18, timber, -4.5, 1.09, 3.65);
  box(.14, 2.18, .18, timber, -3.1, 1.09, 3.65);
  box(1.46, .12, .2, timber, -3.8, 2.16, 3.65);

  /* ceilings, beams and posts */
  plane(6.4, 4.5, smokeCeil, -2.0, 2.73, -1.35, { rx: R, receive: true });
  plane(4.0, 7.2, ceilingWood, 3.2, 2.73, 0, { rx: R, receive: true });
  plane(3.4, 2.7, ceilingWood, -.5, 2.73, 2.25, { rx: R, receive: true });
  [-2.55, -1.3, -.05].forEach(z => box(6.3, .2, .19, smokeBeam, -2.02, 2.5, z));
  box(.22, .24, 4.3, smokeBeam, -3.1, 2.43, -1.35);
  [-4.5, -.1].forEach(x => box(.12, .12, 4.35, smokeBeam, x, 2.62, -1.35));
  [-2.5, -.9, 1.7].forEach(z => box(3.9, .18, .17, beam, 3.2, 2.54, z));
  [1.4, 3.2, 5.05].forEach(x => box(.13, .13, 7.0, beam, x, 2.64, 0));
  [[-4.95, -3.45], [4.95, 3.45], [4.95, -3.45], [-4.95, 3.45]].forEach(([x, z]) => box(.17, H, .17, timber, x, wallY, z));
  /* skirting boards */
  box(6.2, .12, .08, timber, -2.0, .07, -3.53);
  box(.08, .12, 4.3, timber, -5.14, .07, -1.35);

  /* windows: warm-room front window, work-nook north window, irori shoji */
  plane(2.2, 1.3, glass, 3.2, 1.5, 3.62, { ry: Math.PI, receive: false });
  [[2.1, 3.65], [4.3, 3.65]].forEach(([x]) => box(.1, 1.34, .22, timber, x, 1.5, 3.62));
  box(2.3, .1, .24, timber, 3.2, .85, 3.62);
  box(2.3, .1, .24, timber, 3.2, 2.15, 3.62);
  box(.065, 1.3, .1, timber, 3.2, 1.5, 3.6);
  box(2.2, .05, .1, timber, 3.2, 1.62, 3.6);
  /* two narrow linen curtains pulled aside */
  const curtain = mat("#e6dcc8", { map: textures.fabric({ photo: "linen", base: "#e6dcc8", dark: "#c9bda6", light: "#f4ecdc", rx: 2, ry: 3 }), roughness: .95, side: "double" });
  cyl(.018, .018, 2.5, 8, timber, 3.2, 2.24, 3.54, { rz: R, cast: false });
  const curtainL = plane(.36, 1.28, curtain, 2.26, 1.55, 3.56, { ry: Math.PI });
  const curtainR = plane(.36, 1.28, curtain, 4.14, 1.55, 3.56, { ry: Math.PI });
  plane(1.8, 1.25, glass, 3.5, 1.525, -3.58, { receive: false });
  [[2.6, -3.65], [4.4, -3.65]].forEach(([x]) => box(.11, 1.3, .22, timber, x, 1.525, -3.62));
  box(1.95, .1, .26, timber, 3.5, .9, -3.62);
  box(1.95, .1, .26, timber, 3.5, 2.15, -3.62);
  box(.07, 1.25, .12, timber, 3.5, 1.525, -3.6);
  box(1.8, .05, .12, timber, 3.5, 1.62, -3.6);
  /* shoji screens: west side of the irori room and a paper window on its north wall */
  plane(1.9, 1.75, shoji, -5.14, 1.45, -1.8, { ry: R });
  box(.12, 1.95, .12, timber, -5.13, 1.45, -2.8); box(.12, 1.95, .12, timber, -5.13, 1.45, -.8);
  box(.12, .12, 2.05, timber, -5.13, 2.38, -1.8); box(.12, .12, 2.05, timber, -5.13, .54, -1.8);
  plane(1.9, 1.15, shoji, -3.6, 1.62, -3.56, {});
  box(2.05, .1, .12, timber, -3.6, 1.02, -3.55); box(2.05, .1, .12, timber, -3.6, 2.22, -3.55);

  /* ---------- genkan: shoes, hanten, sliding door, skis and shovel ---------- */
  rbox(.34, .92, 1.05, .025, timber, -5.03, .38, 2.35);
  box(.03, .025, .9, beam, -4.85, .62, 2.35); box(.03, .025, .9, beam, -4.85, .36, 2.35);
  [[-4.55, 2.05, "#3a3a3c"], [-4.34, 2.26, "#7c5a38"]].forEach(([x, z, col]) => {
    const bootMat = mat(col, { map: textures.fabric({ photo: "linen", base: col, rx: 2, ry: 2 }), roughness: .86 });
    rbox(.14, .27, .16, .03, bootMat, x, .056, z, { cast: true });
    rbox(.14, .32, .3, .03, bootMat, x, .351, z + .08, { cast: true });
  });
  /* indigo hanten on a peg on the west wall */
  cyl(.045, .045, .14, 8, timber, -5.1, 1.88, 1.55, { rz: R });
  rbox(.1, .86, .58, .04, indigo, -5.07, 1.42, 1.55, { cast: true });
  box(.13, .26, .2, indigo, -5.05, 1.68, 1.25, { rx: .2, cast: true });
  box(.13, .26, .2, indigo, -5.05, 1.68, 1.85, { rx: -.2, cast: true });
  box(.11, .08, .5, mat("#c9b995", { map: textures.fabric({ photo: "linen", base: "#c9b995", rx: 2, ry: 1 }), roughness: .9 }), -5.04, 1.78, 1.55, { cast: false });
  /* open sliding door parked inside beside the entry */
  plane(1.32, 2.12, mat("#ffffff", { map: textures.shoji({ cols: 2, rows: 5, paper: "#e9e1d0", frame: "#4a3424" }), roughness: .9, side: "double" }), -2.35, 1.1, 3.55, { ry: Math.PI });
  box(.08, 2.2, .1, timber, -1.65, 1.1, 3.54);
  /* skis leaning outside the door */
  [[-2.9, 0, skiRed, 0.16], [-2.72, .05, skiTeal, 0.1]].forEach(([x, off, m, tilt]) => {
    box(.095, 1.85, .045, m, x, .69, 3.86 + off, { rz: tilt, rx: -.14, cast: true });
    box(.11, .2, .07, beam, x + tilt * .7, .95, 3.91 + off, { rz: tilt, rx: -.14, cast: false });
  });
  /* ski poles leaning beside the skis */
  [[-2.52, .08], [-2.44, .02]].forEach(([x, off], i) => {
    cyl(.012, .012, 1.25, 6, iron, x, .38, 3.9 + off, { rz: .12 + i * .04, rx: -.12, cast: false });
    cyl(.045, .045, .02, 8, iron, x - .07, .12, 3.98 + off, { rz: .12 + i * .04, rx: -.12, cast: false });
  });
  /* snow shovel by the wall */
  cyl(.025, .025, 1.35, 7, timber, -4.92, .41, 3.94, { rz: .28, cast: true });
  rbox(.38, .44, .07, .03, mat("#3f6f9a", { map: textures.stone({ photo: "metal", base: "#3f6f9a", dark: "#2a4f70", light: "#5c8ab5", rx: 2, ry: 2 }), roughness: .45, metalness: .5 }), -5.1, -.03, 3.94, { rz: .28, cast: true });
  /* small warm lantern by the door */
  cyl(.03, .03, .26, 6, beam, -2.35, 2.22, 3.82, { rz: R });
  box(.04, .04, .24, beam, -2.35, 2.22, 3.74, { cast: false });
  cyl(.012, .012, .06, 6, beam, -2.35, 2.19, 3.82, { cast: false });
  const genkanLanternMat = mat("#ffe0a8", { map: textures.plaster({ photo: "paper", base: "#ffe0a8", rx: 2, ry: 2 }), emissive: "#ffc978", emissiveIntensity: .78, roughness: .8 });
  sphere(.17, genkanLanternMat, -2.35, 1.99, 3.82, { sx: .9, sy: 1.2, sz: .9, cast: false });
  /* firewood stacked under the eave */
  const logMat = mat("#7a5a3b", { map: textures.wood({ photo: "bark", base: "#7f5f3e", dark: "#553c27", light: "#997552", rx: 1, ry: 2 }), roughness: .9 });
  [[-.145, -.52], [-.145, -.3], [-.145, -.08], [.025, -.41], [.025, -.19], [.195, -.3]].forEach(([y, dx]) => cyl(.095, .095, .82, 8, logMat, -1.9 + dx, y, 4.2, { rx: R, cast: true }));
  box(.95, .09, .26, bankSnow, -1.9, .33, 4.2, { cast: false });

  /* ---------- irori room ---------- */
  const HX = -3.1, HZ = -1.35;
  rbox(1.24, .09, 1.24, .02, smokeBeam, HX, .05, HZ, { cast: false });
  box(.86, .07, .86, mat("#b1aba1", { map: textures.stone({ photo: "stonefloor", base: "#b1aba1", dark: "#8a857c", light: "#cfcac0", rx: 2, ry: 2 }), roughness: .95 }), HX, .085, HZ, { cast: false });
  sphere(.32, mat("#b9b4aa", { map: textures.gravel({ photo: "ash", base: "#b9b4aa", dark: "#8e8a80", light: "#d5d0c5", rx: 3, ry: 3 }), roughness: 1 }), HX, .13, HZ, { sy: .07, seg: 16, cast: false });
  [[-.2, -.12], [.13, -.17], [.05, .2], [.24, .08], [-.22, .15]].forEach(([dx, dz], i) => rbox(.075, .05, .065, .022, emberMat, HX + dx, .13, HZ + dz, { ry: i * .7, cast: false }));
  [[-.02, .16, .5, .06, .62], [.06, -.2, -.38, .055, .58], [-.1, .05, .1, .05, .48], [.14, .12, .95, .04, .52]].forEach(([dx, dz, ry, rr, ll]) => cyl(rr * .9, rr, ll, 9, charcoal, HX + dx, .19 + rr * .15, HZ + dz, { rz: R + ry * .08, ry, cast: false }));
  cyl(.024, .024, .56, 8, iron, HX, 2.27, HZ, { cast: false });
  cyl(.02, .02, 1.05, 8, timber, HX + .1, 1.98, HZ, { rz: R, cast: false });
  cyl(.011, .011, .52, 6, iron, HX, 1.72, HZ, { cast: false });
  sphere(.22, iron, HX, 1.18, HZ, { sx: 1, sy: .82, sz: 1, seg: 18, cast: true });
  cyl(.095, .105, .055, 14, iron, HX, 1.37, HZ, { cast: true });
  const kettleSeam = ctx.add(new T.Mesh(new T.TorusGeometry(.1, .008, 6, 20), iron), { cast: false }); kettleSeam.rotation.x = Math.PI / 2; kettleSeam.position.set(HX, 1.345, HZ);
  sphere(.032, iron, HX, 1.41, HZ, { seg: 10, cast: false });
  const torus = new T.Mesh(new T.TorusGeometry(.16, .016, 6, 16, Math.PI), iron);
  torus.position.set(HX, 1.36, HZ); torus.rotation.y = R; ctx.add(torus, { cast: false });
  cyl(.018, .052, .2, 8, iron, HX + .23, 1.18, HZ, { rz: -1.05, cast: false });
  /* cushions around the hearth */
  [[-4.2, -.5, indigo, .2], [-2.05, -.55, rust, -.25], [-4.15, -2.2, creamCloth, .3], [-2.0, -2.15, indigo, -.15]].forEach(([x, z, m, ry]) => rbox(.56, .09, .56, .04, m, x, .049, z, { ry, cast: false }));
  /* dark tansu chest on the west wall, with a small shelf and vase above */
  rbox(.42, 1.02, 1.15, .02, timber, -4.99, .51, -2.75);
  [.34, .7].forEach(y => box(.03, .03, .82, beam, -4.77, y, -2.75));
  box(.2, .04, .86, timber, -5.08, 1.55, -2.75, { cast: false });
  cyl(.045, .065, .2, 10, mat("#d8c7a7", { map: textures.stone({ photo: "stonefloor", base: "#d8c7a7", dark: "#b3a184", light: "#efe2c8", rx: 1, ry: 1 }), roughness: .6 }), -5.06, 1.67, -2.75, { cast: false });
  /* low round tray with a teapot and two cups near the hearth */
  cyl(.3, .3, .035, 18, timber, -3.1, .022, -.15, { cast: false });
  sphere(.065, mat("#3e5c52", { roughness: .45 }), -3.16, .085, -.17, { sy: .85, seg: 12, cast: false });
  cyl(.014, .02, .07, 6, mat("#3e5c52", { roughness: .45 }), -3.1, .095, -.17, { rz: -1.0, cast: false });
  [[-3.0, -.08], [-3.04, -.24]].forEach(([x, z]) => cyl(.03, .024, .045, 10, mat("#e8e1d3", { roughness: .5 }), x, .062, z, { cast: false }));
  /* split firewood beside the hearth */
  [[-4.35, -1.75], [-4.35, -1.62], [-4.27, -1.69]].forEach(([x, z], i) => cyl(.055, .055, .46, 8, logMat, x, .06 + (i === 2 ? .09 : 0), z, { rx: R, cast: false }));

  /* flames, embers, steam and hearth glow */
  const flames = [0, 1, 2].map(i => {
    const fm = basic(i === 1 ? "#ff8a24" : "#ff6212", { transparent: true, opacity: .9, depthWrite: false });
    fm.toneMapped = false;
    const f = new T.Mesh(new T.ConeGeometry(.085 - i * .018, .24 + i * .05, 9), fm);
    f.position.set(HX + (i - 1) * .16, .34, HZ + (i % 2 ? .05 : -.05));
    ctx.add(f, { cast: false, receive: false });
    return f;
  });
  const steam = [0, 1].map(n => {
    const sm = basic("#ffffff", { transparent: true, opacity: .18, depthWrite: true });
    return sphere(.06, sm, HX + .23 + n * .12, 1.45, HZ + n * .06, { seg: 8, cast: false, receive: false });
  });
  const hearthLight = light.point("#ff9550", 1.55, HX, .82, HZ, { distance: 7.5, decay: 1.45 });

  /* ---------- warm living room ---------- */
  plane(2.55, 2.05, mat("#b66d50", { map: ctx.tex(128, 128, (g, w, h) => {
    g.fillStyle = "#b66d50"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { g.fillStyle = y % 6 ? "rgba(60,28,18,.10)" : "rgba(255,226,190,.08)"; g.fillRect(0, y, w, 1.2); }
    for (let x = 0; x < w; x += 4) { g.fillStyle = ((x / 4) | 0) % 2 ? "rgba(255,226,190,.05)" : "rgba(60,28,18,.06)"; g.fillRect(x, 0, 1.2, h); }
    g.strokeStyle = "#e3c59f"; g.lineWidth = 5; g.strokeRect(10, 10, w - 20, h - 20);
    g.strokeStyle = "rgba(70,35,25,.35)"; g.lineWidth = 1.5; g.strokeRect(20, 20, w - 40, h - 40);
    g.strokeStyle = "rgba(227,197,159,.55)"; g.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const cx = 34 + i * 15, cy = h / 2; g.beginPath(); g.moveTo(cx, cy - 9); g.lineTo(cx + 7, cy); g.lineTo(cx, cy + 9); g.lineTo(cx - 7, cy); g.closePath(); g.stroke(); }
    for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(255,230,200,.10)" : "rgba(50,24,16,.10)"; g.fillRect((i * 53) % w, (i * 97) % h, 1.5, 1.5); }
  }), roughness: .95 }), 3.05, .012, 2.32, { rx: -R, receive: true });
  const TX = 3.05, TZ = 2.32;
  rbox(1.32, .075, .82, .02, cedar, TX, .38, TZ, { cast: true });
  [[-.55, -.3], [.55, -.3], [-.55, .3], [.55, .3]].forEach(([dx, dz]) => box(.075, .35, .075, timber, TX + dx, .175, TZ + dz));
  /* table aprons and stretchers */
  box(1.12, .09, .035, timber, TX, .31, TZ - .3, { cast: false });
  box(1.12, .09, .035, timber, TX, .31, TZ + .3, { cast: false });
  box(.035, .09, .62, timber, TX - .55, .31, TZ, { cast: false });
  box(.035, .09, .62, timber, TX + .55, .31, TZ, { cast: false });
  box(.035, .035, .62, timber, TX - .55, .12, TZ, { cast: false });
  box(.035, .035, .62, timber, TX + .55, .12, TZ, { cast: false });
  sphere(.11, mat("#3e5c52", { roughness: .45 }), TX + .15, .512, TZ - .05, { sy: .85, seg: 14 });
  cyl(.025, .035, .13, 8, mat("#3e5c52", { roughness: .45 }), TX + .26, .522, TZ - .05, { rz: -1.0 });
  cyl(.05, .04, .075, 12, mat("#e8e1d3", { roughness: .5 }), TX - .26, .456, TZ + .1);
  [[-.95, 0, indigo, .1], [.8, .12, rust, -.2], [0, -.8, creamCloth, .05]].forEach(([dx, dz, m, ry]) => rbox(.6, .1, .6, .045, m, TX + dx, .063, TZ + dz, { ry, cast: false }));
  /* bench and plant along the east wall */
  rbox(.42, .07, 1.55, .02, timber, 4.96, .485, 2.05, { cast: true });
  [[-.16, -.68], [.16, -.68], [-.16, .68], [.16, .68]].forEach(([dx, dz]) => box(.07, .45, .07, timber, 4.96 + dx, .225, 2.05 + dz));
  box(.04, .1, 1.3, timber, 4.76, .41, 2.05, { cast: false });
  box(.04, .1, 1.3, timber, 5.16, .41, 2.05, { cast: false });
  rbox(.44, .1, 1.45, .04, creamCloth, 4.96, .571, 2.05, { cast: false });
  const potMat = mat("#8d6c5d", { map: textures.stone({ photo: "stonefloor", base: "#8d6c5d", dark: "#6e5246", light: "#a98877", rx: 1, ry: 1 }), roughness: .8 });
  cyl(.14, .11, .26, 12, potMat, 4.95, .752, 1.55, { cast: true });
  cyl(.17, .17, .025, 14, potMat, 4.95, .634, 1.55, { cast: false });
  const plantLeaves = [[0, .22, 0, .17, "#2f4a3c"], [.12, .36, .04, .13, "#3a5a45"], [-.09, .31, -.05, .12, "#2a4437"], [.03, .47, .01, .1, "#385540"]].map(([dx, dy, dz, r, c], i) => {
    const leaf = sphere(r, mat(c, { map: textures.grass({ photo: "leaves", base: c, dark: "#22382c", light: "#466351", rx: 1, ry: 1 }), roughness: .95 }), 4.95 + dx, .84 + dy, 1.55 + dz, { seg: 10, cast: true });
    return { m: leaf, x: leaf.position.x, y: leaf.position.y, p: i * 1.7 };
  });
  /* pendant lamp over the table */
  cyl(.04, .04, .025, 10, beam, TX, 2.72, TZ - .1, { cast: false });
  cyl(.012, .012, .7, 6, beam, TX, 2.38, TZ - .1, { cast: false });
  cyl(.11, .27, .24, 16, mat("#f4e3c4", { map: textures.plaster({ photo: "paper", base: "#f4e3c4", rx: 2, ry: 1 }), emissive: "#ffd9a0", emissiveIntensity: .45, roughness: .85, side: "double" }), TX, 1.98, TZ - .1, { cast: false });
  sphere(.055, basic("#fff3d6"), TX, 1.9, TZ - .1, { seg: 10, cast: false });
  const roomLamp = light.point("#ffd09a", .94, TX, 2.02, TZ - .1, { distance: 8, decay: 1.4 });

  /* divider shelf between living room and work nook */
  rbox(2.1, .92, .32, .02, cedar, 4.12, .46, -.6, { cast: true });
  box(2.24, .06, .4, timber, 4.12, .951, -.6, { cast: true });
  [3.55, 4.12, 4.68].forEach(x => box(.04, .86, .3, timber, x, .45, -.6, { cast: false }));
  box(.34, .24, .24, indigo, 3.3, 1.102, -.6, { cast: false });
  box(.3, .2, .26, rust, 3.86, 1.082, -.6, { cast: false });
  cyl(.09, .1, .22, 10, mat("#d8c7a7", { map: textures.stone({ photo: "stonefloor", base: "#d8c7a7", dark: "#b3a184", light: "#efe2c8", rx: 1, ry: 1 }), roughness: .6 }), 4.4, 1.092, -.6, { cast: false });
  cyl(.07, .055, .14, 10, potMat, 4.9, 1.052, -.6, { cast: false });
  sphere(.11, mat("#3a5a45", { map: textures.grass({ photo: "leaves", base: "#3a5a45", dark: "#22382c", light: "#466351", rx: 1, ry: 1 }), roughness: .95 }), 4.9, 1.2, -.6, { sy: .8, seg: 10, cast: false });

  /* ---------- work nook ---------- */
  rbox(1.72, .07, .72, .02, cedar, 3.7, .76, -3.05, { cast: true });
  [[-.75, -.28], [.75, -.28], [-.75, .28], [.75, .28]].forEach(([dx, dz]) => box(.07, .73, .07, timber, 3.7 + dx, .365, -3.05 + dz));
  box(1.5, .1, .035, timber, 3.7, .69, -2.72, { cast: false });
  box(.5, .12, .035, cedar, 3.7, .69, -2.7, { cast: false });
  box(.12, .025, .03, iron, 3.7, .69, -2.68, { cast: false });
  /* laptop with a cool screen glow */
  box(.38, .022, .26, mat("#3b3f45", { map: textures.stone({ photo: "metal", base: "#3b3f45", dark: "#23262a", light: "#5a5f66", rx: 1, ry: 1 }), roughness: .45, metalness: .45 }), 3.46, .807, -3.0, { cast: false });
  const screenMat = mat("#1f2a33", { emissive: "#9fc4e0", emissiveIntensity: .55, roughness: .4 });
  box(.38, .25, .022, screenMat, 3.46, .93, -3.12, { rx: -.28, cast: false });
  /* task lamp */
  cyl(.09, .1, .025, 14, beam, 4.25, .805, -3.02, { cast: false });
  cyl(.014, .014, .42, 8, beam, 4.21, .99, -3.04, { rz: .32, cast: false });
  cyl(.045, .09, .13, 12, mat("#e8c58f", { map: textures.plaster({ photo: "paper", base: "#e8c58f", rx: 1, ry: 1 }), emissive: "#ffd89c", emissiveIntensity: .35, roughness: .8, side: "double" }), 4.1, 1.2, -3.0, { rz: .45, cast: false });
  const deskLamp = light.point("#ffdcaa", .80, 4.12, 1.16, -2.92, { distance: 5.5, decay: 1.5 });
  /* mug, notebook and a small shelf with books beside the window */
  cyl(.04, .035, .09, 12, mat("#e8e1d3", { roughness: .5 }), 3.95, .842, -2.95, { cast: false });
  rbox(.24, .02, .17, .01, mat("#3f5068", { map: textures.fabric({ photo: "linen", base: "#3f5068", rx: 1, ry: 1 }), roughness: .9 }), 3.2, .807, -2.9, { ry: .18, cast: false });
  box(.62, .04, .2, timber, 4.82, 1.62, -3.52, { cast: false });
  [[4.58, .05, .22, indigo], [4.7, .045, .2, rust], [4.82, .06, .24, creamCloth], [4.95, .05, .21, indigo]].forEach(([x, w, h, m]) => box(w, h, .16, m, x, 1.641 + h / 2, -3.52, { cast: false }));
  /* chair pulled slightly back from the desk */
  rbox(.5, .07, .48, .02, creamCloth, 3.42, .46, -2.36, { cast: true });
  [[-.2, -.19], [.2, -.19], [-.2, .19], [.2, .19]].forEach(([dx, dz]) => box(.055, .45, .055, timber, 3.42 + dx, .225, -2.36 + dz));
  box(.36, .035, .035, timber, 3.42, .14, -2.36, { cast: false });
  rbox(.5, .42, .055, .02, timber, 3.42, .76, -2.14, { rx: -.12, cast: true });
  /* plant pot on the window sill */
  cyl(.055, .07, .17, 10, potMat, 4.55, 1.035, -3.58, { cast: false });
  cyl(.012, .016, .3, 6, mat("#4f5f3f", { map: textures.grass({ photo: "leaves", base: "#4f5f3f", dark: "#2f3d26", light: "#6b7d55", rx: 1, ry: 2 }), roughness: .9 }), 4.55, 1.27, -3.58, { cast: false });
  sphere(.07, mat("#486042", { map: textures.grass({ photo: "leaves", base: "#486042", dark: "#2c3d29", light: "#64805c", rx: 1, ry: 1 }), roughness: .95 }), 4.55, 1.45, -3.58, { sy: .75, seg: 9, cast: false });

  /* falling snow outside */
  const flakes = [];
  for (let i = 0; i < 5; i++) {
    const f = sphere(.034 + (i % 3) * .012, basic("#ffffff", { transparent: true, opacity: .85 }), -7 + (i * 2.6) % 13, 1.7 + (i * 2.31) % 5.2, 3.0 + (i * 1.7) % 8, { seg: 6, cast: false, receive: false });
    flakes.push({ m: f, x: f.position.x, s: .22 + (i % 4) * .07, p: i * 1.3 });
  }
  /* fine snow motes beyond the windows, in one lightweight Points layer */
  const snowCount = (typeof window.matchMedia === "function" && window.matchMedia("(max-width: 760px)").matches) ? 10 : 20;
  const snowPos = new Float32Array(snowCount * 3);
  const snowSeed = [];
  for (let i = 0; i < snowCount; i++) {
    const j = i * 3;
    const sx = -11 + ((i * 7.37 + 3.1) % 22);
    const sy = .2 + ((i * 3.71 + 1.3) % 7.4);
    const sz = 3.8 + ((i * 5.13 + 2.7) % 8.5);
    snowPos[j] = sx; snowPos[j + 1] = sy; snowPos[j + 2] = sz;
    snowSeed.push({ x: sx, vy: .2 + (i % 5) * .055, p: i * 1.43, w: .22 + (i % 3) * .1 });
  }
  const snowGeo = new T.BufferGeometry();
  snowGeo.setAttribute("position", new T.BufferAttribute(snowPos, 3));
  const snowDotTex = ctx.tex(32, 32, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,255,255,1)");
    rg.addColorStop(.55, "rgba(255,255,255,.82)");
    rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { srgb: true, wrap: false });
  const snowMotes = new T.Points(snowGeo, new T.PointsMaterial({ map: snowDotTex, size: .12, transparent: true, opacity: .78, alphaTest: .01, depthWrite: false, sizeAttenuation: true }));
  snowMotes.frustumCulled = false;
  ctx.scene.add(snowMotes);

  const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const step = typeof dt === "number" && isFinite(dt) ? Math.min(dt, .1) : .016;
    const sec = now * .001;
    flames.forEach((f, n) => {
      f.scale.y = 1 + Math.sin(now * .004 + n * 2.1) * .15;
      f.scale.x = f.scale.z = 1 + Math.sin(now * .005 + n) * .07;
      f.material.opacity = .42 + Math.sin(now * .006 + n * 1.7) * .08;
      f.rotation.y = now * .0006 + n;
    });
    steam.forEach((s, n) => {
      const t = ((now * .00035 + n * .33) % 1);
      s.position.y = 1.44 + t * .62;
      s.position.x = HX + .23 + n * .12 + Math.sin(t * 6 + n) * .05;
      s.position.z = HZ + n * .06 + Math.cos(t * 5 + n) * .03;
      s.scale.setScalar(.6 + t * 1.3);
      s.material.opacity = .2 * (1 - t);
    });
    curtainL.rotation.z = Math.sin(sec * .82) * .018 + Math.sin(sec * 1.7) * .006;
    curtainR.rotation.z = Math.sin(sec * .76 + 1.3) * .018 + Math.sin(sec * 1.6 + .7) * .006;
    plantLeaves.forEach((l, n) => {
      l.m.rotation.z = Math.sin(sec * .9 + l.p) * .045;
      l.m.rotation.x = Math.cos(sec * .72 + l.p) * .025;
      l.m.position.y = l.y + Math.sin(sec * 1.15 + l.p) * .006;
      if (n === 0) l.m.position.x = l.x + Math.sin(sec * .6) * .003;
    });
    flakes.forEach(f => {
      f.m.position.y -= f.s * .18 * step;
      f.m.position.x = f.x + Math.sin(now * .0007 + f.p) * .35;
      if (f.m.position.y < -.1) f.m.position.y = 7.5;
    });
    for (let i = 0; i < snowCount; i++) {
      const j = i * 3, sd = snowSeed[i];
      snowPos[j + 1] -= sd.vy * step;
      snowPos[j] = sd.x + Math.sin(sec * .7 + sd.p) * sd.w;
      if (snowPos[j + 1] < -.2) snowPos[j + 1] = 7.6;
    }
    snowGeo.attributes.position.needsUpdate = true;
  });

  return {
    fov: 60,
    exposure: .90,
    shots: [
      {
        key: "Snow lane", title: "A cleared lane in deep snow",
        text: "A plowed lane, deep snow banks and a steep roof made for Iiyama's heavy winter snow.",
        eye: V(-8.8, 1.62, 6.9), look: V(-2.6, 2.35, 1.6), hold: 3.4, travel: 3.8
      },
      {
        key: "Genkan", title: "Skis, boots and a warm threshold",
        text: "Skis and boots wait by the sliding door, where a small genkan keeps snow and cold out of the home.",
        eye: V(-3.35, 1.52, 5.5), look: V(-3.75, 1.05, 3.5), hold: 3.1, travel: 4.8,
        via: [V(-6.9, 1.6, 5.8), V(-5.2, 1.55, 5.5), V(-4.1, 1.53, 5.55)],
        lookVia: [V(-3.6, 1.5, 4.6), V(-3.8, 1.15, 3.7)]
      },
      {
        key: "Irori", title: "Kettle over the sunken hearth",
        text: "An iron kettle hangs above the glowing irori, the traditional heart of a snow-country farmhouse kitchen and living room.",
        eye: V(-1.45, 1.86, .1), look: V(-3.1, .78, -1.35), hold: 3.3, travel: 4.2,
        via: [V(-3.62, 1.56, 4.35), V(-3.8, 1.6, 3.6), V(-3.85, 1.65, 2.4), V(-3.65, 1.72, 1.2), V(-2.65, 1.85, .55)],
        lookVia: [V(-3.7, 1.25, 3.0), V(-3.6, .95, -.4), V(-3.2, .8, -1.15)]
      },
      {
        key: "Warm room", title: "New windows and warm wood floors",
        text: "New heating, replacement windows and fresh paint warm this living room, with a low table beside the front window.",
        eye: V(1.5, 1.72, -.1), look: V(3.25, 1.0, 2.5), hold: 3.2, travel: 4.6,
        via: [V(-.45, 1.82, -.45), V(.45, 1.76, -.65), V(1.0, 1.74, -.35)],
        lookVia: [V(-2.6, .9, -1.2), V(.8, 1.2, .9), V(2.7, 1.05, .9)]
      },
      {
        key: "Work nook", title: "A desk for long snow-light days",
        text: "A compact desk and lamp sit beside a deep window, a quiet spot for remote work while snow settles outside.",
        eye: V(2.0, 1.64, -.85), look: V(3.9, 1.05, -3.0), hold: 3.1, travel: 4.2,
        via: [V(1.65, 1.68, .1), V(1.85, 1.66, -.45)],
        lookVia: [V(2.4, 1.3, -1.2), V(3.5, 1.1, -2.6)]
      },
      {
        key: "Slopes", title: "Ski slopes beyond the window",
        text: "The wide north window frames snow-covered slopes, about fifteen minutes from two ski areas in this listing.",
        eye: V(3.45, 1.72, -2.55), look: V(3.55, 2.12, -30), hold: 3.6, travel: 4.2,
        via: [V(2.4, 1.68, -1.2), V(2.9, 1.7, -1.85), V(3.25, 1.72, -2.3)],
        lookVia: [V(3.3, 1.45, -4), V(3.5, 1.95, -16)]
      }
    ]
  };
};
