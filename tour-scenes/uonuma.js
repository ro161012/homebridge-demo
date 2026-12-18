/* Uonuma, Niigata — invented 1928 steep-thatched gassho-zukuri farmhouse (136 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["uonuma"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- winter sky, low sun and warm interior lamps ---------- */
  sky("#7d9dbd", "#c8d7e2", "#e8edf1", { fog: "#dbe3e9", fogNear: 32, fogFar: 132 });
  light.hemi("#d6e4f2", "#a9b5bf", 0.54);
  light.dir("#ffeed8", 1.78, -9, 10.5, 7.5, { tx: 0, ty: 1.2, tz: 0.4, size: 16, map: 1024 });
  const fireLight = light.point("#ffad66", 1.0, -1.5, 1.45, 1.0, { distance: 8, decay: 1.4 });
  light.point("#ffe4bd", 0.55, 2.45, 2.35, -1.85, { distance: 6.5, decay: 1.4 });
  light.point("#ffe6c2", 0.42, 2.55, 2.2, 1.65, { distance: 6, decay: 1.4 });

  /* ---------- palette and procedural materials ---------- */
  const extPlaster = mat("#e8e1d3", { map: textures.plaster({ base: "#e8e1d3", seed: 7, rx: 3, ry: 1 }), roughness: .92 });
  const inPlaster = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", seed: 11, rx: 2, ry: 1 }), roughness: .95 });
  const darkWood = mat("#46362a", { map: textures.wood({ base: "#46362a", dark: "#2c2119", light: "#5f4b3b", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midWood = mat("#7e6045", { map: textures.wood({ base: "#7e6045", dark: "#5d4532", light: "#98785a", planks: 5, rx: 2, ry: 1 }), roughness: .76 });
  const floorWood = mat("#8f6b4c", { map: textures.wood({ base: "#8f6b4c", dark: "#6c5038", light: "#a8835f", planks: 7, rx: 4, ry: 4 }), roughness: .68 });
  const ceilingMat = mat("#745a41", { map: textures.wood({ base: "#745a41", dark: "#57432f", light: "#907254", planks: 8, rx: 5, ry: 4 }), roughness: .84 });
  const hinoki = mat("#caa97a", { map: textures.wood({ base: "#caa97a", dark: "#a27f53", light: "#e1c496", planks: 9, rx: 1, ry: 2 }), roughness: .56 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#8d7348", dark: "#62502f", light: "#b39461", rx: 6, ry: 3, seed: 4 }), roughness: .96 });
  const ridgeThatch = mat("#7b633f", { map: textures.thatch({ base: "#7b633f", dark: "#57452c", light: "#988055", rx: 6, ry: 1, seed: 6 }), roughness: .95 });
  const snowGroundMat = mat("#ffffff", { map: tex(128, 128, (g, w, h) => {
    g.fillStyle = "#eef2f6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 3 ? "rgba(190,204,218,.28)" : "rgba(255,255,255,.55)"; g.beginPath(); g.arc((i * 37) % w, (i * 53) % h, .8 + (i % 3) * .9, 0, 7); g.fill(); }
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(176,192,208,.14)"; g.beginPath(); g.ellipse((i * 43) % w, (i * 67) % h, 20, 7, i, 0, 7); g.fill(); }
  }, { rx: 9, ry: 9 }), roughness: .93 });
  const snowMat = mat("#f4f7fa", { map: textures.plaster({ base: "#f4f7fa", seed: 21, rx: 3, ry: 3 }), roughness: .9 });
  const rockMat = mat("#8e8c84", { map: textures.stone({ photo: "stonefloor", base: "#8e8c84", dark: "#615f5a", light: "#b0aea5", rx: 2, ry: 2 }), roughness: .92 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ photo: "gravel", base: "#74716b", dark: "#54514c", light: "#96928a", rx: 3, ry: 3 }), roughness: .95 });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#9a9a96", dark: "#7c7d79", light: "#b4b4b0", rx: 3, ry: 2, seed: 46 }), roughness: .8 });
  const bathTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#e3e6e1", dark: "#c4cac4", light: "#f6f8f4", rx: 2, ry: 2, seed: 48 }), roughness: .48 });
  const kitchenTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#eeece4", dark: "#c6c4bc", light: "#ffffff", rx: 4, ry: 1, seed: 47 }), roughness: .5 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ad7d", dark: "#7b7750", rx: 3, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f0e2", frame: "#5b4130" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e8", { transparent: true, opacity: .28, roughness: .12, side: "double", depthWrite: false });
  const frosted = mat("#eaf3f5", { transparent: true, opacity: .8, roughness: .5, emissive: "#e6f2f5", emissiveIntensity: .28, side: "double", depthWrite: false });
  const indigo = mat("#3b4c63", { map: textures.fabric({ base: "#3b4c63", dark: "#29364a", light: "#546882", rx: 2, ry: 2 }), roughness: .94 });
  const rust = mat("#a65e43", { map: textures.fabric({ base: "#a65e43", dark: "#7d4431", light: "#c17d61", rx: 2, ry: 2 }), roughness: .94 });
  const iron = mat("#3a3e41", { map: textures.stone({ photo: "metal", base: "#3a3e41", dark: "#222527", light: "#555a5e", rx: 1, ry: 1, seed: 32 }), roughness: .45, metalness: .6 });
  const steel = mat("#b9c0c4", { map: textures.stone({ photo: "metal", base: "#b9c0c4", dark: "#8f979c", light: "#d9dee1", rx: 2, ry: 1, seed: 35 }), roughness: .32, metalness: .68 });
  const white = mat("#f2efe8", { map: textures.plaster({ base: "#f2efe8", seed: 51, rx: 1, ry: 1 }), roughness: .55 });
  const ceramic = mat("#44545a", { map: textures.stone({ photo: "stonefloor", base: "#44545a", dark: "#2c3a40", light: "#65787f", rx: 1, ry: 1, seed: 40 }), roughness: .32 });
  const ink = mat("#272a2c", { map: textures.stone({ photo: "metal", base: "#272a2c", dark: "#17191a", light: "#3d4245", rx: 1, ry: 1, seed: 41 }), roughness: .55 });
  const mirrorMat = mat("#cfd8dc", { map: textures.stone({ photo: "metal", base: "#cfd8dc", dark: "#a7b2b8", light: "#eef3f5", rx: 1, ry: 1, seed: 42 }), roughness: .12, metalness: .8 });
  const paperGlow = mat("#fff1d0", { map: textures.plaster({ photo: "paper", base: "#fff1d0", seed: 52, rx: 1, ry: 1 }), emissive: "#ffdca2", emissiveIntensity: .35, roughness: .9 });
  const shadeMat = mat("#f3ead8", { map: textures.plaster({ photo: "paper", base: "#f3ead8", seed: 53, rx: 1, ry: 1 }), roughness: .8, emissive: "#ffe8c2", emissiveIntensity: .3, side: "double" });
  const scrollMat = mat("#ffffff", { map: tex(96, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#efe6d2"); gr.addColorStop(.55, "#f6eedb"); gr.addColorStop(1, "#e2d6bd"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? "rgba(120,100,70,.07)" : "rgba(255,255,248,.10)"; g.fillRect((i * 29) % w, (i * 17) % h, 1 + (i % 3), 5 + (i % 9)); }
    g.fillStyle = "rgba(52,48,42,.82)"; g.beginPath(); g.moveTo(10, 96); g.lineTo(26, 66); g.lineTo(38, 84); g.lineTo(52, 54); g.lineTo(66, 80); g.lineTo(80, 68); g.lineTo(88, 98); g.lineTo(88, 108); g.lineTo(10, 108); g.closePath(); g.fill();
    g.fillStyle = "rgba(45,42,38,.55)"; g.beginPath(); g.moveTo(10, 108); g.lineTo(40, 96); g.lineTo(60, 104); g.lineTo(88, 92); g.lineTo(88, 118); g.lineTo(10, 118); g.closePath(); g.fill();
    g.fillStyle = "rgba(60,56,50,.72)"; g.beginPath(); g.ellipse(30, 42, 12, 4.5, -.2, 0, 7); g.fill();
    g.fillStyle = "#a33226"; g.fillRect(74, 122, 8, 8); g.fillStyle = "rgba(255,236,220,.7)"; g.fillRect(76, 124, 4, 1.4); g.fillRect(77, 126, 2, 2);
    g.strokeStyle = "rgba(110,86,54,.5)"; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
  }, { wrap: false }), roughness: .92, side: "double" });

  /* ---------- snow country: valley, lane, cleared path and garden ---------- */
  plane(120, 120, snowGroundMat, 0, -0.01, 0, { rx: -Math.PI / 2 });
  [[-9, 6, 3, .55], [8, 8, 4, .6], [-6.5, -8, 4.5, .7], [7.5, -9, 5, .65], [13, 0, 4, .5], [-14, 1, 4, .55], [4, 12.5, 4, .42]].forEach(([x, z, r, h]) => sphere(r, snowMat, x, h * .26, z, { sx: 1.5, sy: .28, sz: 1.1, seg: 14, cast: false }));
  const ridgeMat = mat("#8fa4b6", { map: textures.plaster({ base: "#8fa4b6", seed: 61, rx: 2, ry: 2 }), roughness: .96 });
  sphere(22, ridgeMat, -18, -2, -48, { sx: 1.5, sy: .44, sz: .8, seg: 20, cast: false, receive: false });
  sphere(28, mat("#a3b5c4", { map: textures.plaster({ base: "#a3b5c4", seed: 62, rx: 2, ry: 2 }), roughness: .97 }), 12, -1, -56, { sx: 1.7, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(26, mat("#8ea3b4", { map: textures.plaster({ base: "#8ea3b4", seed: 63, rx: 2, ry: 2 }), roughness: .97 }), -8, -3, 48, { sx: 1.6, sy: .35, sz: .8, seg: 20, cast: false, receive: false });
  sphere(20, mat("#9fb0be", { map: textures.plaster({ base: "#9fb0be", seed: 64, rx: 2, ry: 2 }), roughness: .97 }), 22, -2, 44, { sx: 1.4, sy: .36, sz: .8, seg: 20, cast: false, receive: false });

  /* plowed lane, snow banks and a cleared stone path to the genkan */
  box(44, .025, 2.6, mat("#e2e9ef", { map: textures.plaster({ base: "#e2e9ef", seed: 65, rx: 6, ry: 2 }), roughness: .9 }), 0, .025, 10.6, { cast: false });
  [[-14, 9.15], [-6, 9.2], [2, 9.15], [10, 9.2], [16, 9.15], [-10, 12.0], [0, 12.05], [10, 12.0]].forEach(([x, z], i) => sphere(.95 + (i % 2) * .25, snowMat, x, .14, z, { sx: 2.1, sy: .32, sz: .75, seg: 10, cast: false }));
  for (let i = 0; i < 8; i++) {
    box(1.12 - (i % 2) * .1, .06, .72, i % 2 ? gravelMat : rockMat, -3.6 + ((i % 3) - 1) * .05, .025, 3.45 + i * .8, { ry: i % 2 ? .04 : -.035, cast: false });
    if (i < 7) {
      sphere(.55, snowMat, -4.55 + (i % 2) * .2, .12, 3.85 + i * .8, { sx: 1.1, sy: .45, sz: .9, seg: 9, cast: false });
      sphere(.5, snowMat, -2.68 - (i % 2) * .15, .11, 3.9 + i * .8, { sx: 1.05, sy: .42, sz: .9, seg: 9, cast: false });
    }
  }
  /* stone-edged front yard wall and snow caps */
  box(.34, .95, 12.5, rockMat, -8.3, .47, 1.2, { cast: false });
  box(.42, .13, 12.7, snowMat, -8.3, 1.0, 1.2, { cast: false });
  box(12.6, .88, .34, rockMat, 0, .44, 6.95, { cast: false });
  box(12.8, .14, .42, snowMat, 0, .93, 6.95, { cast: false });

  /* cedars, snow-laden pines and garden shrubs */
  const greenMat = mat("#4c6b52", { map: textures.grass({ photo: "grass", base: "#4c6b52", dark: "#35503b", light: "#648568", rx: 2, ry: 2 }), roughness: .95 });
  const greenMat2 = mat("#58775e", { map: textures.grass({ photo: "grass", base: "#58775e", dark: "#3f5a45", light: "#709073", rx: 2, ry: 2 }), roughness: .95 });
  function cedar(x, z, h, tone) {
    cyl(.13, .18, h * .42, 8, darkWood, x, h * .21, z, { cast: false, receive: false });
    for (let k = 0; k < 4; k++) {
      const rr = h * (.25 - k * .044), ch = h * .30, yy = h * (.38 + k * .155);
      cyl(0, rr, ch, 9, tone % 2 ? greenMat : greenMat2, x, yy, z, { cast: false, receive: false });
      if (k < 2) cyl(0, rr * .78, ch * .34, 9, snowMat, x, yy + ch * .34, z, { cast: false, receive: false });
    }
    sphere(h * .085, snowMat, x, h * .985, z, { sy: .8, seg: 8, cast: false });
  }
  [[-9.4, -5.8, 6.4, 0], [9.8, -6.6, 7.2, 1], [-11.2, 3.6, 5.8, 1], [12.2, 3.8, 6.1, 0], [6.6, 7.8, 5.6, 1], [-11.5, 11.0, 6.5, 0], [-3.8, -7.5, 6.8, 0], [3.2, -8.2, 7.0, 1]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  function snowPine(x, z, h) {
    cyl(.08, .12, h * .55, 7, darkWood, x, h * .275, z, { cast: false });
    const pads = [[0, h * .52, 0, h * .28], [-h * .18, h * .68, .05, h * .22], [h * .17, h * .82, -.05, h * .2], [0, h * .98, 0, h * .16]];
    pads.forEach(([dx, yy, dz, rr], i) => {
      sphere(rr, i % 2 ? greenMat2 : greenMat, x + dx, yy, z + dz, { sx: 1.35, sy: .42, sz: 1.1, seg: 10, cast: false });
      sphere(rr * .82, snowMat, x + dx, yy + rr * .22, z + dz, { sx: 1.3, sy: .26, sz: 1.05, seg: 10, cast: false });
    });
  }
  snowPine(2.8, 6.2, 2.2);
  snowPine(-9.6, 6.8, 2.6);
  snowPine(10.2, 5.5, 2.4);
  [[-2.4, 6.1, .45], [.4, 6.4, .38], [4.4, 5.8, .5], [-6.4, 4.6, .55]].forEach(([x, z, r]) => {
    sphere(r, greenMat2, x, r * .55, z, { sx: 1.2, sy: .75, seg: 9, cast: false });
    sphere(r * .88, snowMat, x, r * .92, z, { sx: 1.12, sy: .34, seg: 9, cast: false });
  });

  /* stone lantern in the snow garden */
  {
    const lx = -1.05, lz = 5.65;
    cyl(.4, .5, .2, 8, rockMat, lx, .1, lz);
    cyl(.15, .2, 1.12, 8, rockMat, lx, .74, lz);
    box(.62, .11, .62, rockMat, lx, 1.36, lz);
    box(.38, .36, .38, mat("#e8d7b2", { map: textures.plaster({ photo: "paper", base: "#e8d7b2", seed: 66, rx: 1, ry: 1 }), roughness: .9, emissive: "#ffdca8", emissiveIntensity: .22 }), lx, 1.6, lz);
    cyl(.04, .58, .4, 4, rockMat, lx, 1.98, lz, { ry: Math.PI / 4 });
    sphere(.4, snowMat, lx, 2.16, lz, { sy: .32, seg: 10, cast: false });
  }
  /* storehouse (kura) at the right of the house */
  {
    const kx = 8.35, kz = -0.5;
    box(2.6, 2.88, 3.2, mat("#e6e0d2", { map: textures.plaster({ base: "#e6e0d2", seed: 33, rx: 2, ry: 1 }), roughness: .93 }), kx, 1.46, kz);
    box(2.9, .28, 3.5, mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4e4a44", dark: "#35322e", light: "#6c6862", rx: 2, ry: 2 }), roughness: .8 }), kx, 2.94, kz);
    box(3.15, .18, 3.75, snowMat, kx, 3.18, kz, { rx: .05, cast: false });
    box(2.74, .22, .05, darkWood, kx, .62, kz + 1.63);
    box(.92, 1.82, .08, darkWood, kx, 1.0, kz + 1.62);
    box(.7, 1.55, .03, mat("#6a5039", { map: textures.wood({ base: "#6a5039", dark: "#4a3727", light: "#8a6c50", planks: 3, rx: 1, ry: 2 }), roughness: .85 }), kx, 1.0, kz + 1.67, { cast: false });
    box(.06, .16, .05, steel, kx + .22, 1.02, kz + 1.7, { cast: false });
    box(1.3, .14, .7, snowMat, kx - 1.35, .07, kz + 1.5, { sy: 1, cast: false });
    /* kura door frame, step, shuttered window and sill */
    box(.12, 2.02, .12, darkWood, kx - .52, 1.01, kz + 1.65, { cast: false });
    box(.12, 2.02, .12, darkWood, kx + .52, 1.01, kz + 1.65, { cast: false });
    box(1.16, .12, .14, darkWood, kx, 1.97, kz + 1.65, { cast: false });
    box(1.0, .09, .55, rockMat, kx, .045, kz + 2.02, { cast: false });
    box(.56, .66, .04, mat("#3d3f40", { map: textures.wood({ base: "#3d3f40", dark: "#26282a", light: "#565a5c", planks: 4, rx: 1, ry: 1 }), roughness: .85 }), kx - .72, 1.9, kz + 1.62, { cast: false });
    box(.64, .07, .09, midWood, kx - .72, 2.27, kz + 1.63, { cast: false });
    box(.64, .06, .08, midWood, kx - .72, 1.54, kz + 1.63, { cast: false });
  }
  /* utility pole and wires along the lane */
  cyl(.11, .14, 6.8, 8, darkWood, -7.9, 3.4, 8.3);
  box(1.8, .09, .09, darkWood, -7.9, 6.28, 8.3);
  cyl(.012, .012, 30, 4, ink, -7.9, 6.36, 8.12, { rz: Math.PI / 2, cast: false });
  cyl(.012, .012, 30, 4, ink, -7.9, 6.36, 8.46, { rz: Math.PI / 2, cast: false });

  /* ---------- house footprint, floors and foundation ---------- */
  box(9.5, .10, 6.3, rockMat, 0, -0.02, 0, { cast: false });
  box(3.55, .11, 5.8, floorWood, -1.375, .095, 0, { receive: true });      // living floor x[-3.15, .4]
  box(1.35, .11, 2.25, bathTile, -3.825, .095, -1.775, { receive: true }); // bath x[-4.5, -3.15]
  box(1.35, .11, 2.2, floorWood, -3.825, .095, .45, { receive: true });    // west living strip z[-.65, 1.55]
  box(1.35, .06, 1.35, genkanTile, -3.825, .05, 2.225, { receive: true }); // sunken genkan z[1.55, 2.9]
  box(4.1, .11, 2.3, floorWood, 2.45, .095, -1.75, { receive: true });     // kitchen x[.4, 4.5]
  box(4.1, .11, 3.5, tatamiMat, 2.45, .095, 1.15, { receive: true });      // tatami room z[-.6, 2.9]
  box(.18, .15, 1.35, midWood, -3.15, .08, 2.225, { cast: false });         // step up from genkan

  const Y0 = .15, OB = .05, H = 2.78, ET = .16, IT = .12;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* outer walls: front (z = 3), back (z = -3), left (x = -4.6), right (x = 4.6) */
  wallX(-4.6, -4.05, 3.0, OB, H, ET);
  wallX(-4.05, -3.15, 3.0, 2.18, H, ET);
  wallX(-3.15, -2.4, 3.0, OB, H, ET);
  wallX(-2.4, -.9, 3.0, OB, 1.05, ET); wallX(-2.4, -.9, 3.0, 2.15, H, ET);
  wallX(-.9, .95, 3.0, OB, H, ET);
  wallX(.95, 4.25, 3.0, 2.32, H, ET);
  wallX(4.25, 4.6, 3.0, OB, H, ET);

  wallX(-4.6, -4.2, -3.0, OB, H, ET);
  wallX(-4.2, -3.55, -3.0, OB, 1.55, ET); wallX(-4.2, -3.55, -3.0, 2.05, H, ET);
  wallX(-3.55, 2.0, -3.0, OB, H, ET);
  wallX(2.0, 3.4, -3.0, OB, 1.55, ET); wallX(2.0, 3.4, -3.0, 2.25, H, ET);
  wallX(3.4, 4.6, -3.0, OB, H, ET);

  wallZ(-3.0, 3.0, -4.6, OB, H, ET);
  wallZ(-3.0, -2.25, 4.6, OB, H, ET);
  wallZ(-2.25, -1.25, 4.6, OB, 1.25, ET); wallZ(-2.25, -1.25, 4.6, 2.05, H, ET);
  wallZ(-1.25, .25, 4.6, OB, H, ET);
  wallZ(.25, 1.55, 4.6, OB, 1.05, ET); wallZ(.25, 1.55, 4.6, 2.05, H, ET);
  wallZ(1.55, 3.0, 4.6, OB, H, ET);

  /* interior partitions: living | kitchen & tatami, kitchen | tatami, bath */
  wallZ(-2.9, -2.4, .4, Y0, H, IT, inPlaster);
  wallZ(-2.4, -1.4, .4, 2.25, H, IT, inPlaster);
  wallZ(-1.4, -.65, .4, Y0, H, IT, inPlaster);
  wallZ(-.65, .55, .4, Y0, H, IT, inPlaster);
  wallZ(.55, 2.15, .4, 2.25, H, IT, inPlaster);
  wallZ(2.15, 2.9, .4, Y0, H, IT, inPlaster);
  wallX(.4, 1.15, -.6, Y0, H, IT, inPlaster);
  wallX(1.15, 2.05, -.6, 2.15, H, IT, inPlaster);
  wallX(2.05, 4.6, -.6, Y0, H, IT, inPlaster);
  wallZ(-2.9, -2.3, -3.15, Y0, H, IT, inPlaster);
  wallZ(-2.3, -1.55, -3.15, 2.1, H, IT, inPlaster);
  wallZ(-1.55, -.65, -3.15, Y0, H, IT, inPlaster);
  wallX(-4.6, -3.15, -.65, Y0, H, IT, inPlaster);

  /* dark timber posts, lintels and door frames */
  [[-4.6, 3.0], [4.6, 3.0], [-4.6, -3.0], [4.6, -3.0]].forEach(([x, z]) => box(.2, H - OB + .06, .2, darkWood, x, (H + OB) / 2, z));
  box(9.4, .05, .15, darkWood, 0, 2.74, 3.06); box(9.4, .05, .15, darkWood, 0, 2.74, -3.06);
  box(9.15, .13, .15, darkWood, 0, 2.56, 0);
  [-1.65, 2.5].forEach(x => {
    box(.15, .13, 2.825, darkWood, x, 2.56, -1.4875);
    box(.15, .13, 2.825, darkWood, x, 2.56, 1.4875);
  });
  [[-2.4, 3.0], [-.9, 3.0], [.95, 3.0], [4.25, 3.0]].forEach(([x, z]) => box(.13, 2.6, .17, darkWood, x, 1.43, z));
  [[.4, -2.4], [.4, -1.4], [.4, .55], [.4, 2.15]].forEach(([x, z]) => box(.16, 2.15, .15, darkWood, x, 1.2, z));
  box(.16, .13, 1.04, darkWood, .4, 2.28, -1.9); box(.16, .13, 1.64, darkWood, .4, 2.28, 1.35);
  box(.16, .13, 1.5, darkWood, 1.6, 2.18, -.6);
  box(.14, 2.0, .14, darkWood, -3.15, 1.12, -2.3); box(.14, 2.0, .14, darkWood, -3.15, 1.12, -1.55);

  /* ---------- exterior: steep thatched gassho roof, snow and chigi ---------- */
  const RA = Math.atan2(3.2, 4.15);
  box(11.6, .46, 5.28, thatchMat, 0, 4.66, 2.075, { rx: RA });
  box(11.6, .46, 5.28, thatchMat, 0, 4.66, -2.075, { rx: -RA });
  cyl(.28, .32, 11.85, 10, ridgeThatch, 0, 6.4, 0, { rz: Math.PI / 2 });
  /* eave rafters, fascia, gutters and downpipes */
  for (let i = 0; i < 13; i++) {
    const rx2 = -5.2 + i * .867;
    box(.085, .1, .82, darkWood, rx2, 2.92, 3.98, { rx: RA, cast: false });
    box(.085, .1, .82, darkWood, rx2, 2.92, -3.98, { rx: -RA, cast: false });
  }
  box(11.7, .13, .07, darkWood, 0, 2.86, 4.24, { cast: false });
  box(11.7, .13, .07, darkWood, 0, 2.86, -4.24, { cast: false });
  cyl(.07, .07, 11.8, 8, steel, 0, 2.74, 4.36, { rz: Math.PI / 2, cast: false });
  cyl(.07, .07, 11.8, 8, steel, 0, 2.74, -4.36, { rz: Math.PI / 2, cast: false });
  [[5.2, 4.36], [-5.2, 4.36], [5.2, -4.36], [-5.2, -4.36]].forEach(([x, z]) => cyl(.05, .05, 2.62, 8, steel, x, 1.45, z, { cast: false }));
  [-5.45, 5.45].forEach(x => {
    box(.16, 2.95, .16, darkWood, x, 6.4, 0, { rx: .82 });
    box(.16, 2.95, .16, darkWood, x, 6.4, 0, { rx: -.82 });
  });
  [[-4.1, -.25], [-2.1, .25], [0, -.25], [2.1, .25], [4.1, -.25]].forEach(([x, off]) => cyl(.085, .085, .85, 7, darkWood, x, 6.68, off, { rz: Math.PI / 2, rx: .25 }));
  box(11.4, .16, 2.6, snowMat, 0, 3.96, 3.44, { rx: RA, cast: false });
  box(11.4, .16, 2.6, snowMat, 0, 3.96, -3.44, { rx: -RA, cast: false });
  cyl(.35, .35, 11.55, 10, snowMat, 0, 6.68, 0, { rz: Math.PI / 2, cast: false });
  box(11.95, .14, .24, snowMat, 0, 3.0, 4.16, { cast: false });
  box(11.95, .14, .24, snowMat, 0, 3.0, -4.16, { cast: false });

  const gShape = new T.Shape();
  gShape.moveTo(-3.55, 0); gShape.lineTo(3.55, 0); gShape.lineTo(0, 3.36); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  const gMat = mat("#e4ddce", { map: textures.plaster({ base: "#e4ddce", seed: 19, rx: 1, ry: 1 }), roughness: .93, side: "double" });
  [-4.62, 4.62].forEach(x => {
    const g = new T.Mesh(gGeo, gMat); g.position.set(x, H, 0); g.rotation.y = Math.PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
    box(.07, .17, 5.25, darkWood, x > 0 ? x + .09 : x - .09, 4.64, 2.04, { rx: RA, cast: false });
    box(.07, .17, 5.25, darkWood, x > 0 ? x + .09 : x - .09, 4.64, -2.04, { rx: -RA, cast: false });
    box(.08, .72, .9, basic("#d5e1e9"), x > 0 ? x + .08 : x - .08, 4.25, 0, { cast: false });
    box(.1, .09, 1.06, darkWood, x > 0 ? x + .09 : x - .09, 3.85, 0, { cast: false });
    box(.1, .09, 1.06, darkWood, x > 0 ? x + .09 : x - .09, 4.65, 0, { cast: false });
    box(.1, .7, .09, darkWood, x > 0 ? x + .09 : x - .09, 4.25, .5, { cast: false });
    box(.1, .7, .09, darkWood, x > 0 ? x + .09 : x - .09, 4.25, -.5, { cast: false });
  });

  /* front sliding shoji panels, open bay, genkan door, frames and windows */
  plane(1.44, 1.04, shojiMat, -1.65, 1.6, 2.915, { cast: false });
  box(1.58, .075, .1, darkWood, -1.65, 2.17, 2.88); box(1.58, .075, .1, darkWood, -1.65, 1.03, 2.88);
  box(.075, 1.2, .1, darkWood, -2.43, 1.6, 2.88); box(.075, 1.2, .1, darkWood, -.87, 1.6, 2.88);
  box(.045, 1.12, .08, darkWood, -1.65, 1.6, 2.87);
  plane(1.06, 2.04, shojiMat, 1.52, 1.225, 2.915, { cast: false });
  plane(1.06, 2.04, shojiMat, 2.6, 1.225, 2.87, { cast: false });
  box(3.4, .085, .12, darkWood, 2.6, 2.34, 2.88); box(3.36, .065, .11, darkWood, 2.6, .17, 2.86);
  /* front genkan door */
  box(.84, 1.96, .07, darkWood, -3.6, 1.13, 2.98);
  box(.52, .62, .03, mat("#5b4633", { map: textures.wood({ base: "#5b4633", dark: "#3d2e20", light: "#776049", planks: 3, rx: 1, ry: 2 }), roughness: .82 }), -3.6, 1.42, 2.93, { cast: false });
  box(.26, .36, .03, frosted, -3.6, 1.85, 2.935, { cast: false });
  box(.05, .16, .05, steel, -3.28, 1.08, 2.92, { cast: false });
  /* kitchen back window, bath window, right-side kitchen glass and tatami shoji */
  plane(1.4, .7, glassMat, 2.7, 1.9, -2.9, { ry: Math.PI, cast: false });
  box(1.52, .08, .11, darkWood, 2.7, 2.28, -2.88); box(1.52, .08, .11, darkWood, 2.7, 1.52, -2.88);
  box(1.62, .055, .16, midWood, 2.7, 1.4525, -2.84, { cast: false });
  box(.08, .84, .11, darkWood, 2.0, 1.9, -2.88); box(.08, .84, .11, darkWood, 3.4, 1.9, -2.88);
  box(.045, .72, .09, darkWood, 2.7, 1.9, -2.88);
  plane(.56, .42, frosted, -3.875, 1.8, -2.915, { cast: false });
  box(.68, .06, .1, darkWood, -3.875, 2.04, -2.88); box(.68, .06, .1, darkWood, -3.875, 1.56, -2.88);
  box(.74, .05, .15, midWood, -3.875, 1.505, -2.845, { cast: false });
  box(.06, .52, .1, darkWood, -4.18, 1.8, -2.88); box(.06, .52, .1, darkWood, -3.57, 1.8, -2.88);
  plane(1.0, .8, glassMat, 4.515, 1.65, -1.75, { ry: -Math.PI / 2, cast: false });
  box(.09, .9, .07, darkWood, 4.55, 1.65, -2.27); box(.09, .9, .07, darkWood, 4.55, 1.65, -1.23);
  box(.16, .05, 1.16, midWood, 4.47, 1.17, -1.75, { cast: false });
  box(.09, .07, 1.12, darkWood, 4.55, 2.07, -1.75); box(.09, .07, 1.12, darkWood, 4.55, 1.23, -1.75);
  box(.08, .08, .8, darkWood, 4.55, 1.65, -1.75);
  plane(1.28, .98, shojiMat, 4.52, 1.55, .9, { ry: -Math.PI / 2, cast: false });
  box(.09, .08, 1.4, darkWood, 4.55, 2.07, .9); box(.09, .08, 1.4, darkWood, 4.55, 1.03, .9);
  box(.16, .05, 1.44, midWood, 4.47, .965, .9, { cast: false });
  box(.09, 1.04, .08, darkWood, 4.55, 1.55, .22); box(.09, 1.04, .08, darkWood, 4.55, 1.55, 1.58);

  /* ---------- engawa deck, eave edge and snow at its corners ---------- */
  box(6.4, .12, 1.35, midWood, 1.65, .22, 3.78);
  box(6.5, .13, .1, darkWood, 1.65, .22, 4.505);
  [-1.35, .65, 2.6, 4.55].forEach(x => { box(.14, .32, .14, darkWood, x, .06, 4.32); sphere(.4, snowMat, x + .25, .24, 4.36, { sx: 1.1, sy: .45, sz: .85, seg: 8, cast: false }); });
  box(.85, .36, .55, snowMat, -1.25, .14, 4.05, { cast: false });

  /* ---------- ceiling and exposed timber ---------- */
  box(9.3, .08, 6.0, ceilingMat, 0, 2.77, 0, { cast: false });
  [[-2.2, 0], [-.8, 0], [.6, 0], [1.9, 0]].forEach(([z]) => box(9.0, .13, .16, darkWood, -.05, 2.59, z));
  [[-2.45, 0], [-.4, 0], [2.3, 0]].forEach(([x]) => box(.16, .15, 5.85, darkWood, x, 2.56, 0));
  [[-4.45, -2.82], [-4.45, 2.82], [-.85, 2.82], [-.85, -2.82], [4.45, -2.82], [4.45, 2.82]].forEach(([x, z]) => box(.17, 2.58, .17, darkWood, x, 1.42, z));

  /* ---------- irori living room (x -3.15..0.4, z -2.9..2.9) ---------- */
  const IX = -1.5, IZ = 1.0;
  box(1.62, .08, 1.52, darkWood, IX, .19, IZ, { cast: false });
  box(1.28, .05, 1.18, mat("#726e66", { map: textures.gravel({ photo: "ash", base: "#726e66", dark: "#544f49", light: "#908b81", rx: 2, ry: 2 }), roughness: .95 }), IX, .235, IZ, { cast: false });
  box(.98, .03, .88, mat("#4c4843", { map: textures.gravel({ photo: "ash", base: "#4c4843", dark: "#302d29", light: "#66615a", rx: 2, ry: 2 }), roughness: .98 }), IX, .25, IZ, { cast: false });
  [[-.35, 0, .2], [.32, .12, -.3], [.06, -.25, .5]].forEach(([dx, dz, ry]) => box(.25, .085, .09, ink, IX + dx, .3, IZ + dz, { ry }));
  const flames = [];
  for (let i = 0; i < 4; i++) {
    const fl = cyl(0, .055 + (i % 2) * .015, .2 + (i % 3) * .05, 6, mat("#ff9d45", { emissive: "#ff7a1c", emissiveIntensity: 1.55, roughness: .5 }), IX + (i - 1.5) * .1, .4 + (i % 2) * .03, IZ + (i % 2 ? -.07 : .06), { cast: false, receive: false });
    flames.push(fl);
  }
  plane(.62, .5, basic("#ff9840", { transparent: true, opacity: .32, side: "double", fog: false, depthWrite: false }), IX, .268, IZ, { rx: -Math.PI / 2, cast: false, receive: false });
  /* jizaikagi hook and hanging iron kettle */
  cyl(.035, .045, 1.42, 8, iron, IX, 2.05, IZ, { cast: false });
  box(.5, .07, .07, darkWood, IX + .21, 1.34, IZ, { cast: false });
  cyl(.015, .015, .32, 6, iron, IX, 1.24, IZ, { cast: false });
  const kettle = rbox(.36, .24, .32, .06, iron, IX, 1.04, IZ);
  cyl(.085, .095, .04, 12, iron, IX, 1.18, IZ, { cast: false });
  cyl(.025, .04, .16, 8, iron, IX + .22, 1.07, IZ, { rz: -1.0, cast: false });
  box(.3, .025, .03, iron, IX, 1.235, IZ, { cast: false });
  cyl(.07, .07, .025, 10, ink, IX, 1.215, IZ, { cast: false });
  /* low benches, zabuton and tea tray around the hearth */
  [[-1.5, .34, 1.95, 1.1], [-1.5, .34, .12, 1.1]].forEach(([x, y, z, w]) => {
    box(w, .075, .34, midWood, x, y, z);
    [[-.45, -.11], [.45, -.11], [-.45, .11], [.45, .11]].forEach(([dx, dz]) => box(.07, .26, .07, darkWood, x + dx, .22, z + dz));
  });
  rbox(.62, .09, .62, .04, indigo, -2.66, .195, 1.0);
  rbox(.62, .09, .62, .04, rust, -.34, .195, 1.02);
  /* tansu chest, firewood, small tea table and ceramics */
  rbox(.46, .88, 1.16, .02, darkWood, -4.22, .59, .38);
  rbox(.5, .06, 1.2, .02, midWood, -4.22, 1.05, .38);
  [.28, .6, .92].forEach(y => { box(.03, .025, .9, ink, -3.975, y, .38, { cast: false }); box(.04, .07, .12, steel, -3.965, y, .38, { cast: false }); });
  for (let i = 0; i < 7; i++) cyl(.07, .075, .78, 7, i % 2 ? midWood : darkWood, -4.22, .24 + Math.floor(i / 4) * .136, 1.16 + (i % 4) * .15, { rx: Math.PI / 2, cast: false });
  box(.72, .055, .48, midWood, -2.85, .44, 2.3);
  [[-.3, -.18], [.3, -.18], [-.3, .18], [.3, .18]].forEach(([dx, dz]) => box(.06, .28, .06, darkWood, -2.85 + dx, .29, 2.3 + dz));
  sphere(.105, ceramic, -2.75, .57, 2.3, { sy: .9, seg: 12 });
  cyl(.035, .04, .1, 8, ceramic, -2.95, .54, 2.2, { cast: false });
  cyl(.045, .045, .055, 8, white, -2.94, .52, 2.4, { cast: false });
  cyl(.045, .045, .055, 8, white, -2.62, .52, 2.38, { cast: false });
  /* wall shelf and scroll niche on the living side */
  box(.05, .05, .8, midWood, -3.05, 1.78, -1.5);
  [.16, .12, .14].forEach((h, i) => cyl(.06, .075, h, 9, i % 2 ? ceramic : white, -3.05, 1.81 + h / 2, -1.76 + i * .2, { cast: false }));

  /* ---------- tatami living room (x 0.4..4.5, z -0.6..2.9) ---------- */
  const tableX = 2.45, tableZ = 1.55;
  rbox(1.2, .075, .74, .025, darkWood, tableX, .43, tableZ);
  [[-.5, -.27], [.5, -.27], [-.5, .27], [.5, .27]].forEach(([dx, dz]) => box(.075, .27, .075, darkWood, tableX + dx, .285, tableZ + dz));
  box(1.0, .055, .035, darkWood, tableX, .37, tableZ - .27, { cast: false });
  box(1.0, .055, .035, darkWood, tableX, .37, tableZ + .27, { cast: false });
  box(.035, .055, .5, darkWood, tableX - .5, .37, tableZ, { cast: false });
  box(.035, .055, .5, darkWood, tableX + .5, .37, tableZ, { cast: false });
  rbox(.42, .045, .3, .02, darkWood, tableX - .16, .49, tableZ);
  sphere(.115, ceramic, tableX - .26, .585, tableZ - .02, { sy: .9, seg: 12 });
  cyl(.038, .04, .07, 8, ceramic, tableX + .03, .55, tableZ + .03, { cast: false });
  cyl(.038, .04, .07, 8, white, tableX + .05, .55, tableZ - .09, { cast: false });
  cyl(.032, .036, .055, 8, white, tableX + .11, .545, tableZ + .08, { cast: false });
  rbox(.62, .09, .62, .04, indigo, 1.6, .195, tableZ);
  rbox(.62, .09, .62, .04, rust, 3.3, .195, tableZ);
  rbox(.62, .09, .62, .04, indigo, 2.45, .195, .86, { sy: 1 });
  /* andon paper floor lamp near the kitchen partition */
  const andonX = 1.02, andonZ = -.12;
  [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]].forEach(([dx, dz]) => box(.035, .66, .035, darkWood, andonX + dx, .48, andonZ + dz));
  box(.32, .46, .32, paperGlow, andonX, .8, andonZ);
  box(.36, .05, .36, darkWood, andonX, 1.06, andonZ);
  /* tansu chest in the front-right corner */
  rbox(.58, .92, 1.0, .02, darkWood, 4.16, .61, 2.25);
  rbox(.62, .06, 1.05, .02, midWood, 4.16, 1.09, 2.25);
  [.42, .74].forEach(y => { box(.03, .025, .78, ink, 3.86, y, 2.25, { cast: false }); box(.04, .065, .12, steel, 3.85, y, 2.25, { cast: false }); });
  /* tokonoma alcove with scroll, vase and branch */
  rbox(.98, .12, .42, .02, darkWood, 3.38, .21, -.5);
  plane(.46, .92, scrollMat, 3.38, 1.42, -.532, { cast: false });
  cyl(.024, .024, .58, 8, darkWood, 3.38, .95, -.528, { rz: Math.PI / 2, cast: false });
  cyl(.018, .018, .54, 8, ink, 3.38, 1.895, -.528, { rz: Math.PI / 2, cast: false });
  cyl(.085, .11, .26, 10, ceramic, 3.8, .39, -.48, { cast: false });
  cyl(.018, .026, .72, 6, darkWood, 3.8, .85, -.48, { rx: .18, rz: -.12, cast: false });
  [[-.14, .95, .06], [.12, 1.07, -.02], [.04, 1.15, .1]].forEach(([dx, y, dz], i) => sphere(.07, mat("#c08a5e", { map: textures.grass({ photo: "leaves", base: "#c08a5e", dark: "#96684a", light: "#d8a87c", rx: 1, ry: 1 }), roughness: .9 }), 3.8 + dx, y, -.48 + dz, { sy: .7, seg: 8, cast: false }));
  /* low ceiling lamp hanging over the table */
  cyl(.014, .014, .58, 5, darkWood, 2.45, 2.44, 1.5, { cast: false });
  cyl(.16, .3, .2, 14, shadeMat, 2.45, 2.13, 1.5, { cast: false });
  /* sliding shoji/fusuma panel in the partition opening */
  plane(.92, 2.06, shojiMat, .45, 1.18, .98, { ry: Math.PI / 2, cast: false });

  /* ---------- kitchen (x 0.4..4.5, z -3.0..-0.6) ---------- */
  box(3.14, .82, .62, midWood, 2.72, .56, -2.62); // back base cabinets
  box(3.2, .07, .68, steel, 2.75, 1.005, -2.61); // back counter top
  [1.55, 2.3, 3.05, 3.8].forEach(x => {
    rbox(.7, .64, .03, .012, mat("#d8bb91", { map: textures.wood({ base: "#d8bb91", dark: "#b59468", light: "#ecd2ac", planks: 1, rx: 1, ry: 1 }), roughness: .72 }), x, .59, -2.295, { cast: false });
    rbox(.2, .03, .04, .01, steel, x, .78, -2.27, { cast: false });
  });
  /* inset sink basin, rim bars and faucet */
  box(.56, .02, .34, ink, 3.62, 1.046, -2.6, { cast: false });
  [[0, -.19, .68, .04], [0, .19, .68, .04]].forEach(([dx, dz, w, d]) => rbox(w, .035, d, .012, steel, 3.62 + dx, 1.066, -2.6 + dz));
  [[-.32, 0, .04, .34], [.32, 0, .04, .34]].forEach(([dx, dz, w, d]) => rbox(w, .035, d, .012, steel, 3.62 + dx, 1.066, -2.6 + dz));
  cyl(.024, .028, .26, 8, steel, 3.62, 1.2, -2.86);
  cyl(.02, .02, .26, 8, steel, 3.62, 1.32, -2.75, { rx: Math.PI / 2 });
  box(.1, .025, .03, steel, 3.62, 1.1, -2.86, { cast: false });
  box(3.06, .045, .025, kitchenTile, 2.62, 1.36, -2.9, { cast: false });
  box(3.06, .05, .03, kitchenTile, 2.62, 1.55, -2.9, { cast: false });
  /* right return, cooktop, pot, hood and upper shelves */
  rbox(.62, .82, 1.12, .02, midWood, 4.18, .56, -1.72);
  box(.66, .07, 1.15, steel, 4.18, 1.005, -1.695);
  box(.46, .025, .56, ink, 4.18, 1.05, -1.72, { cast: false });
  rbox(.56, .16, 1.02, .04, steel, 4.2, 1.78, -1.72);
  box(.22, .82, .22, steel, 4.26, 2.3, -1.72, { cast: false });
  cyl(.17, .19, .17, 14, iron, 4.16, 1.14, -1.72);
  cyl(.16, .16, .02, 14, iron, 4.16, 1.24, -1.72, { cast: false });
  box(.76, .045, .24, midWood, 1.55, 1.78, -2.84);
  [.11, .13, .1].forEach((h, i) => cyl(.06, .07, h, 9, i % 2 ? ceramic : white, 1.36 + i * .19, 1.805 + h / 2, -2.82, { cast: false }));
  /* fridge, small stool and hanging pendant lamp */
  rbox(.62, 1.66, .66, .06, mat("#e8ecef", { map: textures.stone({ photo: "metal", base: "#e8ecef", dark: "#c6ccd0", light: "#f8fafb", rx: 1, ry: 1, seed: 43 }), roughness: .36, metalness: .25 }), .8, .98, -2.56);
  box(.58, .012, .012, ink, .8, 1.0, -2.226, { cast: false });
  box(.04, .8, .04, steel, 1.065, 1.26, -2.2, { cast: false });
  box(.04, .34, .04, steel, 1.065, .52, -2.2, { cast: false });
  box(.52, .065, .36, darkWood, 3.55, .48, -1.05);
  [[-.2, -.12], [.2, -.12], [-.2, .12], [.2, .12]].forEach(([dx, dz]) => box(.055, .3, .055, darkWood, 3.55 + dx, .31, -1.05 + dz));
  cyl(.015, .015, .48, 5, darkWood, 2.72, 2.5, -1.82, { cast: false });
  cyl(.1, .28, .2, 14, shadeMat, 2.72, 2.2, -1.82, { cast: false });

  /* ---------- bath (x -4.5..-3.15, z -2.9..-0.65) ---------- */
  box(.04, .95, 2.16, bathTile, -4.5, .65, -1.78, { cast: false });
  box(1.35, .95, .04, bathTile, -3.825, .65, -2.9, { cast: false });
  /* square hinoki soaking tub */
  rbox(.96, .08, .96, .04, hinoki, -3.98, .19, -2.05);
  rbox(.96, .50, .09, .03, hinoki, -3.98, .48, -2.485);
  rbox(.96, .50, .09, .03, hinoki, -3.98, .48, -1.615);
  rbox(.09, .50, .78, .03, hinoki, -4.415, .48, -2.05);
  rbox(.09, .50, .78, .03, hinoki, -3.545, .48, -2.05);
  rbox(.99, .045, .11, .015, hinoki, -3.98, .7525, -2.49);
  rbox(.99, .045, .11, .015, hinoki, -3.98, .7525, -1.61);
  rbox(.11, .045, .77, .015, hinoki, -4.42, .7525, -2.05);
  rbox(.11, .045, .77, .015, hinoki, -3.54, .7525, -2.05);
  [.36, .63].forEach(y => {
    box(.985, .03, .02, iron, -3.98, y, -2.54, { cast: false }); box(.985, .03, .02, iron, -3.98, y, -1.56, { cast: false });
    box(.02, .03, .93, iron, -4.47, y, -2.05, { cast: false }); box(.02, .03, .93, iron, -3.49, y, -2.05, { cast: false });
  });
  const bathWater = mat("#ffffff", { map: textures.water({ base: "#5d8f9a", light: "#b4d3d8", dark: "#3e6f7d", rx: 1, ry: 1 }), transparent: true, opacity: .78, roughness: .1, metalness: .18, side: "double", depthWrite: false });
  plane(.76, .76, bathWater, -3.98, .675, -2.05, { rx: -Math.PI / 2, cast: false });
  /* stool, bucket, tap, mirror and towel */
  rbox(.46, .07, .32, .02, hinoki, -3.56, .305, -1.35);
  box(.36, .12, .05, hinoki, -3.56, .21, -1.35);
  cyl(.16, .13, .22, 12, hinoki, -3.55, .26, -1.76, { cast: false });
  cyl(.055, .05, .07, 10, midWood, -3.62, .395, -1.76, { cast: false });
  cyl(.025, .025, .42, 8, steel, -4.42, 1.02, -1.3, { rx: Math.PI / 2 });
  box(.08, .1, .08, steel, -4.42, 1.02, -1.52);
  box(.24, .32, .03, mirrorMat, -4.462, 1.55, -1.35, { cast: false });
  box(.025, .04, .30, midWood, -4.458, 1.72, -1.35, { cast: false });
  box(.025, .04, .30, midWood, -4.458, 1.38, -1.35, { cast: false });
  box(.025, .31, .04, midWood, -4.458, 1.55, -1.51, { cast: false });
  box(.025, .31, .04, midWood, -4.458, 1.55, -1.19, { cast: false });
  box(.03, .05, .78, steel, -4.44, 1.34, -.98);
  box(.05, .42, .3, white, -4.4, 1.15, -.98, { cast: false, rx: .04 });
  /* bath door panel partly open */
  plane(.74, 1.9, mat("#d8c6a8", { map: textures.shoji({ cols: 3, rows: 4, paper: "#e6d8bd", frame: "#5b4130" }), roughness: .9, side: "double" }), -3.19, 1.1, -2.03, { ry: Math.PI / 2, cast: false });

  /* ---------- genkan props ---------- */
  box(.36, .52, .98, midWood, -4.28, .39, 2.24);
  box(.4, .05, 1.04, darkWood, -4.28, .67, 2.24);
  box(.17, .13, .32, ink, -3.94, .19, 2.64, { ry: .18, cast: false });
  box(.17, .13, .32, ink, -3.74, .19, 2.52, { ry: -.12, cast: false });
  box(.03, .05, .17, rust, -3.94, .27, 2.64, { ry: .18, cast: false });
  cyl(.1, .11, .46, 10, ceramic, -4.3, .35, 2.76);
  cyl(.018, .022, .86, 6, darkWood, -4.29, .68, 2.73, { rx: .07, rz: -.05, cast: false });
  box(.78, .03, .46, mat("#6a5b48", { map: textures.fabric({ base: "#6a5b48", dark: "#4f4334", light: "#87765f", rx: 2, ry: 2 }), roughness: .96 }), -3.6, .105, 2.62, { cast: false });
  /* snow shovel by the door and a small sled in the yard */
  cyl(.025, .03, 1.25, 7, midWood, -2.95, .72, 3.16, { rz: .24 });
  box(.38, .34, .05, steel, -2.78, .17, 3.2, { rz: .2 });
  box(.95, .07, .46, midWood, 1.7, .12, 6.05, { ry: .35 });
  [[-.35, -.18], [.35, -.18], [-.35, .18], [.35, .18]].forEach(([dx, dz]) => box(.05, .16, .05, darkWood, 1.7 + dx, .21, 6.05 + dz, { ry: .35 }));
  cyl(.018, .018, 1.05, 5, darkWood, 1.7, .055, 6.05, { ry: .35, rz: Math.PI / 2 });

  /* ---------- snow falling over the garden ---------- */
  const snowCount = 84;
  const snowPos = new Float32Array(snowCount * 3);
  const snowBase = [];
  for (let i = 0; i < snowCount; i++) {
    const x = -11.5 + ((i * 47) % 230) / 10, y = 0.7 + ((i * 31) % 84) / 10, z = -6 + ((i * 67) % 195) / 10;
    snowPos[i * 3] = x; snowPos[i * 3 + 1] = y; snowPos[i * 3 + 2] = z;
    snowBase.push({ x, z, ph: i * 1.7, sp: .34 + (i % 7) * .075 });
  }
  const snowGeo = new T.BufferGeometry();
  snowGeo.setAttribute("position", new T.BufferAttribute(snowPos, 3));
  const snowDotTex = tex(32, 32, (g, w, h) => {
    const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    rg.addColorStop(0, "rgba(255,255,255,.95)"); rg.addColorStop(.45, "rgba(244,248,252,.5)"); rg.addColorStop(1, "rgba(244,248,252,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }, { wrap: false });
  const snowPts = new T.Points(snowGeo, new T.PointsMaterial({ map: snowDotTex, size: .085, transparent: true, opacity: .84, depthWrite: false, color: 0xffffff, sizeAttenuation: true }));
  snowPts.frustumCulled = false;
  if (!reduce) ctx.scene.add(snowPts);

  /* noren panels over the genkan door */
  const norenPanels = [];
  [-3.9, -3.6, -3.3].forEach((x, i) => {
    const p = plane(.27, .5, indigo, x, 1.96, 3.1, { cast: false });
    norenPanels.push(p);
  });
  box(.92, .05, .05, darkWood, -3.6, 2.22, 3.11, { cast: false });

  /* ---------- subtle animation: hearth flicker, kettle, noren and snow ---------- */
  ctx.onFrame((now, time, dt) => {
    if (reduce) { fireLight.intensity = .95; return; }
    const t = now * .001;
    fireLight.intensity = .95;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      f.scale.y = 1 + Math.sin(t * 7 + i * 1.7) * .16;
      f.scale.x = f.scale.z = 1 + Math.sin(t * 8.5 + i) * .08;
    }
    kettle.rotation.z = Math.sin(t * .9) * .022;
    for (let i = 0; i < norenPanels.length; i++) norenPanels[i].rotation.x = Math.sin(t * 1.1 + i * .8) * .035;
    const pos = snowGeo.attributes.position.array;
    const step = Math.min(.05, dt || .016);
    for (let i = 0; i < snowCount; i++) {
      const b = snowBase[i];
      let y = pos[i * 3 + 1] - step * b.sp;
      if (y < .05) y = 8.6 + (i % 4) * .3;
      pos[i * 3] = b.x + Math.sin(t * .45 + b.ph) * .3;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = b.z + Math.cos(t * .3 + b.ph) * .18;
    }
    snowGeo.attributes.position.needsUpdate = true;
  });

  return {
    fov: 60,
    exposure: 1.0,
    shots: [
      {
        key: "Arrival", title: "A steep thatched roof in deep snow",
        text: "This farmhouse in Uonuma stands under a steep gassho-zukuri roof, with a cleared stone path and a snow-covered storehouse beside it.",
        eye: V(-6.2, 1.85, 10.8), look: V(0.2, 2.55, 0.4), hold: 3.3, travel: 4.8
      },
      {
        key: "Irori", title: "The sunken hearth at the centre",
        text: "Inside the home, a sunken irori hearth warms the timber living room, and an iron kettle hangs from the old ceiling beam.",
        eye: V(-.35, 1.68, 2.25), look: V(-1.55, .72, 1.0), hold: 3.1, travel: 4.4
      },
      {
        key: "Tatami", title: "Tatami room open to the garden",
        text: "New tatami mats, a low table and floor cushions furnish this living room, where sliding shoji open toward the snowy engawa and garden.",
        eye: V(1.3, 1.68, 2.35), look: V(2.9, .78, 1.25), hold: 3.1, travel: 4.4
      },
      {
        key: "Kitchen", title: "A compact rebuilt kitchen",
        text: "The renovation adds a modern sink, timber cabinets and a bright tiled backsplash to this kitchen, with a small window looking onto snow.",
        eye: V(1.3, 1.68, -.95), look: V(3.25, .97, -2.55), hold: 3.0, travel: 4.0
      },
      {
        key: "Bath", title: "Hinoki bath with warm water",
        text: "A rebuilt bathroom holds a square hinoki soaking tub, a wooden stool and bucket, and a frosted window that softens the winter daylight.",
        eye: V(-3.48, 1.65, -.95), look: V(-4.0, .72, -2.1), hold: 3.1, travel: 4.2
      },
      {
        key: "Garden", title: "The snow garden and valley view",
        text: "From the engawa, a stone lantern, snow-covered pines and the plowed lane frame the garden of this Uonuma farmhouse.",
        eye: V(3.5, 1.68, 3.58), look: V(-1.0, 1.0, 7.0), hold: 3.3, travel: 5.0
      }
    ]
  };
};
