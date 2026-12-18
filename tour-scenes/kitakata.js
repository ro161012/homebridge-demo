/* Kitakata, Fukushima — sample two-story machiya townhouse (118 m², 5 rooms).
   Sample tour for the HomeBridge demo. Finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["kitakata"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky and autumn light ---------- */
  sky("#8eb2cc", "#cfdfe5", "#ece5d3", { fog: "#dbe3e3", fogNear: 28, fogFar: 120 });
  light.hemi("#d6e6f2", "#756552", 0.52);
  light.dir("#ffe3bb", 1.85, -9, 12, 10, { tx: 0, ty: 1.2, tz: 0, size: 16, map: 1024 });

  /* ---------- shared materials ---------- */
  const extPlaster = mat("#ede6d4", { map: textures.plaster({ base: "#ede6d4", rx: 2, ry: 2, seed: 4 }), roughness: .93 });
  const intPlaster = mat("#efe9da", { map: textures.plaster({ base: "#efe9da", rx: 1.5, ry: 1.5, seed: 9 }), roughness: .95 });
  const kuraPlaster = mat("#f4efe3", { map: textures.plaster({ base: "#f4efe3", rx: 2, ry: 2, seed: 12 }), roughness: .94 });
  const darkWood = mat("#4c3626", { map: textures.wood({ base: "#4c3626", dark: "#2f2017", light: "#6b4c36", planks: 4, rx: 2, ry: 1, seed: 6 }), roughness: .82 });
  const midWood = mat("#7a583b", { map: textures.wood({ base: "#7a583b", dark: "#593f2a", light: "#987450", planks: 6, rx: 3, ry: 2, seed: 11 }), roughness: .78 });
  const barkMat = mat("#5a4433", { map: textures.wood({ photo: "bark", base: "#5a4433", dark: "#3a2a1e", light: "#7a5f48", rx: 1, ry: 2 }), roughness: .95 });
  const floorWood = mat("#ffffff", { map: textures.wood({ photo: "oakfloor", base: "#b98b5c", dark: "#91683f", light: "#d2a878", planks: 8, rx: 4, ry: 4, seed: 3 }), roughness: .68 });
  const ceilWood = mat("#7d5b3f", { map: textures.wood({ photo: "plank", base: "#7d5b3f", dark: "#5a402c", light: "#9b7654", planks: 9, rx: 4, ry: 4, seed: 15 }), roughness: .82 });
  const stairMat = mat("#8b6746", { map: textures.wood({ photo: "plank", base: "#8b6746", dark: "#684a30", light: "#a98359", planks: 4, rx: 2, ry: 1, seed: 22 }), roughness: .8 });
  const roofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4f5a60", dark: "#2f3840", light: "#7a8792", rx: 4, ry: 2 }), roughness: .72 });
  const pentRoofMat = mat("#ffffff", { map: textures.tile({ photo: "kawara", base: "#4f5a60", dark: "#2f3840", light: "#7a8792", rx: 5, ry: 1 }), roughness: .72 });
  const ridgeMat = mat("#333c45", { map: textures.tile({ photo: "kawara", base: "#333c45", dark: "#1f262d", light: "#4a5560", rx: 4, ry: 1 }), roughness: .55 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ photo: "stonefloor", base: "#8f8b80", dark: "#646159", light: "#aea99d", rx: 2, ry: 2 }), roughness: .93 });
  const stoneDark = mat("#6f6b62", { map: textures.stone({ base: "#6f6b62", dark: "#504d46", light: "#89857b", rx: 2, ry: 2 }), roughness: .92 });
  const grassMat = mat("#6f8b4e", { map: textures.grass({ base: "#6f8b4e", dark: "#4c6a35", light: "#8ba75f", rx: 6, ry: 4 }), roughness: .96 });
  const mossMat = mat("#587341", { map: textures.grass({ photo: "moss", base: "#587341", dark: "#3d542e", light: "#738d55", rx: 5, ry: 4 }), roughness: .98 });
  const gravelMat = mat("#b9b2a3", { map: textures.gravel({ base: "#b9b2a3", dark: "#948e82", light: "#d5cfc2", rx: 5, ry: 2 }), roughness: .96 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 3, ry: 2, base: "#b8b184", dark: "#7d7a52" }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f7f1e3", frame: "#574132" }), roughness: .9, emissive: "#fff0d2", emissiveIntensity: .18, side: "double" });
  const metal = mat("#9aa2a5", { map: textures.stone({ photo: "metal", base: "#9aa2a5", dark: "#7c8487", light: "#b8c0c3", rx: 2, ry: 2 }), roughness: .35, metalness: .62 });
  const white = mat("#f3f0e8", { map: textures.plaster({ photo: "plaster", base: "#f3f0e8", rx: 1, ry: 1 }), roughness: .55 });
  const ink = mat("#2b2d2f", { map: textures.stone({ photo: "metal", base: "#2b2d2f", dark: "#1c1e20", light: "#3e4143", rx: 1, ry: 1 }), roughness: .55 });
  const indigo = mat("#3f5068", { map: textures.fabric({ photo: "fabric", base: "#3f5068", dark: "#2c3a4e", light: "#566a84", rx: 2, ry: 2 }), roughness: .94, side: "double" });
  const rust = mat("#a55d3e", { map: textures.fabric({ photo: "fabric", base: "#a55d3e", dark: "#7d4430", light: "#c17d61", rx: 2, ry: 2 }), roughness: .85 });
  const ochre = mat("#b39055", { map: textures.fabric({ photo: "fabric", base: "#b39055", dark: "#8a6c3c", light: "#cdae74", rx: 2, ry: 2 }), roughness: .9 });
  const ceramic = mat("#445a52", { map: textures.plaster({ photo: "plaster", base: "#445a52", rx: 1, ry: 1 }), roughness: .36 });
  const paperWarm = basic("#ffe8c0", { side: "double" });
  const cabinetMat = mat("#d8cfbd", { map: textures.wood({ photo: "plank", base: "#d8cfbd", dark: "#b9ae98", light: "#eee6d4", rx: 2, ry: 2 }), roughness: .72 });
  const doorMat = mat("#c5bbaa", { map: textures.wood({ photo: "plank", base: "#c5bbaa", dark: "#a89d8a", light: "#ded5c4", rx: 1, ry: 1 }), roughness: .78 });
  const counterMat = mat("#dedad0", { map: textures.stone({ photo: "stonefloor", base: "#dedad0", dark: "#bdb8ac", light: "#f0ece2", rx: 2, ry: 1 }), roughness: .45 });
  const paperLantern = mat("#fff1d5", { map: textures.plaster({ photo: "paper", base: "#fff1d5", rx: 1, ry: 1 }), emissive: "#ffd9a0", emissiveIntensity: .5, roughness: .9 });
  const paperShade = mat("#d8c7a4", { map: textures.plaster({ photo: "paper", base: "#d8c7a4", rx: 1, ry: 1 }), roughness: .85, side: "double" });
  const tokonomaMat = mat("#e9e1cd", { map: textures.plaster({ photo: "plaster", base: "#e9e1cd", rx: 1, ry: 1 }), roughness: .9 });
  const futonMat = mat("#e8dfcf", { map: textures.fabric({ photo: "fabric", base: "#e8dfcf", dark: "#c7bca8", light: "#f5efe2", rx: 2, ry: 2 }), roughness: .95 });
  const potMat = mat("#a88d72", { map: textures.plaster({ photo: "stonefloor", base: "#a88d72", dark: "#8a7159", light: "#c2a88c", rx: 1, ry: 1 }), roughness: .85 });
  const plantMat = mat("#536e48", { map: textures.grass({ photo: "grass", base: "#536e48", dark: "#3a5233", light: "#6f8a62", rx: 2, ry: 2 }), roughness: .95 });
  const boardMat = mat("#c59a66", { map: textures.wood({ photo: "table", base: "#c59a66", dark: "#9c7448", light: "#e0b985", rx: 1, ry: 1 }), roughness: .8 });
  const darkPanelMat = mat("#3b3b38", { map: textures.wood({ photo: "wood", base: "#3b3b38", dark: "#262624", light: "#555550", rx: 1, ry: 1 }), roughness: .7 });
  const poleMat = mat("#8f8d86", { map: textures.plaster({ photo: "plaster", base: "#8f8d86", rx: 1, ry: 3 }), roughness: .9 });

  /* ---------- custom procedural textures (namako, fusuma, scroll) ---------- */
  const laneMat = mat("#ffffff", { map: textures.stone({ photo: "stonefloor", base: "#8c8a82", dark: "#6a6862", light: "#aaa79e", rx: 7, ry: 2 }), roughness: .95 });
  const domaMat = mat("#ffffff", { map: textures.gravel({ photo: "doma", base: "#8b7a63", dark: "#6b5c49", light: "#a8967c", rx: 3, ry: 3 }), roughness: .96 });
  const namakoTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#c9c5b9"; g.fillRect(0, 0, w, h);
    const step = 16;
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
      const k = ((x * 7 + y * 13) % 11) / 11;
      g.fillStyle = `rgba(${222 - k * 22 | 0},${219 - k * 20 | 0},${208 - k * 18 | 0},.95)`;
      g.beginPath(); g.moveTo(x + step / 2, y + 1); g.lineTo(x + step - 1, y + step / 2); g.lineTo(x + step / 2, y + step - 1); g.lineTo(x + 1, y + step / 2); g.closePath(); g.fill();
      g.fillStyle = "rgba(255,255,248,.22)"; g.fillRect(x + step * .3, y + step * .28, step * .32, 1.2);
    }
    g.strokeStyle = "rgba(74,76,72,.5)"; g.lineWidth = 1.6;
    for (let i = -h; i < w + h; i += step) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke();
      g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke();
    }
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? "rgba(60,62,58,.10)" : "rgba(255,255,248,.10)"; g.fillRect((i * 29) % w, (i * 47) % h, 1.5, 1.5); }
  }, { rx: 4, ry: 1 });
  const namakoMat = mat("#ffffff", { map: namakoTex, roughness: .88 });
  const fusumaTex = tex(128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f6f1e2"); gr.addColorStop(.6, "#f0e9d6"); gr.addColorStop(1, "#e6ddc6");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = i % 2 ? "rgba(150,132,102,.07)" : "rgba(255,255,248,.12)"; g.lineWidth = .5; const x = (i * 37) % w, y = (i * 53) % h, len = 3 + (i % 5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y + (i % 3) - 1); g.stroke(); }
    g.fillStyle = "rgba(62,74,60,.16)";
    g.beginPath(); g.moveTo(0, 112); g.quadraticCurveTo(26, 88, 52, 100); g.quadraticCurveTo(84, 114, 128, 82); g.lineTo(128, 128); g.lineTo(0, 128); g.fill();
    g.fillStyle = "rgba(48,60,50,.12)";
    g.beginPath(); g.moveTo(0, 120); g.quadraticCurveTo(40, 104, 78, 114); g.quadraticCurveTo(104, 120, 128, 104); g.lineTo(128, 128); g.lineTo(0, 128); g.fill();
    g.strokeStyle = "rgba(62,48,36,.42)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(16, 0); g.lineTo(16, 128); g.moveTo(112, 0); g.lineTo(112, 128); g.stroke();
    g.fillStyle = "rgba(150,70,46,.32)";
    for (let i = 0; i < 11; i++) { g.beginPath(); g.arc(34 + (i * 11) % 58, 28 + (i * 17) % 46, 2.4, 0, 7); g.fill(); }
  }, { rx: 1, ry: 1 });
  const fusumaMat = mat("#f4efdf", { map: fusumaTex, roughness: .9, side: "double" });
  const scrollTex = tex(64, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f0e9d6"); gr.addColorStop(.55, "#e9e0ca"); gr.addColorStop(1, "#ddd2b8");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.strokeStyle = i % 2 ? "rgba(140,122,92,.08)" : "rgba(255,255,248,.12)"; g.lineWidth = .5; const x = (i * 23) % w, y = (i * 41) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y + 1); g.stroke(); }
    g.fillStyle = "rgba(70,82,74,.28)";
    g.beginPath(); g.moveTo(4, 92); g.lineTo(20, 62); g.lineTo(30, 78); g.lineTo(42, 48); g.lineTo(54, 70); g.lineTo(60, 60); g.lineTo(60, 128); g.lineTo(4, 128); g.fill();
    g.fillStyle = "rgba(44,54,50,.62)";
    g.beginPath(); g.moveTo(8, 100); g.lineTo(24, 72); g.lineTo(34, 88); g.lineTo(46, 60); g.lineTo(56, 78); g.lineTo(58, 128); g.lineTo(8, 128); g.fill();
    g.fillStyle = "rgba(255,246,226,.5)"; g.beginPath(); g.arc(46, 34, 7, 0, 7); g.fill();
    g.strokeStyle = "rgba(160,86,52,.8)"; g.lineWidth = 2; g.beginPath(); g.moveTo(14, 30); g.lineTo(26, 40); g.stroke();
    g.fillStyle = "#a23f2e"; g.fillRect(18, 18, 9, 9);
    g.fillStyle = "rgba(255,255,248,.7)"; g.fillRect(20, 20, 2, 2); g.fillRect(23, 23, 2, 2);
  }, { rx: 1, ry: 1 });
  const scrollMat = mat("#ffffff", { map: scrollTex, roughness: .92, side: "double" });
  const rugMat = mat("#ffffff", { map: textures.fabric({ photo: "fabric", base: "#6d5b4a", dark: "#4e4034", light: "#8c7863", rx: 2, ry: 2 }), roughness: .97 });
  const mapleTex = tex(128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#d9633c"); gr.addColorStop(.5, "#c44a2e"); gr.addColorStop(1, "#a83a24");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let sd = 77; const r = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 260; i++) {
      const x = r() * w, y = r() * h, s = 3 + r() * 6, a = r() * 6.28;
      g.fillStyle = ["rgba(240,138,80,.55)", "rgba(247,176,110,.45)", "rgba(150,48,28,.45)", "rgba(200,80,40,.5)", "rgba(250,200,130,.35)"][i % 5];
      g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, s, s * .55, 0, 0, 7); g.fill(); g.restore();
    }
    for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(90,30,18,.25)"; g.lineWidth = .8; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 10, y + (r() - .5) * 10); g.stroke(); }
  }, { rx: 2, ry: 2 });
  const mapleMats = ["#d9633c", "#c44a2e", "#e07a45"].map(c => mat(c, { map: mapleTex, roughness: .95 }));

  const norenFront = [], norenKitchen = [], swayLeaves = [];

  /* ---------- walls helper ---------- */
  const ET = .14;
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || ET, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || ET, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }

  /* ---------- street, ground and foundation ---------- */
  plane(90, 90, grassMat, 0, -.03, -10, { rx: -M / 2 });
  plane(30, 8.8, laneMat, 0, .012, 7.15, { rx: -M / 2 });
  box(30, .06, .28, stoneDark, 0, .02, 2.72, { cast: false });
  box(9.15, .18, 6.55, stoneMat, 0, .09, -1.0);

  /* ---------- ground-floor and upper floors ---------- */
  plane(6.9, 2.12, floorWood, -0.9, .185, 1.07, { rx: -M / 2 });
  plane(6.85, 4.02, tatamiMat, -0.9, .185, -2.08, { rx: -M / 2 });
  [[-4.32, -2.08, .05, 4.02], [2.52, -2.08, .05, 4.02], [-0.9, -4.1, 6.85, .06], [-0.9, -0.06, 6.85, .06]].forEach(([x, z, w, d]) => box(w, .012, d, indigo, x, .19, z, { cast: false }));
  plane(1.74, 6.28, domaMat, 3.55, .185, -1.0, { rx: -M / 2 });
  rbox(.86, .05, .48, .02, stoneMat, 3.5, .11, 1.8, { cast: false });
  /* upper floor slabs, leaving a stairwell over the passage stairs */
  box(7.04, .14, 6.23, ceilWood, -0.9, 2.79, -1.035);
  box(1.8, .14, 1.65, ceilWood, 3.52, 2.79, -3.325);
  box(1.8, .14, 1.88, ceilWood, 3.52, 2.79, 1.14);
  box(.33, .14, 2.7, ceilWood, 2.785, 2.79, -1.15);
  box(.32, .14, 2.7, ceilWood, 4.26, 2.79, -1.15);
  plane(6.85, 6.05, floorWood, -0.9, 2.865, -1.015, { rx: -M / 2 });
  box(7.04, .08, 6.23, intPlaster, -0.9, 5.06, -1.035);
  box(1.8, .08, 1.65, intPlaster, 3.52, 5.06, -3.325);
  box(1.8, .08, 1.88, intPlaster, 3.52, 5.06, 1.14);

  /* ---------- front wall (z = 2.2) ---------- */
  wallX(-4.5, 2.95, 2.2, .18, .95, ET, extPlaster);
  wallX(-4.5, 2.95, 2.2, 2.15, 2.8, ET, extPlaster);
  wallX(-4.5, -4.0, 2.2, .95, 2.15, ET, extPlaster);
  wallX(-1.4, -.5, 2.2, .95, 2.15, ET, extPlaster);
  wallX(2.2, 2.95, 2.2, .95, 2.15, ET, extPlaster);
  wallX(2.95, 4.05, 2.2, 2.15, 2.8, ET, extPlaster);
  wallX(4.05, 4.5, 2.2, .18, 2.8, ET, extPlaster);
  /* dark timber cladding below the lattice windows */
  box(7.4, .5, .04, darkWood, -0.775, .45, 2.285, { cast: false });
  box(.12, 1.2, .06, darkWood, -4.24, 1.55, 2.29, { cast: false });
  box(.12, 1.2, .06, darkWood, 2.42, 1.55, 2.29, { cast: false });
  /* upper front wall with two windows */
  wallX(-4.5, 4.5, 2.2, 2.8, 3.35, ET, extPlaster);
  wallX(-4.5, 4.5, 2.2, 4.4, 5.12, ET, extPlaster);
  wallX(-4.5, -3.4, 2.2, 3.35, 4.4, ET, extPlaster);
  wallX(-1.9, -.5, 2.2, 3.35, 4.4, ET, extPlaster);
  wallX(1.0, 4.5, 2.2, 3.35, 4.4, ET, extPlaster);
  box(9.16, .16, .08, darkWood, 0, 2.86, 2.3, { cast: false });
  box(9.16, .13, .08, darkWood, 0, 5.06, 2.3, { cast: false });
  [-4.42, -1.82, 1.02, 4.42].forEach(x => box(.13, 2.24, .08, darkWood, x, 4.0, 2.29, { cast: false }));
  /* upper front window 1 (x -3.4..-1.9) */
  plane(1.44, 1.0, shojiMat, -2.65, 3.875, 2.21);
  box(1.66, .08, .12, darkWood, -2.65, 3.33, 2.28, { cast: false });
  box(1.66, .08, .12, darkWood, -2.65, 4.42, 2.28, { cast: false });
  box(.08, 1.1, .12, darkWood, -3.42, 3.875, 2.28, { cast: false });
  box(.08, 1.1, .12, darkWood, -1.88, 3.875, 2.28, { cast: false });
  box(1.44, .04, .04, darkWood, -2.65, 3.875, 2.285, { cast: false });
  [-3.03, -2.65, -2.27].forEach(x => box(.04, 1.02, .04, darkWood, x, 3.875, 2.285, { cast: false }));
  /* upper front window 2 (x -0.5..1.0) */
  plane(1.44, 1.0, shojiMat, .25, 3.875, 2.21);
  box(1.66, .08, .12, darkWood, .25, 3.33, 2.28, { cast: false });
  box(1.66, .08, .12, darkWood, .25, 4.42, 2.28, { cast: false });
  box(.08, 1.1, .12, darkWood, -.52, 3.875, 2.28, { cast: false });
  box(.08, 1.1, .12, darkWood, 1.02, 3.875, 2.28, { cast: false });
  box(1.44, .04, .04, darkWood, .25, 3.875, 2.285, { cast: false });
  [-.13, .25, .63].forEach(x => box(.04, 1.02, .04, darkWood, x, 3.875, 2.285, { cast: false }));
  /* ground-floor lattice windows: warm shoji screens behind dark vertical slats */
  plane(2.56, 1.16, shojiMat, -2.7, 1.55, 2.22);
  plane(2.66, 1.16, shojiMat, .85, 1.55, 2.22);
  box(2.74, .08, .12, darkWood, -2.7, .94, 2.28, { cast: false });
  box(2.74, .08, .12, darkWood, -2.7, 2.16, 2.28, { cast: false });
  box(.08, 1.24, .12, darkWood, -4.03, 1.55, 2.28, { cast: false });
  box(.08, 1.24, .12, darkWood, -1.37, 1.55, 2.28, { cast: false });
  box(2.84, .08, .12, darkWood, .85, .94, 2.28, { cast: false });
  box(2.84, .08, .12, darkWood, .85, 2.16, 2.28, { cast: false });
  box(.08, 1.24, .12, darkWood, -.53, 1.55, 2.28, { cast: false });
  box(.08, 1.24, .12, darkWood, 2.23, 1.55, 2.28, { cast: false });
  for (let x = -3.95; x <= -1.46; x += .145) box(.038, 1.17, .05, darkWood, x, 1.55, 2.305, { cast: false });
  for (let x = -.45; x <= 2.16; x += .155) box(.038, 1.17, .05, darkWood, x, 1.55, 2.305, { cast: false });
  [-2.7, .85].forEach((wx, wi) => {
    const half = wi ? 1.32 : 1.28;
    box(half * 2, .045, .04, darkWood, wx, 1.38, 2.303, { cast: false });
    box(half * 2, .045, .04, darkWood, wx, 1.72, 2.303, { cast: false });
  });
  /* front door frame, stone step and noren curtain */
  box(.12, 2.1, .16, darkWood, 2.97, 1.22, 2.23, { cast: false });
  box(.12, 2.1, .16, darkWood, 4.03, 1.22, 2.23, { cast: false });
  box(1.22, .12, .18, darkWood, 3.5, 2.24, 2.23, { cast: false });
  rbox(1.35, .12, .6, .03, stoneMat, 3.5, .06, 2.58, { cast: false });
  cyl(.022, .022, 1.2, 8, darkWood, 3.5, 2.22, 2.33, { rz: M / 2 });
  [-.35, 0, .35].forEach((dx, i) => {
    const p = box(.31, .32, .025, indigo, 3.5 + dx, 2.04, 2.33, { cast: false });
    norenFront.push({ m: p, ph: i * .8 });
  });

  /* ---------- back wall (z = -4.2), opening onto the engawa ---------- */
  wallX(-4.5, 4.5, -4.2, .18, .35, ET, extPlaster);
  wallX(-4.5, 4.5, -4.2, 2.35, 2.8, ET, extPlaster);
  wallX(-4.5, -2.1, -4.2, .35, 2.35, ET, extPlaster);
  wallX(.5, 4.5, -4.2, .35, 2.35, ET, extPlaster);
  wallX(-4.5, 4.5, -4.2, 2.8, 3.4, ET, extPlaster);
  wallX(-4.5, 4.5, -4.2, 4.35, 5.12, ET, extPlaster);
  wallX(-4.5, -3.0, -4.2, 3.4, 4.35, ET, extPlaster);
  wallX(-1.6, 4.5, -4.2, 3.4, 4.35, ET, extPlaster);
  /* shoji panels parked either side of the opening, leaving a clear walkway */
  plane(.78, 1.98, shojiMat, -1.7, 1.35, -4.12);
  plane(.72, 1.98, shojiMat, .14, 1.35, -4.12);
  box(2.72, .08, .14, darkWood, -0.8, .35, -4.14, { cast: false });
  box(2.72, .1, .14, darkWood, -0.8, 2.35, -4.14, { cast: false });
  [-2.1, .5, -1.31, -.23].forEach(x => box(.07, 2.0, .1, darkWood, x, 1.35, -4.12, { cast: false }));
  /* upper back window */
  plane(1.32, .87, shojiMat, -2.3, 3.875, -4.19, { ry: M });
  box(1.52, .08, .1, darkWood, -2.3, 3.38, -4.13, { cast: false });
  box(1.52, .08, .1, darkWood, -2.3, 4.37, -4.13, { cast: false });
  box(.08, .99, .1, darkWood, -3.06, 3.875, -4.13, { cast: false });
  box(.08, .99, .1, darkWood, -1.54, 3.875, -4.13, { cast: false });
  /* side walls and exterior corner posts */
  wallZ(-4.2, 2.2, -4.5, .18, 5.12, ET, extPlaster);
  wallZ(-4.2, 2.2, 4.5, .18, 5.12, ET, extPlaster);
  box(.035, .52, 6.2, darkWood, -4.585, .46, -1.0, { cast: false });
  box(.035, .52, 6.2, darkWood, 4.585, .46, -1.0, { cast: false });
  [[-4.46, 2.26], [4.46, 2.26], [-4.46, -4.26], [4.46, -4.26]].forEach(([x, z]) => box(.17, 4.95, .17, darkWood, x, 2.65, z));

  /* ---------- tiled gable roof and pent roofs ---------- */
  const slope = Math.atan(1.25 / 4.2);
  box(10.8, .16, 4.5, roofMat, 0, 5.675, 1.1, { rx: slope });
  box(10.8, .16, 4.5, roofMat, 0, 5.675, -3.1, { rx: -slope });
  cyl(.16, .16, 10.9, 10, ridgeMat, 0, 6.4, -1.0, { rz: M / 2 });
  [-4.5, -2.2, 0.1, 2.4, 4.7].forEach(x => cyl(.075, .075, .64, 8, ridgeMat, x, 6.47, -1.0, { rz: M / 2 }));
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.2, 0); gableShape.lineTo(3.2, 0); gableShape.lineTo(0, 1.23); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#f2ece0", { side: "double", map: textures.plaster({ base: "#f2ece0", seed: 5 }) });
  [-4.44, 4.44].forEach(x => {
    const g = new T.Mesh(gableGeo, gableMat);
    g.position.set(x, 5.12, -1.0); g.rotation.y = M / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
  });
  box(10.0, .1, 1.45, pentRoofMat, 0, 3.02, 2.82, { rx: .32 });
  box(9.98, .04, 1.4, ceilWood, 0, 2.955, 2.82, { rx: .32, cast: false });
  cyl(.05, .05, 10.0, 8, ink, 0, 2.76, 3.53, { rz: M / 2, cast: false });
  cyl(.035, .035, 2.58, 8, ink, 4.95, 1.47, 3.53, { cast: false });
  [-4.05, -2.05, 0, 2.05, 4.05].forEach(x => box(.1, .12, .78, darkWood, x, 2.86, 2.44, { cast: false }));

  /* ---------- interior partitions ---------- */
  wallZ(-4.13, .45, 2.62, .18, 2.72, .12, intPlaster);
  wallZ(1.7, 2.13, 2.62, .18, 2.72, .12, intPlaster);
  wallZ(.45, 1.7, 2.62, 2.28, 2.72, .12, intPlaster);
  box(.16, 2.1, .1, darkWood, 2.62, 1.23, .45, { cast: false });
  box(.16, 2.1, .1, darkWood, 2.62, 1.23, 1.7, { cast: false });
  box(.16, .1, 1.25, darkWood, 2.62, 2.28, 1.075, { cast: false });
  cyl(.02, .02, 1.3, 8, darkWood, 2.56, 2.29, 1.075, { rx: M / 2 });
  [.65, 1.06, 1.47].forEach((z, i) => {
    const p = box(.025, .36, .38, indigo, 2.56, 2.08, z, { cast: false });
    norenKitchen.push({ m: p, ph: i * .9 });
  });
  wallX(-4.43, -2.0, 0, .18, 2.72, .12, intPlaster);
  wallX(.8, 2.62, 0, .18, 2.72, .12, intPlaster);
  wallX(-2.0, .8, 0, 2.33, 2.72, .12, intPlaster);
  box(.12, 2.2, .1, darkWood, -2.0, 1.25, 0, { cast: false });
  box(.12, 2.2, .1, darkWood, .8, 1.25, 0, { cast: false });
  box(2.86, .12, .16, darkWood, -0.6, 2.33, 0, { cast: false });
  box(1.04, 2.08, .045, fusumaMat, -1.46, 1.22, .035);
  box(1.1, .07, .06, darkWood, -1.46, 2.25, .035, { cast: false });
  box(1.1, .07, .06, darkWood, -1.46, .195, .035, { cast: false });
  /* upper partition and doorway to the landing */
  wallZ(-4.13, -3.86, 2.62, 2.86, 5.04, .12, intPlaster);
  wallZ(-2.85, 2.02, 2.62, 2.86, 5.04, .12, intPlaster);
  wallZ(-3.86, -2.85, 2.62, 4.92, 5.04, .12, intPlaster);
  box(.16, 2.1, .1, darkWood, 2.62, 3.9, -3.86, { cast: false });
  box(.16, 2.1, .1, darkWood, 2.62, 3.9, -2.85, { cast: false });
  box(.16, .1, 1.05, darkWood, 2.62, 4.93, -3.355, { cast: false });
  /* exposed ceiling beams */
  [-2.8, -1.4, 0.0, 1.4].forEach(z => box(6.95, .13, .14, darkWood, -0.9, 2.66, z, { cast: false }));
  [-2.4, -.6, 1.0].forEach(z => box(6.95, .13, .14, darkWood, -0.9, 4.96, z, { cast: false }));
  box(.14, .14, 6.1, darkWood, -0.9, 4.96, -1.0, { cast: false });

  /* ---------- kitchen and dining room ---------- */
  box(.72, .82, 1.8, cabinetMat, -3.98, .59, 1.1, { receive: true });
  box(.8, .06, 1.86, counterMat, -3.95, 1.03, 1.1);
  box(.03, .64, .74, doorMat, -3.61, .6, .64, { cast: false });
  box(.03, .64, .74, doorMat, -3.61, .6, 1.46, { cast: false });
  box(.04, .035, .22, metal, -3.59, .72, .64, { cast: false });
  box(.04, .035, .22, metal, -3.59, .72, 1.46, { cast: false });
  box(.5, .025, .42, metal, -3.95, 1.065, 1.42);
  box(.38, .012, .3, ink, -3.95, 1.08, 1.42, { cast: false });
  cyl(.016, .02, .3, 8, metal, -4.2, 1.21, 1.42, { cast: false });
  box(.18, .028, .028, metal, -4.1, 1.36, 1.42, { cast: false });
  box(.5, .028, .5, ink, -3.95, 1.068, .55);
  cyl(.11, .11, .015, 14, ink, -3.95, 1.09, .45, { cast: false });
  cyl(.1, .1, .015, 14, ink, -3.95, 1.09, .66, { cast: false });
  sphere(.105, metal, -3.95, 1.17, .55, { sy: .72 });
  rbox(.32, .025, .42, .02, boardMat, -3.82, 1.09, .98, { cast: false });
  box(.56, .12, .5, metal, -3.95, 2.02, .55, { cast: false });
  box(.16, .55, .16, metal, -3.95, 2.35, .55, { cast: false });
  box(.2, .04, 1.4, midWood, -4.27, 1.75, 1.1, { cast: false });
  box(.2, .04, 1.4, midWood, -4.27, 2.12, 1.1, { cast: false });
  [.52, .72, 1.05, 1.25, 1.55, 1.72].forEach((z, i) => {
    cyl(.055, .06, .14 + (i % 2) * .04, 10, [white, ceramic, ochre][i % 3], -4.24, 1.84 + (i % 2) * .02, z);
  });
  [0, 1, 2, 3].forEach(i => cyl(.1, .1, .022, 14, white, -4.24, 2.15 + i * .025, 1.0 + i * .02, { cast: false }));
  rbox(.62, 1.55, .62, .05, white, 2.18, .955, .22);
  box(.035, .46, .045, ink, 1.86, 1.12, .22, { cast: false });
  box(1.4, .07, .76, midWood, -1.5, .895, .8);
  [[-2.12, .48], [-.88, .48], [-2.12, 1.12], [-.88, 1.12]].forEach(([x, z]) => box(.07, .68, .07, darkWood, x, .54, z));
  cyl(.14, .09, .08, 14, ceramic, -1.75, .97, .8);
  cyl(.042, .036, .065, 12, white, -1.32, .965, .72, { cast: false });
  cyl(.042, .036, .065, 12, white, -1.26, .965, .88, { cast: false });
  [[-1.9, 1.38], [-1.1, 1.38], [-1.9, .24], [-1.1, .24]].forEach(([x, z]) => {
    box(.42, .06, .34, midWood, x, .62, z);
    [[-.16, -.12], [.16, -.12], [-.16, .12], [.16, .12]].forEach(([dx, dz]) => box(.045, .42, .045, darkWood, x + dx, .39, z + dz));
    const bz = z > .8 ? z + .15 : z - .15;
    box(.42, .26, .035, midWood, x, .82, bz, { cast: false });
    [-.17, .17].forEach(dx => box(.04, .32, .04, darkWood, x + dx, .78, bz, { cast: false }));
  });
  cyl(.012, .012, .5, 6, ink, -1.5, 2.42, .8, { cast: false });
  cyl(.08, .26, .22, 14, paperShade, -1.5, 2.12, .8);
  sphere(.055, paperWarm, -1.5, 2.04, .8, { cast: false });

  /* ---------- tatami room ---------- */
  box(.5, .15, 1.65, midWood, -4.12, .265, -2.55);
  box(.04, 2.15, 1.65, tokonomaMat, -4.38, 1.42, -2.55, { cast: false });
  box(.12, 2.42, .12, darkWood, -4.36, 1.39, -3.42);
  box(.12, 2.42, .12, darkWood, -4.36, 1.39, -1.7);
  box(.14, .12, 1.84, darkWood, -4.36, 2.34, -2.56);
  plane(.5, 1.15, scrollMat, -4.34, 1.62, -2.55, { ry: M / 2 });
  cyl(.022, .022, .56, 8, darkWood, -4.33, 2.2, -2.55, { rx: M / 2 });
  cyl(.022, .022, .56, 8, darkWood, -4.33, 1.04, -2.55, { rx: M / 2 });
  cyl(.12, .16, .42, 14, ceramic, -4.05, .55, -2.95);
  cyl(.012, .018, .5, 6, darkWood, -4.03, 1.0, -2.95, { rz: .25 });
  cyl(.01, .014, .42, 6, darkWood, -3.99, .98, -2.9, { rz: -.35 });
  [[-4.14, 1.22, -2.99, .07], [-3.93, 1.26, -2.9, .06], [-4.02, 1.34, -3.02, .055]].forEach(([x, y, z, r], i) => {
    const b = sphere(r, basic(i % 2 ? "#f3d7cf" : "#f7ece0"), x, y, z, { sy: .85, seg: 9, cast: false });
    swayLeaves.push({ m: b, y, rz: 0, ph: i * 1.3 + 2 });
  });
  rbox(1.15, .07, .76, .04, midWood, -1.0, .5, -1.9);
  [[-1.45, -2.18], [-.55, -2.18], [-1.45, -1.62], [-.55, -1.62]].forEach(([x, z]) => box(.08, .28, .08, darkWood, x, .325, z));
  rbox(.42, .025, .28, .015, darkWood, -1.0, .548, -1.9, { cast: false });
  sphere(.095, ceramic, -1.12, .62, -1.9, { sy: .8 });
  cyl(.03, .04, .14, 8, ceramic, -1.0, .65, -1.86, { rx: .9, rz: .5 });
  cyl(.045, .04, .07, 12, white, -0.93, .595, -1.8, { cast: false });
  cyl(.045, .04, .07, 12, white, -0.84, .595, -1.93, { cast: false });
  cyl(.04, .036, .065, 12, white, -1.02, .593, -2.02, { cast: false });
  rbox(.56, .09, .56, .04, indigo, -1.35, .23, -1.33);
  rbox(.56, .09, .56, .04, ochre, -0.55, .23, -1.33);
  rbox(.56, .09, .56, .04, rust, -1.0, .23, -2.58);
  box(.52, .95, 1.25, darkWood, 2.26, .66, -1.35);
  [.36, .66, .96].forEach((y, i) => {
    box(.03, .23, .98, midWood, 1.985, y, -1.35, { cast: false });
    box(.05, .025, .2, metal, 1.965, y, -1.35, { cast: false });
    if (i === 1) box(.05, .05, .1, ink, 1.965, y, -1.35, { cast: false });
  });
  cyl(.07, .1, .3, 12, white, 2.24, 1.29, -1.2, { cast: false });
  cyl(.012, .012, .5, 6, ink, -1.0, 2.45, -1.9, { cast: false });
  rbox(.42, .48, .42, .04, paperLantern, -1.0, 2.06, -1.9);
  [[-1.21, 1.82, -2.11], [-.79, 1.82, -2.11], [-1.21, 1.82, -1.69], [-.79, 1.82, -1.69]].forEach(([x, y, z]) => box(.025, .48, .025, darkWood, x, y, z + (z > -1.9 ? -0.0 : 0), { cast: false }));

  /* ---------- doma passage, entry props and stairs ---------- */
  box(.36, .7, .82, midWood, 4.24, .535, 1.0);
  box(.02, .58, .72, darkWood, 4.05, .545, 1.0, { cast: false });
  [[3.12, 1.5, .02], [3.26, 1.5, -.05], [3.14, 1.68, .04], [3.3, 1.7, -.02]].forEach(([x, z, ry]) => box(.11, .055, .25, darkWood, x, .2125, z, { ry }));
  cyl(.13, .11, .5, 12, ceramic, 4.25, .435, 1.75);
  [[4.22, 1.72, -.06], [4.29, 1.78, .08], [4.2, 1.82, .02]].forEach(([x, z, rz]) => cyl(.018, .018, .95, 6, ink, x, 1.035, z, { rz }));
  cyl(.01, .01, .4, 6, ink, 3.5, 2.52, .4, { cast: false });
  cyl(.1, .18, .16, 12, paperShade, 3.5, 2.3, .4);
  sphere(.06, paperWarm, 3.5, 2.22, .4, { cast: false });
  const rise = 2.68 / 11;
  for (let i = 0; i < 11; i++) {
    const topY = .18 + (i + 1) * rise;
    const zp = .1 - i * .25;
    box(1.06, .065, .27, stairMat, 3.52, topY - .0325, zp, { cast: i < 2 });
  }
  box(1.06, .174, .025, stairMat, 3.52, .272, .235, { cast: false });
  cyl(.025, .025, 1.35, 8, darkWood, 4.08, .86, .1, { cast: false });
  cyl(.025, .025, .95, 8, darkWood, 4.08, 2.105, -1.15, { cast: false });
  cyl(.025, .025, .95, 8, darkWood, 4.08, 3.335, -2.4, { cast: false });
  box(.06, .07, 3.42, darkWood, 4.08, 2.65, -1.15, { rx: .744, cast: false });
  rbox(.5, .34, .42, .03, midWood, 3.15, .355, -1.0);

  /* ---------- upper room ---------- */
  box(2.6, .02, 1.8, rugMat, -0.7, 2.875, -0.7, { cast: false });
  box(.9, .06, .6, darkWood, -0.7, 3.19, -0.7);
  [[-1.08, -0.94], [-.32, -0.94], [-1.08, -.46], [-.32, -.46]].forEach(([x, z]) => box(.06, .3, .06, darkWood, x, 3.015, z));
  box(.28, .035, .2, rust, -0.88, 3.24, -0.68, { cast: false });
  box(.25, .03, .18, indigo, -0.87, 3.27, -0.7, { cast: false });
  cyl(.04, .035, .06, 10, white, -0.42, 3.25, -0.7, { cast: false });
  rbox(.52, .08, .52, .04, ochre, -1.38, 2.945, -0.7);
  rbox(.52, .08, .52, .04, indigo, -0.7, 2.945, -0.05);
  box(1.5, .06, .68, midWood, -2.9, 3.58, 1.1);
  [[-3.6, .81], [-2.2, .81], [-3.6, 1.39], [-2.2, 1.39]].forEach(([x, z]) => box(.07, .7, .07, darkWood, x, 3.215, z));
  box(.42, .022, .3, white, -2.95, 3.62, 1.08, { ry: .12, cast: false });
  box(.03, .02, .26, ink, -2.97, 3.635, 1.08, { ry: .12, cast: false });
  cyl(.05, .055, .09, 10, ink, -2.32, 3.655, 1.22);
  cyl(.035, .035, .07, 10, white, -2.2, 3.645, .92);
  box(.42, .06, .36, midWood, -2.9, 3.31, 1.78);
  [[-3.06, 1.64], [-2.74, 1.64], [-3.06, 1.92], [-2.74, 1.92]].forEach(([x, z]) => box(.045, .42, .045, darkWood, x, 3.08, z));
  box(.3, 1.6, .05, darkWood, -4.25, 3.67, -2.55);
  box(.3, 1.6, .05, darkWood, -4.25, 3.67, -.95);
  [2.95, 3.42, 3.89, 4.36].forEach(y => box(.3, .05, 1.55, midWood, -4.25, y, -1.75));
  [[-4.24, 3.11, -2.3, .26, .26, .28, ochre], [-4.24, 3.11, -1.95, .22, .22, .3, indigo], [-4.24, 3.11, -1.58, .3, .2, .26, rust], [-4.24, 3.11, -1.22, .24, .24, .3, white],
   [-4.24, 3.58, -2.24, .3, .25, .26, ceramic], [-4.24, 3.58, -1.86, .24, .26, .28, white], [-4.24, 3.58, -1.45, .22, .2, .3, rust], [-4.24, 4.05, -2.2, .28, .28, .26, indigo],
   [-4.24, 4.05, -1.75, .26, .18, .28, ochre], [-4.24, 4.05, -1.3, .3, .24, .26, white]].forEach(([x, y, z, w, h, d, m]) => box(w, h, d, m, x, y, z, { cast: false }));
  rbox(1.35, .18, .9, .05, futonMat, -3.2, 2.955, -3.15);
  rbox(1.3, .14, .86, .05, indigo, -3.2, 3.11, -3.15);
  rbox(.55, .14, .34, .05, white, -2.95, 3.25, -3.15);
  box(.55, .8, 1.0, darkWood, 2.0, 3.265, 1.05);
  [[1.72, 3.265, .78, .04, .82, .07], [1.72, 3.265, 1.32, .04, .82, .07]].forEach(([x, y, z, w, h, d]) => box(w, h, d, metal, x, y, z, { cast: false }));
  cyl(.09, .12, .32, 12, ceramic, 2.0, 3.83, 1.05);
  cyl(.012, .012, .5, 6, ink, -0.7, 4.75, -0.7, { cast: false });
  rbox(.4, .44, .4, .04, paperLantern, -0.7, 4.36, -0.7);

  /* ---------- engawa, mossy courtyard, maple, lantern and fences ---------- */
  plane(9.8, 3.0, mossMat, 0.1, .03, -5.63, { rx: -M / 2 });
  box(5.2, .12, 1.15, midWood, -0.9, .24, -4.78, { receive: true });
  [-3.42, -0.9, 1.62].forEach(x => box(.1, 2.36, .1, darkWood, x, 1.36, -5.28));
  [-3.42, -0.9, 1.62].forEach(x => box(.3, .18, .3, stoneMat, x, .09, -5.28, { cast: false }));
  box(5.9, .09, 1.35, pentRoofMat, -0.9, 2.6, -4.9, { rx: -.2 });
  cyl(.045, .045, 5.9, 8, ink, -0.9, 2.44, -5.58, { rz: M / 2, cast: false });
  cyl(.035, .035, 2.26, 8, ink, 1.72, 1.31, -5.58, { cast: false });
  rbox(.9, .07, .5, .03, stoneMat, 0.6, .1, -5.5, { cast: false });
  rbox(.6, .05, .42, .16, stoneMat, 0.6, .06, -5.92, { cast: false });
  rbox(.56, .05, .4, .16, stoneMat, 0.85, .06, -6.4, { cast: false });
  rbox(.58, .05, .4, .16, stoneMat, 1.42, .06, -6.76, { cast: false });
  rbox(.6, .05, .42, .16, stoneMat, 2.02, .06, -6.7, { cast: false });
  cyl(.3, .36, .16, 10, stoneMat, -0.4, .11, -6.15);
  cyl(.1, .13, .62, 8, stoneMat, -0.4, .5, -6.15);
  box(.46, .1, .46, stoneMat, -0.4, .86, -6.15);
  box(.3, .3, .3, mat("#d8d2c4", { map: textures.plaster({ base: "#ddd6c6", seed: 31 }), roughness: .8, emissive: "#ffd9a0", emissiveIntensity: .22 }), -0.4, 1.06, -6.15);
  cyl(0, .44, .24, 4, stoneMat, -0.4, 1.33, -6.15, { ry: M / 4 });
  sphere(.09, stoneMat, -0.4, 1.51, -6.15);
  /* maple tree in front of the storehouse */
  cyl(.13, .2, 2.0, 8, barkMat, 0.65, 1.0, -6.75);
  [[.2, 1.2, .1, .32], [-.25, 1.0, -.15, -.36], [.1, 1.0, -.35, -.22]].forEach(([dx, dy, dz, rz]) => cyl(.04, .07, 1.25, 6, barkMat, 0.65 + dx * .7, 2.25 + dy * .15, -6.75 + dz * .5, { rz }));
  [[0.2, 2.85, -6.62, .46], [0.95, 3.0, -6.92, .5], [1.15, 3.3, -6.58, .44], [0.55, 3.45, -6.78, .52], [-0.12, 3.2, -6.88, .4], [0.82, 3.65, -6.82, .4], [1.52, 3.05, -6.96, .34]].forEach(([x, y, z, r], i) => {
    const m = sphere(r, mapleMats[i % 3], x, y, z, { sy: .78, sz: .9, seg: 10 });
    swayLeaves.push({ m, y, rz: 0, ph: i * .73 });
  });
  /* board fence on the left and behind the garden, stopping at the storehouse */
  [-4.42, -5.26, -6.1, -6.94].forEach(z => box(.09, 1.7, .09, darkWood, -4.78, .85, z));
  box(.05, .08, 2.62, midWood, -4.78, .75, -5.68);
  box(.05, .08, 2.62, midWood, -4.78, 1.35, -5.68);
  for (let z = -4.55; z >= -6.9; z -= .24) box(.045, 1.45, .07, midWood, -4.78, .86, z, { cast: false });
  [-4.5, -3.5, -2.5, -1.5, -0.5, 0.45].forEach(x => box(.09, 1.7, .09, darkWood, x, .85, -7.02));
  box(5.3, .08, .05, midWood, -2.0, .75, -7.02);
  box(5.3, .08, .05, midWood, -2.0, 1.35, -7.02);
  for (let x = -4.66; x <= 0.6; x += .24) box(.07, 1.45, .045, midWood, x, .86, -7.02, { cast: false });
  /* potted plants on the engawa edge and beside the street door */
  [[-3.15, .45, -4.5], [1.25, .42, -4.45], [-4.25, .26, 2.5], [2.42, .24, 2.5]].forEach(([x, r, z], i) => {
    const potY = z < 0 ? .3 : .0;
    cyl(r, r * .82, r * 1.65, 11, i % 2 ? ceramic : potMat, x, potY + r * .83, z);
    cyl(r * .2, r * .28, r * 2.1, 7, barkMat, x, potY + r * 2.3, z, { cast: false });
    const leaf = sphere(r * 1.1, plantMat, x, potY + r * 3.6, z, { sy: .9, seg: 9 });
    sphere(r * .82, plantMat, x + r * .75, potY + r * 3.25, z + r * .2, { sy: .85, seg: 8, cast: false });
    sphere(r * .78, plantMat, x - r * .7, potY + r * 3.35, z - r * .25, { sy: .85, seg: 8, cast: false });
    swayLeaves.push({ m: leaf, y: potY + r * 3.6, rz: 0, ph: i * 1.4 });
  });

  /* ---------- white-plaster storehouse across the garden ---------- */
  box(4.2, 4.3, 4.6, kuraPlaster, 2.95, 2.15, -9.4);
  box(4.24, 1.1, .05, namakoMat, 2.95, .68, -7.085);
  box(.05, 1.1, 4.64, namakoMat, .835, .68, -9.4);
  box(.05, 1.1, 4.64, namakoMat, 5.065, .68, -9.4);
  box(4.34, .16, .08, stoneDark, 2.95, .08, -7.06);
  box(1.2, 2.15, .1, darkWood, 2.05, 1.26, -7.05);
  box(.055, 2.05, .06, midWood, 2.05, 1.26, -6.99);
  [1.72, 2.38].forEach(x => box(.14, .16, .1, ink, x, 1.25, -6.99));
  box(1.4, .14, .16, midWood, 2.05, 2.41, -7.04);
  box(.95, .78, .08, darkPanelMat, 3.75, 3.05, -7.06);
  box(1.1, .08, .12, midWood, 3.75, 3.47, -7.02);
  box(1.1, .08, .12, midWood, 3.75, 2.63, -7.02);
  box(.08, .86, .12, midWood, 3.26, 3.05, -7.02);
  box(.08, .86, .12, midWood, 4.24, 3.05, -7.02);
  box(4.95, .15, 2.7, roofMat, 2.95, 4.88, -8.2, { rx: .447 });
  box(4.95, .15, 2.7, roofMat, 2.95, 4.88, -10.6, { rx: -.447 });
  cyl(.14, .14, 5.02, 10, ridgeMat, 2.95, 5.5, -9.4, { rz: M / 2 });
  const kgShape = new T.Shape();
  kgShape.moveTo(-2.3, 0); kgShape.lineTo(2.3, 0); kgShape.lineTo(0, 1.15); kgShape.closePath();
  const kgGeo = new T.ShapeGeometry(kgShape);
  [.84, 5.06].forEach(x => {
    const g = new T.Mesh(kgGeo, gableMat);
    g.position.set(x, 4.3, -9.4); g.rotation.y = M / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g);
  });

  /* ---------- neighboring houses, storehouses and street details ---------- */
  const nWall = mat("#e4decf", { map: textures.plaster({ base: "#e4decf", rx: 2, ry: 2, seed: 27 }), roughness: .93 });
  const nWall2 = mat("#dcd5c5", { map: textures.plaster({ base: "#dcd5c5", rx: 2, ry: 1, seed: 33 }), roughness: .93 });
  function neighbourHouse(x, z, w, h, d, wallMat, roofY, ridgeH) {
    box(w, h, d, wallMat, x, h / 2, z);
    const rr = Math.atan2(ridgeH, d / 2 + .35);
    const len = Math.hypot(ridgeH, d / 2 + .35) + .15;
    box(w + .55, .14, len, roofMat, x, roofY, z + d / 4 + .1, { rx: rr });
    box(w + .55, .14, len, roofMat, x, roofY, z - d / 4 - .1, { rx: -rr });
    cyl(.11, .11, w + .65, 8, ridgeMat, x, roofY + Math.sin(rr) * len / 2 + .04, z, { rz: M / 2 });
    box(w * .32, .75, .06, basic("#e9e4d8", { map: textures.shoji({ cols: 3, rows: 4, paper: "#e9e4d8", frame: "#4c3626" }) }), x - w * .18, h * .64, z + d / 2 + .03, { cast: false });
    box(w * .28, 1.5, .06, darkWood, x + w * .2, .78, z + d / 2 + .03, { cast: false });
    for (let i = -2; i <= 2; i++) box(.045, 1.4, .035, darkWood, x + w * .2 + i * .16, .82, z + d / 2 + .07, { cast: false });
  }
  neighbourHouse(-9.65, -2.0, 5.2, 4.8, 7.0, nWall, 5.05, 1.1);
  neighbourHouse(9.55, -3.0, 5.4, 4.6, 6.6, nWall2, 4.9, 1.05);
  neighbourHouse(-8.6, -11.8, 5.8, 4.2, 5.5, kuraPlaster, 4.75, 1.0);
  neighbourHouse(10.2, -13.2, 5.0, 4.0, 5.2, nWall, 4.5, .95);
  /* trees and soft hills behind the storehouse roofs */
  const hillA = mat("#6b816b", { map: textures.grass({ photo: "grass", base: "#6b816b", dark: "#4f6650", light: "#879c85", rx: 8, ry: 3 }), roughness: .97 });
  const hillB = mat("#5d7564", { map: textures.grass({ photo: "grass", base: "#5d7564", dark: "#435a4c", light: "#78907e", rx: 8, ry: 3 }), roughness: .97 });
  sphere(22, hillA, -26, 2.5, -46, { sx: 1.2, sy: .34, sz: .7, seg: 20, cast: false, receive: false });
  sphere(25, hillB, 18, 3.2, -52, { sx: 1.3, sy: .36, sz: .72, seg: 20, cast: false, receive: false });
  [[-7.2, -14.5, 5.4], [7.4, -14.4, 5.0], [-11.8, -8.8, 4.6], [13.4, -8.6, 4.8]].forEach(([x, z, h], ti) => {
    cyl(.1, .15, h * .5, 7, barkMat, x, h * .25, z, { cast: false, receive: false });
    for (let k = 0; k < 3; k++) {
      const gc = k % 2 ? "#48654a" : "#557452";
      sphere(h * .25, mat(gc, { map: textures.grass({ photo: "grass", base: gc, dark: "#33493a", light: "#5f7d60", rx: 2, ry: 2 }), roughness: .96 }), x, h * (.55 + k * .18), z, { sx: 1.15, sy: .7, sz: 1.05, seg: 9, cast: false, receive: false });
    }
  });
  /* utility pole and wires along the lane */
  cyl(.1, .13, 6.6, 8, poleMat, 5.35, 3.3, 5.6);
  box(1.7, .08, .08, darkWood, 5.35, 5.85, 5.6);
  box(1.4, .07, .07, darkWood, 5.35, 5.55, 5.6);
  [4.65, 6.05].forEach(x => cyl(.055, .055, .16, 8, white, x, 5.93, 5.6, { cast: false }));
  box(17, .022, .022, ink, 5.35, 5.96, 5.6, { cast: false });
  box(17, .02, .02, ink, 5.35, 5.64, 5.6, { cast: false });
  box(.022, .022, 16, ink, 5.35, 5.94, 0.2, { cast: false });

  /* ---------- point lights ---------- */
  light.point("#ffe2b8", .42, 3.5, 2.14, .35, { distance: 6.5, decay: 1.4 });
  light.point("#ffd9ab", .62, -1.5, 2.02, .8, { distance: 8, decay: 1.4 });
  light.point("#ffe0b5", .55, -1.0, 2.04, -1.9, { distance: 8, decay: 1.4 });
  light.point("#ffd7a8", .48, -0.7, 4.28, -0.7, { distance: 9, decay: 1.4 });

  /* ---------- gentle motion: noren, maple leaves and potted foliage ---------- */
  ctx.onFrame(now => {
    if (reduceMotion) return;
    const t = now * .001;
    norenFront.forEach(n => { n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .05; });
    norenKitchen.forEach(n => { n.m.rotation.z = Math.sin(t * 1.05 + n.ph) * .045; });
    for (let i = 0; i < swayLeaves.length; i++) {
      const l = swayLeaves[i];
      l.m.rotation.z = l.rz + Math.sin(t * .62 + l.ph) * .028;
      l.m.position.y = l.y + Math.sin(t * .5 + l.ph) * .018;
    }
  });

  return {
    fov: 60,
    shots: [
      {
        key: "Lane", title: "A tiled townhouse on a Kitakata lane",
        text: "This two-story townhouse shows its tiled roof, plaster walls and dark lattice front on a quiet Kitakata lane.",
        eye: V(-0.6, 1.78, 9.4), look: V(0.3, 2.5, 0.5), hold: 3.4
      },
      {
        key: "Passage", title: "Earth floor and timber passage",
        text: "The earthen passage runs in from the street door, past timber posts and geta sandals, toward the stairs.",
        eye: V(3.5, 1.78, 1.55), look: V(3.25, 1.22, -2.7), hold: 3.1, travel: 4.8
      },
      {
        key: "Kitchen", title: "A rebuilt kitchen and dining room",
        text: "The renovated kitchen pairs a compact sink and counter with a wooden dining table, shelves of jars and a warm pendant light.",
        eye: V(0.65, 1.72, 1.35), look: V(-3.3, 0.98, 0.95), hold: 3.1, travel: 4.2
      },
      {
        key: "Tatami", title: "Tatami room open to the garden",
        text: "A low table, cushions and a tokonoma alcove sit on fresh tatami, with shoji sliding open to the deck and garden.",
        eye: V(0.55, 1.68, -1.05), look: V(-1.5, 0.68, -3.25), hold: 3.2, travel: 4.0
      },
      {
        key: "Garden", title: "Courtyard, maple and storehouse",
        text: "Outside, a mossy garden holds a stone lantern and maple, with a white-plaster storehouse across the stepping stones.",
        eye: V(-1.4, 1.68, -5.45), look: V(1.6, 2.0, -7.9), hold: 3.2, travel: 4.4,
        via: [V(0.15, 1.68, -2.9), V(-0.35, 1.68, -3.7), V(-0.9, 1.68, -4.65)]
      },
      {
        key: "Upstairs", title: "Upstairs room under the beams",
        text: "The upper room keeps exposed beams, a writing desk by the front windows, a folded futon and a quiet reading corner.",
        eye: V(1.7, 4.42, -2.2), look: V(-2.2, 3.75, 1.4), hold: 3.3, travel: 5.2,
        via: [
          V(-0.75, 1.66, -4.75), V(-0.25, 1.68, -3.5), V(0.55, 1.68, -1.8), V(0.3, 1.7, -0.4),
          V(0.2, 1.7, 0.4), V(1.6, 1.72, 1.0), V(2.35, 1.72, 1.1), V(3.5, 1.75, 0.95),
          V(3.55, 2.15, 0.15), V(3.55, 3.02, -0.85), V(3.55, 3.92, -1.85), V(3.55, 4.5, -2.75),
          V(2.3, 4.48, -3.3), V(1.95, 4.44, -2.75)
        ]
      }
    ]
  };
};
