/* Kumano, Mie — invented forest-edge thatched farmhouse (sample tour).
   All finishes, furniture and garden details are illustrative for the HomeBridge demo. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["kumano"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const PI = Math.PI;

  /* ---------- sky, mountain forest, light ---------- */
  sky("#8db3c8", "#cbdad4", "#e1e7d8", { fog: "#cbdbd2", fogNear: 24, fogFar: 110 });
  light.hemi("#d5e6ee", "#4d5a3e", 0.54);
  const sun = light.dir("#ffe7be", 2.05, -9, 12.5, 10, { tx: 0, ty: 0.8, tz: 1, size: 16, map: 1024 });
  const fireLight = light.point("#ffb067", 0.90, -1.15, 1.15, 2.35, { distance: 6.5, decay: 1.5 });
  const kitchenLight = light.point("#ffe0ad", 0.62, -1.2, 2.2, -1.7, { distance: 5.5, decay: 1.5 });
  const tatamiLight = light.point("#fff0d2", 0.40, 3.4, 2.15, 2.2, { distance: 5, decay: 1.6 });
  const bathLight = light.point("#ffe6c2", 0.40, 2.0, 2.25, -2.1, { distance: 4.2, decay: 1.6 });

  /* ---------- materials ---------- */
  const extPlaster = mat("#e6ddcb", { map: textures.plaster({ base: "#e6ddcb", seed: 4, rx: 3, ry: 1 }), roughness: .94 });
  const inPlaster = mat("#ece4d3", { map: textures.plaster({ base: "#ece4d3", seed: 9, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4b382a", { map: textures.wood({ base: "#4b382a", dark: "#2f2219", light: "#68503c", planks: 4, rx: 3, ry: 1 }), roughness: .84 });
  const midWood = mat("#8b6748", { map: textures.wood({ base: "#8b6748", dark: "#654a33", light: "#a9805d", planks: 5, rx: 3, ry: 2 }), roughness: .78 });
  const floorWood = mat("#9c7650", { map: textures.wood({ base: "#9c7650", dark: "#765638", light: "#b58e64", planks: 7, rx: 4, ry: 4, seed: 12 }), roughness: .68 });
  const ceilingMat = mat("#7d5f43", { map: textures.wood({ base: "#7d5f43", dark: "#5d4531", light: "#987a59", planks: 8, rx: 5, ry: 4 }), roughness: .88 });
  const thatchMat = mat("#8b6b41", { map: textures.thatch({ base: "#8b6b41", dark: "#5d4427", light: "#b4935d", rx: 6, ry: 3, seed: 5 }), roughness: .96 });
  const ridgeMat = mat("#5a432b", { roughness: .92 });
  const stoneMat = mat("#8d8e85", { map: textures.stone({ base: "#8d8e85", dark: "#63655e", light: "#aeada1", rx: 2, ry: 2 }), roughness: .95 });
  const mossMat = mat("#5d7045", { map: textures.grass({ photo: false, base: "#5b7043", dark: "#3e5232", light: "#798e5b", rx: 6, ry: 5, seed: 17 }), roughness: .98 });
  const groundMat = mat("#647253", { map: textures.grass({ base: "#647253", dark: "#4b5a3e", light: "#808f68", rx: 22, ry: 22, seed: 8 }), roughness: .98 });
  const gravelMat = mat("#a8a595", { map: textures.gravel({ base: "#aaa796", dark: "#888578", light: "#c6c1b2", rx: 4, ry: 3 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ad7d", dark: "#78764f", rx: 3, ry: 2 }), roughness: .95 });
  const genkanTile = mat("#ffffff", { map: tex(64, 64, (g, w, h) => {
    g.fillStyle = "#8f918d"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#6f7370"; g.lineWidth = 2;
    for (let i = 0; i <= 2; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 24; i++) { g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect((i * 17) % w, (i * 29) % h, 4, 3); }
  }, { rx: 3, ry: 3 }), roughness: .74 });
  const bathTile = mat("#ffffff", { map: tex(64, 64, (g, w, h) => {
    g.fillStyle = "#dcd8ca"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#bcb6a6"; g.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,252,240,.14)"; g.fillRect(2, 2, 11, 2);
  }, { rx: 4, ry: 4 }), roughness: .52 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#523b2a" }), roughness: .94, emissive: "#ffeccd", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#d2e6e8", { transparent: true, opacity: .30, roughness: .16, side: "double" });
  const frosted = mat("#eaf3f1", { transparent: true, opacity: .72, roughness: .4, emissive: "#dfece8", emissiveIntensity: .26, side: "double" });
  const worktopMat = mat("#cbc5b6", { map: textures.stone({ photo: false, base: "#cbc5b6", dark: "#aea897", light: "#e0dace", rx: 2, ry: 1 }), roughness: .62 });
  const metal = mat("#9aa2a3", { roughness: .38, metalness: .6 });
  const iron = mat("#2e3031", { roughness: .52, metalness: .35 });
  const white = mat("#f1eee6", { roughness: .55 });
  const ceramic = mat("#c7d0c7", { roughness: .32 });
  const indigo = mat("#3b4c61", { map: textures.fabric({ photo: false, base: "#3b4c61", dark: "#29364a", light: "#53677f", rx: 3, ry: 3 }), roughness: .94 });
  const ochre = mat("#ad894f", { map: textures.fabric({ photo: false, base: "#ad894f", dark: "#836335", light: "#c8a76d", rx: 3, ry: 3 }), roughness: .94 });
  const mossy = mat("#4b6040", { roughness: .97 });
  const leafDark = mat("#3f5c41", { roughness: .95 });
  const leafLight = mat("#59784e", { roughness: .95 });
  const leafMaple = mat("#a94e34", { roughness: .92 });
  const bambooMat = mat("#9c9a6e", { roughness: .85 });

  /* ---------- terrain, moss yard, lane, forest ---------- */
  plane(120, 120, groundMat, 0, -.04, 2, { rx: -PI / 2 });
  plane(21, 12.5, mossMat, 0, .002, 9.2, { rx: -PI / 2 });
  plane(2.4, 8.5, gravelMat, -6.2, .006, 12.2, { rx: -PI / 2, ry: .10 });
  plane(60, 2.2, gravelMat, 0, .004, 15.9, { rx: -PI / 2 });
  box(60, .12, .26, stoneMat, 0, .03, 14.75, { cast: false });
  /* moss mounds along the garden edge */
  [[-7.2, 6.2, 1.2], [-5.8, 10.8, 1.5], [4.2, 11.6, 1.2], [6.6, 7.4, 1.0], [-2.6, 11.4, 1.0]].forEach(([x, z, s], i) => {
    sphere(s, i % 2 ? mossMat : mossy, x, .02, z, { sx: 1.25, sy: .16, sz: 1.0, seg: 12, cast: false, receive: false });
  });
  /* stepping stones curve from the lane to the engawa */
  [[-4.6, 14.0, .48], [-4.0, 13.1, .45], [-3.1, 12.4, .52], [-2.1, 11.8, .44], [-1.0, 11.2, .50], [0.0, 10.5, .43], [0.9, 9.8, .52], [0.4, 8.9, .45], [-0.4, 8.0, .48], [0.1, 7.1, .44], [0.8, 6.3, .52], [1.25, 5.75, .58]].forEach(([x, z, r]) => {
    cyl(r, r * 1.06, .075, 12, stoneMat, x, .032, z, { cast: false, receive: true, ry: x * 1.7 });
  });
  /* stone lantern beside the path */
  (function lantern(x, z, s) {
    cyl(.28 * s, .35 * s, .16 * s, 8, stoneMat, x, .08 * s, z);
    cyl(.09 * s, .12 * s, .78 * s, 8, stoneMat, x, .54 * s, z);
    box(.46 * s, .09 * s, .46 * s, stoneMat, x, .97 * s, z);
    box(.32 * s, .30 * s, .32 * s, stoneMat, x, 1.16 * s, z);
    box(.18 * s, .18 * s, .35 * s, basic("#ffe4ae"), x, 1.16 * s, z, { cast: false });
    cyl(.05 * s, .46 * s, .25 * s, 6, stoneMat, x, 1.44 * s, z);
    sphere(.075 * s, stoneMat, x, 1.61 * s, z, { seg: 8 });
  })(3.15, 7.55, 1.0);
  /* low stone wall on the right side of the garden */
  box(.34, 1.05, 12.5, stoneMat, 7.75, .50, 8.2, { cast: true, receive: true });
  box(.46, .10, 12.7, mat("#b1afa4", { roughness: .9 }), 7.75, 1.06, 8.2, { cast: false });
  /* garden trees, swaying foliage */
  const sway = [];
  function addSway(mesh, bx, by, bz, ph, amp, speed) {
    sway.push({ m: mesh, bx, by, bz, ph, amp, speed });
  }
  function cedar(x, z, h, tone) {
    cyl(.10, .17, h * .52, 7, darkWood, x, h * .26, z, { cast: false, receive: false });
    const m = [leafDark, leafLight, mossy][tone % 3], rad = h * .20;
    for (let k = 0; k < 4; k++) {
      const rr = rad * (1 - k * .20), ch = h * (.30 - k * .032), yy = h * (.40 + k * .155);
      cyl(0, rr, ch, 9, m, x + ((k % 2) ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, rad * .22, h * .15, 8, m, x, h * .90, z, { cast: false, receive: false });
  }
  function maple(x, z, h, red) {
    cyl(.10, .16, h * .52, 7, darkWood, x, h * .26, z, { cast: false, receive: false });
    const lm = red ? leafMaple : leafLight;
    const balls = [[0, h * .72, 0, h * .30], [.55, h * .62, .18, h * .23], [-.50, h * .66, -.12, h * .22], [.12, h * .58, -.48, h * .21], [-.15, h * .84, .26, h * .20]];
    balls.forEach(([ox, oy, oz, r], i) => {
      const b = sphere(r, i % 2 ? lm : (red ? leafMaple : leafDark), x + ox, oy, z + oz, { sy: .72, seg: 10, cast: true, receive: false });
      addSway(b, x + ox, oy, z + oz, i * 1.2 + x * .3, .035, .72 + i * .05);
    });
  }
  maple(-6.4, 8.9, 4.6, true);
  maple(5.9, 10.2, 4.2, false);
  [[-9.5, -6.5, 7.6, 0], [-12.5, -2.5, 8.4, 1], [-13.5, 6.5, 7.2, 2], [-9.2, 12.5, 6.6, 0], [9.6, -7.5, 8.0, 1], [13.0, -1.0, 7.4, 2], [13.5, 9.5, 7.8, 0], [10.2, 13.5, 6.4, 1], [-4.2, -16.5, 8.5, 2], [3.8, -18.0, 9.0, 0], [0.2, -20.5, 8.2, 1]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  /* shrubs and ferns around the engawa and wall */
  [[-6.9, 4.6, .62, 0], [-3.6, 5.9, .55, 1], [2.7, 6.0, .46, 0], [4.1, 5.3, .52, 1], [6.6, 4.5, .70, 2], [6.1, 12.7, .78, 1], [-6.7, 12.0, .66, 0]].forEach(([x, z, s, t]) => {
    sphere(s, [leafDark, leafLight, mossy][t], x, s * .62, z, { sx: 1.25, sy: .78, sz: 1.05, seg: 10, cast: false, receive: false });
  });
  /* low timber fence on the left edge */
  for (let i = 0; i < 6; i++) box(.07, .85, .07, darkWood, -8.3, .42, 5.8 + i * 1.65, { cast: false });
  box(.05, .07, 8.6, darkWood, -8.3, .73, 9.9, { cast: false });
  box(.05, .07, 8.6, darkWood, -8.3, .33, 9.9, { cast: false });

  /* ---------- house floor, shell, partitions ---------- */
  const ET = .14, IT = .12;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  box(10.9, .30, 7.9, stoneMat, 0, .0, 0.1, { cast: true, receive: true });
  plane(6.1, 4.0, floorWood, -2.25, .16, -1.8, { rx: -PI / 2 });
  plane(4.2, 3.8, floorWood, -1.3, .16, 2.1, { rx: -PI / 2 });
  plane(2.1, 1.95, floorWood, -4.35, .16, 1.2, { rx: -PI / 2 });
  plane(4.5, 3.6, tatamiMat, 3.05, .162, 2.2, { rx: -PI / 2 });
  plane(2.4, 4.0, bathTile, 2.0, .161, -1.8, { rx: -PI / 2 });
  plane(2.1, 4.2, floorWood, 4.25, .16, -1.7, { rx: -PI / 2 });
  plane(1.9, 1.8, genkanTile, -4.35, .045, 3.1, { rx: -PI / 2 });
  box(.34, .12, 1.05, midWood, -3.40, .13, 3.1);

  /* exterior walls: front z = 4.1 is open at the engawa bay */
  wallX(-5.5, -2.50, 4.1, 0, 2.85, ET);
  wallX(-2.50, -2.15, 4.1, 0, 2.85, ET);
  wallX(-2.15, 0.15, 4.1, 2.42, 2.85, ET);
  wallX(0.15, 0.55, 4.1, 0, 2.85, ET);
  wallX(0.55, 4.70, 4.1, 0, 2.85, ET);
  wallX(4.70, 5.50, 4.1, 0, 2.85, ET);
  wallX(-5.5, 5.5, -3.9, 0, 2.85, ET);
  wallZ(-3.9, 4.1, -5.5, 0, 2.85, ET);
  wallZ(-3.9, 4.1, 5.5, 0, 2.85, ET);
  /* lower charred-cedar cladding and corner posts */
  [[-5.5, -3.9], [5.5, -3.9], [-5.5, 4.1], [5.5, 4.1], [-2.3, 4.1], [0.35, 4.1]].forEach(([x, z]) => box(.20, 2.9, .20, darkWood, x, 1.44, z));
  box(4.4, .95, .035, darkWood, -1.3, .74, -3.975);
  box(.035, .95, 7.6, darkWood, -5.535, .74, .1);
  box(.035, .95, 7.6, darkWood, 5.535, .74, .1);
  box(11.1, .18, .18, darkWood, 0, 2.80, 4.10);
  box(11.1, .18, .18, darkWood, 0, 2.80, -3.90);
  box(11.2, .14, .14, darkWood, 0, 2.92, 4.30);
  box(11.8, .13, .14, darkWood, 0, 2.62, 5.27);
  /* sliding front door on the genkan bay */
  box(1.02, 2.06, .06, darkWood, -3.02, 1.18, 4.19);
  box(.76, 1.48, .025, glassMat, -3.02, 1.28, 4.225, { cast: false });
  box(.06, 2.1, .08, darkWood, -2.51, 1.2, 4.19);
  box(.06, 2.1, .08, darkWood, -3.53, 1.2, 4.19);
  /* front shoji panels over the tatami-room bay */
  [1.32, 2.55, 3.78].forEach(x => {
    plane(1.14, 1.92, shojiMat, x, 1.30, 4.025);
    box(1.22, .07, .09, darkWood, x, 2.30, 4.02);
    box(1.22, .07, .09, darkWood, x, .30, 4.02);
    box(.07, 1.98, .09, darkWood, x - .58, 1.30, 4.02);
    box(.07, 1.98, .09, darkWood, x + .58, 1.30, 4.02);
  });
  /* parked shoji at the engawa opening */
  box(.06, 2.10, .92, darkWood, -2.02, 1.26, 4.06);
  plane(.82, 1.86, shojiMat, -1.96, 1.28, 4.035, { ry: PI / 2 });
  box(.06, 2.10, .92, darkWood, 0.02, 1.26, 4.06);
  /* kitchen window and right-wall shoji */
  plane(1.34, .86, frosted, -1.25, 1.72, -3.815);
  box(1.46, .07, .11, darkWood, -1.25, 2.18, -3.80);
  box(1.46, .07, .11, darkWood, -1.25, 1.26, -3.80);
  box(.07, .98, .11, darkWood, -1.95, 1.72, -3.80);
  box(.07, .98, .11, darkWood, -0.55, 1.72, -3.80);
  plane(1.38, .86, frosted, -1.25, 1.72, -3.985, { ry: PI });
  [2.05, 3.18].forEach(z => {
    plane(1.05, 1.90, shojiMat, 5.415, 1.30, z, { ry: -PI / 2 });
    box(.08, 1.97, .08, darkWood, 5.44, 1.30, z - .56);
    box(.08, 1.97, .08, darkWood, 5.44, 1.30, z + .56);
  });

  /* interior partitions with door openings */
  /* x = 0.8: irori / tatami, opening z 1.4..2.9 */
  wallZ(0.4, 1.4, 0.8, .15, 2.85, IT, inPlaster);
  wallZ(2.9, 4.0, 0.8, .15, 2.85, IT, inPlaster);
  wallZ(1.4, 2.9, 0.8, 2.25, 2.85, IT, inPlaster);
  box(.15, 2.25, .09, darkWood, 0.8, 1.2, 1.4);
  box(.15, 2.25, .09, darkWood, 0.8, 1.2, 2.9);
  box(.15, .10, 1.5, darkWood, 0.8, 2.26, 2.15);
  box(.05, 1.96, .86, darkWood, .855, 1.15, 3.45);
  plane(.74, 1.74, indigo, .885, 1.15, 3.45, { ry: PI / 2 });
  /* x = 0.8: kitchen / bath, opening z -2.1..-0.9 */
  wallZ(-3.8, -2.1, 0.8, .15, 2.85, IT, inPlaster);
  wallZ(-0.9, 0.35, 0.8, .15, 2.85, IT, inPlaster);
  wallZ(-2.1, -0.9, 0.8, 2.25, 2.85, IT, inPlaster);
  box(.15, 2.2, .09, darkWood, .8, 1.18, -2.1);
  box(.15, 2.2, .09, darkWood, .8, 1.18, -0.9);
  box(.15, .10, 1.2, darkWood, .8, 2.26, -1.5);
  box(.05, 1.95, .78, midWood, .84, 1.13, -0.98);
  /* z = 0.2: irori / kitchen, opening x -1.5..-0.1 */
  wallX(-3.4, -1.5, 0.2, .15, 2.85, IT, inPlaster);
  wallX(-0.1, 0.8, 0.2, .15, 2.85, IT, inPlaster);
  wallX(-1.5, -0.1, 0.2, 2.25, 2.85, IT, inPlaster);
  box(.09, 2.2, .15, darkWood, -1.5, 1.18, .2);
  box(.09, 2.2, .15, darkWood, -0.1, 1.18, .2);
  box(1.4, .10, .15, darkWood, -.8, 2.26, .2);
  box(.08, 1.95, .05, darkWood, -0.62, 1.12, .27);
  plane(.66, 1.72, shojiMat, -0.62, 1.12, .295);
  /* z = 0.35: bath + washroom / tatami */
  wallX(0.8, 5.3, 0.35, .15, 2.85, IT, inPlaster);
  /* x = 3.2: bath / washroom, opening z -2.1..-1.1 */
  wallZ(-3.8, -2.1, 3.2, .15, 2.85, IT, inPlaster);
  wallZ(-1.1, 0.35, 3.2, .15, 2.85, IT, inPlaster);
  wallZ(-2.1, -1.1, 3.2, 2.25, 2.85, IT, inPlaster);
  box(.09, 2.2, .15, darkWood, 3.2, 1.18, -2.1);
  box(.09, 2.2, .15, darkWood, 3.2, 1.18, -1.1);
  /* pantry wall and genkan walls */
  wallZ(0.2, 2.2, -3.4, .15, 2.85, IT, inPlaster);
  wallX(-5.3, -3.4, 2.2, .15, 2.85, IT, inPlaster);
  wallZ(2.2, 2.5, -3.4, .15, 2.85, IT, inPlaster);
  wallZ(3.7, 4.0, -3.4, .15, 2.85, IT, inPlaster);
  wallZ(2.5, 3.7, -3.4, 2.25, 2.85, IT, inPlaster);
  /* ceiling, exposed beams */
  box(10.7, .06, 7.7, ceilingMat, 0, 2.86, .1, { cast: false });
  [-1.5, 0.9, 2.8].forEach(z => box(10.55, .15, .16, darkWood, 0, 2.67, z));
  [-3.3, 1.9].forEach(x => box(.16, .15, 7.55, darkWood, x, 2.67, .1));

  /* ---------- thatched roof, gables, ridge ---------- */
  box(13.6, .40, 5.6, thatchMat, 0, 3.82, 2.62, { rx: .345 });
  box(13.6, .40, 5.6, thatchMat, 0, 3.82, -2.42, { rx: -.345 });
  box(12.9, .20, 1.0, mat("#735732", { map: textures.thatch({ base: "#735732", dark: "#4e3a22", light: "#9a7c4e", rx: 4, ry: 1, seed: 9 }), roughness: .97 }), 0, 4.92, .1);
  cyl(.25, .25, 13.70, 10, ridgeMat, 0, 4.78, .1, { rz: PI / 2 });
  [-6.6, -4.0, -1.4, 1.3, 4.0, 6.6].forEach(x => box(.22, .26, .90, ridgeMat, x, 4.80, .1));
  const gShape = new T.Shape();
  gShape.moveTo(-4.1, 0); gShape.lineTo(4.1, 0); gShape.lineTo(0, 1.82); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  const gMat = mat("#e4dac7", { side: "double", map: textures.plaster({ base: "#e4dac7", seed: 13 }) });
  [-5.44, 5.44].forEach(x => {
    const g = new T.Mesh(gGeo, gMat);
    g.position.set(x, 2.83, .1); g.rotation.y = PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
    box(.08, 1.72, .12, darkWood, x + (x > 0 ? .04 : -.04), 3.48, .1);
    box(.08, .12, 3.4, darkWood, x + (x > 0 ? .04 : -.04), 3.32, .1);
  });
  box(12.4, .16, .20, darkWood, 0, 2.86, 5.12);
  box(12.4, .16, .20, darkWood, 0, 2.86, -4.86);

  /* ---------- engawa ---------- */
  box(10.6, .12, 1.25, midWood, 0, .24, 4.73);
  box(10.6, .05, .16, darkWood, 0, .315, 5.35);
  [-4.9, -1.8, 1.5, 4.9].forEach(x => {
    cyl(.07, .08, 2.30, 8, darkWood, x, 1.46, 5.27);
    box(.30, .10, .30, stoneMat, x, .05, 5.27, { cast: false });
  });
  [[-5.1, -3.3], [-1.85, -0.35], [2.35, 5.15]].forEach(([a, b]) => {
    box(b - a, .07, .09, midWood, (a + b) / 2, .80, 5.31);
    box(b - a, .05, .07, midWood, (a + b) / 2, .50, 5.31);
  });
  /* geta sandals and a tea tray on the deck */
  [[-3.6, 4.75], [-3.42, 4.75]].forEach(([x, z]) => {
    box(.10, .035, .25, midWood, x, .36, z);
    box(.045, .045, .09, darkWood, x, .40, z - .06);
    box(.045, .045, .09, darkWood, x, .40, z + .06);
  });
  box(.46, .035, .32, darkWood, 3.25, .345, 4.72);
  cyl(.055, .065, .11, 12, ceramic, 3.17, .405, 4.70);
  cyl(.035, .04, .05, 12, ceramic, 3.38, .38, 4.76);
  rbox(.52, .08, .52, .04, ochre, 4.55, .345, 4.78, { ry: .2 });

  /* ---------- genkan ---------- */
  box(.42, .95, 1.05, midWood, -5.02, .56, 3.1);
  box(.46, .05, 1.10, darkWood, -5.02, 1.07, 3.1);
  [[-5.1, .62], [-4.95, .95]].forEach(([x, z]) => box(.24, .04, .12, darkWood, x, .52 + z * 0, 3.1));
  [[-4.15, 3.35, .12], [-3.95, 3.2, -.10]].forEach(([x, z, r]) => {
    box(.12, .035, .25, ochre, x, .10, z, { ry: r });
    box(.11, .05, .24, indigo, x + .02, .145, z + .02, { ry: r });
  });
  box(.32, .38, .5, mat("#7d8a7a", { roughness: .85 }), -5.0, .24, 2.55);

  /* ---------- irori living room ---------- */
  box(1.15, .075, 1.15, darkWood, -1.15, .195, 2.35);
  box(.95, .055, .95, mat("#5b5850", { map: textures.gravel({ base: "#77736a", dark: "#54514a", light: "#99948a", rx: 2, ry: 2 }), roughness: .98 }), -1.15, .255, 2.35);
  cyl(.22, .28, .10, 10, mat("#2d2c29", { roughness: .96 }), -1.15, .315, 2.35);
  [[-1.23, 2.31], [-1.07, 2.39], [-1.18, 2.45], [-1.06, 2.27]].forEach(([x, z], i) => box(.10 + i * .01, .07, .08, mat("#1f1e1c", { roughness: .9 }), x, .32, z, { ry: i * .7 }));
  const flames = [];
  [[-1.2, 2.34, .10], [-1.10, 2.31, .08], [-1.13, 2.42, .075]].forEach(([x, z, s], i) => {
    const f = cyl(0, s, s * 2.2, 6, basic(i === 1 ? "#ffd27a" : "#ff9a45", { transparent: true, opacity: .86 }), x, .44 + s * .5, z);
    flames.push(f);
  });
  cyl(.025, .025, .12, 8, iron, -1.02, .47, 2.16);
  const kettle = sphere(.19, iron, -1.02, .62, 2.16, { sy: .78, seg: 12 });
  cyl(.055, .07, .08, 12, iron, -1.02, .78, 2.16);
  box(.26, .035, .05, iron, -1.02, .80, 2.16, { rz: .25 });
  cyl(.045, .045, .30, 8, iron, -.86, .68, 2.24, { rz: -.9 });
  cyl(.018, .018, 1.86, 8, iron, -1.02, 1.68, 2.16);
  box(.34, .05, .05, darkWood, -1.02, 2.60, 2.16);
  /* steam rising from the kettle */
  const steam = [];
  for (let i = 0; i < 5; i++) {
    const sp = sphere(.06, basic("#f6f4ee", { transparent: true, opacity: .16 }), -.74, 1.0, 2.3, { seg: 8 });
    sp.userData.ph = i / 5;
    steam.push(sp);
  }
  /* floor cushions and tansu chest */
  rbox(.60, .085, .60, .05, indigo, -2.15, .245, 2.35, { ry: .08 });
  rbox(.60, .085, .60, .05, ochre, -.15, .245, 2.35, { ry: -.06 });
  rbox(.60, .085, .60, .05, mat("#6f7f8f", { map: textures.fabric({ photo: false, base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 3, ry: 3 }), roughness: .94 }), -1.15, .245, 3.35, { ry: .04 });
  box(.46, 1.02, 1.45, darkWood, -3.08, .67, 3.12, { ry: PI / 2 });
  box(.50, .06, 1.50, midWood, -3.02, 1.20, 3.12, { ry: PI / 2 });
  [0.5, 0.78, 1.06].forEach((y, i) => box(.025, .22, .58, midWood, -2.855, y, 2.82 + i * .30, { ry: PI / 2 }));
  cyl(.16, .19, .34, 12, ceramic, -2.72, .33, 1.05);
  [[-2.72, .62, 1.05, .9, .2], [-2.66, .64, .98, .7, -.35], [-2.78, .60, 1.10, .8, .5]].forEach(([x, y, z, sc, rz]) => cyl(.012, .032, sc * .72, 6, mossy, x, y + sc * .18, z, { rz }));
  plane(.62, .34, basic("#f3ead8"), -1.15, 1.82, .275, { ry: 0 });
  box(.78, .05, .05, darkWood, -1.15, 2.01, .26);

  /* ---------- renewed kitchen ---------- */
  box(4.55, .82, .64, darkWood, -2.05, .57, -3.42);
  box(4.68, .065, .70, worktopMat, -2.05, 1.01, -3.42);
  box(.62, .045, .42, metal, -3.1, 1.055, -3.42);
  cyl(.026, .03, .34, 10, metal, -3.1, 1.24, -3.64);
  box(.24, .025, .03, metal, -3.0, 1.305, -3.64, { rz: -.32 });
  box(.58, .05, .46, mat("#3a3c3d", { roughness: .45 }), -.55, 1.055, -3.42);
  [-0.72, -0.38].forEach(x => cyl(.105, .105, .035, 14, iron, x, 1.09, -3.42));
  box(.28, .16, .22, metal, -2.1, 1.10, -3.42);
  box(2.9, .055, .26, midWood, -2.25, 1.78, -3.74);
  [[-3.35, .17, "#b7c6bd"], [-3.0, .13, "#d6c59a"], [-2.65, .15, "#9fb2b5"], [-1.35, .14, "#b7c6bd"], [-1.02, .18, "#c3a678"], [-0.7, .12, "#9fb2b5"]].forEach(([x, h, c]) => cyl(.065, .075, h, 10, mat(c, { roughness: .4 }), x, 1.81 + h / 2, -3.72));
  [.1, .35, .6, .85].forEach(y => box(4.4, .018, .02, mat("#2f231a"), -2.05, y, -3.095));
  box(.55, 1.85, .62, mat("#e8e5dc", { roughness: .55 }), -5.0, 1.08, -3.4);
  box(.04, 1.55, .58, mat("#d2cfc6", { roughness: .5 }), -4.71, 1.08, -3.4);
  box(.62, .05, .1, metal, -4.96, 1.15, -3.07);
  /* small wooden table for two near the kitchen light */
  box(1.20, .06, .72, midWood, -1.25, .78, -1.6);
  [[-1.78, -1.9], [-0.72, -1.9], [-1.78, -1.3], [-0.72, -1.3]].forEach(([x, z]) => box(.07, .62, .07, darkWood, x, .47, z));
  cyl(.085, .10, .07, 12, ceramic, -1.05, .845, -1.55);
  cyl(.04, .045, .06, 10, ceramic, -1.42, .84, -1.62);
  cyl(.035, .04, .05, 10, ceramic, -1.50, .835, -1.48);
  cyl(.04, .04, .90, 8, darkWood, -1.25, 2.35, -1.6);
  cyl(.05, .24, .24, 14, mat("#e6d6b4", { roughness: .8, emissive: "#ffe4b0", emissiveIntensity: .35, side: "double" }), -1.25, 2.05, -1.6);
  rbox(.44, .07, .44, .04, ochre, -2.35, .34, -1.65);
  rbox(.44, .07, .44, .04, indigo, -.2, .34, -1.65);

  /* ---------- tatami room ---------- */
  box(1.42, .07, .82, darkWood, 2.95, .49, 2.15);
  [[2.35, 1.85], [3.55, 1.85], [2.35, 2.45], [3.55, 2.45]].forEach(([x, z]) => box(.07, .36, .07, darkWood, x, .31, z));
  cyl(.09, .10, .11, 12, iron, 2.95, .58, 2.12);
  cyl(.04, .045, .07, 12, ceramic, 2.58, .57, 2.05);
  cyl(.04, .045, .07, 12, ceramic, 3.24, .57, 2.25);
  rbox(.56, .085, .56, .04, indigo, 2.95, .255, 3.38, { ry: .10 });
  rbox(.56, .085, .56, .04, ochre, 2.95, .255, .95, { ry: -.08 });
  rbox(.52, .085, .52, .04, mat("#6f7f8f", { map: textures.fabric({ photo: false, base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 3, ry: 3 }), roughness: .94 }), 4.35, .255, 2.15, { ry: .06 });
  /* alcove: scroll, low stand, branch vase */
  box(1.50, .13, .30, darkWood, 4.42, .225, .55);
  box(1.50, .045, .36, midWood, 4.42, .305, .55);
  plane(.56, 1.05, basic("#f1e7d1"), 4.42, 1.56, .445);
  plane(.45, .90, basic("#e9dcc2"), 4.42, 1.56, .455);
  cyl(.012, .015, .62, 6, mat("#25211c"), 4.42, 1.58, .465, { rz: .05 });
  cyl(.012, .015, .28, 6, mat("#25211c"), 4.30, 1.52, .465, { rz: -.7 });
  cyl(.07, .095, .22, 12, ceramic, 4.42, .435, .56);
  [[4.42, .58, .56, .85, .06], [4.36, .60, .56, .64, -.38], [4.48, .58, .56, .58, .42]].forEach(([x, y, z, len, rz]) => cyl(.008, .018, len, 6, darkWood, x, y + len * .35, z, { rz }));
  sphere(.085, leafMaple, 4.42, 1.15, .56, { sy: .8, seg: 8, cast: false });
  box(.52, .68, .42, darkWood, 4.95, .50, 3.55, { ry: 0 });
  [0.34, 0.52, 0.70].forEach(y => box(.025, .15, .36, midWood, 4.68, y + .12, 3.55));
  box(.80, .045, .40, midWood, 1.35, .50, .72);
  [[1.05, .62], [1.65, .62], [1.05, .86], [1.65, .86]].forEach(([x, z]) => box(.06, .36, .06, darkWood, x, .32, z));

  /* ---------- bath ---------- */
  rbox(1.36, .72, .80, .15, mat("#b69c78", { map: textures.wood({ base: "#b69c78", dark: "#907552", light: "#cdb48d", planks: 5, rx: 2, ry: 1 }), roughness: .58 }), 2.15, .52, -3.05);
  box(1.16, .05, .62, frosted, 2.15, .875, -3.05);
  const bathWaterMat = mat("#cfe6e3", { map: textures.water({ base: "#7ea5a0", light: "#b8d3ce", dark: "#5d8582", rx: 2, ry: 1, seed: 14 }), roughness: .18, metalness: .08 });
  plane(1.14, .60, bathWaterMat, 2.15, .882, -3.05, { rx: -PI / 2 });
  box(.10, .10, .26, darkWood, 2.82, .98, -3.05);
  cyl(.022, .028, .24, 8, metal, 2.66, 1.05, -3.05, { rz: -.6 });
  box(.38, .26, .30, midWood, 1.25, .30, -2.15);
  box(.42, .045, .34, midWood, 1.25, .45, -2.15);
  cyl(.16, .18, .20, 14, midWood, 1.25, .26, -1.62);
  [[1.20, -2.18], [1.29, -2.10]].forEach(([x, z]) => cyl(.008, .012, .06, 6, metal, x, .49, z));
  box(.42, .56, .045, metal, 1.42, 1.55, -3.79);
  box(.46, .60, .025, glassMat, 1.42, 1.55, -3.755, { cast: false });
  rbox(.48, .50, .40, .04, white, 1.12, .42, -3.42);
  box(.52, .05, .44, midWood, 1.12, .69, -3.42);
  cyl(.07, .08, .17, 10, ceramic, 1.12, .80, -3.42);
  /* small high window in bath */
  plane(.62, .42, frosted, 2.15, 2.05, -3.815);

  /* ---------- washroom ---------- */
  box(1.75, .80, .58, midWood, 4.36, .56, -3.47);
  box(1.85, .06, .64, worktopMat, 4.36, .99, -3.47);
  cyl(.24, .28, .12, 14, white, 4.36, 1.04, -3.47, { sy: .45 });
  cyl(.025, .03, .28, 8, metal, 4.36, 1.17, -3.67, { rx: .45 });
  box(.72, .94, .035, mat("#d9d7d0", { roughness: .3, metalness: .3 }), 4.36, 1.64, -3.82);
  box(.80, .05, .08, midWood, 4.36, 2.13, -3.80);
  box(.45, .34, .35, bambooMat, 4.95, .30, -2.35);
  box(.36, .24, .28, white, 4.95, .59, -2.35);
  box(.70, .05, .25, midWood, 4.25, 1.68, -2.55);

  /* ---------- small animation: flames, steam, foliage, water ---------- */
  ctx.onFrame((now, time, dt) => {
    if (reduce) {
      fireLight.intensity = .82;
      return;
    }
    const t = now * .001;
    fireLight.intensity = .84 + Math.sin(t * 6.2) * .06 + Math.sin(t * 9.7) * .03;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      f.scale.y = 1 + Math.sin(t * 7.5 + i * 2.1) * .18;
      f.scale.x = f.scale.z = 1 + Math.sin(t * 5.6 + i) * .08;
      f.rotation.y = t * 1.3 + i;
    }
    for (let i = 0; i < steam.length; i++) {
      const sp = steam[i], p = ((t * .22 + sp.userData.ph) % 1 + 1) % 1;
      sp.position.set(-.74 + Math.sin(p * 6.28 + i * 1.7) * .05 + p * .10, 1.02 + p * .62, 2.30 + Math.cos(p * 5.1 + i) * .045);
      const s = .55 + p * 1.9;
      sp.scale.set(s, s * .9, s);
      sp.material.opacity = Math.max(0, .20 * (1 - p) * Math.min(1, p * 5));
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i], a = t * s.speed + s.ph;
      s.m.position.x = s.bx + Math.sin(a) * s.amp;
      s.m.position.z = s.bz + Math.cos(a * .8 + .5) * s.amp * .7;
      s.m.rotation.z = Math.sin(a * .9) * s.amp * .45;
    }
    if (bathWaterMat.map) {
      bathWaterMat.map.offset.x = Math.sin(t * .25) * .02;
      bathWaterMat.map.offset.y = (bathWaterMat.map.offset.y + dt * .008) % 1;
    }
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Arrival", title: "A thatched house at the forest edge",
        text: "A long thatched roof sits low against the Kumano forest, with a moss garden and open engawa at the sample home's front.",
        eye: V(0.2, 1.78, 13.2), look: V(0, 1.82, 3.0), hold: 3.4
      },
      {
        key: "Garden", title: "Moss garden and stepping stones",
        text: "Moss mounds and curved stepping stones cross the quiet front garden of the sample home, beside a stone lantern and clipped shrubs under the trees.",
        eye: V(-4.4, 1.68, 9.2), look: V(1.2, 1.05, 5.8), hold: 3.1, travel: 4.8,
        via: [V(-4.0, 1.72, 11.8)]
      },
      {
        key: "Hearth", title: "Irori room with a sunken hearth",
        text: "A sunken irori fills the centre of the sample living room, where an iron kettle hangs above the embers.",
        eye: V(-2.9, 1.56, 3.35), look: V(-1.1, 0.62, 1.85), hold: 3.1, travel: 5.0,
        via: [V(-3.5, 1.66, 6.2), V(-1.2, 1.62, 5.5), V(-1.2, 1.58, 4.3)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen facing the forest",
        text: "New cabinets, a deep sink and open shelves run along the back wall of the sample kitchen, with a window to the cedars.",
        eye: V(-2.6, 1.56, -0.55), look: V(0.1, 1.05, -3.45), hold: 3.1, travel: 4.5,
        via: [V(-1.3, 1.58, 2.4), V(-0.8, 1.58, 0.2), V(-1.6, 1.56, -0.4)]
      },
      {
        key: "Tatami", title: "Tatami room and a quiet alcove",
        text: "Six tatami mats frame a low table and floor cushions in the sample room, while a hanging scroll and vase sit in the alcove.",
        eye: V(4.4, 1.58, 3.25), look: V(1.5, 0.82, 1.55), hold: 3.2, travel: 4.8,
        via: [V(-0.8, 1.58, 0.2), V(-0.7, 1.6, 1.6), V(0.8, 1.6, 2.15), V(2.0, 1.6, 2.3)]
      },
      {
        key: "Bath", title: "Compact bath with hinoki warmth",
        text: "A deep soaking tub, pale tile and a wooden stool make the sample bath feel warm, clean and ready to use.",
        eye: V(1.35, 1.55, -0.85), look: V(2.15, 0.78, -3.25), hold: 3.1, travel: 5.2,
        via: [V(0.8, 1.6, 2.15), V(-0.7, 1.6, 1.6), V(-0.8, 1.58, 0.2), V(-0.5, 1.57, -1.1), V(0.8, 1.56, -1.5)]
      }
    ]
  };
};
