/* Shirakawa, Gifu — invented gassho-zukuri farmhouse (132 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["shirakawa"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const PI = Math.PI;

  /* ---------- sky, valley and mountain light ---------- */
  sky("#7fb2d8", "#cfe1e0", "#eef0dd", { fog: "#d8e4df", fogNear: 42, fogFar: 170 });
  light.hemi("#d6e8f5", "#6b5b45", 0.54);
  light.dir("#ffe9c0", 2.15, -14, 18, 12, { tx: 0, ty: 1.2, tz: 0, size: 18, map: 1024 });

  /* ---------- materials ---------- */
  const extPlaster = mat("#e9e1cf", { map: textures.plaster({ photo: "plaster", base: "#e9e1cf", seed: 7, rx: 3, ry: 2 }), roughness: .93 });
  const inPlaster = mat("#ede6d4", { map: textures.plaster({ photo: "plaster", base: "#ede6d4", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const darkWood = mat("#4a3627", { map: textures.wood({ photo: "wood", base: "#4a3627", dark: "#2c1e14", light: "#6b513a", planks: 4, rx: 2, ry: 1, seed: 4 }), roughness: .82 });
  const midWood = mat("#7c5a3d", { map: textures.wood({ photo: "wood", base: "#7c5a3d", dark: "#573d28", light: "#987250", planks: 5, rx: 2, ry: 1, seed: 8 }), roughness: .78 });
  const lightWood = mat("#b28a5f", { map: textures.wood({ photo: "wood", base: "#b28a5f", dark: "#8b6542", light: "#caa57a", planks: 3, rx: 1, ry: 1, seed: 12 }), roughness: .74 });
  const floorWood = mat("#b88a5b", { map: textures.wood({ photo: "plank", base: "#b88a5b", dark: "#8f6642", light: "#d2a273", planks: 8, rx: 3, ry: 3, seed: 15 }), roughness: .68 });
  const deckMat = mat("#a57b52", { map: textures.wood({ photo: "plank", base: "#a57b52", dark: "#7d5a3a", light: "#c29a6c", planks: 9, rx: 5, ry: 1, seed: 18 }), roughness: .76 });
  const ceilWood = mat("#6e4f37", { map: textures.wood({ photo: "wood", base: "#6e4f37", dark: "#4b3423", light: "#8b684a", planks: 7, rx: 4, ry: 4, seed: 21 }), roughness: .86 });
  const cladMat = mat("#4c3a2c", { map: textures.wood({ photo: "plank", base: "#4c3a2c", dark: "#2f231b", light: "#68503b", planks: 10, rx: 4, ry: 1, seed: 24 }), roughness: .86 });
  const thatchMat = mat("#a0865c", { map: textures.thatch({ photo: "thatch", base: "#9c8258", dark: "#5f4c30", light: "#c2aa7a", rx: 6, ry: 4, seed: 5 }), roughness: .96 });
  const roofDark = mat("#3b2c20", { map: textures.tile({ photo: "kawara", base: "#3b2c20", dark: "#221811", light: "#58422f", rx: 6, ry: 1 }), roughness: .86 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ photo: "stone", base: "#8f8b80", dark: "#5f5d55", light: "#ada99d", rx: 2, ry: 2 }), roughness: .93 });
  const rockMat = mat("#7c7d74", { map: textures.gravel({ photo: "mossyrock", base: "#7c7d74", dark: "#4f5149", light: "#9b9c90", rx: 1, ry: 1 }), roughness: .96 });
  const grassMat = mat("#6f8b4d", { map: textures.grass({ photo: "grass", base: "#6f8b4d", dark: "#496632", light: "#91aa63", rx: 18, ry: 14, seed: 6 }), roughness: .96 });
  const gravelMat = mat("#b4ad9f", { map: textures.gravel({ photo: "gravel", base: "#b4ad9f", dark: "#8b8478", light: "#d3ccbf", rx: 4, ry: 3 }), roughness: .94 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#aaa374", dark: "#6d6a48", rx: 2, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6efdd", frame: "#5a4030" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = mat("#cfe0e4", { transparent: true, opacity: .3, roughness: .15, side: "double", depthWrite: false });
  const frostedMat = mat("#e7f1f1", { transparent: true, opacity: .68, roughness: .35, emissive: "#e8f4f4", emissiveIntensity: .22, side: "double", depthWrite: false });
  const indigo = mat("#3d4f68", { map: textures.fabric({ base: "#3d4f68", dark: "#29374b", light: "#566a86", rx: 2, ry: 2 }), roughness: .94 });
  const ochre = mat("#b38b4f", { map: textures.fabric({ base: "#b38b4f", dark: "#876531", light: "#ceac72", rx: 2, ry: 2 }), roughness: .94 });
  const fusumaMat = mat("#b8c2c8", { map: textures.plaster({ photo: "paper", base: "#b8c2c8", rx: 1, ry: 2 }), roughness: .93 });
  const iron = mat("#2e3032", { map: textures.stone({ photo: "metal", base: "#2e3032", dark: "#17191a", light: "#4b4f52", rx: 1, ry: 1 }), roughness: .45, metalness: .6 });
  const steel = mat("#9aa3a6", { map: textures.stone({ photo: "metal", base: "#9aa3a6", dark: "#666f72", light: "#c6cdd0", rx: 1, ry: 1 }), roughness: .34, metalness: .62 });
  const white = mat("#f1eee6", { map: textures.plaster({ photo: "plaster", base: "#f1eee6", rx: 1, ry: 1 }), roughness: .55 });
  const ceramic = mat("#3a4a42", { map: textures.stone({ photo: "stonefloor", base: "#3a4a42", dark: "#1f2924", light: "#5f756a", rx: 1, ry: 1 }), roughness: .35 });
  const inkMat = mat("#26292b", { map: textures.stone({ photo: "metal", base: "#26292b", dark: "#121415", light: "#44484b", rx: 1, ry: 1 }), roughness: .5, metalness: .35 });
  const counterTop = mat("#e8e3d7", { map: textures.stone({ photo: "stonefloor", base: "#e8e3d7", dark: "#bdb6a8", light: "#f6f2e8", rx: 2, ry: 1 }), roughness: .45 });
  const cabinetMat = mat("#8d6544", { map: textures.wood({ photo: "wood", base: "#8d6544", dark: "#664630", light: "#ab7f5a", planks: 4, rx: 2, ry: 1, seed: 31 }), roughness: .76 });
  const tubMat = mat("#c9a777", { map: textures.wood({ photo: "wood", base: "#c9a777", dark: "#9b7a50", light: "#e0c191", planks: 9, rx: 3, ry: 1, seed: 34 }), roughness: .58 });
  const bathWater = mat("#5d8d90", { map: textures.water({ base: "#4e8c86", light: "#9ed0c8", dark: "#376c69", rx: 2, ry: 2, seed: 9 }), roughness: .12, metalness: .15 });
  const ashMat = mat("#6f6b62", { map: textures.gravel({ photo: "ash", base: "#6f6b62", dark: "#46433d", light: "#928d82", rx: 2, ry: 2 }), roughness: 1 });
  const emberMat = mat("#ff7d33", { emissive: "#ff5412", emissiveIntensity: 1.7, roughness: .8 });
  const paperGlow = mat("#fff0d2", { map: textures.plaster({ photo: "paper", base: "#fff0d2", rx: 1, ry: 1 }), emissive: "#ffd9a0", emissiveIntensity: .86, roughness: .8 });
  const leafDark = mat("#3d5f3b", { map: textures.grass({ photo: "leaves", base: "#3d5f3b", dark: "#243c23", light: "#5a7f55", rx: 2, ry: 2 }), roughness: .96 });
  const leafMid = mat("#4f7548", { map: textures.grass({ photo: "leaves", base: "#4f7548", dark: "#34533a", light: "#6d9464", rx: 2, ry: 2 }), roughness: .96 });
  const mapleTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#b6582e"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const x = (i * 37) % w, y = (i * 53) % h;
      g.fillStyle = i % 3 ? "#d9772f" : (i % 5 ? "#9c4523" : "#e8a042");
      g.globalAlpha = .55; g.beginPath(); g.ellipse(x, y, 4 + (i % 3), 2.5 + (i % 2), i * .7, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
  }, { rx: 2, ry: 2 });
  const leafWarm = mat("#c96a36", { map: mapleTex, roughness: .94 });
  const hillMat = mat("#6f8b78", { map: textures.plaster({ photo: "plaster", base: "#6f8b78", seed: 41, rx: 5, ry: 3 }), roughness: .96 });
  const hillBlue = mat("#8aa2ae", { map: textures.plaster({ photo: "plaster", base: "#8aa2ae", seed: 43, rx: 5, ry: 3 }), roughness: .96 });
  const tileMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#49545f", dark: "#2f3942", light: "#6f7c87", rx: 4, ry: 2 }), roughness: .8 });
  const genkanTile = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#9a9b95", dark: "#6c706a", light: "#bfc0b8", rx: 3, ry: 1 }), roughness: .78 });
  const kitchenTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#dfe0da", dark: "#b4b6ae", light: "#f1f2ec", rx: 3, ry: 1 }), roughness: .55 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e3dccd", dark: "#b8b09f", light: "#f4eee0", rx: 3, ry: 3 }), roughness: .5 });

  const ET = 0.14;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function shojiPanel(x, y, z, w, h, ry) { plane(w, h, shojiMat, x, y, z, { ry: ry || 0 }); }

  /* ---------- valley, hills, lane and trees ---------- */
  plane(150, 150, grassMat, 0, -0.065, 0, { rx: -PI / 2, receive: true });
  /* mountains on both sides of the valley */
  sphere(30, hillMat, -38, 6, -62, { sx: 1.4, sy: .52, sz: .8, seg: 20, cast: false, receive: false });
  sphere(34, mat("#7d958a", { map: textures.plaster({ photo: "plaster", base: "#7d958a", seed: 42, rx: 5, ry: 3 }), roughness: .96 }), 4, 7, -72, { sx: 1.5, sy: .55, sz: .85, seg: 22, cast: false, receive: false });
  sphere(29, hillBlue, 42, 9, -66, { sx: 1.4, sy: .6, sz: .8, seg: 20, cast: false, receive: false });
  sphere(28, hillBlue, 30, 5, 58, { sx: 1.4, sy: .46, sz: .8, seg: 20, cast: false, receive: false });
  sphere(32, hillMat, -22, 5, 66, { sx: 1.5, sy: .5, sz: .82, seg: 22, cast: false, receive: false });
  sphere(26, hillMat, 2, 4, 80, { sx: 1.4, sy: .42, sz: .78, seg: 20, cast: false, receive: false });
  /* cedar trees around the plot */
  function cedar(x, z, h, tone) {
    cyl(.10, .15, h * .46, 7, darkWood, x, h * .23, z, { cast: false, receive: false });
    const m = tone ? leafMid : leafDark;
    for (let k = 0; k < 4; k++) {
      const rr = h * .18 * (1 - k * .2), ch = h * (.30 - k * .035), yy = h * (.40 + k * .16);
      cyl(0, rr, ch, 10, m, x + ((k % 2) ? .05 : -.04), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, h * .045, h * .15, 9, m, x, h * .9, z, { cast: false, receive: false });
  }
  [[-12, -12, 7.2, 0], [-7.5, -15, 8.0, 1], [-2.5, -17, 7.4, 0], [3.5, -16, 8.4, 1], [8.5, -13, 7.0, 0], [13.5, -16, 8.2, 1], [12.5, 4, 6.2, 0], [-12.5, 5, 6.8, 1]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  /* lane in front and low stone wall with a gateway */
  box(70, .06, 3.0, mat("#8d8a83", { map: textures.gravel({ photo: "stonefloor", base: "#8d8a83", dark: "#63625c", light: "#aeaba2", rx: 10, ry: 2 }), roughness: .95 }), 0, -0.05, 13.8, { cast: false });
  box(70, .015, .12, mat("#e8e5dc", { map: textures.plaster({ photo: "plaster", base: "#e8e5dc", rx: 8, ry: 1 }), roughness: .8 }), 0, -0.012, 12.3, { cast: false });
  box(70, .015, .12, mat("#e8e5dc", { map: textures.plaster({ photo: "plaster", base: "#e8e5dc", rx: 8, ry: 1 }), roughness: .8 }), 0, -0.012, 15.3, { cast: false });
  box(13.5, .58, .36, stoneMat, -9.85, .23, 11.8, { cast: false });
  box(13.5, .58, .36, stoneMat, 9.85, .23, 11.8, { cast: false });
  [-16.4, -12.0, -7.6, -3.2, 3.2, 7.6, 12.0, 16.4].forEach(x => box(.72, .12, .46, stoneMat, x, .58, 11.8, { cast: false }));
  cyl(.10, .12, 1.15, 8, darkWood, -2.95, .55, 11.8);
  cyl(.10, .12, 1.15, 8, darkWood, 2.95, .55, 11.8);
  /* tiled gate roof across the gateway posts */
  box(6.3, .14, .26, darkWood, 0, 1.16, 11.8);
  box(3.7, .09, .86, tileMat, -1.88, 1.52, 11.8, { rz: .22 });
  box(3.7, .09, .86, tileMat, 1.88, 1.52, 11.8, { rz: -.22 });
  box(.24, .12, .96, darkWood, 0, 1.94, 11.8);
  /* gravel forecourt and stepping stones to the engawa */
  plane(9.5, 6.6, gravelMat, 0, -0.04, 7.7, { rx: -PI / 2 });
  [[.4, 5.75], [-.15, 6.75], [.35, 7.75], [-.1, 8.75], [.3, 9.75], [-.05, 10.7]].forEach(([x, z], i) => box(i % 2 ? .82 : .95, .07, .5, stoneMat, x, .0, z, { ry: i * .18, cast: false }));
  box(1.55, .14, .6, stoneMat, 0, .06, 5.05, { cast: false });
  /* stone lantern and garden rocks */
  box(.55, .14, .55, stoneMat, 4.9, .03, 7.9);
  cyl(.10, .14, .86, 8, stoneMat, 4.9, .53, 7.9);
  rbox(.42, .06, .42, .02, stoneMat, 4.9, .985, 7.9);
  /* open firebox: four corner posts, paper glow inside */
  [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]].forEach(([dx, dz]) => box(.055, .32, .055, stoneMat, 4.9 + dx, 1.165, 7.9 + dz));
  box(.24, .24, .24, paperGlow, 4.9, 1.165, 7.9, { cast: false });
  rbox(.58, .08, .58, .02, stoneMat, 4.9, 1.36, 7.9, { rx: .04 });
  rbox(.34, .08, .34, .02, stoneMat, 4.9, 1.44, 7.9);
  sphere(.055, stoneMat, 4.9, 1.51, 7.9, { seg: 8, cast: false });
  [[-4.6, 0, 7.2, .55], [-5.8, 1.2, 8.6, .42], [5.7, 0, 6.1, .48], [6.6, 1.9, 7.0, .36], [-2.2, 0, 5.2, .34], [2.5, 0, 5.6, .38]].forEach(([x, y, z, s], i) => sphere(s, i % 2 ? stoneMat : rockMat, x, s * .34, z, { sy: .58, seg: 10, cast: false }));
  /* shrubs and maples around the garden */
  function shrub(x, z, s, tone) {
    sphere(s, tone ? leafMid : leafDark, x, s * .62, z, { sx: 1.15, sy: .85, sz: 1.0, seg: 10, cast: false });
    sphere(s * .65, tone ? leafDark : leafMid, x + s * .65, s * .44, z + s * .2, { sx: 1.1, sy: .8, sz: .95, seg: 9, cast: false });
  }
  [[-5.3, 9.6, .58, 0], [-5.9, 8.8, .45, 1], [5.5, 9.4, .55, 1], [6.2, 8.3, .44, 0], [-4.0, 4.4, .38, 0], [4.4, 4.6, .36, 1], [7.2, 3.6, .62, 0], [-7.4, 3.2, .55, 1], [2.6, 10.9, .4, 0], [-2.5, 10.8, .38, 1]].forEach(t => shrub(t[0], t[1], t[2], t[3]));
  function maple(x, z, s, warm) {
    cyl(.10 * s, .16 * s, 1.9 * s, 8, mat("#4c3b2d", { map: textures.wood({ photo: "bark", base: "#4c3b2d", dark: "#2d2219", light: "#6b5644", rx: 1, ry: 2 }), roughness: .9 }), x, 0.95 * s, z);
    [[0, 2.5, 0, 1.0], [-.8, 2.2, .35, .72], [.8, 2.35, -.25, .75], [.2, 3.1, .2, .66], [-.3, 2.1, -.65, .6]].forEach(([dx, dy, dz, rr], i) => {
      const m = warm ? leafWarm : (i % 2 ? leafMid : leafDark);
      sphere(rr * s, m, x + dx * s, dy * s, z + dz * s, { sx: 1.12, sy: .82, sz: 1.05, seg: 10, cast: false });
    });
  }
  maple(-6.8, 6.6, 1.0, true);
  maple(6.9, 10.6, .7, true);
  /* woodpile on the right side */
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5 - r; c++) {
    cyl(.085, .085, .85, 8, r % 2 ? midWood : lightWood, 5.75 + r * .15, .09 + c * .16, 1.7, { rx: PI / 2, cast: false });
  }
  /* small storehouse on the left */
  box(3.4, .34, 2.7, stoneMat, -8.4, -0.17, -0.4);
  box(2.9, 2.2, 2.25, extPlaster, -8.4, 1.1, -0.4);
  box(2.96, .75, .04, cladMat, -8.4, .38, 0.74);
  box(2.96, .75, .04, cladMat, -8.4, .38, -1.54);
  box(.86, 1.65, .07, darkWood, -8.4, .85, 0.76);
  box(.06, 1.6, .08, darkWood, -8.4, .85, 0.8);
  box(1.3, .10, .08, darkWood, -8.4, 1.68, 0.8);
  box(1.8, .13, 2.9, tileMat, -9.0, 2.38, -0.4, { rz: -.48 });
  box(1.8, .13, 2.9, tileMat, -7.8, 2.38, -0.4, { rz: .48 });
  cyl(.11, .11, 3.0, 8, roofDark, -8.4, 2.86, -0.4, { rx: PI / 2 });

  /* ---------- exterior shell ---------- */
  box(9.5, .35, 6.65, stoneMat, 0, -0.18, 0, { receive: true });
  /* front wall (z = 3.17) with entry, wide shoji opening and bath window */
  wallX(-4.57, -3.45, 3.17, 0, 2.65, ET);
  wallX(-3.45, -2.35, 3.17, 2.1, 2.65, ET);
  wallX(-2.35, -1.75, 3.17, 0, 2.65, ET);
  wallX(-1.75, 1.65, 3.17, 2.15, 2.65, ET);
  wallX(1.65, 2.35, 3.17, 0, 2.65, ET);
  wallX(2.35, 3.85, 3.17, 0, 1.05, ET);
  wallX(2.35, 3.85, 3.17, 2.15, 2.65, ET);
  wallX(3.85, 4.57, 3.17, 0, 2.65, ET);
  /* back wall (z = -3.17) with shoji window and kitchen window */
  wallX(-4.57, -1.65, -3.17, 0, 2.65, ET);
  wallX(-1.65, 1.0, -3.17, 0, 0.95, ET);
  wallX(-1.65, 1.0, -3.17, 2.2, 2.65, ET);
  wallX(1.0, 2.2, -3.17, 0, 2.65, ET);
  wallX(2.2, 3.75, -3.17, 0, 1.08, ET);
  wallX(2.2, 3.75, -3.17, 2.15, 2.65, ET);
  wallX(3.75, 4.57, -3.17, 0, 2.65, ET);
  /* side walls */
  /* left wall with a real shoji window opening (z -1.775 .. -0.325, y .95 .. 2.15) */
  wallZ(-3.17, -1.865, -4.57, 0, 2.65, ET);
  wallZ(-0.235, 3.17, -4.57, 0, 2.65, ET);
  wallZ(-1.865, -0.235, -4.57, 0, 0.92, ET);
  wallZ(-1.865, -0.235, -4.57, 2.18, 2.65, ET);
  wallZ(-3.17, 3.17, 4.57, 0, 2.65, ET);
  /* stone foundation vents on the front and back faces */
  [-3.4, -1.7, 0, 1.7, 3.4].forEach(x => box(.5, .14, .02, inkMat, x, -.16, 3.335, { cast: false }));
  [-3.3, 0, 3.3].forEach(x => box(.5, .14, .02, inkMat, x, -.16, -3.335, { cast: false }));
  /* exterior dark cedar cladding and timber posts */
  [[-4.01, 3.24, 1.12], [-2.05, 3.24, .60], [2.0, 3.24, .70], [4.21, 3.24, .72]].forEach(([x, z, w]) => box(w, .72, .035, cladMat, x, .37, z, { cast: false }));
  box(.035, .72, 6.2, cladMat, 4.64, .37, 0, { cast: false });
  box(.035, .72, 6.2, cladMat, -4.64, .37, 0, { cast: false });
  box(.035, .72, 2.96, cladMat, 2.25, .37, -1.67, { cast: false });
  [[-4.57, -3.17], [4.57, -3.17], [-4.57, 3.17], [4.57, 3.17], [-1.75, 3.17], [1.65, 3.17]].forEach(([x, z]) => box(.2, 2.68, .2, darkWood, x, 1.34, z));
  [[-4.57, -1.6], [-4.57, 1.6], [4.57, 2.4], [-3.17, -3.17], [0.3, -3.17], [3.17, -3.17]].forEach(([x, z]) => box(x === -4.57 || x === 4.57 ? .16 : .18, 2.66, x === -4.57 || x === 4.57 ? .18 : .16, darkWood, x, 1.33, z));
  box(9.3, .16, .16, darkWood, 0, 2.62, 3.22);
  box(9.3, .16, .16, darkWood, 0, 2.62, -3.22);
  /* gable triangles, front and back */
  const gableShape = new T.Shape();
  gableShape.moveTo(-4.6, 0); gableShape.lineTo(4.6, 0); gableShape.lineTo(0, 4.2); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#e9e1cf", { map: textures.plaster({ photo: "plaster", base: "#e9e1cf", seed: 7, rx: 2, ry: 2 }), side: "double", roughness: .93 });
  const gf = new T.Mesh(gableGeo, gableMat); gf.position.set(0, 2.65, 3.24); gf.castShadow = true; gf.receiveShadow = true; ctx.scene.add(gf);
  const gb = new T.Mesh(gableGeo, gableMat); gb.position.set(0, 2.65, -3.24); gb.rotation.y = PI; gb.castShadow = true; gb.receiveShadow = true; ctx.scene.add(gb);
  /* front gable timber frame and round attic window */
  box(9.0, .18, .14, darkWood, 0, 2.78, 3.28);
  box(.16, 3.95, .12, darkWood, 0, 4.7, 3.28);
  box(3.7, .14, .10, darkWood, 0, 4.42, 3.30);
  box(4.4, .13, .12, darkWood, -1.28, 4.38, 3.28, { rz: .97 });
  box(4.4, .13, .12, darkWood, 1.28, 4.38, 3.28, { rz: -.97 });
  box(2.25, .11, .12, darkWood, -2.42, 3.42, 3.28, { rz: 1.06 });
  box(2.25, .11, .12, darkWood, 2.42, 3.42, 3.28, { rz: -1.06 });
  /* back gable beams */
  box(9.0, .18, .14, darkWood, 0, 2.78, -3.28);
  box(.16, 3.95, .12, darkWood, 0, 4.7, -3.28);
  box(3.7, .14, .10, darkWood, 0, 4.42, -3.30);
  /* round attic window on the front gable */
  const roundFrame = new T.Mesh(new T.TorusGeometry(.42, .045, 8, 24), darkWood);
  roundFrame.position.set(0, 5.25, 3.31); ctx.scene.add(roundFrame);
  const roundPaper = new T.Mesh(new T.CircleGeometry(.37, 24), paperGlow);
  roundPaper.position.set(0, 5.25, 3.3); ctx.scene.add(roundPaper);
  box(.74, .045, .05, darkWood, 0, 5.25, 3.35);
  box(.045, .74, .05, darkWood, 0, 5.25, 3.35);
  box(.52, .035, .045, darkWood, 0, 5.25, 3.36, { rz: .78 });
  box(.52, .035, .045, darkWood, 0, 5.25, 3.36, { rz: -.78 });
  /* main gassho roof: two steep thatched slabs */
  const roofAng = Math.atan2(4.3, 5.4);
  box(7.15, .24, 8.6, thatchMat, 2.7, 4.7, .15, { rz: -roofAng });
  box(7.15, .24, 8.6, thatchMat, -2.7, 4.7, .15, { rz: roofAng });
  cyl(.18, .18, 8.72, 10, roofDark, 0, 6.85, .15, { rx: PI / 2 });
  [-2.9, -1.45, 1.75, 3.2].forEach(z => cyl(.085, .085, .95, 8, darkWood, 0, 7.07, z, { rz: PI / 2 }));
  /* crossed ridge poles (chigi) at both gable ends */
  [[4.12, 1], [-3.88, -1]].forEach(([z]) => {
    box(.11, 1.55, .15, darkWood, -.22, 7.32, z, { rz: .55 });
    box(.11, 1.55, .15, darkWood, .22, 7.32, z, { rz: -.55 });
    box(1.45, .12, .16, darkWood, 0, 7.86, z);
  });
  /* engawa deck, posts, beam and step */
  box(9.4, .12, 1.55, deckMat, 0, .30, 4.02);
  box(9.46, .13, .12, darkWood, 0, .25, 4.78);
  box(9.44, .07, .05, darkWood, 0, .335, 4.78);
  /* hanging paper lantern under the engawa beam */
  cyl(.012, .012, .34, 6, darkWood, -4.05, 2.43, 4.5);
  cyl(.085, .085, .03, 12, darkWood, -4.05, 2.25, 4.5, { cast: false });
  cyl(.11, .11, .28, 14, paperGlow, -4.05, 2.09, 4.5, { cast: false });
  cyl(.085, .085, .03, 12, darkWood, -4.05, 1.94, 4.5, { cast: false });
  [-4.35, -1.45, 1.45, 4.35].forEach(x => {
    cyl(.07, .08, 2.24, 8, darkWood, x, 1.45, 4.66);
    box(.28, .12, .28, stoneMat, x, .07, 4.66, { cast: false });
  });
  box(9.6, .14, .16, darkWood, 0, 2.6, 4.66);
  box(.08, .62, .08, midWood, -4.5, .84, 4.7);
  box(.08, .62, .08, midWood, -3.2, .84, 4.7);
  box(1.35, .07, .08, midWood, -3.85, 1.14, 4.7);
  box(1.1, .07, .08, midWood, 3.85, 1.14, 4.7);
  box(.08, .62, .08, midWood, 3.3, .84, 4.7);
  box(.08, .62, .08, midWood, 4.4, .84, 4.7);
  /* sliding front door parked open, entry frame, and wide shoji panels */
  box(.1, 2.1, .14, darkWood, -3.45, 1.05, 3.08);
  box(.1, 2.1, .14, darkWood, -2.35, 1.05, 3.08);
  box(1.2, .1, .14, darkWood, -2.9, 2.1, 3.08);
  box(.98, 2.0, .05, darkWood, -3.94, 1.05, 3.06);
  plane(.82, 1.78, shojiMat, -3.94, 1.05, 3.092);
  shojiPanel(-1.30, 1.12, 3.095, .85, 2.02);
  shojiPanel(1.22, 1.12, 3.105, .85, 2.02);
  box(3.4, .09, .2, darkWood, -0.05, .045, 3.12);
  box(1.53, .08, .12, darkWood, -1.3, 2.16, 3.17);
  box(1.53, .08, .12, darkWood, 1.22, 2.16, 3.17);
  /* front bath window frame and sill */
  box(1.72, .055, .16, midWood, 3.1, 1.0, 3.06);
  plane(1.42, 1.02, frostedMat, 3.1, 1.6, 3.095);
  box(1.54, .08, .12, darkWood, 3.1, 1.06, 3.12);
  box(1.54, .08, .12, darkWood, 3.1, 2.14, 3.12);
  box(.08, 1.08, .12, darkWood, 2.35, 1.6, 3.12);
  box(.08, 1.08, .12, darkWood, 3.85, 1.6, 3.12);
  box(.05, 1.0, .08, darkWood, 3.1, 1.6, 3.11);
  /* back shoji and kitchen window frames with sills */
  shojiPanel(-.325, 1.575, -3.095, 2.6, 1.2);
  box(2.8, .05, .14, midWood, -.325, .905, -3.05);
  box(1.72, .055, .16, midWood, 2.975, 1.045, -3.06);
  box(.1, 1.25, .14, darkWood, -1.65, 1.575, -3.1);
  box(.1, 1.25, .14, darkWood, 1.0, 1.575, -3.1);
  box(2.74, .08, .14, darkWood, -.325, 2.22, -3.1);
  box(2.74, .08, .14, darkWood, -.325, .94, -3.1);
  plane(1.48, 1.02, glassMat, 2.975, 1.615, -3.095);
  box(1.6, .08, .12, darkWood, 2.975, 1.08, -3.12);
  box(1.6, .08, .12, darkWood, 2.975, 2.16, -3.12);
  box(.08, 1.1, .12, darkWood, 2.2, 1.62, -3.12);
  box(.08, 1.1, .12, darkWood, 3.75, 1.62, -3.12);
  box(.05, 1.0, .08, darkWood, 2.975, 1.62, -3.11);
  /* left-wall shoji window of the tatami room (interior-facing) */
  shojiPanel(-4.49, 1.55, -1.05, 1.45, 1.2, PI / 2);
  box(.14, .05, 1.6, midWood, -4.45, .89, -1.05);
  box(.14, 1.32, .09, darkWood, -4.47, 1.55, -1.82);
  box(.14, 1.32, .09, darkWood, -4.47, 1.55, -.28);
  box(.14, .09, 1.6, darkWood, -4.47, 2.18, -1.05);
  box(.14, .09, 1.6, darkWood, -4.47, .92, -1.05);

  /* ---------- floors and interior partitions ---------- */
  plane(3.62, 6.2, floorWood, .01, .025, 0, { rx: -PI / 2 });
  plane(2.7, 5.15, tatamiMat, -3.15, .025, -.525, { rx: -PI / 2 });
  plane(2.7, 1.0, genkanTile, -3.15, .022, 2.585, { rx: -PI / 2 });
  plane(2.68, 3.25, kitchenTile, 3.16, .025, -1.475, { rx: -PI / 2 });
  plane(2.68, 2.95, bathTile, 3.16, .022, 1.625, { rx: -PI / 2 });
  box(2.7, .12, .16, midWood, -3.15, .06, 2.07);
  /* left partition (x = -1.8) with doorway z = -1.15 .. 0.15 */
  wallZ(-3.1, -1.15, -1.8, 0, 2.45, .1, inPlaster);
  wallZ(-1.15, .15, -1.8, 2.08, 2.45, .1, inPlaster);
  wallZ(.15, 2.06, -1.8, 0, 2.45, .1, inPlaster);
  box(.16, 2.08, .1, darkWood, -1.8, 1.04, -1.15);
  box(.16, 2.08, .1, darkWood, -1.8, 1.04, .15);
  box(.16, .1, 1.44, darkWood, -1.8, 2.08, -.5);
  box(.06, 2.0, 1.3, fusumaMat, -1.72, 1.05, .82);
  box(.08, .06, 1.36, darkWood, -1.72, .06, .82);
  box(.08, .06, 1.36, darkWood, -1.72, 2.04, .82);
  /* genkan/tatami partition (z = 2.08) with opening x = -3.3 .. -2.1 */
  wallX(-4.5, -3.3, 2.08, 0, 2.45, .1, inPlaster);
  wallX(-3.3, -2.1, 2.08, 2.05, 2.45, .1, inPlaster);
  wallX(-2.1, -1.8, 2.08, 0, 2.45, .1, inPlaster);
  box(.1, 2.05, .16, darkWood, -3.3, 1.02, 2.08);
  box(.1, 2.05, .16, darkWood, -2.1, 1.02, 2.08);
  /* right partition (x = 1.82): kitchen door and bath door */
  wallZ(-3.1, -2.05, 1.82, 0, 2.45, .1, inPlaster);
  wallZ(-2.05, -.85, 1.82, 2.05, 2.45, .1, inPlaster);
  wallZ(-.85, .55, 1.82, 0, 2.45, .1, inPlaster);
  wallZ(.55, 1.55, 1.82, 2.05, 2.45, .1, inPlaster);
  wallZ(1.55, 3.1, 1.82, 0, 2.45, .1, inPlaster);
  [[-2.05, 2.05], [-.85, 2.05], [.55, 2.05], [1.55, 2.05]].forEach(([z, h]) => box(.16, h, .1, darkWood, 1.82, h / 2, z));
  box(.16, .1, 1.3, darkWood, 1.82, 2.05, -1.45);
  box(.16, .1, 1.1, darkWood, 1.82, 2.05, 1.05);
  /* wall between kitchen and bath (z = 0.15) */
  wallX(1.82, 4.5, .15, 0, 2.45, .1, inPlaster);
  /* sliding glass kitchen door parked open over the wall (stiles, rails, one glass pane) */
  box(.05, 1.98, .07, darkWood, 1.74, 1.04, -.805);
  box(.05, 1.98, .07, darkWood, 1.74, 1.04, .045);
  box(.05, .08, .76, darkWood, 1.74, 1.99, -.38);
  box(.05, .08, .76, darkWood, 1.74, .09, -.38);
  plane(.78, 1.82, glassMat, 1.74, 1.04, -.38, { ry: PI / 2 });
  /* frosted bath door parked open inside the bath */
  box(.05, 1.98, .07, darkWood, 1.92, 1.04, 1.625);
  box(.05, 1.98, .07, darkWood, 1.92, 1.04, 2.455);
  box(.05, .08, .76, darkWood, 1.92, 1.99, 2.04);
  box(.05, .08, .76, darkWood, 1.92, .09, 2.04);
  plane(.78, 1.82, frostedMat, 1.92, 1.04, 2.04, { ry: PI / 2 });

  /* ---------- exposed roof structure and attic gallery ---------- */
  [V(0, 2.6, -2.1), V(0, 2.6, .25), V(0, 2.6, 2.3)].forEach(p => box(9.1, .18, .2, darkWood, p.x, p.y, p.z));
  box(.18, 3.85, .2, darkWood, 0, 4.62, -2.1);
  box(.18, 3.85, .2, darkWood, 0, 4.62, .25);
  box(3.3, .11, .96, floorWood, 0, 2.66, -2.62);
  box(3.3, .08, .08, darkWood, 0, 2.72, -2.15);
  [-1.55, -.78, 0, .78, 1.55].forEach(x => cyl(.03, .03, .72, 8, darkWood, x, 3.06, -2.17));
  box(3.25, .07, .08, darkWood, 0, 3.42, -2.17);
  /* steep ladder up to the gallery */
  box(.06, 2.72, .06, midWood, 1.10, 1.36, -1.96, { rx: -.16 });
  box(.06, 2.72, .06, midWood, 1.40, 1.36, -1.96, { rx: -.16 });
  for (let i = 0; i < 7; i++) box(.36, .045, .085, midWood, 1.25, .28 + i * .37, -1.78 - i * .061);
  box(.52, .42, .42, lightWood, -.9, 2.93, -2.62);
  box(.46, .36, .38, midWood, .75, 2.9, -2.62);
  box(.42, .12, .42, lightWood, -.9, 3.2, -2.62);

  /* ---------- main room: sunken irori, cushions, hanging pot ---------- */
  box(1.62, .08, 1.62, darkWood, 0, .028, -.95);
  box(1.3, .06, 1.3, ashMat, 0, .075, -.95);
  box(1.66, .12, .12, darkWood, 0, .09, -1.74);
  box(1.66, .12, .12, darkWood, 0, .09, -.16);
  box(.12, .12, 1.48, darkWood, -.77, .09, -.95);
  box(.12, .12, 1.48, darkWood, .77, .09, -.95);
  [[-.16, 0], [.16, .08], [0, -.14], [.06, .18]].forEach(([dx, dz], i) => sphere(.075 + (i % 2) * .02, i % 2 ? iron : emberMat, dx, .12, -.95 + dz, { sy: .55, seg: 8, cast: false }));
  const flames = [];
  [[-.1, .2, -.95], [.08, .25, -.9], [.02, .26, -1.02]].forEach(([x, h, z], i) => {
    const f = cyl(0, .075, h, 8, mat("#f07818", { emissive: "#ff5a10", emissiveIntensity: .95, roughness: .8, transparent: true, opacity: .82, depthWrite: false }), x, .27, z, { cast: false, receive: false });
    flames.push({ m: f, h, ph: i * 2.1 });
  });
  /* jizaikagi pot hook and iron kettle */
  cyl(.035, .035, 1.25, 8, darkWood, 0, 1.98, -.95);
  cyl(.07, .07, .08, 10, iron, 0, 1.36, -.95);
  cyl(.25, .19, .26, 16, iron, 0, 1.16, -.95);
  cyl(.26, .26, .035, 16, inkMat, 0, 1.3, -.95);
  sphere(.045, inkMat, 0, 1.345, -.95, { seg: 8 });
  box(.42, .04, .05, iron, .25, 1.3, -.95);
  /* a small iron kettle on a trivet beside the hearth */
  cyl(.11, .13, .16, 14, inkMat, .68, .16, -.55);
  cyl(.075, .075, .035, 12, iron, .68, .255, -.55);
  sphere(.028, inkMat, .68, .285, -.55, { seg: 8 });
  box(.05, .035, .16, iron, .80, .2, -.55, { rz: -.25 });
  const steamPuffs = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.09, basic("#ffffff", { transparent: true, opacity: .10, depthWrite: false }), 0, 1.5, -.95, { seg: 8, cast: false, receive: false });
    steamPuffs.push({ m: sp, ph: i / 4 });
  }
  /* cushions around the hearth */
  [[-.62, .42, 0, indigo], [.68, .38, .25, ochre], [-.15, -1.96, .1, ochre]].forEach(([x, z, ry, m]) => rbox(.56, .09, .54, .04, m, x, .085, z, { ry }));
  /* low writing chest and tea shelf on the left partition */
  rbox(.42, .88, 1.12, .02, midWood, -1.42, .46, -2.35);
  [0, 1, 2].forEach(i => {
    box(.02, .015, .86, darkWood, -1.2, .26 + i * .24, -2.35, { cast: false });
    box(.03, .07, .16, iron, -1.19, .38 + i * .24, -2.35, { cast: false });
  });
  cyl(.12, .09, .24, 12, ceramic, -1.42, 1.02, -2.35);
  /* shelf and scroll on the back wall */
  box(1.1, .06, .3, midWood, 1.58, 1.78, -2.94);
  [[1.22, .23, 0], [1.58, .19, 1], [1.94, .22, 2]].forEach(([x, h, k]) => cyl(.075, .065, h, 12, k === 1 ? ceramic : white, x, 1.85 + h / 2, -2.94));
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#e6ddc6"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f2ead7"; g.fillRect(5, 5, w - 10, h - 10);
    g.strokeStyle = "rgba(40,34,28,.72)"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(26, 26); g.bezierCurveTo(46, 38, 18, 56, 36, 70); g.bezierCurveTo(48, 82, 24, 96, 40, 108); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(40, 40); g.lineTo(48, 52); g.moveTo(34, 70); g.lineTo(43, 82); g.stroke();
    g.fillStyle = "#9c3b2b"; g.fillRect(44, 101, 8, 8);
  }, { rx: 1, ry: 1 });
  box(.52, .92, .04, mat("#e8e0cb", { map: scrollTex, roughness: .92 }), -1.25, 1.62, -3.06);
  /* low table by the window side with a book and cup */
  rbox(1.05, .06, .62, .02, midWood, -.9, .43, 1.15);
  box(.98, .05, .05, midWood, -.9, .385, .88);
  box(.98, .05, .05, midWood, -.9, .385, 1.42);
  [[-1.34, .86], [-.46, .86], [-1.34, 1.44], [-.46, 1.44]].forEach(([x, z]) => rbox(.06, .40, .06, .012, midWood, x, .21, z));
  box(.22, .035, .30, mat("#7d8a76", { map: textures.fabric({ base: "#7d8a76", dark: "#5d6a57", light: "#9aa891", rx: 1, ry: 1 }), roughness: .85 }), -.9, .48, 1.15, { ry: .22 });
  cyl(.045, .035, .07, 12, ceramic, -1.2, .49, 1.06);
  /* warm paper floor lamp near the back shoji */
  const floorLampShade = cyl(.17, .25, .34, 16, paperGlow, -1.35, 1.3, 2.2, { cast: false });
  cyl(.025, .03, 1.15, 8, darkWood, -1.35, .6, 2.2);
  box(.36, .04, .36, darkWood, -1.35, .04, 2.2);

  /* ---------- tatami guest room ---------- */
  rbox(1.2, .075, .76, .025, midWood, -3.05, .36, -.82);
  [[-3.52, -.52], [-2.58, -.52], [-3.52, -1.12], [-2.58, -1.12]].forEach(([x, z]) => box(.07, .33, .07, midWood, x, .18, z));
  cyl(.10, .075, .16, 12, ceramic, -3.25, .47, -.88);
  cyl(.035, .035, .075, 10, ceramic, -2.92, .43, -.72);
  cyl(.035, .035, .075, 10, ceramic, -2.72, .43, -.94);
  rbox(.56, .09, .54, .04, ochre, -3.05, .085, .06, { ry: .08 });
  rbox(.56, .09, .54, .04, indigo, -3.05, .085, -1.68, { ry: -.06 });
  /* tansu chest and a flower vase */
  rbox(.44, .95, 1.18, .02, midWood, -2.1, .49, -2.28);
  [0, 1, 2].forEach(i => {
    box(.02, .015, .92, darkWood, -1.87, .26 + i * .25, -2.28, { cast: false });
    box(.03, .07, .15, iron, -1.86, .39 + i * .25, -2.28, { cast: false });
  });
  cyl(.11, .085, .27, 12, ceramic, -2.1, 1.1, -2.28);
  cyl(.02, .02, .36, 6, leafMid, -2.06, 1.4, -2.28, { rz: -.18 });
  sphere(.09, leafMid, -2.0, 1.56, -2.28, { sy: .7, seg: 8, cast: false });
  /* low flower arrangement near the shoji window */
  cyl(.14, .1, .24, 12, ceramic, -4.05, .14, .65);
  sphere(.2, leafMid, -4.05, .46, .65, { sy: .8, seg: 9, cast: false });
  sphere(.11, leafWarm, -3.95, .6, .62, { seg: 8, cast: false });

  /* ---------- compact kitchen ---------- */
  box(2.28, .84, .58, cabinetMat, 3.02, .44, -2.79);
  rbox(2.34, .07, .64, .012, counterTop, 3.02, .895, -2.78);
  [2.25, 2.8, 3.35, 3.9].forEach(x => box(.02, .68, .03, darkWood, x, .43, -2.49, { cast: false }));
  /* cabinet door fronts and steel pulls */
  [2.525, 3.075, 3.625].forEach(x => {
    rbox(.50, .66, .02, .01, cabinetMat, x, .44, -2.495, { cast: false });
    box(.022, .14, .028, steel, x + .17, .68, -2.47, { cast: false });
  });
  box(.56, .035, .42, steel, 2.42, .93, -2.78);
  cyl(.025, .025, .32, 8, steel, 2.42, 1.1, -2.98);
  box(.055, .045, .32, steel, 2.42, 1.25, -2.84);
  box(.62, .035, .46, inkMat, 3.63, .93, -2.78);
  [3.48, 3.78].forEach(x => cyl(.13, .13, .018, 16, darkWood, x, .955, -2.78, { cast: false }));
  cyl(.10, .12, .15, 14, inkMat, 3.48, 1.03, -2.78);
  cyl(.075, .075, .03, 12, iron, 3.48, 1.12, -2.78);
  box(.42, .03, .28, lightWood, 2.86, .95, -2.62, { ry: .22 });
  cyl(.13, .085, .09, 14, ceramic, 3.18, .955, -2.58);
  box(1.9, .05, .26, midWood, 3.02, 1.74, -3.0);
  [[2.28, .15, 0], [2.58, .2, 1], [3.62, .17, 2]].forEach(([x, h, k]) => cyl(.065, .06, h, 12, k === 1 ? ceramic : white, x, 1.79 + h / 2, -3.0));
  box(.52, .84, 1.5, cabinetMat, 4.2, .44, -1.75);
  rbox(.58, .07, 1.56, .012, counterTop, 4.2, .895, -1.75);
  rbox(.02, .64, .62, .01, cabinetMat, 3.925, .44, -2.12, { cast: false });
  rbox(.02, .64, .62, .01, cabinetMat, 3.925, .44, -1.38, { cast: false });
  box(.024, .14, .03, steel, 3.905, .68, -1.86, { cast: false });
  box(.024, .14, .03, steel, 3.905, .68, -1.64, { cast: false });
  rbox(.34, .3, .34, .06, white, 4.2, 1.08, -2.2);
  box(.22, .04, .34, lightWood, 4.18, .96, -1.35, { ry: .1 });
  /* fridge with two beveled door fronts, seam and steel handles */
  rbox(.64, 1.42, .62, .03, white, 4.14, .73, -.62);
  rbox(.03, 1.34, .29, .012, white, 3.823, .73, -.772, { cast: false });
  rbox(.03, 1.34, .29, .012, white, 3.823, .73, -.467, { cast: false });
  box(.024, .42, .035, steel, 3.798, .98, -.655);
  box(.024, .42, .035, steel, 3.798, .98, -.585);
  /* pendant lamp over the kitchen */
  cyl(.012, .012, .8, 6, darkWood, 2.95, 2.15, -1.35);
  cyl(.10, .24, .24, 16, paperGlow, 2.95, 1.76, -1.35, { cast: false });

  /* ---------- rebuilt bath ---------- */
  cyl(.60, .54, .72, 22, tubMat, 2.98, .42, 2.42);
  const tubRim = new T.Mesh(new T.TorusGeometry(.57, .05, 10, 28), midWood);
  tubRim.rotation.x = PI / 2; tubRim.position.set(2.98, .80, 2.42); tubRim.castShadow = true; ctx.scene.add(tubRim);
  cyl(.585, .585, .035, 22, inkMat, 2.98, .28, 2.42, { cast: false });
  cyl(.562, .562, .035, 22, inkMat, 2.98, .58, 2.42, { cast: false });
  cyl(.50, .50, .02, 22, bathWater, 2.98, .785, 2.42, { cast: false });
  cyl(.035, .035, .3, 8, steel, 2.98, 1.08, 2.98);
  box(.055, .06, .26, steel, 2.98, 1.2, 2.86);
  rbox(.46, .04, .14, .012, lightWood, 2.55, .86, 2.22, { ry: .12 });
  rbox(.46, .04, .14, .012, lightWood, 2.55, .86, 2.45, { ry: .12 });
  /* washing corner on the right wall */
  plane(.62, .8, mat("#dbe8ef", { map: textures.stone({ photo: "metal", base: "#dbe8ef", dark: "#a9bcc4", light: "#f4fbff", rx: 1, ry: 1 }), roughness: .12, metalness: .6, side: "double" }), 4.49, 1.6, 1.35, { ry: -PI / 2 });
  box(.14, .04, .74, midWood, 4.4, 1.08, 1.42);
  rbox(.46, .26, .36, .03, lightWood, 3.92, .15, 1.26);
  cyl(.16, .12, .22, 16, tubMat, 4.2, .13, 2.05);
  cyl(.07, .055, .16, 12, white, 4.32, 1.2, 1.25);
  cyl(.06, .05, .15, 12, ceramic, 4.32, 1.2, 1.48);
  const towelMat = mat("#e6efe9", { map: textures.fabric({ photo: "linen", base: "#e6efe9", dark: "#c3cdc6", light: "#f6fbf6", rx: 1, ry: 1 }), roughness: .95 });
  box(.045, .22, .7, towelMat, 4.46, 1.55, 2.35, { cast: false });
  box(.05, .05, .72, steel, 4.4, 1.4, 2.35, { cast: false });

  /* ---------- genkan entry ---------- */
  rbox(.42, .95, .80, .02, midWood, -4.15, .5, 2.67);
  box(.46, .06, .82, darkWood, -4.15, 1.0, 2.64);
  box(.02, .70, .34, darkWood, -3.93, .52, 2.47, { cast: false });
  box(.02, .70, .34, darkWood, -3.93, .52, 2.87, { cast: false });
  box(.022, .14, .028, steel, -3.905, .60, 2.57, { cast: false });
  box(.022, .14, .028, steel, -3.905, .60, 2.77, { cast: false });
  [[-3.08, .42], [-2.84, .22]].forEach(([x, z]) => {
    box(.13, .055, .28, midWood, x, .075, z + 2.0, { ry: .15 });
    box(.13, .04, .06, darkWood, x, .105, z + 2.07);
    box(.13, .04, .06, darkWood, x, .105, z + 1.93);
  });
  cyl(.13, .115, .48, 12, ceramic, -3.78, .26, 2.25);
  cyl(.018, .018, .82, 6, darkWood, -3.74, .64, 2.28, { rz: .1 });
  sphere(.05, midWood, -3.68, 1.0, 2.28, { seg: 8 });
  /* engawa bench, tea tray and potted plants */
  rbox(1.4, .08, .42, .02, midWood, 2.65, .62, 4.2);
  [[2.05, 4.05], [3.25, 4.05], [2.05, 4.35], [3.25, 4.35]].forEach(([x, z]) => rbox(.06, .24, .06, .012, darkWood, x, .5, z));
  box(.46, .025, .3, darkWood, 2.65, .68, 4.2);
  cyl(.075, .055, .14, 12, ceramic, 2.55, .76, 4.2);
  cyl(.04, .035, .06, 10, white, 2.82, .72, 4.12);
  cyl(.04, .035, .06, 10, white, 2.82, .72, 4.27);
  const potted = [];
  function pot(x, z, s) {
    cyl(.17 * s, .12 * s, .28 * s, 12, ceramic, x, .36 + .14 * s, z);
    const g1 = sphere(.26 * s, leafMid, x, .36 + .5 * s, z, { sy: .9, seg: 9, cast: false });
    const g2 = sphere(.17 * s, leafDark, x + .17 * s, .36 + .63 * s, z + .08 * s, { sy: .85, seg: 8, cast: false });
    potted.push({ m: g1, y: g1.position.y, ph: x * 1.3 }, { m: g2, y: g2.position.y, ph: x * 1.3 + 1.1 });
  }
  pot(-3.35, 4.35, 1.0);
  pot(4.05, 4.25, .9);
  pot(3.45, 6.75, 1.5);
  pot(-3.8, 6.15, 1.2);
  const swayShrubs = [];
  /* ---------- room lights ---------- */
  light.point("#ffc185", .95, .1, 1.05, -.9, { distance: 6.5, decay: 1.35 });
  light.point("#ffd6a2", .52, -3.0, 1.7, -.8, { distance: 5.0, decay: 1.25 });
  light.point("#ffe2b8", .55, 3.0, 1.8, -1.5, { distance: 5.0, decay: 1.25 });
  light.point("#f4f4ec", .55, 3.15, 2.2, 1.85, { distance: 4.2, decay: 1.3 });

  /* ---------- subtle animation ---------- */
  ctx.onFrame((now, time) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      const k = 1 + Math.sin(t * 7.3 + f.ph) * .16 + Math.sin(t * 11.7 + f.ph * 1.7) * .08;
      f.m.scale.set(1 + Math.sin(t * 9.1 + f.ph) * .1, k, 1 + Math.cos(t * 8.3 + f.ph) * .1);
      f.m.position.y = .27 + (k - 1) * .08;
    }
    for (let i = 0; i < steamPuffs.length; i++) {
      const sp = steamPuffs[i], p = ((t * .22 + sp.ph) % 1 + 1) % 1;
      sp.m.position.set(.1 + Math.sin(p * 6.2 + i * 1.6) * .07 + p * .12, 1.36 + p * .9, -.95 + Math.cos(p * 4.8 + i) * .06);
      const sc = .5 + p * 1.4;
      sp.m.scale.set(sc, sc * .9, sc);
      sp.m.material.opacity = Math.max(0, Math.sin(p * PI)) * .12;
    }
    for (let i = 0; i < potted.length; i++) {
      const q = potted[i];
      q.m.position.y = q.y + Math.sin(t * .9 + q.ph) * .006;
      q.m.rotation.z = Math.sin(t * .7 + q.ph) * .018;
    }
    for (let i = 0; i < swayShrubs.length; i++) {
      const s = swayShrubs[i];
      s.m.rotation.z = s.rz + Math.sin(t * .8 + s.ph) * .02;
    }
  });

  return {
    fov: 62,
    exposure: .94,
    shots: [
      {
        key: "Arrival", title: "Gassho-zukuri below the ridge",
        text: "A steep thatched gassho-zukuri farmhouse below the Shirakawa ridge, with a stone path, garden and mountain walls around the home.",
        eye: V(.6, 1.72, 10.6), look: V(0, 3.5, .4), hold: 3.4
      },
      {
        key: "Irori", title: "A sunken hearth under dark beams",
        text: "Inside the main room, a sunken irori hearth hangs beneath dark beams, with an iron kettle, cushions and an attic gallery above.",
        eye: V(1.02, 1.62, 1.85), look: V(-.15, 1.05, -.95), hold: 3.2, travel: 5.2,
        via: [V(.55, 1.68, 6.2), V(.25, 1.64, 4.15), V(.15, 1.62, 2.65)]
      },
      {
        key: "Tatami", title: "Tatami guest room and tansu chest",
        text: "The tatami guest room in this home pairs a low table, tea set and old tansu chest with soft paper screens and timber posts.",
        eye: V(-2.25, 1.58, .85), look: V(-3.55, .75, -1.75), hold: 3.2, travel: 4.4,
        via: [V(.2, 1.62, .2), V(-.8, 1.62, -.4), V(-1.6, 1.6, -.45)]
      },
      {
        key: "Kitchen", title: "Compact kitchen with a garden window",
        text: "A compact renovated kitchen in the house has a steel sink, two-burner stove, wooden cabinets and a window looking to the garden.",
        eye: V(2.55, 1.6, -.8), look: V(3.25, .95, -2.75), hold: 3.1, travel: 4.8,
        via: [V(-1.72, 1.6, -.45), V(-.8, 1.62, -.2), V(.2, 1.62, -.8), V(1.1, 1.62, -1.45), V(1.72, 1.6, -1.45)]
      },
      {
        key: "Bath", title: "Rebuilt bath with a wooden soaking tub",
        text: "The rebuilt bath in this home holds a deep wooden soaking tub, a tiled washing corner and a frosted window for privacy.",
        eye: V(2.45, 1.58, 1.35), look: V(3.15, .68, 2.42), hold: 3.1, travel: 5.0,
        via: [V(1.72, 1.6, -1.45), V(.9, 1.62, -.4), V(.75, 1.62, .7), V(1.1, 1.6, 1.05), V(1.72, 1.6, 1.05)]
      },
      {
        key: "Engawa", title: "Mountain view from the wide engawa",
        text: "From the wide engawa, the farmhouse looks past a small garden and lane toward green hills and the Shirakawa valley.",
        eye: V(.15, 1.6, 3.95), look: V(.2, 1.25, 16), hold: 3.4, travel: 4.8,
        via: [V(1.72, 1.6, 1.05), V(1.0, 1.62, 1.7), V(.35, 1.62, 2.55), V(.2, 1.62, 3.28), V(.15, 1.6, 3.7)]
      }
    ]
  };
};
