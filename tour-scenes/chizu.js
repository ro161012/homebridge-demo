/* Chizu, Tottori — invented 1928 thatched mountain house on the old highway.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["chizu"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky, light and mountain valley ---------- */
  sky("#8fb5ce", "#cfe1e1", "#eae5d3", { fog: "#d7e2df", fogNear: 28, fogFar: 115 });
  light.hemi("#d5e7f3", "#5e6a4b", 0.54);
  light.dir("#ffe5bd", 2.05, -8.5, 10.5, 9, { tx: 0, ty: 1, tz: 0, size: 16, map: 1024 });

  /* ---------- shared materials ---------- */
  const extPlaster = mat("#e8dfcd", { map: textures.plaster({ base: "#e8dfcd", seed: 11, rx: 3, ry: 1 }), roughness: .92 });
  const intPlaster = mat("#ece4d2", { map: textures.plaster({ base: "#ece4d2", seed: 17, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4f3a29", { map: textures.wood({ base: "#4f3a29", dark: "#302419", light: "#6c523b", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#7c5a3d", { map: textures.wood({ base: "#7c5a3d", dark: "#573e2a", light: "#9b7652", planks: 6, rx: 3, ry: 2 }), roughness: .78 });
  const floorWood = mat("#ffffff", { map: textures.wood({ base: "#b28557", dark: "#8a633d", light: "#caa272", planks: 8, rx: 4, ry: 4, seed: 5 }), roughness: .65 });
  const tatami = mat("#ffffff", { map: textures.tatami({ base: "#b3ac7d", dark: "#7a7751", rx: 2, ry: 2, seed: 3 }), roughness: .95 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#9b7c50", dark: "#6a5233", light: "#c3a36c", rx: 4, ry: 3, seed: 7 }), roughness: .96 });
  const ridgeMat = mat("#6f5738", { map: textures.thatch({ base: "#6f5738", dark: "#4a3a25", light: "#8a6f4a", rx: 6, ry: 1, seed: 9 }), roughness: .95 });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#948f82", dark: "#6b675d", light: "#b2ac9e", rx: 2, ry: 2 }), roughness: .95 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#7d8a55", dark: "#5c6a3d", light: "#9aa66f", rx: 14, ry: 10, seed: 4 }), roughness: .97 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#aca595", dark: "#8c8577", light: "#c9c2b2", rx: 4, ry: 1 }), roughness: .95 });
  const earthMat = mat("#8a745a", { map: textures.gravel({ photo: "doma", base: "#8f785d", dark: "#6d5b45", light: "#b1997b", rx: 3, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0e2", frame: "#5a422f" }), roughness: .95, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe4ea", { transparent: true, opacity: .2, depthWrite: false, side: "double", fog: false });
  const ironMat = mat("#2d3032", { map: textures.plaster({ photo: "metal", base: "#3a3d40", rx: 2, ry: 2 }), roughness: .45, metalness: .55 });
  const metalMat = mat("#cdd2d3", { map: textures.plaster({ photo: "metal", base: "#cdd2d3", rx: 2, ry: 2 }), roughness: .35, metalness: .5 });
  const ceramicMat = mat("#3b4a43", { map: textures.plaster({ photo: "stonefloor", base: "#3b4a43", rx: 1, ry: 1 }), roughness: .35 });
  const whiteMat = mat("#eceae3", { map: textures.plaster({ photo: "plaster", base: "#eceae3", rx: 1, ry: 1 }), roughness: .55 });
  const indigo = mat("#3a4a63", { map: textures.fabric({ base: "#3a4a63", dark: "#263246", light: "#536987", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#b38b4f", { map: textures.fabric({ base: "#b38b4f", dark: "#876531", light: "#ccab72", rx: 3, ry: 3 }), roughness: .93 });
  const leafMat = mat("#4e7245", { map: textures.grass({ photo: "grass", base: "#4e7245", dark: "#365438", light: "#6a8c5e", rx: 2, ry: 2 }), roughness: .95 });
  const leafMat2 = mat("#648452", { map: textures.grass({ photo: "grass", base: "#648452", dark: "#48633c", light: "#84a36c", rx: 2, ry: 2 }), roughness: .95 });
  const mapleMat = mat("#c9663a", { map: textures.grass({ photo: false, base: "#c9663a", dark: "#9a4426", light: "#e08a58", rx: 2, ry: 2 }), roughness: .9 });
  const mapleMat2 = mat("#d98a45", { map: textures.grass({ photo: false, base: "#d98a45", dark: "#a8622c", light: "#efb070", rx: 2, ry: 2 }), roughness: .9 });
  const trunkMat = mat("#5b4634", { map: textures.wood({ photo: "bark", base: "#5b4634", dark: "#3e2f22", light: "#7a614a", rx: 2, ry: 2 }), roughness: .9 });
  const cedarMats = [mat("#365a43", { map: textures.grass({ photo: "grass", base: "#365a43", dark: "#243f2f", light: "#4d7559", rx: 2, ry: 2 }), roughness: .96 }), mat("#41684c", { map: textures.grass({ photo: "grass", base: "#41684c", dark: "#2c4c37", light: "#5a8566", rx: 2, ry: 2 }), roughness: .96 }), mat("#2f503b", { map: textures.grass({ photo: "grass", base: "#2f503b", dark: "#1f3829", light: "#456b52", rx: 2, ry: 2 }), roughness: .96 })];
  const ceilMat = mat("#6f573d", { map: textures.wood({ base: "#7a6248", dark: "#5a4733", light: "#91795c", planks: 10, rx: 6, ry: 5, seed: 13 }), roughness: .86 });
  const bathTileMat = mat("#ffffff", { map: textures.plaster({ photo: "walltile", base: "#ddd5c3", rx: 4, ry: 2 }), roughness: .52 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#b9b1a0", dark: "#928a7a", light: "#d6cfc0", rx: 3, ry: 2 }), roughness: .7 });
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#f6efdf"); bg.addColorStop(.55, "#efe5cf"); bg.addColorStop(1, "#e4d8bf");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 260; i++) { g.fillStyle = r() > .5 ? "rgba(255,252,240,.20)" : "rgba(140,120,88,.07)"; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 5); }
    g.strokeStyle = "#b9aa8c"; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6);
    g.strokeStyle = "rgba(120,100,70,.35)"; g.lineWidth = 1; g.strokeRect(9, 9, w - 18, h - 18);
    const mist = g.createLinearGradient(0, h * .42, 0, h * .72);
    mist.addColorStop(0, "rgba(255,250,236,0)"); mist.addColorStop(.6, "rgba(255,250,236,.55)"); mist.addColorStop(1, "rgba(255,250,236,0)");
    g.fillStyle = mist; g.fillRect(10, h * .42, w - 20, h * .3);
    g.fillStyle = "rgba(62,58,50,.82)"; g.beginPath(); g.moveTo(14, 132); g.lineTo(38, 74); g.lineTo(54, 104); g.lineTo(72, 52); g.lineTo(92, 98); g.lineTo(108, 78); g.lineTo(118, 132); g.closePath(); g.fill();
    g.fillStyle = "rgba(96,90,78,.72)"; g.beginPath(); g.moveTo(22, 146); g.lineTo(50, 118); g.lineTo(76, 136); g.lineTo(100, 112); g.lineTo(112, 146); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,248,230,.55)"; g.beginPath(); g.moveTo(10, 140); g.quadraticCurveTo(64, 128, 118, 142); g.lineTo(118, 152); g.quadraticCurveTo(64, 140, 10, 152); g.closePath(); g.fill();
    g.fillStyle = "rgba(190,74,48,.85)"; g.beginPath(); g.arc(96, 44, 7, 0, 7); g.fill();
    g.fillStyle = "#b33a26"; g.fillRect(98, 160, 9, 9);
    g.fillStyle = "rgba(60,50,40,.55)"; g.fillRect(101, 162, 1, 5); g.fillRect(103, 162, 1, 5);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .92 });
  const waterTex = textures.water({ base: "#6f979b", light: "#b6d3d4", dark: "#41676d", rx: 2, ry: 2, seed: 5 });
  const bathWater = mat("#9dc0c4", { map: waterTex, roughness: .12, metalness: .18, transparent: true, opacity: .84 });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- valley, old highway and terraced garden ---------- */
  plane(70, 60, grassMat, 0, -.035, -6, { rx: -Math.PI / 2 });
  plane(70, 3.8, gravelMat, 0, .008, 9.2, { rx: -Math.PI / 2 });
  box(70, .004, .26, mat("#8c8170", { map: textures.gravel({ photo: "stonefloor", base: "#8c8170", dark: "#6e6557", light: "#a89d8a", rx: 2, ry: 1 }), roughness: .95 }), 0, .014, 8.55, { cast: false });
  box(70, .004, .26, mat("#8c8170", { map: textures.gravel({ photo: "stonefloor", base: "#8c8170", dark: "#6e6557", light: "#a89d8a", rx: 2, ry: 1 }), roughness: .95 }), 0, .014, 9.85, { cast: false });
  box(35.3, .46, .32, stoneMat, -17.35, .22, 6.75, { cast: false });
  box(33.1, .46, .32, stoneMat, 18.45, .22, 6.75, { cast: false });
  box(1.4, .18, .5, stoneMat, 1.1, .09, 6.6, { cast: false });
  box(1.4, .12, .5, stoneMat, 1.1, .055, 7.06, { cast: false });
  [[-0.2, 5.85, -.06], [-0.8, 5.2, -.12], [-1.15, 4.55, .08], [-1.05, 4.0, .04]].forEach(([x, z, ry]) => box(.95, .07, .52, stoneMat, x, .035, z, { ry, cast: false }));

  const hillMatA = mat("#5b7a5c", { map: textures.grass({ photo: "grass", base: "#5b7a5c", dark: "#3f5a42", light: "#78967a", rx: 12, ry: 8 }), roughness: .96 }), hillMatB = mat("#4e6d55", { map: textures.grass({ photo: "grass", base: "#4e6d55", dark: "#344c3b", light: "#6a8a70", rx: 12, ry: 8 }), roughness: .96 });
  sphere(30, hillMatA, -26, 4.5, -44, { sx: 1.25, sy: .45, sz: .85, seg: 22, cast: false, receive: false });
  sphere(29, hillMatB, 3, 5.2, -48, { sx: 1.3, sy: .48, sz: .85, seg: 22, cast: false, receive: false });
  sphere(27, hillMatA, 31, 4.2, -40, { sx: 1.2, sy: .44, sz: .82, seg: 22, cast: false, receive: false });
  function cedar(x, z, h, tone) {
    cyl(.08, .15, h * .48, 8, trunkMat, x, h * .24, z, { cast: false, receive: false });
    const m = cedarMats[tone % 3], rad = h * .19;
    for (let k = 0; k < 5; k++) cyl(0, rad * (1 - k * .18), h * (.28 - k * .028), 9, m, x + (k % 2 ? .05 : -.05), h * (.40 + k * .14), z + ((k % 3) - 1) * .04, { cast: false, receive: false });
  }
  [[-11, -7, 5.6, 0], [-6.4, -9, 6.2, 1], [-1.5, -9.5, 5.4, 2], [4.2, -9, 6.0, 0], [9.6, -7.5, 5.2, 1], [13, 1.5, 4.8, 2], [-12.5, 2.5, 5.0, 1], [-8.5, 4.5, 4.2, 2]].forEach(([x, z, h, t]) => cedar(x, z, h, t));

  const sway = [];
  function shrub(x, z, r, m, i) {
    const s = sphere(r, m, x, r * .62, z, { sx: 1.25, sy: .82, sz: 1.0, seg: 9, cast: false, receive: false });
    sway.push({ m: s, y: r * .62, ph: x * .7 + i });
  }
  [-5.2, -4.1, -3.0, -1.9, 2.35, 4.4, 5.4].forEach((x, i) => shrub(x, 6.15 - (i % 2) * .22, .38 + (i % 3) * .07, i % 2 ? leafMat : leafMat2, i));
  [-6.8, -5.8, 7.2, 8.3].forEach((x, i) => shrub(x, 5.6 + (i % 2) * .35, .52 + (i % 2) * .1, i % 2 ? leafMat2 : leafMat, i + 9));
  shrub(-4.9, 4.35, .34, leafMat, 21); shrub(-5.7, 4.9, .28, leafMat2, 22);

  /* Japanese maple in the garden */
  cyl(.13, .2, 2.1, 8, trunkMat, 5.9, 1.05, 5.05, { cast: false });
  [[.5, .55, .55, 1.75], [-.5, .7, -.35, 1.9], [.3, .85, -.22, 1.7]].forEach(([dx, dy, rz], i) => cyl(.035, .06, 1.15, 6, trunkMat, 5.9 + dx * .7, 2.0 + dy * .45, 5.05, { rz, ry: i * 1.7, cast: false }));
  [[5.55, 3.0, 4.85, .46, mapleMat], [6.35, 3.2, 5.15, .44, mapleMat2], [5.95, 3.55, 5.4, .42, mapleMat], [6.7, 2.85, 4.75, .36, mapleMat2], [5.2, 2.7, 5.45, .34, mapleMat], [6.0, 2.75, 4.7, .32, mapleMat2], [6.55, 3.45, 4.95, .3, mapleMat], [5.65, 3.35, 5.55, .3, mapleMat2], [6.15, 3.0, 5.65, .28, mapleMat]].forEach(([x, y, z, r, m], i) => {
    const s = sphere(r, m, x, y, z, { sx: 1.15, sy: .8, sz: 1.05, seg: 8, cast: false, receive: false });
    sway.push({ m: s, y, ph: i * 1.3 + 4 });
  });

  /* stone lantern and old-highway markers */
  cyl(.32, .4, .22, 8, stoneMat, 3.2, .11, 5.15, { cast: false });
  cyl(.13, .17, .95, 8, stoneMat, 3.2, .69, 5.15, { cast: false });
  box(.42, .32, .42, stoneMat, 3.2, 1.32, 5.15, { cast: false });
  const lanternGlow = basic("#ffe4ae", { fog: false });
  box(.16, .16, .03, lanternGlow, 3.2, 1.32, 5.37, { cast: false });
  box(.16, .16, .03, lanternGlow, 3.2, 1.32, 4.93, { cast: false });
  box(.03, .16, .16, lanternGlow, 3.43, 1.32, 5.15, { cast: false });
  box(.03, .16, .16, lanternGlow, 2.97, 1.32, 5.15, { cast: false });
  cyl(.05, .48, .3, 4, stoneMat, 3.2, 1.63, 5.15, { ry: Math.PI / 4, cast: false });
  sphere(.085, stoneMat, 3.2, 1.83, 5.15, { cast: false });
  box(.14, 1.7, .14, darkWood, -3.4, .85, 7.55);
  box(.14, 1.7, .14, darkWood, -2.6, .85, 7.55);
  box(1.5, .28, .06, midWood, -3.0, 1.55, 7.55);
  box(.35, .8, .25, stoneMat, 3.4, .4, 7.6, { ry: .2 });

  /* ---------- house shell with real window and door openings ---------- */
  const woodDoor = (x, z) => {
    box(.07, 1.92, .06, darkWood, x - .275, .96, z);
    box(.07, 1.92, .06, darkWood, x + .275, .96, z);
    box(.48, .08, .06, darkWood, x, 1.88, z);
    box(.48, .08, .06, darkWood, x, 1.0, z);
    box(.48, .08, .06, darkWood, x, .08, z);
    box(.48, .84, .025, shojiMat, x, 1.44, z);
    box(.48, .84, .03, midWood, x, .54, z);
    for (let i = 0; i < 3; i++) box(.48, .022, .04, darkWood, x, 1.16 + i * .24, z);
    box(.022, .84, .04, darkWood, x, 1.44, z);
  };
  woodDoor(-1.30, 3.78); woodDoor(-.70, 3.82);
  box(1.34, .04, .2, stoneMat, -1.0, .02, 3.84, { cast: false });

  /* left shoji window in the living room */
  box(.06, 1.28, .86, shojiMat, -4.80, 1.50, .03);
  box(.06, 1.28, .86, shojiMat, -4.80, 1.50, .93);
  box(.13, .10, 1.86, darkWood, -4.80, 2.15, .5);
  box(.13, .10, 1.86, darkWood, -4.80, .86, .5);
  box(.13, 1.30, .10, darkWood, -4.80, 1.50, -.39);
  box(.13, 1.30, .10, darkWood, -4.80, 1.50, 1.39);
  box(.10, 1.28, .06, darkWood, -4.80, 1.50, .48);

  /* front shoji window in the living room */
  box(.86, 1.06, .06, shojiMat, -3.59, 1.55, 3.80);
  box(.86, 1.06, .06, shojiMat, -2.71, 1.55, 3.80);
  box(1.86, .10, .13, darkWood, -3.15, 2.10, 3.80);
  box(1.86, .10, .13, darkWood, -3.15, 1.0, 3.80);
  box(.10, 1.1, .13, darkWood, -4.03, 1.55, 3.80);
  box(.10, 1.1, .13, darkWood, -2.27, 1.55, 3.80);
  box(.06, 1.06, .11, darkWood, -3.15, 1.55, 3.80);
  box(.12, .05, 1.9, midWood, -4.70, .84, .5, { cast: false });
  box(1.9, .05, .12, midWood, -3.15, .98, 3.70, { cast: false });

  /* kitchen window opening */
  box(1.62, .82, .04, glassMat, 2.95, 1.60, 3.80);
  box(1.8, .08, .12, darkWood, 2.95, 2.05, 3.80);
  box(1.8, .08, .12, darkWood, 2.95, 1.15, 3.80);
  box(.08, .9, .12, darkWood, 2.10, 1.60, 3.80);
  box(.08, .9, .12, darkWood, 3.80, 1.60, 3.80);
  box(.055, .82, .08, darkWood, 2.95, 1.60, 3.80);
  box(1.9, .08, .22, midWood, 2.95, 1.10, 3.87);

  /* outer walls: front pieces, left with shoji opening, back, solid right */
  wallZ(-3.4, -0.4, -4.8, 0, 2.45, .16, extPlaster);
  wallZ(1.4, 3.8, -4.8, 0, 2.45, .16, extPlaster);
  wallZ(-0.4, 1.4, -4.8, 0, 0.85, .16, extPlaster);
  wallZ(-0.4, 1.4, -4.8, 2.15, 2.45, .16, extPlaster);
  wallZ(-3.4, 3.8, 4.8, 0, 2.45, .16, extPlaster);
  wallX(-4.8, 4.8, -3.4, 0, 2.45, .16, extPlaster);
  wallX(-4.8, -4.05, 3.8, 0, 2.45, .16, extPlaster);
  wallX(-4.05, -2.25, 3.8, 0, 1.0, .16, extPlaster);
  wallX(-4.05, -2.25, 3.8, 2.1, 2.45, .16, extPlaster);
  wallX(-2.25, -1.6, 3.8, 0, 2.45, .16, extPlaster);
  wallX(-1.6, -.4, 3.8, 1.95, 2.45, .16, extPlaster);
  wallX(-.4, 2.1, 3.8, 0, 2.45, .16, extPlaster);
  wallX(2.1, 3.8, 3.8, 0, 1.15, .16, extPlaster);
  wallX(2.1, 3.8, 3.8, 2.05, 2.45, .16, extPlaster);
  wallX(3.8, 4.8, 3.8, 0, 2.45, .16, extPlaster);
  [4.72, 2.05, 0.0, -1.55, -2.15, -4.72].forEach(x => box(.13, 2.45, .07, darkWood, x, 1.225, 3.895, { cast: false }));
  box(9.55, .14, .07, darkWood, 0, 2.36, 3.895, { cast: false });
  [[-4.82, -3.42], [4.82, -3.42], [4.82, 3.82], [-4.82, 3.82]].forEach(([x, z]) => box(.17, 2.45, .17, darkWood, x, 1.225, z));

  /* front step and gravel landing */
  box(1.8, .11, .65, stoneMat, -1.0, .065, 4.16, { cast: false });
  box(2.6, .03, 1.4, gravelMat, -1.0, .01, 4.72, { rx: -Math.PI / 2, cast: false });

  /* ---------- floors, ceiling and beams ---------- */
  plane(9.5, 7.15, floorWood, 0, -.015, .2, { rx: -Math.PI / 2 });
  plane(4.55, 2.95, tatami, -2.35, .02, .44, { rx: -Math.PI / 2 });
  plane(4.45, 2.18, tatami, -2.4, .02, -2.21, { rx: -Math.PI / 2 });
  plane(2.05, 2.35, tatami, 3.58, .02, -2.1, { rx: -Math.PI / 2 });
  plane(4.68, 4.72, floorWood, 2.37, .015, 1.32, { rx: -Math.PI / 2 });
  plane(2.14, 2.08, bathFloor, 1.24, .02, -2.24, { rx: -Math.PI / 2 });
  plane(2.42, 1.68, earthMat, -1.22, .01, 2.94, { rx: -Math.PI / 2 });
  box(2.42, .12, .18, midWood, -1.22, .06, 2.06);
  box(9.55, .06, 7.1, ceilMat, 0, 2.47, .16);
  [-4.5, -3.3, -2.1, -.9, .3, 1.5].forEach(z => box(4.4, .13, .16, darkWood, -2.42, 2.34, z));
  [-4.6, -2.7, -.8, 1.1, 3.0].forEach(z => box(4.5, .13, .16, darkWood, 2.38, 2.34, z));
  box(.16, 2.34, .16, darkWood, -.02, 1.17, 2.22);

  /* ---------- thatched roof, gables and ridge ---------- */
  box(10.8, .48, 5.45, thatchMat, 0, 3.78, 2.43, { rx: .545 });
  box(10.8, .48, 5.45, thatchMat, 0, 3.78, -2.03, { rx: -.545 });
  cyl(.34, .34, 11.0, 12, ridgeMat, 0, 5.13, .2, { rz: Math.PI / 2 });
  [-4.4, -2.2, 0, 2.2, 4.4].forEach(x => box(.16, .14, .9, darkWood, x, 5.22, .2, { cast: false }));
  [4.2, 3.5, 2.8, 2.1, 1.4, .65].forEach((d, i) => {
    const y = 2.66 + i * .42;
    box(.16, .42, d, extPlaster, 4.82, y, .2, { cast: false });
    box(.16, .42, d, extPlaster, -4.82, y, .2, { cast: false });
  });
  [1, -1].forEach(s => {
    box(.12, .20, 5.48, darkWood, 5.44 * s, 3.77, 2.43, { rx: .545, cast: false });
    box(.12, .20, 5.48, darkWood, 5.44 * s, 3.77, -2.03, { rx: -.545, cast: false });
  });
  /* eave rafters, fascia, gutters, downpipes and gable vents */
  for (let x = -5.0; x <= 5.01; x += 1.0) {
    box(.07, .08, 1.05, darkWood, x, 2.31, 4.30, { rx: .545, cast: false });
    box(.07, .08, 1.05, darkWood, x, 2.31, -3.90, { rx: -.545, cast: false });
  }
  box(10.9, .14, .07, darkWood, 0, 2.20, 4.78, { cast: false });
  box(10.9, .14, .07, darkWood, 0, 2.20, -4.38, { cast: false });
  cyl(.07, .07, 10.9, 8, ironMat, 0, 2.10, 4.86, { rz: Math.PI / 2, cast: false });
  cyl(.07, .07, 10.9, 8, ironMat, 0, 2.10, -4.46, { rz: Math.PI / 2, cast: false });
  cyl(.05, .05, 2.2, 8, ironMat, 5.35, 1.05, 4.86, { cast: false });
  cyl(.05, .05, 2.2, 8, ironMat, -5.35, 1.05, 4.86, { cast: false });
  cyl(.05, .05, 2.2, 8, ironMat, 5.35, 1.05, -4.46, { cast: false });
  cyl(.05, .05, 2.2, 8, ironMat, -5.35, 1.05, -4.46, { cast: false });
  [1, -1].forEach(s => {
    box(.05, .46, .72, darkWood, 4.91 * s, 3.55, .2, { cast: false });
    for (let k = 0; k < 4; k++) box(.06, .04, .6, midWood, 4.92 * s, 3.38 + k * .11, .2, { cast: false });
  });

  /* ---------- interior partitions ---------- */
  wallX(-4.7, -3.0, -1.05, 0, 2.2, .12, intPlaster);
  wallX(-1.4, -.05, -1.05, 0, 2.2, .12, intPlaster);
  box(.15, 2.2, .17, darkWood, -3.02, 1.1, -1.05);
  box(.15, 2.2, .17, darkWood, -1.38, 1.1, -1.05);
  box(1.78, .14, .17, darkWood, -2.2, 2.17, -1.05);
  wallZ(-1.05, 0.0, .05, 0, 2.2, .12, intPlaster);
  wallZ(1.2, 2.2, .05, 0, 2.2, .12, intPlaster);
  box(.17, 2.2, .13, darkWood, .05, 1.1, -.02);
  box(.17, 2.2, .13, darkWood, .05, 1.1, 1.22);
  box(.17, .14, 1.24, darkWood, .05, 2.17, .6);
  wallZ(-3.3, -1.15, 2.34, 0, 2.2, .12, intPlaster);
  wallX(.08, 1.2, -1.15, 0, 2.2, .12, intPlaster);
  wallX(2.05, 2.4, -1.15, 0, 2.2, .12, intPlaster);
  box(.9, .18, .15, darkWood, 1.62, 2.11, -1.15);
  wallZ(-3.3, -2.35, 2.55, 0, 2.1, .12, intPlaster);
  wallZ(-1.4, -.85, 2.55, 0, 2.1, .12, intPlaster);
  box(.16, 2.1, .13, darkWood, 2.55, 1.05, -2.36);
  box(.16, 2.1, .13, darkWood, 2.55, 1.05, -1.39);
  wallX(2.55, 3.05, -.85, 0, 2.1, .12, intPlaster);
  wallX(4.0, 4.72, -.85, 0, 2.1, .12, intPlaster);
  box(.14, .16, .9, darkWood, 2.55, 2.06, -1.86);

  /* ---------- irori living room ---------- */
  const IZ = .35;
  rbox(1.26, .09, .17, .015, darkWood, -2.35, .072, IZ - .55);
  rbox(1.26, .09, .17, .015, darkWood, -2.35, .072, IZ + .55);
  rbox(.17, .09, .93, .015, darkWood, -2.35 - .55, .072, IZ);
  rbox(.17, .09, .93, .015, darkWood, -2.35 + .55, .072, IZ);
  box(.96, .055, .94, mat("#5b554d", { map: textures.gravel({ photo: "ash", base: "#5b554d", dark: "#3e3a35", light: "#7a7368", rx: 2, ry: 2 }), roughness: .96 }), -2.35, .06, IZ);
  cyl(.055, .06, .62, 7, darkWood, -2.55, .15, IZ - .06, { rx: Math.PI / 2, rz: .25 });
  cyl(.05, .055, .55, 7, darkWood, -2.16, .15, IZ + .08, { rx: Math.PI / 2, rz: -.3 });
  const emberMat = mat("#ff6a18", { roughness: .6, emissive: "#ff4a08", emissiveIntensity: 1.1 });
  sphere(.09, emberMat, -2.38, .12, IZ, { sy: .45, seg: 8, cast: false });
  sphere(.065, emberMat, -2.2, .11, IZ + .1, { sy: .4, seg: 8, cast: false });
  const flames = [];
  [[-2.50, IZ - .07, .25, .34], [-2.22, IZ + .05, .2, .26], [-2.40, IZ + .25, .18, .22]].forEach(([x, z, r, h], i) => {
    const fm = basic("#ff8a2a", { transparent: true, opacity: .82, depthWrite: false });
    const f = cyl(0, r * .32, h, 6, fm, x, .14 + h * .35, z, { cast: false });
    flames.push({ m: f, baseY: .14 + h * .35, ph: i * 2.1 });
  });
  /* firewood stack beside the hearth */
  [[-3.12, .075, .98], [-3.12, .075, 1.12], [-3.12, .185, 1.05]].forEach(([x, y, z]) => cyl(.055, .06, .62, 8, trunkMat, x, y, z, { rx: Math.PI / 2, cast: false }));
  cyl(.012, .012, 1.16, 6, darkWood, -2.35, 1.9, IZ, { cast: false });
  cyl(.018, .018, .2, 6, ironMat, -2.35, 1.28, IZ, { cast: false });
  const kettle = sphere(.17, ironMat, -2.35, 1.06, IZ, { sy: .72, seg: 12 });
  cyl(.11, .11, .03, 12, ironMat, -2.35, 1.185, IZ);
  sphere(.03, ironMat, -2.35, 1.215, IZ, { seg: 8 });
  cyl(.025, .032, .25, 8, ironMat, -2.16, 1.09, IZ, { rz: -.85 });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.06 + i * .015, basic("#ffffff", { transparent: true, opacity: .12, depthWrite: false }), -2.05, 1.2, IZ, { seg: 8, cast: false });
    steam.push({ m: sp, ph: i / 4 });
  }
  rbox(.55, .07, .55, .04, indigo, -3.35, .065, IZ);
  rbox(.55, .07, .55, .04, ochre, -1.35, .065, IZ);
  rbox(.55, .07, .55, .04, ochre, -2.35, .065, IZ - .82);
  rbox(.55, .07, .55, .04, indigo, -2.35, .065, IZ + .95);
  rbox(.55, .82, .95, .02, darkWood, -4.22, .41, -.62);
  [.23, .43, .63].forEach(y => box(.025, .16, .78, midWood, -3.935, y, -.62));
  [.23, .43, .63].forEach(y => sphere(.022, ironMat, -3.91, y, -.62, { seg: 6 }));
  box(.55, .92, .04, scrollMat, -4.12, 1.42, -0.985);
  cyl(.05, .05, .16, 10, darkWood, -4.0, 1.98, -0.98, { rz: Math.PI / 2 });
  const andonPaper = mat("#fff0d2", { map: textures.plaster({ photo: "paper", base: "#fff0d2", rx: 1, ry: 1 }), roughness: .85, emissive: "#ffdca4", emissiveIntensity: .28, side: "double" });
  box(.3, .04, .3, darkWood, -3.98, .04, 1.62);
  [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => box(.03, .72, .03, darkWood, -3.98 + dx, .4, 1.62 + dz));
  box(.24, .62, .24, andonPaper, -3.98, .4, 1.62);
  box(.32, .04, .32, darkWood, -3.98, .77, 1.62);

  /* ---------- back-left tatami room ---------- */
  rbox(1.25, .07, .78, .02, darkWood, -2.8, .34, -2.2);
  [[-.52, -.3], [.52, -.3], [-.52, .3], [.52, .3]].forEach(([dx, dz]) => rbox(.08, .31, .08, .012, darkWood, -2.8 + dx, .155, -2.2 + dz));
  rbox(.52, .025, .34, .01, mat("#c9b995", { map: textures.wood({ photo: "table", base: "#c9b995", dark: "#a8956f", light: "#e0d2b2", rx: 1, ry: 1 }), roughness: .6 }), -2.8, .385, -2.2);
  sphere(.075, ceramicMat, -2.9, .47, -2.2, { sy: .86, seg: 10 });
  cyl(.028, .028, .035, 10, whiteMat, -2.74, .41, -2.27);
  cyl(.028, .028, .035, 10, whiteMat, -2.66, .41, -2.14);
  rbox(.5, .07, .5, .035, ochre, -2.8, .06, -1.5);
  rbox(.5, .07, .5, .035, indigo, -2.8, .06, -2.9);
  rbox(.5, .07, .5, .035, indigo, -3.52, .06, -2.2);
  rbox(1.3, .12, .52, .02, midWood, -1.0, .06, -3.1);
  box(.52, .95, .035, scrollMat, -1.0, 1.35, -3.29);
  cyl(.085, .07, .26, 10, ceramicMat, -0.55, .25, -3.1);
  cyl(.012, .018, .55, 6, darkWood, -0.55, .56, -3.1, { rz: .14 });
  sphere(.07, leafMat, -0.48, .76, -3.1, { seg: 7, sy: .8 });
  sphere(.055, mapleMat2, -0.61, .8, -3.08, { seg: 7 });
  rbox(.45, .65, .8, .02, midWood, -4.35, .325, -2.75);
  box(.025, .32, .66, darkWood, -4.11, .42, -2.75);

  /* ---------- back-right tatami room ---------- */
  rbox(1.1, .06, .55, .02, darkWood, 3.55, .32, -2.85);
  [[-.44, -.2], [.44, -.2], [-.44, .2], [.44, .2]].forEach(([dx, dz]) => rbox(.07, .29, .07, .012, darkWood, 3.55 + dx, .145, -2.85 + dz));
  rbox(.42, .03, .28, .01, whiteMat, 3.55, .365, -2.85);
  rbox(.5, .07, .5, .035, ochre, 3.55, .06, -2.1);
  box(.5, .9, .035, scrollMat, 3.6, 1.35, -3.29);
  rbox(.6, .55, .05, .015, darkWood, 3.55, .42, -3.28);
  rbox(.42, .07, .35, .015, midWood, 4.3, .25, -1.3);

  /* ---------- kitchen ---------- */
  rbox(3.1, .78, .62, .02, mat("#c7b294", { map: textures.wood({ base: "#c7b294", dark: "#a08b6f", light: "#dcccb0", planks: 4, rx: 3, ry: 1 }), roughness: .75 }), 2.65, .47, 3.38);
  box(3.0, .08, .5, darkWood, 2.65, .04, 3.42, { cast: false });
  rbox(3.18, .07, .68, .015, mat("#7b6650", { map: textures.wood({ photo: "table", base: "#7b6650", dark: "#5a4a39", light: "#9a8268", rx: 3, ry: 1 }), roughness: .45 }), 2.65, .895, 3.38);
  box(1.0, .5, .02, bathTileMat, 1.6, 1.18, 3.71, { cast: false });
  box(.4, .5, .02, bathTileMat, 4.0, 1.18, 3.71, { cast: false });
  [1.47, 2.26, 3.05, 3.84].forEach(x => { box(.72, .68, .03, midWood, x, .44, 3.055); sphere(.025, ironMat, x + .25, .48, 3.03, { seg: 6 }); });
  box(.55, .055, .38, metalMat, 2.55, .93, 3.36);
  box(.45, .045, .28, mat("#7e8a8b", { map: textures.plaster({ photo: "metal", base: "#7e8a8b", rx: 1, ry: 1 }), roughness: .2, metalness: .4 }), 2.55, .945, 3.36);
  cyl(.017, .017, .28, 8, metalMat, 2.55, 1.1, 3.56);
  box(.05, .04, .24, metalMat, 2.55, 1.24, 3.45);
  box(.04, .1, .04, metalMat, 2.64, 1.1, 3.56);
  box(.55, .06, .42, ironMat, 3.62, .93, 3.36);
  cyl(.16, .17, .18, 14, ceramicMat, 3.62, 1.05, 3.36);
  cyl(.17, .17, .025, 14, darkWood, 3.62, 1.155, 3.36);
  sphere(.03, darkWood, 3.62, 1.19, 3.36, { seg: 8 });
  box(.42, .03, .28, midWood, 3.02, .945, 3.28);
  box(.18, .02, .035, ironMat, 2.95, .965, 3.27, { ry: .3 });
  cyl(.06, .05, .07, 10, whiteMat, 3.25, .96, 3.48);
  rbox(.26, .05, 1.2, .012, midWood, 4.55, 1.55, 2.3);
  [[1.9, 1.645], [2.3, 1.645], [2.7, 1.645]].forEach(([z, y]) => cyl(.055, .05, .14, 9, ceramicMat, 4.53, y, z));
  [1.585, 1.605, 1.625].forEach(y => cyl(.09, .09, .02, 12, whiteMat, 4.53, y, 2.1));
  const fridgeMat = mat("#e8e6df", { map: textures.plaster({ photo: "plaster", base: "#e8e6df", rx: 1, ry: 1 }), roughness: .5 });
  rbox(.62, 1.4, .6, .035, fridgeMat, 4.2, .7, 1.38);
  rbox(.6, .66, .045, .02, fridgeMat, 4.2, 1.04, 1.055);
  rbox(.6, .64, .045, .02, fridgeMat, 4.2, .36, 1.055);
  box(.035, .34, .04, metalMat, 4.02, 1.04, 1.02);
  box(.035, .32, .04, metalMat, 4.02, .36, 1.02);
  rbox(1.35, .06, .78, .02, midWood, 2.75, .72, 1.7);
  [[-.58, -.32], [.58, -.32], [-.58, .32], [.58, .32]].forEach(([dx, dz]) => rbox(.08, .69, .08, .012, darkWood, 2.75 + dx, .345, 1.7 + dz));
  rbox(.5, .025, .32, .01, darkWood, 2.75, .765, 1.7);
  sphere(.06, ceramicMat, 2.68, .815, 1.68, { sy: .75, seg: 9 });
  cyl(.032, .032, .05, 10, whiteMat, 2.9, .795, 1.75);
  cyl(.012, .012, .62, 6, darkWood, 2.75, 2.11, 1.7, { cast: false });
  cyl(.045, .24, .18, 16, mat("#fff2d8", { map: textures.plaster({ photo: "paper", base: "#fff2d8", rx: 1, ry: 1 }), roughness: .8, emissive: "#ffe3ae", emissiveIntensity: .36, side: "double" }), 2.75, 1.72, 1.7);

  /* ---------- doma entry ---------- */
  rbox(.38, .75, .9, .02, midWood, -2.22, .375, 3.0);
  box(.025, .3, .78, darkWood, -2.02, .42, 3.0);
  [[-1.58, 2.36, .06], [-1.42, 2.38, -.05]].forEach(([x, z, ry]) => { box(.1, .035, .24, darkWood, x, .03, z, { ry }); box(.1, .06, .04, darkWood, x, .075, z - .1, { ry }); });
  cyl(.14, .12, .5, 10, ceramicMat, -2.15, .25, 3.55);
  cyl(.017, .017, .86, 6, mat("#3b4a5c", { map: textures.fabric({ base: "#3b4a5c", dark: "#283548", light: "#566b84", rx: 1, ry: 1 }), roughness: .6 }), -2.15, .68, 3.55, { rz: .08 });
  cyl(.02, .02, .86, 6, mat("#7a3b2c", { map: textures.fabric({ base: "#7a3b2c", dark: "#56281d", light: "#9a5642", rx: 1, ry: 1 }), roughness: .6 }), -2.08, .66, 3.58, { rz: -.06 });
  box(.62, .08, .04, midWood, -1.92, 1.62, 3.70, { cast: false });
  [-2.12, -1.92, -1.72].forEach(x => { cyl(.012, .012, .1, 6, ironMat, x, 1.56, 3.66, { rx: .5, cast: false }); sphere(.022, ironMat, x, 1.51, 3.62, { seg: 6, cast: false }); });

  /* ---------- bath ---------- */
  wallZ(-2.35, -1.4, 2.55, 0, 1.55, .12, intPlaster);
  wallZ(-2.35, -1.4, 2.55, 1.95, 2.1, .12, intPlaster);
  box(2.0, 1.05, .04, bathTileMat, 1.3, .575, -3.31);
  box(.04, 1.05, 1.9, bathTileMat, .2, .575, -2.25);
  box(.04, 1.05, 1.9, bathTileMat, 2.265, .575, -2.25);
  box(2.0, .05, .05, darkWood, 1.3, 1.12, -3.29, { cast: false });
  box(.05, .05, 1.9, darkWood, .2, 1.12, -2.25, { cast: false });
  box(.05, .05, 1.9, darkWood, 2.265, 1.12, -2.25, { cast: false });
  cyl(.66, .58, .72, 18, midWood, 1.45, .38, -2.55);
  cyl(.56, .56, .03, 18, bathWater, 1.45, .75, -2.55, { cast: false });
  box(.35, .28, .28, midWood, .55, .14, -2.0);
  cyl(.16, .12, .22, 12, midWood, .55, .11, -2.65);
  cyl(.12, .12, .02, 12, bathWater, .55, .225, -2.65, { cast: false });
  cyl(.018, .018, .3, 6, midWood, .72, .2, -2.65, { rx: .9, rz: -.4 });
  rbox(.6, .02, .4, .008, mat("#c9b995", { map: textures.wood({ photo: "table", base: "#c9b995", dark: "#a8956f", light: "#e0d2b2", rx: 2, ry: 1 }), roughness: .8 }), 1.45, .03, -1.55, { cast: false });
  box(.42, .62, .03, mat("#d7e0e3", { map: textures.plaster({ photo: "metal", base: "#d7e0e3", rx: 1, ry: 1 }), roughness: .1, metalness: .7 }), .78, 1.58, -3.29);
  box(.48, .04, .03, darkWood, .78, 1.91, -3.265, { cast: false });
  box(.48, .04, .03, darkWood, .78, 1.25, -3.265, { cast: false });
  box(.04, .66, .03, darkWood, .55, 1.58, -3.265, { cast: false });
  box(.04, .66, .03, darkWood, 1.01, 1.58, -3.265, { cast: false });
  cyl(.015, .015, .56, 8, ironMat, .245, 1.44, -2.95, { rx: Math.PI / 2, cast: false });
  box(.03, .03, .03, ironMat, .245, 1.44, -3.2, { cast: false });
  box(.03, .03, .03, ironMat, .245, 1.44, -2.7, { cast: false });
  box(.03, .34, .5, indigo, .245, 1.25, -2.95);
  box(.035, .4, .62, glassMat, 2.55, 1.75, -1.875);
  box(.055, .06, .72, darkWood, 2.55, 1.98, -1.875);
  box(.055, .06, .72, darkWood, 2.55, 1.52, -1.875);
  box(.055, .46, .06, darkWood, 2.55, 1.75, -2.215);
  box(.055, .46, .06, darkWood, 2.55, 1.75, -1.535);
  box(.22, .04, .42, midWood, 2.22, 1.2, -2.3);
  [[-2.15, 2], [-2.35, 1.85], [-2.55, 2.05]].forEach(([z, r]) => cyl(.035, .04, .13, 8, ceramicMat, 2.2, 1.28, z));
  box(.4, .03, .4, darkWood, 1.3, 2.42, -2.2, { cast: false });
  box(.34, .05, .34, basic("#fff2d6", { fog: false }), 1.3, 2.39, -2.2, { cast: false });

  /* ---------- point lights ---------- */
  const iroriLight = light.point("#ffb067", .82, -2.35, 1.15, .35, { distance: 6.2, decay: 1.4 });
  const kitchenLight = light.point("#ffe4bd", .42, 2.75, 2.05, 1.7, { distance: 6.0, decay: 1.35 });
  const bathLight = light.point("#e6f2ff", .36, 1.35, 2.05, -2.25, { distance: 4.8, decay: 1.3 });
  const backLight = light.point("#ffe0b5", .32, -2.5, 1.9, -2.2, { distance: 5.5, decay: 1.4 });

  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      f.m.scale.y = 1 + Math.sin(now * .004 + f.ph) * .14;
      f.m.material.opacity = .6 + Math.sin(now * .005 + i) * .08;
    }
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((now * .00016 + s.ph) % 1 + 1) % 1;
      s.m.position.set(-2.05 + p * .12, 1.2 + p * .72, IZ + Math.sin(p * 5 + i) * .04);
      const sc = .5 + p * 2.2;
      s.m.scale.set(sc, sc * .9, sc);
      s.m.material.opacity = Math.min(.12, p * .5) * (1 - p) * 1.6;
    }
    waterTex.offset.y = (waterTex.offset.y + dt * .012) % 1;
    for (let i = 0; i < sway.length; i++) {
      const s = sway[i];
      s.m.rotation.z = Math.sin(t * .62 + s.ph) * .018;
      s.m.rotation.x = Math.cos(t * .51 + s.ph * .8) * .012;
      s.m.position.y = s.y + Math.sin(t * .55 + s.ph) * .006;
    }
  });

  return {
    fov: 62,
    exposure: .94,
    shots: [
      { key: "Road", title: "Above the old Chizu highway", text: "The thatched house stands above the old Chizu highway, with a repaired roof, white plaster and a terraced garden below the road.", eye: V(7.2, 1.85, 9.0), look: V(-0.4, 2.2, 1.0), hold: 3.4 },
      { key: "Doma", title: "Earthen floor inside the front door", text: "An earthen doma runs through the front of the house, with sandals, timber posts and a step up to the living room and kitchen.", eye: V(-1.15, 1.62, 3.1), look: V(-0.55, 0.72, 1.15), hold: 3.0, travel: 4.2 },
      { key: "Irori", title: "Hearth beneath dark timber beams", text: "A sunken irori anchors the tatami living room, where an iron kettle hangs over the hearth beneath dark timber beams and shoji screens.", eye: V(-0.55, 1.58, 1.25), look: V(-2.45, 0.55, 0.35), hold: 3.1, travel: 4.0 },
      { key: "Tatami", title: "Quiet back tatami room", text: "The quiet back tatami room keeps its old posts and plaster walls, with a low table, floor cushions and a scroll in the alcove.", eye: V(-1.35, 1.58, -1.75), look: V(-3.2, 0.85, -2.55), hold: 3.0, travel: 4.4, via: [V(-2.2, 1.6, -0.15), V(-2.2, 1.6, -1.6)] },
      { key: "Kitchen", title: "Renewed kitchen facing the garden", text: "The renewed kitchen pairs a compact sink and counter with warm wood floors, open shelves and a window looking out to the garden.", eye: V(1.2, 1.6, 0.75), look: V(3.1, 0.95, 3.1), hold: 3.0, travel: 5.0, via: [V(-2.2, 1.6, -1.5), V(-2.2, 1.6, -0.3), V(-1.0, 1.6, 0.5), V(0.3, 1.6, 0.6)] },
      { key: "Bath", title: "Compact bath with a wooden tub", text: "A compact new bath sits at the back of the house, with pale tile, a wooden soaking tub and a small window for garden light.", eye: V(1.45, 1.55, -1.55), look: V(1.45, 0.65, -2.75), hold: 3.2, travel: 4.4 }
    ]
  };
};
