/* Sample 3D walkthrough: invented 1962 farmhouse, Shimanto, Kochi.
   Interior floor top y=0.55 (house raised on a stone base); doma floor y=0.22. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["shimanto"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, plane, cyl, sphere, sky, light, onFrame } = ctx;
  const F = 0.55, D = 0.22, TOP = 3.25, WY = 1.9, WH = 2.7;
  const rnd = (() => { let s = 73; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- materials ---------- */
  const woodDark = mat("#4a3829", { map: textures.wood({ photo: "wood", base: "#4b3728", dark: "#2c2018", rx: 2, ry: 2 }) });
  const woodMid = mat("#8a6a4a", { map: textures.wood({ photo: "wood", base: "#82603f", dark: "#543b27", rx: 2, ry: 2 }) });
  const floorWood = mat("#c2b196", { map: textures.wood({ photo: "oakfloor", base: "#c2b196", dark: "#9c8a70", planks: 7, rx: 2, ry: 3 }) });
  const deckWood = mat("#b3a288", { map: textures.wood({ photo: "oakfloor", base: "#b3a288", dark: "#8a7a62", planks: 9, rx: 3, ry: 1 }) });
  const ceilingWood = mat("#b8a58c", { map: textures.wood({ photo: "plank", base: "#b8a58c", dark: "#8f7a60", planks: 8, rx: 4, ry: 3 }), roughness: .92 });
  const plaster = mat("#e6ddca", { map: textures.plaster({ base: "#e7decc", rx: 2, ry: 1.5 }) });
  const plasterOut = mat("#eee5d2", { map: textures.plaster({ base: "#efe6d4", rx: 2, ry: 1.5 }) });
  const tatami = mat("#a8a272", { map: textures.tatami({ rx: 2, ry: 2.5 }) });
  const tatamiR = mat("#a6a071", { map: textures.tatami({ rx: 2, ry: 3 }) });
  const earth = mat("#988162", { roughness: .97, map: textures.gravel({ photo: "doma", base: "#9b8466", dark: "#7a6750", light: "#b39b79", rx: 3, ry: 2 }) });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ photo: "stone", rx: 4, ry: 2 }) });
  const stoneStep = mat("#a5a195", { map: textures.stone({ photo: "stonefloor", base: "#a5a195", dark: "#8a877d", light: "#c2beb2", rx: 2, ry: 1 }) });
  const thatchMat = mat("#c9a86e", { map: textures.thatch({ base: "#b08f5c", dark: "#7a5f3a", light: "#d8bd8a", rx: 6, ry: 3 }) });
  const roofUnder = mat("#4c3a2a", { map: textures.wood({ photo: "wood", base: "#4c3a2a", dark: "#2e2218", light: "#6b5540", rx: 3, ry: 2 }), roughness: .92 });
  const cabinet = mat("#e8e6dc", { map: textures.plaster({ base: "#e8e6dc", rx: 1.5, ry: 1 }), roughness: .55 });
  const counterTop = mat("#73614d", { map: textures.wood({ photo: "table", base: "#73614d", dark: "#4e4033", rx: 2, ry: 1 }), roughness: .5 });
  const steel = mat("#b4bcc0", { map: textures.gravel({ photo: "metal", base: "#b4bcc0", dark: "#8f989d", light: "#d6dde0", rx: 2, ry: 2 }), roughness: .32, metalness: .7 });
  const iron = mat("#2e3032", { map: textures.gravel({ photo: "metal", base: "#2e3032", dark: "#1c1e20", light: "#4a4e52", rx: 1, ry: 1 }), roughness: .45, metalness: .6 });
  const clay = mat("#8b6a4f", { map: textures.stone({ photo: "stonefloor", base: "#8b6a4f", dark: "#6e513a", light: "#a9886a", rx: 1, ry: 1 }), roughness: .75 });
  const celadon = mat("#8fa392", { map: textures.plaster({ base: "#8fa392", rx: 1, ry: 1 }), roughness: .28, metalness: .05 });
  const straw = mat("#c9b07a", { map: textures.grass({ photo: "grass", base: "#c9b07a", dark: "#9a7f4e", light: "#e2cc98", rx: 2, ry: 2 }), roughness: .95 });
  const indigo = mat("#2b4f78", { map: textures.fabric({ photo: "linen", base: "#2b4f78", dark: "#1d3654", light: "#456a94", rx: 3, ry: 3 }), roughness: .92 });
  const rust = mat("#b05a30", { map: textures.fabric({ photo: false, base: "#b05a30", dark: "#7d3d1f", light: "#cf7a50", rx: 3, ry: 3 }), roughness: .92 });
  const cream = mat("#e6dcc2", { map: textures.fabric({ photo: false, base: "#e6dcc2", dark: "#bfb294", light: "#f4eedc", rx: 3, ry: 3 }), roughness: .9 });
  const white = mat("#f2efe4", { map: textures.plaster({ base: "#f2efe4", rx: 1, ry: 1 }), roughness: .65 });
  const shojiMat = basic("#d2c4ab", { map: textures.shoji({ paper: "#f0e6d2", cols: 4, rows: 5 }), side: "double" });
  const fusumaMat = mat("#d9c8a7", { map: textures.plaster({ base: "#dbcaa9", rx: 1.5, ry: 1.5 }), roughness: .9 });
  const gardenMat = mat("#7e9a5a", { map: textures.grass({ rx: 3, ry: 3, base: "#7e9a5a", dark: "#55703e", light: "#9cb474" }) });
  const waterMat = mat("#9fb2ab", { map: textures.water({ rx: 4, ry: 4, base: "#3f6058", light: "#7f9d92", dark: "#28423e" }), roughness: .14, metalness: .18 });
  const riverMat = mat("#9fb5b0", { map: textures.water({ rx: 6, ry: 2, base: "#3b6261", light: "#86a4a0", dark: "#234548" }), roughness: .13, metalness: .18 });
  const pathMat = mat("#b6a889", { map: textures.gravel({ base: "#b5a78a", dark: "#8f826a", light: "#d3c6a8", rx: 2, ry: 4 }) });
  const bankMat = mat("#c4b99f", { map: textures.gravel({ base: "#c2b69c", dark: "#9b917a", light: "#ddd3ba", rx: 4, ry: 1 }) });
  const barkMat = mat("#6b5540", { map: textures.wood({ photo: "bark", base: "#6b5540", dark: "#3e3022", light: "#8a7156", rx: 2, ry: 2 }), roughness: .96 });
  const leafMat = c => mat(c, { map: textures.grass({ photo: "grass", base: c, dark: "#3a5c32", light: "#7fa35c", rx: 2, ry: 2 }), roughness: .95 });
  const rockMat = mat("#7d7a70", { map: textures.gravel({ photo: "mossyrock", base: "#7d7a70", dark: "#5a584f", light: "#9c988c", rx: 2, ry: 2 }), roughness: .95 });

  /* ---------- sky, fog, lights ---------- */
  sky("#7fbadd", "#d3e8ee", "#e9efdc", { fog: "#e4efe3", fogNear: 24, fogFar: 92 });
  light.hemi("#d4e8f5", "#74845a", 0.45);
  light.dir("#fff0cc", 1.85, -9, 10.2, 10, { tx: 0, ty: 0.6, tz: 2, size: 16, far: 85 });
  const fireLight = light.point("#ff9548", 1.45, 0.25, 1.3, 1.15, { distance: 7.5, decay: 1.45 });
  const kitchenLight = light.point("#ffedc8", 1.02, -3.0, 2.72, -1.1, { distance: 7, decay: 1.35 });
  const zashikiLight = light.point("#ffe2b8", 0.68, 3.2, 2.7, 1.0, { distance: 7, decay: 1.35 });

  /* ---------- exterior: satoyama, paddies, river, hills ---------- */
  plane(74, 74, gardenMat, 0, -0.32, 8, { rx: -Math.PI / 2 });
  plane(18.6, 11.4, waterMat, 4.1, -0.18, 10.5, { rx: -Math.PI / 2 });
  plane(17.0, 11.2, mat("#3c4f42", { map: textures.gravel({ photo: "mossyrock", base: "#405247", dark: "#2f4036", light: "#526456", rx: 4, ry: 3 }), roughness: .86 }), 4.3, -0.035, 10.5, { rx: -Math.PI / 2 });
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
  box(1.55, 0.12, 6.2, mat("#b8b6ad", { map: textures.gravel({ photo: "stonefloor", base: "#b8b6ad", dark: "#96948c", light: "#d2d0c8", rx: 2, ry: 4 }), roughness: .9 }), 2.2, -0.02, 20.0);
  for (let i = 0; i < 6; i++) box(0.1, 0.5, 0.1, stoneStep, 2.2 + (i % 2 ? 0.68 : -0.68), 0.22, 17.4 + i * 1.04);
  for (let i = 0; i < 4; i++) box(0.08, 0.08, 5.6, white, 2.2 + (i % 2 ? 0.7 : -0.7), 0.46, 20);
  /* layered hills */
  [[-22, 40, 15, 5.6, "#4c7554"], [-4, 44, 18, 6.6, "#567f5a"], [14, 44, 17, 6.0, "#4d7553"], [30, 41, 14, 5.2, "#5e8960"], [-36, 45, 16, 5.6, "#6d8c72"], [0, 58, 26, 8.6, "#7b99a2"], [28, 60, 25, 8.0, "#8aa4a6"]].forEach(([x, z, r, h, c]) => { sphere(r, mat(c, { roughness: 1, map: textures.grass({ photo: "grass", base: c, dark: "#3f5c44", light: "#7f9a78", rx: 6, ry: 6 }) }), x, h - r * .52, z, { sx: 1.18, sy: .52, sz: .8, seg: 16, cast: false, receive: false }); });
  /* trees and a small storehouse */
  function tree(x, z, s, c) {
    cyl(0.11 * s, 0.18 * s, 2.1 * s, 8, barkMat, x, 0.72 * s, z);
    cyl(0.05 * s, 0.08 * s, 1.0 * s, 6, barkMat, x + 0.32 * s, 1.75 * s, z + 0.1 * s, { rz: -0.6 });
    cyl(0.045 * s, 0.07 * s, 0.9 * s, 6, barkMat, x - 0.3 * s, 1.7 * s, z - 0.12 * s, { rz: 0.55 });
    const tm = leafMat(c), tm2 = leafMat("#6d9b55");
    sphere(1.05 * s, tm, x, 2.35 * s, z, { sy: 0.86, seg: 12 });
    sphere(0.72 * s, tm, x + 0.62 * s, 1.9 * s, z + 0.3 * s, { seg: 11 });
    sphere(0.62 * s, tm2, x - 0.56 * s, 2.05 * s, z - 0.25 * s, { seg: 11 });
    sphere(0.52 * s, tm, x + 0.2 * s, 2.85 * s, z - 0.3 * s, { seg: 10 });
    sphere(0.46 * s, tm2, x - 0.36 * s, 2.68 * s, z + 0.4 * s, { seg: 10 });
    sphere(0.4 * s, tm, x + 0.1 * s, 1.72 * s, z + 0.55 * s, { seg: 10 });
  }
  tree(-8.2, -4.4, 1.5, "#47713f"); tree(7.6, -4.3, 1.35, "#4b7542");
  for (let i = 0; i < 16; i++) {
    const fx = -19 + i * 2.5, fz = 29.5 + (i % 3) * .7, fs = 1.5 + (i % 4) * .36;
    sphere(fs, leafMat(i % 3 ? "#4e7746" : "#5b8350"), fx, fs * .5, fz, { sx: 1.25, sy: .95, sz: .9, seg: 10, cast: false, receive: false });
  }
  [[-12, 25.8, 1.7, "#4f7548"], [-5, 26.4, 1.9, "#597f50"], [3, 26.9, 1.8, "#4c7246"], [11, 26.2, 1.9, "#587e50"]].forEach(([x, z, s, c]) => tree(x, z, s, c));
  for (let i = 0; i < 14; i++) {
    const bx = -9 + i * 1.5, bz = i % 3 === 0 ? 4.55 : 16.65, bs = .28 + (i % 4) * .07;
    sphere(bs, leafMat(i % 2 ? "#4c7244" : "#577d4c"), bx, bs * .5 - .08, bz, { sx: 1.5, sy: .8, sz: 1.05, seg: 10, cast: false, receive: false });
  }
  /* garden rocks and a stone lantern beside the path */
  [[-4.9, 4.2, .42], [-2.4, 4.65, .3], [5.4, 4.9, .36], [6.2, 4.3, .26]].forEach(([x, z, r]) => sphere(r, rockMat, x, -0.2 + r * .32, z, { sx: 1.35, sy: .62, sz: 1.0, seg: 10, cast: false }));
  box(0.52, 0.18, 0.52, stoneStep, -5.35, -0.06, 5.55);
  cyl(0.085, 0.12, 0.78, 10, stoneStep, -5.35, 0.42, 5.55);
  box(0.34, 0.3, 0.34, stoneStep, -5.35, 0.96, 5.55);
  rbox(0.58, 0.12, 0.58, 0.04, stoneStep, -5.35, 1.17, 5.55, { cast: false });
  sphere(0.075, stoneStep, -5.35, 1.28, 5.55, { seg: 8, cast: false });
  box(2.9, 2.1, 3.0, mat("#d8ccb5", { map: textures.plaster({ base: "#d9cdb5", rx: 2, ry: 1.5 }) }), -8.8, 0.74, -2.2);
  box(3.1, 0.36, 3.2, stoneMat, -8.8, -0.14, -2.2);
  box(0.86, 1.55, 0.06, woodDark, -8.8, 0.62, -0.68);
  box(0.06, 0.7, 0.7, woodDark, -7.32, 1.25, -2.2);
  box(3.5, 0.24, 2.1, thatchMat, -8.8, 2.28, -2.2, { rx: 0.5, cast: false });
  box(3.5, 0.24, 2.1, thatchMat, -8.8, 2.28, -2.2, { rx: -0.5, cast: false });
  cyl(0.11, 0.12, 3.6, 8, woodDark, -8.8, 2.86, -2.2, { rz: Math.PI / 2 });
  /* rice-drying rack (hasu) with sheaves, on a small earth platform in the field */
  for (const dx of [-0.95, 0.95]) {
    box(0.1, 2.95, 0.12, woodMid, 3.2 + dx, 1.4, 6.62);
    box(0.1, 2.95, 0.12, woodMid, 3.2 + dx, 1.4, 6.92);
  }
  [0.95, 1.75, 2.55].forEach(y => cyl(0.045, 0.045, 2.5, 8, woodMid, 3.2, y, 6.77, { rz: Math.PI / 2 }));
  const twine = mat("#6f573c", { map: textures.fabric({ photo: false, base: "#6f573c", dark: "#4a3826", light: "#8f7656", rx: 2, ry: 2 }), roughness: .92 });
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
  plane(3.25, 3.995, tatami, 0.13, F + 0.012, 0.9975, { rx: -Math.PI / 2 });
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
  /* roof: thatched front and back slopes, ridge, soffits, eave rafters */
  box(10.9, 0.32, 5.4, thatchMat, 0, 4.12, 2.28, { rx: 0.4 });
  box(10.9, 0.32, 4.45, thatchMat, 0, 4.12, -2.08, { rx: -0.5 });
  const ridgeMat = mat("#5b4b39", { map: textures.thatch({ photo: "wood", base: "#5f4e3b", dark: "#3a2f24", light: "#7c6850", rx: 5, ry: 1 }) });
  cyl(0.25, 0.27, 11.0, 10, ridgeMat, 0, 5.18, -0.12, { rz: Math.PI / 2 });
  for (let i = 0; i < 12; i++) cyl(0.032, 0.032, 0.95, 6, woodDark, -5.05 + i * 0.92, 5.43, -0.12, { rx: Math.PI / 2, cast: false });
  box(10.95, 0.09, 0.85, roofUnder, 0, 3.03, 4.4, { cast: false });
  box(1.35, 0.09, 6.3, roofUnder, -4.9, 2.95, 0.6, { cast: false });
  box(1.35, 0.09, 6.3, roofUnder, 4.9, 2.95, 0.6, { cast: false });
  box(10.97, 0.17, 0.1, woodDark, 0, 2.995, 4.79, { cast: false });
  box(10.95, 0.15, 0.09, woodDark, 0, 2.98, -4.04, { cast: false });
  for (let i = 0; i < 12; i++) box(0.07, 0.09, 0.95, woodDark, -5.0 + i * 0.91, 2.96, 4.32, { rx: 0.4, cast: false });
  /* exterior walls */
  box(0.14, WH, 6.0, plasterOut, -4.75, WY, 0);
  box(0.14, WH, 6.0, plasterOut, 4.75, WY, 0);
  box(0.05, 0.55, 5.9, woodMid, -4.83, 0.86, 0, { cast: false });
  box(0.05, 0.55, 5.9, woodMid, 4.83, 0.86, 0, { cast: false });
  /* back wall with kitchen window opening */
  box(0.63, WH, 0.14, plasterOut, -4.365, WY, -3.05);
  box(1.4, 1.05, 0.14, plasterOut, -3.35, 1.075, -3.05);
  box(1.4, 0.6, 0.14, plasterOut, -3.35, 2.95, -3.05);
  box(7.33, WH, 0.14, plasterOut, 1.015, WY, -3.05);
  box(1.4, 0.07, 0.12, woodDark, -3.35, 1.6, -3.03);
  box(1.4, 0.07, 0.12, woodDark, -3.35, 2.65, -3.03);
  box(0.07, 1.05, 0.12, woodDark, -4.03, 2.12, -3.03);
  box(0.07, 1.05, 0.12, woodDark, -2.67, 2.12, -3.03);
  box(0.05, 1.05, 0.1, woodDark, -3.35, 2.12, -3.04);
  const viewTex = ctx.tex(256, 160, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h * .62);
    sky.addColorStop(0, "#8fb6d8"); sky.addColorStop(.55, "#c9dde6"); sky.addColorStop(1, "#e6ead9");
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(112,138,150,.55)"; g.beginPath(); g.moveTo(0, h * .52); g.quadraticCurveTo(w * .18, h * .40, w * .36, h * .50); g.quadraticCurveTo(w * .55, h * .38, w * .74, h * .49); g.quadraticCurveTo(w * .88, h * .43, w, h * .50); g.lineTo(w, h * .64); g.lineTo(0, h * .64); g.fill();
    g.fillStyle = "rgba(74,104,78,.8)"; g.beginPath(); g.moveTo(0, h * .58); for (let i = 0; i <= 16; i++) { const x = i / 16 * w; g.lineTo(x, h * (.56 + Math.sin(i * 1.7) * .018 + (i % 3) * .006)); } g.lineTo(w, h * .66); g.lineTo(0, h * .66); g.fill();
    for (let i = 0; i < 9; i++) {
      const y0 = h * (.63 + i * .038), y1 = y0 + h * .034;
      g.fillStyle = i % 2 ? "#7d9a55" : "#8ca962"; g.fillRect(0, y0, w, y1 - y0);
      g.fillStyle = "rgba(58,84,48,.35)"; g.fillRect(0, y1 - 1.2, w, 1.4);
      for (let k = 0; k < 30; k++) { const x = (k * 37 + i * 13) % w; g.fillStyle = i % 2 ? "rgba(60,92,46,.5)" : "rgba(170,190,120,.4)"; g.fillRect(x, y0 + 1, 1.5, y1 - y0 - 2); }
    }
    g.fillStyle = "#5a5148"; g.beginPath(); g.moveTo(w * .70, h * .60); g.lineTo(w * .80, h * .54); g.lineTo(w * .90, h * .60); g.closePath(); g.fill();
    g.fillStyle = "#d8d0bd"; g.fillRect(w * .74, h * .60, w * .12, h * .045);
    g.fillStyle = "rgba(52,82,54,.85)"; for (const [tx, ty, tr] of [[.08, .57, .035], [.14, .55, .045], [.93, .57, .04], [.62, .58, .03]]) { g.beginPath(); g.arc(w * tx, h * ty, w * tr, 0, 7); g.fill(); }
    const hz = g.createLinearGradient(0, h * .5, 0, h * .68); hz.addColorStop(0, "rgba(236,238,224,.28)"); hz.addColorStop(1, "rgba(236,238,224,0)"); g.fillStyle = hz; g.fillRect(0, h * .5, w, h * .18);
  }, { wrap: false });
  plane(1.65, 1.2, basic("#eef0e8", { map: viewTex }), -3.35, 2.12, -3.19);
  const gardenTex = ctx.tex(128, 96, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#b9dfea"); gr.addColorStop(.55, "#dcefd9"); gr.addColorStop(1, "#5f9846");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#4d7d3b" : "#6a9c4f"; g.fillRect(8 + i * 14, 26 + (i % 3) * 6, 3, 70); }
    g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, 22, w, 8);
  }, { wrap: false });
  plane(3.2, 2.3, basic("#ffffff", { map: gardenTex }), -3.35, 2.1, -3.85);
  sphere(1.2, leafMat("#5d9148"), -5.6, 1.6, -5.0, { seg: 10, cast: false });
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
  box(3.28, 0.1, 0.12, woodMid, 0.15, 2.68, 3.04);
  /* zashiki front shoji panels */
  for (const x of [2.32, 3.27, 4.22]) plane(0.94, 2.1, shojiMat, x, 1.6, 3.04);
  [1.84, 2.79, 3.74, 4.7].forEach(x => box(0.07, 2.12, 0.08, woodMid, x, 1.6, 3.04));
  box(2.94, 0.08, 0.1, woodDark, 3.27, 0.58, 3.04);
  box(2.94, 0.06, 0.1, woodDark, 3.27, 2.63, 3.04);
  box(2.94, 0.2, 0.14, woodMid, 3.27, 2.76, 3.02);
  /* fusuma door pulls */
  [[-1.484, 1.05], [-1.484, 2.2], [-1.616, 1.05], [-1.616, 2.2], [1.769, -1.35], [1.769, 2.15], [1.871, -1.35], [1.871, 2.15]].forEach(([hx, hz]) => cyl(0.034, 0.034, 0.012, 10, iron, hx, 1.45, hz, { rz: Math.PI / 2, cast: false }));

  /* ---------- interior partitions ---------- */
  /* left wing: wall between doma and kitchen (doorway x -2.75..-1.85) */
  box(1.95, WH, 0.13, plaster, -3.72, WY, 0.42);
  box(0.35, WH, 0.13, plaster, -1.68, WY, 0.42);
  box(0.89, 0.62, 0.13, woodMid, -2.3, 2.94, 0.42);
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
  box(2.3, 0.7, 0.6, cabinet, -3.2, 1.0, -2.68);
  box(2.26, 0.1, 0.54, woodDark, -3.2, 0.6, -2.66, { cast: false });
  box(2.42, 0.07, 0.68, counterTop, -3.2, 1.385, -2.64);
  box(0.56, 0.7, 1.7, cabinet, -4.39, 1.0, -1.35);
  box(0.5, 0.1, 1.66, woodDark, -4.37, 0.6, -1.35, { cast: false });
  box(0.66, 0.07, 1.8, counterTop, -4.35, 1.385, -1.35);
  box(2.3, 0.15, 0.02, plaster, -3.2, 1.495, -2.97, { cast: false });
  for (let i = 0; i < 4; i++) {
    box(0.5, 0.6, 0.03, cabinet, -3.92 + i * 0.54, 1.0, -2.372, { cast: false });
    box(0.02, 0.12, 0.02, iron, -3.92 + i * 0.54 + 0.18, 1.05, -2.345, { cast: false });
  }
  box(0.03, 0.6, 0.78, cabinet, -4.095, 1.0, -1.75, { cast: false });
  box(0.03, 0.6, 0.78, cabinet, -4.095, 1.0, -0.95, { cast: false });
  box(0.02, 0.12, 0.02, iron, -4.065, 1.05, -1.42, { cast: false });
  box(0.02, 0.12, 0.02, iron, -4.065, 1.05, -1.28, { cast: false });
  /* sink under window, faucet, dish rack */
  box(0.62, 0.03, 0.42, steel, -3.35, 1.435, -2.64);
  plane(0.5, 0.3, mat("#6f787c", { map: textures.gravel({ photo: "metal", base: "#6f787c", dark: "#4f585c", light: "#9aa4a8", rx: 1, ry: 1 }), roughness: .35, metalness: .65 }), -3.35, 1.455, -2.64, { rx: -Math.PI / 2 });
  cyl(0.025, 0.025, 0.28, 8, steel, -3.35, 1.56, -2.88);
  cyl(0.022, 0.022, 0.24, 8, steel, -3.35, 1.7, -2.76, { rx: Math.PI / 2 });
  box(0.07, 0.02, 0.02, steel, -3.28, 1.47, -2.88, { cast: false });
  box(0.34, 0.03, 0.26, woodMid, -4.02, 1.435, -2.62, { cast: false });
  for (let i = 0; i < 3; i++) box(0.02, 0.1, 0.24, woodMid, -4.13 + i * 0.11, 1.49, -2.62, { cast: false });
  for (let i = 0; i < 2; i++) cyl(0.085, 0.085, 0.012, 14, white, -4.08 + i * 0.11, 1.56, -2.62, { rx: Math.PI / 2, cast: false });
  /* stove on left counter with pot, cutting board and jars */
  box(0.5, 0.04, 0.62, iron, -4.35, 1.44, -1.1);
  cyl(0.15, 0.15, 0.14, 14, iron, -4.35, 1.53, -1.22);
  cyl(0.17, 0.17, 0.03, 14, iron, -4.35, 1.615, -1.22);
  sphere(0.03, iron, -4.35, 1.66, -1.22, { seg: 8 });
  box(0.4, 0.035, 0.28, woodMid, -2.7, 1.4375, -2.62);
  sphere(0.1, leafMat("#6fa348"), -2.35, 1.5, -2.59, { sy: 0.8, seg: 10 });
  cyl(0.085, 0.11, 0.22, 10, celadon, -2.25, 1.53, -2.72);
  cyl(0.06, 0.07, 0.16, 10, clay, -2.06, 1.5, -2.72);
  /* open shelf right of the window */
  box(0.82, 0.05, 0.28, woodMid, -2.14, 2.12, -2.84);
  box(0.78, 0.05, 0.26, woodMid, -2.14, 2.52, -2.84);
  for (let i = 0; i < 2; i++) cyl(0.07, 0.075, 0.17, 10, i === 1 ? celadon : clay, -2.32 + i * 0.3, 2.23, -2.84);
  box(0.26, 0.05, 0.22, cabinet, -2.2, 2.57, -2.84);
  /* pendant lamp */
  cyl(0.012, 0.012, 0.5, 6, iron, -3.0, 3.02, -1.1, { cast: false });
  const pendantShade = cyl(0.13, 0.27, 0.22, 14, mat("#e8ddc4", { map: textures.plaster({ base: "#e8ddc4", rx: 1, ry: 1 }), emissive: "#ffe8be", emissiveIntensity: .35 }), -3.0, 2.74, -1.1, { cast: false });

  /* ---------- doma props ---------- */
  const baleTwine = mat("#6f573c", { map: textures.fabric({ photo: false, base: "#6f573c", dark: "#4a3826", light: "#8f7656", rx: 2, ry: 2 }), roughness: .92 });
  const bootMat = mat("#343d3a", { map: textures.fabric({ photo: false, base: "#343d3a", dark: "#1f2523", light: "#4f5a56", rx: 2, ry: 2 }), roughness: .8 });
  [[-4.15, 0.43, 1.2, .08], [-4.13, 0.85, 1.22, -.06], [-4.1, 0.43, 1.95, .04]].forEach(([bx, by, bz, ry]) => {
    rbox(0.86, 0.42, 0.46, 0.16, straw, bx, by, bz, { ry });
    [-.22, .22].forEach(dx => box(0.05, 0.445, 0.48, baleTwine, bx + dx, by, bz, { ry, cast: false }));
  });
  rbox(0.12, 0.3, 0.14, 0.04, bootMat, -2.5, 0.39, 1.06);
  rbox(0.12, 0.1, 0.25, 0.04, bootMat, -2.5, 0.27, 1.17);
  rbox(0.12, 0.3, 0.14, 0.04, bootMat, -2.32, 0.39, 1.14);
  rbox(0.12, 0.1, 0.25, 0.04, bootMat, -2.32, 0.27, 1.25);
  cyl(0.11, 0.13, 0.34, 12, clay, -4.35, 0.4, 0.78);
  cyl(0.09, 0.1, 0.26, 12, clay, -4.05, 0.36, 0.7);
  cyl(0.18, 0.2, 0.15, 12, straw, -3.85, 0.3, 0.8);
  cyl(0.025, 0.025, 1.75, 7, woodMid, -4.54, 1.08, 1.75, { rz: 0.16 });
  box(0.24, 0.05, 0.16, iron, -4.4, 0.32, 1.7, { rz: 0.16 });
  box(0.24, 0.06, 0.44, woodDark, -3.85, 0.25, 2.55, { ry: 0.2 });
  box(0.2, 0.05, 0.34, woodDark, -3.55, 0.25, 2.64, { ry: 0.2 });
  /* stacked firewood beside the step */
  [[-2.25, 0.28], [-2.13, 0.28], [-2.01, 0.28], [-1.89, 0.28], [-2.19, 0.39], [-2.07, 0.39], [-1.95, 0.39], [-2.13, 0.5], [-2.01, 0.5]].forEach(([fx, fy]) => cyl(0.055, 0.06, 0.52, 8, barkMat, fx, fy, 0.86, { rx: Math.PI / 2, cast: false }));

  /* ---------- hearth room: irori, kettle, tatami props ---------- */
  const IX = 0.25, IZ = 1.15, IY = F + 0.02;
  box(1.16, 0.07, 0.12, woodDark, IX, IY + 0.03, IZ - 0.52);
  box(1.16, 0.07, 0.12, woodDark, IX, IY + 0.03, IZ + 0.52);
  box(0.12, 0.07, 1.04, woodDark, IX - 0.52, IY + 0.03, IZ);
  box(0.12, 0.07, 1.04, woodDark, IX + 0.52, IY + 0.03, IZ);
  box(0.9, 0.035, 0.9, mat("#807a6e", { map: textures.gravel({ photo: "ash", base: "#817b6f", dark: "#5e594f", light: "#9f988b", rx: 2, ry: 2 }), roughness: 1 }), IX, IY, IZ);
  const emberMat = mat("#c44718", { emissive: "#ff4a10", emissiveIntensity: 1.7, roughness: .7 });
  [[-0.2, 0.1], [0.14, 0.22], [0.08, -0.16], [-0.16, -0.2], [0.24, -0.04], [-0.02, 0.04]].forEach(([dx, dz]) => sphere(0.045 + (Math.abs(dx) % .02), emberMat, IX + dx, IY + 0.05, IZ + dz, { sy: 0.5, seg: 8 }));
  const charLog = mat("#3a2c21", { map: textures.wood({ photo: "bark", base: "#3a2c21", dark: "#15100d", light: "#564335", rx: 1, ry: 2 }), roughness: .96 });
  [[-0.14, 0.09, 0.5, .06], [0.16, -0.1, -0.42, .055], [0.02, 0.19, 1.15, .045]].forEach(([dx, dz, ry, rr]) => cyl(rr * .9, rr, 0.56, 9, charLog, IX + dx, IY + 0.1 + rr * .2, IZ + dz, { rz: Math.PI / 2, ry }));
  const flameMat = basic("#e85810", { transparent: true, opacity: .82, depthWrite: false });
  flameMat.toneMapped = false;
  const flames = [[-0.07, 0.08, 0.24, 0.055], [0.07, 0.12, 0.32, 0.065], [0.01, 0.21, 0.2, 0.04]].map(([dx, dz, hh, rr]) => cyl(rr * .4, rr, hh, 7, flameMat.clone(), IX + dx, IY + 0.1 + hh * .42, IZ + dz, { cast: false }));
  /* kettle and jizaikagi hanging hook */
  cyl(0.015, 0.015, 1.55, 6, iron, IX, 2.35, IZ);
  const lever = cyl(0.03, 0.03, 0.9, 8, woodMid, IX, 1.58, IZ, { rz: Math.PI / 2 });
  box(0.07, 0.18, 0.07, woodDark, IX, 1.48, IZ);
  cyl(0.01, 0.01, 0.36, 6, iron, IX, 1.3, IZ);
  const kettleMat = mat("#33363a", { map: textures.gravel({ photo: "metal", base: "#3a3d41", dark: "#222528", light: "#54585c", rx: 2, ry: 2 }), roughness: .45, metalness: .55 });
  sphere(0.21, kettleMat, IX, 1.04, IZ, { sy: 0.78 });
  cyl(0.075, 0.085, 0.045, 12, kettleMat, IX, 1.2, IZ);
  sphere(0.026, kettleMat, IX, 1.23, IZ, { seg: 8 });
  ctx.add(new T.Mesh(new T.TorusGeometry(0.15, 0.017, 7, 16, Math.PI), kettleMat), { cast: false }).position.set(IX, 1.18, IZ);
  cyl(0.03, 0.05, 0.17, 8, kettleMat, IX + 0.23, 1.04, IZ, { rz: -1.15 });
  /* cushions and a low chest */
  rbox(0.68, 0.09, 0.68, 0.05, rust, -0.75, F + 0.06, 1.55, { ry: 0.2 });
  rbox(0.68, 0.09, 0.68, 0.05, indigo, 1.3, F + 0.06, 0.25, { ry: -0.25 });
  box(0.95, 0.55, 0.42, woodDark, -0.5, F + 0.287, -0.55, { ry: 0.05 });
  box(0.4, 0.2, 0.02, woodMid, -0.72, F + 0.36, -0.33, { ry: 0.05, cast: false });
  box(0.4, 0.2, 0.02, woodMid, -0.27, F + 0.36, -0.33, { ry: 0.05, cast: false });
  box(0.1, 0.02, 0.02, iron, -0.72, F + 0.36, -0.315, { ry: 0.05, cast: false });
  box(0.1, 0.02, 0.02, iron, -0.27, F + 0.36, -0.315, { ry: 0.05, cast: false });

  cyl(0.05, 0.065, 0.2, 10, celadon, -0.18, F + 0.1, -0.6);
  /* back tatami room: folded futons and a low tansu */
  rbox(1.15, 0.16, 0.8, 0.06, cream, 0.2, F + 0.092, -2.25);
  rbox(0.46, 0.14, 0.34, 0.05, indigo, 0.18, F + 0.242, -2.25, { ry: 0.04 });
  box(0.5, 0.95, 1.0, woodDark, 1.45, F + 0.487, -2.35);
  box(0.02, 0.2, 0.86, woodMid, 1.19, F + 0.3, -2.35, { cast: false });
  box(0.02, 0.2, 0.86, woodMid, 1.19, F + 0.56, -2.35, { cast: false });
  box(0.02, 0.2, 0.86, woodMid, 1.19, F + 0.82, -2.35, { cast: false });
  box(0.02, 0.03, 0.14, iron, 1.175, F + 0.3, -2.35, { cast: false });
  box(0.02, 0.03, 0.14, iron, 1.175, F + 0.56, -2.35, { cast: false });
  box(0.02, 0.03, 0.14, iron, 1.175, F + 0.82, -2.35, { cast: false });

  /* ---------- zashiki room ---------- */
  box(1.35, 0.12, 0.55, woodDark, 3.65, F + 0.066, -2.70);
  box(1.35, 1.75, 0.08, woodDark, 3.65, F + 1.007, -2.91);
  const scrollTex = ctx.tex(96, 192, (g, w, h) => {
    const paper = g.createLinearGradient(0, 0, w, h); paper.addColorStop(0, "#f0e6cd"); paper.addColorStop(.5, "#e7dcc0"); paper.addColorStop(1, "#efe5cc"); g.fillStyle = paper; g.fillRect(0, 0, w, h);
    let sd = 11; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 90; i++) { g.fillStyle = r() > .5 ? "rgba(255,252,240,.16)" : "rgba(120,100,70,.06)"; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 4); }
    g.fillStyle = "rgba(120,134,128,.34)"; g.beginPath(); g.moveTo(10, h * .62); g.quadraticCurveTo(w * .3, h * .44, w * .52, h * .58); g.quadraticCurveTo(w * .74, h * .42, w - 10, h * .56); g.lineTo(w - 10, h * .68); g.lineTo(10, h * .68); g.fill();
    g.fillStyle = "rgba(74,92,78,.5)"; g.beginPath(); g.moveTo(10, h * .66); g.quadraticCurveTo(w * .35, h * .58, w * .6, h * .65); g.quadraticCurveTo(w * .8, h * .6, w - 10, h * .64); g.lineTo(w - 10, h * .72); g.lineTo(10, h * .72); g.fill();
    g.strokeStyle = "#3e3a32"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(24, h * .82); g.bezierCurveTo(30, h * .64, 58, h * .46, 48, h * .24); g.stroke();
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(44, h * .44); g.quadraticCurveTo(62, h * .34, 70, h * .22); g.stroke();
    g.fillStyle = "#5d6b55"; for (const [px, py, pr] of [[52, .26, 7], [66, .22, 6], [38, .36, 6], [58, .38, 5], [30, .5, 5]]) { g.beginPath(); g.arc(w * px / 100, h * py, pr, 0, 7); g.fill(); }
    g.fillStyle = "#a33a2c"; g.fillRect(w - 26, h - 34, 10, 10);
    g.fillStyle = "#7b735f"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10); g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
  }, { wrap: false });
  plane(0.5, 1.05, basic("#fff", { map: scrollTex }), 3.65, F + 1.15, -2.86);
  cyl(0.012, 0.012, 0.56, 6, woodDark, 3.65, F + 1.69, -2.855, { rz: Math.PI / 2, cast: false });
  cyl(0.012, 0.012, 0.56, 6, woodDark, 3.65, F + 0.61, -2.855, { rz: Math.PI / 2, cast: false });
  cyl(0.07, 0.05, 0.28, 10, celadon, 3.3, F + 0.272, -2.70);
  cyl(0.015, 0.015, 0.7, 6, woodMid, 3.3, F + 0.72, -2.70, { rz: 0.3 });
  sphere(0.1, leafMat("#7a9b58"), 3.2, F + 0.98, -2.70, { sy: 0.6, seg: 8 });
  box(0.95, 0.07, 0.95, woodDark, 3.3, F + 0.24, -0.35);
  box(0.42, 0.22, 0.42, woodDark, 3.3, F + 0.122, -0.35);
  box(0.52, 0.04, 0.34, woodMid, 3.3, F + 0.295, -0.35);
  sphere(0.07, iron, 3.2, F + 0.371, -0.35, { sy: 0.8, seg: 8 });
  cyl(0.035, 0.05, 0.035, 8, white, 3.38, F + 0.3125, -0.3);
  rbox(0.66, 0.09, 0.66, 0.05, cream, 2.45, F + 0.062, -0.25, { ry: 0.15 });
  box(0.44, 0.9, 1.05, woodDark, 4.45, F + 0.457, 0.85);
  for (let i = 0; i < 3; i++) {
    box(0.02, 0.22, 0.9, woodMid, 4.22, F + 0.25 + i * 0.26, 0.85, { cast: false });
    box(0.02, 0.03, 0.12, iron, 4.205, F + 0.25 + i * 0.26, 0.85, { cast: false });
  }

  /* ---------- engawa veranda ---------- */
  [-1.45, 1.76, 4.62].forEach(x => {
    box(0.14, 2.45, 0.14, woodMid, x, 1.775, 4.2);
    box(0.36, 0.75, 0.36, stoneStep, x, 0.055, 4.2, { cast: false });
  });
  box(6.2, 0.13, 0.12, woodMid, 1.6, 2.96, 4.22);
  box(2.9, 0.08, 0.1, woodMid, -0.05, 1.18, 4.26, { cast: false });
  rbox(0.62, 0.1, 0.62, 0.05, indigo, -0.5, F + 0.05, 3.66, { ry: 0.08 });
  rbox(0.62, 0.1, 0.62, 0.05, rust, 0.65, F + 0.05, 3.68, { ry: -0.1 });
  box(0.56, 0.045, 0.38, woodMid, 0.05, F + 0.17, 3.68);
  [[-0.2, -0.12], [0.2, -0.12], [-0.2, 0.12], [0.2, 0.12]].forEach(([dx, dz]) => box(0.04, 0.15, 0.04, woodMid, 0.05 + dx, F + 0.075, 3.68 + dz, { cast: false }));
  cyl(0.055, 0.07, 0.12, 10, clay, -0.08, F + 0.2525, 3.68);
  cyl(0.035, 0.045, 0.06, 8, celadon, 0.16, F + 0.2225, 3.64);
  cyl(0.035, 0.045, 0.06, 8, celadon, 0.23, F + 0.2225, 3.74);
  cyl(0.18, 0.22, 0.34, 12, clay, 4.28, F + 0.17, 3.98);
  cyl(0.025, 0.035, 0.42, 7, barkMat, 4.28, F + 0.5, 3.98);
  const potLeaves = [];
  for (let i = 0; i < 3; i++) {
    const leaf = sphere(0.17, leafMat(i % 2 ? "#568549" : "#6e9c57"), 4.28 + (rnd() - .5) * 0.22, F + 0.58 + rnd() * 0.28, 3.98 + (rnd() - .5) * 0.2, { seg: 8, cast: false });
    if (leaf) potLeaves.push(leaf);
  }
  box(0.9, 0.06, 0.34, woodDark, -1.0, 0.76, 4.12, { cast: false });
  [[-0.38, -0.12], [0.38, -0.12], [-0.38, 0.12], [0.38, 0.12]].forEach(([dx, dz]) => box(0.05, 0.18, 0.05, woodDark, -1.0 + dx, 0.64, 4.12 + dz, { cast: false }));
  box(0.34, 0.06, 0.2, woodDark, -0.84, 0.82, 4.12, { ry: 0.15 });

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
    flames.forEach((f, i) => {
      f.scale.y = 1 + Math.sin(now * 0.004 + i * 2.1) * 0.16;
      f.scale.x = f.scale.z = 1 + Math.sin(now * 0.005 + i) * 0.07;
      f.material.opacity = 0.62 + Math.sin(now * 0.006 + i) * 0.07;
    });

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
    exposure: .93,
    shots: [
      { key: "Fields", title: "A farmhouse above its own rice field",
        text: "This 1962 farmhouse sits on a raised stone base above vivid paddies near the Shimanto River in Kochi.",
        eye: V(-6.2, 1.75, 11.6), look: V(0.4, 1.95, 1.4), hold: 3.4 },
      { key: "Doma", title: "Earthen entry and farm tools",
        text: "The doma keeps a packed-earth floor for boots, straw bales and tools, with a timber step up to the living rooms.",
        eye: V(-3.45, 1.88, 4.35), look: V(-3.2, 0.92, 1.25), hold: 3.2, travel: 4.6,
        via: [V(-5.55, 1.72, 8.6), V(-4.95, 1.72, 5.9), V(-3.85, 1.85, 4.95)],
        lookVia: [V(-0.8, 1.5, 1.8)] },
      { key: "Kitchen", title: "A rebuilt kitchen in the old frame",
        text: "The renovation rebuilds the kitchen with pale cabinets, a steel sink and a window over the fields.",
        eye: V(-1.95, 1.7, 0.35), look: V(-3.6, 1.3, -2.5), hold: 3.2, travel: 4.4,
        via: [V(-2.62, 1.9, 3.0), V(-2.3, 1.78, 1.4), V(-2.25, 1.72, 0.7), V(-2.1, 1.7, 0.45)],
        lookVia: [V(-3.0, 1.35, -0.6), V(-3.3, 1.25, -1.6)] },
      { key: "Hearth", title: "Irori at the centre of the home",
        text: "A sunken irori with a hanging kettle warms the tatami room, its smoke-dark beams part of the original timber frame.",
        eye: V(-1.0, 1.45, 2.65), look: V(0.3, 0.9, 1.0), hold: 3.3, travel: 4.0,
        via: [V(-1.68, 1.62, -0.1), V(-1.45, 1.52, 0.7), V(-1.15, 1.47, 1.8)],
        lookVia: [V(-0.2, 1.3, 0.1), V(0.2, 1.0, 0.8)] },
      { key: "Paddies", title: "Paddies, river and drying rack",
        text: "The engawa looks over the 600 m² rice field, a drying rack of sheaves, the Shimanto River and low hills.",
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
