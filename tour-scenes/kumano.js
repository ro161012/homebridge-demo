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
  const ridgeMat = mat("#5a432b", { map: textures.thatch({ base: "#5a432b", dark: "#3d2c1b", light: "#7a5f40", rx: 4, ry: 1, seed: 6 }), roughness: .94 });
  const stoneMat = mat("#8d8e85", { map: textures.stone({ base: "#8d8e85", dark: "#63655e", light: "#aeada1", rx: 2, ry: 2 }), roughness: .95 });
  const stoneCap = mat("#b1afa4", { map: textures.stone({ photo: "stonefloor", base: "#b1afa4", dark: "#8f8d84", light: "#cfcdc2", rx: 2, ry: 1 }), roughness: .9 });
  const mossMat = mat("#5d7045", { map: textures.grass({ photo: "moss", base: "#5b7043", dark: "#3e5232", light: "#798e5b", rx: 6, ry: 5, seed: 17 }), roughness: .98 });
  const groundMat = mat("#647253", { map: textures.grass({ base: "#647253", dark: "#4b5a3e", light: "#808f68", rx: 22, ry: 22, seed: 8 }), roughness: .98 });
  const gravelMat = mat("#a8a595", { map: textures.gravel({ base: "#aaa796", dark: "#888578", light: "#c6c1b2", rx: 4, ry: 3 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ad7d", dark: "#78764f", rx: 3, ry: 2 }), roughness: .95 });
  const genkanTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#8f918d", dark: "#6f7370", light: "#a9aba5", rx: 3, ry: 3 }), roughness: .74 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#dcd8ca", dark: "#bcb6a6", light: "#f0ece0", rx: 4, ry: 4 }), roughness: .52 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#523b2a" }), roughness: .94, emissive: "#ffeccd", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#d2e6e8", { transparent: true, opacity: .30, roughness: .16, side: "double", depthWrite: false });
  const frosted = mat("#eaf3f1", { transparent: true, opacity: .72, roughness: .4, emissive: "#dfece8", emissiveIntensity: .26, side: "double", depthWrite: false });
  const worktopMat = mat("#cbc5b6", { map: textures.stone({ photo: "stonefloor", base: "#cbc5b6", dark: "#aea897", light: "#e0dace", rx: 2, ry: 1 }), roughness: .62 });
  const metal = mat("#9aa2a3", { map: textures.stone({ photo: "metal", base: "#9aa2a3", dark: "#7c8486", light: "#b9c1c2", rx: 2, ry: 1 }), roughness: .38, metalness: .6 });
  const iron = mat("#2e3031", { map: textures.stone({ photo: "metal", base: "#2e3031", dark: "#1c1e1f", light: "#4a4d4f", rx: 2, ry: 2 }), roughness: .52, metalness: .35 });
  const white = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", rx: 1, ry: 1 }), roughness: .55 });
  const ceramic = mat("#c7d0c7", { map: textures.stone({ photo: "stonefloor", base: "#c7d0c7", dark: "#a3ada4", light: "#e2e9e2", rx: 1, ry: 1 }), roughness: .32 });
  const indigo = mat("#3b4c61", { map: textures.fabric({ base: "#3b4c61", dark: "#29364a", light: "#53677f", rx: 3, ry: 3 }), roughness: .94 });
  const ochre = mat("#ad894f", { map: textures.fabric({ base: "#ad894f", dark: "#836335", light: "#c8a76d", rx: 3, ry: 3 }), roughness: .94 });
  const slate = mat("#6f7f8f", { map: textures.fabric({ base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 3, ry: 3 }), roughness: .94 });
  const mossy = mat("#4b6040", { map: textures.grass({ photo: "moss", base: "#4b6040", dark: "#34452d", light: "#627a54", rx: 2, ry: 2 }), roughness: .97 });
  const leafDark = mat("#3f5c41", { map: textures.grass({ photo: "grass", base: "#3f5c41", dark: "#2e4530", light: "#55735a", rx: 2, ry: 2 }), roughness: .95 });
  const leafLight = mat("#59784e", { map: textures.grass({ photo: "grass", base: "#59784e", dark: "#405c39", light: "#739268", rx: 2, ry: 2 }), roughness: .95 });
  const leafMaple = mat("#a94e34", { map: textures.grass({ photo: "grass", base: "#a94e34", dark: "#7c3524", light: "#c96a4a", rx: 2, ry: 2 }), roughness: .92 });
  const bambooMat = mat("#9c9a6e", { map: textures.wood({ photo: "bamboo", base: "#9c9a6e", dark: "#7a7852", light: "#b8b688", rx: 2, ry: 2 }), roughness: .85 });
  const barkMat = mat("#5a4634", { map: textures.wood({ photo: "bark", base: "#5a4634", dark: "#3c2e22", light: "#7a624c", rx: 2, ry: 2 }), roughness: .92 });
  const ashMat = mat("#2d2c29", { map: textures.gravel({ photo: "ash", base: "#2d2c29", dark: "#1c1b19", light: "#45433f", rx: 2, ry: 2 }), roughness: .96 });
  const paperMat = mat("#e6d6b4", { map: textures.plaster({ photo: "paper", base: "#e6d6b4", rx: 1, ry: 1 }), roughness: .8, emissive: "#ffe4b0", emissiveIntensity: .35, side: "double" });
  const scrollTex = tex(128, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#efe4cc"); gr.addColorStop(.5, "#e8dcc2"); gr.addColorStop(1, "#d9c9a8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(255,252,240,.10)" : "rgba(120,100,70,.06)"; g.fillRect(r() * w, r() * h, 1 + r() * 8, 1); }
    g.fillStyle = "rgba(52,58,54,.72)"; g.beginPath(); g.moveTo(8, h * .62); g.quadraticCurveTo(w * .22, h * .34, w * .40, h * .52); g.quadraticCurveTo(w * .56, h * .30, w * .72, h * .48); g.quadraticCurveTo(w * .86, h * .40, w - 8, h * .56); g.lineTo(w - 8, h * .70); g.lineTo(8, h * .70); g.fill();
    g.fillStyle = "rgba(40,46,44,.45)"; g.beginPath(); g.moveTo(8, h * .70); g.quadraticCurveTo(w * .30, h * .60, w * .52, h * .68); g.quadraticCurveTo(w * .78, h * .62, w - 8, h * .70); g.lineTo(w - 8, h * .78); g.lineTo(8, h * .78); g.fill();
    g.fillStyle = "rgba(150,60,42,.8)"; g.fillRect(w - 26, h - 34, 9, 9);
    g.fillStyle = "rgba(30,26,22,.75)"; g.fillRect(w * .30, h * .16, 2, h * .22); g.fillRect(w * .44, h * .20, 2, h * .16); g.fillRect(w * .58, h * .14, 2, h * .24);
    g.fillStyle = "rgba(120,96,60,.35)"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8);
  }, { wrap: false });
  const scrollSmallTex = tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#efe6d2"); gr.addColorStop(1, "#d8c9aa"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let sd = 29; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 140; i++) { g.fillStyle = r() > .5 ? "rgba(255,252,240,.10)" : "rgba(120,100,70,.06)"; g.fillRect(r() * w, r() * h, 1 + r() * 6, 1); }
    g.strokeStyle = "rgba(34,30,26,.72)"; g.lineWidth = 3; g.beginPath(); g.arc(w * .5, h * .48, 24, .4, 5.6); g.stroke();
    g.fillStyle = "rgba(150,60,42,.8)"; g.fillRect(w - 20, h - 22, 7, 7);
    g.fillStyle = "rgba(120,96,60,.35)"; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
  }, { wrap: false });

  /* ---------- terrain, moss yard, lane, forest ---------- */
  plane(120, 120, groundMat, 0, -.04, 2, { rx: -PI / 2 });
  plane(21, 12.5, mossMat, 0, .002, 9.2, { rx: -PI / 2 });
  plane(2.4, 8.8, gravelMat, -6.2, .012, 10.4, { rx: -PI / 2, ry: .10 });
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
    [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => box(.07 * s, .30 * s, .07 * s, stoneMat, x + dx * s, 1.16 * s, z + dz * s));
    box(.22 * s, .24 * s, .22 * s, basic("#ffe4ae"), x, 1.16 * s, z, { cast: false });
    box(.34 * s, .04 * s, .34 * s, stoneMat, x, 1.32 * s, z);
    cyl(.05 * s, .46 * s, .25 * s, 6, stoneMat, x, 1.44 * s, z);
    sphere(.075 * s, stoneMat, x, 1.61 * s, z, { seg: 8 });
  })(3.15, 7.55, 1.0);
  /* low stone wall on the right side of the garden */
  box(.34, 1.05, 12.5, stoneMat, 7.75, .50, 8.2, { cast: true, receive: true });
  box(.46, .10, 12.7, stoneCap, 7.75, 1.06, 8.2, { cast: false });
  /* garden trees, swaying foliage */
  const sway = [];
  function addSway(mesh, bx, by, bz, ph, amp, speed) {
    sway.push({ m: mesh, bx, by, bz, ph, amp, speed });
  }
  function cedar(x, z, h, tone) {
    cyl(.10, .17, h * .52, 7, barkMat, x, h * .26, z, { cast: false, receive: false });
    cyl(.17, .27, h * .07, 7, barkMat, x, h * .035, z, { cast: false, receive: false });
    const m = [leafDark, leafLight, mossy][tone % 3], rad = h * .20;
    for (let k = 0; k < 4; k++) {
      const rr = rad * (1 - k * .20), ch = h * (.30 - k * .032), yy = h * (.40 + k * .155);
      cyl(0, rr, ch, 9, m, x + ((k % 2) ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, rad * .22, h * .15, 8, m, x, h * .90, z, { cast: false, receive: false });
  }
  function maple(x, z, h, red) {
    cyl(.10, .16, h * .52, 7, barkMat, x, h * .26, z, { cast: false, receive: false });
    cyl(.05, .08, h * .30, 6, barkMat, x + .22, h * .58, z + .08, { rz: -.55, cast: false, receive: false });
    cyl(.04, .07, h * .26, 6, barkMat, x - .20, h * .60, z - .06, { rz: .60, cast: false, receive: false });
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
  plane(2.0, 1.95, floorWood, -4.4, .16, 1.2, { rx: -PI / 2 });
  plane(4.5, 3.6, tatamiMat, 3.05, .162, 2.2, { rx: -PI / 2 });
  plane(2.4, 4.0, bathTile, 2.0, .161, -1.8, { rx: -PI / 2 });
  plane(2.1, 4.2, floorWood, 4.25, .16, -1.7, { rx: -PI / 2 });
  plane(1.9, 1.8, genkanTile, -4.35, .045, 3.1, { rx: -PI / 2 });
  box(.34, .12, 1.05, midWood, -3.40, .13, 3.1);

  /* exterior walls: front z = 4.1 has the genkan door, the open engawa bay and the shoji bay */
  wallX(-5.5, -4.88, 4.1, 0, 2.85, ET);
  wallX(-4.88, -3.82, 4.1, 2.25, 2.85, ET);
  wallX(-3.82, -2.15, 4.1, 0, 2.85, ET);
  wallX(-2.15, 0.15, 4.1, 2.42, 2.85, ET);
  wallX(0.15, 0.55, 4.1, 0, 2.85, ET);
  wallX(0.55, 0.75, 4.1, 0, 2.85, ET);
  wallX(0.75, 4.35, 4.1, 0, 0.265, ET);
  wallX(0.75, 4.35, 4.1, 2.335, 2.85, ET);
  wallX(4.35, 4.70, 4.1, 0, 2.85, ET);
  wallX(4.70, 5.50, 4.1, 0, 2.85, ET);
  /* back wall with real openings for the kitchen and bath windows */
  wallX(-5.5, -1.95, -3.9, 0, 2.85, ET);
  wallX(-1.95, -0.55, -3.9, 0, 1.26, ET);
  wallX(-1.95, -0.55, -3.9, 2.18, 2.85, ET);
  wallX(-0.55, 1.84, -3.9, 0, 2.85, ET);
  wallX(1.84, 2.46, -3.9, 0, 1.84, ET);
  wallX(1.84, 2.46, -3.9, 2.26, 2.85, ET);
  wallX(2.46, 5.5, -3.9, 0, 2.85, ET);
  wallZ(-3.9, 4.1, -5.5, 0, 2.85, ET);
  /* right wall with two real shoji openings to the garden */
  wallZ(-3.9, 1.525, 5.5, 0, 2.85, ET);
  wallZ(1.525, 2.575, 5.5, 0, 0.35, ET);
  wallZ(1.525, 2.575, 5.5, 2.25, 2.85, ET);
  wallZ(2.575, 2.655, 5.5, 0, 2.85, ET);
  wallZ(2.655, 3.705, 5.5, 0, 0.35, ET);
  wallZ(2.655, 3.705, 5.5, 2.25, 2.85, ET);
  wallZ(3.705, 4.1, 5.5, 0, 2.85, ET);
  /* lower charred-cedar cladding and corner posts */
  [[-5.5, -3.9], [5.5, -3.9], [-5.5, 4.1], [5.5, 4.1], [-2.3, 4.1], [0.35, 4.1]].forEach(([x, z]) => box(.20, 2.9, .20, darkWood, x, 1.44, z));
  box(4.4, .95, .035, darkWood, -1.3, .74, -3.975);
  box(.035, .95, 7.6, darkWood, -5.535, .74, .1);
  box(.035, .95, 7.6, darkWood, 5.535, .74, .1);
  box(11.1, .18, .18, darkWood, 0, 2.80, 4.10);
  box(11.1, .18, .18, darkWood, 0, 2.80, -3.90);
  box(11.2, .14, .14, darkWood, 0, 2.92, 4.30);
  box(11.8, .13, .14, darkWood, 0, 2.62, 5.27);
  /* sliding front door on the genkan bay: timber stile/rail frame with glass panes */
  box(.10, 2.06, .06, darkWood, -4.80, 1.18, 4.19);
  box(.10, 2.06, .06, darkWood, -3.90, 1.18, 4.19);
  box(.80, .10, .06, darkWood, -4.35, 2.16, 4.19);
  box(.80, .10, .06, darkWood, -4.35, .20, 4.19);
  box(.80, .06, .06, darkWood, -4.35, 1.02, 4.19);
  plane(.80, 1.06, glassMat, -4.35, 1.58, 4.19, { cast: false });
  plane(.80, .74, glassMat, -4.35, .62, 4.19, { cast: false });
  box(.06, 2.1, .08, darkWood, -3.82, 1.2, 4.19);
  box(.06, 2.1, .08, darkWood, -4.88, 1.2, 4.19);
  box(1.10, .05, .32, stoneMat, -4.35, .025, 4.24, { cast: false });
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
    plane(1.03, 1.88, shojiMat, 5.415, 1.30, z, { ry: -PI / 2 });
    box(.08, 1.97, .08, darkWood, 5.44, 1.30, z - .57);
    box(.08, 1.97, .08, darkWood, 5.44, 1.30, z + .57);
    box(.08, .07, 1.20, darkWood, 5.44, 2.26, z);
    box(.08, .07, 1.20, darkWood, 5.44, .34, z);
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
  plane(.66, 1.72, shojiMat, -0.62, 1.12, .30);
  box(.72, .06, .05, darkWood, -0.62, 2.01, .30);
  box(.72, .06, .05, darkWood, -0.62, .23, .30);
  box(.06, 1.84, .05, darkWood, -0.95, 1.12, .30);
  box(.06, 1.84, .05, darkWood, -0.29, 1.12, .30);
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
  [-1.5, 0.9, 2.8].forEach(z => box(10.55, .15, .16, darkWood, 0, 2.75, z));
  [-3.3, 1.9].forEach(x => box(.16, .15, 7.55, darkWood, x, 2.75, .1));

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
  /* eave rafters, fascia, gutters, downpipes and ridge end caps */
  for (let i = 0; i < 13; i++) {
    const x = -6.0 + i * 1.0;
    box(.08, .09, 1.15, darkWood, x, 2.86, 4.72, { rx: .345, cast: false });
    box(.08, .09, 1.15, darkWood, x, 2.86, -4.52, { rx: -.345, cast: false });
  }
  box(13.2, .14, .08, darkWood, 0, 2.70, 5.22, { cast: false });
  box(13.2, .14, .08, darkWood, 0, 2.70, -5.02, { cast: false });
  cyl(.07, .07, 13.2, 8, metal, 0, 2.58, 5.30, { rz: PI / 2, cast: false });
  cyl(.07, .07, 13.2, 8, metal, 0, 2.58, -5.10, { rz: PI / 2, cast: false });
  [-6.45, 6.45].forEach(x => {
    cyl(.045, .045, 2.40, 8, metal, x, 1.35, 5.30, { cast: false });
    cyl(.045, .045, 2.40, 8, metal, x, 1.35, -5.10, { cast: false });
  });
  [-6.85, 6.85].forEach(x => box(.18, .34, .34, ridgeMat, x, 4.80, .1));

  /* ---------- engawa ---------- */
  box(10.6, .12, 1.25, midWood, 0, .24, 4.73);
  box(10.6, .05, .16, darkWood, 0, .315, 5.35);
  [-4.9, -1.8, 1.5, 4.9].forEach(x => {
    cyl(.07, .08, 2.48, 8, darkWood, x, 1.54, 5.27);
    box(.30, .18, .30, stoneMat, x, .09, 5.27, { cast: false });
  });
  [[-4.9, -1.8], [-1.8, 1.5], [1.5, 4.9]].forEach(([a, b]) => {
    box(b - a, .07, .09, midWood, (a + b) / 2, .80, 5.31);
    box(b - a, .05, .07, midWood, (a + b) / 2, .50, 5.31);
  });
  /* geta sandals and a tea tray on the deck */
  [[-3.6, 4.75], [-3.42, 4.75]].forEach(([x, z]) => {
    box(.10, .035, .25, midWood, x, .3625, z);
    box(.045, .045, .09, darkWood, x, .3225, z - .06);
    box(.045, .045, .09, darkWood, x, .3225, z + .06);
  });
  box(.46, .035, .32, darkWood, 3.25, .3175, 4.72);
  cyl(.055, .065, .11, 12, ceramic, 3.17, .39, 4.70);
  cyl(.035, .04, .05, 12, ceramic, 3.38, .36, 4.76);
  rbox(.52, .08, .52, .04, ochre, 4.55, .34, 4.78, { ry: .2 });

  /* ---------- genkan ---------- */
  box(.42, .95, 1.05, midWood, -5.02, .52, 3.1);
  box(.46, .05, 1.10, darkWood, -5.02, 1.06, 3.1);
  [2.86, 3.34].forEach(z => {
    box(.025, .86, .46, darkWood, -4.795, .52, z);
    box(.03, .05, .14, midWood, -4.775, .56, z + (z < 3.1 ? .16 : -.16));
  });
  [[-4.15, 3.35, .12], [-3.95, 3.2, -.10]].forEach(([x, z, r]) => {
    box(.12, .035, .25, ochre, x, .0625, z, { ry: r });
    box(.11, .05, .24, indigo, x + .02, .105, z + .02, { ry: r });
  });
  box(.32, .38, .5, mat("#7d8a7a", { map: textures.wood({ base: "#7d8a7a", dark: "#5f6b5d", light: "#9aa797", rx: 1, ry: 1 }), roughness: .85 }), -4.35, .235, 2.48);

  /* ---------- irori living room ---------- */
  box(1.15, .075, 1.15, darkWood, -1.15, .195, 2.35);
  box(.95, .055, .95, mat("#5b5850", { map: textures.gravel({ base: "#77736a", dark: "#54514a", light: "#99948a", rx: 2, ry: 2 }), roughness: .98 }), -1.15, .255, 2.35);
  cyl(.22, .28, .10, 10, ashMat, -1.15, .315, 2.35);
  [[-1.23, 2.31], [-1.07, 2.39], [-1.18, 2.45], [-1.06, 2.27]].forEach(([x, z], i) => box(.10 + i * .01, .07, .08, mat("#1f1e1c", { map: textures.wood({ photo: "bark", base: "#1f1e1c", dark: "#111010", light: "#383634", rx: 1, ry: 1 }), roughness: .9 }), x, .32, z, { ry: i * .7 }));
  const flames = [];
  [[-1.26, 2.30, .085], [-1.06, 2.32, .075], [-1.14, 2.46, .07]].forEach(([x, z, s], i) => {
    const f = cyl(0, s, s * 2.2, 6, basic(i === 1 ? "#ffd27a" : "#ff9a45", { transparent: true, opacity: .86, depthWrite: false }), x, .44 + s * .5, z);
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
    const sp = sphere(.06, basic("#f6f4ee", { transparent: true, opacity: .16, depthWrite: false }), -.74, 1.0, 2.3, { seg: 8 });
    sp.userData.ph = i / 5;
    steam.push(sp);
  }
  /* floor cushions and tansu chest */
  rbox(.60, .085, .60, .05, indigo, -2.15, .2025, 2.35, { ry: .08 });
  rbox(.60, .085, .60, .05, ochre, -.15, .2025, 2.35, { ry: -.06 });
  rbox(.60, .085, .60, .05, slate, -1.15, .2025, 3.35, { ry: .04 });
  box(.46, 1.02, 1.45, darkWood, -1.95, .67, 3.78, { ry: PI / 2 });
  box(.50, .06, 1.50, midWood, -1.95, 1.20, 3.78, { ry: PI / 2 });
  [0.48, 0.76, 1.04].forEach(y => {
    box(.58, .22, .025, midWood, -1.95, y, 3.535);
    box(.12, .025, .03, darkWood, -1.95, y, 3.515);
  });
  cyl(.16, .19, .34, 12, ceramic, -2.72, .33, 1.05);
  [[-2.72, .62, 1.05, .9, .2], [-2.66, .64, .98, .7, -.35], [-2.78, .60, 1.10, .8, .5]].forEach(([x, y, z, sc, rz]) => cyl(.012, .032, sc * .72, 6, barkMat, x, y + sc * .18, z, { rz }));
  plane(.62, .34, basic("#ffffff", { map: scrollSmallTex }), -1.15, 1.82, .275, { ry: 0 });
  box(.78, .05, .05, darkWood, -1.15, 2.01, .26);
  /* firewood stack beside the hearth */
  for (let i = 0; i < 6; i++) {
    cyl(.055, .065, .62, 8, barkMat, -2.02 + (i % 3) * .13, .23 + Math.floor(i / 3) * .12, 1.42, { rx: PI / 2, cast: false });
  }

  /* ---------- renewed kitchen ---------- */
  box(4.55, .82, .64, darkWood, -2.05, .57, -3.42);
  box(4.68, .065, .70, worktopMat, -2.05, 1.01, -3.42);
  /* sink: rim bars around a recessed basin */
  box(.66, .04, .06, metal, -3.1, 1.06, -3.62);
  box(.66, .04, .06, metal, -3.1, 1.06, -3.22);
  box(.06, .04, .34, metal, -3.40, 1.06, -3.42);
  box(.06, .04, .34, metal, -2.80, 1.06, -3.42);
  box(.54, .012, .34, mat("#5a6062", { map: textures.stone({ photo: "metal", base: "#5a6062", dark: "#3f4547", light: "#7a8183", rx: 1, ry: 1 }), roughness: .28, metalness: .65 }), -3.1, 1.048, -3.42);
  cyl(.026, .03, .34, 10, metal, -3.1, 1.24, -3.64);
  box(.24, .025, .03, metal, -3.0, 1.305, -3.64, { rz: -.32 });
  box(.58, .05, .46, mat("#3a3c3d", { map: textures.stone({ photo: "metal", base: "#3a3c3d", dark: "#262829", light: "#55585a", rx: 2, ry: 1 }), roughness: .45, metalness: .4 }), -2.35, 1.055, -3.42);
  [-2.52, -2.18].forEach(x => cyl(.105, .105, .035, 14, iron, x, 1.09, -3.42));
  /* pot and kettle on the burners */
  box(.26, .16, .22, metal, -2.52, 1.19, -3.42);
  cyl(.12, .13, .03, 14, metal, -2.52, 1.285, -3.42);
  cyl(.025, .03, .035, 10, darkWood, -2.52, 1.315, -3.42);
  sphere(.11, iron, -2.18, 1.19, -3.42, { sy: .8, seg: 12 });
  cyl(.02, .025, .16, 8, iron, -2.08, 1.23, -3.42, { rz: -.9 });
  /* range hood and duct over the cooktop */
  box(.72, .10, .46, metal, -2.35, 2.02, -3.42);
  box(.22, .76, .22, metal, -2.35, 2.45, -3.62);
  /* tiled backsplash beside and below the window */
  box(1.05, .56, .02, bathTile, -2.475, 1.32, -3.82);
  box(1.40, .22, .02, bathTile, -1.25, 1.15, -3.82);
  box(2.9, .055, .26, midWood, -2.25, 1.78, -3.70);
  [[-3.35, .17, "#b7c6bd"], [-3.0, .13, "#d6c59a"], [-2.65, .15, "#9fb2b5"], [-1.35, .14, "#b7c6bd"], [-1.02, .18, "#c3a678"], [-0.7, .12, "#9fb2b5"]].forEach(([x, h, c]) => cyl(.065, .075, h, 10, mat(c, { map: textures.plaster({ base: c, rx: 1, ry: 1 }), roughness: .4 }), x, 1.81 + h / 2, -3.68));
  /* cabinet doors and handles */
  [-3.82, -2.91, -2.00, -1.09, -0.18].forEach((x, i) => {
    box(.86, .70, .025, midWood, x, .57, -3.085);
    box(.16, .025, .03, metal, x + (i % 2 ? -.28 : .28), .84, -3.065);
  });
  box(.55, 1.85, .62, mat("#e8e5dc", { map: textures.plaster({ base: "#e8e5dc", rx: 1, ry: 1 }), roughness: .55 }), -5.0, 1.08, -3.4);
  box(.04, 1.55, .58, mat("#d2cfc6", { map: textures.plaster({ base: "#d2cfc6", rx: 1, ry: 1 }), roughness: .5 }), -4.71, 1.08, -3.4);
  box(.62, .05, .1, metal, -4.96, 1.15, -3.07);
  /* small wooden table for two near the kitchen light */
  rbox(1.20, .06, .72, .025, midWood, -1.25, .78, -1.6);
  [[-1.78, -1.9], [-0.72, -1.9], [-1.78, -1.3], [-0.72, -1.3]].forEach(([x, z]) => rbox(.07, .62, .07, .012, darkWood, x, .47, z));
  box(1.04, .07, .04, darkWood, -1.25, .71, -1.92);
  box(1.04, .07, .04, darkWood, -1.25, .71, -1.28);
  box(.04, .07, .56, darkWood, -1.79, .71, -1.6);
  box(.04, .07, .56, darkWood, -0.71, .71, -1.6);
  cyl(.085, .10, .07, 12, ceramic, -1.05, .845, -1.55);
  cyl(.04, .045, .06, 10, ceramic, -1.42, .84, -1.62);
  cyl(.035, .04, .05, 10, ceramic, -1.50, .835, -1.48);
  cyl(.04, .04, .83, 8, darkWood, -1.25, 2.415, -1.6);
  cyl(.05, .24, .24, 14, paperMat, -1.25, 2.05, -1.6);
  rbox(.44, .07, .44, .04, ochre, -2.35, .195, -1.65);
  rbox(.44, .07, .44, .04, indigo, -.2, .195, -1.65);

  /* ---------- tatami room ---------- */
  rbox(1.42, .07, .82, .025, darkWood, 2.95, .49, 2.15);
  [[2.35, 1.85], [3.55, 1.85], [2.35, 2.45], [3.55, 2.45]].forEach(([x, z]) => rbox(.07, .36, .07, .012, darkWood, x, .342, z));
  cyl(.09, .10, .11, 12, iron, 2.95, .58, 2.12);
  cyl(.04, .045, .07, 12, ceramic, 2.58, .56, 2.05);
  cyl(.04, .045, .07, 12, ceramic, 3.24, .56, 2.25);
  rbox(.56, .085, .56, .04, indigo, 2.95, .2045, 3.38, { ry: .10 });
  rbox(.56, .085, .56, .04, ochre, 2.95, .2045, .95, { ry: -.08 });
  rbox(.52, .085, .52, .04, slate, 4.35, .2045, 2.15, { ry: .06 });
  /* alcove: scroll, low stand, branch vase */
  box(1.50, .13, .30, darkWood, 4.42, .225, .55);
  box(1.50, .045, .36, midWood, 4.42, .305, .55);
  plane(.56, 1.05, basic("#ffffff", { map: scrollTex }), 4.42, 1.56, .445);
  box(.62, .035, .035, darkWood, 4.42, 2.10, .445);
  box(.62, .035, .035, darkWood, 4.42, 1.02, .445);
  cyl(.012, .015, .62, 6, barkMat, 4.42, 1.58, .465, { rz: .05 });
  cyl(.012, .015, .28, 6, barkMat, 4.30, 1.52, .465, { rz: -.7 });
  cyl(.07, .095, .22, 12, ceramic, 4.42, .435, .56);
  [[4.42, .58, .56, .85, .06], [4.36, .60, .56, .64, -.38], [4.48, .58, .56, .58, .42]].forEach(([x, y, z, len, rz]) => cyl(.008, .018, len, 6, barkMat, x, y + len * .35, z, { rz }));
  sphere(.085, leafMaple, 4.42, 1.15, .56, { sy: .8, seg: 8, cast: false });
  box(.52, .68, .42, darkWood, 4.95, .50, 3.55, { ry: 0 });
  [0.34, 0.52, 0.70].forEach(y => {
    box(.025, .15, .36, midWood, 4.68, y, 3.55);
    box(.03, .025, .10, darkWood, 4.66, y, 3.55);
  });
  rbox(.80, .045, .40, .02, midWood, 1.35, .50, .72);
  [[1.05, .62], [1.65, .62], [1.05, .86], [1.65, .86]].forEach(([x, z]) => rbox(.06, .315, .06, .01, darkWood, x, .32, z));

  /* ---------- bath ---------- */
  rbox(1.36, .72, .80, .15, mat("#c8b28c", { map: textures.wood({ photo: "wood", base: "#c8b28c", dark: "#a48f6c", light: "#ddc8a4", planks: 5, rx: 2, ry: 1 }), roughness: .58 }), 2.15, .52, -3.05);
  rbox(1.38, .045, .82, .16, iron, 2.15, .36, -3.05, { cast: false });
  rbox(1.38, .045, .82, .16, iron, 2.15, .72, -3.05, { cast: false });
  /* wooden bath lid resting on the right half of the tub */
  box(.62, .035, .66, midWood, 2.46, .905, -3.05);
  box(.04, .03, .66, darkWood, 2.30, .93, -3.05);
  box(.04, .03, .66, darkWood, 2.62, .93, -3.05);
  const bathWaterMat = mat("#cfe6e3", { map: textures.water({ base: "#7ea5a0", light: "#b8d3ce", dark: "#5d8582", rx: 2, ry: 1, seed: 14 }), roughness: .12, metalness: .15 });
  plane(1.14, .60, bathWaterMat, 2.15, .882, -3.05, { rx: -PI / 2 });
  box(.10, .10, .26, darkWood, 2.82, .98, -3.05);
  cyl(.022, .028, .24, 8, metal, 2.66, 1.05, -3.05, { rz: -.6 });
  rbox(.38, .26, .30, .02, midWood, 1.25, .291, -2.15);
  rbox(.42, .045, .34, .015, midWood, 1.25, .4435, -2.15);
  cyl(.16, .18, .20, 14, midWood, 1.25, .261, -1.62);
  [[1.20, -2.18], [1.29, -2.10]].forEach(([x, z]) => cyl(.008, .012, .06, 6, metal, x, .478, z));
  rbox(.42, .56, .045, .015, darkWood, 1.42, 1.55, -3.79);
  plane(.46, .60, glassMat, 1.42, 1.55, -3.7425, { cast: false });
  rbox(.48, .50, .40, .04, white, 1.12, .411, -3.42);
  box(.52, .05, .44, midWood, 1.12, .686, -3.42);
  cyl(.07, .08, .17, 10, ceramic, 1.12, .796, -3.42);
  /* bath mat, corner shelf and bottles */
  rbox(.62, .018, .42, .008, indigo, 1.85, .170, -1.95);
  box(.30, .04, .30, midWood, 2.95, 1.55, -3.62);
  cyl(.035, .04, .16, 10, ceramic, 2.88, 1.65, -3.60);
  cyl(.03, .035, .12, 10, ceramic, 3.02, 1.63, -3.64);
  /* small high window in bath */
  plane(.62, .42, frosted, 2.15, 2.05, -3.815);
  box(.70, .06, .10, darkWood, 2.15, 2.29, -3.80);
  box(.70, .06, .10, darkWood, 2.15, 1.81, -3.80);
  box(.06, .48, .10, darkWood, 1.81, 2.05, -3.80);
  box(.06, .48, .10, darkWood, 2.49, 2.05, -3.80);

  /* ---------- washroom ---------- */
  box(1.75, .80, .58, midWood, 4.36, .56, -3.47);
  box(1.85, .06, .64, worktopMat, 4.36, .99, -3.47);
  cyl(.24, .28, .12, 14, white, 4.36, 1.04, -3.47, { sy: .45 });
  cyl(.025, .03, .28, 8, metal, 4.36, 1.17, -3.67, { rx: .45 });
  box(.72, .94, .035, mat("#d9d7d0", { map: textures.stone({ photo: "metal", base: "#d9d7d0", dark: "#b4b2ab", light: "#f2f0e8", rx: 1, ry: 1 }), roughness: .2, metalness: .6 }), 4.36, 1.64, -3.80);
  box(.80, .05, .06, midWood, 4.36, 2.13, -3.79);
  box(.80, .05, .06, midWood, 4.36, 1.15, -3.79);
  box(.05, 1.02, .06, midWood, 3.98, 1.64, -3.79);
  box(.05, 1.02, .06, midWood, 4.74, 1.64, -3.79);
  box(.45, .34, .35, bambooMat, 4.95, .33, -2.35);
  box(.36, .24, .28, white, 4.95, .62, -2.35);
  box(.70, .05, .18, midWood, 4.25, 1.68, -3.74);
  box(.04, .16, .14, darkWood, 3.98, 1.58, -3.76);
  box(.04, .16, .14, darkWood, 4.52, 1.58, -3.76);
  cyl(.04, .045, .16, 10, ceramic, 4.12, 1.785, -3.74);
  cyl(.035, .04, .12, 10, ceramic, 4.38, 1.765, -3.74);
  cyl(.015, .015, .60, 8, metal, 5.40, 1.35, -1.6, { rx: PI / 2 });
  box(.03, .42, .34, white, 5.38, 1.16, -1.6);

  /* ---------- small animation: flames, steam, foliage, water ---------- */
  ctx.onFrame((now, time, dt) => {
    if (reduce) {
      fireLight.intensity = .90;
      return;
    }
    const t = now * .001;
    fireLight.intensity = .90;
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
        text: "A long thatched roof sits low against the Kumano forest, with a moss garden and open engawa at the home's front.",
        eye: V(0.2, 1.78, 13.2), look: V(0, 1.82, 3.0), hold: 3.4
      },
      {
        key: "Garden", title: "Moss garden and stepping stones",
        text: "Moss mounds and curved stepping stones cross the quiet front garden of the home, beside a stone lantern and clipped shrubs under the trees.",
        eye: V(-4.4, 1.68, 9.2), look: V(1.2, 1.05, 5.8), hold: 3.1, travel: 4.8,
        via: [V(-4.0, 1.72, 11.8)]
      },
      {
        key: "Hearth", title: "Irori room with a sunken hearth",
        text: "A sunken irori fills the centre of the living room, where an iron kettle hangs above the embers.",
        eye: V(-2.9, 1.56, 3.35), look: V(-1.1, 0.62, 1.85), hold: 3.1, travel: 5.0,
        via: [V(-3.5, 1.66, 6.2), V(-1.2, 1.62, 5.5), V(-1.2, 1.58, 4.3)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen facing the forest",
        text: "New cabinets, a deep sink and open shelves run along the back wall of the kitchen, with a window to the cedars.",
        eye: V(-2.6, 1.56, -0.55), look: V(0.1, 1.05, -3.45), hold: 3.1, travel: 4.5,
        via: [V(-1.3, 1.58, 2.4), V(-0.8, 1.58, 0.2), V(-1.6, 1.56, -0.4)]
      },
      {
        key: "Tatami", title: "Tatami room and a quiet alcove",
        text: "Six tatami mats frame a low table and floor cushions in the room, while a hanging scroll and vase sit in the alcove.",
        eye: V(4.4, 1.58, 3.25), look: V(1.5, 0.82, 1.55), hold: 3.2, travel: 4.8,
        via: [V(-0.8, 1.58, 0.2), V(-0.7, 1.6, 1.6), V(0.8, 1.6, 2.15), V(2.0, 1.6, 2.3)]
      },
      {
        key: "Bath", title: "Compact bath with hinoki warmth",
        text: "A deep soaking tub, pale tile and a wooden stool make the bath feel warm, clean and ready to use.",
        eye: V(1.35, 1.55, -0.85), look: V(2.15, 0.78, -3.25), hold: 3.1, travel: 5.2,
        via: [V(0.8, 1.6, 2.15), V(-0.7, 1.6, 1.6), V(-0.8, 1.58, 0.2), V(-0.5, 1.57, -1.1), V(0.8, 1.56, -1.5)]
      }
    ]
  };
};
