/* Isa, Kagoshima — invented mountain farmhouse above the Kagoshima basin (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["isa"] = function (ctx) {
  const { V, T, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const PI = Math.PI;

  /* ---------- sky, Kagoshima basin hills and light ---------- */
  sky("#86b1d1", "#cddfe2", "#e9e1cd", { fog: "#dce3dc", fogNear: 36, fogFar: 150 });
  light.hemi("#d8e7f0", "#5e5b43", 0.54);
  light.dir("#ffe2b0", 2.05, -9.5, 13.5, 10, { tx: 0, ty: 1, tz: 0, size: 17, map: 1024 });
  const hillMat = mat("#6f8660", { map: textures.grass({ photo: "grass", base: "#6f8660", dark: "#4f6644", light: "#8aa07a", rx: 6, ry: 4, seed: 71 }), roughness: .97 });
  const hillMat2 = mat("#587257", { map: textures.grass({ photo: "grass", base: "#587257", dark: "#3d543c", light: "#738c6e", rx: 6, ry: 4, seed: 73 }), roughness: .97 });
  const hillMat3 = mat("#7d9173", { map: textures.grass({ photo: "grass", base: "#7d9173", dark: "#5c7054", light: "#98ab8c", rx: 6, ry: 4, seed: 75 }), roughness: .97 });
  sphere(30, hillMat, -24, 2, -46, { sx: 1.5, sy: .32, sz: .9, seg: 16, cast: false, receive: false });
  sphere(24, hillMat2, 14, 1, -40, { sx: 1.55, sy: .35, sz: .9, seg: 16, cast: false, receive: false });
  sphere(34, hillMat3, 36, 3, -58, { sx: 1.3, sy: .42, sz: .9, seg: 16, cast: false, receive: false });
  sphere(28, hillMat2, -46, 2, -56, { sx: 1.3, sy: .4, sz: .9, seg: 16, cast: false, receive: false });
  sphere(17, hillMat3, -24, .5, -27, { sx: 1.4, sy: .33, sz: .85, seg: 14, cast: false, receive: false });
  sphere(16, hillMat, 25, .2, -25, { sx: 1.45, sy: .36, sz: .85, seg: 14, cast: false, receive: false });

  /* ---------- shared materials and procedural textures ---------- */
  const extPlaster = mat("#eadfc8", { map: textures.plaster({ base: "#e7dcc5", rx: 3, ry: 2, seed: 3 }), roughness: .93 });
  const intPlaster = mat("#ebe1cc", { map: textures.plaster({ base: "#e8dcc5", rx: 2, ry: 1, seed: 5 }), roughness: .94 });
  const gablePlaster = mat("#e5d8c0", { map: textures.plaster({ base: "#e2d5bc", rx: 2, ry: 2, seed: 9 }), roughness: .93 });
  const darkWood = mat("#4c3526", { map: textures.wood({ photo: "wood", base: "#4c3526", dark: "#2d2017", light: "#6c4f38", planks: 4, rx: 2, ry: 1, seed: 11 }), roughness: .82 });
  const midWood = mat("#7f5a3b", { map: textures.wood({ photo: "wood", base: "#7f5a3b", dark: "#5d412a", light: "#9c7650", planks: 5, rx: 2, ry: 1, seed: 13 }), roughness: .78 });
  const floorWood = mat("#8b6040", { map: textures.wood({ photo: "oakfloor", base: "#8b6040", dark: "#68452e", light: "#aa7c55", planks: 8, rx: 4, ry: 3, seed: 7 }), roughness: .68 });
  const ceilingWood = mat("#775437", { map: textures.wood({ photo: "plank", base: "#775437", dark: "#563b26", light: "#936b49", planks: 7, rx: 4, ry: 2, seed: 17 }), roughness: .86 });
  const engawaWood = mat("#a07650", { map: textures.wood({ photo: "oakfloor", base: "#a07650", dark: "#7c5a3b", light: "#bc936a", planks: 8, rx: 3, ry: 1, seed: 19 }), roughness: .74 });
  const thatchMat = mat("#ffffff", { map: textures.thatch({ base: "#9c7d4d", dark: "#6e5734", light: "#c2a267", rx: 5, ry: 3, seed: 23 }), roughness: .97 });
  const ridgeMat = mat("#ffffff", { map: textures.thatch({ base: "#6f5b3a", dark: "#4b3b26", light: "#8c744b", rx: 2, ry: 1, seed: 25 }), roughness: .95 });
  const stoneMat = mat("#8f8a7d", { map: textures.stone({ base: "#8f8a7d", dark: "#615e55", light: "#b1ac9d", rx: 3, ry: 2, seed: 31 }), roughness: .95 });
  const grassMat = mat("#6d8348", { map: textures.grass({ base: "#6d8348", dark: "#4c6534", light: "#8ea561", rx: 28, ry: 24, seed: 37 }), roughness: .98 });
  const gravelMat = mat("#b9b0a0", { map: textures.gravel({ base: "#b9b0a0", dark: "#938b7c", light: "#d5cec0", rx: 5, ry: 4, seed: 41 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b8b385", dark: "#837d54", rx: 3, ry: 2 }), roughness: .96 });
  const shojiMat = mat("#fffdf5", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6efdf", frame: "#5c4130" }), emissive: "#fff0d2", emissiveIntensity: .28, roughness: .9, side: "double" });
  const glassMat = basic("#d5e5e9", { transparent: true, opacity: .18, side: "double", depthWrite: false });
  const ironMat = mat("#2c2d2e", { map: textures.stone({ photo: "metal", base: "#2c2d2e", dark: "#1b1c1d", light: "#45474a", rx: 2, ry: 2, seed: 61 }), roughness: .48, metalness: .55 });
  const stainless = mat("#a9b0b3", { map: textures.stone({ photo: "metal", base: "#a9b0b3", dark: "#7f878a", light: "#d0d6d8", rx: 2, ry: 1, seed: 63 }), roughness: .32, metalness: .65 });
  const whiteMat = mat("#f0ede6", { map: textures.plaster({ photo: "plaster", base: "#f0ede6", rx: 1, ry: 1, seed: 65 }), roughness: .55 });
  const darkMat = mat("#303234", { map: textures.stone({ photo: "metal", base: "#303234", dark: "#1e2022", light: "#4a4d50", rx: 2, ry: 2, seed: 67 }), roughness: .62, metalness: .35 });
  const counterMat = mat("#d7d0c1", { map: textures.stone({ photo: "stonefloor", base: "#d7d0c1", dark: "#b3ac9d", light: "#ece6d8", rx: 2, ry: 1, seed: 69 }), roughness: .52 });
  const cabinetMat = mat("#9a7350", { map: textures.wood({ photo: "wood", base: "#9a7350", dark: "#7a5838", light: "#b58c65", planks: 5, rx: 2, ry: 1, seed: 59 }), roughness: .74 });
  const ashMat = mat("#8a8780", { map: textures.gravel({ photo: "ash", base: "#8a8780", dark: "#66635d", light: "#aaa79f", rx: 2, ry: 2, seed: 71 }), roughness: .97 });
  const emberMat = mat("#b9421b", { roughness: .7, emissive: "#ff5a1a", emissiveIntensity: 1.5 });
  const indigo = mat("#3b4a63", { map: textures.fabric({ base: "#3b4a63", dark: "#263247", light: "#556883", rx: 2, ry: 2 }), roughness: .93 });
  const rust = mat("#a6633d", { map: textures.fabric({ base: "#a6633d", dark: "#7e4628", light: "#c17e56", rx: 2, ry: 2 }), roughness: .93 });
  const cedarTub = mat("#c89a69", { map: textures.wood({ photo: "plank", base: "#c89a69", dark: "#a2794f", light: "#dcb487", planks: 9, rx: 1, ry: 1, seed: 53 }), roughness: .62 });
  const waterMat = mat("#6fa3a0", { map: textures.water({ rx: 1, ry: 1, base: "#4f7f7c", light: "#9cc4c0", dark: "#355e5c" }), roughness: .12, metalness: .2, transparent: true, opacity: .88, depthWrite: false });
  const ceramic = mat("#3b4a44", { roughness: .35 });
  const ceramicLight = mat("#d9d0bd", { map: textures.plaster({ photo: "plaster", base: "#d9d0bd", rx: 1, ry: 1, seed: 73 }), roughness: .4 });
  const branchMat = mat("#4a3b2c", { map: textures.wood({ photo: "bark", base: "#4a3b2c", dark: "#2e241b", light: "#6a5642", rx: 1, ry: 2, seed: 75 }), roughness: .9 });
  const leafMat = mat("#4d6b3e", { map: textures.grass({ photo: "leaves", base: "#4d6b3e", dark: "#344c2a", light: "#6a8a58", rx: 2, ry: 2, seed: 77 }), roughness: .95 });
  const leafMat2 = mat("#5f7d49", { map: textures.grass({ photo: "leaves", base: "#5f7d49", dark: "#435c32", light: "#7d9c64", rx: 2, ry: 2, seed: 79 }), roughness: .95 });
  const flowerMat = mat("#bf7a86", { roughness: .9 });
  const soilMat = mat("#5a4734", { map: textures.gravel({ photo: "doma", base: "#5a4734", dark: "#3e3024", light: "#75604a", rx: 2, ry: 2, seed: 83 }), roughness: .98 });
  const barkMat = mat("#5a4431", { map: textures.wood({ photo: "bark", base: "#5a4431", dark: "#3a2b1e", light: "#7a5e44", rx: 2, ry: 2, seed: 85 }), roughness: .93 });
  const kitchenTile = mat("#ffffff", { map: textures.stone({ photo: "walltile", base: "#efeade", dark: "#cbc4b4", light: "#faf6ec", rx: 3, ry: 1, seed: 87 }), roughness: .5 });
  const bathTile = mat("#f3efe4", { map: textures.stone({ photo: "walltile", base: "#f3efe4", dark: "#c7beaa", light: "#fbf8f0", rx: 2, ry: 2, seed: 89 }), roughness: .48 });
  const bathFloor = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#cfc7b7", dark: "#a89e8d", light: "#e6dfd0", rx: 3, ry: 3, seed: 91 }), roughness: .72 });
  const scrollTex = tex(96, 192, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#f4eddc"); bg.addColorStop(.5, "#ece2cc"); bg.addColorStop(1, "#e2d6bd");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = i % 2 ? "rgba(255,252,240,.16)" : "rgba(120,104,80,.07)"; g.lineWidth = .6; const x = (i * 37) % w, y = (i * 53) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 + (i % 5), y + 2); g.stroke(); }
    const mist = g.createLinearGradient(0, 60, 0, 150); mist.addColorStop(0, "rgba(255,250,236,0)"); mist.addColorStop(.5, "rgba(255,250,236,.5)"); mist.addColorStop(1, "rgba(255,250,236,0)"); g.fillStyle = mist; g.fillRect(0, 60, w, 90);
    g.fillStyle = "rgba(96,112,92,.55)"; g.beginPath(); g.moveTo(4, 150); g.quadraticCurveTo(24, 96, 40, 118); g.quadraticCurveTo(58, 84, 92, 140); g.lineTo(92, 160); g.lineTo(4, 160); g.closePath(); g.fill();
    g.fillStyle = "rgba(52,62,50,.62)"; g.beginPath(); g.moveTo(10, 160); g.quadraticCurveTo(30, 124, 48, 138); g.quadraticCurveTo(66, 112, 88, 152); g.lineTo(88, 168); g.lineTo(10, 168); g.closePath(); g.fill();
    g.fillStyle = "rgba(40,44,36,.5)"; g.beginPath(); g.moveTo(0, 168); g.lineTo(w, 160); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.fillStyle = "#b04a38"; g.fillRect(w - 18, 22, 8, 8);
    g.strokeStyle = "rgba(70,58,42,.55)"; g.lineWidth = 1; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = "#6d5c42"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8);
  }, { wrap: false });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" });

  /* ---------- ground, cedars, garden and lane ---------- */
  plane(130, 130, grassMat, 0, -.2, -8, { rx: -PI / 2 });
  const cedarMats = [
    mat("#3f6446", { map: textures.grass({ photo: "leaves", base: "#3f6446", dark: "#2a4732", light: "#5a8060", rx: 2, ry: 2, seed: 93 }), roughness: .96 }),
    mat("#4a7350", { map: textures.grass({ photo: "leaves", base: "#4a7350", dark: "#33543a", light: "#66906c", rx: 2, ry: 2, seed: 95 }), roughness: .96 }),
    mat("#38593f", { map: textures.grass({ photo: "leaves", base: "#38593f", dark: "#243d2a", light: "#507a58", rx: 2, ry: 2, seed: 97 }), roughness: .96 })
  ];
  function cedar(x, z, h, tone, far) {
    cyl(.10, .16, h * .4, 7, barkMat, x, h * .2 - .18, z, { cast: !far, receive: !far });
    cyl(.16, .24, h * .05, 7, barkMat, x, h * .025 - .18, z, { cast: !far, receive: false });
    const r = h * .17, m = cedarMats[tone % 3];
    for (let k = 0; k < 4; k++) {
      const rr = r * (1 - k * .2), ch = h * (.28 - k * .03), yy = h * (.38 + k * .155) - .14;
      cyl(0, rr, ch, 9, m, x, yy, z, { cast: !far, receive: false });
    }
    cyl(0, r * .28, h * .14, 8, m, x, h * .94 - .14, z, { cast: false, receive: false });
  }
  [[-10.6, -6.6, 9.2, 0, false], [-7.2, -9.2, 7.8, 1, false], [-3.2, -8.4, 8.8, 2, false],
   [1.8, -8.8, 7.6, 0, false], [6.2, -7.5, 8.9, 1, false], [10.4, -5.2, 7.2, 2, false],
   [-11.8, 2.2, 6.8, 1, false], [11.9, 4.9, 7.6, 0, false], [-9.6, 10.6, 6.4, 2, false],
   [10.9, 12.4, 8.0, 1, false], [-5.8, -14.5, 10.6, 0, true], [4.6, -15.2, 10.2, 2, true],
   [12.4, -11.4, 9.6, 1, true], [-12.2, -10.4, 9.2, 0, true], [2.2, -18.5, 11.4, 1, true]
  ].forEach(t => cedar(t[0], t[1], t[2], t[3], t[4]));

  /* garden maple, stone lantern, gravel path and gate wall */
  cyl(.13, .19, 2.0, 8, barkMat, -6.4, .8, 5.6);
  const leafMat3 = mat("#75864a", { map: textures.grass({ photo: "leaves", base: "#75864a", dark: "#55683a", light: "#93a566", rx: 2, ry: 2, seed: 99 }), roughness: .95 });
  [[.85, 2.9, 5.7, 1], [.62, 2.6, 6.2, 0], [.66, 2.55, 5.1, 2], [.55, 3.25, 5.55, 1]].forEach(t => sphere(t[0], [leafMat, leafMat2, leafMat3][t[3] % 3], -6.4 + (t[3] - 1) * .28, t[1], t[2], { sy: .72, seg: 9, cast: false }));
  const lanternX = -4.5, lanternZ = 6.5;
  box(.55, .18, .55, stoneMat, lanternX, -.11, lanternZ);
  box(.2, .78, .2, stoneMat, lanternX, .36, lanternZ);
  box(.42, .08, .42, stoneMat, lanternX, .79, lanternZ);
  box(.3, .05, .3, basic("#ffe2a8"), lanternX, .855, lanternZ, { cast: false });
  [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]].forEach(([dx, dz]) => box(.055, .26, .055, stoneMat, lanternX + dx, .99, lanternZ + dz));
  box(.56, .1, .56, stoneMat, lanternX, 1.17, lanternZ);
  sphere(.09, stoneMat, lanternX, 1.27, lanternZ, { seg: 8, cast: false });
  const rockMat = mat("#6b6f5e", { map: textures.gravel({ photo: "mossyrock", base: "#6b6f5e", dark: "#4c5044", light: "#8a8f7c", rx: 2, ry: 2, seed: 113 }), roughness: .95 });
  [[-5.2, 6.0, .28], [-3.6, 6.9, .22], [.9, 6.4, .3], [4.2, 6.2, .24], [-6.9, 4.6, .2]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .55 - .18, z, { sy: .7, seg: 9, cast: false }));
  plane(1.55, 6.2, gravelMat, -1.4, -.193, 7.5, { rx: -PI / 2 });
  [[-.95, 4.95], [-1.5, 5.85], [-1.15, 6.8], [-1.65, 7.75], [-1.2, 8.7], [-1.6, 9.65], [-1.25, 10.55]].forEach(([x, z], i) => cyl(.36 + (i % 2) * .04, .38, .07, 10, stoneMat, x, -.16, z, { cast: false }));
  box(7.6, .58, .36, stoneMat, -6.55, .09, 11.85, { cast: false });
  box(10.5, .58, .36, stoneMat, 5.1, .09, 11.85, { cast: false });
  const wallCap = mat("#aaa496", { map: textures.stone({ photo: "stonefloor", base: "#aaa496", dark: "#888274", light: "#c9c3b4", rx: 2, ry: 1, seed: 101 }), roughness: .9 });
  box(7.7, .09, .46, wallCap, -6.55, .4, 11.85, { cast: false });
  box(10.6, .09, .46, wallCap, 5.1, .4, 11.85, { cast: false });
  [-2.55, -.25].forEach(x => {
    box(.42, 1.6, .42, stoneMat, x, .62, 11.85);
    box(.52, .1, .52, wallCap, x, 1.45, 11.85);
    box(.3, .12, .3, stoneMat, x, 1.54, 11.85);
  });
  [[-5.6, 5.0, .48, 0], [-3.8, 4.85, .36, 1], [2.3, 4.9, .44, 0], [3.9, 5.2, .5, 1],
   [-4.95, 5.55, .34, 2], [-6.7, 7.6, .58, 0], [-5.9, 8.4, .4, 1], [0.6, 5.9, .5, 2],
   [-3.5, 7.2, .38, 0], [5.7, 6.9, .56, 1], [4.9, 4.85, .34, 2]
  ].forEach(([x, z, r, t], i) => sphere(r, [leafMat, leafMat2, leafMat3][t], x, r * .62 - .16, z, { sy: .78, seg: 9, cast: false }));
  [[-4.05, 4.7, .1], [-5.1, 5.35, .09], [-6.15, 7.25, .12], [0.2, 5.65, .1], [5.2, 6.65, .11], [3.55, 5.15, .09]].forEach(([x, z, r], i) => {
    for (let k = 0; k < 5; k++) sphere(r * .55, i % 2 ? flowerMat : mat("#d6c2b8", { roughness: .9 }), x + Math.cos(k * 1.35) * r * 1.1, .17 + (k % 3) * .09, z + Math.sin(k * 1.35) * r * 1.1, { seg: 6, cast: false });
  });

  /* firewood stack by the right wall */
  for (let row = 0; row < 4; row++) for (let k = 0; k < 5; k++) {
    cyl(.09, .09, 1.3, 8, barkMat, 6.02 + k * .18, -.11 + row * .16, 1.15 + (row % 2) * .05, { rx: PI / 2, cast: false });
  }
  box(.08, 1.05, .08, darkWood, 5.88, .32, .38);
  box(.08, 1.05, .08, darkWood, 5.88, .32, 1.92);
  box(.9, .06, 1.8, midWood, 6.15, .75, 1.15, { rz: -.06 });

  /* ---------- house shell: floor, walls, thatch roof, engawa ---------- */
  box(10.9, .3, 7.0, stoneMat, 0, -.19, 0, { receive: true });
  box(10.36, .14, 6.56, floorWood, 0, -.07, 0, { receive: true });
  box(10.3, .08, 6.5, ceilingWood, 0, 2.65, 0);
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* side walls and exterior beams */
  box(.16, 2.7, 6.56, extPlaster, -5.18, 1.35, 0);
  box(.16, 2.7, 6.56, extPlaster, 5.18, 1.35, 0);
  box(.32, .2, 6.7, darkWood, -5.2, 2.62, 0);
  box(.32, .2, 6.7, darkWood, 5.2, 2.62, 0);
  [[-5.2, -3.24], [-5.2, 3.22], [5.2, -3.24], [5.2, 3.22]].forEach(([x, z]) => box(.24, 2.7, .24, darkWood, x, 1.35, z));

  /* back wall, with real openings for the shoji screen and kitchen window */
  wallX(-5.26, -4.55, -3.2, 0, 2.7, .16, extPlaster);
  wallX(-4.55, -1.75, -3.2, 0, .46, .16, extPlaster);
  wallX(-4.55, -1.75, -3.2, 2.34, 2.7, .16, extPlaster);
  wallX(-1.75, 1.9, -3.2, 0, 2.7, .16, extPlaster);
  wallX(1.9, 4.15, -3.2, 0, 1.05, .16, extPlaster);
  wallX(1.9, 4.15, -3.2, 2.1, 2.7, .16, extPlaster);
  wallX(4.15, 5.26, -3.2, 0, 2.7, .16, extPlaster);
  box(.1, 1.98, .4, darkWood, -4.58, 1.4, -3.12);
  box(.1, 1.98, .4, darkWood, -1.72, 1.4, -3.12);
  box(.1, 1.98, .4, darkWood, -3.15, 1.4, -3.12);
  plane(1.34, 1.84, shojiMat, -3.86, 1.4, -3.08);
  plane(1.34, 1.84, shojiMat, -2.44, 1.4, -3.08);
  box(2.86, .1, .14, darkWood, -3.15, 2.37, -3.08);
  box(2.86, .1, .14, darkWood, -3.15, .43, -3.08);

  /* front wall, wide sliding doors to the engawa and the entry door */
  wallX(-5.26, -3.6, 3.2, 0, 2.7, .16, extPlaster);
  wallX(-3.6, .4, 3.2, 2.25, 2.7, .16, extPlaster);
  wallX(.4, .65, 3.2, 0, 2.7, .16, extPlaster);
  wallX(.65, 1.85, 3.2, 2.1, 2.7, .16, extPlaster);
  wallX(1.85, 5.26, 3.2, 0, 2.7, .16, extPlaster);
  box(.18, 2.3, .24, darkWood, -3.64, 1.15, 3.25);
  box(.18, 2.3, .24, darkWood, .44, 1.15, 3.25);
  box(.18, 2.3, .24, darkWood, 1.9, 1.15, 3.25);
  box(4.5, .2, .26, darkWood, -1.6, 2.32, 3.25);
  box(10.6, .18, .2, darkWood, 0, 2.59, 3.28);
  function shojiPanel(xc, z, w, h, yc, m) {
    plane(w, h, m || shojiMat, xc, yc, z);
    box(w + .07, .07, .07, darkWood, xc, yc + h / 2 + .03, z + .015);
    box(w + .07, .07, .07, darkWood, xc, yc - h / 2 - .03, z + .015);
    box(.07, h + .12, .07, darkWood, xc - w / 2 - .03, yc, z + .015);
    box(.07, h + .12, .07, darkWood, xc + w / 2 + .03, yc, z + .015);
  }
  shojiPanel(-2.96, 3.12, 1.14, 1.95, 1.1);
  shojiPanel(-.22, 3.12, 1.14, 1.95, 1.1);
  shojiPanel(1.5, 3.12, .64, 2.0, 1.04);
  box(4.5, .08, .18, darkWood, -1.6, .02, 3.28);
  box(1.4, .18, .62, stoneMat, 1.25, -.095, 3.62, { cast: false });
  box(1.1, .1, .44, mat("#7e837f", { map: textures.stone({ photo: "stonefloor", base: "#7e837f", dark: "#5f6360", light: "#9da29e", rx: 2, ry: 1, seed: 103 }), roughness: .82 }), 1.2, -.02, 3.45, { cast: false });

  /* thatch roof: thick front and back slopes, ridge, poles and gable infill */
  const ridgeY = 4.65, halfSpan = 4.35, pitch = Math.atan((ridgeY - (ridgeY - halfSpan * .5)) / halfSpan);
  const slopeLen = Math.hypot(halfSpan, halfSpan * .5) + .42;
  const midY = (ridgeY + (ridgeY - halfSpan * .5)) / 2 + .02;
  box(12.1, .42, slopeLen, thatchMat, 0, midY, halfSpan / 2, { rx: pitch });
  box(12.1, .42, slopeLen, thatchMat, 0, midY, -halfSpan / 2, { rx: -pitch });
  box(12.25, .36, .6, ridgeMat, 0, ridgeY + .12, 0);
  cyl(.05, .05, 12.3, 10, darkWood, 0, ridgeY + .16, .22, { rz: PI / 2, cast: false });
  cyl(.05, .05, 12.3, 10, darkWood, 0, ridgeY + .16, -.22, { rz: PI / 2, cast: false });
  cycRidge();
  function cycRidge() {
    [-4.9, -2.45, 0, 2.45, 4.9].forEach(x => cyl(.032, .032, 1.0, 7, darkWood, x, ridgeY + .26, 0, { rx: PI / 2, cast: false }));
  }
  [-4.75, -2.35, 0.05, 2.4, 4.75].forEach(x => box(.085, .09, 1.75, darkWood, x, 2.5, 3.68, { rx: .42, cast: false }));
  [-4.75, -2.35, 0.05, 2.4, 4.75].forEach(x => box(.085, .09, 1.75, darkWood, x, 2.5, -3.68, { rx: -.42, cast: false }));
  box(12.15, .12, .1, darkWood, 0, 2.28, 4.52, { cast: false });
  box(12.15, .12, .1, darkWood, 0, 2.28, -4.52, { cast: false });
  cyl(.075, .075, 12.2, 8, darkWood, 0, 2.2, 4.6, { rz: PI / 2, cast: false });
  cyl(.05, .05, 2.4, 8, darkWood, 5.98, 1.0, 4.6, { cast: false });
  box(.34, .34, .78, ridgeMat, -6.08, ridgeY + .12, 0, { cast: false });
  box(.34, .34, .78, ridgeMat, 6.08, ridgeY + .12, 0, { cast: false });
  [[-5.12, 2.98, 4.4, .56], [-5.12, 3.52, 3.0, .58], [-5.12, 4.02, 1.72, .5], [-5.12, 4.44, .72, .42]].forEach(([x, y, d, h]) => {
    box(.14, h, d, gablePlaster, x, y, 0);
    box(.14, h, d, gablePlaster, -x, y, 0);
  });
  [[-5.2, 3.05, 4.55], [-5.2, 3.74, 3.0]].forEach(([x, y, d]) => {
    box(.17, .16, d, darkWood, x, y, 0);
    box(.17, .16, d, darkWood, -x, y, 0);
  });
  box(.17, 1.85, .17, darkWood, -5.21, 3.65, 0);
  box(.17, 1.85, .17, darkWood, 5.21, 3.65, 0);
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => box(.12, .1, 1.8, darkWood, sx * 5.22, 3.5, sz * .85, { rx: sz * .72 }));

  /* engawa veranda and eave posts */
  box(5.55, .12, 1.1, engawaWood, -2.05, -.06, 3.85, { receive: true });
  box(5.55, .16, .12, darkWood, -2.05, -.14, 4.4);
  box(.14, 2.42, .14, darkWood, -4.68, 1.16, 4.25);
  box(.14, 2.42, .14, darkWood, .52, 1.16, 4.25);
  box(5.35, .14, .16, darkWood, -2.08, 2.32, 4.25);
  box(1.1, .1, .72, stoneMat, -1.4, -.13, 4.78, { cast: false });
  box(5.55, .06, .3, engawaWood, -2.05, -.13, 4.55, { cast: false });
  box(.26, .1, .26, stoneMat, -4.68, .05, 4.25, { cast: false });
  box(.26, .1, .26, stoneMat, .52, .05, 4.25, { cast: false });
  rbox(.62, .11, .62, .04, rust, -3.1, .06, 3.8, { ry: .15 });
  cyl(.16, .13, .05, 12, midWood, -3.1, .14, 3.8);
  cyl(.045, .045, .07, 10, ceramicLight, -3.24, .2, 3.82);
  cyl(.045, .045, .07, 10, ceramicLight, -2.98, .2, 3.76);
  const swayLeaves = [];
  [[-4.48, 3.72, .2], [.28, 3.74, .17]].forEach(([x, z, r], i) => {
    cyl(r * .8, r * .62, r * 1.5, 12, ceramic, x, r * .75, z);
    const leaf = sphere(r * 1.25, i ? leafMat2 : leafMat, x, r * 2.15, z, { sy: .85, seg: 10 });
    swayLeaves.push({ m: leaf, x, y: r * 2.15, z, ph: i * 1.7 });
  });

  /* ---------- interior: timber beams and posts ---------- */
  [-3.75, -1.4, 1.25, 3.72].forEach(x => box(.16, .2, 6.44, darkWood, x, 2.54, 0));
  box(10.2, .17, .18, darkWood, 0, 2.54, .75);
  box(10.2, .16, .18, darkWood, 0, 2.5, -.52);
  box(.2, 2.6, .2, darkWood, -1.7, 1.3, -.52);
  box(.2, 2.6, .2, darkWood, -1.7, 1.3, .75);

  /* ---------- living room: sunken irori, hanging kettle, tansu ---------- */
  const ix = -2.5, iz = .75;
  rbox(1.62, .09, .16, .02, darkWood, ix, .048, iz - .73);
  rbox(1.62, .09, .16, .02, darkWood, ix, .048, iz + .73);
  rbox(.16, .09, 1.3, .02, darkWood, ix - .73, .048, iz);
  rbox(.16, .09, 1.3, .02, darkWood, ix + .73, .048, iz);
  box(1.3, .04, 1.3, ashMat, ix, .025, iz);
  [-3.62, -3.5, -3.38].forEach((x, i) => cyl(.055, .055, .46, 8, barkMat, x, .06 + (i % 2) * .09, 1.62, { rx: PI / 2, cast: false }));
  for (let k = 0; k < 8; k++) {
    const a = k * PI / 4;
    sphere(.075, stoneMat, ix + Math.cos(a) * .42, .08, iz + Math.sin(a) * .42, { sy: .7, seg: 7, cast: false });
  }
  const embers = [];
  [[-.2, .08, .12], [.16, .09, -.13], [-.06, .1, -.22], [.22, .09, .17], [-.26, .08, -.06]].forEach(([dx, dy, dz], i) => {
    const e = sphere(.065 + (i % 2) * .015, emberMat, ix + dx, dy, iz + dz, { sy: .56, seg: 8, cast: false });
    embers.push(e);
  });
  const flames = [];
  [[0, 0, 0, 0], [-.19, .035, .14, 1.7], [.15, .03, -.15, 3.1]].forEach(([dx, dy, dz, ph], i) => {
    const fm = basic("#ff8b2c", { transparent: true, opacity: .82, depthWrite: false });
    const cm = basic("#ffd57c", { transparent: true, opacity: .9, depthWrite: false });
    const f = cyl(0, .105 - i * .012, .3 - i * .03, 8, fm, ix + dx, .22 + dy, iz + dz, { cast: false, receive: false });
    const c = cyl(0, .055, .19 - i * .02, 7, cm, ix + dx, .17 + dy, iz + dz, { cast: false, receive: false });
    flames.push({ f, c, x: ix + dx, y: .2 + dy, z: iz + dz, ph });
  });
  cyl(.022, .022, 1.5, 8, ironMat, ix, 1.72, iz);
  box(.46, .06, .12, midWood, ix, 1.38, iz);
  box(.26, .05, .16, midWood, ix - .12, 1.38, iz);
  cyl(.014, .014, .16, 6, ironMat, ix, 1.06, iz);
  cyl(.18, .22, .25, 14, ironMat, ix, .86, iz);
  cyl(.12, .15, .05, 14, ironMat, ix, .995, iz);
  sphere(.04, ironMat, ix, 1.035, iz, { seg: 7 });
  cyl(.026, .04, .2, 8, ironMat, ix + .19, .92, iz, { rz: -.82 });
  rbox(.68, .13, .68, .05, indigo, -1.54, .07, .8, { ry: .16 });
  rbox(.68, .13, .68, .05, rust, -3.46, .07, .72, { ry: -.12 });
  rbox(.48, .95, 1.15, .025, midWood, -4.82, .475, 1.62);
  box(.52, .04, 1.19, darkWood, -4.82, .97, 1.62, { cast: false });
  [.24, .52, .8].forEach(y => {
    box(.035, .23, .96, darkWood, -4.565, y, 1.62);
    box(.03, .035, .26, ceramicLight, -4.54, y, 1.62);
  });
  cyl(.09, .12, .28, 10, ceramic, -4.82, 1.09, 1.35);
  cyl(.014, .02, .58, 6, branchMat, -4.84, 1.45, 1.36, { rz: .22 });
  [[-.06, 1.64, .04], [.08, 1.72, -.04], [-.1, 1.76, -.02]].forEach(([dx, y, dz]) => sphere(.085, leafMat, -4.82 + dx, y, 1.36 + dz, { sy: .7, seg: 7, cast: false }));

  /* ---------- tatami room: raised mats, low table, tokonoma and scroll ---------- */
  box(3.25, .08, 2.55, tatamiMat, -3.25, .04, -1.8, { receive: true });
  box(.055, .03, 2.55, darkWood, -4.86, .09, -1.8, { cast: false });
  box(.055, .03, 2.55, darkWood, -1.64, .09, -1.8, { cast: false });
  box(3.25, .03, .055, darkWood, -3.25, .09, -3.06, { cast: false });
  box(3.25, .03, .055, darkWood, -3.25, .09, -.54, { cast: false });
  rbox(1.2, .07, .75, .025, darkWood, -3.25, .35, -1.85);
  [[-.5, -.3], [.5, -.3], [-.5, .3], [.5, .3]].forEach(([dx, dz]) => rbox(.07, .31, .07, .015, darkWood, -3.25 + dx, .235, -1.85 + dz));
  box(1.0, .05, .05, darkWood, -3.25, .295, -2.15, { cast: false });
  box(1.0, .05, .05, darkWood, -3.25, .295, -1.55, { cast: false });
  box(.05, .05, .6, darkWood, -3.75, .295, -1.85, { cast: false });
  box(.05, .05, .6, darkWood, -2.75, .295, -1.85, { cast: false });
  cyl(.085, .11, .13, 12, ceramic, -3.42, .455, -1.85);
  cyl(.025, .035, .13, 8, ceramic, -3.29, .47, -1.85, { rz: -.9 });
  cyl(.04, .035, .055, 10, ceramicLight, -3.08, .415, -1.78);
  cyl(.04, .035, .055, 10, ceramicLight, -2.96, .415, -1.94);
  rbox(.64, .11, .64, .045, indigo, -3.25, .135, -1.1, { ry: .08 });
  rbox(.64, .11, .64, .045, rust, -3.25, .135, -2.6, { ry: -.06 });
  box(.42, .12, 1.35, darkWood, -4.84, .14, -1.5);
  box(.48, .06, 1.42, darkWood, -4.81, .23, -1.5);
  box(.04, 1.28, .62, darkWood, -5.075, 1.6, -1.5, { cast: false });
  plane(.54, 1.16, scrollMat, -5.045, 1.6, -1.5, { ry: PI / 2 });
  box(.06, .05, .68, darkWood, -5.03, 2.27, -1.5, { cast: false });
  box(.06, .05, .68, darkWood, -5.03, .93, -1.5, { cast: false });
  cyl(.09, .12, .3, 10, ceramic, -4.8, .41, -1.98);
  cyl(.013, .02, .62, 6, branchMat, -4.8, .82, -1.98, { rz: -.18, rx: .1 });
  [[-.13, 1.02, -.02], [.02, 1.12, -.06], [.12, .96, .02]].forEach(([dx, y, dz]) => sphere(.09, leafMat2, -4.8 + dx, y, -1.98 + dz, { sy: .65, seg: 7, cast: false }));
  shojiPanel(-4.36, -.57, .86, 2.08, 1.05);

  /* ---------- kitchen: rebuilt counter, sink, stove, fridge and dining table ---------- */
  box(2.15, .82, .62, cabinetMat, 3.05, .41, -2.8);
  box(2.15, .08, .02, darkMat, 3.05, .04, -2.48, { cast: false });
  box(2.32, .07, .69, counterMat, 3.05, .855, -2.77);
  box(2.15, .15, .03, kitchenTile, 3.05, .965, -3.09, { cast: false });
  [2.28, 2.79, 3.3, 3.81].forEach((x, i) => {
    box(.47, .68, .04, cabinetMat, x, .45, -2.47);
    box(.24, .035, .035, ceramicLight, x, .76, -2.44);
  });
  box(.66, .025, .47, stainless, 3.42, .9, -2.75);
  box(.55, .022, .37, darkMat, 3.42, .913, -2.75);
  cyl(.022, .022, .28, 8, stainless, 3.42, 1.03, -2.98);
  box(.04, .04, .26, stainless, 3.42, 1.16, -2.86);
  box(.58, .025, .42, darkMat, 2.32, .905, -2.75);
  cyl(.12, .12, .025, 12, ironMat, 2.19, .93, -2.75, { cast: false });
  cyl(.12, .12, .025, 12, ironMat, 2.45, .93, -2.75, { cast: false });
  cyl(.11, .14, .17, 12, ironMat, 2.19, 1.02, -2.75);
  cyl(.085, .075, .11, 12, ceramic, 2.45, .985, -2.75);
  box(.38, .025, .26, engawaWood, 2.82, .903, -2.62);
  box(.2, .015, .035, darkMat, 2.92, .92, -2.6);
  rbox(.62, 1.56, .62, .03, whiteMat, 1.02, .78, -2.8);
  box(.62, .018, .02, darkMat, 1.02, .5, -2.48);
  box(.03, .42, .045, stainless, 1.27, 1.02, -2.46);
  box(.16, .22, .012, basic("#f2e6c8"), 1.02, 1.3, -2.48, { cast: false });
  [["#c5674e", 1.02, 1.36], ["#6b89a5", 1.02, 1.25]].forEach(([c, x, y]) => box(.04, .04, .02, basic(c), x, y, -2.47, { cast: false }));
  plane(2.15, .98, glassMat, 3.02, 1.575, -3.17);
  box(2.32, .09, .12, darkWood, 3.02, 2.12, -3.14);
  box(2.38, .1, .17, darkWood, 3.02, 1.04, -3.08);
  box(.1, 1.04, .12, darkWood, 1.9, 1.57, -3.14);
  box(.1, 1.04, .12, darkWood, 4.14, 1.57, -3.14);
  box(.055, .98, .08, darkWood, 3.02, 1.57, -3.15);
  [[2.35, 1.19, .11], [3.62, 1.14, .09]].forEach(([x, y, r]) => {
    cyl(r, r * .78, r * 1.5, 10, ceramic, x, y, -3.0);
    sphere(r * 1.35, leafMat2, x, y + r * 1.75, -3.0, { sy: .8, seg: 8, cast: false });
  });
  box(.26, .045, 1.25, darkWood, 4.94, 1.56, -1.85);
  box(.26, .045, 1.25, darkWood, 4.94, 1.98, -1.85);
  [-2.3, -2.05, -1.7].forEach(z => cyl(.07, .07, .09, 10, ceramicLight, 4.94, 1.63, z, { rz: PI / 2, cast: false }));
  [-2.25, -2.0, -1.62].forEach((z, i) => cyl(.055, .045, .17, 10, i === 1 ? ceramic : mat("#73836f", { map: textures.stone({ photo: "stonefloor", base: "#73836f", dark: "#55645f", light: "#8f9f99", rx: 1, ry: 1, seed: 107 }), roughness: .45 }), 4.94, 2.1, z, { cast: false }));
  /* dining table, benches and pendant */
  rbox(1.34, .07, .78, .025, midWood, 2.0, .71, -.25);
  [[-0.56, -0.3], [0.56, -0.3], [-0.56, 0.3], [0.56, 0.3]].forEach(([dx, dz]) => rbox(.07, .68, .07, .015, midWood, 2.0 + dx, .34, -.25 + dz));
  box(1.16, .06, .05, midWood, 2.0, .65, -.55, { cast: false });
  box(1.16, .06, .05, midWood, 2.0, .65, .05, { cast: false });
  box(.05, .06, .55, midWood, 1.44, .65, -.25, { cast: false });
  box(.05, .06, .55, midWood, 2.56, .65, -.25, { cast: false });
  [[-.86, 0], [.36, 0]].forEach(([dz]) => {
    rbox(1.05, .06, .27, .02, midWood, 2.0, .44, -.25 + dz);
    [[-.42, -.09], [.42, -.09], [-.42, .09], [.42, .09]].forEach(([dx, oz]) => rbox(.055, .42, .055, .012, midWood, 2.0 + dx, .21, -.25 + dz + oz));
  });
  cyl(.08, .1, .12, 12, ceramic, 1.82, .8, -.25);
  cyl(.028, .035, .13, 8, ceramic, 1.95, .815, -.25, { rz: -.9 });
  cyl(.04, .035, .055, 10, ceramicLight, 2.18, .775, -.18);
  cyl(.04, .035, .055, 10, ceramicLight, 2.26, .775, -.35);
  cyl(.09, .085, .17, 10, ceramic, 2.45, .83, -.52);
  cyl(.011, .016, .4, 6, branchMat, 2.45, 1.08, -.52, { rz: .17 });
  sphere(.085, leafMat2, 2.5, 1.26, -.52, { sy: .75, seg: 7, cast: false });
  cyl(.012, .012, .72, 6, darkMat, 2.0, 2.3, -.25);
  cyl(.15, .27, .23, 18, mat("#e7dcc5", { map: textures.plaster({ photo: "plaster", base: "#e7dcc5", rx: 1, ry: 1, seed: 105 }), emissive: "#ffe3b8", emissiveIntensity: .3, roughness: .8 }), 2.0, 1.95, -.25);
  const kitchenLamp = light.point("#ffe1b8", .52, 2.0, 1.95, -.25, { distance: 8, decay: 1.4 });

  /* ---------- bath: tiled room, cedar soaking tub, stool, bucket and shelf ---------- */
  wallZ(.55, .95, 2.72, 0, 2.7, .12, bathTile);
  wallZ(1.85, 3.2, 2.72, 0, 2.7, .12, bathTile);
  wallZ(.95, 1.85, 2.72, 2.15, 2.7, .12, bathTile);
  wallX(2.78, 5.12, .62, 0, 2.7, .12, bathTile);
  box(2.2, .06, 2.44, bathFloor, 3.91, -.015, 1.9, { receive: true });
  box(.14, .014, .14, ironMat, 3.65, .024, 1.25, { cast: false });
  cyl(.62, .55, .66, 20, cedarTub, 4.22, .33, 2.08);
  cyl(.535, .535, .02, 20, waterMat, 4.22, .664, 2.08);
  cyl(.585, .575, .035, 20, ironMat, 4.22, .2, 2.08, { cast: false });
  cyl(.615, .607, .035, 20, ironMat, 4.22, .49, 2.08, { cast: false });
  const tubRim = new T.Mesh(new T.TorusGeometry(.60, .035, 8, 24), cedarTub);
  tubRim.rotation.x = PI / 2; tubRim.position.set(4.22, .66, 2.08); ctx.add(tubRim, { cast: false });
  box(.46, .06, .32, cedarTub, 3.28, .31, 2.38);
  [[-.18, -.11], [.18, -.11], [-.18, .11], [.18, .11]].forEach(([dx, dz]) => box(.05, .28, .05, cedarTub, 3.28 + dx, .15, 2.38 + dz));
  rbox(.24, .07, .18, .025, indigo, 3.29, .38, 2.38, { ry: .1 });
  cyl(.14, .17, .22, 12, cedarTub, 3.28, .11, 2.78);
  cyl(.12, .12, .022, 12, waterMat, 3.28, .225, 2.78);
  cyl(.02, .02, .5, 6, darkWood, 3.38, .42, 2.7, { rz: .75, cast: false });
  cyl(.025, .025, .24, 8, stainless, 5.0, 1.15, 2.08, { rz: PI / 2 });
  cyl(.022, .022, .12, 8, stainless, 4.88, 1.09, 2.08);
  rbox(.5, .02, .34, .01, indigo, 3.55, .026, 1.55, { ry: .1 });
  cyl(.015, .015, .5, 6, darkWood, 5.09, 1.45, 1.9, { rx: PI / 2 });
  box(.03, .32, .22, whiteMat, 5.07, 1.3, 1.9, { cast: false });
  box(.24, .05, .82, darkWood, 4.97, 1.46, 1.25);
  rbox(.17, .07, .3, .025, whiteMat, 4.95, 1.52, 1.12);
  rbox(.17, .07, .3, .025, whiteMat, 4.95, 1.59, 1.12);
  cyl(.045, .04, .18, 9, ceramicLight, 4.95, 1.58, 1.46);
  cyl(.04, .04, .15, 9, ceramic, 4.95, 1.57, 1.56);
  box(.035, .68, .62, darkWood, 5.075, 1.96, 1.25, { cast: false });
  box(.02, .56, .5, mat("#c2d2d5", { map: textures.stone({ photo: "metal", base: "#c2d2d5", dark: "#9aa8ab", light: "#e4eef0", rx: 1, ry: 1, seed: 109 }), roughness: .14, metalness: .7 }), 5.05, 1.96, 1.25, { cast: false });
  box(.98, .62, .05, mat("#e6ede7", { map: textures.plaster({ photo: "plaster", base: "#e6ede7", rx: 1, ry: 1, seed: 111 }), emissive: "#e8f0ea", emissiveIntensity: .32, roughness: .8 }), 4.03, 1.82, 3.11, { cast: false });
  [[4.03, 2.16, 1.06, .08], [4.03, 1.48, 1.06, .08], [3.52, 1.82, .08, .68], [4.54, 1.82, .08, .68]].forEach(([x, y, w, h]) => box(w, h, .08, darkWood, x, y, 3.11, { cast: false }));
  [3.76, 4.3].forEach(x => box(.04, .6, .05, darkWood, x, 1.82, 3.12, { cast: false }));
  const bathLamp = light.point("#ffe6c8", .46, 3.82, 2.0, 1.7, { distance: 6, decay: 1.4 });

  /* ---------- interior hearth light, kettle steam and subtle motion ---------- */
  const iroriLight = light.point("#ffc48a", .58, -2.5, 1.85, .9, { distance: 9, decay: 1.4 });
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const steam = [];
  if (!reduceMotion) {
    for (let i = 0; i < 3; i++) {
      const sp = sphere(.09, basic("#fff2df", { transparent: true, opacity: 0, depthWrite: false }), ix, 1.12, iz, { seg: 8, cast: false, receive: false });
      steam.push({ sp, ph: i / 3 });
    }
  }
  ctx.onFrame(now => {
    if (reduceMotion) {
      iroriLight.intensity = .58;
      return;
    }
    const t = now * .001;
    for (let i = 0; i < flames.length; i++) {
      const fl = flames[i], a = t * 4.2 + fl.ph;
      const f = 1 + Math.sin(a) * .16 + Math.sin(a * 2.1) * .05;
      fl.f.scale.set(1 + Math.sin(a * 1.7) * .08, f, 1 + Math.cos(a * 1.3) * .08);
      fl.f.position.y = fl.y;
      fl.c.scale.set(1 + Math.sin(a * 1.5 + .6) * .06, .92 + Math.sin(a + .4) * .12, 1);
      fl.c.position.y = fl.y - .04;
      fl.f.material.opacity = .78 + Math.sin(a * 1.9) * .06;
    }
    iroriLight.intensity = .58;
    if (kitchenLamp) kitchenLamp.intensity = .52;
    if (bathLamp) bathLamp.intensity = .46;
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * .22 + s.ph) % 1 + 1) % 1;
      s.sp.position.set(ix + Math.sin(p * 5 + i * 2) * .06 + p * .06, 1.08 + p * .62, iz + Math.cos(p * 4 + i) * .05);
      const sc = .5 + p * 1.5;
      s.sp.scale.set(sc, sc * .9, sc);
      s.sp.material.opacity = Math.sin(p * Math.PI) * .15 * (1 - p * .4);
    }
    for (let i = 0; i < swayLeaves.length; i++) {
      const l = swayLeaves[i], a = t * .9 + l.ph;
      l.m.rotation.z = Math.sin(a) * .045;
      l.m.rotation.x = Math.cos(a * .8 + .5) * .03;
      l.m.position.y = l.y + Math.sin(a * 1.1) * .008;
    }
  });

  return {
    fov: 62,
    exposure: .94,
    shots: [
      { key: "Garden", title: "A thatched farmhouse above the basin", text: "This farmhouse in Isa rests above the Kagoshima basin, with a thick thatched roof, cedar trees and a stone garden path.", eye: V(7.4, 1.86, 11.0), look: V(-1.0, 2.15, 0.2), hold: 3.4 },
      { key: "Engawa", title: "Engawa and sliding paper screens", text: "A timber engawa runs along the garden face, where sliding paper screens open onto the irori room and afternoon light.", eye: V(-1.85, 1.62, 4.05), look: V(-2.45, 1.12, 0.25), hold: 3.1, travel: 5.0,
        via: [V(6.2, 1.72, 8.6), V(2.6, 1.68, 7.3), V(-.3, 1.64, 6.4), V(-1.55, 1.62, 4.95)], lookVia: [V(1.2, 2.0, 6.0), V(-1.2, 1.5, 3.0)] },
      { key: "Irori", title: "Sunken irori and hanging kettle", text: "The living room keeps its sunken irori hearth, iron kettle and cedar posts, with two floor cushions set for tea.", eye: V(-3.95, 1.62, 2.15), look: V(-2.45, 0.68, 0.55), hold: 3.2, travel: 4.2,
        via: [V(-1.8, 1.62, 3.45), V(-1.6, 1.62, 2.85), V(-2.25, 1.62, 2.3), V(-3.1, 1.62, 2.25)], lookVia: [V(-1.6, 1.35, 2.0), V(-2.2, 0.95, 1.1)] },
      { key: "Tatami", title: "Tatami room and tokonoma", text: "Renewed tatami mats cover the guest room, where a low table sits beside a tokonoma alcove and a soft paper screen.", eye: V(-1.15, 1.62, -0.15), look: V(-3.3, 0.95, -2.1), hold: 3.1, travel: 4.0,
        via: [V(-3.5, 1.62, 1.55), V(-3.55, 1.62, 0.12), V(-2.6, 1.62, -0.08), V(-1.6, 1.62, 0.08)], lookVia: [V(-2.6, 1.15, -1.4), V(-3.1, 1.0, -1.9)] },
      { key: "Kitchen", title: "Rebuilt kitchen with garden light", text: "New timber cabinets, a steel sink and a clean counter sit under the wide kitchen window, beside a compact dining table.", eye: V(0.65, 1.62, 1.55), look: V(3.25, 1.0, -1.75), hold: 3.2, travel: 4.2,
        via: [V(-0.65, 1.62, 0.85), V(-0.1, 1.62, 1.2), V(0.35, 1.62, 1.45)], lookVia: [V(1.6, 1.25, 0.2), V(2.8, 1.05, -1.1)] },
      { key: "Bath", title: "Cedar soaking tub and tiled bath", text: "The rebuilt bath pairs pale tile with a deep cedar soaking tub, a wooden stool, bucket and a warm frosted window.", eye: V(3.02, 1.6, 1.38), look: V(4.08, 0.68, 1.95), hold: 3.2, travel: 4.6,
        via: [V(1.45, 1.62, 1.2), V(2.1, 1.62, 1.26), V(2.58, 1.62, 1.34), V(2.9, 1.6, 1.38)], lookVia: [V(2.4, 1.35, 1.25), V(3.5, 1.0, 1.6)] }
    ]
  };
};
