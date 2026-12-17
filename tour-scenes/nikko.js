/* Nikko, Tochigi — invented cedar-framed thatched farmhouse near the old road.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["nikko"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky and mountain light ---------- */
  sky("#8eb6d3", "#cbdedb", "#e8e2cd", { fog: "#d6e1da", fogNear: 26, fogFar: 112 });
  light.hemi("#d3e6f2", "#59684a", 0.52);
  const sun = light.dir("#ffe3b2", 2.05, -8, 12, 9, { tx: 0, ty: 0.8, tz: 0, size: 16, map: 1024 });

  /* ---------- materials ---------- */
  const extPlaster = mat("#ece4d2", { map: textures.plaster({ base: "#ece4d2", rx: 2, ry: 1, seed: 12, photo: "plaster" }), roughness: .93 });
  const intPlaster = mat("#f0e9d9", { map: textures.plaster({ base: "#f0e9d9", rx: 2, ry: 1, seed: 17, photo: false }), roughness: .95 });
  const timber = mat("#513a29", { roughness: .83 });
  const timberDark = mat("#342419", { roughness: .82 });
  const cedarBoard = mat("#ffffff", { map: textures.wood({ base: "#6a4a32", dark: "#47301f", light: "#876448", planks: 5, rx: 2, ry: 1, seed: 5 }), roughness: .84 });
  const verandaWood = mat("#ffffff", { map: textures.wood({ base: "#9c7652", dark: "#76573a", light: "#b58e64", planks: 8, rx: 4, ry: 1, seed: 8 }), roughness: .78 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#8a6545", dark: "#64482f", light: "#a9805a", planks: 7, rx: 4, ry: 4, seed: 14 }), roughness: .76 });
  const ceilingWood = mat("#ffffff", { map: textures.wood({ base: "#7f5d41", dark: "#5d432d", light: "#9c7754", planks: 10, rx: 5, ry: 4, seed: 19 }), roughness: .9 });
  const thatchRoof = mat("#ffffff", { map: textures.thatch({ base: "#9c7946", dark: "#68502c", light: "#bd985e", rx: 5, ry: 3, seed: 15 }), roughness: .96 });
  const ridgeMat = mat("#5d4628", { roughness: .93 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#8f8b7f", dark: "#615d55", light: "#b1ab9e", rx: 2, ry: 2, seed: 27 }), roughness: .95 });
  const stepStone = mat("#ffffff", { map: textures.stone({ base: "#99958a", dark: "#747067", light: "#bab4a7", rx: 1, ry: 1, seed: 31 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#617b4b", dark: "#415b35", light: "#829b66", rx: 20, ry: 20, seed: 6 }), roughness: .98 });
  const roadMat = mat("#ffffff", { map: textures.gravel({ base: "#a59c8a", dark: "#7f7869", light: "#c2b9a6", rx: 8, ry: 2, seed: 9 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b7ae9d", dark: "#8f8878", light: "#d2cbbb", rx: 3, ry: 3, seed: 4 }), roughness: .96 });
  const domaMat = mat("#ffffff", { map: textures.gravel({ base: "#8c806b", dark: "#6b604f", light: "#a69a82", rx: 3, ry: 3, seed: 21 }), roughness: .97 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#a8a071", dark: "#6c6845", rx: 2, ry: 2, seed: 23 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6efdd", frame: "#4f3828" }), roughness: .92, emissive: "#ffedc9", emissiveIntensity: .14, side: "double" });
  const shojiSmall = mat("#ffffff", { map: textures.shoji({ cols: 2, rows: 3, paper: "#f1ebde", frame: "#4f3828" }), roughness: .92, emissive: "#ffedc9", emissiveIntensity: .08, side: "double" });
  const glassMat = basic("#cfe3e6", { transparent: true, opacity: .16, depthWrite: false, side: "double", fog: false });
  const frostedDoor = basic("#e8e2d2", { transparent: true, opacity: .72, depthWrite: false, side: "double" });
  const tileTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#ddd6c6"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b3aa97"; g.lineWidth = 1.4;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? "rgba(90,76,54,.08)" : "rgba(255,252,240,.09)"; g.fillRect((i * 17) % w, (i * 29) % h, 2, 2); }
  }, { rx: 4, ry: 3 });
  const bathTileTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#e6ded0"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#bfb5a4"; g.lineWidth = 1.2;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,248,.12)"; g.fillRect(2, 2, 12, 3);
  }, { rx: 2, ry: 2 });
  const kitchenFloorMat = mat("#ffffff", { map: tileTex, roughness: .8 });
  const bathTileMat = mat("#ffffff", { map: bathTileTex, roughness: .58 });
  const bathFloorMat = mat("#ffffff", { map: bathTileTex, roughness: .72 });
  const iron = mat("#2e3234", { roughness: .44, metalness: .6 });
  const steel = mat("#b4bbbd", { roughness: .32, metalness: .65 });
  const ceramic = mat("#e6e0d3", { roughness: .42 });
  const ceramicDark = mat("#45544d", { roughness: .4 });
  const white = mat("#f1eee6", { roughness: .55 });
  const indigo = mat("#34465f", { map: textures.fabric({ base: "#34465f", dark: "#243144", light: "#4c607b", rx: 2, ry: 2, seed: 11, photo: false }), roughness: .94 });
  const rust = mat("#a55e3e", { map: textures.fabric({ base: "#a55e3e", dark: "#7d4329", light: "#bf7a59", rx: 2, ry: 2, seed: 13, photo: false }), roughness: .94 });
  const towel = mat("#d9d2c2", { map: textures.fabric({ base: "#d9d2c2", dark: "#b8af9d", light: "#ebe4d5", rx: 1, ry: 2, seed: 16, photo: false }), roughness: .96 });
  const ash = mat("#c2bbac", { roughness: .98 });
  const fireMat = basic("#ffb347", { transparent: true, opacity: .82 });
  const emberMat = mat("#5a321d", { emissive: "#ff6a1c", emissiveIntensity: .5, roughness: .9 });
  const paperLamp = mat("#fff0cf", { emissive: "#ffd89a", emissiveIntensity: .42, roughness: .9, side: "double" });
  const lanternGlow = basic("#ffd98a");
  const trunkMat = mat("#4c3a2c", { roughness: .92 });
  const treeMats = [mat("#3c5f46", { roughness: .95, flat: true }), mat("#466b4e", { roughness: .95, flat: true }), mat("#34543f", { roughness: .95, flat: true })];
  const hillMat = mat("#7890a0", { roughness: .96 });
  const hillMat2 = mat("#6b8494", { roughness: .96 });
  const mapleMats = [mat("#b4532a", { roughness: .92, flat: true }), mat("#c9752f", { roughness: .92, flat: true }), mat("#9c3f24", { roughness: .92, flat: true })];
  const shrubMats = [mat("#4c7046", { roughness: .95, flat: true }), mat("#5b804f", { roughness: .95, flat: true }), mat("#3f5f3e", { roughness: .95, flat: true })];

  /* ---------- helpers ---------- */
  const sway = [];
  function cedar(x, z, h, tone, r) {
    const t = treeMats[tone % 3], rad = r || h * .19;
    cyl(.13, .22, h * .52, 7, trunkMat, x, h * .26 - .03, z, { cast: false, receive: false });
    for (let k = 0; k < 5; k++) {
      const rr = rad * (1 - k * .16), ch = h * (.24 - k * .024), yy = h * (.40 + k * .128);
      cyl(.02, rr, ch, 9, t, x + (k % 2 ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.01, rad * .2, h * .16, 8, t, x, h * .93, z, { cast: false, receive: false });
  }
  function shrub(x, z, s, tone) {
    sphere(s, shrubMats[tone % 3], x, s * .62, z, { sx: 1.18, sy: .9, sz: 1.0, seg: 10, cast: false, receive: false });
    sphere(s * .65, shrubMats[(tone + 1) % 3], x + s * .62, s * .48, z + s * .35, { sy: .82, seg: 9, cast: false, receive: false });
  }
  function artTexture(kind) {
    return tex(96, 144, (g, w, h) => {
      g.fillStyle = "#efe7d5"; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(180,165,135,.22)"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "#3e3a32"; g.lineWidth = 2.2; g.lineCap = "round";
      if (kind === 0) {
        g.beginPath(); g.moveTo(8, h * .8); g.lineTo(w * .32, h * .45); g.lineTo(w * .48, h * .62); g.lineTo(w * .7, h * .3); g.lineTo(w - 8, h * .72); g.stroke();
        g.fillStyle = "rgba(52,48,40,.55)"; g.beginPath(); g.moveTo(w * .7, h * .3); g.lineTo(w * .58, h * .56); g.lineTo(w * .8, h * .62); g.closePath(); g.fill();
        g.fillStyle = "rgba(60,56,46,.28)"; g.fillRect(12, h * .82, w - 24, 3);
      } else {
        g.beginPath(); g.moveTo(w * .5, h * .2); g.quadraticCurveTo(w * .28, h * .46, w * .36, h * .7); g.moveTo(w * .5, h * .24); g.quadraticCurveTo(w * .7, h * .42, w * .66, h * .66); g.stroke();
        g.fillStyle = "rgba(48,44,36,.55)";
        for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(w * (.32 + (i * 37 % 36) / 100), h * (.36 + (i * 23 % 32) / 100), 3.5 + (i % 3), 0, 7); g.fill(); }
      }
      g.fillStyle = "#8a3a2a"; g.fillRect(w - 22, h - 34, 9, 12);
    }, { wrap: false });
  }

  /* ---------- valley, road, garden and forest ---------- */
  plane(96, 96, grassMat, 0, -0.035, 0, { rx: -M / 2 });
  sphere(22, hillMat2, -24, -1.5, -44, { sx: 1.4, sy: .55, sz: 1.0, seg: 18, cast: false, receive: false });
  sphere(25, hillMat, -4, -1.5, -52, { sx: 1.35, sy: .5, sz: 1.0, seg: 18, cast: false, receive: false });
  sphere(23, hillMat2, 24, -2, -46, { sx: 1.3, sy: .52, sz: 1.0, seg: 18, cast: false, receive: false });
  /* the old road runs across the front of the garden */
  box(72, .06, 3.8, roadMat, 0, -.005, 10.55, { receive: true, cast: false });
  box(72, .025, .32, mat("#8d8474", { roughness: .96 }), 0, .032, 9.82, { cast: false });
  box(72, .025, .32, mat("#8d8474", { roughness: .96 }), 0, .032, 11.28, { cast: false });
  box(72, .09, .26, stoneMat, 0, .015, 8.58, { cast: false });
  box(72, .09, .26, stoneMat, 0, .015, 12.52, { cast: false });
  /* low stone garden wall with a gate opening */
  box(5.55, .52, .34, stoneMat, -7.22, .23, 8.35, { receive: true });
  box(5.75, .07, .44, mat("#a9a498", { roughness: .92 }), -7.22, .52, 8.35, { cast: false });
  box(15.2, .52, .34, stoneMat, 4.55, .23, 8.35, { receive: true });
  box(15.4, .07, .44, mat("#a9a498", { roughness: .92 }), 4.55, .52, 8.35, { cast: false });
  /* wooden garden gate */
  box(.17, 2.05, .17, timber, -4.42, 1.0, 8.35);
  box(.17, 2.05, .17, timber, -2.84, 1.0, 8.35);
  box(2.0, .17, .2, timber, -3.63, 2.02, 8.35);
  box(2.4, .09, .62, mat("#4d483e", { roughness: .86 }), -3.63, 2.15, 8.35, { rx: .12 });
  box(2.3, .07, .16, timberDark, -3.63, 2.24, 8.35);
  const gateLeaf = mat("#ffffff", { map: textures.wood({ base: "#6f5237", dark: "#4e3825", light: "#89694a", planks: 4, rx: 1, ry: 2, seed: 26 }), roughness: .84 });
  [-4.30, -2.96].forEach((gx, gi) => {
    box(.06, 1.55, .66, gateLeaf, gx, .88, 7.97);
    box(.08, .07, .7, timberDark, gx, .62, 7.97);
    box(.08, .07, .7, timberDark, gx, 1.42, 7.97);
    box(.07, .06, .66, timberDark, gx, 1.16, 7.97);
    box(.06, .16, .05, iron, gx + (gi ? -.045 : .045), 1.0, 7.66);
  });
  /* stepping-stone path from the road to the entry */
  [[-3.62, 4.86, .04], [-3.55, 5.45, -.07], [-3.7, 6.05, .05], [-3.56, 6.66, -.04], [-3.67, 7.27, .06], [-3.58, 7.88, -.05], [-3.63, 8.48, .03], [-3.6, 9.12, -.06], [-3.66, 9.74, .04], [-3.58, 10.32, -.03]].forEach(([x, z, ry], i) => {
    rbox(.68 + (i % 3) * .07, .055, .44 + (i % 2) * .04, .1, stepStone, x, .015, z, { ry, cast: false, receive: true });
  });
  /* stone lantern in the garden */
  rbox(.52, .16, .52, .06, stoneMat, 1.5, .07, 6.45);
  cyl(.12, .17, .82, 8, stoneMat, 1.5, .55, 6.45);
  rbox(.42, .08, .42, .04, stoneMat, 1.5, .99, 6.45);
  rbox(.3, .3, .3, .04, stoneMat, 1.5, 1.18, 6.45);
  box(.02, .16, .16, lanternGlow, 1.66, 1.18, 6.45, { cast: false });
  box(.02, .16, .16, lanternGlow, 1.34, 1.18, 6.45, { cast: false });
  box(.16, .16, .02, lanternGlow, 1.5, 1.18, 6.61, { cast: false });
  box(.16, .16, .02, lanternGlow, 1.5, 1.18, 6.29, { cast: false });
  cyl(.05, .42, .22, 4, stoneMat, 1.5, 1.44, 6.45, { ry: M / 4 });
  sphere(.065, stoneMat, 1.5, 1.58, 6.45);
  /* garden rocks, ferns and clipped shrubs */
  [[-0.9, 5.4, .42], [3.2, 6.4, .55], [-5.8, 6.6, .48], [4.4, 5.1, .32], [-1.7, 7.6, .35]].forEach(([x, z, r], i) => {
    sphere(r, stoneMat, x, r * .5, z, { sx: 1.3, sy: .62, sz: .92, seg: 9, ry: i * 1.3, cast: false });
  });
  [[-1.2, 6.35, .5, 0], [-.4, 7.35, .62, 1], [-5.5, 5.2, .55, 2], [-5.9, 7.5, .48, 0], [2.5, 5.15, .46, 1], [4.35, 7.45, .58, 2], [5.4, 6.3, .52, 0], [.25, 5.15, .42, 2], [-2.1, 6.2, .36, 1]].forEach(([x, z, s, t], i) => shrub(x, z, s, t));
  /* red maple by the garden path */
  cyl(.11, .17, 2.2, 8, trunkMat, 3.1, 1.08, 7.1, { cast: false });
  [[.7, .6, -.5, 1.0], [-.6, .75, .3, .9], [.25, 1.0, .45, .85]].forEach(([dx, dy, rz, s], i) => cyl(.035, .06, 1.25 * s, 6, trunkMat, 3.1 + dx * .5, 2.0 + dy * .35, 7.1 + rz * .3, { rz: rz + (i - 1) * .25, ry: i * 1.8, cast: false }));
  [[3.0, 2.95, 7.15, .92, 0], [3.85, 3.1, 6.85, .82, 1], [2.45, 3.15, 6.65, .72, 2], [3.35, 3.45, 7.35, .78, 1], [2.85, 3.55, 6.5, .62, 0], [3.95, 2.75, 7.55, .64, 2], [3.2, 3.75, 6.95, .58, 0]].forEach(([x, y, z, s, t]) => {
    const m = sphere(s, mapleMats[t], x, y, z, { sx: 1.12, sy: .7, sz: 1.0, seg: 10, cast: false, receive: false });
    sway.push({ m, x, y, z, ph: x * 1.7 + z * .8, amp: .035 });
  });
  /* cedar forest around the valley */
  [[-13, -7, 12.5, 0], [-10.2, -9.5, 14, 1], [-7.2, -6.2, 11, 2], [-4.4, -9.8, 13.5, 0], [-1.2, -7.1, 12, 1], [1.9, -10.4, 14.5, 2], [4.8, -7.2, 12.5, 0], [8.1, -9.6, 13.8, 1], [11.4, -6.8, 11.5, 2], [14.5, -9.2, 13, 0],
   [-15.5, 1.5, 11.5, 1], [-12.2, 3.2, 10, 2], [12.6, 2.6, 11.5, 0], [15.2, 5.3, 12.5, 1], [-9.2, 12.4, 10.5, 2], [10.8, 13.1, 11.5, 0], [17.2, -3.5, 12, 1], [-17.4, -4.2, 12.5, 2]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  /* neighbour storehouse on the left and a small wood shed on the right */
  box(3.2, 2.8, 4.6, mat("#e5decd", { map: textures.plaster({ base: "#e5decd", rx: 2, ry: 1, seed: 33, photo: false }), roughness: .94 }), -9.4, 1.4, 1.6);
  box(3.75, .16, 2.75, mat("#4f5560", { map: textures.tile({ base: "#4f5560", dark: "#31363f", light: "#7a838d", rx: 4, ry: 2, photo: false }), roughness: .82 }), -9.4, 2.95, 2.87, { rx: .3 });
  box(3.75, .16, 2.75, mat("#4f5560", { map: textures.tile({ base: "#4f5560", dark: "#31363f", light: "#7a838d", rx: 4, ry: 2, photo: false }), roughness: .82 }), -9.4, 2.95, .33, { rx: -.3 });
  box(1.4, 2.0, .08, cedarBoard, -9.4, 1.05, 3.92);
  box(1.56, .12, .14, timberDark, -9.4, 2.1, 3.94);
  [[7.9, 2.4, 0], [9.6, 2.4, 0], [7.9, 2.4, 2.1], [9.6, 2.4, 2.1]].forEach(([x, y, z]) => box(.12, 2.5, .12, timber, x, 1.25, z));
  box(2.3, .14, 2.8, mat("#7d6b4e", { map: textures.thatch({ base: "#7d6b4e", dark: "#5b4b35", light: "#9a8562", rx: 2, ry: 2, seed: 37 }), roughness: .95 }), 8.75, 2.5, 1.05, { rx: .13 });
  for (let i = 0; i < 8; i++) {
    cyl(.075, .075, .68, 7, cedarBoard, 7.65 + (i % 4) * .18, .1 + Math.floor(i / 4) * .15, 1.1 + (i % 3) * .1, { rx: M / 2, cast: false });
  }

  /* ---------- house floor plates ---------- */
  box(10, .1, 7.4, floorWood, 0, -.03, -0.1, { receive: true });
  box(2.45, .06, 4.15, domaMat, -3.63, -.015, 1.42, { receive: true, cast: false });
  box(1.18, .05, .5, stepStone, -3.63, .025, 3.24, { cast: false });
  box(.14, .1, 2.0, verandaWood, -2.36, .06, 1.3, { cast: false });
  plane(3.35, 4.0, tatamiMat, 3.17, .037, 1.45, { rx: -M / 2 });
  plane(5.65, 2.85, kitchenFloorMat, -2.02, .042, -2.2, { rx: -M / 2 });
  plane(3.8, 2.9, bathFloorMat, 3.0, .046, -2.2, { rx: -M / 2 });
  /* stone foundation and timber corner posts */
  box(10.3, .24, .26, stoneMat, 0, .04, 3.71, { cast: false });
  box(10.3, .24, .26, stoneMat, 0, .04, -3.91, { cast: false });
  box(.26, .24, 7.5, stoneMat, -5.08, .04, -0.1, { cast: false });
  box(.26, .24, 7.5, stoneMat, 5.08, .04, -0.1, { cast: false });
  [[-4.94, 3.54], [4.94, 3.54], [-4.94, -3.74], [4.94, -3.74]].forEach(([x, z]) => box(.24, 2.98, .24, timber, x, 1.49, z));
  box(.08, .68, 7.42, cedarBoard, -5.085, .36, -0.1);
  box(.08, .68, 7.42, cedarBoard, 5.085, .36, -0.1);

  /* ---------- exterior walls ---------- */
  const H = 2.95, CY = 1.475;
  /* front wall (z = 3.6): entry door, living shoji, tatami shoji */
  box(.65, H, .16, extPlaster, -4.675, CY, 3.6);
  box(1.45, .65, .16, extPlaster, -3.625, 2.625, 3.6);
  box(.12, 2.35, .21, timber, -4.38, 1.17, 3.6);
  box(.12, 2.35, .21, timber, -2.88, 1.17, 3.6);
  box(1.7, .14, .24, timber, -3.63, 2.29, 3.6);
  box(.72, 2.12, .06, mat("#ffffff", { map: textures.wood({ base: "#63462f", dark: "#45301f", light: "#7d5c41", planks: 4, rx: 1, ry: 1, seed: 41 }), roughness: .82 }), -3.96, 1.08, 3.63);
  box(.05, 2.0, .07, timberDark, -3.96, 1.08, 3.66, { cast: false });
  box(.62, .06, .07, timberDark, -3.96, 1.12, 3.66, { cast: false });
  box(1.15, H, .16, extPlaster, -2.325, CY, 3.6);
  box(2.4, .55, .16, extPlaster, -0.55, .275, 3.6);
  box(2.4, .6, .16, extPlaster, -0.55, 2.65, 3.6);
  box(2.3, .08, .2, timber, -0.55, .57, 3.64);
  box(2.3, .1, .22, timber, -0.55, 2.35, 3.64);
  box(.09, 1.55, .2, timber, -1.72, 1.56, 3.64);
  box(.09, 1.55, .2, timber, 0.62, 1.56, 3.64);
  box(.07, 1.8, .1, timber, -0.55, 1.45, 3.56);
  box(2.32, .06, .12, timber, -0.55, 1.32, 3.56);
  plane(2.28, 1.72, shojiMat, -0.55, 1.45, 3.54);
  box(1.2, H, .16, extPlaster, 1.25, CY, 3.6);
  box(2.1, .68, .16, extPlaster, 2.9, .34, 3.6);
  box(2.1, .57, .16, extPlaster, 2.9, 2.665, 3.6);
  box(2.0, .08, .2, timber, 2.9, .7, 3.64);
  box(2.0, .1, .22, timber, 2.9, 2.38, 3.64);
  box(.09, 1.66, .2, timber, 1.88, 1.54, 3.64);
  box(.09, 1.66, .2, timber, 3.92, 1.54, 3.64);
  box(.07, 1.62, .1, timber, 2.9, 1.52, 3.56);
  box(2.02, .06, .12, timber, 2.9, 1.26, 3.56);
  plane(1.98, 1.58, shojiMat, 2.9, 1.48, 3.54);
  box(1.05, H, .16, extPlaster, 4.475, CY, 3.6);

  /* back wall (z = -3.8): kitchen window and small bath window */
  box(1.35, H, .16, extPlaster, -4.325, CY, -3.8);
  box(1.8, .95, .16, extPlaster, -2.75, .475, -3.8);
  box(1.8, .5, .16, extPlaster, -2.75, 2.7, -3.8);
  box(.1, 1.55, .2, timber, -3.68, 1.68, -3.76);
  box(.1, 1.55, .2, timber, -1.82, 1.68, -3.76);
  box(1.96, .09, .22, timber, -2.75, .94, -3.76);
  box(1.96, .1, .22, timber, -2.75, 2.46, -3.76);
  box(.055, 1.44, .12, timber, -3.1, 1.7, -3.74);
  box(.055, 1.44, .12, timber, -2.4, 1.7, -3.74);
  plane(1.72, 1.42, glassMat, -2.75, 1.7, -3.73, { cast: false });
  box(4.0, H, .16, extPlaster, 0.15, CY, -3.8);
  box(1.4, 1.45, .16, extPlaster, 2.85, .725, -3.8);
  box(1.4, .5, .16, extPlaster, 2.85, 2.7, -3.8);
  box(.1, 1.0, .2, timber, 2.13, 1.95, -3.76);
  box(.1, 1.0, .2, timber, 3.57, 1.95, -3.76);
  box(1.56, .09, .22, timber, 2.85, 1.42, -3.76);
  box(1.56, .1, .22, timber, 2.85, 2.47, -3.76);
  plane(1.32, .92, shojiSmall, 2.85, 1.95, -3.72, { ry: M });
  box(1.45, H, .16, extPlaster, 4.275, CY, -3.8);
  /* side walls */
  box(.16, H, 7.4, extPlaster, -5, CY, -0.1);
  box(.16, H, 7.4, extPlaster, 5, CY, -0.1);
  /* top plates */
  box(10.2, .2, .26, timber, 0, 2.96, 3.6);
  box(10.2, .2, .26, timber, 0, 2.96, -3.8);
  box(.24, .18, 7.55, timber, -5, 2.95, -0.1);
  box(.24, .18, 7.55, timber, 5, 2.95, -0.1);
  /* dark sliding entry door panel and noren curtain */
  const norenPanels = [];
  [-3.9, -3.38].forEach((x, i) => {
    const nl = box(.47, .5, .035, indigo, x, 2.02, 3.57, { cast: false });
    norenPanels.push({ m: nl, ph: i * 1.4 + .3 });
    box(.05, .08, .045, white, x, 2.02, 3.59, { cast: false });
  });
  cyl(.015, .015, 1.42, 6, timberDark, -3.63, 2.29, 3.55, { rz: M / 2, cast: false });

  /* ---------- roof, gables and deep eaves ---------- */
  box(11.5, .42, 5.65, thatchRoof, 0, 4.05, 2.30, { rx: .575 });
  box(11.5, .42, 5.65, thatchRoof, 0, 4.05, -2.50, { rx: -.575 });
  box(11.7, .26, .58, ridgeMat, 0, 5.82, -0.1);
  box(11.6, .12, .32, mat("#6f5631", { roughness: .95 }), 0, 5.99, -0.1);
  [-4.6, -2.3, 0, 2.3, 4.6].forEach(x => box(.18, .11, 1.05, timberDark, x, 5.9, -0.1, { cast: false }));
  const gableMat = mat("#eae2d0", { map: textures.plaster({ base: "#eae2d0", rx: 1, ry: 1, seed: 22, photo: false }), roughness: .94, side: "double" });
  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 2.95); gShape.lineTo(3.8, 2.95); gShape.lineTo(0.1, 5.52); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-5.02, 5.02].forEach(x => {
    const gm = new T.Mesh(gGeo, gableMat);
    gm.rotation.y = M / 2;
    gm.position.x = x;
    gm.castShadow = false; gm.receiveShadow = true;
    ctx.scene.add(gm);
  });
  [-5.07, 5.07].forEach(x => {
    box(.13, .2, 7.5, timber, x, 2.97, -0.1, { cast: false });
    box(.14, 2.42, .18, timber, x, 4.26, -0.1, { cast: false });
    box(.11, 2.9, .14, timber, x, 4.1, 0.86, { rx: -0.64, cast: false });
    box(.11, 2.9, .14, timber, x, 4.1, -1.06, { rx: 0.64, cast: false });
  });
  box(11.55, .12, .18, timberDark, 0, 2.36, 4.7, { rx: .575, cast: false });
  box(11.55, .12, .18, timberDark, 0, 2.36, -4.9, { rx: -.575, cast: false });

  /* ---------- engawa veranda ---------- */
  box(5.8, .16, 1.04, verandaWood, 1.05, .06, 4.2, { receive: true });
  box(5.95, .13, .16, timber, 1.05, 2.42, 4.68, { cast: false });
  [-1.72, 1.05, 3.85].forEach(x => box(.14, 2.28, .14, timber, x, 1.28, 4.68));
  box(1.85, .07, .1, timber, 2.95, .66, 4.68);
  for (let i = 0; i < 5; i++) box(.055, .5, .055, timber, 2.12 + i * .41, .4, 4.68, { cast: false });
  rbox(.95, .1, .52, .06, stepStone, -0.7, .05, 4.95);
  rbox(.23, .06, .38, .025, mat("#b56a45", { roughness: .85 }), -2.15, .05, 4.35);
  rbox(.23, .06, .38, .025, mat("#b56a45", { roughness: .85 }), -2.15, .05, 4.06);

  /* ---------- interior partitions, ceiling and beams ---------- */
  box(9.85, .12, 7.2, ceilingWood, 0, 3.01, -0.1);
  [-2.2, 0.0, 2.2].forEach(z => box(9.75, .18, .16, timberDark, 0, 2.85, z, { cast: false }));
  box(.18, .2, 7.0, timberDark, -0.4, 2.83, -0.1, { cast: false });
  /* doma / living room wall at x = -2.3 with a wide opening */
  box(.12, 2.85, 1.0, intPlaster, -2.3, 1.42, -0.18);
  box(.12, 2.85, 1.2, intPlaster, -2.3, 1.42, 2.9);
  box(.12, .45, 1.98, intPlaster, -2.3, 2.665, 1.31);
  box(.16, 2.45, .16, timber, -2.3, 1.22, 0.32);
  box(.16, 2.45, .16, timber, -2.3, 1.22, 2.3);
  box(.18, .13, 2.16, timber, -2.3, 2.42, 1.31, { cast: false });
  /* living / tatami wall at x = 1.4 with sliding shoji opening */
  box(.12, 2.82, .8, intPlaster, 1.4, 1.45, 0.0);
  box(.12, .4, 1.8, intPlaster, 1.4, 2.72, 1.3);
  box(.18, .13, 1.9, timber, 1.4, 2.48, 1.3, { cast: false });
  box(.16, 2.5, .16, timber, 1.4, 1.25, 0.4);
  box(.16, 2.5, .16, timber, 1.4, 1.25, 2.2);
  box(.06, 2.25, .85, shojiMat, 1.43, 1.16, 0.82);
  box(.12, 2.82, 1.1, intPlaster, 1.4, 1.45, 2.75);
  /* kitchen / bath partition at x = 0.95 */
  box(.12, 2.85, 2.95, intPlaster, 0.95, 1.42, -2.175);
  box(.16, 2.9, .16, timber, 0.95, 1.45, -3.7);
  box(.16, 2.9, .16, timber, 0.95, 1.45, -0.68);
  /* back partition at z = -0.68: kitchen doorway and bath doorway */
  box(3.3, 2.85, .12, intPlaster, -3.25, 1.42, -0.68);
  box(1.3, 2.85, .12, intPlaster, 0.75, 1.42, -0.68);
  box(1.7, .45, .12, intPlaster, -0.75, 2.665, -0.68);
  box(.16, 2.45, .16, timber, -1.6, 1.22, -0.68);
  box(.16, 2.45, .16, timber, 0.1, 1.22, -0.68);
  box(1.88, .13, .18, timber, -0.75, 2.42, -0.68, { cast: false });
  box(.45, 2.85, .12, intPlaster, 1.625, 1.42, -0.68);
  box(.85, .65, .12, intPlaster, 2.275, 2.575, -0.68);
  box(2.2, 2.85, .12, intPlaster, 3.8, 1.42, -0.68);
  box(.12, 2.25, .16, timber, 1.84, 1.12, -0.68);
  box(.12, 2.25, .16, timber, 2.71, 1.12, -0.68);
  box(.99, .12, .18, timber, 2.275, 2.2, -0.68, { cast: false });
  box(.64, 2.06, .05, frostedDoor, 3.02, 1.12, -0.61, { cast: false });

  /* ---------- doma entry ---------- */
  rbox(.42, .52, 1.08, .04, cedarBoard, -4.68, .27, 2.3);
  rbox(.38, .04, 1.0, .02, verandaWood, -4.68, .55, 2.3);
  rbox(.3, .15, .42, .04, mat("#8d7357", { roughness: .9 }), -4.67, .64, 2.05);
  [[-4.04, 3.0], [-3.88, 3.08]].forEach(([x, z]) => {
    rbox(.11, .035, .24, .015, mat("#7c5b39", { roughness: .8 }), x, .055, z);
    box(.022, .06, .05, mat("#a34b38", { roughness: .7 }), x, .1, z - .06, { cast: false });
  });
  cyl(.14, .16, .52, 12, mat("#59654f", { roughness: .7 }), -2.62, .28, 3.02);
  cyl(.02, .02, .86, 6, mat("#334c68", { roughness: .75 }), -2.6, .62, 3.0, { rz: .08 });
  cyl(.02, .02, .84, 6, mat("#8a4e3a", { roughness: .75 }), -2.58, .6, 3.06, { rz: -.06 });
  plane(.42, .98, mat("#ffffff", { map: artTexture(0), roughness: .9 }), -2.53, 1.65, 1.95, { ry: -M / 2 });
  /* hall step and small bench by the opening */
  rbox(.34, .36, .9, .04, cedarBoard, -4.62, .2, 0.35);

  /* ---------- irori living room ---------- */
  const rugTex = ctx.tex(96, 96, (g, w, h) => {
    g.fillStyle = "#5d4d3e"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "rgba(225,205,170,.28)" : "rgba(32,24,18,.28)"; g.fillRect(0, i * 14 + 4, w, 2.2); }
    g.strokeStyle = "rgba(215,190,150,.4)"; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8);
  }, { rx: 1, ry: 1, wrap: false });
  plane(2.65, 2.05, mat("#ffffff", { map: rugTex, roughness: .97 }), -0.42, .028, 1.32, { rx: -M / 2 });
  /* sunken irori hearth */
  box(1.2, .055, .13, timberDark, -0.4, .055, 1.88);
  box(1.2, .055, .13, timberDark, -0.4, .055, 0.82);
  box(.13, .055, 1.2, timberDark, -0.94, .055, 1.35);
  box(.13, .055, 1.2, timberDark, 0.14, .055, 1.35);
  box(.9, .028, .9, ash, -0.4, .05, 1.35, { cast: false });
  box(.94, .02, .06, stoneMat, -0.4, .07, 0.89, { cast: false });
  box(.94, .02, .06, stoneMat, -0.4, .07, 1.81, { cast: false });
  box(.06, .02, .92, stoneMat, -0.88, .07, 1.35, { cast: false });
  box(.06, .02, .92, stoneMat, 0.08, .07, 1.35, { cast: false });
  [[-0.62, 1.2], [-0.55, 1.45], [-0.25, 1.28], [-0.2, 1.52], [-0.42, 1.6]].forEach(([x, z], i) => {
    rbox(.13, .07, .1, .025, emberMat, x, .1, z, { ry: i * .8, cast: false });
  });
  const flames = [];
  [[-0.46, 1.33, .28, 0], [-0.33, 1.4, .34, 1], [-0.42, 1.23, .23, 2]].forEach(([x, z, h, i]) => {
    const fl = sphere(.075, fireMat, x, .12 + h * .35, z, { sx: .62, sy: 1.9, sz: .62, seg: 8, cast: false, receive: false });
    fl.userData.baseY = .12 + h * .35;
    flames.push({ m: fl, ph: i * 1.9 + .4 });
  });
  /* hanging kettle and pulley */
  cyl(.016, .016, 1.4, 6, timberDark, -0.4, 2.06, 1.35, { cast: false });
  box(.34, .05, .14, timber, -0.4, 1.34, 1.35, { cast: false });
  cyl(.01, .01, .26, 6, iron, -0.4, 1.2, 1.35, { cast: false });
  sphere(.17, iron, -0.4, 1.02, 1.35, { sx: 1.05, sy: .82, sz: 1.05, seg: 14 });
  cyl(.028, .045, .22, 8, iron, -0.21, 1.05, 1.4, { rz: -1.02 });
  sphere(.035, iron, -0.4, 1.17, 1.35);
  box(.18, .025, .04, iron, -0.4, 1.2, 1.35, { cast: false });
  /* steam puffs above the kettle spout */
  const steamMat = basic("#fffaf0", { transparent: true, opacity: .12, depthWrite: false });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.06 + i * .012, steamMat, -0.12, 1.25, 1.43, { sx: .85, sy: 1.1, sz: .85, seg: 8, cast: false, receive: false });
    steam.push({ m: sp, ph: i / 4 });
  }
  /* cushions around the hearth */
  rbox(.58, .08, .58, .04, indigo, -1.38, .062, 1.42, { ry: .12 });
  rbox(.58, .08, .58, .04, rust, 0.38, .062, 1.74, { ry: -.16 });
  rbox(.58, .08, .58, .04, indigo, 0.32, .062, 0.94, { ry: .08 });
  /* low tansu under the front shoji window */
  rbox(1.3, .62, .38, .03, mat("#ffffff", { map: textures.wood({ base: "#79573a", dark: "#573d28", light: "#96714f", planks: 3, rx: 1, ry: 2, seed: 47 }), roughness: .8 }), -0.55, .33, 3.36);
  box(1.34, .05, .42, timberDark, -0.55, .66, 3.36, { cast: false });
  [0.16, 0.0].forEach((dy, row) => {
    [-0.9, -0.55, -0.2].forEach((x, i) => {
      box(.3, .02, .03, timberDark, x, .42 + row * -.24, 3.16, { cast: false });
      box(.05, .015, .03, iron, x + (i % 2 ? .05 : -.05), .42 + row * -.24, 3.15, { cast: false });
    });
  });
  cyl(.085, .075, .16, 12, ceramic, -0.9, .77, 3.36);
  sphere(.06, mat("#c77d38", { roughness: .7 }), -0.9, .89, 3.36);
  /* wall art and plant by the opening */
  plane(.56, .86, mat("#ffffff", { map: artTexture(0), roughness: .9 }), 0.78, 1.7, -0.61);
  box(.62, .055, .06, timberDark, 0.78, 2.16, -0.6, { cast: false });
  box(.62, .055, .06, timberDark, 0.78, 1.24, -0.6, { cast: false });
  const fernPot = cyl(.19, .15, .36, 12, ceramicDark, -1.95, .19, 0.02);
  const fern = [];
  for (let i = 0; i < 5; i++) {
    const leaf = sphere(.2, shrubMats[i % 2], -1.95 + Math.cos(i * 1.3) * .16, .46 + (i % 3) * .11, 0.03 + Math.sin(i * 1.3) * .16, { sx: .85, sy: .5, sz: 1.55, ry: i * 1.2, seg: 8, cast: false });
    fern.push({ m: leaf, ph: i * 1.2 });
  }

  /* ---------- tatami room ---------- */
  /* low table and tea set */
  box(1.1, .075, .72, mat("#5e452f", { roughness: .64 }), 3.05, .385, 1.55);
  [[-0.44, -0.26], [0.44, -0.26], [-0.44, 0.26], [0.44, 0.26]].forEach(([dx, dz]) => box(.075, .34, .075, timberDark, 3.05 + dx, .2, 1.55 + dz));
  box(.46, .025, .3, timberDark, 3.0, .44, 1.55, { cast: false });
  cyl(.085, .1, .12, 14, ceramicDark, 3.08, .51, 1.55);
  cyl(.015, .025, .13, 8, ceramicDark, 3.21, .53, 1.58, { rz: -1.0 });
  cyl(.035, .04, .055, 10, ceramic, 2.82, .48, 1.47);
  cyl(.035, .04, .055, 10, ceramic, 2.9, .48, 1.68);
  rbox(.58, .08, .58, .04, indigo, 2.32, .085, 1.55, { ry: .06 });
  rbox(.58, .08, .58, .04, rust, 3.78, .085, 1.55, { ry: -.08 });
  rbox(.58, .08, .58, .04, indigo, 3.05, .085, 2.4, { ry: .04 });
  /* tokonoma alcove, scroll and branch vase */
  box(.52, .18, 1.72, mat("#5b412b", { roughness: .82 }), 4.62, .12, 1.18);
  box(.08, .34, 1.72, timber, 4.87, .24, 1.18, { cast: false });
  plane(.52, 1.02, mat("#ffffff", { map: artTexture(1), roughness: .9 }), 4.855, 1.56, 1.18, { ry: -M / 2 });
  box(.055, .56, .055, timberDark, 4.84, 2.17, 1.18, { cast: false });
  box(.055, .055, .66, timberDark, 4.84, 1.0, 1.18, { cast: false });
  cyl(.085, .075, .34, 12, ceramicDark, 4.6, .39, 1.2);
  cyl(.013, .018, .75, 6, trunkMat, 4.6, .78, 1.24, { rz: .26, rx: -.2, cast: false });
  cyl(.01, .014, .5, 6, trunkMat, 4.5, .95, 1.3, { rz: .62, rx: .1, cast: false });
  [[4.76, 1.16, 1.27, 0], [4.45, 1.14, 1.32, 1], [4.63, 1.34, 1.25, 2], [4.36, 1.03, 1.22, 0], [4.72, .96, 1.3, 1]].forEach(([x, y, z, t]) => sphere(.045, t === 1 ? ceramic : mapleMats[t], x, y, z, { sy: .8, seg: 8, cast: false }));
  /* tansu chest against the partition */
  rbox(.42, .82, .88, .03, mat("#ffffff", { map: textures.wood({ base: "#6f4e33", dark: "#4e3622", light: "#8b6546", planks: 3, rx: 1, ry: 2, seed: 51 }), roughness: .8 }), 1.63, .45, 2.72);
  box(.46, .05, .92, timberDark, 1.63, .88, 2.72, { cast: false });
  [0.17, 0.0, -0.17].forEach(dy => {
    box(.03, .02, .74, timberDark, 1.42, .54 + dy, 2.72, { cast: false });
    box(.03, .035, .08, iron, 1.41, .54 + dy, 2.58, { cast: false });
    box(.03, .035, .08, iron, 1.41, .54 + dy, 2.86, { cast: false });
  });
  cyl(.075, .065, .14, 10, ceramic, 1.63, .97, 2.95);

  /* ---------- kitchen ---------- */
  const cabMat = mat("#e6dfd0", { roughness: .5 });
  const cabWood = mat("#ffffff", { map: textures.wood({ base: "#c49a6a", dark: "#9c754b", light: "#dbb789", planks: 3, rx: 2, ry: 1, seed: 53 }), roughness: .62 });
  const counterMat = mat("#ffffff", { map: textures.stone({ base: "#c9c4b8", dark: "#a9a498", light: "#ded9cd", rx: 3, ry: 1, seed: 55, photo: false }), roughness: .62 });
  box(3.95, .82, .58, cabMat, -2.48, .45, -3.42);
  box(3.98, .12, .5, timberDark, -2.48, .06, -3.47, { cast: false });
  for (let i = 0; i < 5; i++) {
    const dx = -4.15 + i * .78;
    box(.72, .68, .025, cabWood, dx, .47, -3.12);
    box(.2, .022, .03, iron, dx, .72, -3.1, { cast: false });
    box(.2, .022, .03, iron, dx, .34, -3.1, { cast: false });
  }
  box(4.06, .06, .64, counterMat, -2.48, .89, -3.42, { cast: false });
  box(4.0, .55, .04, bathTileMat, -2.48, 1.2, -3.72, { cast: false });
  /* sink and faucet */
  box(.64, .025, .42, steel, -3.35, .925, -3.42, { cast: false });
  box(.5, .03, .28, mat("#6f7778", { roughness: .36, metalness: .6 }), -3.35, .94, -3.42, { cast: false });
  cyl(.02, .025, .28, 8, steel, -3.35, 1.08, -3.65);
  cyl(.018, .018, .22, 8, steel, -3.35, 1.22, -3.56, { rx: M / 2 });
  /* cooktop, pot and board */
  box(.68, .03, .44, mat("#343739", { roughness: .5 }), -1.38, .925, -3.42, { cast: false });
  cyl(.115, .115, .012, 14, iron, -1.54, .943, -3.42);
  cyl(.115, .115, .012, 14, iron, -1.22, .943, -3.42);
  cyl(.145, .16, .19, 14, iron, -1.54, 1.04, -3.42);
  cyl(.14, .145, .025, 14, steel, -1.54, 1.15, -3.42, { cast: false });
  box(.42, .028, .28, cabWood, -2.45, .935, -3.38, { ry: .12, cast: false });
  sphere(.045, mat("#d49236", { roughness: .7 }), -2.38, .985, -3.33, { seg: 8 });
  sphere(.042, mat("#c98732", { roughness: .7 }), -2.47, .985, -3.31, { seg: 8 });
  cyl(.028, .033, .085, 10, ceramic, -2.66, 1.02, -3.35);
  /* wall shelf and jars on the right of the window */
  box(1.12, .05, .28, cabWood, -0.95, 1.92, -3.55);
  [-1.32, -1.05, -0.76, -0.5].forEach((x, i) => {
    cyl(.055, .065, .14 + (i % 2) * .04, 10, i % 2 ? ceramic : ceramicDark, x, 2.02 + (i % 2) * .02, -3.54);
    box(.07, .02, .07, cabWood, x, 2.12 + (i % 2) * .04, -3.54, { cast: false });
  });
  box(.76, .64, .33, cabMat, -4.3, 2.04, -3.58);
  box(.7, .025, .025, iron, -4.3, 1.86, -3.4, { cast: false });
  /* fridge on the left wall */
  box(.62, 1.58, .68, white, -4.52, .82, -1.35);
  box(.025, .5, .04, steel, -4.2, 1.12, -1.68, { cast: false });
  box(.025, .3, .04, steel, -4.2, .62, -1.68, { cast: false });
  /* hanging pendant over the counter */
  cyl(.01, .01, .9, 6, timberDark, -2.45, 2.5, -2.96, { cast: false });
  cyl(.08, .3, .26, 14, paperLamp, -2.45, 1.98, -2.96);
  cyl(.02, .02, .1, 8, steel, -2.45, 2.16, -2.96, { cast: false });
  /* tall pantry crate near the kitchen door */
  rbox(.46, .5, .46, .03, cedarBoard, 0.4, .27, -3.35);
  cyl(.12, .13, .18, 12, mat("#b4935d", { roughness: .9 }), 0.4, .61, -3.35);

  /* ---------- bath ---------- */
  box(3.64, 1.55, .04, bathTileMat, 3.0, .82, -3.7, { cast: false });
  box(.04, 1.55, 2.86, bathTileMat, 4.9, .82, -2.2, { cast: false });
  box(.04, 1.55, 2.86, bathTileMat, 1.055, .82, -2.2, { cast: false });
  /* cedar soaking tub */
  const tubMat = mat("#ffffff", { map: textures.wood({ base: "#9c7248", dark: "#775334", light: "#b78c60", planks: 12, rx: 2, ry: 2, seed: 57 }), roughness: .74 });
  cyl(.66, .62, .78, 20, tubMat, 3.86, .44, -2.62);
  cyl(.69, .69, .09, 20, timberDark, 3.86, .82, -2.62);
  cyl(.56, .56, .025, 20, mat("#ffffff", { map: textures.water({ base: "#4f7e82", light: "#9cc3c0", dark: "#315a60", rx: 1, ry: 1, seed: 59 }), roughness: .16, metalness: .15 }), 3.86, .865, -2.62, { cast: false });
  box(.36, .05, .36, timber, 3.86, .9, -2.62, { cast: false });
  /* washing stool, bucket and basin */
  rbox(.42, .3, .4, .04, cabWood, 2.2, .19, -2.9);
  cyl(.14, .17, .24, 12, tubMat, 1.8, .15, -2.5);
  box(.28, .025, .28, steel, 2.2, .35, -2.9, { cast: false });
  rbox(.26, .05, .36, .03, towel, 2.72, .07, -3.0, { ry: .2, cast: false });
  /* mirror, shelf and bottles on the right wall */
  box(.03, .78, .56, mat("#dfe7e8", { roughness: .14, metalness: .7 }), 4.86, 1.52, -1.5);
  box(.05, .86, .06, timberDark, 4.84, 1.52, -1.81, { cast: false });
  box(.05, .86, .06, timberDark, 4.84, 1.52, -1.19, { cast: false });
  box(.05, .06, .66, timberDark, 4.84, 1.94, -1.5, { cast: false });
  box(.05, .06, .66, timberDark, 4.84, 1.1, -1.5, { cast: false });
  box(.26, .04, .86, cabWood, 4.72, 1.02, -1.5);
  [1.32, 1.44, 1.58].forEach((z, i) => cyl(.035, .04, .14 + (i % 2) * .04, 9, i === 1 ? ceramicDark : ceramic, 4.71, 1.13, -z));
  /* towel rail on the partition side */
  box(.04, .05, .72, timberDark, 1.1, 1.46, -1.2, { cast: false });
  rbox(.035, .68, .42, .015, towel, 1.1, 1.12, -1.2, { cast: false });
  /* bath lamp */
  box(.2, .05, .06, paperLamp, 4.86, 2.1, -2.3, { cast: false });

  /* ---------- interior lights ---------- */
  const lampLiving = light.point("#ffd3a2", 0.72, -0.4, 2.15, 1.25, { distance: 8, decay: 1.2 });
  const lampKitchen = light.point("#ffe0b8", 0.52, -2.45, 2.2, -2.4, { distance: 7.5, decay: 1.2 });
  const lampTatami = light.point("#ffe5bd", 0.46, 3.05, 2.15, 1.4, { distance: 7.5, decay: 1.2 });
  const lampBath = light.point("#ffe6c2", 0.36, 3.1, 2.15, -2.3, { distance: 6.5, decay: 1.3 });

  /* ---------- subtle motion: flames, steam, curtain and leaves ---------- */
  ctx.onFrame((now, time) => {
    if (reduce) { lampLiving.intensity = 0.72; return; }
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i], fl = 1 + Math.sin(t * 4.2 + f.ph) * .16, fx = 1 + Math.sin(t * 5.1 + f.ph * 1.3) * .1;
      f.m.scale.set(.62 * fx, 1.9 * fl, .62 * fx);
      f.m.position.y = f.m.userData.baseY + Math.sin(t * 3.7 + f.ph) * .02;
    }
    fireMat.opacity = .78 + Math.sin(t * 3.4) * .08;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * .16 + s.ph) % 1 + 1) % 1;
      s.m.position.set(-.15 + p * .22 + Math.sin(p * 6.3 + i) * .05, 1.24 + p * .82, 1.42 + Math.cos(p * 5 + i) * .04);
      const sc = .55 + p * .95;
      s.m.scale.set(sc * .85, sc * 1.1, sc * .85);
    }
    for (let i = 0; i < norenPanels.length; i++) {
      const n = norenPanels[i];
      n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .045 + Math.sin(t * 2.2 + n.ph * .6) * .015;
    }
    for (let i = 0; i < fern.length; i++) {
      const f = fern[i];
      f.m.rotation.z = Math.sin(t * .7 + f.ph) * .05;
    }
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.m.position.x = s.x + Math.sin(t * .55 + s.ph) * s.amp;
      s.m.position.y = s.y + Math.cos(t * .43 + s.ph * 1.3) * s.amp * .45;
    }
  });

  return {
    fov: 62,
    exposure: .98,
    shots: [
      {
        key: "Arrival",
        title: "A farmhouse behind its garden gate",
        text: "This sample farmhouse sits behind its wooden gate in a Nikko valley, with the old road just outside.",
        eye: V(-6.6, 1.82, 10.9), look: V(-1.6, 1.9, 2.4), hold: 3.3
      },
      {
        key: "Entry",
        title: "A working entry with an earthen floor",
        text: "Inside the sample entry, a stone step, geta sandals and an indigo curtain separate the old road from the timber house.",
        eye: V(-3.55, 1.6, 0.9), look: V(-3.25, 1.08, 3.2), hold: 3.0, travel: 4.8,
        via: [V(-3.5, 1.7, 5.4), V(-3.6, 1.68, 4.1), V(-3.6, 1.62, 2.9), V(-3.57, 1.6, 1.7)],
        lookVia: [V(-2.6, 1.7, 3.0), V(-3.1, 1.35, 3.2)]
      },
      {
        key: "Irori",
        title: "The sunken hearth and hanging kettle",
        text: "A sunken irori hearth anchors the sample living room, where an iron kettle hangs above charcoal under dark cedar beams.",
        eye: V(-1.35, 1.62, 2.85), look: V(-0.35, 0.72, 1.3), hold: 3.2, travel: 4.2,
        via: [V(-3.45, 1.62, 1.55), V(-2.8, 1.62, 1.4), V(-2.2, 1.62, 1.6), V(-1.75, 1.62, 2.25)],
        lookVia: [V(-1.3, 1.0, 1.6), V(-0.7, .85, 1.3)]
      },
      {
        key: "Kitchen",
        title: "A new kitchen at the back",
        text: "The sample kitchen pairs new wood cabinets and a steel sink with a wide window facing the cedar forest.",
        eye: V(-0.92, 1.62, -1.42), look: V(-3.0, 1.02, -3.35), hold: 3.1, travel: 4.0,
        via: [V(-1.25, 1.64, 2.15), V(-1.05, 1.66, 1.0), V(-0.8, 1.66, -0.1), V(-0.78, 1.64, -0.85)],
        lookVia: [V(-1.5, 1.1, 0.4), V(-2.4, 1.05, -2.4)]
      },
      {
        key: "Tatami",
        title: "Tatami, tea table and scroll alcove",
        text: "Soft tatami, a low table and a scroll alcove make the sample tatami room a quiet place to sit and look out.",
        eye: V(2.25, 1.62, 2.9), look: V(3.45, 0.82, 1.05), hold: 3.2, travel: 4.6,
        via: [V(-0.65, 1.64, -1.25), V(-0.7, 1.66, -0.3), V(-0.45, 1.68, 0.7), V(0.25, 1.68, 1.3), V(1.15, 1.66, 1.45), V(1.85, 1.64, 2.05)],
        lookVia: [V(0.2, 1.1, 1.0), V(2.0, .95, 1.2)]
      },
      {
        key: "Bath",
        title: "A cedar tub behind the sliding door",
        text: "The sample bath has a deep cedar tub, tiled walls and a small window that opens toward the garden and cedars.",
        eye: V(2.05, 1.6, -1.02), look: V(3.86, 0.82, -2.62), hold: 3.2, travel: 4.9,
        via: [V(2.55, 1.62, 2.25), V(2.05, 1.63, 1.1), V(2.12, 1.62, 0.15), V(2.2, 1.62, -0.35), V(2.14, 1.6, -0.82)],
        lookVia: [V(2.4, 1.0, 0.3), V(3.2, .9, -1.8)]
      }
    ]
  };
};
