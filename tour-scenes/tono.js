/* Tono, Iwate — sample thatched farmhouse (HB-TO-13).
   Invented 1920s minka with a thick thatched roof, doma, irori, tatami room,
   renewed kitchen and bath, garden path and storehouse. Sample tour for HomeBridge. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["tono"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const PI = Math.PI;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const FY = .23;

  /* ---------- sky, hills and daylight ---------- */
  sky("#7ea8cb", "#c6dbe5", "#e8e2ce", { fog: "#dbe3db", fogNear: 34, fogFar: 150 });
  light.hemi("#d7e7f4", "#6b5f49", .54);
  light.dir("#ffe4b7", 2.05, -10, 13.5, 8.5, { tx: 0, ty: 1.2, tz: .4, size: 17, map: 1024 });
  light.dir("#c9def0", .3, 9, 7, -8, { tx: 0, ty: 1.2, tz: -.2, shadow: false });

  const hillA = mat("#6b8a63", { map: textures.grass({ photo: "grass", base: "#6b8a63", dark: "#4e6b48", light: "#8aa67f", rx: 6, ry: 4 }), roughness: .97 });
  const hillB = mat("#5f7f5c", { map: textures.grass({ photo: "grass", base: "#5f7f5c", dark: "#44624a", light: "#7c9a75", rx: 5, ry: 4 }), roughness: .97 });
  const hillC = mat("#79946d", { map: textures.grass({ photo: "grass", base: "#79946d", dark: "#5a7654", light: "#96b088", rx: 7, ry: 4 }), roughness: .97 });
  sphere(30, hillA, -32, 3.4, -44, { sx: 1.3, sy: .34, sz: .8, seg: 20, cast: false, receive: false });
  sphere(26, hillB, 28, 3.0, -38, { sx: 1.15, sy: .4, sz: .8, seg: 20, cast: false, receive: false });
  sphere(24, hillC, -4, 2.2, -56, { sx: 1.35, sy: .32, sz: .75, seg: 20, cast: false, receive: false });

  /* ---------- materials and procedural textures ---------- */
  const plasterOut = mat("#e7dcc4", { map: textures.plaster({ base: "#e7dcc4", seed: 13, rx: 2, ry: 1 }), roughness: .94 });
  const plasterIn = mat("#efe6d3", { map: textures.plaster({ base: "#efe6d3", seed: 17, rx: 2, ry: 1 }), roughness: .95 });
  const thatchTop = mat("#aa8554", { map: textures.thatch({ base: "#aa8554", dark: "#6e5631", light: "#caa970", rx: 7, ry: 3 }), roughness: .97 });
  const thatchEdge = mat("#7d6239", { map: textures.thatch({ base: "#7d6239", dark: "#4f3d22", light: "#9c7d4e", rx: 6, ry: 2 }), roughness: .98 });
  const darkTimber = mat("#4a3424", { map: textures.wood({ base: "#4a3424", dark: "#2c1d13", light: "#674a33", planks: 4, rx: 2, ry: 1 }), roughness: .82 });
  const midTimber = mat("#795739", { map: textures.wood({ base: "#795739", dark: "#523924", light: "#987252", planks: 5, rx: 2, ry: 1 }), roughness: .8 });
  const floorWood = mat("#9c774f", { map: textures.wood({ base: "#9c774f", dark: "#765636", light: "#b88f63", planks: 7, rx: 4, ry: 3, seed: 4 }), roughness: .72 });
  const deckWood = mat("#886744", { map: textures.wood({ base: "#886744", dark: "#61472d", light: "#a88460", planks: 8, rx: 3, ry: 1, seed: 8 }), roughness: .8 });
  const ceilingWood = mat("#7a583b", { map: textures.wood({ base: "#7a583b", dark: "#4f3624", light: "#98724f", planks: 9, rx: 5, ry: 4 }), roughness: .88 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b5ad74", dark: "#79734a", rx: 2, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0df", frame: "#563c29" }), roughness: .92, emissive: "#fff0d0", emissiveIntensity: .16, side: "double" });
  const stoneMat = mat("#ffffff", { map: textures.stone({ base: "#908c81", dark: "#626057", light: "#ada99c", rx: 2, ry: 2 }), roughness: .94 });
  const stepStone = mat("#b4afa2", { map: textures.stone({ base: "#b4afa2", dark: "#88847a", light: "#cbc6ba", rx: 1, ry: 1 }), roughness: .95 });
  const gravelMat = mat("#ffffff", { map: textures.gravel({ base: "#c5b9a3", dark: "#9c907b", light: "#dcd2be", rx: 5, ry: 3 }), roughness: .96 });
  const grassMat = mat("#ffffff", { map: textures.grass({ base: "#70894b", dark: "#4e6636", light: "#8ca35d", rx: 15, ry: 15, seed: 8 }), roughness: .97 });
  const kuraTile = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4b545c", dark: "#2d343b", light: "#6b7781", rx: 4, ry: 2 }), roughness: .76 });
  const kuraRidge = mat("#3f4951", { map: textures.tile({ photo: "kawara", base: "#3f4951", dark: "#242b31", light: "#5d6a75", rx: 1, ry: 3 }), roughness: .62 });
  const glassMat = mat("#cfe4e8", { transparent: true, opacity: .28, roughness: .16, side: "double", depthWrite: false });
  const frostedMat = mat("#e8f2f2", { transparent: true, opacity: .7, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .32, side: "double", depthWrite: false });
  const metal = mat("#9aa2a5", { map: textures.stone({ photo: "metal", base: "#9aa2a5", dark: "#7c8487", light: "#b8c0c3", rx: 2, ry: 2 }), roughness: .36, metalness: .6 });
  const iron = mat("#33373a", { map: textures.stone({ photo: "metal", base: "#33373a", dark: "#1d2022", light: "#4e5356", rx: 2, ry: 2 }), roughness: .5, metalness: .4 });
  const white = mat("#f1eee6", { map: textures.plaster({ base: "#f1eee6", seed: 3, rx: 1, ry: 1 }), roughness: .55 });
  const black = mat("#27292b", { map: textures.stone({ photo: "metal", base: "#27292b", dark: "#151718", light: "#3e4243", rx: 1, ry: 1 }), roughness: .62 });
  const ceramic = mat("#3b4c45", { map: textures.stone({ photo: "stonefloor", base: "#3b4c45", dark: "#26332e", light: "#5a7067", rx: 1, ry: 1 }), roughness: .35 });
  const straw = mat("#c3a761", { map: textures.thatch({ base: "#c3a761", dark: "#8e763c", light: "#ddc686", rx: 3, ry: 3 }), roughness: .95 });
  const indigo = mat("#34465d", { map: textures.fabric({ photo: "fabric", base: "#34465d", dark: "#223247", light: "#4c607c", rx: 2, ry: 2 }), roughness: .93 });
  const ochre = mat("#ad8649", { map: textures.fabric({ photo: "fabric", base: "#ad8649", dark: "#846533", light: "#c9a56c", rx: 2, ry: 2 }), roughness: .93 });
  const rust = mat("#964c38", { map: textures.fabric({ photo: "fabric", base: "#964c38", dark: "#713626", light: "#b56b56", rx: 2, ry: 2 }), roughness: .93 });
  const emberMat = mat("#ff7d2a", { emissive: "#ff6a16", emissiveIntensity: 2.1, roughness: .6 });
  const flameMat = mat("#ffab3d", { emissive: "#ff8a20", emissiveIntensity: 2.4, roughness: .5 });
  const domaMat = mat("#ffffff", { map: textures.gravel({ photo: "doma", base: "#8b7a63", dark: "#695a48", light: "#a8967c", rx: 4, ry: 3 }), roughness: .97 });
  const bathTile = mat("#ffffff", { map: textures.tile({ photo: "walltile", base: "#e2e4de", dark: "#b0b9b2", light: "#f2f4ef", rx: 5, ry: 4 }), roughness: .55 });
  const scrollTex = tex(128, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#f3ead6"); bg.addColorStop(.5, "#e9dec6"); bg.addColorStop(1, "#ded2b7");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(120,100,70,.05)" : "rgba(255,250,236,.06)"; g.fillRect((i * 41) % w, (i * 67) % h, 1 + (i % 2), 5 + (i % 7)); }
    for (let L = 0; L < 3; L++) {
      g.fillStyle = ["#9aae9c", "#6f8a76", "#496152"][L];
      g.beginPath(); g.moveTo(0, h * (.74 + L * .07));
      for (let x = 0; x <= w; x += 8) g.lineTo(x, h * (.74 + L * .07) - Math.sin(x * .06 + L * 1.7) * 14 - L * 6 + (x > w * .45 ? -18 : 0));
      g.lineTo(w, h); g.lineTo(0, h); g.fill();
    }
    g.fillStyle = "rgba(240,234,220,.45)"; g.beginPath(); g.ellipse(w * .3, h * .44, 34, 9, 0, 0, PI * 2); g.fill();
    g.fillStyle = "#2c2b28"; g.beginPath(); g.arc(w * .62, h * .22, 8, 0, PI * 2); g.fill();
    g.strokeStyle = "#5d4a32"; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = "#a3392b"; g.fillRect(w * .42, h * .78, 10, 10);
  });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" });
  const fusumaTex = tex(96, 128, (g, w, h) => {
    g.fillStyle = "#e9dfc8"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { g.strokeStyle = "rgba(120,100,74,.16)"; g.lineWidth = 1; g.beginPath(); g.moveTo(i * 7, 0); g.lineTo(i * 7, h); g.stroke(); }
    g.fillStyle = "#5c4933"; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h);
  });
  const fusumaMat = mat("#ffffff", { map: fusumaTex, roughness: .9 });

  /* ---------- helpers ---------- */
  const ET = .14, IT = .1;
  const wallX = (x0, x1, z, y0, y1, t, m) => box(x1 - x0, y1 - y0, t, m || plasterOut, (x0 + x1) / 2, (y0 + y1) / 2, z);
  const wallZ = (z0, z1, x, y0, y1, t, m) => box(t, y1 - y0, z1 - z0, m || plasterOut, x, (y0 + y1) / 2, (z0 + z1) / 2);
  const cedarMats = [
    mat("#3f6a4c", { map: textures.grass({ photo: "leaves", base: "#3f6a4c", dark: "#2a4a34", light: "#5a8763", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#487553", { map: textures.grass({ photo: "leaves", base: "#487553", dark: "#32563a", light: "#64926c", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#375e43", { map: textures.grass({ photo: "leaves", base: "#375e43", dark: "#24422e", light: "#517c5a", rx: 2, ry: 2 }), roughness: .95 })
  ];
  function cedar(x, z, h, tone) {
    cyl(.12, .19, h * .46, 7, darkTimber, x, h * .23, z, { cast: false, receive: false });
    const m = cedarMats[tone % 3], rad = h * .18;
    for (let k = 0; k < 4; k++) {
      cyl(0, rad * (1 - k * .2), h * (.31 - k * .03), 9, m, x + (k % 2 ? .05 : -.04), h * (.4 + k * .15), z, { cast: false, receive: false });
    }
    cyl(0, rad * .2, h * .13, 8, m, x, h * .9, z, { cast: false, receive: false });
  }
  function maple(x, z, h, leafMat) {
    cyl(.06, .1, h * .55, 7, midTimber, x, h * .275, z, { ry: .4 });
    [[0, h * .72, 0, .52], [-.3, h * .62, .12, .4], [.32, h * .66, -.1, .42], [.05, h * .9, .1, .38]].forEach(([dx, yy, dz, r], i) => {
      sphere(r, leafMat, x + dx, yy, z + dz, { sx: 1.15, sy: .72, sz: 1.05, seg: 10, cast: false });
      if (i === 0) cyl(.03, .05, h * .35, 5, midTimber, x + .08, h * .6, z, { rz: -.28, cast: false });
    });
  }
  function shrub(x, z, s, m) {
    sphere(s, m, x, s * .68, z, { sx: 1.2, sy: .86, sz: 1.05, seg: 9, ry: x * .7, cast: false });
    sphere(s * .65, m, x + s * .65, s * .5, z + s * .2, { sx: 1.1, sy: .8, sz: 1, seg: 8, cast: false });
  }

  /* ---------- ground, yard, storehouse, garden and gate ---------- */
  plane(150, 150, grassMat, 0, -.03, 10, { rx: -PI / 2 });
  box(11.6, .1, 8.0, gravelMat, .3, .015, 1.0, { cast: false });
  box(8.2, .045, 1.05, gravelMat, 1.25, .02, 4.86, { cast: false });
  /* stepping-stone path from the entry down to the gate */
  [[-3.7, 3.68, .04], [-3.42, 4.72, -.06], [-2.86, 5.68, .08], [-3.02, 6.72, -.05], [-3.32, 7.78, .07], [-3.48, 9.05, -.03]].forEach(([x, z, ry]) => box(1.05, .07, .52, stepStone, x, .03, z, { ry, cast: false }));
  box(1.0, .12, .56, stepStone, 1.65, .05, 4.32, { cast: false });
  /* low stone garden wall with a gate gap */
  [[-13.0, -5.7], [-1.7, 13.5]].forEach(([x0, x1]) => {
    box(x1 - x0, .86, .36, stoneMat, (x0 + x1) / 2, .43, 9.55, { cast: false });
    box(x1 - x0, .1, .46, mat("#cec9bd", { map: textures.stone({ photo: "stonefloor", base: "#cec9bd", dark: "#a5a093", light: "#e2ded2", rx: 3, ry: 1 }), roughness: .9 }), (x0 + x1) / 2, .91, 9.55, { cast: false });
  });
  [-5.62, -1.78].forEach(x => {
    box(.18, 1.55, .18, darkTimber, x, .78, 9.55);
    box(.3, .12, .3, stoneMat, x, .06, 9.55, { cast: false });
  });
  box(4.05, .11, .15, darkTimber, -3.7, 1.56, 9.55);
  box(4.05, .08, .11, midTimber, -3.7, 1.94, 9.55);
  /* storehouse (kura) at the east side of the garden */
  box(2.86, .55, 3.22, stoneMat, 7.7, .27, 2.0);
  box(2.52, 2.2, 2.9, plasterOut, 7.7, 1.65, 2.0);
  box(2.6, .15, 2.98, darkTimber, 7.7, .6, 2.0);
  box(2.56, .17, 2.94, darkTimber, 7.7, 2.68, 2.0);
  const kuraSlope = .39;
  box(1.78, .14, 3.42, kuraTile, 6.99, 3.06, 2.0, { rz: kuraSlope });
  box(1.78, .14, 3.42, kuraTile, 8.41, 3.06, 2.0, { rz: -kuraSlope });
  cyl(.13, .13, 3.48, 8, kuraRidge, 7.7, 3.43, 2.0, { rx: PI / 2 });
  box(.07, 1.72, 1.02, darkTimber, 6.43, 1.45, 2.0);
  box(.11, 2.02, .11, darkTimber, 6.4, 1.64, 1.42);
  box(.11, 2.02, .11, darkTimber, 6.4, 1.64, 2.58);
  box(.11, .14, 1.26, darkTimber, 6.4, 2.62, 2.0);
  box(.72, .18, .9, stoneMat, 6.03, .09, 2.0, { cast: false });
  box(.04, .44, .66, black, 6.39, 1.86, 2.0, { cast: false });
  box(.55, .5, .04, white, 8.05, 2.05, 3.46, { cast: false });
  /* trees, maples and shrubs around the garden */
  [[-13, -6, 9, 0], [-8.5, -8.5, 10, 1], [1.5, -10, 9.5, 2], [8.2, -9, 8.5, 0], [13.5, -5, 9, 1], [-15, 2.5, 8, 2], [15.5, 5.5, 8.5, 0], [12.5, 11.5, 9, 1]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  maple(-7.8, 4.3, 4.4, mat("#b25234", { map: textures.grass({ photo: "leaves", base: "#b25234", dark: "#7e3320", light: "#d07654", rx: 3, ry: 3 }), roughness: .93 }));
  maple(5.9, 6.5, 3.9, mat("#6f8b4c", { map: textures.grass({ photo: "leaves", base: "#6f8b4c", dark: "#4d6634", light: "#8fa96a", rx: 3, ry: 3 }), roughness: .93 }));
  maple(10.6, 7.6, 4.6, mat("#c07c3a", { map: textures.grass({ photo: "leaves", base: "#c07c3a", dark: "#8a5524", light: "#dda05e", rx: 3, ry: 3 }), roughness: .93 }));
  const shrubA = mat("#4f7045", { map: textures.grass({ photo: "leaves", base: "#4f7045", dark: "#364f30", light: "#6c8f5f", rx: 2, ry: 2 }), roughness: .95 }), shrubB = mat("#63854f", { map: textures.grass({ photo: "leaves", base: "#63854f", dark: "#466037", light: "#82a56c", rx: 2, ry: 2 }), roughness: .95 });
  [[-5.8, 3.6, .55, shrubA], [-5.4, 5.7, .48, shrubB], [-4.4, 6.6, .4, shrubA], [-1.0, 4.75, .5, shrubB], [4.4, 4.9, .52, shrubA], [9.6, 4.4, .56, shrubB], [6.2, 4.35, .44, shrubA], [10.4, .1, .58, shrubB], [5.4, 1.1, .42, shrubA], [-6.2, -1.2, .5, shrubB], [-8.7, 8.4, .6, shrubA], [8.6, 8.0, .52, shrubA]].forEach(s => shrub(s[0], s[1], s[2], s[3]));
  /* stone lantern near the garden path */
  const lanternAt = [4.05, 6.35];
  cyl(.34, .42, .16, 10, stoneMat, lanternAt[0], .08, lanternAt[1]);
  cyl(.13, .17, .82, 9, stoneMat, lanternAt[0], .57, lanternAt[1]);
  rbox(.52, .12, .52, .04, stoneMat, lanternAt[0], 1.02, lanternAt[1]);
  box(.4, .38, .4, mat("#d8d2c4", { map: textures.plaster({ photo: "paper", base: "#efe2c4" }), roughness: .9, emissive: "#ffdca6", emissiveIntensity: .22 }), lanternAt[0], 1.27, lanternAt[1]);
  cyl(.1, .44, .26, 8, stoneMat, lanternAt[0], 1.58, lanternAt[1]);
  sphere(.09, stoneMat, lanternAt[0], 1.76, lanternAt[1], { seg: 8 });

  /* ---------- house shell, thatched roof and engawa ---------- */
  box(10.5, .22, 6.9, stoneMat, 0, .11, -.2);
  wallZ(-3.4, 3.0, -5.0, .22, 2.75, ET, plasterOut);
  wallZ(-3.4, 3.0, 5.0, .22, 2.75, ET, plasterOut);
  wallX(-5.0, 5.0, -3.4, .22, 2.75, ET, plasterOut);
  /* south wall z = 3.0: doma entry and kitchen sliding doors */
  wallX(-5.0, -4.4, 3.0, .22, 2.75, ET, plasterOut);
  wallX(-4.4, -3.1, 3.0, 2.25, 2.75, ET, plasterOut);
  wallX(-3.1, -2.6, 3.0, .22, 2.75, ET, plasterOut);
  wallX(-2.6, .5, 3.0, .22, 2.75, ET, plasterOut);
  wallX(.5, 2.5, 3.0, 2.3, 2.75, ET, plasterOut);
  wallX(2.5, 5.0, 3.0, .22, 2.75, ET, plasterOut);
  /* corner posts and top plates */
  [[-5.0, -3.4], [5.0, -3.4], [-5.0, 3.0], [5.0, 3.0]].forEach(([x, z]) => box(.2, 2.55, .2, darkTimber, x, 1.475, z));
  box(9.78, .16, .22, darkTimber, 0, 2.68, -3.41);
  box(9.78, .16, .22, darkTimber, 0, 2.68, 3.0);
  box(.18, .16, 6.5, darkTimber, -4.98, 2.68, -.2);
  box(.18, .16, 6.5, darkTimber, 4.98, 2.68, -.2);
  /* lower timber cladding on outer walls */
  box(10.0, .62, .04, midTimber, 0, .56, -3.48, { cast: false });
  box(.04, .62, 6.35, midTimber, -5.08, .56, -.2, { cast: false });
  box(.04, .62, 6.35, midTimber, 5.08, .56, -.2, { cast: false });
  box(1.25, .62, .04, midTimber, 3.74, .56, 3.08, { cast: false });
  /* doma entry doorway frame and sliding timber door */
  box(.13, 2.08, .16, darkTimber, -4.42, 1.27, 3.0);
  box(.13, 2.08, .16, darkTimber, -3.08, 1.27, 3.0);
  box(1.46, .13, .16, darkTimber, -3.75, 2.27, 3.0);
  box(1.12, 1.92, .06, darkTimber, -3.78, 1.19, 2.9);
  [-4.2, -3.95, -3.7, -3.45].forEach(x => box(.035, 1.5, .03, midTimber, x, 1.28, 2.86, { cast: false }));
  box(.92, .36, .03, midTimber, -3.78, .62, 2.86, { cast: false });
  /* kitchen sliding glass doors on the south wall */
  const doorPanels = [[.97, .03], [2.02, -.03]];
  doorPanels.forEach(([x, dz]) => {
    const z = 3.0 + dz;
    box(.07, 2.06, .055, darkTimber, x - .485, 1.28, z);
    box(.07, 2.06, .055, darkTimber, x + .485, 1.28, z);
    box(.9, .12, .055, darkTimber, x, 2.25, z);
    box(.9, .16, .055, darkTimber, x, .34, z);
    plane(.86, 1.84, glassMat, x, 1.3, z, { cast: false });
    [-.29, 0, .29].forEach(k => box(.03, 1.84, .04, darkTimber, x + k, 1.3, z, { cast: false }));
  });
  box(2.15, .09, .13, darkTimber, 1.5, 2.34, 2.98);
  box(2.15, .08, .13, darkTimber, 1.5, .25, 2.98);
  /* thick thatched roof: two deep slopes, bundled eaves and ridge */
  const roofAngle = Math.atan2(1.95, 4.15);
  box(11.4, .42, 4.74, thatchTop, 0, 3.58, 1.86, { rx: roofAngle });
  box(11.4, .42, 4.74, thatchTop, 0, 3.58, -2.26, { rx: -roofAngle });
  box(11.48, .2, .26, thatchEdge, 0, 2.63, 4.04, { cast: false });
  box(11.48, .2, .26, thatchEdge, 0, 2.63, -4.44, { cast: false });
  box(11.46, .1, 4.7, thatchEdge, 0, 2.84, 1.2, { rx: roofAngle, cast: false });
  box(11.46, .1, 4.7, thatchEdge, 0, 2.84, -1.6, { rx: -roofAngle, cast: false });
  cyl(.3, .3, 11.5, 10, thatchEdge, 0, 4.77, -.2, { rz: PI / 2 });
  [-4.6, -2.3, 0, 2.3, 4.6].forEach(x => box(.13, .12, 1.55, darkTimber, x, 5.02, -.2));
  box(11.65, .1, .1, darkTimber, 0, 5.09, -.2);
  /* eave rafters, rain gutters and downpipes under the thatch */
  for (let x = -5.2; x <= 5.21; x += .8) {
    box(.07, .09, .95, darkTimber, x, 2.53, 3.62, { cast: false });
    box(.07, .09, .95, darkTimber, x, 2.53, -4.02, { cast: false });
  }
  box(11.2, .07, .09, iron, 0, 2.49, 4.16, { cast: false });
  box(11.2, .07, .09, iron, 0, 2.49, -4.56, { cast: false });
  [4.6, -4.6].forEach(x => cyl(.032, .032, 2.35, 7, iron, x, 1.3, 4.16, { cast: false }));
  for (let z = .8; z <= 3.21; z += .8) { box(.34, .07, .07, darkTimber, 6.3, 2.72, z, { cast: false }); box(.34, .07, .07, darkTimber, 9.1, 2.72, z, { cast: false }); }
  /* plastered gable ends */
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.55, 0); gableShape.lineTo(3.55, 0); gableShape.lineTo(0, 1.72); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#e7dcc4", { side: "double", map: textures.plaster({ base: "#e7dcc4", seed: 13, rx: 1, ry: 1 }) });
  [-5.04, 5.04].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 2.75, -.2); g.rotation.y = PI / 2; g.castShadow = true; g.receiveShadow = true;
    ctx.scene.add(g);
    box(.12, 1.65, .13, darkTimber, x + (x < 0 ? -.06 : .06), 3.5, -.2);
    box(.1, .1, 5.2, darkTimber, x + (x < 0 ? -.06 : .06), 3.1, -.2, { rx: .42 });
  });
  /* engawa deck, posts and eave beam */
  box(7.7, .1, 1.08, deckWood, 1.25, .15, 3.54);
  box(7.76, .09, .12, darkTimber, 1.25, .1, 4.08);
  box(7.65, .12, .12, darkTimber, 1.25, 2.57, 3.96);
  [-2.35, .35, 3.05, 4.85].forEach(x => {
    cyl(.065, .08, 2.42, 8, darkTimber, x, 1.3, 3.96);
    box(.28, .11, .28, stoneMat, x, .06, 3.96, { cast: false });
  });
  /* wind chime under the eave */
  const windChime = box(.03, .25, .01, mat("#f4eee0", { map: textures.plaster({ photo: "paper", base: "#f4eee0" }), roughness: .9, side: "double" }), 1.85, 2.3, 3.86, { cast: false });
  sphere(.055, basic("#d9e9ec", { transparent: true, opacity: .75, depthWrite: false }), 1.85, 2.45, 3.86, { seg: 10, cast: false });

  /* ---------- floors, ceiling, partitions and beams ---------- */
  plane(7.6, 6.4, floorWood, 1.2, .232, -.2, { rx: -PI / 2 });
  plane(2.4, 6.4, domaMat, -3.8, .228, -.2, { rx: -PI / 2 });
  plane(4.4, 3.2, tatamiMat, 2.8, .236, -1.8, { rx: -PI / 2 });
  plane(1.9, 1.55, bathTile, 4.0, .244, .6, { rx: -PI / 2 });
  plane(1.9, 1.55, floorWood, 4.0, .238, 2.2, { rx: -PI / 2 });
  box(.16, .13, 6.5, darkTimber, -2.6, .29, -.2);
  /* tatami edge lines */
  [[2.8, -2.25, 4.4, .035], [2.8, -1.35, 4.4, .035], [2.8, -2.3, .035, 3.15], [1.75, -1.8, .035, 3.15], [3.85, -1.8, .035, 3.15]].forEach(([x, z, sx, sz]) => box(sx, .006, sz, mat("#4d5b42", { roughness: .95 }), x, .243, z, { cast: false }));
  box(9.9, .06, 6.6, ceilingWood, 0, 2.74, -.2);
  [-2.8, -1.5, -.2, 1.1, 2.4].forEach(z => box(9.8, .14, .14, darkTimber, 0, 2.59, z));
  box(.15, 2.4, .15, darkTimber, -2.68, 1.5, -3.28);
  box(.15, 2.4, .15, darkTimber, .52, 1.5, -3.28);
  box(.15, 2.4, .15, darkTimber, 0, 1.5, 2.88);
  /* interior partitions */
  wallZ(-3.4, -1.9, -2.6, .22, 2.75, IT, plasterIn);
  wallZ(-1.9, -.8, -2.6, 2.25, 2.75, IT, plasterIn);
  wallZ(-.8, 1.5, -2.6, .22, 2.75, IT, plasterIn);
  wallZ(1.5, 2.5, -2.6, 2.25, 2.75, IT, plasterIn);
  wallZ(2.5, 3.0, -2.6, .22, 2.75, IT, plasterIn);
  wallX(-2.6, -1.4, .2, .22, 2.75, IT, plasterIn);
  wallX(-1.4, .2, .2, 2.25, 2.75, IT, plasterIn);
  wallX(.2, .6, .2, .22, 2.75, IT, plasterIn);
  wallZ(-3.4, -2.2, .6, .22, 2.75, IT, plasterIn);
  wallZ(-2.2, -.9, .6, 2.25, 2.75, IT, plasterIn);
  wallZ(-.9, .2, .6, .22, 2.75, IT, plasterIn);
  wallX(.6, 1.4, -.2, .22, 2.75, IT, plasterIn);
  wallX(1.4, 2.6, -.2, 2.25, 2.75, IT, plasterIn);
  wallX(2.6, 3.0, -.2, .22, 2.75, IT, plasterIn);
  wallX(3.0, 5.0, -.2, .22, 2.75, IT, plasterIn);
  wallZ(-.2, .35, 3.0, .22, 2.75, IT, plasterIn);
  wallZ(.35, 1.05, 3.0, 2.2, 2.75, IT, plasterIn);
  wallZ(1.05, 1.4, 3.0, .22, 2.75, IT, plasterIn);
  wallX(3.0, 5.0, 1.4, .22, 2.75, IT, plasterIn);
  wallZ(1.4, 1.85, 3.0, .22, 2.75, IT, plasterIn);
  wallZ(1.85, 2.5, 3.0, 2.2, 2.75, IT, plasterIn);
  wallZ(2.5, 3.0, 3.0, .22, 2.75, IT, plasterIn);
  /* dark timber door frames on the main openings */
  [-1.9, -.8].forEach(z => box(.16, 2.1, .11, darkTimber, -2.6, 1.27, z));
  box(.16, .12, 1.16, darkTimber, -2.6, 2.28, -1.35);
  [-1.4, .2].forEach(x => box(.11, 2.1, .16, darkTimber, x, 1.27, .2));
  box(1.7, .12, .16, darkTimber, -.6, 2.28, .2);
  [1.4, 2.6].forEach(x => box(.11, 2.1, .16, darkTimber, x, 1.27, -.2));
  box(1.32, .12, .16, darkTimber, 2.0, 2.28, -.2);
  [.35, 1.05].forEach(z => box(.16, 2.1, .11, darkTimber, 3.0, 1.27, z));
  [1.85, 2.5].forEach(z => box(.16, 2.1, .11, darkTimber, 3.0, 1.27, z));

  /* ---------- doma: earth floor, tools, firewood, kamado and entry ---------- */
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) {
    cyl(.062, .062, .78, 7, mat(r ? "#6e5237" : "#7d5f40", { roughness: .95 }), -4.5 - (k % 2) * .13, .3 + r * .13 + (k > 1 ? .13 : 0), -2.35 - (k % 2) * .05 - (k > 1 ? .02 : 0), { rx: PI / 2, cast: false });
  }
  box(.7, .08, 1.1, darkTimber, -4.52, .27, -2.62, { cast: false });
  /* tool rack and shelves on the west wall */
  box(.36, .05, 1.7, midTimber, -4.72, 1.36, -.15);
  box(.36, .05, 1.7, midTimber, -4.72, 1.86, -.15);
  [-1.0, .7].forEach(z => box(.06, 1.8, .06, darkTimber, -4.55, 1.15, z));
  [[-.6, .45, .18, ceramic], [-.15, .6, .22, white], [.3, .4, .16, straw], [-.4, 1.96, .2, metal], [.25, 2.0, .18, ceramic]].forEach(([z, y, r, m]) => cyl(r * .7, r, .26, 10, m, -4.72, y + .04, z, { seg: 10, cast: false }));
  cyl(.024, .028, 1.62, 6, midTimber, -4.9, 1.25, -1.5, { rz: .08, cast: false });
  box(.05, .24, .17, metal, -4.82, 2.02, -1.45, { rz: .18, cast: false });
  cyl(.022, .025, 1.5, 6, midTimber, -4.9, 1.14, -2.1, { rz: -.05, cast: false });
  rbox(.12, .3, .24, .05, straw, -4.88, .55, -2.12, { cast: false });
  rbox(.5, .38, .5, .07, straw, -4.42, .41, .98, { cast: false });
  cyl(.26, .21, .34, 12, straw, -4.45, .4, -1.12, { cast: false });
  /* clay kamado stove and smoke hood */
  rbox(.95, .76, .96, .09, mat("#9a8265", { roughness: .95 }), -4.42, .62, 2.02);
  box(.9, .07, .86, iron, -4.42, 1.02, 2.02);
  cyl(.25, .22, .22, 14, iron, -4.42, 1.16, 2.02);
  cyl(.18, .18, .03, 14, darkTimber, -4.42, 1.29, 2.02);
  box(.05, .3, .4, black, -3.94, .64, 2.02, { cast: false });
  rbox(.78, .42, .92, .06, mat("#d8cdb8", { roughness: .95, map: textures.plaster({ base: "#d8cdb8", seed: 5 }) }), -4.4, 2.37, 2.0, { cast: false });
  /* sandals at the entry */
  [-3.92, -3.68].forEach((x, i) => box(.12, .045, .27, straw, x, .26, 2.72 + i * .03, { ry: i ? -.12 : .1, cast: false }));
  box(.5, .05, .5, stoneMat, -3.75, .25, 2.82, { cast: false });

  /* ---------- irori living room ---------- */
  const hearth = { x: -1.0, z: -1.15 };
  rbox(1.16, .13, 1.16, .028, darkTimber, hearth.x, .31, hearth.z);
  box(.93, .035, .93, mat("#b9b4aa", { rough: true, roughness: .96, map: textures.gravel({ base: "#b5b0a6", dark: "#8b877d", light: "#d2cdc2", rx: 2, ry: 2 }) }), hearth.x, .385, hearth.z, { cast: false });
  const emberPos = [[-.28, .06], [.22, -.1], [.05, .26], [-.15, -.25], [.26, .2]];
  emberPos.forEach(([dx, dz]) => sphere(.055, emberMat, hearth.x + dx, .43, hearth.z + dz, { sy: .6, seg: 8, cast: false }));
  cyl(.05, .055, .55, 7, darkTimber, hearth.x - .08, .45, hearth.z + .04, { rz: PI / 2, ry: .3, cast: false });
  cyl(.045, .05, .48, 7, darkTimber, hearth.x + .06, .48, hearth.z - .08, { rz: PI / 2, ry: -.55, cast: false });
  const flames = [
    cyl(0, .075, .2, 6, flameMat, hearth.x - .08, .56, hearth.z + .04, { cast: false }),
    cyl(0, .06, .16, 6, flameMat, hearth.x + .12, .55, hearth.z - .02, { cast: false }),
    cyl(0, .055, .14, 6, flameMat, hearth.x - .02, .57, hearth.z + .16, { cast: false })
  ];
  /* hanging kettle and its ceiling beam */
  box(3.1, .13, .15, darkTimber, -1.0, 2.38, hearth.z);
  box(.09, .35, .09, darkTimber, -2.35, 2.56, hearth.z);
  box(.09, .35, .09, darkTimber, .35, 2.56, hearth.z);
  cyl(.022, .022, 1.25, 6, iron, hearth.x, 1.74, hearth.z);
  cyl(.04, .04, .06, 8, iron, hearth.x, 1.11, hearth.z);
  sphere(.2, iron, hearth.x, .9, hearth.z, { sy: .72, seg: 14 });
  cyl(.055, .065, .045, 10, iron, hearth.x, 1.03, hearth.z);
  cyl(.022, .038, .22, 7, iron, hearth.x + .19, .93, hearth.z, { rz: -.95 });
  sphere(.025, iron, hearth.x, 1.07, hearth.z, { seg: 8 });
  /* cushions and a low tansu chest on the north wall */
  rbox(.58, .085, .58, .04, indigo, -1.88, .275, hearth.z);
  rbox(.58, .085, .58, .04, ochre, -.12, .275, hearth.z);
  rbox(.58, .085, .58, .04, rust, hearth.x, .275, -2.02);
  box(1.5, .85, .46, midTimber, -1.9, .67, -3.07);
  [0, 1, 2].forEach(k => {
    box(.43, .22, .035, darkTimber, -2.26 + k * .46, .96, -2.83, { cast: false });
    box(.43, .22, .035, darkTimber, -2.26 + k * .46, .68, -2.83, { cast: false });
    box(.04, .09, .03, metal, -2.26 + k * .46, .96, -2.8, { cast: false });
  });
  box(1.56, .05, .5, darkTimber, -1.9, 1.11, -3.07);
  cyl(.11, .14, .24, 12, ceramic, -2.2, 1.25, -3.06);
  /* shoji screen on the north wall of the living room */
  plane(1.7, 1.15, shojiMat, -.5, 1.7, -3.32);
  box(1.84, .07, .08, darkTimber, -.5, 1.12, -3.31);
  box(1.84, .07, .08, darkTimber, -.5, 2.28, -3.31);
  box(.07, 1.22, .08, darkTimber, -1.38, 1.7, -3.31);
  box(.07, 1.22, .08, darkTimber, .38, 1.7, -3.31);
  plane(1.2, .95, shojiMat, -2.58, 1.72, 1.45, { ry: PI / 2 });
  box(.08, .07, 1.34, darkTimber, -2.57, 1.22, 1.45);
  box(.08, .07, 1.34, darkTimber, -2.57, 2.22, 1.45);

  /* ---------- kitchen and dining ---------- */
  box(.6, .86, 1.9, midTimber, -2.24, .66, 1.5);
  box(.67, .06, 1.97, mat("#afa99c", { map: textures.stone({ base: "#aaa498", dark: "#807a6f", light: "#c8c2b5", rx: 2, ry: 1 }), roughness: .7 }), -2.24, 1.12, 1.5);
  rbox(.36, .022, .24, .01, midTimber, -2.18, 1.162, .66, { cast: false });
  sphere(.065, ceramic, -2.34, 1.195, .64, { sy: .62, seg: 10, cast: false });
  [0, 1, 2].forEach(k => {
    box(.025, .68, .52, darkTimber, -1.94, .68, .83 + k * .65, { cast: false });
    box(.03, .04, .18, metal, -1.92, .78, .83 + k * .65, { cast: false });
  });
  rbox(.48, .08, .52, .035, metal, -2.23, 1.17, 1.0);
  cyl(.014, .018, .3, 7, metal, -2.43, 1.3, .82);
  cyl(.014, .018, .24, 7, metal, -2.32, 1.45, .82, { rz: PI / 2 });
  box(.52, .025, .52, black, -2.23, 1.16, 1.9, { cast: false });
  cyl(.105, .105, .018, 14, iron, -2.23, 1.185, 1.78);
  cyl(.105, .105, .018, 14, iron, -2.23, 1.185, 2.02);
  cyl(.12, .11, .15, 12, metal, -2.23, 1.27, 2.02);
  cyl(.03, .03, .2, 6, black, -2.09, 1.3, 2.02, { rz: PI / 2 });
  box(.32, .045, 1.45, midTimber, -2.43, 1.82, 1.38, { cast: false });
  box(.32, .045, 1.45, midTimber, -2.43, 2.2, 1.38, { cast: false });
  [[.85, .09, ceramic, .22], [1.18, .07, white, .3], [1.5, .085, straw, .24], [1.83, .06, midTimber, .27], [1.55, .06, white, .26]].forEach(([z, r, m, h]) => cyl(r, r * 1.08, h, 10, m, -2.43, 1.88, z, { cast: false }));
  [[.95, 1.86], [1.22, 1.86], [1.6, 1.86], [1.9, 1.86]].forEach(([z, y]) => cyl(.13, .13, .025, 12, white, -2.43, 2.27, z, { rx: PI / 2, cast: false }));
  /* low dining table, tea set and cushions */
  rbox(1.38, .075, .84, .035, darkTimber, .55, .75, 1.5);
  [[-.55, -.3], [.55, -.3], [-.55, .3], [.55, .3]].forEach(([dx, dz]) => box(.075, .48, .075, darkTimber, .55 + dx, .48, 1.5 + dz));
  rbox(.55, .025, .36, .02, black, .5, .8, 1.5, { cast: false });
  sphere(.085, ceramic, .31, .875, 1.46, { sy: .82, seg: 12 });
  cyl(.035, .03, .055, 10, white, .55, .855, 1.42);
  cyl(.035, .03, .055, 10, white, .68, .855, 1.55);
  cyl(.035, .03, .055, 10, white, .42, .855, 1.6);
  rbox(.58, .085, .58, .04, indigo, .55, .275, 2.28);
  rbox(.58, .085, .58, .04, ochre, .55, .275, .74);
  rbox(.58, .085, .58, .04, rust, -.18, .275, 1.5);
  rbox(.58, .085, .58, .04, indigo, 1.32, .275, 1.5);
  /* two-door fridge, small window and kitchen pendant */
  box(.64, 1.53, .62, white, 2.58, 1.0, 2.53);
  box(.64, .71, .04, white, 2.58, 1.43, 2.205, { cast: false });
  box(.64, .78, .04, white, 2.58, .615, 2.205, { cast: false });
  box(.64, .012, .012, black, 2.58, 1.075, 2.18, { cast: false });
  rbox(.035, .32, .035, .012, metal, 2.42, 1.4, 2.168, { cast: false });
  rbox(.035, .32, .035, .012, metal, 2.74, .92, 2.168, { cast: false });
  plane(1.05, .82, shojiMat, -1.35, 1.82, 2.925, { ry: PI });
  box(1.2, .07, .07, darkTimber, -1.35, 1.38, 2.92);
  box(1.2, .07, .07, darkTimber, -1.35, 2.27, 2.92);
  box(.07, .86, .07, darkTimber, -1.91, 1.82, 2.92);
  box(.07, .86, .07, darkTimber, -.79, 1.82, 2.92);
  cyl(.012, .012, .74, 6, iron, .55, 2.37, 1.5);
  cyl(.11, .25, .22, 16, mat("#f0e3c4", { map: textures.plaster({ photo: "paper", base: "#f0e3c4", rx: 1, ry: 1 }), roughness: .78, emissive: "#ffe1ae", emissiveIntensity: .35, side: "double" }), .55, 2.03, 1.5);
  sphere(.055, basic("#fff2d0"), .55, 1.91, 1.5, { seg: 10, cast: false });
  const kitchenLamp = light.point("#ffe0b0", .82, .55, 1.9, 1.5, { distance: 7.5, decay: 1.4 });

  /* ---------- tatami room (zashiki) ---------- */
  rbox(1.3, .075, .85, .035, darkTimber, 2.45, .55, -1.66);
  [[-.52, -.3], [.52, -.3], [-.52, .3], [.52, .3]].forEach(([dx, dz]) => box(.07, .29, .07, darkTimber, 2.45 + dx, .375, -1.66 + dz));
  rbox(.48, .025, .34, .018, black, 2.42, .602, -1.66, { cast: false });
  sphere(.075, ceramic, 2.27, .665, -1.66, { sy: .82, seg: 12 });
  cyl(.032, .028, .05, 10, white, 2.48, .65, -1.72);
  cyl(.032, .028, .05, 10, white, 2.58, .65, -1.6);
  rbox(.6, .085, .6, .04, indigo, 2.45, .279, -1.0);
  rbox(.6, .085, .6, .04, ochre, 2.45, .279, -2.3);
  /* tokonoma alcove on the east wall */
  box(.52, .15, 1.42, darkTimber, 4.7, .315, -2.25);
  box(.13, 2.24, .13, darkTimber, 4.72, 1.36, -2.96);
  box(.13, 2.24, .13, darkTimber, 4.72, 1.36, -1.54);
  box(.13, .13, 1.55, darkTimber, 4.72, 2.43, -2.25);
  plane(.52, 1.12, scrollMat, 4.91, 1.72, -2.25, { ry: -PI / 2 });
  cyl(.022, .022, .6, 6, darkTimber, 4.9, 2.31, -2.25, { rx: PI / 2, cast: false });
  cyl(.022, .022, .6, 6, darkTimber, 4.9, 1.13, -2.25, { rx: PI / 2, cast: false });
  cyl(.1, .14, .34, 12, ceramic, 4.68, .56, -2.58);
  cyl(.016, .022, .7, 6, darkTimber, 4.66, 1.03, -2.58, { rz: .22 });
  sphere(.11, shrubA, 4.58, 1.33, -2.56, { sx: 1.1, sy: .65, sz: .8, seg: 9, cast: false });
  sphere(.08, shrubB, 4.78, 1.16, -2.62, { sx: 1.1, sy: .6, sz: .8, seg: 8, cast: false });
  sphere(.045, mat("#c7694a", { roughness: .8 }), 4.66, 1.42, -2.58, { seg: 8, cast: false });
  /* shoji screens on the north wall */
  [1.18, 2.12, 3.06].forEach(x => {
    plane(.88, 1.84, shojiMat, x, 1.46, -3.32);
    box(.96, .07, .08, darkTimber, x, .52, -3.31);
    box(.96, .07, .08, darkTimber, x, 2.4, -3.31);
    box(.06, 1.9, .08, darkTimber, x - .45, 1.46, -3.31);
    box(.06, 1.9, .08, darkTimber, x + .45, 1.46, -3.31);
  });
  box(3.1, .28, .06, darkTimber, 2.12, .37, -3.31, { cast: false });
  /* tansu chest on the south wall and fusuma panels */
  box(1.25, .86, .42, midTimber, 3.52, .67, -.55);
  [0, 1].forEach(r => [0, 1].forEach(k => {
    box(.55, .34, .035, darkTimber, 3.2 + k * .62, .49 + r * .4, -.33, { cast: false });
    box(.07, .035, .03, metal, 3.2 + k * .62, .49 + r * .4, -.3, { cast: false });
  }));
  cyl(.1, .13, .2, 12, ceramic, 3.52, 1.2, -.55);
  box(.055, 1.95, .88, fusumaMat, .64, 1.21, -2.68);
  box(1.05, 1.98, .055, fusumaMat, 2.96, 1.22, -.27);
  /* washi pendant over the tatami room */
  cyl(.012, .012, .56, 6, iron, 2.7, 2.45, -1.8);
  cyl(.16, .33, .26, 16, mat("#f0e3c4", { map: textures.plaster({ photo: "paper", base: "#f0e3c4", rx: 1, ry: 1 }), roughness: .78, emissive: "#ffe1ae", emissiveIntensity: .35, side: "double" }), 2.7, 2.08, -1.8);
  sphere(.055, basic("#fff2d0"), 2.7, 1.94, -1.8, { seg: 10, cast: false });
  const tatamiLamp = light.point("#ffe0b4", .86, 2.7, 1.98, -1.8, { distance: 7.5, decay: 1.4 });

  /* ---------- bath and utility room ---------- */
  box(.04, 1.5, 1.55, bathTile, 4.9, 1.0, .6, { cast: false });
  box(.04, 1.2, 1.5, bathTile, 3.08, .86, .6, { cast: false });
  box(1.24, .1, .82, white, 4.28, .3, .85);
  box(1.24, .58, .08, white, 4.28, .64, .46);
  box(1.24, .58, .08, white, 4.28, .64, 1.24);
  box(.08, .58, .8, white, 3.67, .64, .85);
  box(.08, .58, .8, white, 4.89, .64, .85);
  const bathWaterMat = mat("#7fa8a6", { transparent: true, opacity: .8, roughness: .18, metalness: .18, depthWrite: false });
  const bathWater = plane(1.08, .66, bathWaterMat, 4.28, .82, .85, { rx: -PI / 2, cast: false });
  box(.42, .24, .3, midTimber, 3.42, .36, .85);
  cyl(.16, .13, .22, 12, midTimber, 3.42, .35, .4);
  cyl(.018, .022, .22, 6, metal, 4.86, 1.12, .85, { rz: PI / 2 });
  plane(.72, .56, frostedMat, 4.92, 1.86, .3, { ry: -PI / 2 });
  box(.055, 1.93, .68, darkTimber, 3.0, 1.2, 1.02);
  box(.03, 1.72, .54, frostedMat, 3.02, 1.22, 1.02, { cast: false });
  box(.58, .04, 1.3, midTimber, 4.68, 1.42, .6, { cast: false });
  box(.04, .52, .46, white, 4.65, 1.2, .55, { cast: false });
  const bathLamp = light.point("#fff0d8", .55, 4.0, 2.15, .6, { distance: 5.5, decay: 1.45 });
  /* utility room: washing machine, shelves and basket */
  box(.68, .92, .68, white, 4.5, .70, 2.55);
  cyl(.23, .23, .05, 16, mat("#8ba3ad", { roughness: .2, transparent: true, opacity: .75, depthWrite: false }), 4.14, .75, 2.55, { rz: PI / 2 });
  rbox(.5, .022, .36, .012, mat("#e8e2d2", { map: textures.fabric({ photo: "linen", base: "#e8e2d2", dark: "#c3bca9", light: "#f5f1e4", rx: 2, ry: 2 }), roughness: .95 }), 3.36, .262, 1.18, { cast: false });
  rbox(.3, .07, .26, .02, mat("#e8e2d2", { map: textures.fabric({ photo: "linen", base: "#e8e2d2", dark: "#c3bca9", light: "#f5f1e4", rx: 2, ry: 2 }), roughness: .95 }), 4.72, 1.475, 1.05, { cast: false });
  cyl(.165, .165, .065, 16, darkTimber, 4.12, .76, 2.55, { rz: PI / 2, cast: false });
  box(.92, .05, .48, midTimber, 4.54, 1.55, 2.12, { cast: false });
  box(.92, .05, .48, midTimber, 4.54, 1.98, 2.12, { cast: false });
  [[4.28, 1.66, .18, white], [4.62, 1.66, .2, indigo], [4.48, 2.09, .17, straw], [4.8, 2.09, .16, white]].forEach(([x, y, r, m]) => cyl(r, r, .26, 10, m, x, y + .08, 2.12, { cast: false }));
  cyl(.24, .2, .32, 12, straw, 3.55, .4, 2.2, { cast: false });
  rbox(.46, .5, .36, .05, straw, 3.6, .48, 2.76, { cast: false });
  box(.5, .7, .28, white, 4.7, 1.9, 2.86, { cast: false });

  /* ---------- small garden details and engawa props ---------- */
  cyl(.26, .24, .05, 14, darkTimber, .3, .223, 3.55, { cast: false });
  sphere(.075, ceramic, .28, .3, 3.55, { sy: .85, seg: 12, cast: false });
  cyl(.035, .03, .055, 10, white, .5, .29, 3.62, { cast: false });
  cyl(.035, .03, .055, 10, white, .05, .29, 3.5, { cast: false });
  box(.46, .07, .3, midTimber, 2.9, .27, 3.52);
  [-.92, -.72].forEach((x, i) => box(.11, .04, .24, straw, x, .24, 3.54 + i * .03, { ry: i ? .1 : -.08, cast: false }));
  shrub(4.95, 3.55, .34, shrubB);
  /* tsukubai basin with bamboo spout, garden rocks and gate stepping stone */
  cyl(.2, .27, .3, 10, stoneMat, 3.25, .15, 5.75, { cast: false });
  cyl(.14, .14, .02, 10, iron, 3.25, .305, 5.75, { cast: false });
  cyl(.022, .026, .52, 6, midTimber, 3.12, .48, 5.48, { rz: 1.15, cast: false });
  box(1.0, .07, .52, stepStone, -3.55, .03, 10.12, { ry: .05, cast: false });
  [[3.6, 4.6, .26], [-1.8, 5.25, .3]].forEach(([x, z, r]) => sphere(r, stoneMat, x, r * .5, z, { sy: .58, seg: 9, cast: false }));
  /* backyard fence and a few garden stones */
  box(7.6, .55, .05, midTimber, 1.2, .28, -6.2, { cast: false });
  [[-1.2, 5.9, .38], [-.4, 6.25, .3], [2.4, 4.55, .34], [4.8, 4.75, .28]].forEach(([x, z, r]) => sphere(r, stoneMat, x, r * .5, z, { sy: .58, seg: 9, cast: false }));

  /* ---------- interior lights, fire glow and gentle animation ---------- */
  const fireLight = light.point("#ff9955", 1.22, hearth.x, .86, hearth.z, { distance: 6.5, decay: 1.5 });
  const steam = [];
  for (let i = 0; i < 4; i++) {
    const sp = sphere(.09, basic("#f6f1e8", { transparent: true, opacity: .09, depthWrite: false }), hearth.x + .02, 1.08 + i * .16, hearth.z, { seg: 8, cast: false, receive: false });
    steam.push(sp);
  }
  ctx.onFrame(now => {
    if (reduce) { return; }
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const k = i * 2.1;
      flames[i].scale.y = 1 + Math.sin(t * 8.1 + k) * .18;
      flames[i].scale.x = flames[i].scale.z = 1 + Math.sin(t * 6.4 + k) * .08;
    }
    for (let i = 0; i < steam.length; i++) {
      const p = ((t * .16 + i / steam.length) % 1 + 1) % 1;
      steam[i].position.y = 1.05 + p * .72;
      steam[i].position.x = hearth.x + Math.sin(t * .8 + i * 1.9) * .07;
      steam[i].position.z = hearth.z + Math.cos(t * .65 + i * 1.3) * .06;
      steam[i].scale.setScalar(.6 + p * .7);
      steam[i].material.opacity = Math.sin(p * PI) * .1;
    }
    windChime.rotation.z = Math.sin(t * .85) * .06;
    bathWater.position.y = .82 + Math.sin(t * 1.2) * .006;
  });

  return {
    fov: 60,
    exposure: 1.0,
    shots: [
      {
        key: "Arrival", title: "A thatched farmhouse in the Tono hills",
        text: "This farmhouse sits behind a low stone wall, with a thick thatched roof, garden path and storehouse beside the yard.",
        eye: V(-8.0, 2.0, 10.4), look: V(-0.2, 2.5, 0.4), hold: 3.4
      },
      {
        key: "Doma", title: "The doma: earth floor and everyday tools",
        text: "The earth-floored entry holds firewood, baskets, hanging tools and a clay kamado stove beside the old sliding timber door.",
        eye: V(-3.2, 1.72, 1.55), look: V(-4.35, 0.9, -2.1), hold: 3.0, travel: 5.2,
        via: [V(-5.0, 1.85, 6.6), V(-3.75, 1.75, 3.35)]
      },
      {
        key: "Irori", title: "A sunken irori at the centre",
        text: "A square irori sits in the timber floor with an iron kettle hanging above the embers and cushions set around the hearth.",
        eye: V(0.12, 1.72, -2.65), look: V(-1.15, 0.72, -1.15), hold: 3.1, travel: 4.4,
        via: [V(-3.5, 1.72, -1.35), V(-2.15, 1.72, -1.35)]
      },
      {
        key: "Kitchen", title: "Kitchen renewed behind the old frame",
        text: "The renovation adds a compact counter, sink and cooktop, with a low dining table under a washi pendant lamp.",
        eye: V(0.85, 1.7, 2.62), look: V(-1.2, 0.95, 1.05), hold: 3.0, travel: 4.6,
        via: [V(-0.65, 1.72, 0.2), V(0.1, 1.72, 0.9), V(0.85, 1.7, 2.3)]
      },
      {
        key: "Tatami", title: "Tatami room with shoji and an alcove",
        text: "Paper shoji soften the light in the tatami room, where a low table sits beside an alcove with a scroll and flower arrangement.",
        eye: V(1.25, 1.75, -0.78), look: V(3.35, 1.05, -2.25), hold: 3.1, travel: 5.2,
        via: [V(1.75, 1.72, 2.0), V(1.9, 1.74, 0.3), V(1.9, 1.76, -0.45), V(1.45, 1.76, -0.9)]
      },
      {
        key: "Garden", title: "Garden path, engawa and storehouse",
        text: "The stepping-stone path returns past the engawa to the plastered storehouse, shrubs and cedars around the garden.",
        eye: V(-4.2, 1.74, 8.3), look: V(2.5, 1.45, 2.6), hold: 3.4, travel: 5.2,
        via: [V(1.85, 1.76, -1.2), V(1.65, 1.74, 1.4), V(1.55, 1.74, 3.1), V(1.0, 1.74, 4.9), V(-1.2, 1.74, 6.6)]
      }
    ]
  };
};
