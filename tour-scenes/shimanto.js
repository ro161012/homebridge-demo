/* Sample 3D walkthrough: invented 1962 farmhouse, Shimanto, Kochi.
   Interior floor top y=0.55 (house raised on a stone base); doma floor y=0.22. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["shimanto"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, plane, cyl, sphere, sky, light, onFrame } = ctx;
  const F = 0.55, D = 0.22, TOP = 3.25, WY = 1.9, WH = 2.7;
  const rnd = (() => { let s = 73; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- materials ---------- */
  const woodDark = mat("#433225", { map: textures.wood({ base: "#4b3728", dark: "#2c2018", rx: 2, ry: 2 }) });
  const woodMid = mat("#7a5a3d", { map: textures.wood({ base: "#82603f", dark: "#543b27", rx: 2, ry: 2 }) });
  const floorWood = mat("#9c7b55", { map: textures.wood({ base: "#a38058", dark: "#6e5336", planks: 7, rx: 2, ry: 3 }) });
  const deckWood = mat("#8b6a49", { map: textures.wood({ base: "#94724e", dark: "#5e4831", planks: 9, rx: 3, ry: 1 }) });
  const ceilingWood = mat("#8a6a4b", { map: textures.wood({ base: "#8f6d4d", dark: "#5e4732", planks: 8, rx: 4, ry: 3 }), roughness: .92 });
  const plaster = mat("#e6ddca", { map: textures.plaster({ base: "#e7decc", rx: 2, ry: 1.5 }) });
  const plasterOut = mat("#eee5d2", { map: textures.plaster({ base: "#efe6d4", rx: 2, ry: 1.5 }) });
  const tatami = mat("#a8a272", { map: textures.tatami({ rx: 2, ry: 2.5 }) });
  const tatamiR = mat("#a6a071", { map: textures.tatami({ rx: 2, ry: 3 }) });
  const earth = mat("#988162", { roughness: .97, map: textures.gravel({ photo: "doma", base: "#9b8466", dark: "#7a6750", light: "#b39b79", rx: 3, ry: 2 }) });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ rx: 4, ry: 2 }) });
  const stoneStep = mat("#a5a195", { map: textures.stone({ rx: 2, ry: 1 }) });
  const thatchMat = mat("#92784a", { map: textures.thatch({ base: "#947a4c", dark: "#5f4c2e", light: "#b59c66", rx: 6, ry: 3 }) });
  const roofUnder = mat("#4c3a2a", { roughness: .92 });
  const cabinet = mat("#e8e6dc", { roughness: .55 });
  const counterTop = mat("#6b5b49", { map: textures.wood({ base: "#73614d", dark: "#4e4033", planks: 3, rx: 2, ry: 1 }), roughness: .55 });
  const steel = mat("#b4bcc0", { roughness: .3, metalness: .65 });
  const iron = mat("#2e3032", { roughness: .45, metalness: .55 });
  const clay = mat("#8b6a4f", { roughness: .75 });
  const celadon = mat("#8fa392", { roughness: .4 });
  const strawTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#b39a68"; g.fillRect(0, 0, w, h);
    let sd = 5; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 170; i++) { g.strokeStyle = r() > .5 ? "rgba(238,218,170,.32)" : "rgba(92,72,42,.28)"; g.lineWidth = .7 + r() * .8; const x = r() * w, y = r() * h, len = 8 + r() * 16; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 3, y + len); g.stroke(); }
  }, { rx: 2, ry: 2 });
  const straw = mat("#ad9563", { map: strawTex, roughness: .95 });
  const indigo = mat("#314c66", { map: textures.fabric({ photo: false, base: "#314c66", dark: "#21364b", light: "#4a6886", rx: 3, ry: 3 }), roughness: .92 });
  const rust = mat("#9a5a3c", { map: textures.fabric({ photo: false, base: "#9a5a3c", dark: "#6f3f29", light: "#b87856", rx: 3, ry: 3 }), roughness: .92 });
  const cream = mat("#ddd3b9", { map: textures.fabric({ photo: false, base: "#ddd3b9", dark: "#b9ad8f", light: "#eee6d2", rx: 3, ry: 3 }), roughness: .9 });
  const white = mat("#f2efe4", { roughness: .7 });
  const shojiMat = basic("#d2c4ab", { map: textures.shoji({ paper: "#f0e6d2", cols: 4, rows: 5 }), side: "double" });
  const fusumaMat = mat("#d9c8a7", { map: textures.plaster({ base: "#dbcaa9", rx: 1.5, ry: 1.5 }), roughness: .9 });
  const gardenMat = mat("#7e9a5a", { map: textures.grass({ rx: 3, ry: 3, base: "#7e9a5a", dark: "#55703e", light: "#9cb474" }) });
  const waterMat = mat("#9fb2ab", { map: textures.water({ rx: 4, ry: 4, base: "#3f6058", light: "#7f9d92", dark: "#28423e" }), roughness: .22, metalness: .12 });
  const riverMat = mat("#9fb5b0", { map: textures.water({ rx: 6, ry: 2, base: "#3b6261", light: "#86a4a0", dark: "#234548" }), roughness: .2, metalness: .12 });
  const pathMat = mat("#b6a889", { map: textures.gravel({ base: "#b5a78a", dark: "#8f826a", light: "#d3c6a8", rx: 2, ry: 4 }) });
  const bankMat = mat("#c4b99f", { map: textures.gravel({ base: "#c2b69c", dark: "#9b917a", light: "#ddd3ba", rx: 4, ry: 1 }) });

  /* ---------- sky, fog, lights ---------- */
  sky("#7fbadd", "#d3e8ee", "#e9efdc", { fog: "#e4efe3", fogNear: 24, fogFar: 92 });
  light.hemi("#dcebf5", "#7c8b5a", 0.7);
  light.dir("#fff2d0", 1.5, -9, 12, 10, { tx: 0, ty: 0.6, tz: 2, size: 16, far: 85 });
  const fireLight = light.point("#ff9b4d", 1.2, 0.25, 1.3, 1.15, { distance: 7.5, decay: 1.35 });
  const kitchenLight = light.point("#fff0d0", 0.85, -3.0, 2.72, -1.1, { distance: 7, decay: 1.2 });
  const zashikiLight = light.point("#ffe6bf", 0.5, 3.2, 2.7, 1.0, { distance: 7, decay: 1.2 });

  /* ---------- exterior: satoyama, paddies, river, hills ---------- */
  plane(74, 74, gardenMat, 0, -0.32, 8, { rx: -Math.PI / 2 });
  plane(18.6, 11.4, waterMat, 4.1, -0.18, 10.5, { rx: -Math.PI / 2 });
  plane(17.0, 11.2, mat("#3c4f42", { map: textures.gravel({ photo: false, base: "#405247", dark: "#2f4036", light: "#526456", rx: 4, ry: 3 }), roughness: .86 }), 4.3, -0.035, 10.5, { rx: -Math.PI / 2 });
  const paddyMaps = [];
  for (let i = 0; i < 8; i++) {
    const gbase = i % 2 ? "#6b8c48" : "#759650", gdark = i % 2 ? "#4a6a33" : "#527139";
    const paddyMat = mat(i % 2 ? "#5f8448" : "#6a8f4f", { map: textures.grass({ rx: 10, ry: 1, base: gbase, dark: gdark, light: "#84a45e" }), roughness: .92 });
    if (paddyMat && paddyMat.map) paddyMaps.push(paddyMat.map);
    box(16.6 - (i % 3) * .25, 0.2 + (i % 2) * .04, 0.72, paddyMat, 4.3 + ((i % 3) - 1) * .1, -0.07, 5.45 + i * 1.4);
  }
  box(3.0, 0.18, 12.5, pathMat, -6.15, -0.24, 9.0);
  box(3.9, 0.12, 2.3, pathMat, -3.0, -0.18, 4.2);
  box(2.6, 0.16, 1.3, pathMat, 3.2, -0.12, 6.75);
  /* river and low submersible bridge */
  plane(52, 5.6, riverMat, 2, -0.2, 20, { rx: -Math.PI / 2 });
  box(52, 0.22, 0.9, bankMat, 2, -0.17, 17.05);
  box(52, 0.22, 0.9, bankMat, 2, -0.17, 22.95);
  box(1.55, 0.12, 6.2, mat("#b8b6ad", { roughness: .9 }), 2.2, -0.02, 20.0);
  for (let i = 0; i < 6; i++) box(0.1, 0.5, 0.1, mat("#9d9b92"), 2.2 + (i % 2 ? 0.68 : -0.68), 0.22, 17.4 + i * 1.04);
  for (let i = 0; i < 4; i++) box(0.08, 0.08, 5.6, mat("#e2dfd4"), 2.2 + (i % 2 ? 0.7 : -0.7), 0.46, 20);
  /* layered hills */
  [[-22, 40, 15, 5.6, "#4c7554"], [-4, 44, 18, 6.6, "#567f5a"], [14, 44, 17, 6.0, "#4d7553"], [30, 41, 14, 5.2, "#5e8960"], [-36, 45, 16, 5.6, "#6d8c72"], [0, 58, 26, 8.6, "#7b99a2"], [28, 60, 25, 8.0, "#8aa4a6"]].forEach(([x, z, r, h, c]) => { sphere(r, mat(c, { roughness: 1 }), x, h - r * .52, z, { sx: 1.18, sy: .52, sz: .8, seg: 16, cast: false, receive: false }); });
  /* trees and a small storehouse */
  function tree(x, z, s, c) {
    cyl(0.12 * s, 0.18 * s, 2.0 * s, 7, mat("#5b4632"), x, 0.7 * s, z);
    const tm = mat(c, { roughness: .96 }), tm2 = mat("#6d9b55", { roughness: .96 });
    sphere(1.05 * s, tm, x, 2.3 * s, z, { sy: 0.88, seg: 12 });
    sphere(0.72 * s, tm, x + 0.6 * s, 1.85 * s, z + 0.3 * s, { seg: 11 });
    sphere(0.62 * s, tm2, x - 0.55 * s, 2.0 * s, z - 0.25 * s, { seg: 11 });
    sphere(0.5 * s, tm, x + 0.2 * s, 2.8 * s, z - 0.3 * s, { seg: 10 });
    sphere(0.45 * s, tm2, x - 0.35 * s, 2.65 * s, z + 0.4 * s, { seg: 10 });
  }
  tree(-8.2, -4.4, 1.5, "#47713f"); tree(7.6, -4.3, 1.35, "#4b7542");
  for (let i = 0; i < 16; i++) {
    const fx = -19 + i * 2.5, fz = 29.5 + (i % 3) * .7, fs = 1.5 + (i % 4) * .36;
    sphere(fs, mat(i % 3 ? "#4e7746" : "#5b8350", { roughness: .97 }), fx, fs * .5, fz, { sx: 1.25, sy: .95, sz: .9, seg: 10, cast: false, receive: false });
  }
  [[-12, 25.8, 1.7, "#4f7548"], [-5, 26.4, 1.9, "#597f50"], [3, 26.9, 1.8, "#4c7246"], [11, 26.2, 1.9, "#587e50"]].forEach(([x, z, s, c]) => tree(x, z, s, c));
  for (let i = 0; i < 14; i++) {
    const bx = -9 + i * 1.5, bz = i % 3 === 0 ? 4.55 : 16.65, bs = .28 + (i % 4) * .07;
    sphere(bs, mat(i % 2 ? "#4c7244" : "#577d4c", { roughness: .96 }), bx, bs * .5 - .08, bz, { sx: 1.5, sy: .8, sz: 1.05, seg: 10, cast: false, receive: false });
  }
  box(2.9, 2.1, 3.0, mat("#d8ccb5", { map: textures.plaster({ base: "#d9cdb5", rx: 2, ry: 1.5 }) }), -8.8, 0.74, -2.2);
  box(3.5, 0.24, 2.1, thatchMat, -8.8, 2.28, -2.2, { rx: 0.5, cast: false });
  box(3.5, 0.24, 2.1, thatchMat, -8.8, 2.28, -2.2, { rx: -0.5, cast: false });
  /* rice-drying rack (hasu) with sheaves, on a small earth platform in the field */
  for (const dx of [-0.95, 0.95]) {
    box(0.1, 2.95, 0.12, woodMid, 3.2 + dx, 1.4, 6.62);
    box(0.1, 2.95, 0.12, woodMid, 3.2 + dx, 1.4, 6.92);
  }
  [0.95, 1.75, 2.55].forEach(y => cyl(0.045, 0.045, 2.5, 8, woodMid, 3.2, y, 6.77, { rz: Math.PI / 2 }));
  const twine = mat("#6f573c", { roughness: .92 });
  const sheaves = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const y = (j ? 1.75 : 0.95) + 0.22, x = 2.5 + i * 0.44 + (j ? 0.1 : 0), hh = 0.64 + ((i + j) % 3) * 0.07;
    const sheaf = cyl(0.03, 0.16, hh, 12, straw, x, y - hh * .48, 6.77, { rz: (i - 1) * .06 });
    cyl(0.145, 0.09, 0.08, 12, straw, x, y - hh - .02, 6.77, { cast: false });
    cyl(0.04, 0.043, 0.045, 12, twine, x + (i - 1) * .018, y - 0.1, 6.77, { cast: false });
    if (sheaf) sheaves.push({ mesh: sheaf, base: (i - 1) * .06, phase: i * 1.7 + j * 0.9 });
  }

  /* ---------- house shell ---------- */
  box(3.2, 0.85, 3.47, stoneMat, -3.15, 0.125, -1.315);
  box(6.3, 0.85, 6.1, stoneMat, 1.6, 0.125, 0);
  box(3.2, 0.5, 2.63, stoneMat, -3.15, -0.03, 1.735);
  box(9.5, 0.45, 0.18, plasterOut, 0, 3.46, 3.02);
  box(9.5, 0.45, 0.18, plasterOut, 0, 3.46, -3.02);
  /* floors */
  plane(3.2, 2.55, earth, -3.12, D + 0.008, 1.7, { rx: -Math.PI / 2 });
  plane(3.25, 3.55, floorWood, -3.12, F + 0.01, -1.25, { rx: -Math.PI / 2 });
  plane(3.25, 3.95, tatami, 0.13, F + 0.012, 1.02, { rx: -Math.PI / 2 });
  plane(3.2, 2.0, floorWood, 0.13, F + 0.012, -2.0, { rx: -Math.PI / 2 });
  plane(2.9, 5.95, tatamiR, 3.28, F + 0.012, 0.0, { rx: -Math.PI / 2 });
  box(6.35, 0.12, 1.3, deckWood, 1.6, 0.49, 3.7);
  box(6.38, 0.19, 0.08, woodDark, 1.6, 0.46, 4.34);
  box(0.45, 0.5, 0.8, stoneStep, -3.0, 0.05, 3.25);
  box(0.5, 0.42, 0.9, stoneStep, 1.7, 0.09, 4.7);
  /* ceiling and exposed beams */
  box(9.4, 0.08, 6.0, ceilingWood, 0, 3.3, 0, { cast: false });
  [-0.95, 0.55, 2.15].forEach(z => box(9.35, 0.17, 0.2, woodDark, 0, 3.13, z));
  [-1.55, 1.82].forEach(x => box(0.17, 0.19, 6.0, woodDark, x, 3.12, 0));
  /* stone base posts under the veranda */
  [-1.25, 0.85, 2.85, 4.45].forEach(x => box(0.3, 0.62, 0.3, stoneMat, x, 0.0, 4.16));
  /* roof: thatched front and back slopes, ridge, soffits */
  box(10.9, 0.32, 5.4, thatchMat, 0, 4.12, 2.28, { rx: 0.4 });
  box(10.9, 0.32, 4.45, thatchMat, 0, 4.12, -2.08, { rx: -0.5 });
  cyl(0.25, 0.27, 11.0, 10, mat("#5b4b39", { map: textures.thatch({ photo: "wood", base: "#5f4e3b", dark: "#3a2f24", light: "#7c6850", rx: 5, ry: 1 }) }), 0, 5.18, -0.12, { rz: Math.PI / 2 });
  box(10.95, 0.09, 0.85, roofUnder, 0, 3.03, 4.4, { cast: false });
  box(1.35, 0.09, 6.3, roofUnder, -4.9, 2.95, 0.6, { cast: false });
  box(1.35, 0.09, 6.3, roofUnder, 4.9, 2.95, 0.6, { cast: false });
  /* exterior walls */
  box(0.14, WH, 6.0, plasterOut, -4.75, WY, 0);
  box(0.14, WH, 6.0, plasterOut, 4.75, WY, 0);
  box(0.05, 0.55, 5.9, woodMid, -4.83, 0.86, 0, { cast: false });
  box(0.05, 0.55, 5.9, woodMid, 4.83, 0.86, 0, { cast: false });
  /* back wall with kitchen window opening */
  box(0.7, WH, 0.14, plasterOut, -4.4, WY, -3.05);
  box(1.7, 1.05, 0.14, plasterOut, -3.35, 1.075, -3.05);
  box(1.7, 0.6, 0.14, plasterOut, -3.35, 2.95, -3.05);
  box(7.6, WH, 0.14, plasterOut, 1.0, WY, -3.05);
  box(1.4, 0.07, 0.16, woodDark, -3.35, 1.6, -3.04);
  box(1.4, 0.07, 0.16, woodDark, -3.35, 2.65, -3.04);
  box(0.07, 1.05, 0.16, woodDark, -4.03, 2.12, -3.04);
  box(0.07, 1.05, 0.16, woodDark, -2.67, 2.12, -3.04);
  box(0.05, 1.05, 0.1, woodDark, -3.35, 2.12, -3.04);
  const viewTex = ctx.tex(256, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fc2dc"); gr.addColorStop(.55, "#dce8e4"); gr.addColorStop(.62, "#c9d7c0"); gr.addColorStop(1, "#7f9862"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(96,124,106,.55)"; g.beginPath(); g.moveTo(0, h * .58); g.quadraticCurveTo(w * .25, h * .40, w * .5, h * .55); g.quadraticCurveTo(w * .75, h * .42, w, h * .56); g.lineTo(w, h * .65); g.lineTo(0, h * .65); g.fill();
    for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "rgba(76,110,58,.45)" : "rgba(140,166,96,.34)"; g.fillRect(0, h * .62 + i * h * .052, w, h * .028); }
    g.fillStyle = "rgba(90,130,70,.6)"; for (let i = 0; i < 26; i++) { const x = (i * 41 + 13) % w; g.fillRect(x, h * .64 + (i % 5) * 7, 3, 12 + (i % 3) * 5); }
  }, { wrap: false });
  plane(1.65, 1.2, basic("#eef0e8", { map: viewTex }), -3.35, 2.12, -3.19);
  const gardenTex = ctx.tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#b9dfea"); gr.addColorStop(.55, "#dcefd9"); gr.addColorStop(1, "#5f9846");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#4d7d3b" : "#6a9c4f"; g.fillRect(8 + i * 14, 26 + (i % 3) * 6, 3, 70); }
    g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, 22, w, 8);
  }, { wrap: false });
  plane(3.2, 2.3, basic("#ffffff", { map: gardenTex }), -3.35, 2.1, -3.85);
  sphere(1.2, mat("#5d9148", { flat: true }), -5.6, 1.6, -5.0, { seg: 8, cast: false });
  /* front wall z = 3.02 */
  box(0.65, WH, 0.14, plasterOut, -4.425, WY, 3.02);
  box(0.55, WH, 0.14, plasterOut, -1.825, WY, 3.02);
  box(2.0, 0.6, 0.14, woodMid, -3.1, 2.95, 3.02);
  [-4.08, -2.16].forEach(x => box(0.15, 2.42, 0.16, woodMid, x, 1.74, 3.02));
  box(3.3, 0.55, 0.14, plasterOut, 0.13, 2.98, 3.02);
  /* sliding shoji: hearth room front, centre gap open */
  plane(0.8, 2.1, shojiMat, -1.05, 1.6, 3.045);
  plane(0.8, 2.1, shojiMat, 1.15, 1.6, 3.045);
  [-1.48, -0.65, 0.75, 1.58].forEach(x => box(0.07, 2.12, 0.08, woodMid, x, 1.6, 3.04));
  box(3.28, 0.08, 0.1, woodDark, 0.15, 0.58, 3.04);
  /* zashiki front shoji panels */
  for (const x of [2.32, 3.27, 4.22]) plane(0.94, 2.1, shojiMat, x, 1.6, 3.04);
  [1.84, 2.79, 3.74, 4.7].forEach(x => box(0.07, 2.12, 0.08, woodMid, x, 1.6, 3.04));
  box(2.94, 0.08, 0.1, woodDark, 3.27, 0.58, 3.04);
  box(2.94, 0.2, 0.14, woodMid, 3.27, 2.76, 3.02);

  /* ---------- interior partitions ---------- */
  /* left wing: wall between doma and kitchen (doorway x -2.75..-1.85) */
  box(1.95, WH, 0.13, plaster, -3.72, WY, 0.42);
  box(0.35, WH, 0.13, plaster, -1.68, WY, 0.42);
  box(1.0, 0.62, 0.13, woodMid, -2.3, 2.94, 0.42);
  box(0.09, 2.3, 0.16, woodMid, -2.78, 1.7, 0.42);
  box(0.09, 2.3, 0.16, woodMid, -1.82, 1.7, 0.42);
  box(3.1, 0.12, 0.26, woodMid, -3.14, 0.31, 0.3);
  box(0.22, 0.12, 2.55, woodMid, -1.67, 0.31, 1.7);
  /* partition x = -1.55 between kitchen/doma and hearth room, doorway z -0.7..0.25 */
  box(0.12, WH, 2.3, plaster, -1.55, WY, -1.85);
  box(0.12, WH, 2.75, fusumaMat, -1.55, WY, 1.625);
  [-2.9, -0.7, 0.25, 3.0].forEach(z => box(0.17, 2.55, 0.12, woodMid, -1.55, 1.82, z));
  box(0.14, 0.62, 1.0, woodMid, -1.55, 2.94, -0.225);
  box(0.1, 0.1, 2.6, woodMid, -1.5, 2.48, -1.8);
  box(0.1, 0.1, 2.6, woodMid, -1.5, 2.48, 1.65);
  /* zashiki partition x = 1.82, wide opening z -0.75..1.85 */
  box(0.09, 2.1, 2.2, fusumaMat, 1.82, 1.6, -1.85);
  box(0.09, 2.1, 1.15, fusumaMat, 1.82, 1.6, 2.43);
  box(0.14, 0.2, 6.0, woodMid, 1.82, 2.9, 0);
  [-2.95, -0.75, 1.85, 3.0].forEach(z => box(0.15, 2.45, 0.13, woodMid, 1.82, 1.78, z));
  box(0.1, 0.1, 2.2, woodMid, 1.82, 2.5, -1.85);
  box(0.1, 0.1, 1.15, woodMid, 1.82, 2.5, 2.43);
  /* posts in the hearth room */
  [[-1.42, -0.62], [1.7, -0.82], [-1.42, 2.92], [1.68, 2.92]].forEach(([x, z]) => box(0.16, 2.45, 0.16, woodDark, x, 1.78, z));

  /* ---------- kitchen (rebuilt) ---------- */
  box(2.3, 0.8, 0.6, cabinet, -3.2, 0.95, -2.74);
  box(2.42, 0.07, 0.68, counterTop, -3.2, 1.385, -2.72);
  box(0.56, 0.8, 1.7, cabinet, -4.41, 0.95, -1.35);
  box(0.66, 0.07, 1.8, counterTop, -4.39, 1.385, -1.35);
  for (let i = 0; i < 4; i++) box(0.5, 0.68, 0.03, mat("#cfcdc2"), -3.92 + i * 0.54, 0.95, -2.432, { cast: false });
  /* sink under window, faucet, dish rack */
  box(0.62, 0.05, 0.42, steel, -3.35, 1.43, -2.7);
  box(0.5, 0.03, 0.3, mat("#7d878c", { metalness: .5, roughness: .4 }), -3.35, 1.455, -2.7, { cast: false });
  cyl(0.025, 0.025, 0.28, 8, steel, -3.35, 1.58, -2.92);
  cyl(0.022, 0.022, 0.22, 8, steel, -3.35, 1.71, -2.82, { rx: Math.PI / 2 });
  box(0.34, 0.12, 0.26, mat("#d9d5c8"), -4.02, 1.48, -2.68, { cast: false });
  /* stove on left counter with pot, cutting board and jars */
  box(0.5, 0.04, 0.62, mat("#303437", { roughness: .4 }), -4.39, 1.44, -1.1);
  cyl(0.15, 0.15, 0.14, 14, mat("#8d6c4d", { metalness: .25, roughness: .5 }), -4.39, 1.56, -1.22);
  cyl(0.17, 0.17, 0.03, 14, mat("#6d5139"), -4.39, 1.645, -1.22);
  box(0.4, 0.035, 0.28, woodMid, -2.7, 1.44, -2.68);
  sphere(0.1, mat("#6fa348", { flat: true }), -2.35, 1.5, -2.65, { sy: 0.8, seg: 8 });
  cyl(0.085, 0.11, 0.22, 10, celadon, -2.1, 1.53, -2.78);
  cyl(0.06, 0.07, 0.16, 10, clay, -1.9, 1.5, -2.78);
  /* open shelf right of the window */
  box(0.82, 0.05, 0.28, woodMid, -2.14, 2.12, -2.86);
  box(0.78, 0.05, 0.26, woodMid, -2.14, 2.52, -2.86);
  for (let i = 0; i < 2; i++) cyl(0.07, 0.075, 0.17, 10, i === 1 ? celadon : clay, -2.32 + i * 0.3, 2.24, -2.86);
  box(0.26, 0.05, 0.22, mat("#e7e3d8"), -2.2, 2.64, -2.86);
  /* pendant lamp */
  cyl(0.012, 0.012, 0.5, 6, iron, -3.0, 3.02, -1.1, { cast: false });
  const pendantShade = cyl(0.13, 0.27, 0.22, 14, mat("#e8ddc4", { emissive: "#ffe8be", emissiveIntensity: .35 }), -3.0, 2.74, -1.1, { cast: false });

  /* ---------- doma props ---------- */
  const baleTwine = mat("#6f573c", { roughness: .92 });
  [[-4.15, 0.43, 1.2, .08], [-4.13, 0.85, 1.22, -.06], [-4.1, 0.43, 1.95, .04]].forEach(([bx, by, bz, ry]) => {
    rbox(0.86, 0.42, 0.46, 0.16, straw, bx, by, bz, { ry });
    [-.24, .24].forEach(dz => box(0.89, 0.445, 0.045, baleTwine, bx, by, bz + dz, { ry, cast: false }));
  });
  rbox(0.12, 0.3, 0.14, 0.04, mat("#343d3a"), -2.5, 0.39, 1.06);
  rbox(0.12, 0.1, 0.25, 0.04, mat("#343d3a"), -2.5, 0.27, 1.17);
  rbox(0.12, 0.3, 0.14, 0.04, mat("#343d3a"), -2.32, 0.39, 1.14);
  rbox(0.12, 0.1, 0.25, 0.04, mat("#343d3a"), -2.32, 0.27, 1.25);
  cyl(0.11, 0.13, 0.34, 12, clay, -4.35, 0.4, 0.78);
  cyl(0.09, 0.1, 0.26, 12, mat("#7d5f47"), -4.05, 0.36, 0.7);
  cyl(0.18, 0.2, 0.15, 12, straw, -3.85, 0.3, 0.8);
  cyl(0.025, 0.025, 1.75, 7, woodMid, -4.54, 1.08, 1.75, { rz: 0.16 });
  box(0.24, 0.05, 0.16, iron, -4.4, 0.32, 1.7, { rz: 0.16 });
  box(0.24, 0.06, 0.44, woodDark, -3.85, 0.25, 2.55, { ry: 0.2 });
  box(0.2, 0.05, 0.34, woodDark, -3.55, 0.25, 2.64, { ry: 0.2 });

  /* ---------- hearth room: irori, kettle, tatami props ---------- */
  const IX = 0.25, IZ = 1.15, IY = F + 0.02;
  box(1.16, 0.07, 0.12, woodDark, IX, IY + 0.03, IZ - 0.52);
  box(1.16, 0.07, 0.12, woodDark, IX, IY + 0.03, IZ + 0.52);
  box(0.12, 0.07, 1.16, woodDark, IX - 0.52, IY + 0.03, IZ);
  box(0.12, 0.07, 1.16, woodDark, IX + 0.52, IY + 0.03, IZ);
  box(0.9, 0.035, 0.9, mat("#807a6e", { map: textures.gravel({ photo: false, base: "#817b6f", dark: "#5e594f", light: "#9f988b", rx: 2, ry: 2 }), roughness: 1 }), IX, IY, IZ);
  const emberMat = mat("#c44718", { emissive: "#ff4a10", emissiveIntensity: 1.7, roughness: .7 });
  [[-0.2, 0.1], [0.14, 0.22], [0.08, -0.16], [-0.16, -0.2], [0.24, -0.04], [-0.02, 0.04]].forEach(([dx, dz]) => sphere(0.045 + (Math.abs(dx) % .02), emberMat, IX + dx, IY + 0.05, IZ + dz, { sy: 0.5, seg: 8 }));
  const charLog = mat("#3a2c21", { map: textures.wood({ photo: false, base: "#3a2c21", dark: "#15100d", light: "#564335", rx: 1, ry: 2 }), roughness: .96 });
  [[-0.14, 0.09, 0.5, .06], [0.16, -0.1, -0.42, .055], [0.02, 0.19, 1.15, .045]].forEach(([dx, dz, ry, rr]) => cyl(rr * .9, rr, 0.56, 9, charLog, IX + dx, IY + 0.1 + rr * .2, IZ + dz, { rz: Math.PI / 2, ry }));
  const flameMat = basic("#e85810", { transparent: true, opacity: .82, depthWrite: false });
  flameMat.toneMapped = false;
  const flames = [[-0.07, 0.08, 0.24, 0.055], [0.07, 0.12, 0.32, 0.065], [0.01, 0.16, 0.2, 0.045]].map(([dx, dz, hh, rr]) => cyl(rr * .4, rr, hh, 7, flameMat.clone(), IX + dx, IY + 0.1 + hh * .42, IZ + dz, { cast: false }));
  /* kettle and jizaikagi hanging hook */
  cyl(0.015, 0.015, 1.55, 6, iron, IX, 2.35, IZ);
  const lever = cyl(0.03, 0.03, 0.9, 8, woodMid, IX, 1.58, IZ, { rz: Math.PI / 2 });
  box(0.07, 0.18, 0.07, woodDark, IX, 1.48, IZ);
  cyl(0.01, 0.01, 0.36, 6, iron, IX, 1.3, IZ);
  const kettleMat = mat("#33363a", { map: textures.stone({ photo: false, base: "#3a3d41", dark: "#222528", light: "#54585c", rx: 2, ry: 2 }), roughness: .6, metalness: .45 });
  sphere(0.21, kettleMat, IX, 1.04, IZ, { sy: 0.78 });
  cyl(0.075, 0.085, 0.045, 12, kettleMat, IX, 1.2, IZ);
  sphere(0.026, kettleMat, IX, 1.23, IZ, { seg: 8 });
  ctx.add(new T.Mesh(new T.TorusGeometry(0.15, 0.017, 7, 16, Math.PI), kettleMat), { cast: false }).position.set(IX, 1.18, IZ);
  cyl(0.03, 0.05, 0.17, 8, kettleMat, IX + 0.23, 1.04, IZ, { rz: -1.15 });
  /* cushions and a low chest */
  rbox(0.68, 0.09, 0.68, 0.05, rust, -0.75, F + 0.06, 1.55, { ry: 0.2 });
  rbox(0.68, 0.09, 0.68, 0.05, indigo, 0.95, F + 0.06, 0.55, { ry: -0.25 });
  box(0.95, 0.55, 0.42, woodDark, -0.5, F + 0.28, -0.55, { ry: 0.05 });

  cyl(0.05, 0.065, 0.2, 10, celadon, -0.18, F + 0.1, -0.6);
  /* back tatami room: folded futons and a low tansu */
  rbox(1.15, 0.16, 0.8, 0.06, cream, 0.2, F + 0.09, -2.25);
  rbox(0.46, 0.14, 0.34, 0.05, indigo, 0.18, F + 0.4, -2.25, { ry: 0.04 });
  box(0.5, 0.95, 1.0, woodDark, 1.45, F + 0.48, -2.35);

  /* ---------- zashiki room ---------- */
  box(1.35, 0.12, 0.55, woodDark, 3.65, F + 0.06, -2.72);
  box(1.35, 1.75, 0.08, woodDark, 3.65, F + 0.9, -2.91);
  const scrollTex = ctx.tex(64, 128, (g, w, h) => {
    g.fillStyle = "#ebe0c6"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#7b735f"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); g.fillRect(0, 0, 5, h); g.fillRect(w - 5, 0, 5, h);
    g.strokeStyle = "#3e3a32"; g.lineWidth = 3; g.beginPath(); g.moveTo(18, 102); g.bezierCurveTo(20, 70, 42, 44, 34, 22); g.stroke();
    g.fillStyle = "#5d6b55"; g.beginPath(); g.arc(40, 42, 10, 0, 7); g.fill(); g.beginPath(); g.arc(24, 62, 8, 0, 7); g.fill();
  }, { wrap: false });
  plane(0.5, 1.05, basic("#fff", { map: scrollTex }), 3.65, F + 1.15, -2.86);
  cyl(0.07, 0.05, 0.28, 10, celadon, 3.3, F + 0.26, -2.72);
  cyl(0.015, 0.015, 0.7, 6, woodMid, 3.3, F + 0.72, -2.72, { rz: 0.3 });
  sphere(0.1, mat("#7a9b58", { flat: true }), 3.2, F + 0.98, -2.72, { sy: 0.6, seg: 7 });
  box(0.95, 0.07, 0.95, woodDark, 3.3, F + 0.24, -0.35);
  box(0.42, 0.22, 0.42, woodDark, 3.3, F + 0.11, -0.35);
  box(0.52, 0.04, 0.34, woodMid, 3.3, F + 0.3, -0.35);
  sphere(0.07, iron, 3.2, F + 0.41, -0.35, { sy: 0.8, seg: 8 });
  cyl(0.035, 0.05, 0.035, 8, white, 3.38, F + 0.34, -0.3);
  rbox(0.66, 0.09, 0.66, 0.05, cream, 2.45, F + 0.06, -0.25, { ry: 0.15 });
  box(0.44, 0.9, 1.05, woodDark, 4.48, F + 0.45, 0.85);

  /* ---------- engawa veranda ---------- */
  [-1.45, 1.76, 4.62].forEach(x => {
    box(0.14, 2.45, 0.14, woodMid, x, 1.78, 4.2);
    box(0.36, 0.16, 0.36, stoneStep, x, 0.07, 4.2, { cast: false });
  });
  box(6.2, 0.13, 0.12, woodMid, 1.6, 2.96, 4.22);
  box(2.9, 0.08, 0.1, woodMid, -0.05, 1.18, 4.26, { cast: false });
  rbox(0.62, 0.1, 0.62, 0.05, indigo, -0.5, F + 0.07, 3.66, { ry: 0.08 });
  rbox(0.62, 0.1, 0.62, 0.05, rust, 0.65, F + 0.07, 3.68, { ry: -0.1 });
  box(0.56, 0.045, 0.38, woodMid, 0.05, F + 0.12, 3.68);
  cyl(0.055, 0.07, 0.12, 10, clay, -0.08, F + 0.2, 3.68);
  cyl(0.035, 0.045, 0.06, 8, celadon, 0.16, F + 0.17, 3.64);
  cyl(0.035, 0.045, 0.06, 8, celadon, 0.23, F + 0.17, 3.74);
  cyl(0.18, 0.22, 0.34, 12, mat("#8f6b4c", { roughness: .85 }), 4.28, F + 0.17, 3.98);
  const potLeaves = [];
  for (let i = 0; i < 3; i++) {
    const leaf = sphere(0.17, mat(i % 2 ? "#568549" : "#6e9c57", { flat: true }), 4.28 + (rnd() - .5) * 0.22, F + 0.58 + rnd() * 0.28, 3.98 + (rnd() - .5) * 0.2, { seg: 6, cast: false });
    if (leaf) potLeaves.push(leaf);
  }
  box(0.9, 0.06, 0.34, woodDark, -1.0, 0.76, 4.12, { cast: false });
  box(0.34, 0.06, 0.2, woodDark, -0.84, 0.94, 4.12, { ry: 0.15 });

  /* ---------- atmosphere: kettle steam and engawa pollen motes ---------- */
  let steamPoints = null, steamPos = null, steamSeeds = [], steamMat = null;
  let pollenPoints = null, pollenPos = null, pollenSeeds = [], pollenMat = null;
  if (!reduceMotion) {
    const narrow = window.innerWidth < 720;
    const softDot = ctx.tex(32, 32, (g, w, h) => {
      const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(.38, "rgba(255,255,255,.62)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, { wrap: false });

    const steamCount = narrow ? 5 : 10;
    steamPos = new Float32Array(steamCount * 3);
    for (let i = 0; i < steamCount; i++) {
      const s = { ox: (rnd() - .5) * .16, oz: (rnd() - .5) * .13, ph: rnd(), sp: .085 + rnd() * .055, sw: (rnd() - .5) * .12 };
      steamSeeds.push(s);
      steamPos[i * 3] = IX + s.ox; steamPos[i * 3 + 1] = 1.27 + s.ph * .62; steamPos[i * 3 + 2] = IZ + s.oz;
    }
    const steamGeo = new T.BufferGeometry();
    steamGeo.setAttribute("position", new T.BufferAttribute(steamPos, 3));
    steamMat = new T.PointsMaterial({ map: softDot, color: 0xfff4e2, size: .085, transparent: true, opacity: .22, depthWrite: false, sizeAttenuation: true, blending: T.AdditiveBlending });
    steamPoints = new T.Points(steamGeo, steamMat);
    steamPoints.frustumCulled = false;
    ctx.scene.add(steamPoints);

    const pollenCount = narrow ? 8 : 16;
    pollenPos = new Float32Array(pollenCount * 3);
    for (let i = 0; i < pollenCount; i++) {
      const m = { x: -1.4 + rnd() * 6.4, y: F + 0.15 + rnd() * 2.3, z: 2.5 + rnd() * 2.7, ph: rnd() * 6.28, s1: .35 + rnd() * .4, s2: .3 + rnd() * .45, s3: .25 + rnd() * .35, a1: .18 + rnd() * .2, a2: .1 + rnd() * .12, a3: .15 + rnd() * .18 };
      pollenSeeds.push(m);
      pollenPos[i * 3] = m.x; pollenPos[i * 3 + 1] = m.y; pollenPos[i * 3 + 2] = m.z;
    }
    const pollenGeo = new T.BufferGeometry();
    pollenGeo.setAttribute("position", new T.BufferAttribute(pollenPos, 3));
    pollenMat = new T.PointsMaterial({ map: softDot, color: 0xffe6b0, size: .048, transparent: true, opacity: .5, depthWrite: false, sizeAttenuation: true });
    pollenPoints = new T.Points(pollenGeo, pollenMat);
    pollenPoints.frustumCulled = false;
    ctx.scene.add(pollenPoints);
  }

  /* ---------- animation: water, hearth, breeze and lights ---------- */
  onFrame((now, time) => {
    if (reduceMotion) return;
    const t = now * 0.001;
    waterMat.map.offset.x = Math.sin(time * 0.22) * 0.02;
    waterMat.map.offset.y = time * 0.012;
    riverMat.map.offset.x = time * 0.035;
    riverMat.map.offset.y = Math.sin(time * 0.3) * 0.02;
    fireLight.intensity = 1.12 + Math.sin(now * 0.011) * 0.16 + Math.sin(now * 0.027 + 1) * 0.07;
    emberMat.emissiveIntensity = 1.7 + Math.sin(now * 0.008) * 0.3;
    flames.forEach((f, i) => {
      f.scale.y = 1 + Math.sin(now * 0.009 + i * 2.1) * 0.22;
      f.scale.x = f.scale.z = 1 + Math.sin(now * 0.011 + i) * 0.1;
      f.material.opacity = 0.66 + Math.sin(now * 0.016 + i) * 0.12;
    });
    kitchenLight.intensity = 0.84 + Math.sin(now * 0.0017) * 0.02;
    zashikiLight.intensity = 0.5 + Math.sin(now * 0.0013 + 2) * 0.02;
    if (pendantShade && pendantShade.material) pendantShade.material.emissiveIntensity = .35 + Math.sin(t * 1.9 + 1) * .05;

    for (let i = 0; i < paddyMaps.length; i++) {
      const tex = paddyMaps[i];
      tex.offset.x = Math.sin(t * .55 + i * .8) * .006;
      tex.offset.y = Math.cos(t * .42 + i * .6) * .004;
    }
    for (let i = 0; i < sheaves.length; i++) {
      const s = sheaves[i];
      s.mesh.rotation.z = s.base + Math.sin(t * 1.05 + s.phase) * .032;
    }
    for (let i = 0; i < potLeaves.length; i++) {
      const l = potLeaves[i];
      l.rotation.z = Math.sin(t * .9 + i * 1.9) * .05;
      l.rotation.x = Math.cos(t * .7 + i * 1.3) * .028;
    }
    if (lever) lever.rotation.z = Math.PI / 2 + Math.sin(t * .75) * .018;

    if (steamPoints) {
      const o = steamPos;
      for (let i = 0; i < steamSeeds.length; i++) {
        const s = steamSeeds[i], p = (t * s.sp + s.ph) % 1, k = i * 3;
        o[k] = IX + s.ox + Math.sin(t * .8 + s.ph * 6.28) * s.sw * p;
        o[k + 1] = 1.26 + p * .68;
        o[k + 2] = IZ + s.oz + Math.cos(t * .6 + s.ph * 6.28) * s.sw * p * .6;
      }
      steamPoints.geometry.attributes.position.needsUpdate = true;
      steamMat.opacity = .2 + Math.sin(t * 1.1) * .035;
    }
    if (pollenPoints) {
      const o = pollenPos;
      for (let i = 0; i < pollenSeeds.length; i++) {
        const m = pollenSeeds[i], k = i * 3;
        o[k] = m.x + Math.sin(t * m.s1 + m.ph) * m.a1;
        o[k + 1] = m.y + Math.sin(t * m.s2 + m.ph * 1.7) * m.a2;
        o[k + 2] = m.z + Math.cos(t * m.s3 + m.ph) * m.a3;
      }
      pollenPoints.geometry.attributes.position.needsUpdate = true;
      pollenMat.opacity = .42 + Math.sin(t * .6 + 1) * .08;
    }
  });

  return {
    fov: 60,
    exposure: .94,
    shots: [
      { key: "Fields", title: "A farmhouse above its own rice field",
        text: "This sample 1962 farmhouse sits on a raised stone base above vivid paddies near the Shimanto River in Kochi.",
        eye: V(-6.2, 1.75, 11.6), look: V(0.4, 1.95, 1.4), hold: 3.4 },
      { key: "Doma", title: "Earthen entry and farm tools",
        text: "The doma keeps a packed-earth floor for boots, straw bales and tools, with a timber step up to the living rooms.",
        eye: V(-3.45, 1.88, 4.35), look: V(-3.2, 0.92, 1.25), hold: 3.2, travel: 4.6,
        via: [V(-5.55, 1.72, 8.6), V(-4.95, 1.72, 5.9), V(-3.85, 1.85, 4.95)],
        lookVia: [V(-0.8, 1.5, 1.8)] },
      { key: "Kitchen", title: "A rebuilt kitchen in the old frame",
        text: "The sample renovation rebuilds the kitchen with pale cabinets, a steel sink and a window over the fields.",
        eye: V(-1.95, 1.7, 0.35), look: V(-3.6, 1.3, -2.5), hold: 3.2, travel: 4.4,
        via: [V(-2.62, 1.9, 3.0), V(-2.3, 1.78, 1.4), V(-2.25, 1.72, 0.7), V(-2.1, 1.7, 0.45)],
        lookVia: [V(-3.0, 1.35, -0.6), V(-3.3, 1.25, -1.6)] },
      { key: "Hearth", title: "Irori at the centre of the home",
        text: "A sunken irori with a hanging kettle warms the tatami room, its smoke-dark beams part of the original timber frame.",
        eye: V(-1.0, 1.45, 2.65), look: V(0.3, 0.9, 1.0), hold: 3.3, travel: 4.0,
        via: [V(-1.68, 1.62, -0.1), V(-1.45, 1.52, 0.7), V(-1.15, 1.47, 1.8)],
        lookVia: [V(-0.2, 1.3, 0.1), V(0.2, 1.0, 0.8)] },
      { key: "Paddies", title: "Paddies, river and drying rack",
        text: "The engawa looks over the sample's 600 m² rice field, a drying rack of sheaves, the Shimanto River and low hills.",
        eye: V(0.55, 1.72, 3.9), look: V(3.2, 1.0, 11.0), hold: 3.4, travel: 4.2,
        via: [V(-0.5, 1.6, 2.5), V(-0.05, 1.65, 3.2), V(0.3, 1.7, 3.75)],
        lookVia: [V(0.2, 1.3, 5.5), V(2.0, 1.1, 9.0)] },
      { key: "Engawa", title: "Timber veranda under deep eaves",
        text: "The timber engawa connects the tatami rooms to the paddies, a shaded place for tea, boots and open sliding doors.",
        eye: V(3.95, 1.86, 3.78), look: V(-0.8, 1.55, 3.25), hold: 3.3, travel: 4.6,
        via: [V(1.6, 1.74, 3.95), V(2.9, 1.82, 3.95)],
        lookVia: [V(2.6, 1.3, 7.5)] }
    ]
  };
};
