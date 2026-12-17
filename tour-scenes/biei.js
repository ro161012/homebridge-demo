/* Biei, Hokkaido — invented 1930s hill farmhouse (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes, furniture and snow details are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["biei"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- winter sky, far snowy hills and mountain ---------- */
  sky("#7ea8d0", "#c6dcec", "#eef3f6", { fog: "#dbe8f1", fogNear: 64, fogFar: 230 });
  light.hemi("#dcebf8", "#c3d0db", 0.60);
  const sun = light.dir("#fff0d2", 1.85, 17, 15, 19, { tx: 0, ty: 2, tz: 0, size: 22, map: 1024 });
  const snow = mat("#ffffff", { map: null, roughness: .93 });
  const snowTex = tex(192, 192, (g, w, h) => {
    g.fillStyle = "#eef3f7"; g.fillRect(0, 0, w, h);
    let s = 7; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < 15; i++) {
      const x = rnd() * w, y = rnd() * h, rad = 24 + rnd() * 55;
      const rg = g.createRadialGradient(x, y, 0, x, y, rad);
      rg.addColorStop(0, rnd() > .45 ? "rgba(190,208,224,.28)" : "rgba(255,255,255,.5)");
      rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 320; i++) { g.fillStyle = rnd() > .5 ? "rgba(255,255,255,.5)" : "rgba(164,188,208,.20)"; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
  }, { rx: 18, ry: 18 });
  snow.map = snowTex; snow.needsUpdate = true;
  const roofSnow = mat("#f4f8fb", { roughness: .88 });
  const farRock = mat("#a9bccf", { roughness: .97 });
  const farSnow = mat("#edf3f8", { roughness: .95 });
  cyl(4, 46, 21, 20, farRock, -38, 6, -126, { cast: false, receive: false });
  cyl(4.5, 21, 9, 20, farSnow, -38, 19, -126, { cast: false, receive: false });
  cyl(6, 54, 18, 20, mat("#9db2c6", { roughness: .97 }), 48, 4, -140, { cast: false, receive: false });
  cyl(3, 24, 8, 20, farSnow, 48, 15, -140, { cast: false, receive: false });
  sphere(30, snow, -44, -9, -62, { sx: 1.5, sy: .28, sz: 1.0, seg: 16, cast: false, receive: false });
  sphere(26, snow, 36, -7, -58, { sx: 1.4, sy: .26, sz: .95, seg: 16, cast: false, receive: false });
  sphere(25, snow, 2, -8, -78, { sx: 1.7, sy: .24, sz: .9, seg: 16, cast: false, receive: false });
  plane(190, 170, snow, 0, -0.04, -30, { rx: -M / 2, cast: false });

  /* ---------- snow-packed lane and cleared path ---------- */
  const roadTex = tex(192, 192, (g, w, h) => {
    g.fillStyle = "#cdd8e1"; g.fillRect(0, 0, w, h);
    let s = 21; const rnd = () => ((s = (s * 1103515 + 12345) >>> 0) / 4294967296);
    for (let i = 0; i < 12; i++) { const x = rnd() * w, y = rnd() * h, rad = 18 + rnd() * 38; const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, "rgba(255,255,255,.4)"); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    g.fillStyle = "rgba(112,128,143,.42)"; g.fillRect(0, h * .26, w, 8); g.fillRect(0, h * .64, w, 8);
    g.fillStyle = "rgba(88,104,120,.24)"; g.fillRect(0, h * .29, w, 4); g.fillRect(0, h * .67, w, 4);
    for (let i = 0; i < 130; i++) { g.fillStyle = rnd() > .5 ? "rgba(255,255,255,.35)" : "rgba(120,136,150,.2)"; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 2); }
  }, { rx: 10, ry: 1 });
  const roadMat = mat("#ffffff", { map: roadTex, roughness: .9 });
  plane(120, 4.2, roadMat, 0, .004, 10.5, { rx: -M / 2, cast: false });
  box(120, .18, .24, snow, 0, .07, 8.32, { cast: false });
  box(120, .18, .24, snow, 0, .07, 12.68, { cast: false });
  const pathTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#c7ccd0"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#9aa1a7"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.35)" : "rgba(96,104,112,.14)"; g.fillRect((i * 23) % w, (i * 41) % h, 2 + (i % 5), 2); }
  }, { rx: 2, ry: 4 });
  plane(1.65, 3.9, mat("#ffffff", { map: pathTex, roughness: .92 }), 0.1, .006, 6.45, { rx: -M / 2, cast: false });

  /* ---------- shared materials ---------- */
  const extWall = mat("#e8e0cf", { map: textures.plaster({ base: "#e8e0cf", rx: 3, ry: 1.5, seed: 12 }), roughness: .92 });
  const woodSiding = mat("#ffffff", { map: textures.wood({ base: "#6d503b", dark: "#493527", light: "#87664c", planks: 9, rx: 4, ry: 1, seed: 5 }), roughness: .86 });
  const intWall = mat("#ede4d3", { map: textures.plaster({ base: "#ede4d3", rx: 2, ry: 1, seed: 7 }), roughness: .94 });
  const ceilMat = mat("#ffffff", { map: textures.wood({ base: "#9b7c5d", dark: "#745b43", light: "#b09070", planks: 10, rx: 5, ry: 4, seed: 8 }), roughness: .88 });
  const timber = mat("#5b4231", { roughness: .82 });
  const timberDark = mat("#39291f", { roughness: .8 });
  const oak = mat("#ffffff", { map: textures.wood({ base: "#c49a68", dark: "#9e7546", light: "#dcb789", planks: 7, rx: 4, ry: 4, seed: 2 }), roughness: .7 });
  const oakLight = mat("#ffffff", { map: textures.wood({ base: "#d3ab7a", dark: "#b58c5c", light: "#e4c193", planks: 5, rx: 2, ry: 2, seed: 6 }), roughness: .68 });
  const roofThatch = mat("#ffffff", { map: textures.thatch({ base: "#58483a", dark: "#392f26", light: "#7a6750", rx: 4, ry: 4, seed: 13 }), roughness: .93 });
  const stone = mat("#ffffff", { map: textures.stone({ base: "#96958d", dark: "#6d6d66", light: "#b3b1a7", rx: 2, ry: 2, seed: 17 }), roughness: .94 });
  const stoneStep = mat("#ffffff", { map: textures.gravel({ base: "#b5b3ab", dark: "#8e8c84", light: "#d2d0c8", rx: 2, ry: 1, seed: 22 }), roughness: .92 });
  const iron = mat("#2b2d2f", { roughness: .52, metalness: .45 });
  const steel = mat("#b4bcc2", { roughness: .32, metalness: .65 });
  const white = mat("#f2efe8", { roughness: .55 });
  const cream = mat("#e7dcc8", { roughness: .62 });
  const cabinetCream = mat("#e9e1d1", { roughness: .58 });
  const frameMat = mat("#f0ede4", { roughness: .68 });
  const logMat = mat("#8a6545", { map: textures.wood({ base: "#8a6545", dark: "#62452d", light: "#ac8563", planks: 2, rx: 1, ry: 1, seed: 31 }), roughness: .84 });
  const bark = mat("#574739", { roughness: .95 });
  const hinoki = mat("#ffffff", { map: textures.wood({ base: "#d2ae7e", dark: "#aa8457", light: "#e7c99e", planks: 5, rx: 2, ry: 1, seed: 44 }), roughness: .66 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b4ad7d", dark: "#76724b", rx: 3, ry: 4, seed: 23 }), roughness: .95 });
  const tatamiEdge = mat("#3d473c", { roughness: .88 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 6, paper: "#f2ead8", frame: "#523a29" }), roughness: .9, emissive: "#fff0cf", emissiveIntensity: .14, side: "double" });
  const glassCold = basic("#cfe4f2", { side: "double" });
  const glassWarm = basic("#f6d79b", { side: "double" });
  const cushionBlue = mat("#ffffff", { map: textures.fabric({ photo: false, base: "#3f5068", dark: "#29364a", light: "#566b87", rx: 2, ry: 2 }), roughness: .93 });
  const cushionRust = mat("#ffffff", { map: textures.fabric({ photo: false, base: "#9a5a3d", dark: "#6f3e29", light: "#bb7a59", rx: 2, ry: 2 }), roughness: .93 });
  const rugMat = mat("#ffffff", { map: textures.fabric({ photo: false, base: "#8a7a62", dark: "#665845", light: "#ab9b82", rx: 2, ry: 2 }), roughness: .96 });
  const bathTileTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#e9eded"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#b9c4c6"; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(2, 2, 26, 3);
  }, { rx: 5, ry: 3 });
  const bathTile = mat("#ffffff", { map: bathTileTex, roughness: .48 });
  const genkanTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#8c9093"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#666b6e"; g.lineWidth = 2;
    for (let i = 0; i <= 2; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
  }, { rx: 3, ry: 2 });
  const genkanTile = mat("#ffffff", { map: genkanTex, roughness: .8 });
  const counterStone = mat("#d9d5cb", { roughness: .45 });
  const darkLacquer = mat("#3a2a21", { roughness: .45 });

  /* ---------- house shell and roof ---------- */
  function wallX(x0, x1, z, m, y0 = 0.15, y1 = 2.81, t = 0.16) {
    box(x1 - x0, y1 - y0, t, m || extWall, (x0 + x1) / 2, (y0 + y1) / 2, z);
  }
  function wallZ(z0, z1, x, m, y0 = 0.15, y1 = 2.81, t = 0.16) {
    box(t, y1 - y0, z1 - z0, m || extWall, x, (y0 + y1) / 2, (z0 + z1) / 2);
  }
  /* stone foundation plinth */
  box(9.5, .32, 7.1, stone, 0, .1, 0, { receive: true });
  /* floors (top at y = 0.15 except the sunken genkan) */
  box(5.4, .12, 4.5, oak, -1.85, .09, 1.17, { receive: true });
  box(3.7, .12, 2.5, oakLight, 2.7, .09, 2.2, { receive: true });
  box(3.7, .12, 4.4, tatamiMat, 2.7, .09, -1.25, { receive: true });
  box(3.45, .12, 2.4, bathTile, -2.825, .09, -2.25, { receive: true });
  box(1.3, .05, 1.0, genkanTile, .1, .025, 2.95, { cast: false });
  box(1.3, .11, .1, timberDark, .1, .1, 2.42, { cast: false });
  /* exterior walls: west, east, back, and the front with its centre doorway */
  wallZ(-3.45, 3.45, -4.55, extWall);
  wallZ(-3.45, 3.45, 4.55, extWall);
  wallX(-4.55, 4.55, -3.45, extWall);
  wallX(-4.55, -0.55, 3.45, extWall);
  wallX(0.75, 4.55, 3.45, extWall);
  wallX(-0.55, 0.75, 3.45, timberDark, 2.1, 2.81);
  box(.16, 1.95, .2, timberDark, -0.61, 1.125, 3.45);
  box(.16, 1.95, .2, timberDark, 0.81, 1.125, 3.45);
  box(1.58, .14, .22, timberDark, 0.1, 2.16, 3.45);
  /* sliding storm door pushed open beside the doorway */
  box(1.06, 1.9, .07, woodSiding, 1.34, 1.12, 3.55);
  box(.72, .94, .035, basic("#f2d69a", { side: "double" }), 1.34, 1.5, 3.6);
  box(.06, 1.8, .08, timberDark, .82, 1.1, 3.58);
  box(.06, 1.8, .08, timberDark, 1.86, 1.1, 3.58);
  /* interior walls: bath partition, bath east wall, tatami wall, shoji partition */
  wallX(-4.55, -1.8, -1.05, intWall, 0.15, 2.81, .12);
  wallX(-1.1, 0.85, -1.05, intWall, 0.15, 2.81, .12);
  wallX(-1.8, -1.1, -1.05, timber, 2.15, 2.81, .12);
  wallZ(-3.45, -1.05, -1.1, intWall, 0.15, 2.81, .12);
  wallZ(-3.45, 0.95, 0.85, intWall, 0.15, 2.81, .12);
  wallX(2.4, 4.55, 0.95, intWall, 0.15, 2.81, .12);
  wallX(1.0, 2.4, 0.95, timber, 2.42, 2.81, .12);
  box(.13, 2.66, .13, timber, 0.95, 1.48, 0.95);
  box(9.08, .08, 6.86, ceilMat, 0, 2.85, 0, { cast: false, receive: true });
  /* exposed ceiling beams and timber posts */
  [[-0.7, 0], [1.0, 0], [2.65, 0]].forEach(([z]) => box(8.95, .18, .14, timber, 0, 2.59, z));
  box(.15, 2.66, .15, timber, 0.85, 1.48, 2.3);
  box(.15, 2.66, .15, timber, 4.42, 1.48, 1.02);
  /* gable ends stepping up under the roof line */
  function gable(z) {
    [[7.0, .74, 3.18], [4.8, .66, 3.88], [3.0, .6, 4.5], [1.9, .55, 5.05], [1.1, .42, 5.4], [0.45, .25, 5.66]].forEach(([w, h, y]) => {
      box(w, h, .14, extWall, 0, y, z);
    });
    box(.13, 2.0, .18, timber, -3.42, 3.85, z);
    box(.13, 2.0, .18, timber, 3.42, 3.85, z);
    box(.13, 2.4, .18, timber, 0, 4.2, z);
    box(.7, .46, .1, timberDark, 0, 4.32, z + (z > 0 ? .08 : -.08));
    box(.52, .3, .05, basic("#fff0c2", { side: "double" }), 0, 4.32, z + (z > 0 ? .14 : -.14));
  }
  gable(3.45); gable(-3.45);
  /* steep gabled roof with a thick snow layer */
  const roofAng = Math.atan2(3.1, 5.2);
  const roofLen = Math.hypot(5.2, 3.1);
  box(roofLen, .16, 8.9, roofThatch, -2.6, 4.4, 0, { rz: roofAng, cast: true, receive: true });
  box(roofLen, .16, 8.9, roofThatch, 2.6, 4.4, 0, { rz: -roofAng, cast: true, receive: true });
  box(roofLen + .1, .24, 9.05, roofSnow, -2.6, 4.58, 0, { rz: roofAng, cast: true, receive: true });
  box(roofLen + .1, .24, 9.05, roofSnow, 2.6, 4.58, 0, { rz: -roofAng, cast: true, receive: true });
  cyl(.29, .29, 9.05, 12, roofSnow, 0, 6.05, 0, { rx: M / 2, cast: false });
  box(.4, .3, 9.0, roofSnow, -5.12, 3.02, 0, { cast: false });
  box(.4, .3, 9.0, roofSnow, 5.12, 3.02, 0, { cast: false });
  const ice = mat("#d9edf7", { roughness: .25, transparent: true, opacity: .82 });
  [-3.2, -2.3, -1.2, 0.0, 1.1, 2.2, 3.3].forEach((z, i) => {
    cyl(0, .032, .32 + (i % 3) * .09, 5, ice, -5.2, 2.78, z, { cast: false });
    cyl(0, .028, .28 + ((i + 1) % 3) * .08, 5, ice, 5.2, 2.78, z + .4, { cast: false });
  });
  /* porch posts, beam and step */
  box(.17, 2.62, .17, timberDark, -0.86, 1.46, 4.02);
  box(.17, 2.62, .17, timberDark, 1.06, 1.46, 4.02);
  box(2.25, .18, .18, timberDark, 0.1, 2.68, 4.02);
  box(2.2, .14, 1.08, woodSiding, 0.1, .07, 3.98);
  box(1.75, .1, .46, stoneStep, 0.1, .05, 4.72);
  box(.2, .3, .2, basic("#ffd695", { side: "double" }), 0.86, 1.86, 3.92);
  box(.26, .05, .26, timberDark, 0.86, 2.04, 3.92);

  /* ---------- windows ---------- */
  function windowZ(x, y, z, w, h, glow) {
    plane(w, h, glow || glassWarm, x, y, z);
    box(w + .18, .07, .08, frameMat, x, y + h / 2 + .035, z + .03);
    box(w + .18, .07, .08, frameMat, x, y - h / 2 - .035, z + .03);
    box(.07, h + .14, .08, frameMat, x - w / 2 - .035, y, z + .03);
    box(.07, h + .14, .08, frameMat, x + w / 2 + .035, y, z + .03);
    box(.035, h, .045, frameMat, x, y, z + .04);
    box(w, .035, .045, frameMat, x, y, z + .04);
  }
  function windowX(x, y, z, w, h, face, glow) {
    plane(w, h, glow || glassCold, x, y, z, { ry: face > 0 ? M / 2 : -M / 2 });
    box(.07, .06, w + .16, frameMat, x, y + h / 2 + .03, z);
    box(.07, .06, w + .16, frameMat, x, y - h / 2 - .03, z);
    box(.07, h + .12, .06, frameMat, x, y, z - w / 2 - .03);
    box(.07, h + .12, .06, frameMat, x, y, z + w / 2 + .03);
    box(.04, .035, w, frameMat, x, y, z);
    box(.04, h, .035, frameMat, x, y, z);
  }
  /* front and side exterior windows glowing with interior light */
  windowZ(-2.65, 1.82, 3.55, 1.3, 1.02, glassWarm);
  windowZ(3.1, 1.82, 3.55, 1.15, 1.02, glassWarm);
  windowX(4.64, 1.82, 1.9, 1.15, 1.0, 1, glassWarm);
  /* living room windows facing the snow field */
  windowX(-4.46, 1.82, 0.45, 1.35, 1.15, 1, glassCold);
  windowX(-4.46, 1.82, 2.15, 1.2, 1.15, 1, glassCold);
  /* kitchen window over the sink */
  windowX(4.46, 2.02, 1.68, 1.05, .66, -1, glassCold);
  /* tatami room shoji window on the back wall */
  plane(1.12, 1.2, shojiMat, 1.75, 1.66, -3.36);
  [1.19, 2.31].forEach(x => box(.07, 1.34, .08, timberDark, x, 1.66, -3.33));
  box(1.28, .07, .08, timberDark, 1.75, 2.3, -3.33);
  box(1.28, .07, .08, timberDark, 1.75, 1.02, -3.33);
  /* bath frosted window */
  windowX(-4.44, 2.05, -2.3, .68, .44, 1, basic("#d9ecf6", { side: "double" }));

  /* ---------- wainscot panels and interior timber ---------- */
  box(.04, 1.0, 4.3, woodSiding, -4.445, .65, 1.15);
  box(4.4, 1.0, .04, woodSiding, -1.75, .65, 3.345);
  box(3.55, 1.0, .04, woodSiding, 2.65, .65, 3.345);
  box(.045, .1, 4.4, timberDark, -4.43, 1.17, 1.15);
  box(4.45, .1, .045, timberDark, -1.75, 1.17, 3.325);
  box(3.6, .1, .045, timberDark, 2.65, 1.17, 3.325);

  /* ---------- living room: wood stove, logs, sofa, low table ---------- */
  box(1.55, .06, 1.35, stone, -3.65, .18, .35, { cast: false });
  box(.72, 1.0, .62, iron, -3.65, .68, .35);
  box(.8, .06, .7, iron, -3.65, 1.21, .35);
  [[-3.95, .08], [-3.35, .08], [-3.95, .62], [-3.35, .62]].forEach(([x, z]) => box(.1, .16, .1, iron, x, .24, z));
  plane(.42, .36, basic("#ff963c", { side: "double" }), -3.27, .66, .35, { ry: M / 2 });
  [[-3.24, .9, .03, .48], [-3.24, .42, .03, .48], [-3.24, .66, .42, .03], [-3.24, .66, .42, .03]].forEach(([x, y, w, h], i) => box(i > 1 ? .04 : .05, i > 1 ? .03 : .48, i > 1 ? .48 : .03, iron, x, y, .35 + (i === 3 ? .05 : 0)));
  cyl(.085, .085, 4.55, 12, iron, -3.65, 3.5, .35);
  cyl(.15, .18, .14, 12, iron, -3.65, 5.88, .35);
  cyl(.36, .36, .1, 16, iron, -3.65, 2.86, .35, { cast: false });
  /* kettle on the stove top and a small firewood rack */
  cyl(.13, .16, .2, 14, iron, -3.78, 1.34, .33);
  cyl(.03, .03, .22, 8, iron, -3.78, 1.47, .33, { rz: .9 });
  box(1.06, .07, .46, timberDark, -4.0, .29, 1.38);
  [0, 1, 2, 3].forEach(i => cyl(.065, .065, .82, 8, logMat, -4.0, .42 + i * .12, 1.29 + (i % 2) * .13, { rz: M / 2, cast: false }));
  [0, 1, 2].forEach(i => cyl(.065, .065, .82, 8, logMat, -4.0, .54 + i * .12, 1.44, { rz: M / 2, cast: false }));
  /* woven rug, sofa and cushions */
  plane(2.45, 1.85, rugMat, -1.55, .157, 1.32, { rx: -M / 2, cast: false });
  box(1.92, .28, .72, timberDark, -2.35, .36, 2.82);
  [[-2.9, .58, 2.79], [-1.82, .58, 2.79]].forEach(([x, y, z]) => rbox(.9, .17, .64, .06, cushionBlue, x, y, z));
  [[-2.9, .84, 3.08], [-1.82, .84, 3.08]].forEach(([x, y, z]) => rbox(.88, .52, .16, .06, cushionBlue, x, y, z));
  rbox(.17, .54, .72, .06, timberDark, -3.38, .55, 2.82);
  rbox(.17, .54, .72, .06, timberDark, -1.32, .55, 2.82);
  rbox(.52, .12, .5, .05, cushionRust, -1.95, .71, 2.75);
  [[-3.2, 2.56], [-1.5, 2.56], [-3.2, 3.08], [-1.5, 3.08]].forEach(([x, z]) => box(.08, .22, .08, timber, x, .26, z));
  box(.6, .035, .42, mat("#6f7f8c", { roughness: .95 }), -2.35, .69, 2.78);
  /* low table by the rug */
  box(1.05, .07, .68, darkLacquer, -1.45, .57, 1.35);
  [[-1.9, 1.08], [-1.0, 1.08], [-1.9, 1.62], [-1.0, 1.62]].forEach(([x, z]) => box(.07, .4, .07, timber, x, .36, z));
  cyl(.075, .06, .1, 12, cream, -1.68, .66, 1.28);
  cyl(.09, .07, .07, 12, mat("#454a4b", { roughness: .5 }), -1.28, .64, 1.45);
  box(.28, .025, .2, white, -1.12, .62, 1.22, { ry: .3, cast: false });
  box(.22, .03, .16, mat("#7b3e2d", { roughness: .8 }), -1.5, .62, 1.52, { ry: -.2, cast: false });
  /* console shelf against the back wall and a few books */
  box(1.25, 1.08, .28, woodSiding, -0.25, .69, -.86);
  box(1.3, .06, .33, timberDark, -0.25, .25, -.86);
  [[-.68, 1.265, "#6d4c3d", 0], [-.7, 1.305, "#3f5266", .05], [-.66, 1.345, "#7a6a4b", -.04]].forEach(([x, y, c, r]) => box(.32, .045, .24, mat(c, { roughness: .85 }), x, y, -.86, { ry: r }));
  cyl(.07, .09, .15, 10, mat("#7c5a43", { roughness: .6 }), -0.42, 1.31, -.86);
  sphere(.16, mat("#567a53", { roughness: .95 }), -0.42, 1.55, -.86, { sy: .85, seg: 9 });
  /* pendant lamp over the low table */
  cyl(.012, .012, .55, 5, timberDark, -1.45, 2.55, 1.35, { cast: false });
  cyl(.08, .24, .24, 14, mat("#d8c7a8", { roughness: .65, side: "double" }), -1.45, 2.15, 1.35, { cast: false });
  sphere(.07, basic("#ffe7b7"), -1.45, 1.98, 1.35, { seg: 8, cast: false });

  /* ---------- kitchen: counters, sink, hob, shelves and dining table ---------- */
  box(.58, .86, 2.15, cabinetCream, 4.12, .58, 2.2);
  box(.66, .06, 2.25, counterStone, 4.1, 1.04, 2.2);
  box(.5, .1, 2.05, timberDark, 4.15, .2, 2.2);
  [1.42, 1.95, 2.48, 3.0].forEach((z, i) => {
    box(.025, .68, .46, mat(i % 2 ? "#d9cdb9" : "#e3d8c6", { roughness: .62 }), 3.82, .63, z);
    box(.03, .03, .16, steel, 3.8, .84, z + (i % 2 ? -.1 : .1));
  });
  box(.46, .035, .62, steel, 4.08, 1.085, 1.72);
  box(.4, .02, .56, mat("#6f787e", { roughness: .3, metalness: .55 }), 4.08, 1.09, 1.72);
  cyl(.022, .022, .23, 8, steel, 4.3, 1.2, 1.72);
  cyl(.02, .02, .26, 8, steel, 4.19, 1.3, 1.72, { rz: M / 2 });
  cyl(.018, .018, .09, 8, steel, 4.07, 1.26, 1.72, { rx: M / 2 });
  box(.46, .03, .5, iron, 4.09, 1.085, 2.72, { cast: false });
  cyl(.12, .12, .025, 14, mat("#4a4d4f", { roughness: .6 }), 4.09, 1.11, 2.58);
  cyl(.12, .12, .025, 14, mat("#4a4d4f", { roughness: .6 }), 4.09, 1.11, 2.87);
  cyl(.13, .11, .13, 12, steel, 4.09, 1.19, 2.58);
  cyl(.02, .02, .18, 8, cream, 4.09, 1.27, 2.87);
  plane(2.26, .56, mat("#ffffff", { map: bathTileTex, roughness: .5 }), 4.462, 1.35, 2.2, { ry: -M / 2 });
  box(.28, .05, 1.06, woodSiding, 4.31, 2.04, 2.75);
  [2.35, 2.64, 2.92, 3.18].forEach((z, i) => {
    cyl(.06, .07, .16 + (i % 2) * .05, 10, [cream, mat("#9d6c45", { roughness: .6 }), mat("#5f7d70", { roughness: .55 }), cream][i], 4.28, 2.16 + (i % 2) * .025, z);
  });
  /* return counter along the shoji partition */
  box(1.02, .86, .52, cabinetCream, 3.3, .58, 1.32);
  box(1.1, .06, .6, counterStone, 3.3, 1.04, 1.32);
  [3.02, 3.58].forEach(z => box(.45, .64, .025, mat("#dcd1be", { roughness: .62 }), z, .62, 1.59));
  box(.62, .035, .42, hinoki, 3.1, 1.085, 1.32);
  cyl(.11, .095, .09, 12, mat("#6d7b78", { roughness: .5 }), 3.62, 1.11, 1.28);
  sphere(.06, mat("#b8743c", { roughness: .7 }), 3.22, 1.14, 1.27);
  /* dining table, bench, stool and breakfast things */
  box(1.06, .06, .68, oak, 1.85, .86, 2.72);
  [[1.4, 2.45], [2.3, 2.45], [1.4, 2.99], [2.3, 2.99]].forEach(([x, z]) => box(.065, .68, .065, timber, x, .49, z));
  box(1.05, .06, .3, oak, 1.85, .6, 3.22);
  box(.06, .45, .26, timber, 1.45, .38, 3.22);
  box(.06, .45, .26, timber, 2.25, .38, 3.22);
  rbox(.36, .44, .34, .06, timber, 1.02, .37, 2.72);
  rbox(.3, .07, .28, .04, cushionRust, 1.02, .62, 2.72);
  cyl(.1, .14, .07, 14, cream, 1.76, .925, 2.7);
  cyl(.055, .065, .1, 12, mat("#6f8882", { roughness: .5 }), 2.05, .94, 2.8);
  sphere(.045, mat("#c88439", { roughness: .75 }), 2.02, 1.02, 2.8, { sy: .8, seg: 8 });
  box(.3, .02, .2, hinoki, 1.62, .9, 2.88, { ry: -.2, cast: false });
  box(.36, .025, .3, mat("#56616d", { roughness: .85 }), 1.56, .895, 2.53, { cast: false });
  cyl(.012, .012, .58, 5, timberDark, 1.85, 2.5, 2.72, { cast: false });
  cyl(.08, .22, .22, 14, mat("#d6c5a6", { roughness: .65, side: "double" }), 1.85, 2.12, 2.72, { cast: false });
  sphere(.06, basic("#ffe7b7"), 1.85, 1.97, 2.72, { seg: 8, cast: false });

  /* ---------- tatami room: shoji screens, low table, tansu, alcove ---------- */
  box(3.62, .012, .07, tatamiEdge, 2.7, .156, -3.36);
  box(3.62, .012, .07, tatamiEdge, 2.7, .156, .86);
  box(.07, .012, 4.2, tatamiEdge, .94, .156, -1.25);
  box(.07, .012, 4.2, tatamiEdge, 4.46, .156, -1.25);
  box(.055, .012, 4.2, tatamiEdge, 2.1, .156, -1.25);
  box(3.5, .012, .055, tatamiEdge, 2.7, .156, -1.25);
  [2.7, 3.38, 4.06].forEach(x => {
    plane(.64, 1.82, shojiMat, x, 1.08, .882, { ry: M });
    box(.7, .055, .06, timberDark, x, 2.0, .89);
  });
  box(1.08, .065, .72, darkLacquer, 2.85, .47, -1.15);
  [[2.38, -1.47], [3.32, -1.47], [2.38, -.83], [3.32, -.83]].forEach(([x, z]) => box(.075, .26, .075, timber, x, .32, z));
  rbox(.54, .09, .54, .08, cushionBlue, 2.15, .21, -1.15);
  rbox(.54, .09, .54, .08, cushionRust, 3.55, .21, -1.15);
  rbox(.5, .085, .5, .08, cushionBlue, 2.85, .205, -.48);
  cyl(.07, .085, .1, 12, mat("#4e5f58", { roughness: .45 }), 2.85, .56, -1.15);
  cyl(.018, .018, .14, 8, mat("#4e5f58", { roughness: .45 }), 2.71, .61, -1.15, { rz: .85 });
  [2.42, 3.22].forEach((x, i) => cyl(.042, .05, .06, 10, cream, x + i * .02, .53, -1.02 + i * .12));
  box(.42, .03, .3, hinoki, 2.85, .505, -1.24, { ry: .1, cast: false });
  /* tansu chest along the east wall */
  box(.56, 1.15, 1.24, woodSiding, 4.14, .725, -2.35);
  [0.5, 0.86, 1.22, 1.58].forEach((y, i) => {
    box(.03, .29, 1.08, mat(i % 2 ? "#674a37" : "#5d4332", { roughness: .72 }), 3.84, y + .22, -2.35);
    box(.035, .035, .2, iron, 3.82, y + .22, -2.35);
  });
  cyl(.08, .1, .24, 10, mat("#4a4f51", { roughness: .45 }), 3.94, 1.42, -2.75);
  /* tokonoma alcove, hanging scroll and branch vase */
  box(1.32, .14, .56, darkLacquer, 3.42, .22, -3.16);
  const scrollTex = tex(96, 192, (g, w, h) => {
    g.fillStyle = "#efe7d5"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#dcd1b8"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
    g.fillStyle = "rgba(82,96,104,.5)"; g.beginPath(); g.moveTo(16, h * .68); g.lineTo(44, h * .34); g.lineTo(78, h * .62); g.closePath(); g.fill();
    g.strokeStyle = "#5d625d"; g.lineWidth = 3; g.beginPath(); g.moveTo(12, h * .74); g.quadraticCurveTo(w * .42, h * .46, w * .86, h * .66); g.stroke();
    g.fillStyle = "#a13d2d"; g.beginPath(); g.arc(w * .68, h * .28, 6, 0, 7); g.fill();
  }, { wrap: false });
  plane(.5, 1.32, basic("#ffffff", { map: scrollTex, side: "double" }), 3.42, 1.52, -3.35);
  cyl(.08, .1, .26, 12, mat("#4c5a5d", { roughness: .45 }), 3.42, .42, -3.16);
  cyl(.016, .026, .72, 6, bark, 3.38, 1.05, -3.16, { rz: .28 });
  cyl(.012, .022, .48, 6, bark, 3.55, 1.08, -3.16, { rz: -.45 });
  [[3.22, 1.4], [3.35, 1.3], [3.57, 1.22], [3.66, 1.34]].forEach(([x, y]) => sphere(.045, mat("#b54634", { roughness: .7 }), x, y, -3.16, { seg: 7, cast: false }));
  /* folded futons in the corner and a paper lantern */
  [[0.24, "#e7e0d2"], [0.42, "#5b6d84"], [0.6, "#d8c9ad"]].forEach(([y, c], i) => rbox(.78, .16, .62, .05, mat(c, { roughness: .93 }), 1.3, y, -2.92 + (i % 2) * .03));
  cyl(.01, .01, .56, 5, timberDark, 2.85, 2.54, -1.15, { cast: false });
  sphere(.23, mat("#f4e3c4", { roughness: .8, emissive: "#ffdca6", emissiveIntensity: .28 }), 2.85, 2.2, -1.15, { sy: 1.12, seg: 12 });

  /* ---------- warm bath: hinoki tub, stool, bucket, tiled walls ---------- */
  plane(3.3, 2.28, bathTile, -2.825, 1.3, -3.36);
  plane(2.28, 2.28, bathTile, -4.46, 1.3, -2.25, { ry: M / 2 });
  plane(2.28, 2.28, bathTile, -1.17, 1.3, -2.25, { ry: -M / 2 });
  rbox(1.55, .78, 1.05, .14, hinoki, -3.65, .56, -2.3);
  rbox(1.32, .09, .82, .06, mat("#6e4f37", { roughness: .7 }), -3.65, .94, -2.3);
  plane(1.25, .78, mat("#b9dbe0", { roughness: .12, metalness: .1, transparent: true, opacity: .72 }), -3.65, .965, -2.3, { rx: -M / 2, cast: false });
  box(1.22, .035, .2, hinoki, -3.65, 1.015, -2.3);
  cyl(.035, .045, .12, 10, mat("#cfd8cd", { roughness: .5 }), -3.3, 1.09, -2.25);
  cyl(.03, .03, .14, 8, mat("#8a6d55", { roughness: .7 }), -4.28, 1.05, -2.55, { rz: .4 });
  box(.46, .07, .32, hinoki, -2.35, .32, -2.68);
  [[-2.54, -2.8], [-2.16, -2.8], [-2.54, -2.56], [-2.16, -2.56]].forEach(([x, z]) => box(.05, .16, .05, hinoki, x, .22, z));
  cyl(.15, .17, .24, 14, hinoki, -2.3, .27, -2.28);
  cyl(.125, .125, .02, 14, mat("#c4dfe4", { roughness: .2 }), -2.3, .385, -2.28);
  box(.05, .035, .6, steel, -1.2, 1.56, -2.72);
  box(.03, .55, .36, white, -1.21, 1.26, -2.72);
  cyl(.026, .026, .16, 8, steel, -1.2, 1.36, -1.95);
  sphere(.07, basic("#ffe0a8"), -2.65, 2.24, -2.1, { seg: 8, cast: false });
  cyl(.06, .16, .18, 12, mat("#d7c7aa", { roughness: .62, side: "double" }), -2.65, 2.2, -2.1, { cast: false });

  /* ---------- snowy garden: shed, firewood, shovel, mailbox, drifts, trees ---------- */
  function snowDrift(x, z, rx, sy, rz) {
    sphere(1, snow, x, sy * .2 - .02, z, { sx: rx, sy, sz: rz, seg: 11, cast: false, receive: false });
  }
  snowDrift(6.2, 3.9, 1.7, .52, 1.15);
  snowDrift(-5.2, 4.0, 1.35, .46, .95);
  snowDrift(0.95, 4.25, .8, .34, .7);
  snowDrift(-1.15, 4.3, .9, .38, .75);
  snowDrift(4.9, -2.8, 1.2, .44, 1.6);
  snowDrift(-4.9, -1.0, .9, .4, 1.6);
  snowDrift(-2.45, 5.2, .62, .26, .9);
  snowDrift(2.05, 5.5, .7, .28, 1.0);
  snowDrift(-2.4, 7.06, .55, .24, .8);
  snowDrift(2.25, 7.2, .6, .27, 1.0);
  snowDrift(-6.3, 4.9, 1.1, .4, .85);
  snowDrift(-10.4, 4.6, 1.5, .55, 1.2);
  snowDrift(8.8, -4.6, 1.5, .5, 1.3);
  snowDrift(-8.6, -2.2, 1.3, .45, 1.8);
  /* wooden shed with steep snow roof */
  box(3.15, .24, 2.55, stone, -8.6, .1, 2.6);
  box(2.95, 1.95, 2.35, woodSiding, -8.6, 1.2, 2.6);
  box(.14, 2.0, .14, timberDark, -10.08, 1.22, 1.42);
  box(.14, 2.0, .14, timberDark, -7.12, 1.22, 1.42);
  box(.14, 2.0, .14, timberDark, -10.08, 1.22, 3.78);
  box(.14, 2.0, .14, timberDark, -7.12, 1.22, 3.78);
  box(.96, 1.72, .07, woodSiding, -8.6, 1.1, 3.8);
  box(.86, .06, .09, timberDark, -8.6, 1.98, 3.82);
  box(.07, .6, .06, iron, -8.92, 1.05, 3.85);
  box(.56, .46, .06, basic("#f6d79b", { side: "double" }), -7.62, 1.62, 3.79);
  box(.66, .07, .09, frameMat, -7.62, 1.88, 3.82);
  box(.66, .07, .09, frameMat, -7.62, 1.36, 3.82);
  box(.07, .58, .09, frameMat, -7.3, 1.62, 3.82);
  box(.07, .58, .09, frameMat, -7.94, 1.62, 3.82);
  box(.04, .46, .1, frameMat, -7.62, 1.62, 3.84);
  box(.6, .14, .1, roofSnow, -8.6, 2.02, 3.86);
  const shAng = Math.atan2(1.05, 1.7);
  const shLen = Math.hypot(1.7, 1.05);
  box(shLen, .14, 2.95, roofThatch, -9.45, 2.72, 2.6, { rz: shAng });
  box(shLen, .14, 2.95, roofThatch, -7.75, 2.72, 2.6, { rz: -shAng });
  box(shLen + .08, .2, 3.05, roofSnow, -9.45, 2.88, 2.6, { rz: shAng });
  box(shLen + .08, .2, 3.05, roofSnow, -7.75, 2.88, 2.6, { rz: -shAng });
  cyl(.22, .22, 3.05, 10, roofSnow, -8.6, 3.42, 2.6, { rx: M / 2, cast: false });
  /* stacked firewood under the shed eave, with a snow cap */
  [-9.92, -9.62, -9.32].forEach((x, col) => {
    [0.34, 0.54, 0.74, 0.94, 1.14].forEach((y, row) => {
      if (row === 4 && col === 2) return;
      cyl(.095, .095, .58, 8, logMat, x, y, 3.84 + (col % 2) * .03, { rz: M / 2, cast: false });
    });
  });
  box(.98, .1, .3, roofSnow, -9.62, 1.29, 3.88, { cast: false });
  /* shovel, mailbox and roadside fence */
  cyl(.022, .022, 1.36, 6, timber, -7.34, .76, 4.02, { rz: .28 });
  rbox(.34, .42, .06, .04, mat("#3f5b78", { roughness: .45, metalness: .25 }), -7.15, .22, 4.08, { rz: .28 });
  box(.11, 1.05, .11, timber, 1.78, .52, 7.78);
  box(.44, .28, .32, mat("#7a5b43", { roughness: .8 }), 1.78, 1.13, 7.78);
  box(.35, .05, .05, mat("#b64832", { roughness: .6 }), 1.78, 1.22, 7.96);
  sphere(.02, mat("#b64832", { roughness: .6 }), 1.96, 1.44, 7.94);
  box(.5, .08, .38, roofSnow, 1.78, 1.31, 7.78, { cast: false });
  for (let i = 0; i < 9; i++) {
    const fx = -16 + i * 4.0;
    box(.14, 1.05, .14, timber, fx, .52, 13.15);
    box(.17, .06, .17, roofSnow, fx, 1.08, 13.15, { cast: false });
    if (i < 8) box(3.88, .09, .08, timber, fx + 2.0, .8, 13.15);
  }
  /* bare trees with snow on the branches */
  function bareTree(x, z, h, seed) {
    cyl(.08, .15, h, 7, bark, x, h / 2, z, { cast: true });
    for (let i = 0; i < 4; i++) {
      const yy = h * (.46 + i * .12), ang = i * 1.7 + seed, len = h * (.32 - i * .035);
      const bx = x + Math.cos(ang) * len * .2, bz = z + Math.sin(ang) * len * .2;
      cyl(.024, .05, len, 5, bark, bx, yy + len * .28, bz, { rz: Math.cos(ang) * .58, rx: Math.sin(ang) * .58, cast: false });
      sphere(.13, roofSnow, x + Math.cos(ang) * len * .42, yy + len * .5, z + Math.sin(ang) * len * .42, { sx: 1.4, sy: .4, sz: 1.2, seg: 7, cast: false });
    }
    sphere(.46, roofSnow, x, h + .04, z, { sx: 1.15, sy: .3, sz: 1.15, seg: 8, cast: false });
    sphere(.36, roofSnow, x + Math.cos(seed) * .28, h - .22, z + Math.sin(seed) * .28, { sx: 1.1, sy: .34, sz: 1.1, seg: 7, cast: false });
  }
  bareTree(-12.5, 7.6, 5.6, 1.2);
  bareTree(-7.1, 9.1, 6.2, 2.4);
  bareTree(12.6, 2.2, 5.8, 3.1);
  bareTree(13.1, -6.6, 6.0, 4.3);
  bareTree(-11.6, -4.4, 6.4, 5.2);
  bareTree(9.0, -9.5, 5.2, 6.4);
  bareTree(-3.2, 14.6, 6.3, 7.1);

  /* ---------- interior lights ---------- */
  const livingLight = light.point("#ffdcae", .62, -1.7, 2.2, 1.35, { distance: 11, decay: 1.35 });
  const kitchenLight = light.point("#ffe1b8", .56, 2.05, 2.05, 2.35, { distance: 9, decay: 1.4 });
  const tatamiLight = light.point("#ffe0b2", .5, 2.85, 2.1, -1.15, { distance: 9, decay: 1.4 });
  const bathLight = light.point("#ffd7a4", .46, -2.65, 2.12, -2.1, { distance: 7, decay: 1.45 });

  /* ---------- smoke, steam and gentle ambient motion ---------- */
  const puffTex = tex(64, 64, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,252,246,.8)"); rg.addColorStop(.45, "rgba(244,246,250,.28)"); rg.addColorStop(1, "rgba(244,246,250,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { wrap: false });
  const smoke = [], steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 4; i++) {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, transparent: true, opacity: 0, depthWrite: false, color: 0xe8eef4 }));
      sp.position.set(-3.65, 5.95, .35); ctx.scene.add(sp); smoke.push({ sp, ph: i / 4 });
    }
    for (let i = 0; i < 3; i++) {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, transparent: true, opacity: 0, depthWrite: false, color: 0xfff3e2 }));
      sp.position.set(-3.65, 1.05, -2.3); ctx.scene.add(sp); steam.push({ sp, ph: i / 3 });
    }
  }
  ctx.onFrame(now => {
    if (reduceMotion) return;
    const t = now * .001;
    smoke.forEach((p, i) => {
      const f = ((t * .09 + p.ph) % 1 + 1) % 1;
      p.sp.position.set(-3.65 + Math.sin(t * .5 + i * 1.9) * .28 * f + f * .55, 5.88 + f * 2.1, .35 + Math.cos(t * .43 + i) * .22 * f);
      const s = .36 + f * 1.15; p.sp.scale.set(s, s * .9, 1);
      p.sp.material.opacity = Math.sin(f * Math.PI) * .26 * (1 - f * .45);
    });
    steam.forEach((p, i) => {
      const f = ((t * .16 + p.ph) % 1 + 1) % 1;
      p.sp.position.set(-3.65 + Math.sin(t * .6 + i * 2.1) * .08 * f, 1.02 + f * .72, -2.3 + Math.cos(t * .5 + i) * .07 * f);
      const s = .16 + f * .34; p.sp.scale.set(s, s, 1);
      p.sp.material.opacity = Math.sin(f * Math.PI) * .17 * (1 - f * .3);
    });
  });

  return {
    fov: 61,
    exposure: .92,
    shots: [
      { key: "Arrival", title: "Hill farmhouse under deep snow", text: "The sample farmhouse stands on a hill above Biei, its steep roof buried under snow and the chimney sending up smoke.", eye: V(8.4, 1.78, 6.8), look: V(-0.4, 2.9, 0.2), hold: 3.4 },
      { key: "Stove", title: "Timber room and wood stove", text: "A cast-iron wood stove warms the timber living room, with split logs stacked beside it and a kettle on top.", eye: V(-2.95, 1.66, 1.75), look: V(-3.5, 0.95, 0.35), hold: 3.2, travel: 5.2,
        via: [V(6.2, 1.78, 6.4), V(3.4, 1.72, 5.6), V(1.3, 1.66, 5.0), V(0.2, 1.62, 4.5), V(0.1, 1.6, 3.6), V(0.1, 1.6, 2.8), V(-0.7, 1.62, 2.1), V(-1.8, 1.64, 1.85), V(-2.5, 1.65, 1.78)],
        lookVia: [V(2.0, 2.4, 4.0), V(0.2, 1.5, 2.2), V(-1.5, 1.2, 1.2), V(-3.0, 1.1, 0.6)] },
      { key: "Kitchen", title: "Compact rebuilt kitchen", text: "The compact kitchen has a new counter, steel sink and window over snowy fields, with a small dining table nearby.", eye: V(1.32, 1.64, 1.76), look: V(4.02, 1.02, 2.05), hold: 3.2, travel: 4.0,
        via: [V(-2.45, 1.65, 1.8), V(-1.4, 1.64, 1.82), V(-0.3, 1.63, 1.85), V(0.6, 1.63, 1.82), V(1.1, 1.64, 1.78)],
        lookVia: [V(-1.3, 1.1, 0.7), V(0.5, 1.1, 1.4), V(2.4, 1.05, 1.9)] },
      { key: "Bath", title: "Warm hinoki bath", text: "A deep wooden bath sits in the tiled bathroom, with a low stool, bucket and a frosted window letting in winter light.", eye: V(-1.55, 1.62, -1.6), look: V(-3.55, 0.88, -2.3), hold: 3.1, travel: 5.0,
        via: [V(1.05, 1.64, 1.75), V(0.3, 1.64, 1.7), V(-0.6, 1.64, 1.2), V(-1.35, 1.63, 0.4), V(-1.45, 1.62, -0.25), V(-1.45, 1.62, -0.75), V(-1.5, 1.62, -1.15), V(-1.55, 1.62, -1.5)],
        lookVia: [V(1.0, 1.2, 1.0), V(-1.0, 1.1, 0.3), V(-1.45, 1.2, -0.9), V(-2.2, 1.0, -1.9)] },
      { key: "Tatami", title: "Tatami room and alcove", text: "The sample tatami room keeps a low table, floor cushions and a scroll alcove, with sliding shoji screens and a warm ceiling light.", eye: V(1.55, 1.58, 0.2), look: V(2.95, 0.72, -1.45), hold: 3.2, travel: 5.2,
        via: [V(-1.55, 1.62, -1.4), V(-1.5, 1.62, -0.8), V(-1.45, 1.63, -0.2), V(-1.0, 1.64, 0.7), V(-0.2, 1.64, 1.25), V(0.55, 1.64, 1.3), V(1.15, 1.62, 1.2), V(1.35, 1.6, 0.7), V(1.5, 1.58, 0.3)],
        lookVia: [V(-1.4, 1.1, -0.9), V(0.2, 1.0, 0.4), V(1.4, 1.0, 0.6), V(2.2, 0.85, -0.7)] },
      { key: "Shed", title: "Snowy garden and shed", text: "Outside, drifts bank against the timber shed and stacked firewood while bare trees and white hills frame the snowy garden.", eye: V(-4.8, 1.68, 7.4), look: V(-7.2, 1.25, 2.9), hold: 3.4, travel: 5.2,
        via: [V(1.45, 1.58, 0.3), V(1.3, 1.6, 0.75), V(1.1, 1.62, 1.02), V(0.4, 1.63, 1.7), V(0.1, 1.62, 2.5), V(0.1, 1.62, 3.2), V(0.1, 1.63, 3.9), V(-0.4, 1.65, 4.8), V(-1.4, 1.66, 5.7), V(-2.8, 1.67, 6.5), V(-4.2, 1.68, 7.1)],
        lookVia: [V(2.0, 0.9, -0.3), V(1.5, 1.1, 0.8), V(0.3, 1.2, 2.4), V(0.2, 1.4, 4.4), V(-2.5, 1.3, 5.6), V(-5.2, 1.2, 4.6)] }
    ]
  };
};
