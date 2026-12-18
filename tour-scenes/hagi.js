window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["hagi"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and light: clear autumn morning on the Sea of Japan side. */
  sky("#8fb4cf", "#d9e0d8", "#f0e7d3", { fog: "#dbe1da", fogNear: 30, fogFar: 115 });
  light.hemi("#d9e6f2", "#756552", 0.52);
  light.dir("#ffe3b8", 1.85, -9, 11, 9, { tx: 0, ty: 1.2, tz: -0.8, size: 16, map: 1024 });

  /* Palette and surfaces. */
  const extPlaster = mat("#f1ece0", { map: textures.plaster({ base: "#f1ece0", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const streetPlaster = mat("#efe9dc", { map: textures.plaster({ base: "#efe9dc", seed: 12, rx: 4, ry: 1 }), roughness: .93 });
  const intPlaster = mat("#ece4d4", { map: textures.plaster({ base: "#ece4d4", seed: 4, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#4c3929", { map: textures.wood({ base: "#4c3929", dark: "#302216", light: "#68503a", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#7a583e", { map: textures.wood({ base: "#7a583e", dark: "#533924", light: "#987252", planks: 5, rx: 2, ry: 1 }), roughness: .78 });
  const lightWood = mat("#b08a60", { map: textures.wood({ base: "#b08a60", dark: "#876544", light: "#caa57a", planks: 6, rx: 3, ry: 2 }), roughness: .72 });
  const floorWood = mat("#9c7650", { map: textures.wood({ base: "#9c7650", dark: "#735333", light: "#b58e66", planks: 8, rx: 5, ry: 3 }), roughness: .7 });
  const ceilingWood = mat("#8b6a4b", { map: textures.wood({ base: "#8b6a4b", dark: "#654a33", light: "#a4805d", planks: 9, rx: 5, ry: 4 }), roughness: .85, side: "double" });
  const bathWood = mat("#c79a63", { map: textures.wood({ base: "#c79a63", dark: "#9c7042", light: "#dfb684", planks: 5, rx: 2, ry: 1 }), roughness: .66 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4a555e", dark: "#2f3840", light: "#6f7c86", rx: 7, ry: 3 }), roughness: .74 });
  const wallRoofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4a555e", dark: "#2f3840", light: "#6f7c86", rx: 3, ry: 1.5 }), roughness: .78 });
  const ridgeMat = mat("#3a444c", { map: textures.tile({ photo: "kawara", base: "#3a444c", dark: "#252d34", light: "#5a6670", rx: 2, ry: 1 }), roughness: .62 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ base: "#8f8b80", dark: "#615e56", light: "#aca89c", rx: 3, ry: 2 }), roughness: .93 });
  const stoneFloorMat = mat("#8f8b80", { map: textures.stone({ photo: "stonefloor", base: "#8f8b80", dark: "#6b675e", light: "#b0aca0", rx: 2, ry: 2 }), roughness: .9 });
  const rockMat = mat("#7c7f72", { map: textures.gravel({ photo: "mossyrock", base: "#7c7f72", dark: "#5a5e52", light: "#9a9d8e", rx: 2, ry: 2 }), roughness: .95 });
  const barkMat = mat("#5a4634", { map: textures.wood({ photo: "bark", base: "#5a4634", dark: "#3a2c20", light: "#7a624a", rx: 1, ry: 2 }), roughness: .92 });
  const bambooMat = mat("#8d8a4d", { map: textures.wood({ photo: "bamboo", base: "#8d8a4d", dark: "#6b6838", light: "#b0ad6a", rx: 1, ry: 1 }), roughness: .8 });
  const grassMat = mat("#6f8650", { map: textures.grass({ base: "#6f8650", dark: "#4e6539", light: "#8ca064", rx: 12, ry: 10, seed: 6 }), roughness: .97 });
  const mossMat = mat("#5d7446", { map: textures.grass({ photo: "moss", base: "#5d7446", dark: "#405934", light: "#7a8e5a", rx: 3, ry: 3, seed: 9 }), roughness: .98 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#c5beae", dark: "#9c9587", light: "#ded8ca", rx: 3, ry: 2 }), roughness: .95 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ae7e", dark: "#78744c", rx: 3, ry: 3 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0df", frame: "#5a4030" }), roughness: .9, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e6", { transparent: true, opacity: .22, roughness: .08, metalness: .05, side: "double", depthWrite: false, envMapIntensity: .8 });
  const white = mat("#f2efe7", { map: textures.plaster({ base: "#f2efe7", rx: 1, ry: 1 }), roughness: .55 });
  const steel = mat("#b8bfc2", { map: textures.stone({ photo: "metal", base: "#b8bfc2", dark: "#8e9699", light: "#d6dcde", rx: 2, ry: 1 }), roughness: .34, metalness: .68 });
  const black = mat("#2a2d2f", { map: textures.stone({ photo: "metal", base: "#2a2d2f", dark: "#1a1c1e", light: "#44484b", rx: 2, ry: 2 }), roughness: .5, metalness: .35 });
  const ceramic = mat("#44524a", { map: textures.stone({ photo: "stonefloor", base: "#44524a", dark: "#2f3a34", light: "#5d6f64", rx: 1, ry: 1 }), roughness: .35 });
  const ink = mat("#2b2d2f", { map: textures.stone({ photo: "metal", base: "#2b2d2f", dark: "#1a1c1e", light: "#45494c", rx: 1, ry: 1 }), roughness: .55, metalness: .3 });
  const asphalt = mat("#7f8488", { map: textures.gravel({ base: "#7f8488", dark: "#5f6468", light: "#9da2a6", rx: 10, ry: 2 }), roughness: .96 });
  const indigo = mat("#ffffff", { map: textures.fabric({ base: "#33465e", dark: "#223247", light: "#4b627e", rx: 2, ry: 2 }), roughness: .94 });
  const mapleMat = mat("#b4492a", { map: textures.grass({ photo: "leaves", base: "#b4492a", dark: "#7e2f1c", light: "#d06a3a", rx: 2, ry: 2 }), roughness: .9 });
  const mapleMat2 = mat("#cf7a32", { map: textures.grass({ photo: "leaves", base: "#cf7a32", dark: "#9a5620", light: "#e39a55", rx: 2, ry: 2 }), roughness: .9 });
  const leafMat = mat("#4f6f45", { map: textures.grass({ photo: "leaves", base: "#4f6f45", dark: "#35502f", light: "#6c8a5e", rx: 2, ry: 2 }), roughness: .95 });
  const leafMat2 = mat("#638256", { map: textures.grass({ photo: "leaves", base: "#638256", dark: "#46633c", light: "#82a074", rx: 2, ry: 2 }), roughness: .95 });
  const hillMat = mat("#597a59", { map: textures.grass({ photo: "leaves", base: "#597a59", dark: "#3f5c42", light: "#75936f", rx: 6, ry: 4 }), roughness: .96 });
  const hillMat2 = mat("#4f7152", { map: textures.grass({ photo: "leaves", base: "#4f7152", dark: "#37543b", light: "#6a8a6c", rx: 6, ry: 4 }), roughness: .96 });
  const hillMat3 = mat("#67835d", { map: textures.grass({ photo: "leaves", base: "#67835d", dark: "#4a6444", light: "#84a078", rx: 6, ry: 4 }), roughness: .96 });
  const hillMat4 = mat("#607c56", { map: textures.grass({ photo: "leaves", base: "#607c56", dark: "#445e40", light: "#7c9870", rx: 6, ry: 4 }), roughness: .96 });
  const counterMat = mat("#8f8b80", { map: textures.stone({ photo: "stonefloor", base: "#8f8b80", dark: "#6b675e", light: "#b0aca0", rx: 2, ry: 1 }), roughness: .55 });
  const waterMat = mat("#6f8f8c", { map: textures.water({ rx: 2, ry: 2, base: "#3f5a5a", light: "#7f9d9a", dark: "#28403f" }), roughness: .12, metalness: .15 });
  const basinWaterMat = mat("#6f8f8c", { map: textures.water({ rx: 1, ry: 1, base: "#3f5a5a", light: "#7f9d9a", dark: "#28403f" }), roughness: .12, metalness: .15 });
  const paperTex = tex(64, 64, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fff1d2"); gr.addColorStop(.55, "#ffe7bd"); gr.addColorStop(1, "#f2d5a4"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let sd = 17; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 90; i++) { g.strokeStyle = r() > .5 ? "rgba(255,250,235,.20)" : "rgba(150,120,80,.10)"; g.lineWidth = .6; const x = r() * w, y = r() * h, len = 3 + r() * 9, a = r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke(); }
  }, { rx: 1, ry: 1 });
  const warmPaper = basic("#ffffff", { map: paperTex, side: "double" });

  /* Photo-backed tiles, scroll and window view. */
  const floorTileMat = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#b9b1a1", dark: "#8c8679", light: "#d6d0c2", rx: 3, ry: 2 }), roughness: .68 });
  const wallTileMat = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e8e4d8", dark: "#c4bfb0", light: "#ffffff", rx: 2, ry: 2 }), roughness: .5 });
  const tileTrimMat = mat("#4a5a5a", { map: textures.tile({ photo: "walltile", base: "#4a5a5a", dark: "#33403f", light: "#6a7c7a", rx: 2, ry: 1 }), roughness: .45 });
  const scrollTex = tex(96, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#e6dcc2"); bg.addColorStop(.5, "#ded2b6"); bg.addColorStop(1, "#d2c4a4"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let sd = 29; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 160; i++) { g.strokeStyle = r() > .5 ? "rgba(255,250,235,.16)" : "rgba(120,104,76,.08)"; g.lineWidth = .5; const x = r() * w, y = r() * h, len = 2 + r() * 8, a = r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke(); }
    g.fillStyle = "#b9a67e"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
    g.fillStyle = "rgba(60,70,60,.16)"; g.beginPath(); g.moveTo(0, h * .62); g.quadraticCurveTo(w * .25, h * .48, w * .5, h * .6); g.quadraticCurveTo(w * .75, h * .5, w, h * .62); g.lineTo(w, h * .72); g.lineTo(0, h * .72); g.fill();
    g.fillStyle = "rgba(52,64,54,.55)"; g.beginPath(); g.moveTo(w * .12, h * .72); g.lineTo(w * .34, h * .46); g.lineTo(w * .46, h * .58); g.lineTo(w * .62, h * .34); g.lineTo(w * .88, h * .72); g.closePath(); g.fill();
    g.fillStyle = "rgba(40,52,44,.7)"; g.beginPath(); g.moveTo(w * .2, h * .72); g.lineTo(w * .4, h * .54); g.lineTo(w * .52, h * .64); g.lineTo(w * .66, h * .48); g.lineTo(w * .8, h * .72); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,250,238,.55)"; g.beginPath(); g.ellipse(w * .28, h * .3, w * .16, h * .05, 0, 0, 7); g.fill();
    g.fillStyle = "#9c3a2a"; g.fillRect(w - 20, h - 34, 9, 9);
    g.strokeStyle = "rgba(110,94,66,.5)"; g.lineWidth = 2; g.strokeRect(4, 4, w - 8, h - 8);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .95, side: "double" });
  const viewTex = tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fc2dc"); gr.addColorStop(.5, "#dce8e4"); gr.addColorStop(.62, "#c9d7c0"); gr.addColorStop(1, "#7f9862"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(96,124,106,.55)"; g.beginPath(); g.moveTo(0, h * .58); g.quadraticCurveTo(w * .25, h * .42, w * .5, h * .55); g.quadraticCurveTo(w * .75, h * .44, w, h * .56); g.lineTo(w, h * .66); g.lineTo(0, h * .66); g.fill();
    for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "rgba(76,110,58,.45)" : "rgba(140,166,96,.34)"; g.fillRect(0, h * .64 + i * h * .055, w, h * .03); }
    g.fillStyle = "rgba(90,130,70,.6)"; for (let i = 0; i < 22; i++) { const x = (i * 41 + 13) % w; g.fillRect(x, h * .66 + (i % 5) * 6, 3, 10 + (i % 3) * 5); }
    g.fillStyle = "rgba(255,255,255,.28)"; g.fillRect(0, h * .2, w, 6);
  }, { wrap: false });
  const viewMat = basic("#ffffff", { map: viewTex });

  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z, { cast: false, receive: true }); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2, { cast: false, receive: true }); }

  /* ---------- ground, street, hills and neighbourhood ---------- */
  plane(110, 110, grassMat, 0, -.03, -8, { rx: -M / 2, cast: false, receive: false });
  box(38, .04, 5.6, asphalt, 0, .015, 7.9, { cast: false, receive: true });
  box(38, .12, .24, stoneFloorMat, 0, .06, 5.02, { cast: false, receive: true });
  box(38, .02, .14, mat("#5d6266", { map: textures.gravel({ base: "#5d6266", dark: "#44484b", light: "#777c80", rx: 10, ry: 1 }), roughness: .9 }), 0, .045, 5.3, { cast: false, receive: true });
  box(38, .03, .2, mat("#d8d4c8", { map: textures.plaster({ base: "#d8d4c8", rx: 10, ry: 1 }), roughness: .9 }), 0, .05, 5.62, { cast: false, receive: true });
  sphere(30, hillMat, -26, 2.4, -36, { sx: 1.4, sy: .4, sz: .9, seg: 20, cast: false, receive: false });
  sphere(27, hillMat2, 16, 2.8, -40, { sx: 1.35, sy: .4, sz: .85, seg: 20, cast: false, receive: false });
  sphere(24, hillMat3, 38, 2.0, -16, { sx: 1.2, sy: .36, sz: .9, seg: 20, cast: false, receive: false });
  sphere(26, hillMat4, -44, 2.0, -20, { sx: 1.2, sy: .34, sz: .9, seg: 20, cast: false, receive: false });
  function cedar(x, z, h, tone) {
    cyl(.09, .16, h * .52, 8, barkMat, x, h * .26, z, { cast: false, receive: false });
    const m = tone === 0 ? leafMat : leafMat2;
    for (let k = 0; k < 4; k++) cyl(0, h * .2 * (1 - k * .19), h * .3, 9, m, x + (k % 2 ? .05 : -.04), h * (.42 + k * .15), z, { cast: false, receive: false });
  }
  [[-9.4, -8.2, 5.8, 0], [-5.8, -10.4, 6.8, 1], [2.6, -11.2, 6.4, 0], [7.4, -9.4, 7.2, 1], [10.8, -5.2, 5.6, 0], [12.2, 2.4, 6.2, 1], [-12.6, -3.8, 6.0, 1], [-11.8, 3.4, 5.2, 0]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  function neighbour(x, z, w, h, d, body, roof) {
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(x * 2 + z) }), roughness: .93 }), x, h / 2 - .02, z, { cast: false, receive: false });
    box(w + .7, .2, d + .7, mat(roof, { map: textures.tile({ photo: "kawara", base: roof, dark: "#2f3840", light: "#6f7c86", rx: 3, ry: 2 }), roughness: .85 }), x, h + .12, z, { cast: false, receive: false });
    box(w + .8, .1, .18, ridgeMat, x, h + .27, z, { cast: false, receive: false });
    box(w * .3, .85, .06, basic("#dfe7ea"), x - w * .2, h * .58, z + d / 2 + .04, { cast: false });
    box(w * .3 + .1, .95, .05, darkWood, x - w * .2, h * .58, z + d / 2 + .02, { cast: false });
    box(w * .2, .68, .06, midWood, x + w * .2, h * .35, z + d / 2 + .04, { cast: false });
    box(w * .2 + .1, .78, .05, darkWood, x + w * .2, h * .35, z + d / 2 + .02, { cast: false });
  }
  neighbour(-11.4, 1.2, 5.6, 3.8, 5.2, "#eae3d6", "#47525c");
  neighbour(11.2, 1.6, 5.2, 4.0, 5.4, "#e4ded2", "#515d68");
  neighbour(3.8, 12.8, 5.8, 3.4, 4.2, "#e9e1d2", "#4a545e");
  cyl(.1, .13, 6.6, 8, mat("#a9a69e", { map: textures.plaster({ base: "#a9a69e", rx: 1, ry: 4 }), roughness: .95 }), 5.5, 3.3, 5.85, { cast: false });
  box(1.4, .08, .08, darkWood, 5.5, 5.9, 5.85, { cast: false });
  box(1.1, .06, .06, darkWood, 5.5, 6.15, 5.85, { cast: false });
  [4.95, 5.5, 6.05].forEach(x => { cyl(.035, .035, .12, 8, white, x, 5.99, 5.85, { cast: false }); cyl(.035, .035, .12, 8, white, x, 6.24, 5.85, { cast: false }); });
  box(8.5, .012, .012, ink, 1.25, 6.2, 5.85, { cast: false });
  box(7.0, .012, .012, ink, 9.0, 6.2, 5.85, { cast: false });

  /* ---------- street wall, gate and walled garden ---------- */
  function gardenWall(x0, x1) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    box(w, .36, .28, stoneFloorMat, cx, .18, 4.7, { cast: false, receive: true });
    box(w, 1.5, .22, streetPlaster, cx, 1.11, 4.7, { cast: false, receive: true });
    box(w + .12, .1, .66, wallRoofMat, cx, 1.93, 4.7, { cast: false });
    box(w + .12, .07, .2, ridgeMat, cx, 2.0, 4.7, { cast: false });
    const posts = Math.max(1, Math.round(w / 2.2));
    for (let i = 0; i <= posts; i++) { const x = x0 + (w * i) / posts; box(.14, 1.55, .26, darkWood, x, 1.1, 4.7, { cast: false }); }
  }
  gardenWall(-6.4, -2.08);
  gardenWall(-.72, 6.4);
  box(.24, 2.22, .3, darkWood, -2.16, 1.31, 4.7);
  box(.24, 2.22, .3, darkWood, -.64, 1.31, 4.7);
  box(.34, .2, .4, stoneFloorMat, -2.16, .1, 4.7, { cast: false });
  box(.34, .2, .4, stoneFloorMat, -.64, .1, 4.7, { cast: false });
  box(.3, .1, .36, ridgeMat, -2.16, 2.46, 4.7, { cast: false });
  box(.3, .1, .36, ridgeMat, -.64, 2.46, 4.7, { cast: false });
  box(2.42, .12, .92, wallRoofMat, -1.4, 2.38, 4.7, { cast: false });
  box(2.5, .09, .26, ridgeMat, -1.4, 2.47, 4.7, { cast: false });
  box(.68, 1.76, .08, midWood, -1.92, .92, 4.64, { ry: .32, cast: false });
  box(.68, 1.76, .08, midWood, -.88, .92, 4.68, { ry: -.24, cast: false });
  function gateLattice(cx, cz, ry, n) {
    const c = Math.cos(ry), s = Math.sin(ry);
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) * .13;
      box(.035, 1.62, .035, darkWood, cx + u * c + .045 * s, .92, cz - u * s + .045 * c, { ry, cast: false });
    }
    box(.5, .05, .05, ink, cx + .045 * s, .95, cz + .045 * c, { ry, cast: false });
  }
  gateLattice(-1.92, 4.64, .32, 5);
  gateLattice(-.88, 4.68, -.24, 5);
  box(1.2, .06, .5, stoneFloorMat, -1.4, .03, 4.62, { cast: false, receive: true });
  plane(1.2, 2.35, gravelMat, -1.4, .014, 3.45, { rx: -M / 2, cast: false, receive: true });
  [[2.72, .34], [3.26, -.06], [3.82, .18], [4.34, -.04]].forEach(([z, dx]) => cyl(.32, .34, .06, 12, rockMat, -1.4 + dx, .035, z, { cast: false, receive: true }));
  box(1.5, .08, .62, stoneFloorMat, -1.4, .04, 2.45, { cast: false, receive: true });

  /* Walled garden: maple, lantern, shrubs and stone basin. */
  const swayLeaves = [];
  function leafCluster(x, y, z, r, m, sx, sy) {
    const mesh = sphere(r, m, x, y, z, { sx: sx || 1, sy: sy || .82, seg: 9, cast: false, receive: false });
    swayLeaves.push({ m: mesh, x, y, z, ph: x * 1.3 + z * .6 + y * .4 });
    return mesh;
  }
  cyl(.11, .18, 2.5, 8, barkMat, 2.15, 1.25, 3.42, { cast: true, receive: true });
  [[1.72, 2.35, 3.25, -0.55, .6], [2.55, 2.5, 3.6, .6, -.5], [2.25, 2.9, 3.18, .35, .55], [1.9, 2.75, 3.7, -.3, -.4], [2.45, 2.7, 3.2, .45, .3]].forEach(([x, y, z, rz, rx]) => cyl(.04, .075, 1.35, 6, barkMat, x, y, z, { rz, rx, cast: false }));
  leafCluster(2.15, 3.05, 3.42, .72, mapleMat, 1.15, .72);
  leafCluster(1.55, 2.7, 3.25, .56, mapleMat2, 1.05, .8);
  leafCluster(2.72, 2.74, 3.62, .6, mapleMat, 1.0, .78);
  leafCluster(2.22, 2.5, 3.95, .48, mapleMat2, 1.1, .74);
  leafCluster(1.82, 3.28, 3.68, .46, mapleMat, 1.0, .82);
  leafCluster(2.62, 3.26, 3.18, .44, mapleMat2, 1.05, .8);
  leafCluster(2.05, 2.76, 2.95, .42, mapleMat, 1.0, .76);
  leafCluster(1.35, 2.95, 3.55, .4, mapleMat2, 1.05, .78);
  leafCluster(2.95, 2.95, 3.4, .38, mapleMat, 1.0, .8);
  leafCluster(2.35, 3.45, 3.55, .36, mapleMat2, 1.0, .8);
  function shrub(x, z, r, m) { leafCluster(x, r * .62, z, r, m, 1.15, .78); }
  shrub(-5.7, 4.0, .42, leafMat); shrub(-5.15, 3.95, .32, leafMat2); shrub(-2.75, 4.0, .38, leafMat); shrub(-2.25, 4.02, .26, leafMat2);
  shrub(3.6, 4.0, .36, leafMat2); shrub(4.35, 3.96, .44, leafMat); shrub(5.5, 4.02, .36, leafMat); shrub(1.25, 4.1, .25, leafMat2);
  function gardenLantern(x, z, s) {
    box(.52 * s, .12, .52 * s, rockMat, x, .06, z, { cast: false });
    cyl(.11 * s, .14 * s, .78 * s, 8, rockMat, x, .5 * s, z, { cast: false });
    box(.46 * s, .06, .46 * s, rockMat, x, .9 * s, z, { cast: false });
    [[-.19, -.19], [.19, -.19], [-.19, .19], [.19, .19]].forEach(([dx, dz]) => box(.07 * s, .34 * s, .07 * s, rockMat, x + dx * s, 1.1 * s, z + dz * s, { cast: false }));
    box(.3 * s, .26 * s, .3 * s, warmPaper, x, 1.1 * s, z, { cast: false });
    box(.56 * s, .08 * s, .56 * s, rockMat, x, 1.31 * s, z, { cast: false });
    sphere(.36 * s, rockMat, x, 1.4 * s, z, { sy: .42, seg: 8, cast: false });
    sphere(.07 * s, rockMat, x, 1.58 * s, z, { sy: 1.2, seg: 6, cast: false });
  }
  gardenLantern(.35, 4.02, 1.0);
  cyl(.34, .4, .4, 12, rockMat, -4.45, .2, 3.8, { cast: false, receive: true });
  cyl(.25, .25, .03, 12, basinWaterMat, -4.45, .41, 3.8, { cast: false });
  cyl(.025, .03, .85, 6, bambooMat, -4.25, .62, 3.72, { rz: 1.05, cast: false });
  cyl(.07, .07, .02, 10, bambooMat, -4.02, .82, 3.64, { rz: 1.05, cast: false });
  [[.35, 4.3, .3], [-4.1, 4.05, .28], [1.9, 3.95, .22], [-3.2, 3.9, .24]].forEach(([x, z, r]) => sphere(r, mossMat, x, .02, z, { sy: .12, seg: 8, cast: false, receive: false }));

  /* Garden behind the house, seen through the living-room shoji. */
  plane(10, 3.4, mossMat, 0, .004, -5.65, { rx: -M / 2, cast: false, receive: true });
  [[-3.2, .012, -4.55, .3], [-1.9, .012, -5.1, .26], [-2.5, .012, -5.95, .3], [1.7, .012, -5.0, .28], [2.9, .012, -5.6, .32]].forEach(([x, y, z, r]) => cyl(r, r + .02, .05, 10, rockMat, x, y, z, { cast: false }));
  [[-4.6, -6.4, 4.4, 0], [-2.2, -7.5, 5.2, 1], [1.2, -7.4, 4.8, 0], [4.4, -6.6, 5.0, 1]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  /* rice-drying rack (hasu): two end frames, three long rails and hanging sheaves */
  [-4.4, 4.4].forEach(x => { [-6.85, -7.35].forEach(z => box(.09, 2.6, .09, bambooMat, x, 1.3, z, { cast: false })); });
  [1.0, 1.75, 2.5].forEach(y => cyl(.045, .045, 8.9, 8, bambooMat, 0, y, -7.1, { rz: M / 2, cast: false }));
  for (let i = 0; i < 7; i++) { const sx = -3.6 + i * 1.2; cyl(.03, .13, .55, 10, mat("#ad9563", { map: textures.grass({ photo: "thatch", base: "#ad9563", dark: "#7a6a42", light: "#cdb57e", rx: 1, ry: 1 }), roughness: .95 }), sx, .72, -7.1, { cast: false }); }

  /* ---------- house shell ---------- */
  box(9.5, .26, 6.3, stoneFloorMat, 0, -.13, -.875, { cast: false, receive: true });
  box(11.2, .16, 4.23, roofMat, 0, 3.45, .925, { rx: .55, cast: false });
  box(11.2, .16, 4.23, roofMat, 0, 3.45, -2.675, { rx: -.55, cast: false });
  box(11.45, .18, .34, ridgeMat, 0, 4.57, -.875, { cast: false });
  cyl(.105, .105, 11.35, 10, ridgeMat, 0, 4.68, -.875, { rz: M / 2, cast: false });
  [-5.62, 5.62].forEach(x => { box(.22, .34, .5, ridgeMat, x, 4.62, -.875, { cast: false }); sphere(.16, ridgeMat, x, 4.82, -.875, { sy: 1.1, seg: 8, cast: false }); });
  box(11.25, .15, .14, darkWood, 0, 2.42, 2.66, { cast: false });
  box(11.25, .15, .14, darkWood, 0, 2.42, -4.42, { cast: false });
  box(11.3, .12, .06, darkWood, 0, 2.36, 2.72, { cast: false });
  box(11.3, .12, .06, darkWood, 0, 2.36, -4.47, { cast: false });
  for (let i = 0; i < 12; i++) {
    const rx = -5.05 + i * .92;
    box(.06, .07, .78, darkWood, rx, 2.41, 2.52, { rx: .55, cast: false });
    box(.06, .07, .78, darkWood, rx, 2.41, -4.27, { rx: -.55, cast: false });
  }
  cyl(.06, .06, 11.3, 8, black, 0, 2.31, 2.79, { rz: M / 2, cast: false });
  cyl(.06, .06, 11.3, 8, black, 0, 2.31, -4.54, { rz: M / 2, cast: false });
  [[-4.78, 2.79], [4.78, 2.79], [-4.78, -4.54], [4.78, -4.54]].forEach(([x, z]) => { cyl(.045, .045, 2.28, 8, black, x, 1.16, z, { cast: false }); box(.12, .06, .12, black, x, 2.3, z, { cast: false }); });
  [-5.62, 5.62].forEach(x => { box(.08, .16, 4.3, darkWood, x, 3.45, .925, { rx: .55, cast: false }); box(.08, .16, 4.3, darkWood, x, 3.45, -2.675, { rx: -.55, cast: false }); });
  [[2.65, 2.95, 3.02], [2.95, 3.25, 2.55], [3.25, 3.55, 2.08], [3.55, 3.85, 1.6], [3.85, 4.15, 1.1], [4.15, 4.42, .55]].forEach(([y0, y1, hw]) => {
    box(.14, y1 - y0, hw * 2, extPlaster, -4.6, (y0 + y1) / 2, -.875, { cast: false, receive: true });
    box(.14, y1 - y0, hw * 2, extPlaster, 4.6, (y0 + y1) / 2, -.875, { cast: false, receive: true });
  });
  /* Front wall (z = 2.15): entry door and kitchen window openings. */
  wallX(-4.6, -2.05, 2.15, 0, 2.65, .14, extPlaster);
  wallX(-2.05, -.75, 2.15, 2.05, 2.65, .14, extPlaster);
  wallX(-.75, .35, 2.15, 0, 2.65, .14, extPlaster);
  wallX(.35, 2.75, 2.15, 0, .98, .14, extPlaster);
  wallX(.35, 2.75, 2.15, 2.12, 2.65, .14, extPlaster);
  wallX(2.75, 4.6, 2.15, 0, 2.65, .14, extPlaster);
  /* Left wall (x = -4.6): living-room shoji window. */
  wallZ(-3.9, -2.3, -4.6, 0, 2.65, .14, extPlaster);
  wallZ(-2.3, -.7, -4.6, 0, .95, .14, extPlaster);
  wallZ(-2.3, -.7, -4.6, 2.1, 2.65, .14, extPlaster);
  wallZ(-.7, 2.15, -4.6, 0, 2.65, .14, extPlaster);
  /* Right wall (x = 4.6): bath window and kitchen window openings. */
  wallZ(-3.9, -.94, 4.6, 0, 2.65, .14, extPlaster);
  wallZ(-.94, -.26, 4.6, 0, 1.43, .14, extPlaster);
  wallZ(-.94, -.26, 4.6, 2.01, 2.65, .14, extPlaster);
  wallZ(-.26, .6, 4.6, 0, 2.65, .14, extPlaster);
  wallZ(.6, 1.9, 4.6, 0, 1.0, .14, extPlaster);
  wallZ(.6, 1.9, 4.6, 2.05, 2.65, .14, extPlaster);
  wallZ(1.9, 2.15, 4.6, 0, 2.65, .14, extPlaster);
  /* Back wall (z = -3.9): living shoji opening and formal-room window. */
  wallX(-4.6, -3.4, -3.9, 0, 2.65, .14, extPlaster);
  wallX(-3.4, -1.3, -3.9, 0, .25, .14, extPlaster);
  wallX(-3.4, -1.3, -3.9, 2.15, 2.65, .14, extPlaster);
  wallX(-1.3, 2.2, -3.9, 0, 2.65, .14, extPlaster);
  wallX(2.2, 4.0, -3.9, 0, .9, .14, extPlaster);
  wallX(2.2, 4.0, -3.9, 2.1, 2.65, .14, extPlaster);
  wallX(4.0, 4.6, -3.9, 0, 2.65, .14, extPlaster);
  /* Timber posts and beams around the shell. */
  [[-4.6, 2.15], [4.6, 2.15], [-4.6, -3.9], [4.6, -3.9], [-.75, 2.15], [.35, 2.15], [2.75, 2.15]].forEach(([x, z]) => box(.2, 2.66, .2, darkWood, x, 1.33, z, { cast: false }));
  box(9.4, .17, .12, darkWood, 0, 2.52, 2.24, { cast: false });
  box(9.4, .17, .12, darkWood, 0, 2.52, -3.99, { cast: false });
  box(1.7, .1, .9, roofMat, -1.4, 2.36, 2.61, { rx: .24, cast: false });
  /* Interior ceiling and beams. */
  plane(9.06, 5.91, ceilingWood, 0, 2.57, -.875, { rx: M / 2, cast: false, receive: false });
  box(9.1, .16, .14, darkWood, 0, 2.45, -2.7, { cast: false });
  box(9.1, .16, .14, darkWood, 0, 2.45, -1.0, { cast: false });
  box(9.1, .16, .14, darkWood, 0, 2.45, .7, { cast: false });
  /* Front door panels and kitchen shoji window. */
  function doorPanel(x) {
    box(.42, 2.0, .05, darkWood, x, 1.03, 2.17, { cast: false });
    box(.32, 1.74, .02, shojiMat, x, 1.08, 2.21, { cast: false });
    box(.32, 1.74, .02, shojiMat, x, 1.08, 2.13, { cast: false });
    [.95, 1.08, 1.21].forEach(y => box(.34, .03, .03, darkWood, x, y, 2.215, { cast: false }));
    box(.03, 1.74, .03, darkWood, x, 1.08, 2.215, { cast: false });
    box(.04, .16, .04, ink, x + (x < -1.4 ? .12 : -.12), 1.02, 2.225, { cast: false });
  }
  doorPanel(-1.83); doorPanel(-.97);
  box(2.55, .1, .16, darkWood, 1.55, .97, 2.23, { cast: false });
  box(2.55, .1, .16, darkWood, 1.55, 2.13, 2.23, { cast: false });
  [.38, 2.72].forEach(x => box(.12, 1.25, .16, darkWood, x, 1.55, 2.23, { cast: false }));
  box(2.3, 1.06, .03, shojiMat, 1.55, 1.55, 2.17, { cast: false });
  [.95, 1.55, 2.15].forEach(x => box(.05, 1.06, .07, darkWood, x, 1.55, 2.2, { cast: false }));
  box(2.5, .05, .2, darkWood, 1.55, .95, 2.2, { cast: false });
  /* Kitchen window (right wall, x = 4.6): glass in the wall plane, view card outside, sill and herb pot. */
  box(.02, 1.0, 1.24, glassMat, 4.56, 1.525, 1.25, { cast: false });
  [.6, 1.9].forEach(z => box(.08, 1.1, .08, darkWood, 4.54, 1.525, z, { cast: false }));
  [.98, 2.05].forEach(y => box(.08, .08, 1.3, darkWood, 4.54, y, 1.25, { cast: false }));
  box(.14, .06, 1.4, darkWood, 4.5, 1.0, 1.25, { cast: false });
  plane(1.3, 1.0, viewMat, 4.72, 1.525, 1.25, { ry: -M / 2, cast: false, receive: false });
  cyl(.07, .06, .12, 10, ceramic, 4.48, 1.09, .82, { cast: false });
  leafCluster(4.48, 1.21, .82, .11, leafMat, 1.0, .9);
  /* Left wall shoji window (x = -4.6): panel in the wall plane, sill and small vase. */
  box(.03, 1.10, 1.56, shojiMat, -4.56, 1.53, -1.5, { cast: false });
  [-2.3, -.7].forEach(z => box(.1, 1.22, .1, darkWood, -4.56, 1.52, z, { cast: false }));
  box(.1, .1, 1.6, darkWood, -4.56, 2.12, -1.5, { cast: false });
  box(.14, .06, 1.7, darkWood, -4.5, .97, -1.5, { cast: false });
  [-1.9, -1.5, -1.1].forEach(z => box(.04, 1.10, .04, darkWood, -4.53, 1.53, z, { cast: false }));
  cyl(.06, .05, .14, 10, ceramic, -4.46, 1.07, -1.02, { cast: false });
  leafCluster(-4.46, 1.2, -1.02, .1, leafMat2, 1.0, .9);
  /* Back-wall shoji panels and frames. */
  box(.9, 1.85, .03, shojiMat, -2.95, 1.2, -3.82, { cast: false });
  [-3.2, -2.95, -2.7].forEach(x => box(.035, 1.85, .035, darkWood, x, 1.2, -3.795, { cast: false }));
  [2.2, 3.1, 4.0].forEach(x => box(.09, 1.3, .1, darkWood, x, 1.5, -3.84, { cast: false }));
  [.9, 2.1].forEach(y => box(1.86, .09, .1, darkWood, 3.1, y, -3.84, { cast: false }));
  box(1.76, 1.14, .03, shojiMat, 3.1, 1.5, -3.82, { cast: false });
  [2.6, 3.1, 3.6].forEach(x => box(.035, 1.14, .035, darkWood, x, 1.5, -3.795, { cast: false }));
  box(.09, 1.98, .1, darkWood, -3.4, 1.2, -3.84, { cast: false });
  box(.09, 1.98, .1, darkWood, -1.3, 1.2, -3.84, { cast: false });
  box(2.1, .09, .1, darkWood, -2.35, 2.15, -3.84, { cast: false });

  /* ---------- floors ---------- */
  plane(4.08, 4.38, tatamiMat, -2.49, .012, -1.64, { rx: -M / 2, receive: true });
  plane(4.98, 2.38, tatamiMat, 2.04, .012, -2.64, { rx: -M / 2, receive: true });
  plane(4.98, 3.53, floorWood, 2.04, .008, .315, { rx: -M / 2, receive: true });
  plane(2.13, 1.53, floorWood, -3.465, .008, 1.315, { rx: -M / 2, receive: true });
  plane(1.85, 1.53, floorTileMat, -1.475, .014, 1.315, { rx: -M / 2, receive: true });
  box(4.1, .03, .05, darkWood, -2.49, .02, .53, { cast: false });
  box(.05, .03, 4.38, darkWood, -.49, .02, -1.64, { cast: false });
  box(1.9, .1, .12, darkWood, -1.475, .05, .56, { cast: false });
  box(.1, .12, 2.3, darkWood, -.45, .06, -.6, { cast: false });
  box(.12, .06, 2.3, darkWood, -.45, 1.46, -2.79, { cast: false });

  /* ---------- living room ---------- */
  rbox(1.55, .07, .82, .025, midWood, -2.35, .35, -1.75);
  [[-3.02, -2.08], [-1.68, -2.08], [-3.02, -1.42], [-1.68, -1.42]].forEach(([x, z]) => rbox(.07, .315, .07, .015, darkWood, x, .1575, z));
  box(1.35, .06, .06, darkWood, -2.35, .295, -2.08); box(1.35, .06, .06, darkWood, -2.35, .295, -1.42);
  rbox(.42, .025, .28, .01, black, -2.2, .397, -1.7);
  sphere(.105, ceramic, -2.24, .47, -1.72, { sy: .8, seg: 12 });
  cyl(.016, .02, .13, 6, ceramic, -2.11, .49, -1.72, { rz: -1.05 });
  cyl(.03, .03, .03, 8, ceramic, -2.24, .565, -1.72);
  cyl(.045, .04, .085, 10, white, -2.0, .44, -1.64);
  cyl(.045, .04, .085, 10, white, -1.98, .44, -1.79);
  rbox(.58, .07, .58, .03, indigo, -2.35, .05, -1.02);
  rbox(.58, .07, .58, .03, indigo, -2.35, .05, -2.48);
  rbox(.58, .07, .58, .03, indigo, -3.22, .05, -1.75);
  rbox(.55, 1.02, 1.15, .02, darkWood, -4.2, .51, -2.85);
  [.28, .52, .76, .96].forEach(y => { rbox(.04, .19, .98, .01, midWood, -3.92, y, -2.85); box(.05, .035, .16, ink, -3.9, y, -2.85); });
  [[-4.44, -3.4], [-4.44, -2.3]].forEach(([x, z]) => box(.04, .06, .04, ink, x, .99, z, { cast: false }));
  cyl(.16, .2, .04, 12, darkWood, -4.12, .03, -.15, { cast: false });
  cyl(.025, .025, .1, 8, darkWood, -4.12, .1, -.15, { cast: false });
  rbox(.34, .56, .34, .02, warmPaper, -4.12, .43, -.15);
  [[-4.28, -.3], [-3.96, -.3], [-4.28, 0], [-3.96, 0]].forEach(([x, z]) => box(.035, .7, .035, darkWood, x, .37, z));
  cyl(.14, .17, .26, 12, ceramic, -1.55, .13, -3.05);
  cyl(.17, .17, .03, 12, darkWood, -1.55, .27, -3.05, { cast: false });
  cyl(.02, .025, .5, 6, barkMat, -1.55, .5, -3.05, { cast: false });
  leafCluster(-1.55, .78, -3.05, .28, leafMat, 1.0, 1.0);
  leafCluster(-1.38, .9, -3.02, .22, leafMat2, .95, .95);
  leafCluster(-1.7, .92, -3.0, .2, leafMat, .95, .95);
  box(.07, .03, 1.2, darkWood, -4.45, 1.86, -1.5, { cast: false });
  [[-4.42, -2.05], [-4.42, -.95]].forEach(([x, z]) => box(.04, .12, .04, darkWood, x, 1.8, z, { cast: false }));
  sphere(.09, ceramic, -4.42, 1.97, -1.2, { sy: 1.1, seg: 10 });
  cyl(.02, .025, .3, 6, barkMat, -4.42, 2.12, -1.2, { cast: false });
  leafCluster(-4.42, 2.28, -1.2, .12, leafMat2, 1.0, .9);

  /* ---------- formal room: shoji partition, tokonoma and table ---------- */
  [-3.8, -3.13, -2.46, -1.79].forEach(z => box(.09, 2.1, .09, darkWood, -.45, 1.05, z, { cast: false }));
  box(.07, .09, 2.16, darkWood, -.45, 2.1, -2.79, { cast: false });
  box(.07, .09, 2.16, darkWood, -.45, .06, -2.79, { cast: false });
  [-3.46, -2.79, -2.12].forEach(z => {
    box(.04, 1.94, .62, shojiMat, -.45, 1.06, z, { cast: false });
    [-.18, 0, .18].forEach(dz => box(.025, 1.9, .025, darkWood, -.425, 1.06, z + dz, { cast: false }));
    box(.03, .12, .05, ink, -.42, 1.0, z + .22, { cast: false });
  });
  box(.1, .42, 2.08, intPlaster, -.45, 2.34, -2.79, { cast: false });
  box(.16, .18, 2.32, darkWood, -.45, 2.47, -.6, { cast: false });
  box(.14, 2.56, .14, darkWood, -.45, 1.28, -1.77, { cast: false });
  box(.14, 2.56, .14, darkWood, -.45, 1.28, .55, { cast: false });
  rbox(1.45, .14, .72, .02, darkWood, 1.25, .07, -3.47, { cast: false, receive: true });
  box(.06, 2.05, .08, darkWood, .5, 1.14, -3.76, { cast: false });
  box(.06, 2.05, .08, darkWood, 2.0, 1.14, -3.76, { cast: false });
  box(1.66, .14, .12, darkWood, 1.25, 2.2, -3.72, { cast: false });
  box(.56, 1.32, .03, scrollMat, 1.25, 1.5, -3.80, { cast: false });
  box(.68, .045, .045, darkWood, 1.25, 2.17, -3.79, { cast: false });
  box(.68, .045, .045, darkWood, 1.25, .83, -3.79, { cast: false });
  cyl(.09, .12, .26, 12, ceramic, 1.76, .27, -3.48);
  cyl(.015, .022, .52, 6, barkMat, 1.78, .61, -3.48, { rz: -.28 });
  cyl(.012, .018, .34, 6, barkMat, 1.68, .66, -3.46, { rz: .32 });
  leafCluster(1.92, .86, -3.48, .16, mapleMat2, 1.1, .85);
  leafCluster(1.68, .76, -3.46, .12, mapleMat, .95, .85);
  leafCluster(1.58, .9, -3.44, .1, mapleMat2, 1.0, .85);
  rbox(1.3, .06, .72, .025, lightWood, 2.3, .36, -2.55);
  [[1.76, -2.85], [2.84, -2.85], [1.76, -2.25], [2.84, -2.25]].forEach(([x, z]) => rbox(.065, .33, .065, .015, darkWood, x, .165, z));
  box(1.1, .05, .05, darkWood, 2.3, .305, -2.85); box(1.1, .05, .05, darkWood, 2.3, .305, -2.25);
  rbox(.3, .025, .22, .01, ink, 2.15, .4, -2.55);
  cyl(.016, .02, .22, 6, darkWood, 2.55, .405, -2.6, { rz: M / 2 - .25 });
  cyl(.05, .04, .07, 10, white, 2.62, .425, -2.42);
  rbox(.58, .07, .58, .03, indigo, 1.55, .05, -2.05);
  rbox(.58, .07, .58, .03, indigo, 3.05, .05, -2.05);

  /* ---------- genkan and entry details ---------- */
  rbox(1.5, .42, .42, .03, midWood, -3.45, .22, 1.9);
  rbox(1.35, .06, .37, .025, indigo, -3.45, .46, 1.9);
  cyl(.13, .16, .46, 10, ceramic, -2.22, .24, 1.9);
  cyl(.018, .02, .82, 6, ink, -2.19, .62, 1.88, { rz: .12 });
  cyl(.018, .02, .78, 6, midWood, -2.26, .59, 1.93, { rz: -.1 });
  rbox(.36, .05, .16, .01, darkWood, -2.92, .03, 1.58, { cast: false });
  rbox(.19, .045, .27, .015, white, -2.98, .08, 1.58);
  rbox(.19, .045, .27, .015, white, -2.78, .08, 1.6);
  box(.28, .04, .28, darkWood, -4.32, 1.7, 1.95, { cast: false });
  [.3, .6, .9].forEach(x => box(.06, .16, .06, darkWood, -4.6 + x, 1.62, 1.99, { cast: false }));
  /* umbrella stand with two umbrellas */
  cyl(.13, .15, .46, 12, ceramic, -2.55, .24, 1.98, { cast: false });
  cyl(.018, .018, .86, 6, ink, -2.58, .68, 1.97, { rz: .08, cast: false });
  cyl(.018, .018, .82, 6, indigo, -2.51, .66, 2.0, { rz: -.06, cast: false });
  cyl(.03, .03, .12, 8, darkWood, -2.57, 1.12, 1.96, { rz: .08, cast: false });
  const norenSway = [];
  function norenPanel(x) { const m = box(.36, .5, .025, indigo, x, 1.78, 2.3, { cast: false }); norenSway.push({ m, x, ph: x * 2.1 }); return m; }
  cyl(.025, .025, 1.5, 8, darkWood, -1.4, 2.06, 2.31, { rz: M / 2, cast: false });
  norenPanel(-1.79); norenPanel(-1.01);

  /* ---------- kitchen ---------- */
  box(2.4, 1.15, .03, wallTileMat, 1.6, 1.57, 2.06, { cast: false });
  rbox(3.6, .82, .56, .02, midWood, 2.35, .41, 1.77);
  box(3.5, .1, .46, black, 2.35, .06, 1.76, { cast: false });
  [.94, 1.74, 2.54, 3.34].forEach(x => { rbox(.68, .7, .03, .01, lightWood, x, .43, 1.485); rbox(.16, .03, .05, .01, steel, x, .58, 1.46); });
  rbox(3.68, .07, .62, .02, counterMat, 2.35, .855, 1.77);
  /* inset sink, faucet and drainer */
  rbox(.62, .025, .38, .01, steel, 1.2, .9, 1.74);
  rbox(.54, .02, .3, .01, black, 1.2, .895, 1.74);
  cyl(.03, .035, .06, 10, steel, 1.2, .92, 1.97, { cast: false });
  cyl(.022, .022, .26, 8, steel, 1.2, 1.05, 1.97, { cast: false });
  cyl(.02, .02, .2, 8, steel, 1.2, 1.17, 1.88, { rx: 1.1, cast: false });
  cyl(.02, .02, .08, 8, steel, 1.2, 1.13, 1.78, { rx: .2, cast: false });
  cyl(.022, .022, .12, 8, steel, 1.42, .97, 1.97, { rz: M / 2, cast: false });
  /* hob, burners, pot and kettle */
  rbox(.7, .035, .46, .01, black, 2.7, .907, 1.76);
  cyl(.16, .16, .02, 16, ink, 2.53, .93, 1.76);
  cyl(.16, .16, .02, 16, ink, 2.87, .93, 1.76);
  [2.53, 2.87].forEach(x => { box(.3, .015, .02, ink, x, .945, 1.76); box(.02, .015, .3, ink, x, .945, 1.76); });
  cyl(.16, .14, .2, 12, steel, 2.53, 1.045, 1.76);
  cyl(.17, .17, .025, 12, ink, 2.53, 1.155, 1.76);
  cyl(.035, .035, .07, 8, ink, 2.53, 1.2, 1.76);
  sphere(.11, steel, 2.87, 1.04, 1.76, { sy: .85, seg: 12 });
  cyl(.016, .02, .16, 6, steel, 2.98, 1.06, 1.76, { rz: -1.0 });
  /* hood and duct */
  rbox(.82, .3, .42, .02, steel, 2.7, 2.12, 1.84);
  rbox(.34, .32, .26, .015, steel, 2.7, 2.41, 1.94);
  box(.6, .02, .3, black, 2.7, 1.965, 1.84, { cast: false });
  box(.5, .02, .06, warmPaper, 2.7, 1.955, 1.9, { cast: false });
  /* wall cabinet and open shelf */
  rbox(.86, .62, .34, .02, midWood, 3.65, 1.98, 1.93);
  rbox(.38, .54, .03, .01, lightWood, 3.46, 1.98, 1.75);
  rbox(.38, .54, .03, .01, lightWood, 3.84, 1.98, 1.75);
  [3.45, 3.85].forEach(x => rbox(.03, .14, .04, .01, steel, x, 1.84, 1.73));
  box(1.05, .04, .24, midWood, .8, 1.85, 1.94);
  [[.36, 1.9], [1.24, 1.9]].forEach(([x, z]) => box(.04, .16, .04, darkWood, x, 1.76, z, { cast: false }));
  cyl(.07, .065, .18, 10, ceramic, .56, 1.96, 1.94);
  cyl(.06, .055, .14, 10, white, .75, 1.94, 1.94);
  sphere(.085, ceramic, .96, 1.95, 1.94, { sy: .9, seg: 10 });
  cyl(.05, .045, .12, 10, white, 1.12, 1.93, 1.94);
  /* kitchen table with bowl, board and cup */
  rbox(1.0, .06, .62, .025, lightWood, 1.4, .73, .78);
  [[1.0, .54], [1.8, .54], [1.0, 1.02], [1.8, 1.02]].forEach(([x, z]) => rbox(.06, .7, .06, .015, darkWood, x, .35, z));
  box(.86, .05, .05, darkWood, 1.4, .675, .54); box(.86, .05, .05, darkWood, 1.4, .675, 1.02);
  sphere(.12, ceramic, 1.3, .82, .78, { sy: .55, seg: 12 });
  rbox(.42, .03, .26, .01, lightWood, 1.67, .775, .83);
  rbox(.27, .04, .05, .01, black, 1.67, .81, .85, { ry: .35 });
  cyl(.04, .035, .08, 10, white, 1.05, .8, .9);
  /* pendant lamp */
  cyl(.012, .012, .74, 6, ink, 1.4, 2.18, .8, { cast: false });
  cyl(.05, .24, .18, 16, mat("#fff3d8", { map: paperTex, roughness: .7, emissive: "#ffe2a8", emissiveIntensity: .3 }), 1.4, 1.8, .8);
  sphere(.045, warmPaper, 1.4, 1.74, .8, { seg: 8, cast: false });

  /* ---------- bath ---------- */
  box(1.63, 2.2, .1, wallTileMat, 3.715, 1.1, -1.3);
  box(1.63, 2.2, .1, wallTileMat, 3.715, 1.1, .1);
  box(.1, 2.2, .3, wallTileMat, 2.9, 1.1, -1.15);
  box(.1, .25, .75, wallTileMat, 2.9, 2.075, -.625);
  box(.1, 2.2, .35, wallTileMat, 2.9, 1.1, -.075);
  box(1.66, .08, .12, darkWood, 3.715, 2.23, -1.3, { cast: false });
  box(1.66, .08, .12, darkWood, 3.715, 2.23, .1, { cast: false });
  box(.12, 1.98, .08, darkWood, 2.9, .99, -1.0, { cast: false });
  box(.12, 1.98, .08, darkWood, 2.9, .99, -.25, { cast: false });
  box(.12, .08, .83, darkWood, 2.9, 1.97, -.625, { cast: false });
  /* dark tile trim band on the bath walls (1.5 cm off the tile faces) */
  box(1.58, .06, .02, tileTrimMat, 3.74, 1.0, -1.235, { cast: false });
  box(1.58, .06, .02, tileTrimMat, 3.74, 1.0, .035, { cast: false });
  box(.02, .06, 1.2, tileTrimMat, 2.935, 1.0, -.6, { cast: false });
  plane(1.55, 1.28, floorTileMat, 3.72, .016, -.6, { rx: -M / 2, receive: true });
  /* hinoki soaking tub with rim, water, tray and soap */
  rbox(.88, .56, .74, .04, bathWood, 4.0, .28, -.52);
  rbox(.97, .06, .09, .02, bathWood, 4.0, .59, -.87);
  rbox(.97, .06, .09, .02, bathWood, 4.0, .59, -.17);
  rbox(.09, .06, .60, .02, bathWood, 3.56, .59, -.52);
  rbox(.09, .06, .60, .02, bathWood, 4.44, .59, -.52);
  box(.78, .03, .58, waterMat, 4.0, .598, -.52, { cast: false });
  rbox(.84, .03, .22, .01, bathWood, 4.0, .635, -.52);
  rbox(.12, .04, .08, .01, white, 3.78, .67, -.52);
  cyl(.045, .04, .07, 10, ceramic, 4.18, .685, -.52, { cast: false });
  /* stool, bucket and floor mat */
  rbox(.42, .17, .28, .02, bathWood, 3.35, .095, -.28);
  cyl(.13, .11, .2, 12, midWood, 3.5, .11, -1.02);
  cyl(.14, .14, .02, 12, bambooMat, 3.5, .22, -1.02, { cast: false });
  rbox(.5, .02, .34, .01, indigo, 3.3, .026, -.55, { cast: false });
  /* wall shelf, mirror, towel rail and bath faucet */
  box(.7, .04, .14, midWood, 3.5, 1.35, -1.17);
  [[3.2, -1.2], [3.8, -1.2]].forEach(([x, z]) => box(.04, .12, .04, darkWood, x, 1.28, z, { cast: false }));
  cyl(.05, .045, .14, 10, white, 3.36, 1.44, -1.17);
  cyl(.045, .04, .12, 10, ceramic, 3.56, 1.43, -1.17);
  box(.04, .56, .46, darkWood, 4.0, 1.55, -1.25, { cast: false });
  rbox(.02, .5, .4, .01, steel, 4.0, 1.55, -1.215);
  cyl(.02, .02, .5, 8, steel, 2.97, 1.3, -.6, { rx: M / 2, cast: false });
  rbox(.04, .42, .3, .01, indigo, 2.99, 1.1, -.6);
  cyl(.025, .025, .14, 8, steel, 4.0, 1.02, -1.23, { cast: false });
  cyl(.02, .02, .2, 8, steel, 4.0, 1.1, -1.15, { rx: 1.2, cast: false });
  cyl(.02, .02, .08, 8, steel, 4.0, 1.06, -1.06, { rx: .2, cast: false });
  [3.86, 4.14].forEach(x => cyl(.03, .03, .06, 8, steel, x, 1.02, -1.23, { rx: M / 2, cast: false }));
  /* frosted window in the right wall opening */
  box(.02, .56, .66, basic("#e8f2f4", { side: "double" }), 4.56, 1.72, -.6, { cast: false });
  [1.43, 2.01].forEach(y => box(.06, .06, .74, darkWood, 4.55, y, -.6, { cast: false }));
  [-.94, -.26].forEach(z => box(.06, .64, .06, darkWood, 4.55, 1.72, z, { cast: false }));
  box(.14, .05, .8, darkWood, 4.5, 1.42, -.6, { cast: false });

  /* ---------- lights (steady; no flicker) ---------- */
  const livingLamp = light.point("#ffd39d", 0.95, -2.3, 2.12, -1.8, { distance: 8.5, decay: 1.32 });
  const kitchenLamp = light.point("#ffe2bc", 0.8, 2.0, 2.1, 1.0, { distance: 7.5, decay: 1.3 });
  const bathLamp = light.point("#eaf3ff", 0.5, 3.65, 2.02, -0.62, { distance: 4.8, decay: 1.3 });

  /* ---------- gentle animation: maple leaves, noren and kettle steam ---------- */
  const steam = [];
  for (let i = 0; i < 3; i++) {
    const sm = basic("#fff4e8", { transparent: true, opacity: .12, depthWrite: false });
    const sp = sphere(.045, sm, -2.22 + (i - 1) * .015, .56, -1.72 + (i - 1) * .01, { seg: 8, cast: false, receive: false });
    steam.push({ sp, sm, ph: i / 3 });
  }
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < swayLeaves.length; i++) {
      const L = swayLeaves[i], k = Math.sin(t * .62 + L.ph);
      L.m.rotation.z = k * .022;
      L.m.rotation.x = Math.cos(t * .49 + L.ph * .8) * .014;
      L.m.position.x = L.x + k * .018;
    }
    for (let i = 0; i < norenSway.length; i++) {
      const N = norenSway[i];
      N.m.rotation.x = Math.sin(t * 1.15 + N.ph) * .075 + Math.sin(t * 2.2 + N.ph) * .018;
      N.m.position.x = N.x + Math.sin(t * .9 + N.ph) * .012;
    }
    for (let i = 0; i < steam.length; i++) {
      const S = steam[i], p = ((t * .22 + S.ph) % 1 + 1) % 1;
      S.sp.position.set(-2.22 + Math.sin(t * .8 + i * 2) * .04 * p, .56 + p * .46, -1.72 + Math.cos(t * .6 + i) * .03 * p);
      const sc = .6 + p * 1.8;
      S.sp.scale.set(sc, sc, sc);
      S.sm.opacity = Math.sin(p * Math.PI) * .16 * (1 - p * .3);
    }
  });

  return {
    fov: 61,
    shots: [
      {
        key: "Street", title: "Samurai street and plaster wall",
        text: "A long white plaster wall and tiled gate mark this Hagi house, set on a quiet lane among old samurai residences.",
        eye: V(-6.6, 1.9, 9.0), look: V(-0.4, 1.65, 2.0), hold: 3.4
      },
      {
        key: "Living", title: "Tatami living room",
        text: "The living room keeps its tatami, dark timber and low table, with shoji screens opening toward the green rear garden.",
        eye: V(-4.0, 1.64, 0.2), look: V(-1.2, 0.82, -2.2), hold: 3.1, travel: 5.2,
        via: [V(-4.8, 1.72, 7.8), V(-1.8, 1.7, 6.6), V(-1.42, 1.7, 5.2), V(-1.4, 1.68, 4.2), V(-1.4, 1.66, 3.05), V(-1.4, 1.64, 2.35), V(-1.4, 1.62, 1.65), V(-1.4, 1.63, 0.6), V(-1.95, 1.64, 0.22), V(-3.15, 1.64, 0.15)],
        lookVia: [V(-0.5, 1.5, 3.4), V(-1.4, 1.15, 1.7), V(-2.8, 0.95, 0.1), V(-2.1, 0.85, -1.5)]
      },
      {
        key: "Formal", title: "Formal room and alcove",
        text: "Shoji panels separate the formal tatami room, where a hanging scroll and flower vase sit in a quiet timber alcove.",
        eye: V(0.62, 1.62, -1.58), look: V(2.15, 0.95, -3.35), hold: 3.1, travel: 4.4,
        via: [V(-3.5, 1.64, 0.1), V(-2.2, 1.64, -0.35), V(-1.05, 1.64, -0.9), V(-0.25, 1.63, -1.32), V(0.3, 1.62, -1.52)],
        lookVia: [V(-2.4, 0.95, -1.0), V(-1.0, 1.0, -2.1), V(1.2, 1.0, -2.9)]
      },
      {
        key: "Kitchen", title: "Renewed kitchen",
        text: "The renewal brings pale counters, a steel sink and a tiled backsplash into the old timber frame, ready for daily cooking.",
        eye: V(0.55, 1.62, 0.55), look: V(2.65, 0.98, 1.72), hold: 3.1, travel: 4.0,
        via: [V(0.8, 1.62, -1.25), V(0.95, 1.62, -0.55), V(0.95, 1.62, -0.05), V(0.62, 1.62, 0.35)],
        lookVia: [V(1.2, 1.0, -0.8), V(1.7, 1.0, 0.95)]
      },
      {
        key: "Bath", title: "Compact tiled bath",
        text: "A hinoki soaking tub, pale tiled walls and a low wooden stool sit in the rebuilt bathroom beside the kitchen.",
        eye: V(3.3, 1.56, -0.85), look: V(4.18, 0.68, -0.42), hold: 3.0, travel: 4.0,
        via: [V(0.5, 1.62, 0.08), V(1.35, 1.62, 0.02), V(2.2, 1.6, -0.22), V(2.84, 1.58, -0.58)],
        lookVia: [V(1.4, 1.05, 0.1), V(3.2, 1.0, -0.45)]
      },
      {
        key: "Garden", title: "Walled garden",
        text: "Inside the plaster wall, a maple tree, stone lantern and mossy stepping-stone path make a private garden for this house.",
        eye: V(-2.95, 1.68, 2.55), look: V(1.55, 1.32, 3.7), hold: 3.2, travel: 4.8,
        via: [V(2.75, 1.58, -0.7), V(2.35, 1.6, -0.08), V(1.55, 1.62, -0.02), V(0.7, 1.62, 0.1), V(0.15, 1.62, 0.6), V(0.05, 1.62, 1.15), V(-0.45, 1.62, 1.45), V(-1.1, 1.63, 1.65), V(-1.4, 1.65, 2.05), V(-1.4, 1.67, 2.7), V(-1.85, 1.68, 2.62), V(-2.5, 1.68, 2.57)],
        lookVia: [V(1.6, 1.1, -0.2), V(0.4, 1.2, 0.9), V(-1.35, 1.2, 2.3), V(0.3, 1.3, 3.4)]
      }
    ]
  };
};
