/* Takeo, Saga — invented hot-spring townhouse (machiya), 116 m², 5 rooms.
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["takeo"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- sky and light: late afternoon in a hot-spring town ---------- */
  sky("#7fa5c8", "#d7d8cf", "#eadfca", { fog: "#d8d6cc", fogNear: 26, fogFar: 96 });
  light.hemi("#d7e4ee", "#6f5f4c", 0.52);
  light.dir("#ffe0b0", 1.95, -8, 11, 9, { tx: 0, ty: 2.2, tz: 0.6, size: 16, map: 1024 });
  const livingLamp = light.point("#ffd8a4", 0.78, -2.1, 2.05, 0.25, { distance: 8, decay: 1.2 });
  const kitchenLamp = light.point("#fff0d2", 0.65, 2.35, 2.05, 1.25, { distance: 7, decay: 1.2 });
  const bathLamp = light.point("#ffdcb0", 0.55, 2.25, 2.05, -1.35, { distance: 6, decay: 1.3 });
  const loftLamp = light.point("#ffd8a0", 0.62, -0.9, 4.55, 0.3, { distance: 7, decay: 1.2 });

  /* ---------- palette and procedural surfaces ---------- */
  const plaster = mat("#e9e1d2", { map: textures.plaster({ base: "#e9e1d2", rx: 2, ry: 1, seed: 4 }), roughness: .92 });
  const plasterIn = mat("#efe8da", { map: textures.plaster({ base: "#efe8da", rx: 2, ry: 2, seed: 9 }), roughness: .94 });
  const timber = mat("#5a4230", { map: textures.wood({ base: "#5a4230", dark: "#3d2b1e", light: "#74573f", planks: 4, rx: 2, ry: 1, seed: 5 }), roughness: .8 });
  const timberDark = mat("#3b2a1f", { map: textures.wood({ photo: "wood", base: "#3b2a1f", dark: "#241811", light: "#57402e", rx: 1, ry: 3, seed: 6 }), roughness: .82 });
  const paleWood = mat("#c8a273", { map: textures.wood({ base: "#c8a273", dark: "#a68054", light: "#dcb98c", planks: 6, rx: 3, ry: 2, seed: 11 }), roughness: .7 });
  const floorWood = mat("#8b6748", { map: textures.wood({ base: "#8b6748", dark: "#6b4c34", light: "#a7815d", planks: 7, rx: 4, ry: 3, seed: 7 }), roughness: .72 });
  const ceilingWood = mat("#b08a60", { map: textures.wood({ base: "#b08a60", dark: "#8f6b47", light: "#c9a57a", planks: 8, rx: 3, ry: 2, seed: 15 }), roughness: .82 });
  const roofMat = mat("#4a555c", { map: textures.tile({ photo: "kawara", base: "#4a555c", dark: "#283138", light: "#62717b", rx: 6, ry: 3 }), roughness: .72 });
  const ridgeMat = mat("#2b3339", { map: textures.tile({ photo: "kawara", base: "#2b3339", rx: 4, ry: 1 }), roughness: .58 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ photo: "stonefloor", base: "#8f8b80", dark: "#6a675f", light: "#ada99d", rx: 2, ry: 2 }), roughness: .92 });
  const stoneDark = mat("#6b675e", { map: textures.stone({ photo: "stone", base: "#6b675e", rx: 2, ry: 2 }), roughness: .94 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 2, base: "#b3ab79", dark: "#77714a" }), roughness: .95 });
  const tileMat = mat("#e6e0d2", { map: textures.tile({ photo: "walltile", base: "#e6e0d2", rx: 4, ry: 3 }), roughness: .48 });
  const tatamiEdge = mat("#4d4836", { map: textures.fabric({ base: "#4d4836", rx: 1, ry: 4 }), roughness: .9 });
  const lampShade = mat("#f4e6cc", { map: textures.plaster({ photo: "paper", base: "#f4e6cc", rx: 1, ry: 2 }), roughness: .7, emissive: "#ffdca6", emissiveIntensity: .2 });
  const hinoki = mat("#d2aa76", { map: textures.wood({ base: "#d2aa76", dark: "#af8658", light: "#e5c496", planks: 7, rx: 1, ry: 2, seed: 19 }), roughness: .58 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f6f0e2", frame: "#5a4230" }), roughness: .9, emissive: "#ffe9c4", emissiveIntensity: .16, side: "double" });
  const norenMat = basic("#2f4260", { map: ctx.tex(64, 128, (g, w, h) => {
    g.fillStyle = "#2f4260"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(240,236,222,.85)"; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, h * .46, 16, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(w / 2, h * .46 - 7); g.lineTo(w / 2, h * .46 + 7); g.moveTo(w / 2 - 6, h * .46); g.lineTo(w / 2 + 6, h * .46); g.stroke();
    g.fillStyle = "rgba(20,28,42,.22)"; g.fillRect(0, 0, w, 8);
  }), side: "double" });
  const doorMat = mat("#4c3a2b", { map: textures.wood({ base: "#4c3a2b", dark: "#33261c", light: "#63503c", planks: 5, rx: 1, ry: 2, seed: 12 }), roughness: .78 });
  const indigo = mat("#34445d", { roughness: .92, map: textures.fabric({ base: "#34445d", dark: "#232f42", light: "#4c5f7c", rx: 2, ry: 2 }) });
  const ochre = mat("#b18a4c", { roughness: .92, map: textures.fabric({ base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 2, ry: 2 }) });
  const whiteFabric = mat("#eee8da", { roughness: .94, map: textures.fabric({ photo: "linen", base: "#eee8da", rx: 2, ry: 2 }) });
  const steel = mat("#b8bec3", { roughness: .32, metalness: .65, map: textures.stone({ photo: "metal", base: "#b8bec3", rx: 1, ry: 1 }) });
  const dark = mat("#2e3033", { roughness: .58, metalness: .15, map: textures.stone({ photo: "metal", base: "#2e3033", rx: 1, ry: 1 }) });
  const ceramic = mat("#6d7b78", { roughness: .4, map: textures.plaster({ base: "#6d7b78", seed: 3 }) });
  const mirror = mat("#c8d6d9", { roughness: .12, metalness: .85, map: textures.stone({ photo: "metal", base: "#c8d6d9", rx: 1, ry: 1 }) });
  const lanternMat = mat("#ffe2a8", { roughness: .6, emissive: "#ffbe6e", emissiveIntensity: .95, map: textures.plaster({ photo: "paper", base: "#ffe2a8", rx: 1, ry: 2 }) });
  const autumnTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#a8532c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = i % 3 ? (i % 2 ? "#c67638" : "#8f3f24") : "#d9a04b";
      g.beginPath(); g.ellipse((i * 17) % w, (i * 29) % h, 3.2, 1.8, i, 0, 7); g.fill();
    }
  }, { rx: 2, ry: 2 });
  const leafMats = [
    mat("#4c6f4c", { map: textures.grass({ photo: "grass", base: "#4c6f4c", dark: "#35503a", light: "#6f8f62", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#587d55", { map: textures.grass({ photo: "grass", base: "#587d55", dark: "#3d5c40", light: "#7d9a6b", rx: 2, ry: 2 }), roughness: .95 }),
    mat("#ffffff", { map: autumnTex, roughness: .93 }),
    mat("#f4d2b0", { map: autumnTex, roughness: .93 })
  ];

  /* ---------- lane, plot and distant town ---------- */
  const laneMat = mat("#a8a49a", { map: textures.stone({ photo: "stonefloor", base: "#a8a49a", dark: "#6e6a62", light: "#c8c4b8", rx: 10, ry: 2 }), roughness: .9 });
  const soilMat = mat("#8d8a74", { map: textures.gravel({ photo: "gravel", base: "#a09a88", dark: "#807a6a", light: "#bdb6a3", rx: 8, ry: 6 }), roughness: .96 });
  plane(60, 42, soilMat, 0, -.05, -16, { rx: -M / 2, cast: false });
  plane(36, 4.6, laneMat, 0, -.005, 5.2, { rx: -M / 2, cast: false });
  box(36, .12, .16, stoneDark, 0, -.03, 2.92, { cast: false });
  box(36, .12, .16, stoneDark, 0, -.03, 7.52, { cast: false });
  box(8.7, .16, 5.8, stoneMat, 0, -.09, 0, { cast: false });
  box(1.1, .1, .46, stoneMat, 0.18, .03, 2.92, { cast: false });

  /* neighbouring townhouses across the lane and beside the plot */
  function neighbour(x, z, w, h, d, body, ry) {
    box(w, h, d, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 1, seed: Math.round(x * 2 + z) }), roughness: .93 }), x, h / 2, z, { ry: ry || 0 });
    box(w + .5, .16, d + .5, roofMat, x, h + .05, z, { rx: .08, ry: ry || 0 });
    box(w + .4, .14, .6, roofMat, x, h * .68, z + d / 2 + .35, { rx: .28, ry: ry || 0 });
    for (let k = -2; k <= 2; k++) box(.05, h * .46, .06, timberDark, x + k * (w / 6), h * .32, z + d / 2 + .02, { ry: ry || 0, cast: false });
  }
  neighbour(-5.6, 10.2, 6.2, 5.2, 4.2, "#e3dac8");
  neighbour(4.4, 10.5, 6.8, 6.0, 4.4, "#ded4c2");
  neighbour(-9.0, 1.2, 5.2, 4.9, 6.2, "#e8dfcf");
  neighbour(9.0, 2.4, 5.2, 4.6, 5.6, "#e1d7c5");
  /* trees and roofline behind the house */
  [[-7.2, -5.8, 4.6], [-4.4, -9.2, 5.4], [2.6, -10.4, 5.0], [7.0, -6.4, 4.8], [9.6, -1.8, 4.4]].forEach(([x, z, h], i) => {
    cyl(.1, .15, h * .45, 7, timberDark, x, h * .22, z, { cast: false, receive: false });
    sphere(h * .28, leafMats[i % 2], x, h * .64, z, { sy: 1.15, seg: 10, cast: false, receive: false });
    sphere(h * .2, leafMats[(i + 1) % 2], x + .5, h * .82, z - .2, { sy: 1.05, seg: 9, cast: false, receive: false });
  });
  /* utility pole and wires along the lane */
  cyl(.11, .14, 6.6, 8, mat("#a8a59d", { map: textures.stone({ photo: "stonefloor", base: "#a8a59d", rx: 1, ry: 3 }), roughness: .95 }), -5.0, 3.3, 6.05);
  box(1.5, .08, .08, timberDark, -5.0, 6.05, 6.05);
  box(1.0, .07, .07, timberDark, -5.0, 5.65, 6.05);
  [-5.62, -4.38].forEach(x => cyl(.012, .012, 30, 4, dark, x, 6.1, 6.05, { rz: M / 2, cast: false }));
  cyl(.012, .012, 30, 4, dark, -5.0, 5.7, 6.05, { rz: M / 2, cast: false });
  /* steaming bamboo spout near the lane edge, a small hot-spring hint */
  const spoutMat = mat("#b59a6a", { map: textures.wood({ photo: "bamboo", base: "#b59a6a", rx: 1, ry: 2 }), roughness: .8 });
  cyl(.055, .07, .7, 10, spoutMat, -4.15, .35, 3.08);
  cyl(.05, .05, .55, 10, spoutMat, -3.92, .66, 3.08, { rz: -1.15 });
  box(.8, .06, .5, stoneDark, -3.95, .02, 3.1, { cast: false });

  /* ---------- house shell: floors and walls ---------- */
  box(3.42, .05, 5.16, tatamiMat, -2.17, -.025, 0, { cast: false, receive: true });
  [[-1.72, 0], [-.86, 0], [0, 0], [.86, 0], [1.72, 0]].forEach(([z]) => box(3.42, .012, .035, tatamiEdge, -2.17, .006, z, { cast: false, receive: false }));
  box(.035, .012, 5.16, tatamiEdge, -2.17, .006, 0, { cast: false, receive: false });
  const domaMat = mat("#9a958b", { map: textures.stone({ photo: "doma", base: "#9a958b", dark: "#7b766d", light: "#b8b3a7", rx: 2, ry: 5 }), roughness: .9 });
  box(1.05, .045, 5.16, domaMat, 0.175, -.022, 0, { cast: false, receive: true });
  box(3.18, .05, 2.46, floorWood, 2.29, -.025, 1.35, { cast: false, receive: true });
  box(3.18, .05, 2.58, tileMat, 2.29, -.025, -1.29, { cast: false, receive: true });

  /* exterior side and back walls (ground floor) */
  box(.14, 2.85, 5.44, plaster, -3.95, 1.425, 0);
  box(.14, 2.85, 5.44, plaster, 3.95, 1.425, 0);
  box(.05, .86, 5.44, timber, -4.05, .43, 0, { cast: false });
  /* back wall with wide garden opening in the living room and a bath window */
  box(.93, 2.85, .14, plaster, -3.415, 1.425, -2.65);
  box(1.9, .60, .14, plaster, -2.0, 2.55, -2.65);
  box(.60, 2.85, .14, plaster, -0.75, 1.425, -2.65);
  box(1.21, 2.85, .14, plaster, 0.155, 1.425, -2.65);
  box(1.34, 2.85, .14, plaster, 1.43, 1.425, -2.65);
  box(.88, 2.85, .14, plaster, 3.44, 1.425, -2.65);
  box(.9, 1.35, .14, plaster, 2.55, .675, -2.65);
  box(.9, .70, .14, plaster, 2.55, 2.50, -2.65);
  box(.12, 2.9, .12, timber, -2.95, 1.45, -2.52);
  box(.12, 2.9, .12, timber, -1.05, 1.45, -2.52);
  box(2.2, .14, .12, timber, -2.0, 2.28, -2.55);
  plane(.86, 2.12, shojiMat, -2.46, 1.17, -2.565);
  plane(.86, 2.12, shojiMat, -1.54, 1.17, -2.565);
  plane(.46, 2.12, basic("#cfe0df", { transparent: true, opacity: .16, depthWrite: false, side: "double" }), -2.0, 1.17, -2.6, { cast: false, receive: false });
  /* bath back window */
  box(.08, 1.0, .16, timber, 2.09, 1.76, -2.6);
  box(.08, 1.0, .16, timber, 3.01, 1.76, -2.6);
  box(1.0, .08, .16, timber, 2.55, 1.30, -2.6);
  box(1.0, .08, .16, timber, 2.55, 2.22, -2.6);
  plane(.9, .83, basic("#d8e4e2", { side: "double", depthWrite: false }), 2.55, 1.745, -2.60, { cast: false, receive: false });

  /* front wall (z = 2.65) */
  box(.18, 2.85, .14, plaster, -3.79, 1.425, 2.65);
  box(.14, 2.85, .14, plaster, -0.53, 1.425, 2.65);
  box(3.10, .78, .14, timber, -2.15, .39, 2.65);
  box(3.10, .61, .14, plaster, -2.15, 2.545, 2.65);
  box(.14, 2.85, .14, timber, -3.72, 1.425, 2.51);
  box(.14, 2.85, .14, timber, -0.60, 1.425, 2.51);
  /* living room front shoji panels and exterior lattice */
  for (let i = 0; i < 4; i++) plane(.76, 1.44, shojiMat, -3.322 + i * 0.775, 1.51, 2.61);
  [-2.925, -2.15, -1.375].forEach(x => box(.07, 1.52, .1, timber, x, 1.51, 2.64));
  box(3.2, .1, .12, timber, -2.15, 2.28, 2.67);
  for (let x = -3.66; x <= -0.64; x += 0.136) box(.026, 1.4, .04, timberDark, x, 1.51, 2.72, { cast: false });
  [0.83, 1.51, 2.2].forEach(y => box(3.08, .05, .055, timber, -2.15, y, 2.73, { cast: false }));
  /* entrance: sliding door, timber frame, lit paper lantern */
  box(1.20, .63, .14, plaster, 0.14, 2.535, 2.65);
  box(.46, 2.19, .04, doorMat, -0.05, 1.105, 2.60);
  for (let x = -0.25; x <= 0.15; x += 0.1) box(.028, 1.94, .028, timberDark, x, 1.14, 2.63, { cast: false });
  [0.34, 0.86, 1.4, 1.92].forEach(y => box(.42, .035, .03, timberDark, -0.05, y, 2.63, { cast: false }));
  box(.1, 2.3, .14, timber, -0.34, 1.15, 2.64);
  box(.1, 2.3, .14, timber, 0.68, 1.15, 2.64);
  box(1.16, .10, .18, timber, 0.17, 2.28, 2.64);
  /* kitchen front wall with window */
  box(.72, 2.85, .14, plaster, 1.09, 1.425, 2.65);
  box(.83, 2.85, .14, plaster, 3.465, 1.425, 2.65);
  box(1.60, 1.15, .14, plaster, 2.25, .575, 2.65);
  box(1.60, .60, .14, plaster, 2.25, 2.55, 2.65);
  box(.09, 1.18, .16, timber, 1.45, 1.70, 2.62);
  box(.09, 1.18, .16, timber, 3.05, 1.70, 2.62);
  box(1.7, .08, .16, timber, 2.25, 1.12, 2.62);
  box(1.7, .08, .16, timber, 2.25, 2.28, 2.62);
  plane(1.52, 1.08, mat("#ffffff", { map: textures.shoji({ cols: 5, rows: 3, paper: "#f4eedf", frame: "#5a4230" }), roughness: .9, emissive: "#ffe9c4", emissiveIntensity: .10, side: "double" }), 2.25, 1.70, 2.61);
  for (let x = 1.51; x <= 3.0; x += 0.15) box(.024, 1.02, .04, timberDark, x, 1.70, 2.72, { cast: false });
  [1.17, 1.70, 2.23].forEach(y => box(1.56, .045, .055, timber, 2.25, y, 2.73, { cast: false }));
  box(8.24, .16, .18, timber, 0, 2.82, 2.69);
  box(8.24, .16, .18, timber, 0, 2.82, -2.69);
  /* exterior window sills and planter box under the living-room lattice */
  rbox(3.24, .05, .13, .012, timber, -2.15, .78, 2.77, { cast: false });
  rbox(1.76, .05, .13, .012, timber, 2.25, 1.02, 2.77, { cast: false });
  [[-3.95, 2.65], [-3.95, -2.65], [3.95, 2.65], [3.95, -2.65]].forEach(([x, z]) => box(.2, 2.9, .2, timber, x, 1.45, z));
  /* small entrance canopy and noren */
  box(1.7, .1, .85, roofMat, 0.17, 2.45, 3.02, { rx: .22 });
  box(1.5, .07, .07, timberDark, 0.17, 2.4, 2.8);
  const norenPanels = [];
  [-0.12, 0.18, 0.48].forEach((x, i) => {
    const p = plane(.27, .52, norenMat, x, 2.06, 2.79, { cast: false, receive: false });
    norenPanels.push({ m: p, ph: i * 1.3 });
  });
  cyl(.018, .018, .68, 6, timberDark, 0.18, 2.33, 2.79, { rz: M / 2, cast: false });
  cyl(.105, .105, .3, 14, lanternMat, -0.93, 1.98, 2.87);
  cyl(.115, .115, .035, 14, timberDark, -0.93, 2.15, 2.87);
  cyl(.115, .115, .035, 14, timberDark, -0.93, 1.81, 2.87);
  box(.04, .04, .32, timberDark, -0.93, 2.24, 2.77);
  box(.9, .06, .32, stoneMat, 0.16, .09, 2.86, { cast: false });
  /* potted plants and bench along the front */
  [[-3.45, 3.05, .45], [3.45, 2.98, .52], [1.2, 3.0, .32]].forEach(([x, z, s], i) => {
    cyl(.15, .12, .28, 12, ceramic, x, .14, z);
    [[0, .38, 0, .23], [.12, .55, .05, .16], [-.1, .52, -.04, .14]].forEach(([dx, y, dz, r]) => sphere(r, leafMats[(i + 1) % 2], x + dx, y, z + dz, { sy: 1.15, seg: 9 }));
  });
  rbox(1.2, .08, .36, .02, paleWood, -2.55, .36, 3.02);
  [[-3.05, 3.02], [-2.05, 3.02]].forEach(([x, z]) => { box(.08, .35, .08, timberDark, x, .18, z); box(.08, .35, .08, timberDark, x, .18, z + .22); });
  /* hot-spring steam over the bamboo spout */
  const spoutSteam = [];
  for (let i = 0; i < 3; i++) {
    const m = sphere(.13 + i * .03, basic("#ffffff", { transparent: true, opacity: .10, depthWrite: false }), -3.74, .72 + i * .26, 3.08, { seg: 8, cast: false, receive: false });
    spoutSteam.push({ m, ph: i * .33 });
  }

  /* ---------- interior partitions and staircase ---------- */
  box(.12, 2.85, 3.21, plasterIn, -0.40, 1.425, -0.975);
  box(.12, 2.85, .61, plasterIn, -0.40, 1.425, 2.275);
  box(.14, 2.9, .14, timber, -0.40, 1.45, 0.70);
  box(.14, 2.9, .14, timber, -0.40, 1.45, 1.90);
  box(.14, .16, 1.06, timber, -0.40, 2.72, 1.30);
  box(.12, 2.85, 2.58, plasterIn, 0.70, 1.425, -1.29);
  /* bath doorway frame: posts, lintel and a half-open sliding shoji door */
  box(.14, 2.9, .14, timber, 1.10, 1.45, 0.06);
  box(.14, 2.9, .14, timber, 1.95, 1.45, 0.06);
  box(.99, .14, .12, timber, 1.525, 2.72, 0.06);
  plane(.36, 2.02, shojiMat, 1.35, 1.03, 0.05);
  /* sliding door parked beside the bath opening */
  box(.72, 2.06, .04, shojiMat, 2.42, 1.06, 0.15);
  box(.78, .07, .09, timber, 2.42, 2.11, 0.15);
  /* timber stairs up to the loft, with a simple handrail */
  for (let i = 0; i < 12; i++) box(.94, .16, .25, paleWood, 0.12, 0.25 * (i + 1) - 0.08, 0.25 - i * 0.24);
  [0.25, -0.71, -1.67].forEach((z, i) => {
    const y = 0.25 + (i * 4 + 1) * 0.25;
    cyl(.03, .034, .85, 8, timber, 0.58, y + .42, z);
  });
  box(.055, .075, 3.72, timber, 0.58, 2.475, -1.07, { rx: .806 });
  box(.22, .26, .90, paleWood, 0.05, 1.25, -1.85, { cast: false });

  /* ---------- living room ---------- */
  /* low table, tea set and cushions on the tatami */
  rbox(1.36, .075, .82, .02, timberDark, -2.25, .37, -.35);
  [[-2.83, -.66], [-1.67, -.66], [-2.83, -.04], [-1.67, -.04]].forEach(([x, z]) => box(.075, .34, .075, timberDark, x, .17, z));
  rbox(.62, .085, .62, .035, indigo, -2.25, .05, .52);
  rbox(.62, .085, .62, .035, ochre, -2.25, .05, -1.22);
  box(.44, .025, .3, timber, -2.48, .42, -.44);
  cyl(.085, .1, .15, 14, dark, -2.51, .5, -.44);
  cyl(.018, .018, .14, 6, dark, -2.61, .54, -.44, { rz: 1.0 });
  cyl(.035, .04, .055, 10, ceramic, -2.28, .46, -.34);
  cyl(.035, .04, .055, 10, ceramic, -2.2, .46, -.47);
  /* tokonoma alcove, hanging scroll and flower vase */
  box(.56, .12, 2.0, paleWood, -3.58, .09, -1.45, { cast: false });
  const scrollTex = ctx.tex(96, 192, (g, w, h) => {
    g.fillStyle = "#eee6d6"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#4b463d"; g.lineWidth = 2; g.strokeRect(4, 4, w - 8, h - 8);
    g.strokeStyle = "rgba(50,54,50,.72)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(w * .5, h * .72); g.quadraticCurveTo(w * .3, h * .42, w * .48, h * .22); g.stroke();
    g.beginPath(); g.moveTo(w * .5, h * .66); g.quadraticCurveTo(w * .72, h * .48, w * .66, h * .3); g.stroke();
    g.fillStyle = "#b33a26"; g.beginPath(); g.arc(w * .64, h * .29, 4, 0, 7); g.fill();
  });
  plane(.78, 1.52, mat("#ffffff", { map: scrollTex, roughness: .95, side: "double" }), -3.84, 1.62, -1.45, { ry: M / 2, cast: false, receive: false });
  cyl(.04, .035, .07, 10, timber, -3.82, 2.42, -1.45, { rz: M / 2 });
  cyl(.07, .09, .26, 12, ceramic, -3.6, .28, -1.05);
  [[-.06, .55, .24, .12], [.08, .66, .06, .1]].forEach(([dx, h, dz, r], i) => cyl(.008, .012, h, 5, leafMats[0], -3.6 + dx * .5, .4 + h / 2, -1.05 + dz * .5, { rz: (i ? .5 : -.4) }));
  sphere(.13, leafMats[3], -3.65, .84, -1.03, { sy: .8, seg: 9 });
  /* tansu chest and small shelves on the left wall */
  rbox(.5, 1.0, 1.35, .03, mat("#5b3f2c", { map: textures.wood({ base: "#5b3f2c", dark: "#3d2a1c", light: "#76563d", planks: 5, rx: 1, ry: 2, seed: 21 }), roughness: .76 }), -3.6, .52, 1.05);
  [0.22, 0.54, 0.86].forEach(y => box(.02, .03, 1.2, paleWood, -3.34, y, 1.05, { cast: false }));
  [[1.05, .3], [1.05, .75], [1.35, .54]].forEach(([z, y]) => cyl(.028, .028, .02, 8, steel, -3.33, y + .2, z, { rz: M / 2, cast: false }));
  cyl(.07, .075, .3, 12, ceramic, -3.68, 1.17, 1.5);
  sphere(.16, leafMats[0], -3.68, 1.42, 1.5, { sy: 1.2, seg: 9 });
  /* pendant lamp, cords and a potted plant by the garden opening */
  cyl(.012, .012, .66, 5, dark, -2.1, 2.51, .25, { cast: false });
  cyl(.24, .14, .2, 16, lampShade, -2.1, 2.12, .25);
  sphere(.09, basic("#fff2d8"), -2.1, 2.02, .25, { seg: 10, cast: false, receive: false });
  const potPlant = (() => {
    cyl(.17, .13, .34, 12, ceramic, -1.05, .17, -2.1);
    const leaves = [];
    [[0, .56, 0, .28], [.16, .74, .08, .19], [-.14, .7, -.05, .17], [.05, .9, -.02, .15]].forEach(([dx, y, dz, r]) => leaves.push(sphere(r, leafMats[1], -1.05 + dx, y, -2.1 + dz, { sy: 1.25, seg: 9 })));
    return leaves;
  })();

  /* ---------- passage entrance details ---------- */
  rbox(.32, .42, .88, .025, timberDark, -0.02, .22, 1.02);
  box(.34, .035, .92, paleWood, -0.02, .45, 1.02);
  [[-0.09, 1.14], [0.07, 1.27]].forEach(([x, z], i) => {
    rbox(.11, .035, .25, .015, timber, x, .018, z);
    box(.11, .02, .03, mat("#b55a42", { map: textures.fabric({ base: "#b55a42", rx: 1, ry: 1 }), roughness: .8 }), x, .046, z + (i ? .07 : -.07), { cast: false });
  });
  cyl(.08, .085, .45, 12, timberDark, -0.2, .225, 1.85);
  cyl(.014, .014, .82, 6, mat("#35506e", { map: textures.fabric({ base: "#35506e", rx: 1, ry: 3 }), roughness: .7 }), -0.2, .72, 1.86, { rz: .08 });
  cyl(.014, .014, .82, 6, mat("#8c4d3d", { map: textures.fabric({ base: "#8c4d3d", rx: 1, ry: 3 }), roughness: .7 }), -0.16, .72, 1.83, { rz: -.06 });
  plane(.34, .78, shojiMat, -0.39, 1.32, 1.02, { ry: M / 2 });

  /* ---------- renewed kitchen ---------- */
  const cabinet = mat("#d8cdb8", { map: textures.plaster({ photo: "plaster", base: "#d8cdb8", rx: 2, ry: 2, seed: 31 }), roughness: .6 });
  const cabinetFront = mat("#efe7d7", { map: textures.plaster({ photo: "plaster", base: "#efe7d7", rx: 2, ry: 1, seed: 33 }), roughness: .55 });
  const counter = mat("#cfc9bc", { map: textures.stone({ photo: "stonefloor", base: "#cfc9bc", dark: "#b2ac9e", light: "#e2dcd0", rx: 2, ry: 1 }), roughness: .55 });
  const backsplash = mat("#e9e3d6", { map: textures.tile({ photo: "walltile", base: "#e9e3d6", rx: 1, ry: 5 }), roughness: .45 });
  const knobMat = mat("#4a4c4f", { map: textures.stone({ photo: "metal", base: "#4a4c4f", rx: 1, ry: 1 }), metalness: .4, roughness: .5 });
  rbox(.42, .82, 1.63, .02, cabinet, 3.64, .49, 1.395);
  rbox(.48, .06, 1.66, .015, counter, 3.62, .93, 1.41);
  box(.36, .08, 1.56, timberDark, 3.66, .04, 1.395, { cast: false });
  box(.02, .52, 1.63, backsplash, 3.86, 1.26, 1.395, { cast: false });
  box(.36, .025, .54, steel, 3.62, .965, 1.62);
  box(.30, .014, .46, dark, 3.62, .98, 1.62, { cast: false });
  cyl(.016, .016, .27, 8, steel, 3.79, 1.10, 1.62);
  box(.03, .03, .2, steel, 3.71, 1.23, 1.62);
  [0.62, 1.1, 1.9].forEach(z => box(.02, .62, .02, timberDark, 3.42, .5, z, { cast: false }));
  [.88, 1.3, 1.78].forEach(z => box(.03, .025, .16, steel, 3.425, .68, z, { cast: false }));
  rbox(.3, .025, .22, .01, paleWood, 3.62, .9725, 2.04, { cast: false });
  cyl(.11, .06, .07, 12, ceramic, 3.62, .996, 1.1);
  rbox(2.62, .82, .42, .02, cabinet, 2.49, .49, .35);
  rbox(2.68, .06, .46, .015, counter, 2.49, .93, .35);
  box(2.52, .08, .36, timberDark, 2.49, .04, .35, { cast: false });
  [1.58, 2.49, 3.40].forEach(x => box(.8, .64, .025, cabinetFront, x, .47, .575, { cast: false }));
  [1.64, 2.55, 3.46].forEach(x => box(.18, .025, .03, steel, x, .74, .60, { cast: false }));
  box(.56, .025, .36, dark, 1.68, .965, .35);
  [[1.55, .35], [1.82, .35]].forEach(([x, z]) => cyl(.085, .085, .014, 16, knobMat, x, .986, z));
  cyl(.085, .075, .14, 14, steel, 2.2, 1.06, .35);
  cyl(.07, .06, .16, 14, ceramic, 2.55, 1.07, .35);
  [[.16, 1.45], [1.9, 1.45]].forEach(([z]) => cyl(.006, .006, .56, 4, steel, 3.40, .68, z, { cast: false }));
  box(.26, .035, 1.5, paleWood, 3.72, 1.72, 1.35, { cast: false });
  [[1.35, .3, "#c98b4b"], [1.35, .65, "#6c7b58"], [1.35, .98, "#b4573f"], [1.35, 1.3, "#d8c9ab"]].forEach(([z, x, c]) => cyl(.055, .05, .14, 10, mat(c, { map: textures.plaster({ base: c, seed: 14, rx: 1, ry: 1 }), roughness: .6 }), 3.68, 1.8075, x + .55));
  box(.28, .32, .22, paleWood, 3.74, 2.24, 1.35);
  [[1.22, "#d9d2c5"], [1.48, "#c2b8a6"]].forEach(([z, c]) => box(.06, .16, .16, mat(c, { map: textures.plaster({ base: c, seed: 15, rx: 1, ry: 1 }), roughness: .6, metalness: .2 }), 3.68, 1.8175, z));
  cyl(.012, .012, .58, 5, dark, 2.35, 2.54, 1.3, { cast: false });
  cyl(.22, .13, .18, 16, lampShade, 2.35, 2.21, 1.3);
  cylinderTowels();
  function cylinderTowels() {
    rbox(.24, .03, .5, .015, paleWood, 1.15, 1.02, 2.25);
    cyl(.055, .06, .14, 10, ceramic, 1.08, 1.11, 2.18);
    sphere(.1, leafMats[1], 1.08, 1.3, 2.18, { sy: 1.25, seg: 8 });
    rbox(.36, .82, .34, .02, cabinet, 1.75, .49, 2.36);
    rbox(.3, .33, .28, .02, mat("#e9e2d2", { map: textures.fabric({ photo: "linen", base: "#e9e2d2", rx: 2, ry: 2 }), roughness: .5 }), 1.75, 1.065, 2.36);
  }

  /* ---------- tiled bath with hinoki tub ---------- */
  box(.03, 1.95, 2.35, tileMat, 0.78, .98, -1.3, { cast: false });
  box(.03, 1.95, 2.35, tileMat, 3.84, .98, -1.3, { cast: false });
  box(2.4, 1.95, .03, tileMat, 2.3, .98, -2.56, { cast: false });
  /* north bath wall with a doorway between the timber posts (x 1.17..1.88) */
  box(.25, 1.95, .03, tileMat, 0.905, .98, 0.0, { cast: false });
  box(1.82, 1.95, .03, tileMat, 2.93, .98, 0.0, { cast: false });
  cylinderTub();
  function cylinderTub() {
    const bathWater = mat("#8fb3ac", { map: textures.water({ base: "#7d9b95", light: "#bfe0da", dark: "#4f6e69", rx: 2, ry: 2 }), roughness: .14, metalness: .2 });
    /* hinoki soaking tub */
    cyl(.57, .53, .62, 22, hinoki, 2.98, .31, -1.95);
    cyl(.59, .59, .05, 22, timber, 2.98, .21, -1.95, { cast: false });
    cyl(.59, .59, .05, 22, timber, 2.98, .54, -1.95, { cast: false });
    cyl(.48, .48, .025, 22, bathWater, 2.98, .625, -1.95, { cast: false });
    rbox(.66, .05, .78, .02, hinoki, 2.98, .68, -1.95, { ry: .1, cast: false });
    rbox(.16, .06, .05, .02, timberDark, 2.98, .735, -1.95, { ry: .1, cast: false });
    /* stool, bucket, shower and mirror */
    rbox(.4, .075, .3, .015, hinoki, 1.28, .23, -1.05);
    [[1.12, -0.93], [1.44, -0.93], [1.12, -1.17], [1.44, -1.17]].forEach(([x, z]) => box(.055, .2, .055, hinoki, x, .1, z));
    cyl(.14, .115, .2, 14, hinoki, 1.28, .1, -.72);
    cyl(.146, .121, .025, 14, timber, 1.28, .06, -.72, { cast: false });
    cyl(.13, .13, .015, 14, bathWater, 1.28, .2, -.72, { cast: false });
    cyl(.02, .02, .8, 6, steel, 0.82, 1.25, -1.08);
    box(.06, .05, .22, steel, 0.88, 1.63, -1.08, { rx: .35 });
    sphere(.06, steel, 0.94, 1.61, -1.01, { sy: .55, seg: 10 });
    box(.025, .68, .52, mirror, 0.80, 1.52, -1.08, { cast: false });
    box(.03, .74, .04, timber, 0.805, 1.52, -1.36, { cast: false });
    box(.03, .74, .04, timber, 0.805, 1.52, -0.80, { cast: false });
    box(.03, .04, .6, timber, 0.805, 1.87, -1.08, { cast: false });
    box(.03, .04, .6, timber, 0.805, 1.17, -1.08, { cast: false });
    box(.16, .03, .46, paleWood, 0.84, 1.14, -1.08, { cast: false });
    [[-1.25, "#c9a06b"], [-1.12, "#8fa08a"]].forEach(([z, c]) => cyl(.035, .04, .14, 8, mat(c, { map: textures.plaster({ base: c, seed: 17, rx: 1, ry: 1 }), roughness: .5 }), 0.86, 1.23, z));
    box(.04, .5, .28, whiteFabric, 3.80, 1.15, -0.42);
    cyl(.018, .018, .6, 6, steel, 3.805, 1.41, -0.42, { rx: M / 2 });
    /* soft steam puffs above the water */
  }
  const steam = [];
  for (let i = 0; i < 6; i++) {
    const m = sphere(.16 + (i % 3) * .04, basic("#ffffff", { transparent: true, opacity: .12, depthWrite: false }), 2.94 + Math.sin(i * 2.1) * .18, .82 + (i % 3) * .22, -1.92 + Math.cos(i * 1.7) * .16, { seg: 8, cast: false, receive: false });
    steam.push({ m, ph: i / 6, x: m.position.x, z: m.position.z });
  }

  /* ---------- upstairs loft ---------- */
  /* floor slab with stairwell opening */
  box(3.42, .16, 5.2, ceilingWood, -2.17, 2.92, 0);
  box(3.18, .16, 5.2, ceilingWood, 2.29, 2.92, 0);
  box(1.16, .16, 2.3, ceilingWood, 0.12, 2.92, 1.45);
  /* exposed ground-floor beams */
  [0.86, -0.86, -1.72].forEach(z => box(7.7, .12, .14, timberDark, 0, 2.77, z, { cast: false }));
  /* perimeter walls of the upper floor */
  box(.14, 2.45, 5.16, plaster, -3.95, 4.225, 0);
  box(.14, 2.45, 5.16, plaster, 3.95, 4.225, 0);
  box(1.28, 2.45, .14, plaster, -3.24, 4.225, 2.65);
  box(2.08, 2.45, .14, plaster, 2.84, 4.225, 2.65);
  box(4.4, .50, .14, plaster, -0.40, 3.25, 2.65);
  box(4.4, .60, .14, plaster, -0.40, 5.15, 2.65);
  box(2.48, 2.45, .14, plaster, -2.64, 4.225, -2.65);
  box(1.48, 2.45, .14, plaster, 3.14, 4.225, -2.65);
  box(1.0, .70, .14, plaster, 1.9, 3.35, -2.65);
  box(1.0, .75, .14, plaster, 1.9, 5.075, -2.65);
  /* back wall panel with a framed shoji window facing the garden */
  box(2.80, 2.45, .14, plaster, 0, 4.225, -2.65);
  plane(1.0, 1.1, shojiMat, -0.55, 4.25, -2.575);
  plane(1.0, 1.1, shojiMat, 0.55, 4.25, -2.575);
  [-1.085, 0, 1.085].forEach(x => box(.07, 1.26, .08, timber, x, 4.25, -2.56));
  box(2.24, .07, .08, timber, 0, 4.85, -2.56);
  box(2.24, .07, .08, timber, 0, 3.65, -2.56);
  for (let i = 0; i < 5; i++) plane(.86, 1.32, shojiMat, -2.17 + i * 0.88, 4.18, 2.61);
  [-2.6, -1.73, -0.86, 0.01, 0.89, 1.8].forEach(x => box(.07, 1.4, .1, timber, x, 4.18, 2.64));
  box(4.5, .1, .12, timber, -0.4, 3.53, 2.67);
  box(4.5, .1, .12, timber, -0.4, 4.87, 2.67);
  for (let x = -2.56; x <= 1.76; x += 0.14) box(.026, 1.26, .04, timberDark, x, 4.18, 2.72, { cast: false });
  [3.58, 4.18, 4.8].forEach(y => box(4.44, .05, .055, timber, -0.4, y, 2.73, { cast: false }));
  plane(.9, 1.0, shojiMat, 1.9, 4.22, -2.6);
  box(.07, 1.1, .16, timber, 1.4, 4.22, -2.62);
  box(.07, 1.1, .16, timber, 2.4, 4.22, -2.62);
  box(1.08, .08, .16, timber, 1.9, 4.76, -2.62);
  box(1.08, .08, .16, timber, 1.9, 3.70, -2.62);
  /* roof, gables, ridge and inner sloped ceiling */
  box(8.7, .15, 3.7, roofMat, 0, 6.02, 1.72, { rx: .33 });
  box(8.7, .15, 3.7, roofMat, 0, 6.02, -1.72, { rx: -.33 });
  box(8.84, .18, .30, ridgeMat, 0, 6.64, 0);
  [-4.42, 4.42].forEach(x => rbox(.24, .28, .46, .03, ridgeMat, x, 6.64, 0, { cast: false }));
  for (let x = -4.0; x <= 4.01; x += 0.5) {
    rbox(.07, .08, .4, .012, timberDark, x, 5.36, 3.3, { rx: .33, cast: false });
    rbox(.07, .08, .4, .012, timberDark, x, 5.36, -3.3, { rx: -.33, cast: false });
  }
  cyl(.055, .055, 8.7, 8, steel, 0, 5.3, 3.52, { rz: M / 2, cast: false });
  cyl(.055, .055, 8.7, 8, steel, 0, 5.3, -3.52, { rz: M / 2, cast: false });
  [[-4.06, 2.74], [4.06, 2.74], [-4.06, -2.74], [4.06, -2.74]].forEach(([x, z]) => cyl(.03, .03, 2.72, 6, steel, x, 1.36, z, { cast: false }));
  box(8.7, .12, .14, timberDark, 0, 5.39, 3.44);
  box(8.7, .12, .14, timberDark, 0, 5.39, -3.44);
  const gShape = new T.Shape(); gShape.moveTo(-2.72, 5.45); gShape.lineTo(2.72, 5.45); gShape.lineTo(0, 6.62); gShape.closePath();
  const gGeo = new T.ShapeGeometry(gShape);
  [-3.93, 3.93].forEach(x => {
    const m = new T.Mesh(gGeo, mat("#e9e1d2", { map: textures.plaster({ base: "#e9e1d2", rx: 1, ry: 1, seed: 12 }), roughness: .92, side: "double" }));
    m.rotation.y = M / 2; m.position.x = x; ctx.add(m, { cast: false, receive: false });
  });
  box(7.78, .045, 3.48, ceilingWood, 0, 5.92, 1.66, { rx: .33, cast: false });
  box(7.78, .045, 3.48, ceilingWood, 0, 5.92, -1.66, { rx: -.33, cast: false });
  for (let x = -3.6; x <= 3.61; x += 0.72) {
    box(.055, .09, 3.5, timber, x, 5.85, 1.66, { rx: .33, cast: false });
    box(.055, .09, 3.5, timber, x, 5.85, -1.66, { rx: -.33, cast: false });
  }
  [-1.5, 0, 1.5].forEach(z => box(7.78, .15, .16, timberDark, 0, 5.08, z, { cast: false }));
  box(.18, 2.44, .18, timber, -3.95, 4.21, 2.65);
  box(.18, 2.44, .18, timber, 3.95, 4.21, 2.65);
  box(.18, 2.44, .18, timber, -3.95, 4.21, -2.65);
  box(.18, 2.44, .18, timber, 3.95, 4.21, -2.65);
  /* loft floor finish, tatami area and stairwell rail */
  box(3.4, .045, 3.5, tatamiMat, -1.15, 3.025, 0.1, { cast: false, receive: true });
  [[-1.6, 0.1], [-0.6, 0.1], [0.4, 0.1], [1.8, 0.1]].forEach(([z]) => box(3.4, .012, .035, tatamiEdge, -1.15, 3.053, z, { cast: false, receive: false }));
  box(.035, .012, 3.5, tatamiEdge, -1.15, 3.053, 0.1, { cast: false, receive: false });
  [-0.42, 0.12, 0.66].forEach(x => cyl(.03, .03, .9, 8, timber, x, 3.45, 0.32));
  box(1.18, .07, .07, timber, 0.12, 3.9, 0.32);
  cyl(.03, .03, .9, 8, timber, -0.42, 3.45, -2.3);
  cyl(.03, .03, .9, 8, timber, 0.66, 3.45, -2.3);
  /* loft furniture: low table, cushions, futons, chest and desk */
  rbox(.95, .065, .65, .02, timberDark, -1.35, 3.35, 0.25);
  [[-1.74, 0.03], [-0.96, 0.03], [-1.74, 0.47], [-0.96, 0.47]].forEach(([x, z]) => box(.06, .28, .06, timberDark, x, 3.18, z));
  rbox(.6, .08, .6, .035, indigo, -1.35, 3.08, 0.95);
  rbox(.6, .08, .6, .035, ochre, -2.35, 3.08, 0.25);
  rbox(.8, .22, 1.85, .05, whiteFabric, -3.36, 3.11, -0.35);
  rbox(.78, .1, .55, .04, indigo, -3.36, 3.27, -0.85);
  rbox(1.2, .92, .5, .025, mat("#5b3f2c", { map: textures.wood({ base: "#5b3f2c", dark: "#3d2a1c", light: "#76563d", planks: 5, rx: 1, ry: 2, seed: 23 }), roughness: .76 }), -0.55, 3.46, -2.14);
  rbox(.9, .06, .5, .02, paleWood, 1.5, 3.66, 1.95);
  [[1.13, 1.76], [1.87, 1.76], [1.13, 2.14], [1.87, 2.14]].forEach(([x, z]) => box(.055, .64, .055, timberDark, x, 3.32, z));
  rbox(.42, .28, .34, .03, whiteFabric, 1.6, 3.82, 1.98);
  cyl(.09, .075, .1, 12, ceramic, 1.08, 3.74, 1.98);
  cyl(.055, .06, .3, 10, ceramic, -3.55, 3.15, 1.95);
  sphere(.2, leafMats[1], -3.55, 3.4, 1.95, { sy: 1.25, seg: 9 });
  cyl(.012, .012, 1.78, 5, dark, -0.85, 5.51, 0.25, { cast: false });
  cyl(.23, .14, .2, 16, lampShade, -0.85, 4.52, 0.25);

  /* ---------- rear garden with maple, lantern and bamboo fence ---------- */
  const rockMat = mat("#8a8a7c", { map: textures.gravel({ photo: "mossyrock", base: "#8a8a7c", dark: "#5d6252", light: "#a9ad98", rx: 2, ry: 2 }), roughness: .95 });
  const barkMat = mat("#5b4939", { map: textures.wood({ photo: "bark", base: "#5b4939", dark: "#3a2f25", light: "#7a6450", rx: 1, ry: 3 }), roughness: .9 });
  const fenceMat = mat("#b6a376", { map: textures.wood({ photo: "bamboo", base: "#b6a376", rx: 1, ry: 3 }), roughness: .82 });
  const fenceRail = mat("#a89468", { map: textures.wood({ photo: "bamboo", base: "#a89468", rx: 3, ry: 1 }), roughness: .82 });
  plane(4.2, 3.6, mat("#ffffff", { map: textures.grass({ photo: "grass", base: "#6f8452", dark: "#4e603d", light: "#8b9f69", rx: 4, ry: 4 }), roughness: .96 }), -2.0, 0.0, -4.62, { rx: -M / 2, cast: false });
  [[-2.0, -2.95, .52], [-1.75, -3.55, .5], [-2.2, -4.1, .46]].forEach(([x, z, w]) => box(w, .045, .34, stoneMat, x, .02, z, { cast: false }));
  [[-3.15, -4.4], [-1.4, -5.0], [-0.6, -3.9], [-3.5, -5.3], [-2.5, -5.6]].forEach(([x, z], i) => sphere(.28 + (i % 3) * .07, leafMats[i % 2], x, .2, z, { sx: 1.25, sy: .65, sz: 1.05, seg: 9, cast: false }));
  [[-0.35, -4.7, .26], [-3.95, -3.55, .22], [0.05, -5.35, .2], [-1.9, -5.45, .24]].forEach(([x, z, r]) => sphere(r, rockMat, x, r * .42, z, { sx: 1.3, sy: .72, sz: 1.05, seg: 9, cast: false }));
  /* autumn maple */
  cyl(.09, .15, 2.15, 9, barkMat, -3.15, 1.08, -4.55);
  cyl(.035, .065, 1.25, 7, barkMat, -2.85, 2.0, -4.35, { rz: -.55, rx: .3 });
  cyl(.03, .055, 1.1, 7, barkMat, -3.45, 2.05, -4.7, { rz: .5, rx: -.2 });
  [[-3.15, 2.55, -4.55, .62, 2], [-2.55, 2.35, -4.2, .46, 3], [-3.7, 2.45, -4.8, .45, 2], [-2.95, 2.95, -4.65, .42, 3], [-3.45, 2.15, -4.3, .36, 3], [-2.25, 2.05, -4.5, .3, 2]].forEach(([x, y, z, r, t]) => sphere(r, leafMats[t], x, y, z, { sx: 1.15, sy: .72, sz: 1.05, seg: 10, cast: false }));
  /* stone lantern with an open firebox */
  cyl(.28, .34, .16, 12, stoneMat, -1.05, .08, -4.85);
  cyl(.1, .13, .85, 10, stoneMat, -1.05, .58, -4.85);
  box(.46, .1, .46, stoneMat, -1.05, 1.05, -4.85);
  [[-1.17, -4.97], [-1.17, -4.73], [-0.93, -4.97], [-0.93, -4.73]].forEach(([x, z]) => box(.055, .3, .055, stoneMat, x, 1.25, z));
  box(.26, .24, .26, mat("#ffe0a8", { roughness: .7, emissive: "#ffc274", emissiveIntensity: .55, map: textures.plaster({ photo: "paper", base: "#ffe0a8", rx: 1, ry: 1 }) }), -1.05, 1.245, -4.85, { cast: false });
  box(.34, .05, .34, stoneMat, -1.05, 1.42, -4.85, { cast: false });
  cyl(.06, .3, .2, 6, stoneMat, -1.05, 1.53, -4.85);
  sphere(.07, stoneMat, -1.05, 1.67, -4.85, { seg: 9 });
  /* bamboo fence at the back and side of the garden */
  for (let x = -4.15; x <= 0.3; x += 0.74) cyl(.035, .04, 1.5, 7, fenceMat, x, .75, -5.9);
  [0.45, 0.95, 1.42].forEach(y => cyl(.025, .025, 4.7, 6, fenceRail, -1.9, y, -5.86, { rz: M / 2 }));
  [-3.2, -4.4, -5.5].forEach(z => cyl(.035, .04, 1.5, 7, fenceMat, -4.22, .75, z));
  [0.45, 0.95, 1.42].forEach(y => cyl(.025, .025, 2.7, 6, fenceRail, -4.24, y, -4.35, { rx: M / 2 }));

  /* ---------- animation: noren, steam, potted leaves ---------- */
  const leafBase = potPlant.map(m => m.rotation.z);
  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < norenPanels.length; i++) {
      const n = norenPanels[i];
      n.m.rotation.x = Math.sin(t * 1.15 + n.ph) * .055 + Math.sin(t * 2.1 + n.ph * .7) * .02;
    }
    for (let i = 0; i < steam.length; i++) {
      const s = steam[i], p = ((t * .16 + s.ph) % 1 + 1) % 1;
      s.m.position.y = .72 + p * 1.18;
      s.m.position.x = s.x + Math.sin(p * 6.2 + i * 1.4) * .12;
      s.m.position.z = s.z + Math.cos(p * 5.1 + i) * .08;
      const sc = .65 + p * .9;
      s.m.scale.set(sc, sc * .9, sc);
      s.m.material.opacity = Math.sin(p * M) * .11;
    }
    for (let i = 0; i < spoutSteam.length; i++) {
      const s = spoutSteam[i], p = ((t * .22 + s.ph) % 1 + 1) % 1;
      s.m.position.y = .72 + p * .85;
      s.m.position.x = -3.74 - p * .18 + Math.sin(p * 5 + i) * .07;
      const sc = .7 + p * 1.3;
      s.m.scale.set(sc, sc * .85, sc);
      s.m.material.opacity = Math.sin(p * M) * .10;
    }
    for (let i = 0; i < potPlant.length; i++) potPlant[i].rotation.z = leafBase[i] + Math.sin(t * .7 + i * 1.3) * .028;
    livingLamp.intensity = .78;
    kitchenLamp.intensity = .65;
    bathLamp.intensity = .55;
    loftLamp.intensity = .62;
  });

  return {
    fov: 62,
    exposure: .94,
    shots: [
      { key: "Lane", title: "A tiled townhouse on a Takeo lane", text: "A tiled timber townhouse on a quiet lane in Takeo, with lattice fronts and a warm lantern beside the sliding door.", eye: V(-2.4, 1.7, 6.35), look: V(0.25, 2.35, 2.0), hold: 3.4 },
      { key: "Passage", title: "Stone slabs and timber at the entrance", text: "Inside the entrance, stone slabs run past the shoe step toward the timber stairs, with the living room open to the left.", eye: V(0.18, 1.62, 2.05), look: V(0.16, 1.15, -1.4), hold: 3.0, travel: 5.0, via: [V(0.42, 1.66, 4.8), V(0.34, 1.63, 3.25), V(0.28, 1.62, 2.45)] },
      { key: "Living", title: "Tatami, tea and the garden screen", text: "Tatami mats, a low table and tea set fill the living room, while paper screens frame the small maple garden beyond.", eye: V(-0.82, 1.6, 1.62), look: V(-2.45, 0.9, -1.45), hold: 3.1, travel: 4.4, via: [V(0.05, 1.62, 1.35), V(-0.75, 1.6, 1.3)] },
      { key: "Kitchen", title: "The renewed kitchen", text: "The renewed kitchen pairs pale counters and a steel sink with open shelves, bowls and a window onto the street.", eye: V(1.35, 1.62, 1.88), look: V(3.25, 1.02, 0.82), hold: 3.0, travel: 4.0 },
      { key: "Bath", title: "Hinoki tub and hot-spring steam", text: "A hinoki soaking tub fills the tiled bath, with a low stool, bucket and soft steam from the hot-spring water.", eye: V(1.42, 1.6, -0.62), look: V(2.92, 0.9, -1.98), hold: 3.1, travel: 4.4 },
      { key: "Loft", title: "Upstairs under the roof beams", text: "Upstairs, tatami, a low table and folded futons sit under exposed beams and a wide shoji window facing the lane.", eye: V(2.2, 4.68, 1.35), look: V(-1.2, 3.55, -0.85), hold: 3.2, travel: 5.2, via: [V(1.05, 1.62, -0.4), V(0.18, 1.62, 0.18), V(0.18, 2.35, -0.9), V(0.2, 3.45, -2.15), V(0.55, 4.15, -1.9)] }
    ]
  };
};
