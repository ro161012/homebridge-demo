/* Daigo, Ibaraki — sample thatched mountain farmhouse beside a plum orchard.
   All finishes, furniture and garden details are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["daigo"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const P = Math.PI, H = 2.62, ET = .14, IT = .12;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, distant hills and morning light ---------- */
  sky("#9dc0dc", "#d5e2e4", "#efe8d5", { fog: "#dfe7e4", fogNear: 28, fogFar: 115 });
  light.hemi("#d6e8f4", "#7a6c55", .54);
  light.dir("#ffeccd", 2.05, -10, 11.5, 9.5, { tx: 0, ty: .7, tz: 0, size: 17, map: 1024 });
  const hillA = mat("#78946c", { map: textures.grass({ photo: "grass", base: "#78946c", dark: "#566b4d", light: "#96b088", rx: 8, ry: 4 }), roughness: .97 }), hillB = mat("#668469", { map: textures.grass({ photo: "grass", base: "#668469", dark: "#48604c", light: "#84a086", rx: 8, ry: 4 }), roughness: .97 }), hillC = mat("#8aa17c", { map: textures.grass({ photo: "grass", base: "#8aa17c", dark: "#667c5c", light: "#a8bd98", rx: 8, ry: 4 }), roughness: .97 });
  sphere(22, hillB, -22, -4.6, -34, { sx: 1.5, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(26, hillA, 4, -5.2, -44, { sx: 1.55, sy: .42, sz: .85, seg: 20, cast: false, receive: false });
  sphere(20, hillC, 27, -4.2, -31, { sx: 1.35, sy: .38, sz: .8, seg: 20, cast: false, receive: false });
  sphere(18, hillB, -38, -4.8, -15, { sx: 1.4, sy: .4, sz: .9, seg: 20, cast: false, receive: false });
  sphere(17, hillA, 39, -4.4, -9, { sx: 1.3, sy: .38, sz: .9, seg: 20, cast: false, receive: false });

  /* ---------- materials and procedural textures ---------- */
  const thatchMat = mat("#e6c896", { map: textures.thatch({ base: "#b3915b", dark: "#7a5a35", light: "#d5b77c", rx: 6, ry: 2, seed: 7 }), roughness: .96 });
  const ridgeMat = mat("#c9a878", { map: textures.thatch({ base: "#8f6f44", dark: "#5d4428", light: "#b29160", rx: 2, ry: 2, seed: 9 }), roughness: .96 });
  const extPlaster = mat("#ffffff", { map: textures.plaster({ base: "#f0e8d8", seed: 5, rx: 2, ry: 1 }), roughness: .93 });
  const inPlaster = mat("#ffffff", { map: textures.plaster({ base: "#ebe2d0", seed: 7, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#ffffff", { map: textures.wood({ base: "#4d3828", dark: "#302218", light: "#69513b", planks: 4, rx: 2, ry: 1, seed: 4 }), roughness: .82 });
  const midWood = mat("#ffffff", { map: textures.wood({ base: "#8b6647", dark: "#644731", light: "#aa8562", planks: 5, rx: 2, ry: 1, seed: 11 }), roughness: .78 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#a07854", dark: "#78573d", light: "#bb9470", planks: 8, rx: 4, ry: 4, seed: 13 }), roughness: .74 });
  const engawaWood = mat("#ffffff", { map: textures.wood({ base: "#98724f", dark: "#73533a", light: "#b28d67", planks: 7, rx: 5, ry: 1, seed: 15 }), roughness: .76 });
  const ceiling = mat("#ffffff", { map: textures.wood({ base: "#8a694b", dark: "#674c36", light: "#a68662", planks: 8, rx: 4, ry: 3, seed: 17 }), roughness: .86 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b0a97b", dark: "#76724d", rx: 3, ry: 2 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#989487", dark: "#6a675e", light: "#b8b3a6", rx: 2, ry: 2, seed: 21 }), roughness: .94 });
  const stoneDark = mat("#ffffff", { map: textures.stone({ base: "#807d73", dark: "#58564e", light: "#a39f93", rx: 2, ry: 1, seed: 24 }), roughness: .95 });
  const stoneWarm = mat("#ffffff", { map: textures.stone({ base: "#8f897a", dark: "#686356", light: "#aaa494", rx: 2, ry: 1, seed: 28 }), roughness: .95 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#76915a", dark: "#546e3f", light: "#97af74", rx: 20, ry: 20, seed: 8 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#b9b1a1", dark: "#938c7e", light: "#d7d0c2", rx: 2, ry: 5, seed: 12 }), roughness: .96 });
  const tileMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4d565f", dark: "#303840", light: "#727d87", rx: 3, ry: 2, seed: 31 }), roughness: .82 });
  const roofDark = mat("#3d464e", { map: textures.tile({ photo: "kawara", base: "#3d464e", dark: "#262d33", light: "#5b6670", rx: 2, ry: 1, seed: 33 }), roughness: .85 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5a422f" }), roughness: .92, emissive: "#fff0d0", emissiveIntensity: .12, side: "double" });
  const shojiWarm = mat("#ffffff", { map: textures.shoji({ cols: 3, rows: 4, paper: "#f5ecd8", frame: "#57402e" }), roughness: .92, emissive: "#ffedc8", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e6", { transparent: true, opacity: .3, roughness: .15, side: "double", depthWrite: false });
  const frostMat = mat("#e7f0f2", { transparent: true, opacity: .7, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .25, side: "double", depthWrite: false });
  const white = mat("#f3efe4", { map: textures.plaster({ base: "#f3efe4", rx: 1, ry: 1 }), roughness: .6 });
  const ink = mat("#2e2f2e", { map: textures.stone({ photo: "metal", base: "#2e2f2e", dark: "#1c1d1c", light: "#4a4c4a", rx: 1, ry: 1 }), roughness: .55, metalness: .2 });
  const iron = mat("#3c3d3b", { map: textures.stone({ photo: "metal", base: "#3c3d3b", dark: "#242524", light: "#5a5c5a", rx: 1, ry: 1 }), roughness: .42, metalness: .62 });
  const metal = mat("#a3a8a8", { map: textures.stone({ photo: "metal", base: "#a3a8a8", dark: "#7d8282", light: "#c4c9c9", rx: 1, ry: 1 }), roughness: .32, metalness: .64 });
  const ceramic = mat("#445a57", { map: textures.stone({ photo: "stonefloor", base: "#445a57", dark: "#2f403e", light: "#5f7874", rx: 1, ry: 1 }), roughness: .35 });
  const redClay = mat("#9a523b", { map: textures.stone({ photo: "stonefloor", base: "#9a523b", dark: "#6f3828", light: "#b86e55", rx: 1, ry: 1 }), roughness: .8 });
  const indigo = mat("#3b4a5c", { map: textures.fabric({ base: "#3b4a5c", dark: "#283442", light: "#526578", rx: 2, ry: 2 }), roughness: .94 });
  const ochre = mat("#b28a4f", { map: textures.fabric({ base: "#b28a4f", dark: "#846230", light: "#cfab6f", rx: 2, ry: 2 }), roughness: .94 });
  const ashMat = mat("#ffffff", { map: textures.gravel({ photo: "ash", base: "#777166", dark: "#4b4740", light: "#989286", rx: 2, ry: 2, seed: 44 }), roughness: .98 });
  const plumFruit = mat("#8f4858", { map: textures.plaster({ base: "#8f4858", rx: 1, ry: 1 }), roughness: .55 });
  const barkMat = mat("#4c3b2d", { map: textures.wood({ photo: "bark", base: "#4c3b2d", dark: "#2f241b", light: "#6b5643", rx: 1, ry: 2 }), roughness: .92 });
  const blossomMats = [mat("#f4d3de", { map: textures.plaster({ photo: false, base: "#f4d3de", rx: 2, ry: 2 }), roughness: .9 }), mat("#eebccd", { map: textures.plaster({ photo: false, base: "#eebccd", rx: 2, ry: 2 }), roughness: .9 }), mat("#fbe6ec", { map: textures.plaster({ photo: false, base: "#fbe6ec", rx: 2, ry: 2 }), roughness: .9 })];
  const leafMat = mat("#56774a", { map: textures.grass({ photo: "grass", base: "#56774a", dark: "#3d5a36", light: "#73955f", rx: 2, ry: 2 }), flat: true, roughness: .92 });
  const leafMat2 = mat("#6b8a56", { map: textures.grass({ photo: "grass", base: "#6b8a56", dark: "#4d6a3f", light: "#89a873", rx: 2, ry: 2 }), flat: true, roughness: .92 });
  const cedarMat = mat("#3f5e48", { map: textures.grass({ photo: "grass", base: "#3f5e48", dark: "#2b4433", light: "#587a60", rx: 2, ry: 2 }), flat: true, roughness: .95 });
  const cedarMat2 = mat("#496b50", { map: textures.grass({ photo: "grass", base: "#496b50", dark: "#33503a", light: "#63896b", rx: 2, ry: 2 }), flat: true, roughness: .95 });
  const logMat = mat("#8a6a4a", { map: textures.wood({ photo: "bark", base: "#8a6a4a", dark: "#5f4630", light: "#a98a68", rx: 1, ry: 1 }), roughness: .9 });
  const rockMat = mat("#6f7568", { map: textures.gravel({ photo: "mossyrock", base: "#6f7568", dark: "#4c5248", light: "#8f9686", rx: 2, ry: 2 }), roughness: .96 });
  const bambooMat = mat("#9ba36e", { map: textures.wood({ photo: "bamboo", base: "#9ba36e", dark: "#6f7650", light: "#c2c79a", rx: 1, ry: 1 }), roughness: .6 });
  const counterMat = mat("#8a8d8b", { map: textures.stone({ photo: "stonefloor", base: "#8a8d8b", dark: "#6a6d6b", light: "#a8aba9", rx: 2, ry: 1 }), roughness: .42, metalness: .18 });
  const paperGlowMat = mat("#ffe8c0", { map: textures.plaster({ photo: "paper", base: "#ffe8c0", rx: 1, ry: 1 }), roughness: .8, emissive: "#ffd8a0", emissiveIntensity: .7 });
  const lanternCore = mat("#e9dfc8", { map: textures.plaster({ photo: "paper", base: "#e9dfc8", rx: 1, ry: 1 }), roughness: .8, emissive: "#ffdfa6", emissiveIntensity: .25 });
  const bathWaterMat = mat("#ffffff", { map: textures.water({ base: "#6a8c8a", light: "#a7c7c2", dark: "#547776", rx: 2, ry: 1, seed: 14 }), roughness: .12, metalness: .15 });
  const scrollMat = mat("#ffffff", { roughness: .95, map: tex(96, 160, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#f3ecdc"); bg.addColorStop(.5, "#efe7d5"); bg.addColorStop(1, "#e8dfcb"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let sd = 17; const rr = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 160; i++) { g.fillStyle = rr() > .5 ? "rgba(255,255,248,.10)" : "rgba(120,104,80,.06)"; g.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 1); }
    g.strokeStyle = "rgba(40,38,34,.78)"; g.lineWidth = 4.5; g.lineCap = "round";
    g.beginPath(); g.moveTo(w * .52, h * .16); g.bezierCurveTo(w * .3, h * .3, w * .66, h * .4, w * .42, h * .54); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(w * .42, h * .54); g.quadraticCurveTo(w * .6, h * .66, w * .4, h * .78); g.stroke();
    g.fillStyle = "rgba(40,38,34,.16)"; g.beginPath(); g.ellipse(w * .56, h * .36, 10, 5, -.5, 0, 7); g.fill();
    g.fillStyle = "#b2362c"; g.fillRect(w * .66, h * .74, 10, 10);
    g.strokeStyle = "rgba(40,38,34,.3)"; g.lineWidth = 1.5; g.strokeRect(4, 4, w - 8, h - 8);
  }, { wrap: false }) });
  const bathTileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e6e1d5", dark: "#bdb6a6", light: "#f4f0e6", rx: 2, ry: 2 }), roughness: .46 });
  const bathFloorMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#cfc7b7", dark: "#aca391", light: "#e2dccf", rx: 2, ry: 2 }), roughness: .7 });
  const kitchenTileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#eeeae0", dark: "#cbc5b7", light: "#faf7f0", rx: 3, ry: 1 }), roughness: .5 });

  /* ---------- garden helpers and grounds ---------- */
  const blossoms = [];
  function plumTree(x, z, h, seed) {
    cyl(.09, .14, h * .5, 7, barkMat, x, h * .25 - .045, z);
    for (let b = 0; b < 3; b++) {
      const ang = seed * 1.7 + b * 2.15, len = h * (.34 + b * .045);
      const tx = x + Math.cos(ang) * len * .72, tz = z + Math.sin(ang) * len * .72, ty = h * .58 + b * h * .07;
      cyl(.035, .06, len, 6, barkMat, x + Math.cos(ang) * len * .34, h * .48 + len * .3, z + Math.sin(ang) * len * .34, { rz: Math.cos(ang) * .72, rx: -Math.sin(ang) * .72 });
      for (let k = 0; k < 6; k++) {
        const rr = .27 + ((seed * 7 + k * 13) % 5) * .075;
        const px = tx + Math.cos(k * 1.9 + seed) * .38, py = ty + ((k % 3) - 1) * .2, pz = tz + Math.sin(k * 2.3 + seed) * .38;
        const m = sphere(rr, blossomMats[(seed + k) % 3], px, py, pz, { sx: 1.28, sy: .84, sz: 1.2, seg: 8, cast: false });
        blossoms.push({ m, x: px, y: py, z: pz, ph: seed * 1.3 + k * .9 });
      }
    }
    const top = sphere(.5, blossomMats[(seed + 1) % 3], x, h * .93, z, { sx: 1.15, sy: .82, sz: 1.1, seg: 8, cast: false });
    blossoms.push({ m: top, x, y: h * .93, z, ph: seed * .8 });
  }
  function cedar(x, z, h, s) {
    cyl(.12, .2, h * .35, 7, barkMat, x, h * .175 - .045, z, { cast: false });
    [.36, .54, .72, .88].forEach((f, k) => {
      const r = h * (.2 - k * .035);
      cyl(0, r, h * .32, 9, (s + k) % 2 ? cedarMat : cedarMat2, x, h * (f + .04), z, { cast: false, receive: false });
    });
  }
  function stoneLantern(x, z) {
    cyl(.3, .38, .18, 8, stoneMat, x, .045, z);
    cyl(.11, .14, .82, 8, stoneMat, x, .58, z);
    box(.46, .1, .46, stoneMat, x, 1.04, z);
    box(.3, .28, .3, lanternCore, x, 1.23, z);
    cyl(.02, .46, .22, 4, stoneDark, x, 1.48, z, { ry: P / 4 });
    sphere(.08, stoneDark, x, 1.62, z, { seg: 8 });
  }

  plane(76, 76, grassMat, 0, -.045, 3, { rx: -P / 2 });
  plane(1.55, 6.2, gravelMat, .62, -.028, 7.5, { rx: -P / 2 });
  [[.35, 4.75], [.85, 5.55], [.4, 6.35], [.9, 7.15], [.45, 7.95], [.95, 8.75], [.5, 9.55]].forEach(([x, z]) => cyl(.3, .34, .055, 8, stoneMat, x, -.0005, z, { cast: false }));
  const wallMats = [stoneMat, stoneDark, stoneWarm];
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 16; i++) {
      const cx = -11.25 + i * 1.5;
      if (cx > -2 && cx < 2) continue;
      const bw = 1.4 + ((i * 7 + row * 3) % 3) * .05;
      box(bw, .5, .62, wallMats[(i + row * 2) % 3], cx, .205 + row * .5, 10.5 + (row % 2) * .04, { ry: (((i * 5 + row * 2) % 5) - 2) * .012 });
      if (row === 1) box(bw + .06, .09, .7, wallMats[(i + 1) % 3], cx, 1.0, 10.52);
    }
  }
  [-1.3, 1.3].forEach(x => {
    box(.2, 1.65, .2, darkWood, x, .78, 10.5);
    box(.32, .12, .34, stoneMat, x, .015, 10.5, { cast: false });
  });
  box(3.0, .13, .2, darkWood, 0, 1.635, 10.5);
  box(3.35, .1, .52, roofDark, 0, 1.805, 10.5);
  box(3.05, .08, .42, tileMat, 0, 1.885, 10.5, { rx: .08 });
  [[-8.8, 6.2, 3.3, 1], [-5.9, 8.6, 3.0, 2], [-9.6, 10.2, 3.4, 3], [12.0, 5.4, 3.1, 4], [12.6, 9.8, 3.4, 5], [4.2, 13.0, 2.9, 6], [-3.9, 11.9, 3.2, 7], [3.4, 12.6, 3.0, 8], [-8.3, 3.1, 2.8, 9], [8.4, 2.6, 2.9, 10], [2.6, 5.6, 2.5, 11]].forEach(t => plumTree(t[0], t[1], t[2], t[3]));
  stoneLantern(3.4, 5.3);
  /* tsukubai basin, bamboo spout and mossy rocks beside the garden path */
  cyl(.34, .4, .3, 12, stoneMat, -1.7, .105, 5.2);
  cyl(.25, .25, .03, 14, bathWaterMat, -1.7, .262, 5.2);
  cyl(.03, .03, .62, 8, bambooMat, -1.98, .24, 5.2);
  cyl(.026, .026, .8, 8, bambooMat, -1.7, .62, 5.2, { rz: .38 });
  [[-1.2, 5.05, .22], [-2.25, 5.35, .26], [-1.55, 5.72, .18], [-.42, 4.92, .2], [1.62, 6.05, .17], [-.25, 7.45, .22], [1.78, 8.5, .24], [2.35, 4.95, .26], [-5.7, 2.8, .3], [6.1, 4.6, .24]].forEach(([x, z, r]) => {
    sphere(r, rockMat, x, r * .55 - .02, z, { sx: 1.25, sy: .76, sz: 1.05, seg: 9, cast: false });
  });
  [[-5.4, 1.3, .6], [5.3, 3.2, .5], [-5.2, 5.6, .7], [5.7, 8.8, .55], [-2.5, 5.8, .45]].forEach(([x, z, r]) => {
    sphere(r, leafMat, x, r * .62, z, { sx: 1.25, sy: .8, sz: 1.15, seg: 9, cast: false });
    sphere(r * .7, leafMat2, x + r * .5, r * .7, z - r * .3, { sx: 1.1, sy: .8, sz: 1.1, seg: 8, cast: false });
  });
  [[-12, -8, 7, 0], [-8.5, -9.5, 8, 1], [-4.5, -10, 7.5, 0], [1, -11, 8.5, 1], [6, -10.5, 7.2, 0], [10.5, -9, 8, 1], [14, -7, 7, 0], [-15, -5, 7.5, 1]].forEach(c => cedar(c[0], c[1], c[2], c[3]));
  /* Storehouse (kura) to the west of the farmhouse. */
  box(2.9, .3, 2.5, stoneMat, -7.5, -.15, -2.2, { cast: false });
  box(2.7, 2.5, 2.3, extPlaster, -7.5, 1.25, -2.2);
  box(2.74, .72, 2.34, extPlaster, -7.5, .44, -2.2);
  box(2.82, .12, 2.42, darkWood, -7.5, 2.52, -2.2);
  box(.95, 1.42, .08, darkWood, -7.5, .97, -1.02);
  box(.08, .08, .12, iron, -7.3, .98, -.96);
  box(1.12, .12, .42, stoneMat, -7.5, -.02, -.82, { cast: false });
  box(.62, .5, .05, darkWood, -7.5, 1.82, -1.03);
  box(.48, .36, .03, white, -7.5, 1.82, -1.0);
  box(.03, .38, .04, darkWood, -7.5, 1.82, -.995);
  box(3.1, .16, 1.55, tileMat, -7.5, 3.0, -1.43, { rx: .38 });
  box(3.1, .16, 1.55, tileMat, -7.5, 3.0, -2.97, { rx: -.38 });
  box(3.15, .16, .22, roofDark, -7.5, 3.28, -2.2);
  cyl(.09, .09, 3.2, 8, roofDark, -7.5, 3.37, -2.2, { rz: P / 2 });
  [-8.9, -7.5, -6.1].forEach(x => box(.1, .07, 1.3, darkWood, x, 3.1, -2.2, { rx: .38 }));
  /* Firewood stacked along the west wall. */
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++) cyl(.085, .095, .95, 7, logMat, -5.34, .05 + r * .16, .95 + k * .18 + r * .09, { rx: P / 2, cast: false });

  /* ---------- house shell, thatched roof and engawa ---------- */
  const wallX = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t || ET, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const wallZ = (z0, z1, x, y0, y1, t, m) => box(t || ET, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2);
  box(9.7, .32, 6.6, stoneMat, 0, -.16, -.55, { receive: true });
  wallX(-4.8, 2.25, -3.72, 0, H, ET, extPlaster);
  wallX(3.45, 4.8, -3.72, 0, H, ET, extPlaster);
  wallX(2.25, 3.45, -3.72, 0, 1.42, ET, extPlaster);
  wallX(2.25, 3.45, -3.72, 2.06, H, ET, extPlaster);
  wallX(-4.8, -1.65, 2.62, 0, H, ET, extPlaster);
  wallX(-1.65, 1.25, 2.62, 2.28, H, ET, extPlaster);
  wallX(1.25, 1.65, 2.62, 0, H, ET, extPlaster);
  wallX(1.65, 4.2, 2.62, 0, .96, ET, extPlaster);
  wallX(1.65, 4.2, 2.62, 2.25, H, ET, extPlaster);
  wallX(4.2, 4.8, 2.62, 0, H, ET, extPlaster);
  wallZ(-3.72, 2.62, -4.73, 0, H, ET, extPlaster);
  wallZ(-3.72, -2.35, 4.73, 0, H, ET, extPlaster);
  wallZ(-2.35, -1.45, 4.73, 2.06, H, ET, extPlaster);
  wallZ(-1.45, 2.62, 4.73, 0, H, ET, extPlaster);
  [[-4.73, -3.72], [4.73, -3.72], [-4.73, 2.62], [4.73, 2.62]].forEach(([x, z]) => box(.2, H + .12, .2, darkWood, x, H / 2, z));
  box(9.26, .16, .18, darkWood, 0, H - .05, 2.66);
  box(9.26, .16, .18, darkWood, 0, H - .05, -3.74);
  box(.18, .16, 6.14, darkWood, -4.74, H - .05, -.55);
  box(.18, .16, 6.14, darkWood, 4.74, H - .05, -.55);
  /* Gable infill at both ends. */
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.75, 0); gableShape.lineTo(3.75, 0); gableShape.lineTo(0, 2.08); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#ffffff", { side: "double", map: textures.plaster({ base: "#f0e8d8", seed: 14, rx: 2, ry: 1 }), roughness: .93 });
  [-4.72, 4.72].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, H, -.55); g.rotation.y = P / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
  });
  /* Deep thatched roof with ridge cap and bamboo weights. */
  box(11.0, .44, 5.6, thatchMat, 0, 3.75, 1.82, { rx: .56 });
  box(11.0, .44, 5.6, thatchMat, 0, 3.75, -2.92, { rx: -.56 });
  cyl(.27, .3, 11.05, 10, ridgeMat, 0, 5.2, -.55, { rz: P / 2 });
  [-4.6, -3.1, -1.55, 0, 1.55, 3.1, 4.6].forEach(x => box(.12, .08, 1.25, darkWood, x, 5.42, -.55));
  [-5.55, 5.55].forEach(x => box(.24, .36, .64, ridgeMat, x, 5.2, -.55));
  box(11.02, .16, .1, darkWood, 0, 2.26, 4.2, { cast: false });
  box(11.02, .16, .1, darkWood, 0, 2.26, -3.88, { cast: false });
  [-4.8, -3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6, 4.8].forEach(x => box(.075, .09, 1.1, darkWood, x, 2.33, 3.78, { rx: .56, cast: false }));
  cyl(.062, .062, 11.02, 8, metal, 0, 2.17, 4.29, { rz: P / 2, cast: false });
  cyl(.034, .034, 2.12, 8, metal, 4.62, 1.11, 4.29, { cast: false });
  cyl(.04, .04, .12, 8, metal, 4.62, 2.16, 4.29, { cast: false });
  sphere(.05, metal, 4.62, .07, 4.29, { seg: 8, cast: false });
  /* Engawa deck, posts, low rail and stone steps. */
  box(9.5, .14, 1.5, engawaWood, 0, -.02, 3.38);
  [[-4.5, 4.08], [-1.6, 4.08], [1.45, 4.08], [4.5, 4.08]].forEach(([x, z]) => {
    cyl(.07, .08, 2.22, 8, darkWood, x, 1.14, z);
    box(.28, .08, .28, stoneMat, x, .09, z, { cast: false });
  });
  box(4.35, .08, .1, midWood, -2.32, .8, 4.1);
  box(2.95, .08, .1, midWood, 2.98, .8, 4.1);
  [-4.5, -2.3, -.15, 1.45, 3.0, 4.5].forEach(x => box(.07, .78, .07, midWood, x, .42, 4.1));
  box(4.35, .05, .07, midWood, -2.32, .46, 4.1);
  box(2.95, .05, .07, midWood, 2.98, .46, 4.1);
  box(1.45, .12, .5, stoneMat, .62, -.06, 4.42, { cast: false });
  box(1.3, .1, .42, stoneDark, .62, -.1, 4.86, { cast: false });
  /* South opening: partly open shoji screens and tatami-room windows. */
  box(3.0, .08, .1, darkWood, -.2, 2.29, 2.58);
  box(.84, 2.2, .04, shojiMat, -1.22, 1.14, 2.58);
  box(.84, 2.2, .04, shojiMat, -.35, 1.14, 2.58);
  box(.08, 2.2, .06, darkWood, -1.66, 1.14, 2.56);
  box(.08, 2.2, .06, darkWood, 1.23, 1.14, 2.56);
  [2.07, 2.92, 3.77].forEach(x => {
    plane(.83, 1.25, shojiMat, x, 1.605, 2.55);
    box(.9, .06, .1, darkWood, x, 2.26, 2.56);
    box(.9, .06, .1, darkWood, x, .95, 2.56);
  });
  box(.07, 1.3, .09, darkWood, 1.65, 1.6, 2.56);
  box(.07, 1.3, .09, darkWood, 4.2, 1.6, 2.56);
  /* West wall decorative shoji, north kitchen window and frame. */
  plane(1.5, 1.3, shojiWarm, -4.64, 1.55, -.4, { ry: P / 2 });
  box(.06, 1.44, 1.66, darkWood, -4.6, 1.55, -.4);
  box(.09, 1.34, 1.56, shojiWarm, -4.57, 1.55, -.4);
  plane(1.2, .64, glassMat, 2.85, 1.74, -3.72);
  box(1.35, .05, .22, darkWood, 2.85, 1.365, -3.56);
  box(1.27, .06, .12, darkWood, 2.85, 2.06, -3.62);
  box(1.27, .06, .12, darkWood, 2.85, 1.42, -3.62);
  box(.06, .7, .12, darkWood, 2.25, 1.74, -3.62);
  box(.06, .7, .12, darkWood, 3.45, 1.74, -3.62);
  box(.04, .64, .07, darkWood, 2.85, 1.74, -3.61);

  /* ---------- bath annex on the east side ---------- */
  const BH = 2.2;
  box(1.84, .28, 1.3, stoneMat, 5.78, -.14, -1.9);
  wallX(4.8, 6.7, -2.55, 0, BH, .12, extPlaster);
  wallX(4.8, 6.7, -1.25, 0, BH, .12, extPlaster);
  wallZ(-2.55, -2.28, 6.7, 0, BH, .12, extPlaster);
  wallZ(-1.52, -1.25, 6.7, 0, BH, .12, extPlaster);
  wallZ(-2.28, -1.52, 6.7, 0, 1.24, .12, extPlaster);
  wallZ(-2.28, -1.52, 6.7, 1.86, BH, .12, extPlaster);
  box(2.1, .1, 1.68, tileMat, 5.75, BH + .12, -1.9, { rx: .16 });
  box(2.12, .08, .16, roofDark, 5.75, BH + .27, -2.49);
  plane(.72, .58, frostMat, 6.70, 1.55, -1.9, { ry: -P / 2 });
  box(.08, .04, .8, darkWood, 6.6, 1.24, -1.9);
  box(.06, .06, .75, darkWood, 6.66, 1.86, -1.9);
  box(.06, .06, .75, darkWood, 6.66, 1.24, -1.9);
  box(.06, .64, .06, darkWood, 6.66, 1.55, -2.28);
  box(.06, .64, .06, darkWood, 6.66, 1.55, -1.52);
  box(.1, 2.06, .08, darkWood, 4.7, 1.03, -2.35);
  box(.1, 2.06, .08, darkWood, 4.7, 1.03, -1.45);
  box(.1, .1, .9, darkWood, 4.7, 2.06, -1.9);

  /* ---------- interior floors, partitions, ceiling and beams ---------- */
  plane(4.95, 6.2, floorWood, -2.225, .012, -.55, { rx: -P / 2 });
  plane(4.41, 2.73, floorWood, 2.455, .012, -2.285, { rx: -P / 2 });
  plane(4.41, 3.47, tatamiMat, 2.455, .014, .815, { rx: -P / 2 });
  plane(1.78, 1.18, bathFloorMat, 5.75, .015, -1.9, { rx: -P / 2 });
  box(9.5, .08, 6.45, ceiling, 0, H + .02, -.55, { receive: false });
  [-2.9, -1.1, .75, 2.35].forEach(z => box(9.45, .15, .14, darkWood, 0, 2.46, z));
  [-2.25, 2.25].forEach(x => box(.15, .17, 6.35, darkWood, x, 2.45, -.55));
  /* Living / kitchen-tatami partition at x = .25 with two wide doorways. */
  wallZ(-3.65, -1.75, .25, 0, H, IT, inPlaster);
  wallZ(-1.75, -.55, .25, 2.12, H, IT, inPlaster);
  wallZ(-.55, .35, .25, 0, H, IT, inPlaster);
  wallZ(.35, 1.55, .25, 2.12, H, IT, inPlaster);
  wallZ(1.55, 2.55, .25, 0, H, IT, inPlaster);
  [[-1.75, -1.67], [-.63, -.55], [.35, .43], [1.47, 1.55]].forEach(([z0, z1]) => box(.18, 2.14, z1 - z0, darkWood, .25, 1.07, (z0 + z1) / 2));
  /* Kitchen / tatami partition at z = -.92 with one doorway. */
  wallX(.25, .72, -.92, 0, H, IT, inPlaster);
  wallX(.72, 1.9, -.92, 2.12, H, IT, inPlaster);
  wallX(1.9, 4.66, -.92, 0, H, IT, inPlaster);
  [[.72, .8], [1.82, 1.9]].forEach(([x0, x1]) => box(x1 - x0, 2.14, .16, darkWood, (x0 + x1) / 2, 1.07, -.92));

  /* ---------- living room: sunken irori, zaisu and tansu ---------- */
  box(1.56, .14, .18, darkWood, -1.75, .08, -1.31);
  box(1.56, .14, .18, darkWood, -1.75, .08, .11);
  box(.18, .14, 1.24, darkWood, -2.44, .08, -.6);
  box(.18, .14, 1.24, darkWood, -1.06, .08, -.6);
  plane(1.06, 1.06, ashMat, -1.75, .046, -.6, { rx: -P / 2 });
  sphere(.22, ashMat, -1.75, .11, -.6, { sy: .35, seg: 10 });
  cyl(.05, .06, .68, 7, ink, -1.78, .16, -.6, { rz: P / 2, ry: .32 });
  cyl(.045, .055, .6, 7, darkWood, -1.7, .15, -.62, { rz: P / 2, ry: -.4 });
  const emberMat = mat("#ff8a2a", { emissive: "#ff5a12", emissiveIntensity: 1.5, roughness: .5 });
  const flameMat = mat("#ffb04a", { emissive: "#ff7a18", emissiveIntensity: 1.5, roughness: .4 });
  [[-.18, .05, .08], [.12, .08, -.06], [.02, .04, .15], [-.08, .04, -.15]].forEach(([dx, dz, r]) => sphere(r, emberMat, -1.75 + dx, .16, -.6 + dz, { sy: .5, seg: 8, cast: false }));
  const flames = [
    { m: sphere(.085, flameMat, -1.82, .27, -.64, { sx: .62, sy: 1.35, sz: .62, seg: 8, cast: false }), sx: .62, sy: 1.35, ph: 0 },
    { m: sphere(.075, flameMat, -1.68, .25, -.54, { sx: .58, sy: 1.25, sz: .58, seg: 8, cast: false }), sx: .58, sy: 1.25, ph: 2.1 },
    { m: sphere(.065, flameMat, -1.74, .23, -.7, { sx: .55, sy: 1.15, sz: .55, seg: 8, cast: false }), sx: .55, sy: 1.15, ph: 4.2 }
  ];
  sphere(.19, ink, -1.75, .71, -.6, { sy: .72, seg: 14 });
  cyl(.22, .21, .055, 14, ink, -1.75, .84, -.6);
  cyl(.018, .018, 1.62, 6, iron, -1.75, 1.67, -.6);
  box(.42, .07, .07, darkWood, -1.94, 2.0, -.6);
  box(.06, .12, .16, darkWood, -1.75, 1.17, -.6);
  /* zaisu chairs beside the hearth */
  rbox(.56, .09, .56, .05, indigo, -3.05, .17, -.55, { ry: P / 2 });
  rbox(.56, .52, .09, .05, indigo, -3.3, .46, -.55, { ry: P / 2 });
  box(.5, .1, .5, darkWood, -3.05, .07, -.55);
  rbox(.56, .09, .56, .05, ochre, -1.75, .17, .78, { ry: 0 });
  rbox(.56, .5, .09, .05, ochre, -1.75, .45, 1.04, { ry: 0 });
  box(.5, .1, .5, darkWood, -1.75, .07, .78);
  rbox(.48, .08, .48, .04, mat("#6f7f8f", { map: textures.fabric({ base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 2, ry: 2 }), roughness: .94 }), -.55, .09, .95, { ry: .3 });
  /* tea tray with pot and cups beside the hearth */
  box(.4, .025, .28, ink, -2.55, .03, .25);
  sphere(.075, ceramic, -2.62, .105, .25, { sy: .82, seg: 12 });
  cyl(.012, .016, .09, 6, ceramic, -2.54, .12, .25, { rz: -1.0 });
  cyl(.035, .03, .055, 10, white, -2.45, .07, .2);
  cyl(.035, .03, .055, 10, white, -2.42, .07, .3);
  /* tansu chest, scroll and shelf along the north wall */
  box(1.6, .92, .48, midWood, -3.55, .47, -3.36);
  box(1.7, .06, .54, darkWood, -3.55, .96, -3.36);
  [.28, .52, .76].forEach(y => {
    box(1.44, .18, .03, floorWood, -3.55, y, -3.11);
    box(.16, .03, .03, iron, -3.55, y, -3.09);
  });
  cyl(.09, .11, .26, 12, ceramic, -4.05, 1.12, -3.36);
  [0, 1, 2].forEach(k => sphere(.08, k % 2 ? leafMat2 : leafMat, -4.05 + (k - 1) * .06, 1.32 + k * .05, -3.36, { seg: 8, cast: false }));
  box(.26, .2, .2, redClay, -3.1, 1.09, -3.34);
  plane(.52, 1.12, scrollMat, -3.45, 1.78, -3.64);
  box(.64, .04, .05, darkWood, -3.45, 2.36, -3.62);
  box(.64, .04, .05, darkWood, -3.45, 1.2, -3.62);
  plane(.9, 1.15, shojiMat, -2.35, 1.68, -3.64);

  /* ---------- kitchen: counters, sink, stove, shelf and prep table ---------- */
  box(3.7, .82, .58, midWood, 2.4, .44, -3.35);
  box(3.8, .06, .64, counterMat, 2.4, .88, -3.35);
  box(3.7, .1, .06, ink, 2.4, .05, -3.11, { cast: false });
  [1.05, 1.85, 2.65, 3.45].forEach(x => {
    box(.66, .62, .03, floorWood, x, .48, -3.06);
    box(.15, .025, .03, iron, x, .48, -3.04);
  });
  box(.72, .03, .5, metal, 1.35, .915, -3.34);
  box(.58, .03, .38, ink, 1.35, .936, -3.34, { cast: false });
  cyl(.022, .022, .3, 8, metal, 1.35, 1.06, -3.55);
  cyl(.018, .018, .2, 8, metal, 1.35, 1.2, -3.45, { rx: P / 2 });
  cyl(.016, .016, .08, 8, metal, 1.35, 1.17, -3.36);
  box(.72, .035, .48, ink, 2.65, .9275, -3.34);
  cyl(.16, .16, .025, 14, iron, 2.46, .9575, -3.34);
  cyl(.16, .16, .025, 14, iron, 2.85, .9575, -3.34);
  sphere(.12, iron, 2.46, 1.0675, -3.34, { sy: .7, seg: 12 });
  cyl(.1, .1, .012, 10, ink, 2.46, 1.1775, -3.34);
  cyl(.13, .13, .12, 12, metal, 2.85, 1.0175, -3.34);
  box(.42, .03, .28, engawaWood, 3.5, .925, -3.3);
  sphere(.085, leafMat2, 3.5, .965, -3.3, { sy: .5, seg: 8, cast: false });
  cyl(.07, .06, .16, 10, ceramic, 3.95, .99, -3.44);
  rbox(.3, .27, .3, .05, white, 4.15, 1.045, -3.34);
  box(.25, .02, .2, ink, 4.15, 1.19, -3.34);
  box(3.6, .48, .03, kitchenTileMat, 2.4, 1.2, -3.63);
  box(1.55, .06, .28, midWood, 1.425, 1.92, -3.49);
  box(.65, .06, .28, midWood, 3.825, 1.92, -3.49);
  [1.0, 2.05, 3.7].forEach(x => box(.06, .24, .2, darkWood, x, 1.78, -3.51));
  /* range hood and duct above the stove */
  box(.82, .15, .46, metal, 2.65, 2.13, -3.38);
  box(.2, .4, .2, metal, 2.65, 2.42, -3.5);
  [[1.25, ceramic, .22], [1.7, white, .16], [2.0, redClay, .18], [3.6, ceramic, .15], [3.9, white, .2]].forEach(([x, m, h]) => {
    cyl(.08, .075, h, 10, m, x, 1.95 + h / 2, -3.49);
  });
  /* prep table with plums in the middle of the kitchen */
  box(1.48, .08, .78, midWood, 1.65, .78, -1.75);
  [[-.62, -.3], [.62, -.3], [-.62, .3], [.62, .3]].forEach(([dx, dz]) => box(.08, .74, .08, darkWood, 1.65 + dx, .39, -1.75 + dz));
  cyl(.28, .2, .14, 14, engawaWood, 1.55, .89, -1.75);
  [[0, 0], [.12, .06], [-.1, .08], [.04, -.12], [-.13, -.06], [.14, -.08]].forEach(([dx, dz], i) => sphere(.07, i % 2 ? plumFruit : mat("#b06a4f", { map: textures.plaster({ base: "#b06a4f", rx: 1, ry: 1 }), roughness: .55 }), 1.55 + dx, .98 + (i % 2) * .03, -1.75 + dz, { sy: .9, seg: 8, cast: false }));
  cyl(.18, .18, .055, 12, midWood, .95, .45, -1.75);
  cyl(.05, .07, .4, 8, darkWood, .95, .22, -1.75);
  cyl(.18, .18, .055, 12, midWood, 2.35, .45, -1.75);
  cyl(.05, .07, .4, 8, darkWood, 2.35, .22, -1.75);
  /* steam puffs above the kettle */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const sm = basic("#ffffff", { transparent: true, opacity: .16, depthWrite: false });
    steam.push({ m: sphere(.06 + i * .015, sm, 2.46, 1.22, -3.34, { seg: 8, cast: false }), x: 2.46, y: 1.22, z: -3.34, ph: i / 3 });
  }

  /* ---------- tatami room: low table, alcove and chest ---------- */
  box(1.35, .07, .8, midWood, 2.55, .72, .75);
  [[-.58, -.32], [.58, -.32], [-.58, .32], [.58, .32]].forEach(([dx, dz]) => box(.075, .69, .075, darkWood, 2.55 + dx, .345, .75 + dz));
  box(.46, .025, .32, ink, 2.5, .766, .75);
  sphere(.09, ceramic, 2.38, .85, .75, { sy: .82, seg: 12 });
  cyl(.025, .03, .05, 8, ceramic, 2.38, .93, .75);
  cyl(.012, .016, .12, 6, ceramic, 2.29, .86, .73, { rz: -1.05 });
  cyl(.04, .034, .06, 10, white, 2.56, .82, .72);
  cyl(.04, .034, .06, 10, white, 2.66, .82, .8);
  rbox(.56, .09, .56, .04, indigo, 1.62, .06, .72, { ry: .12 });
  rbox(.56, .09, .56, .04, ochre, 3.46, .06, .76, { ry: -.16 });
  rbox(.52, .08, .52, .04, mat("#6f7f8f", { map: textures.fabric({ base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 2, ry: 2 }), roughness: .94 }), 2.55, .06, 1.62, { ry: .06 });
  /* tokonoma alcove on the east wall */
  box(.55, .14, 1.5, midWood, 4.34, .07, 1.55);
  box(.1, 2.3, .1, darkWood, 4.61, 1.15, .8);
  box(.1, .12, 1.5, darkWood, 4.61, 2.3, 1.55);
  plane(.52, 1.08, scrollMat, 4.64, 1.6, 1.55, { ry: -P / 2 });
  box(.06, .04, .64, darkWood, 4.62, 2.16, 1.55);
  box(.06, .04, .64, darkWood, 4.62, 1.04, 1.55);
  cyl(.1, .13, .24, 12, ceramic, 4.34, .26, 1.95);
  cyl(.02, .028, .52, 6, barkMat, 4.34, .62, 1.95, { rz: .18 });
  sphere(.16, blossomMats[0], 4.28, .92, 1.95, { sx: 1.15, sy: .82, sz: 1.05, seg: 8, cast: false });
  sphere(.13, blossomMats[1], 4.42, .82, 1.86, { sx: 1.1, sy: .82, seg: 8, cast: false });
  box(1.05, .78, .4, midWood, 3.82, .39, -.65);
  [.24, .48, .68].forEach(y => {
    box(.94, .16, .03, floorWood, 3.82, y, -.43);
    box(.14, .025, .03, iron, 3.82, y, -.41);
  });
  /* andon floor lamp: four posts, top and bottom rails, paper panels */
  const andonX = 4.05, andonZ = 2.1, andonW = .42, andonD = .42, andonH = .6, andonY = .014;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => box(.045, andonH, .045, darkWood, andonX + sx * andonW / 2, andonY + andonH / 2, andonZ + sz * andonD / 2));
  [-1, 1].forEach(sx => {
    box(.045, .045, andonD, darkWood, andonX + sx * andonW / 2, andonY + andonH - .022, andonZ);
    box(.045, .045, andonD, darkWood, andonX + sx * andonW / 2, andonY + .022, andonZ);
    box(andonW, .045, .045, darkWood, andonX, andonY + andonH - .022, andonZ + sx * andonD / 2);
    box(andonW, .045, .045, darkWood, andonX, andonY + .022, andonZ + sx * andonD / 2);
  });
  plane(andonW - .06, andonH - .09, paperGlowMat, andonX, andonY + andonH / 2, andonZ + andonD / 2 + .002);
  plane(andonW - .06, andonH - .09, paperGlowMat, andonX, andonY + andonH / 2, andonZ - andonD / 2 - .002, { ry: P });
  plane(andonW - .06, andonH - .09, paperGlowMat, andonX + andonW / 2 + .002, andonY + andonH / 2, andonZ, { ry: P / 2 });
  plane(andonW - .06, andonH - .09, paperGlowMat, andonX - andonW / 2 - .002, andonY + andonH / 2, andonZ, { ry: -P / 2 });

  /* ---------- bath annex interior ---------- */
  box(1.72, 1.78, .03, bathTileMat, 5.75, 1.0, -2.47);
  box(1.72, 1.78, .03, bathTileMat, 5.75, 1.0, -1.33);
  box(.03, 1.78, .2, bathTileMat, 6.62, 1.0, -2.38);
  box(.03, 1.78, .2, bathTileMat, 6.62, 1.0, -1.42);
  box(.03, 1.13, .76, bathTileMat, 6.62, .675, -1.9);
  box(.03, .03, .76, bathTileMat, 6.62, 1.875, -1.9);
  rbox(1.02, .62, 1.02, .08, white, 5.95, .34, -1.9);
  plane(.86, .86, bathWaterMat, 5.95, .665, -1.9, { rx: -P / 2, cast: false });
  [5.455, 6.445].forEach(x => box(.035, .045, 1.08, white, x, .675, -1.9));
  [-2.405, -1.395].forEach(z => box(1.02, .045, .035, white, 5.95, .675, z));
  box(.36, .2, .28, midWood, 5.05, .11, -1.56);
  cyl(.13, .11, .2, 12, white, 5.08, .1, -2.2);
  cyl(.022, .022, 1.1, 8, metal, 6.52, 1.3, -2.28);
  cyl(.07, .07, .04, 12, metal, 6.38, 1.78, -2.28, { rz: .5 });
  cyl(.02, .02, .18, 8, metal, 5.86, 1.06, -2.36, { rx: P / 2 });
  box(.5, .04, .14, white, 5.48, 1.1, -2.41);
  box(.04, .12, .04, darkWood, 5.3, 1.02, -2.45);
  box(.04, .12, .04, darkWood, 5.66, 1.02, -2.45);
  cyl(.035, .035, .12, 8, ceramic, 5.32, 1.18, -2.38);
  cyl(.03, .03, .1, 8, mat("#6d8ea2", { map: textures.stone({ photo: "stonefloor", base: "#6d8ea2", dark: "#4f6c7d", light: "#8fadc0", rx: 1, ry: 1 }), roughness: .45 }), 5.62, 1.16, -2.38);

  /* ---------- engawa bench, tea tray, bonsai and wind chime ---------- */
  box(1.25, .08, .42, midWood, -3.1, .43, 3.32);
  [[-.52, -.14], [.52, -.14], [-.52, .14], [.52, .14]].forEach(([dx, dz]) => box(.07, .36, .07, darkWood, -3.1 + dx, .23, 3.32 + dz));
  rbox(.52, .07, .48, .04, ochre, -2.88, .5, 3.32, { ry: .05 });
  box(.48, .025, .32, ink, -3.42, .4825, 3.3);
  sphere(.08, ceramic, -3.52, .575, 3.3, { sy: .84, seg: 12 });
  cyl(.014, .018, .1, 6, ceramic, -3.43, .595, 3.3, { rz: -1.0 });
  cyl(.04, .034, .06, 10, white, -3.3, .525, 3.26);
  cyl(.04, .034, .06, 10, white, -3.22, .525, 3.35);
  cyl(.2, .15, .32, 12, redClay, -4.18, .21, 3.48);
  cyl(.04, .06, .62, 8, barkMat, -4.18, .68, 3.48, { rz: .2 });
  const bonsai = sphere(.2, blossomMats[2], -4.08, 1.02, 3.46, { sx: 1.2, sy: .82, sz: 1.1, seg: 8, cast: false });
  blossoms.push({ m: bonsai, x: -4.08, y: 1.02, z: 3.46, ph: 2.7 });
  sphere(.14, leafMat, -4.28, .98, 3.52, { sx: 1.1, sy: .8, seg: 8, cast: false });
  [[.45, 3.86, .08], [.72, 3.9, -.11]].forEach(([x, z, r]) => {
    box(.12, .04, .26, midWood, x, .07, z, { ry: r });
    box(.04, .05, .1, darkWood, x, .11, z, { ry: r });
  });
  cyl(.006, .006, .2, 6, ink, 2.45, 2.52, 3.55, { cast: false });
  const chime = cyl(.035, .05, .16, 10, glassMat, 2.45, 2.05, 3.55, { cast: false });
  cyl(.01, .01, .3, 6, ink, 2.45, 2.27, 3.55);
  const chimeStrip = box(.07, .32, .012, white, 2.45, 1.74, 3.55, { cast: false });

  /* ---------- warm interior point lights ---------- */
  const hearthLight = light.point("#ffb266", 1.15, -1.75, 1.35, -.6, { distance: 8.5, decay: 1.35 });
  light.point("#ffe2bc", .5, 2.5, 2.2, -2.35, { distance: 6, decay: 1.3 });
  light.point("#ffe5bf", .45, 2.6, 2.15, .9, { distance: 6.2, decay: 1.3 });
  light.point("#e6f2ff", .45, 5.75, 2.0, -1.9, { distance: 5, decay: 1.3 });

  /* ---------- gentle animation: flames, blossoms, steam and wind chime ---------- */
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      f.m.scale.y = f.sy * (1 + Math.sin(t * 2.2 + f.ph) * .15);
      f.m.scale.x = f.m.scale.z = f.sx * (1 + Math.sin(t * 2.7 + f.ph * .7) * .08);
    }
    for (let i = 0; i < blossoms.length; i++) {
      const b = blossoms[i];
      b.m.position.x = b.x + Math.sin(t * .72 + b.ph) * .025;
      b.m.position.z = b.z + Math.cos(t * .58 + b.ph * .8) * .022;
    }
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((now * .00022 + s.ph) % 1 + 1) % 1;
      s.m.position.set(s.x + Math.sin(p * 6.28 + i * 2) * .045, s.y + p * .5, s.z + Math.cos(p * 5.1 + i) * .03);
      const sc = .7 + p * 1.3;
      s.m.scale.set(sc, sc, sc);
      s.m.material.opacity = Math.max(0, Math.sin(p * Math.PI)) * .2;
    }
    chime.rotation.z = Math.sin(t * 1.5) * .06;
    chimeStrip.rotation.z = Math.sin(t * 1.5 + .5) * .12;
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Orchard",
        title: "A thatched farmhouse above the plum orchard",
        text: "A thatched farmhouse sits above a plum orchard in the Daigo hills, with a stone wall and wide engawa facing the morning sun.",
        eye: V(7.8, 1.82, 9.4), look: V(-0.6, 1.75, -0.2), hold: 3.4
      },
      {
        key: "Engawa",
        title: "Engawa and the open shoji doors",
        text: "The timber engawa faces the plum garden, with open shoji doors leading straight into the living room and a bench for tea.",
        eye: V(.2, 1.68, 4.35), look: V(-1.4, 1.3, -.4), hold: 3.1, travel: 4.6,
        via: [V(4.6, 1.84, 7.8), V(2.0, 1.86, 5.9), V(.85, 1.72, 4.7)],
        lookVia: [V(1.2, 1.5, 2.0), V(-.2, 1.4, .6)]
      },
      {
        key: "Irori",
        title: "Sunken irori at the heart of the house",
        text: "A sunken irori hearth with an iron kettle warms the main room, framed by dark beams, old plaster and tea cushions on the timber floor.",
        eye: V(-3.7, 1.62, 1.65), look: V(-1.75, .68, -.55), hold: 3.2, travel: 5.0,
        via: [V(.8, 1.7, 2.25), V(-.35, 1.68, 1.95), V(-2.4, 1.64, 1.9)],
        lookVia: [V(-1.3, 1.1, .9), V(-1.75, .8, .1)]
      },
      {
        key: "Kitchen",
        title: "Renewed kitchen with a north window",
        text: "The kitchen pairs new timber counters and a compact sink with open shelves, a rice cooker and plums from the orchard outside.",
        eye: V(.78, 1.62, -1.18), look: V(2.45, 1.02, -3.3), hold: 3.1, travel: 4.8,
        via: [V(-1.95, 1.62, 1.1), V(-.85, 1.62, .15), V(-.35, 1.62, -1.12), V(.35, 1.62, -1.2)],
        lookVia: [V(-.4, 1.2, -.4), V(.9, 1.1, -2.2), V(2.0, 1.0, -3.1)]
      },
      {
        key: "Tatami",
        title: "Tatami room and a quiet alcove",
        text: "A bright tatami room looks onto the plum garden, with a low table, cushions and a scroll alcove kept simple for guests.",
        eye: V(.95, 1.62, 1.95), look: V(2.95, .85, .7), hold: 3.1, travel: 4.6,
        via: [V(.62, 1.64, -1.3), V(.95, 1.64, -.58), V(1.08, 1.64, .55)],
        lookVia: [V(1.6, 1.1, -1.2), V(2.3, 1.0, -.1), V(2.8, .9, .5)]
      },
      {
        key: "Bath",
        title: "Compact bath beside the kitchen",
        text: "A rebuilt bath sits in its own tiled annex, with a deep wooden tub, a low stool and a frosted window onto the side garden.",
        eye: V(5.12, 1.58, -2.14), look: V(6.0, .55, -1.85), hold: 3.2, travel: 5.2,
        via: [V(.95, 1.64, .4), V(.95, 1.64, -1.15), V(2.6, 1.64, -1.88), V(4.15, 1.62, -1.9)],
        lookVia: [V(2.4, 1.1, -1.2), V(4.7, 1.1, -1.9)]
      }
    ]
  };
};
