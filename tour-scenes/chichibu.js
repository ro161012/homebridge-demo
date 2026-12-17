/* Chichibu, Saitama — invented mountain merchant house (machiya, dark timber front).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["chichibu"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light, tex } = ctx;
  const M = Math.PI;
  const ET = .14;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Sky and cool mountain morning over the Chichibu hills */
  sky("#8fb4cf", "#d7e3df", "#e8e4d2", { fog: "#d7e1dd", fogNear: 26, fogFar: 112 });
  light.hemi("#d5e8f6", "#5e5142", .54);
  light.dir("#ffe2b4", 2.1, 9, 12, 9.5, { tx: 0, ty: 1.2, tz: -.8, size: 16, map: 1024 });

  /* Palette and surfaces */
  const darkWood = mat("#3b2c21", { map: textures.wood({ base: "#3b2c21", dark: "#221811", light: "#584434", planks: 4, rx: 2, ry: 2, seed: 3 }), roughness: .82 });
  const beamMat = mat("#2d2017", { roughness: .8 });
  const midWood = mat("#7a593e", { map: textures.wood({ base: "#7a593e", dark: "#543a27", light: "#9c7755", planks: 5, rx: 2, ry: 2, seed: 5 }), roughness: .76 });
  const floorWood = mat("#a5794e", { map: textures.wood({ base: "#a5794e", dark: "#7d5837", light: "#c3986a", planks: 7, rx: 3, ry: 3, seed: 8 }), roughness: .68 });
  const plasterMat = mat("#e7dece", { map: textures.plaster({ base: "#e7dece", seed: 7, rx: 2, ry: 2 }), roughness: .93 });
  const plasterIn = mat("#efe7d8", { map: textures.plaster({ base: "#efe7d8", seed: 11, rx: 2, ry: 1 }), roughness: .94 });
  const ceilingMat = mat("#8b6e52", { map: textures.wood({ base: "#8b6e52", dark: "#654d38", light: "#a98a6a", planks: 8, rx: 4, ry: 4, seed: 14 }), roughness: .86 });
  const roofMat = mat("#404b53", { map: textures.tile({ photo: false, base: "#404b53", dark: "#252e34", light: "#66737e", rx: 5, ry: 3 }), roughness: .76 });
  const roofDark = mat("#2a3238", { roughness: .72 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ base: "#8f8b80", dark: "#646158", light: "#b0aa9d", rx: 2, ry: 2 }), roughness: .94 });
  const earthMat = mat("#8b7b66", { map: textures.gravel({ base: "#8b7b66", dark: "#6b5d4c", light: "#aa9980", rx: 4, ry: 4 }), roughness: .96 });
  const grassMat = mat("#5d7c45", { map: textures.grass({ base: "#5d7c45", dark: "#3e5d30", light: "#7e9c5f", rx: 8, ry: 6 }), roughness: .96 });
  const mossMat = mat("#4c6a3f", { map: textures.grass({ base: "#4c6a3f", dark: "#324a2a", light: "#6c8a58", rx: 5, ry: 4, seed: 17 }), roughness: .97 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ base: "#b0a678", dark: "#74714b", rx: 2, ry: 2 }), roughness: .95 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5, paper: "#f5efdf", frame: "#3a2c21" }), roughness: .92, emissive: "#fff0d2", emissiveIntensity: .16, side: "double" });
  const glassMat = basic("#cfe0e6", { transparent: true, opacity: .16, depthWrite: false, side: "double", fog: false });
  const indigo = mat("#3b4c63", { map: textures.fabric({ photo: false, base: "#3b4c63", dark: "#293749", light: "#546b88", rx: 3, ry: 3 }), roughness: .94 });
  const rust = mat("#a65d3e", { map: textures.fabric({ photo: false, base: "#a65d3e", dark: "#7c4029", light: "#c57c5b", rx: 3, ry: 3 }), roughness: .94 });
  const white = mat("#efece4", { roughness: .55 });
  const steel = mat("#a5abad", { roughness: .36, metalness: .62 });
  const ink = mat("#2b2d2f", { roughness: .5, metalness: .18 });
  const ceramic = mat("#44545a", { roughness: .34 });
  const bathTileTex = tex(64, 64, (g, w, h) => {
    g.fillStyle = "#dcd8ca"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#aaa38f"; g.lineWidth = 1.2;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? "rgba(90,82,64,.07)" : "rgba(255,252,244,.12)"; g.fillRect((i * 13) % w, (i * 29) % h, 2, 2); }
  }, { rx: 4, ry: 4 });
  const bathTile = mat("#e3dfd2", { map: bathTileTex, roughness: .5 });

  /* Small helpers */
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t || ET, m || plasterMat, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t || ET, y1 - y0, z1 - z0, m || plasterMat, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  function latticeWindow(x0, x1, y0, y1, cols) {
    const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    plane(w - .06, h - .06, shojiMat, cx, cy, 3.005, { cast: false });
    box(w + .14, .09, .13, darkWood, cx, y0 - .04, 3.075);
    box(w + .14, .09, .13, darkWood, cx, y1 + .04, 3.075);
    box(.08, h + .14, .13, darkWood, x0 - .03, cy, 3.075);
    box(.08, h + .14, .13, darkWood, x1 + .03, cy, 3.075);
    for (let i = 1; i < cols; i++) box(.048, h, .07, darkWood, x0 + (w * i) / cols, cy, 3.1, { cast: false });
    box(w, .045, .075, darkWood, cx, cy, 3.1, { cast: false });
  }
  const treeMats = [mat("#3c624a", { roughness: .95 }), mat("#466f54", { roughness: .95 }), mat("#335641", { roughness: .95 })];
  function cedar(x, z, h, tone) {
    cyl(.08, .12, h * .46, 7, darkWood, x, h * .23, z, { cast: false, receive: false });
    const m = treeMats[tone % 3], rad = h * .19;
    for (let k = 0; k < 4; k++) cyl(0, rad * (1 - k * .21), h * (.30 - k * .035), 10, m, x + (k % 2 ? .05 : -.04) * (1 + k * .2), h * (.40 + k * .16), z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    cyl(.02, rad * .26, h * .16, 10, m, x, h * .9, z, { cast: false, receive: false });
  }

  /* ---------- valley floor, street, mountains and cedars ---------- */
  plane(200, 200, grassMat, 0, -.05, -18, { rx: -M / 2, cast: false });
  const laneTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = "#85847f"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 5; c++) {
        const x = c * 26 - (r % 2) * 13, y = r * 16;
        g.fillStyle = (r + c) % 3 ? "#94938d" : "#7b7a75";
        g.fillRect(x + 1, y + 1, 24, 14);
        g.fillStyle = "rgba(40,42,40,.24)"; g.fillRect(x, y + 15, 26, 1.4);
      }
    }
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? "rgba(220,220,212,.10)" : "rgba(40,42,40,.12)"; g.fillRect((i * 19) % w, (i * 31) % h, 2, 2); }
  }, { rx: 12, ry: 1 });
  plane(60, 2.5, mat("#ffffff", { map: laneTex, roughness: .92 }), 0, .012, 5.5, { rx: -M / 2, cast: false });
  box(60, .09, .16, stoneMat, 0, .04, 4.16, { cast: false });
  box(60, .08, .16, stoneMat, 0, .036, 6.84, { cast: false });
  box(10.8, .035, 1.05, earthMat, 0, .025, 3.55, { cast: false });
  box(1.4, .06, .5, stoneMat, -4.1, .05, 3.95, { cast: false });
  box(.9, .05, .42, stoneMat, .55, .045, 3.82, { cast: false });
  /* garden ground behind the house */
  plane(9.2, 5.9, mossMat, -.65, .03, -7.55, { rx: -M / 2, cast: false });
  plane(2.6, 1.1, earthMat, -4.0, .045, -5.12, { rx: -M / 2, cast: false });
  /* distant ridges and forested hills */
  const hillCols = ["#58746b", "#4d6a60", "#607c6e", "#425f58"];
  [[-30, 7, -52, 20, 1.3, .42], [-6, 8.6, -60, 24, 1.25, .44], [22, 6.5, -48, 19, 1.15, .40], [44, 5.2, -34, 16, 1.1, .36], [-46, 5.6, -30, 17, 1.05, .38]].forEach(([x, y, z, r, sx, sy], i) => {
    sphere(r, mat(hillCols[i % 4], { roughness: .96 }), x, y, z, { sx, sy, sz: .8, seg: 20, cast: false, receive: false });
  });
  [[-15, -16, 7.5, 0], [-12.2, -23, 9.0, 1], [-8, -29, 8.2, 2], [10, -25, 9.2, 0], [13.5, -18, 8.4, 1], [16, -10, 7.6, 2], [-16, -4, 7.2, 1], [18, 2, 7.8, 0], [19, 12, 8.2, 2], [-17, 13, 7.4, 0], [-7.5, -11.5, 6.8, 2], [8.5, -10.5, 7.0, 1]].forEach(t => cedar(t[0], t[1], t[2], t[3]));
  /* neighbouring townhouses on the lane */
  function neighbour(x, body, roof) {
    box(4.4, 4.9, 5.6, mat(body, { map: textures.plaster({ base: body, rx: 2, ry: 2, seed: Math.round(x) }), roughness: .93 }), x, 2.45, -.3, { cast: false });
    box(4.8, .16, 6.4, mat(roof, { roughness: .82 }), x, 5.2, -.3, { cast: false });
    box(4.55, .9, .1, darkWood, x, 2.1, 2.55, { cast: false });
    box(4.4, 1.25, .08, basic("#3e3228"), x, 3.35, 2.55, { cast: false });
    for (let i = 0; i < 9; i++) box(.05, 1.2, .06, midWood, x - 1.9 + i * .475, 3.35, 2.6, { cast: false });
    box(4.0, 1.3, .08, shojiMat, x, 1.0, 2.55, { cast: false });
  }
  neighbour(-11.6, "#ddd5c5", "#3c464e");
  neighbour(11.4, "#e2dacb", "#444e55");
  /* utility pole and wires on the lane edge */
  cyl(.11, .14, 6.9, 8, mat("#8d8a82", { roughness: .95 }), -8.4, 3.45, 6.55);
  box(1.35, .07, .07, beamMat, -8.4, 6.3, 6.55);
  cyl(.012, .012, 42, 4, ink, -8.75, 6.3, 6.55, { rx: M / 2, cast: false });
  cyl(.012, .012, 42, 4, ink, -8.05, 6.3, 6.55, { rx: M / 2, cast: false });

  /* ---------- house shell: foundation, ground floor and shopfront ---------- */
  box(10.7, .15, 7.8, stoneMat, 0, .075, -.8, { cast: false });
  wallX(-5.2, -4.7, 3.0, 0, 2.72, ET, darkWood);
  wallX(-4.7, -3.5, 3.0, 2.08, 2.72, ET, darkWood);
  wallX(-3.5, -2.75, 3.0, 0, 2.72, ET, darkWood);
  wallX(-2.6, -0.2, 3.0, 0, .88, ET, darkWood);
  wallX(-2.6, -0.2, 3.0, 2.4, 2.72, ET, darkWood);
  wallX(-2.75, -2.6, 3.0, 0, 2.72, .2, beamMat);
  wallX(-0.2, -0.05, 3.0, 0, 2.72, ET, darkWood);
  wallX(-0.05, 1.15, 3.0, 2.12, 2.72, ET, darkWood);
  wallX(1.15, 1.3, 3.0, 0, 2.72, ET, darkWood);
  wallX(1.3, 4.1, 3.0, 0, .92, ET, darkWood);
  wallX(1.3, 4.1, 3.0, 2.4, 2.72, ET, darkWood);
  wallX(4.1, 5.2, 3.0, 0, 2.72, ET, darkWood);
  latticeWindow(-2.6, -0.2, .9, 2.38, 11);
  latticeWindow(1.3, 4.1, .94, 2.38, 14);
  /* front door frame (passage) and shop door frame */
  [3.0].forEach(() => {
    box(.14, 2.18, .22, darkWood, -4.72, 1.09, 3.0);
    box(.14, 2.18, .22, darkWood, -3.48, 1.09, 3.0);
    box(1.38, .12, .24, darkWood, -4.1, 2.14, 3.0);
    box(.14, 2.2, .22, darkWood, -.07, 1.1, 3.0);
    box(.14, 2.2, .22, darkWood, 1.17, 1.1, 3.0);
    box(1.38, .12, .24, darkWood, .55, 2.16, 3.0);
  });
  /* back and side walls */
  wallX(-5.2, -4.5, -4.6, 0, 2.72, ET, darkWood);
  wallX(-4.5, -3.4, -4.6, 2.08, 2.72, ET, darkWood);
  wallX(-3.4, -2.5, -4.6, 0, 2.72, ET, plasterMat);
  wallX(-2.5, -0.2, -4.6, 0, 1.16, ET, plasterMat);
  wallX(-2.5, -0.2, -4.6, 2.14, 2.72, ET, plasterMat);
  wallX(-0.2, 5.2, -4.6, 0, 2.72, ET, plasterMat);
  box(ET, 2.72, 7.74, plasterMat, -5.2, 1.36, -.8);
  box(ET, 2.72, 7.74, plasterMat, 5.2, 1.36, -.8);
  /* dark timber posts, beams and sills around the shell */
  [[-5.16, 3.0], [5.16, 3.0], [-5.16, -4.56], [5.16, -4.56], [-2.75, 3.02], [-.15, 3.02], [1.22, 3.02], [4.14, 3.02]].forEach(([x, z]) => box(.2, 2.76, .2, darkWood, x, 1.38, z));
  box(10.5, .16, .16, darkWood, 0, 2.64, 3.04);
  box(10.5, .14, .14, darkWood, 0, 2.64, -4.62);
  box(.16, .16, 7.7, darkWood, -5.22, 2.64, -.8);
  box(.16, .16, 7.7, darkWood, 5.22, 2.64, -.8);
  box(.14, .5, 7.7, darkWood, -5.23, .38, -.8);
  box(.14, .5, 7.7, darkWood, 5.23, .38, -.8);
  box(10.5, .26, .18, darkWood, 0, 2.85, 3.0);
  box(10.5, .26, .18, darkWood, 0, 2.85, -4.6);
  box(.18, .26, 7.8, darkWood, -5.2, 2.85, -.8);
  box(.18, .26, 7.8, darkWood, 5.2, 2.85, -.8);
  /* back doorway and kitchen window */
  box(.14, 2.16, .22, darkWood, -4.52, 1.08, -4.6);
  box(.14, 2.16, .22, darkWood, -3.38, 1.08, -4.6);
  box(1.28, .12, .24, darkWood, -3.95, 2.14, -4.6);
  plane(2.26, .94, glassMat, -1.35, 1.65, -4.59, { cast: false });
  box(.08, 1.04, .16, darkWood, -2.52, 1.65, -4.59);
  box(.08, 1.04, .16, darkWood, -1.35, 1.65, -4.59, { cast: false });
  box(.08, 1.04, .16, darkWood, -.18, 1.65, -4.59);
  box(2.46, .08, .18, darkWood, -1.35, 1.14, -4.58);
  box(2.46, .08, .18, darkWood, -1.35, 2.16, -4.58);
  box(.06, .94, .14, darkWood, -1.95, 1.65, -4.58, { cast: false });
  box(.06, .94, .14, darkWood, -.75, 1.65, -4.58, { cast: false });
  /* earthen passage sliding door parked at the back */
  box(.94, 2.0, .055, darkWood, -3.9, 1.16, -4.68, { ry: .1, cast: false });
  box(.76, 1.72, .06, glassMat, -3.9, 1.16, -4.66, { ry: .1, cast: false });

  /* roof, gables, upper walls and front eave */
  box(10.3, .08, 7.5, ceilingMat, 0, 5.1, -.8, { cast: false });
  wallX(-5.2, -2.2, 3.0, 2.96, 5.06, ET, plasterMat);
  wallX(-2.2, -.2, 3.0, 2.96, 3.7, ET, plasterMat);
  wallX(-2.2, -.2, 3.0, 4.64, 5.06, ET, plasterMat);
  wallX(-.2, 1.1, 3.0, 2.96, 5.06, ET, plasterMat);
  wallX(1.1, 3.2, 3.0, 2.96, 3.7, ET, plasterMat);
  wallX(1.1, 3.2, 3.0, 4.64, 5.06, ET, plasterMat);
  wallX(3.2, 5.2, 3.0, 2.96, 5.06, ET, plasterMat);
  latticeWindow(-2.2, -.2, 3.72, 4.62, 8);
  latticeWindow(1.1, 3.2, 3.72, 4.62, 9);
  wallX(-5.2, -1.7, -4.6, 2.96, 5.06, ET, plasterMat);
  wallX(-1.7, .9, -4.6, 2.96, 3.72, ET, plasterMat);
  wallX(-1.7, .9, -4.6, 4.74, 5.06, ET, plasterMat);
  wallX(.9, 5.2, -4.6, 2.96, 5.06, ET, plasterMat);
  box(ET, 2.1, 7.74, plasterMat, -5.2, 4.0, -.8);
  box(ET, 2.1, 7.74, plasterMat, 5.2, 4.0, -.8);
  box(.2, 2.2, .2, darkWood, -5.17, 4.0, 3.02);
  box(.2, 2.2, .2, darkWood, 5.17, 4.0, 3.02);
  box(.2, 2.2, .2, darkWood, -5.17, 4.0, -4.56);
  box(.2, 2.2, .2, darkWood, 5.17, 4.0, -4.56);
  box(10.5, .16, .16, darkWood, 0, 5.02, 3.04);
  box(10.5, .16, .16, darkWood, 0, 5.02, -4.62);
  box(11.2, .16, 4.55, roofMat, 0, 5.62, 1.35, { rx: .257 });
  box(11.2, .16, 4.55, roofMat, 0, 5.62, -2.95, { rx: -.257 });
  cyl(.16, .16, 11.35, 10, roofDark, 0, 6.2, -.8, { rz: M / 2 });
  [-4.9, -2.6, -.8, 1.2, 3.6, 4.9].forEach(x => box(.12, .1, 4.5, roofDark, x, 5.73, 1.35, { rx: .257, cast: false }));
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.0, 5.12); gableShape.lineTo(4.6, 5.12); gableShape.lineTo(.8, 6.2); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#e7dece", { map: textures.plaster({ base: "#e7dece", seed: 7 }), roughness: .92, side: "double" });
  [-5.21, 5.21].forEach(x => { const g = new T.Mesh(gableGeo, gableMat); g.position.x = x; g.rotation.y = M / 2; ctx.scene.add(g); });
  box(10.8, .08, 1.38, roofMat, 0, 2.82, 3.64, { rx: .183 });
  box(10.72, .04, 1.3, ceilingMat, 0, 2.765, 3.63, { rx: .183, cast: false });
  [-4.8, -2.7, -.1, 1.25, 4.1, 4.9].forEach(x => box(.11, .11, .9, darkWood, x, 2.72, 3.45));
  /* signboard, noren and shopfront details */
  const signTex = tex(64, 160, (g, w, h) => {
    g.fillStyle = "#2b1d14"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#c9b38a"; g.lineWidth = 2; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "#efe2c2"; g.font = "bold 21px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
    "CHICHIBU".split("").forEach((ch, i) => g.fillText(ch, w / 2, 18 + i * 17));
  }, { rx: 1, ry: 1 });
  box(.5, 1.14, .05, darkWood, -3.12, 1.72, 3.06);
  plane(.42, 1.06, mat("#ffffff", { map: signTex, roughness: .82 }), -3.12, 1.72, 3.09);
  const norenPanels = [];
  for (let i = 0; i < 4; i++) {
    const p = box(.275, .68, .014, indigo, .0 + i * .3, 1.76, 3.145, { cast: false });
    norenPanels.push({ m: p, ph: i * .7, ry: (i % 2 ? .05 : -.04) });
  }
  box(1.22, .045, .05, darkWood, .56, 2.1, 3.12);
  cyl(.16, .12, .34, 12, ceramic, -2.9, .36, 3.55);
  sphere(.24, mat("#4d7040", { roughness: .95 }), -2.9, .76, 3.55, { sy: .9, seg: 9 });
  sphere(.17, mat("#5e8550", { roughness: .95 }), -2.77, .9, 3.6, { sy: .85, seg: 8 });
  box(1.15, .09, .42, midWood, 3.2, .44, 3.7);
  box(.09, .4, .36, darkWood, 2.72, .24, 3.7);
  box(.09, .4, .36, darkWood, 3.68, .24, 3.7);
  cyl(.09, .09, .4, 10, white, 2.85, .68, 3.68);
  [[2.8, .92, 3.68, .14], [2.94, 1.02, 3.66, .11], [2.86, 1.12, 3.7, .09]].forEach(([x, y, z, r]) => sphere(r, mat("#e7e3d8", { roughness: .8 }), x, y, z, { sy: .9, seg: 8 }));

  /* ---------- ground-floor floors and partitions ---------- */
  plane(1.86, 7.28, earthMat, -4.08, .158, -.8, { rx: -M / 2, cast: false });
  plane(3.88, 3.98, tatamiMat, -1.05, .162, .85, { rx: -M / 2, cast: false });
  box(.05, .02, 3.94, beamMat, -2.05, .166, .85, { cast: false });
  box(3.84, .02, .05, beamMat, -1.05, .166, .85, { cast: false });
  plane(3.94, 3.22, floorWood, -1.0, .162, -2.83, { rx: -M / 2, cast: false });
  plane(4.02, 4.26, floorWood, 3.02, .162, .69, { rx: -M / 2, cast: false });
  plane(1.84, 2.86, bathTile, 4.11, .164, -2.99, { rx: -M / 2, cast: false });

  /* passage wall x = -3.07, with doors to the kitchen and living room */
  wallZ(-4.45, -3.3, -3.07, .16, 2.72, .12, plasterIn);
  wallZ(-3.3, -2.1, -3.07, 2.08, 2.72, .12, plasterIn);
  wallZ(-2.1, .3, -3.07, .16, 2.72, .12, plasterIn);
  wallZ(.3, 1.8, -3.07, 2.08, 2.72, .12, plasterIn);
  wallZ(1.8, 2.85, -3.07, .16, 2.72, .12, plasterIn);
  [[-3.3, -2.1], [.3, 1.8]].forEach(([z0, z1]) => {
    box(.17, 1.96, .1, darkWood, -3.07, 1.14, z0);
    box(.17, 1.96, .1, darkWood, -3.07, 1.14, z1);
    box(.17, .11, z1 - z0 + .1, darkWood, -3.07, 2.08, (z0 + z1) / 2);
  });
  /* living room back wall z = -1.15 and right wall x = 1.0 */
  wallX(-3.0, -1.4, -1.15, .16, 2.72, .12, plasterIn);
  wallX(-.1, 1.0, -1.15, .16, 2.72, .12, plasterIn);
  wallX(-1.4, -.1, -1.15, 2.06, 2.72, .12, plasterIn);
  box(.13, 1.98, .17, darkWood, -1.4, 1.15, -1.15);
  box(.13, 1.98, .17, darkWood, -.1, 1.15, -1.15);
  box(1.45, .11, .17, darkWood, -.75, 2.06, -1.15);
  wallZ(-1.15, .4, 1.0, .16, 2.72, .12, plasterIn);
  wallZ(1.9, 2.85, 1.0, .16, 2.72, .12, plasterIn);
  wallZ(.4, 1.9, 1.0, 2.06, 2.72, .12, plasterIn);
  box(.17, 1.98, .13, darkWood, 1.0, 1.15, .4);
  box(.17, 1.98, .13, darkWood, 1.0, 1.15, 1.9);
  box(.17, .11, 1.6, darkWood, 1.0, 2.06, 1.15);
  /* bath enclosure: west wall x = 3.11 and south wall z = -1.45 with a door */
  wallZ(-4.45, -1.45, 3.11, .16, 2.72, .12, plasterIn);
  wallX(3.1, 3.45, -1.45, .16, 2.72, .12, plasterIn);
  wallX(4.25, 5.05, -1.45, .16, 2.72, .12, plasterIn);
  wallX(3.45, 4.25, -1.45, 2.08, 2.72, .12, plasterIn);
  box(.13, 2.0, .17, darkWood, 3.45, 1.14, -1.45);
  box(.13, 2.0, .17, darkWood, 4.25, 1.14, -1.45);
  box(.95, .11, .17, darkWood, 3.85, 2.08, -1.45);
  /* exposed ground-floor ceiling beams */
  [-3.5, -1.15, .55, 2.25].forEach(z => box(10.1, .13, .13, beamMat, 0, 2.68, z));

  /* ---------- earthen passage: stepping stones, shelves and entry ---------- */
  [[2.15, .22], [1.28, -.15], [.4, .1], [-.48, -.08], [-1.36, .14], [-2.24, -.1], [-3.12, .08], [-3.95, 0]].forEach(([z, ry]) => box(.7, .045, .58, stoneMat, -4.05, .185, z, { ry, cast: false }));
  box(.15, 1.72, 1.95, midWood, -5.01, 1.02, -.95);
  [.52, .96, 1.4].forEach(y => box(.34, .05, 1.82, midWood, -4.92, y, -.95));
  [[.35, .98, -1.55, .34], [.28, .94, -1.2, .55], [.26, 1.15, -.75, .42], [.3, 1.0, -.25, .5]].forEach(([x, y, z, h]) => cyl(.09, .11, h, 10, ceramic, x, y, z));
  sphere(.17, mat("#a88d63", { roughness: .92 }), -4.92, 1.57, -.5, { sy: .72, seg: 9 });
  sphere(.14, mat("#8d7650", { roughness: .92 }), -4.92, 1.55, -1.35, { sy: .75, seg: 9 });
  box(.36, .84, .82, midWood, -3.43, .58, 2.3);
  box(.4, .05, .88, darkWood, -3.43, 1.02, 2.3);
  [[-3.43, 2.02], [-3.43, 2.56]].forEach(([x, z]) => {
    rbox(.17, .07, .28, .025, mat("#a86146", { roughness: .88 }), x + .14, .22, z);
    box(.15, .035, .045, ink, x + .14, .27, z - .06, { ry: .1 });
  });
  for (let i = 0; i < 6; i++) {
    cyl(.075, .075, .58, 8, midWood, -4.84, .24 + (i % 3) * .14, -4.05 + Math.floor(i / 3) * .16, { rx: M / 2, cast: false });
  }
  box(.1, .44, .1, darkWood, -3.04, 1.98, 1.55);
  box(.04, .34, .04, darkWood, -3.38, 2.15, 1.55, { rz: -.5 });
  const passageLantern = cyl(.14, .14, .38, 12, mat("#f3e7cf", { emissive: "#ffdf9f", emissiveIntensity: .7, roughness: .9 }), -3.45, 1.83, 1.55);
  cyl(.17, .17, .04, 12, darkWood, -3.45, 2.04, 1.55);
  cyl(.17, .17, .04, 12, darkWood, -3.45, 1.62, 1.55);

  /* ---------- tatami living room behind the shopfront ---------- */
  box(1.38, .075, .84, midWood, -1.25, .62, .5);
  [[-1.86, .18], [-.64, .18], [-1.86, .82], [-.64, .82]].forEach(([x, z]) => box(.085, .42, .085, darkWood, x, .39, z));
  box(.52, .028, .34, ink, -1.25, .675, .5);
  sphere(.085, ceramic, -1.4, .745, .5, { sy: .82, seg: 12 });
  cyl(.026, .032, .06, 8, ceramic, -1.4, .83, .5);
  cyl(.014, .018, .12, 6, ceramic, -1.29, .76, .52, { rz: -1.0 });
  cyl(.038, .032, .06, 10, white, -1.1, .72, .44);
  cyl(.038, .032, .06, 10, white, -1.02, .72, .57);
  rbox(.56, .075, .56, .04, indigo, -1.25, .205, 1.42, { ry: .12 });
  rbox(.56, .075, .56, .04, rust, -2.12, .205, .62, { ry: -.2 });
  rbox(.54, .075, .54, .04, mat("#cdbf9f", { roughness: .94 }), -.42, .205, .34, { ry: .25 });
  /* tansu chest against the passage wall */
  box(.52, .9, 1.45, midWood, -2.68, .64, -.35);
  box(.56, .055, 1.5, darkWood, -2.68, 1.11, -.35);
  [.36, .58, .8, 1.02].forEach(y => {
    box(.035, .18, 1.24, floorWood, -2.41, y, -.35);
    box(.045, .028, .3, ink, -2.39, y, -.35);
  });
  cyl(.08, .1, .26, 12, ceramic, -2.66, 1.26, -.85);
  [[-.03, .1, .08], [.05, .15, -.05], [0, .2, 0]].forEach(([dx, dy, dz], i) => sphere(.07, mat(i ? "#5c7a4d" : "#49663f", { roughness: .95 }), -2.66 + dx, 1.39 + dy, -.85 + dz, { sy: 1.15, seg: 8 }));
  /* hanging scroll on the back wall */
  const scrollTex = tex(64, 128, (g, w, h) => {
    g.fillStyle = "#ebe0c9"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#cfc3a6"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
    g.fillStyle = "#4e5a52"; g.beginPath(); g.moveTo(8, 96); g.lineTo(24, 56); g.lineTo(37, 78); g.lineTo(48, 44); g.lineTo(60, 96); g.closePath(); g.fill();
    g.fillStyle = "rgba(40,40,34,.7)"; g.fillRect(13, 102, 9, 3); g.fillRect(42, 30, 4, 10);
    g.fillStyle = "#8f3f2f"; g.fillRect(44, 101, 6, 6);
  }, { rx: 1, ry: 1 });
  plane(.48, 1.02, mat("#ffffff", { map: scrollTex, roughness: .9, side: "double" }), -2.3, 1.68, -1.075);
  cyl(.02, .02, .56, 6, darkWood, -2.3, 2.21, -1.075, { rz: M / 2 });
  /* potted plant and a paper pendant over the table */
  cyl(.17, .13, .34, 12, ceramic, .45, .33, 2.25);
  sphere(.25, mat("#4d6e42", { roughness: .95 }), .45, .82, 2.25, { sx: 1.05, sy: .92, seg: 10 });
  sphere(.18, mat("#5e8150", { roughness: .95 }), .32, 1.02, 2.18, { sy: .86, seg: 8 });
  sphere(.15, mat("#45643c", { roughness: .95 }), .6, 1.05, 2.3, { seg: 8 });
  cyl(.012, .012, .55, 6, ink, -1.25, 2.44, .5);
  const livingShade = cyl(.15, .27, .26, 16, mat("#f1e2c4", { emissive: "#ffdc9d", emissiveIntensity: .62, roughness: .88 }), -1.25, 2.1, .5);
  const livingLamp = light.point("#ffd7a2", .62, -1.25, 1.95, .5, { distance: 6.5, decay: 1.3 });

  /* ---------- renovated galley kitchen at the back ---------- */
  const cabinetMat = mat("#e6e0d3", { roughness: .52 });
  const worktopMat = mat("#c9c4b8", { map: textures.stone({ photo: false, base: "#c9c4b8", dark: "#a9a396", light: "#ded9ce", rx: 2, ry: 1 }), roughness: .58 });
  box(3.28, .8, .58, cabinetMat, -1.05, .56, -4.24);
  box(3.36, .065, .64, worktopMat, -1.05, .99, -4.23);
  box(2.25, .16, .035, bathTile, -1.35, 1.1, -4.5, { cast: false });
  box(.62, .035, .4, steel, -1.82, 1.03, -4.23, { cast: false });
  box(.5, .02, .3, ink, -1.82, 1.05, -4.23, { cast: false });
  cyl(.022, .022, .3, 8, steel, -1.82, 1.2, -4.42);
  cyl(.02, .02, .24, 8, steel, -1.82, 1.34, -4.32, { rx: M / 2 });
  box(.58, .03, .44, ink, -.42, 1.035, -4.24, { cast: false });
  cyl(.14, .12, .2, 14, mat("#4a4e50", { roughness: .45, metalness: .4 }), -.42, 1.15, -4.24);
  cyl(.025, .03, .07, 8, ink, -.42, 1.28, -4.24);
  box(.4, .03, .26, floorWood, .28, 1.04, -4.22);
  sphere(.07, mat("#5c7a4d", { roughness: .9 }), .3, 1.09, -4.22, { sy: .7, seg: 8 });
  box(.46, .36, .42, ink, .42, .88, -3.62);
  rbox(.62, 1.56, .64, .05, mat("#eeece6", { roughness: .4, metalness: .12 }), .42, .94, -3.62);
  box(.03, .025, .56, mat("#c7c4bd", { roughness: .5 }), .74, 1.05, -3.62, { cast: false });
  box(.035, .42, .045, steel, .76, 1.28, -3.42, { cast: false });
  box(.035, .28, .045, steel, .76, 1.28, -3.82, { cast: false });
  [.38, .58, .78].forEach(y => box(.3, .045, .95, midWood, -2.92, y, -2.55));
  [[.35, .98, -2.2], [.35, .9, -2.55], [.35, 1.12, -2.9]].forEach(([x, y, z]) => cyl(.08, .09, .26, 10, ceramic, x, y, z));
  [[-2.9, 1.65, -3.4], [-2.5, 1.7, -3.5]].forEach(([x, y, z]) => rbox(.3, .42, .3, .06, mat("#f3ead8", { roughness: .9 }), x, y, z));
  cyl(.012, .012, .5, 6, ink, -1.35, 2.42, -3.1);
  const kitchenShade = cyl(.14, .25, .24, 16, mat("#f1e2c4", { emissive: "#ffdc9d", emissiveIntensity: .58, roughness: .88 }), -1.35, 2.12, -3.1);
  const kitchenLamp = light.point("#ffd7a2", .56, 1.0, 2.05, .3, { distance: 9, decay: 1.2 });

  /* dining end, fridge and stairs along the east wall */
  box(1.38, .07, .84, midWood, 2.35, .76, 1.38);
  [[1.76, .98], [2.94, .98], [1.76, 1.78], [2.94, 1.78]].forEach(([x, z]) => box(.08, .6, .08, darkWood, x, .46, z));
  box(.5, .03, .34, indigo, 2.35, .81, 1.38);
  cyl(.11, .08, .08, 14, white, 2.2, .87, 1.38);
  rbox(.22, .07, .3, .025, rust, 2.35, .2, 2.0, { ry: .1 });
  box(.5, .36, .42, darkWood, 1.46, .36, 2.5);
  rbox(.62, 1.55, .66, .05, mat("#eeece6", { roughness: .4, metalness: .12 }), 1.46, .94, 2.45);
  box(.03, .025, .58, mat("#c7c4bd", { roughness: .5 }), 1.78, 1.05, 2.45, { cast: false });
  box(.035, .4, .045, steel, 1.8, 1.3, 2.62, { cast: false });
  for (let i = 0; i < 15; i++) {
    box(.74, .052, .22, i % 3 === 0 ? midWood : floorWood, 4.62, .16 + (i + 1) * .185 - .026, 2.68 - i * .205, { cast: false });
  }
  box(.07, .92, .07, darkWood, 4.23, .62, 2.74);
  box(.07, 1.05, .07, darkWood, 4.23, 1.54, .16);
  box(.06, .52, .06, midWood, 4.23, 1.08, 1.45, { rx: .72 });
  box(.94, .06, .32, stoneMat, 1.18, .11, 3.25, { cast: false });

  /* ---------- rebuilt bathroom in pale tile ---------- */
  box(.03, 2.1, 2.86, bathTile, 3.2, 1.21, -2.99, { cast: false });
  box(1.8, 2.1, .03, bathTile, 4.12, 1.21, -4.44, { cast: false });
  box(.03, 2.1, 2.86, bathTile, 5.02, 1.21, -2.99, { cast: false });
  rbox(1.22, .62, .88, .1, white, 4.3, .48, -3.82);
  box(.98, .022, .68, mat("#a7cad2", { roughness: .12, metalness: .1 }), 4.3, .8, -3.82, { cast: false });
  box(.9, .5, .04, mat("#d9d4c6", { roughness: .55 }), 4.3, .42, -3.36);
  cyl(.02, .02, .24, 8, steel, 3.82, .74, -4.28);
  cyl(.018, .018, .16, 8, ink, 3.82, .88, -4.35, { rx: M / 2 });
  box(.3, .05, .05, steel, 3.82, .98, -4.35, { cast: false });
  box(.34, .3, .3, midWood, 3.56, .32, -3.12);
  cyl(.15, .12, .24, 12, white, 3.52, .29, -2.74);
  cyl(.055, .05, .19, 8, ceramic, 3.3, .46, -2.85);
  box(.58, .46, .03, mat("#dbe9ec", { emissive: "#dcecef", emissiveIntensity: .55, roughness: .4, side: "double" }), 4.99, 1.72, -2.85, { ry: -M / 2, cast: false });
  box(.05, .05, .68, darkWood, 4.98, 1.97, -2.85);
  box(.05, .05, .68, darkWood, 4.98, 1.47, -2.85);
  box(.05, .52, .05, darkWood, 4.98, 1.72, -2.53);
  box(.05, .52, .05, darkWood, 4.98, 1.72, -3.17);
  box(.34, .48, .025, mat("#c9d6da", { roughness: .2, metalness: .2 }), 3.235, 1.55, -2.3, { ry: M / 2 });
  box(.04, .56, .44, darkWood, 3.21, 1.55, -2.3, { cast: false });
  box(.26, .025, .42, midWood, 3.22, 1.04, -3.36);
  cyl(.05, .055, .16, 8, ceramic, 3.16, 1.19, -3.45);
  cyl(.04, .045, .15, 8, mat("#6d8a7a", { roughness: .5 }), 3.16, 1.18, -3.27);
  box(.5, .035, .5, mat("#f6ead2", { emissive: "#ffe6b8", emissiveIntensity: .8, roughness: .9 }), 4.1, 2.62, -3.0, { cast: false });

  /* ---------- upper floor slab, stairwell opening, railing and beams ---------- */
  box(8.76, .22, 7.3, ceilingMat, -.68, 2.85, -.8, { cast: false });
  box(1.36, .22, 2.9, ceilingMat, 4.38, 2.85, -3.0, { cast: false });
  box(8.64, .035, 7.18, floorWood, -.68, 2.957, -.8, { cast: false });
  box(1.24, .035, 2.8, floorWood, 4.42, 2.957, -3.0, { cast: false });
  box(.8, .1, 1.12, midWood, 4.62, 2.87, -1.0, { cast: false });
  for (let i = 0; i < 9; i++) box(.045, .82, .045, darkWood, 3.72, 3.38, -1.45 + i * .47);
  box(.07, .08, 4.35, midWood, 3.72, 3.84, .62);
  box(.07, .08, 4.35, darkWood, 3.72, 2.99, .62);
  [[-1.5], [.7], [2.75]].forEach(([z]) => box(.08, .88, .08, darkWood, 3.72, 3.42, z));
  box(1.32, .075, .07, midWood, 4.38, 3.84, -1.55);
  box(.07, .88, .07, darkWood, 5.0, 3.42, -1.55);
  [-3.3, -1.8, -.3, 1.2, 2.5].forEach(z => box(10.05, .14, .14, beamMat, 0, 4.98, z));
  box(.14, .14, 7.2, beamMat, -1.8, 4.98, -.8);
  box(.14, .14, 7.2, beamMat, 1.8, 4.98, -.8);

  /* ---------- upper room: writing desk, tansu, futon and mountain window ---------- */
  plane(2.6, 1.85, tatamiMat, -.85, 2.98, -.75, { rx: -M / 2, cast: false });
  plane(2.42, 1.02, glassMat, -.4, 4.23, -4.585, { cast: false });
  const viewTex = tex(256, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#96b6ce"); gr.addColorStop(.55, "#cbdcdd"); gr.addColorStop(1, "#d9dcc9");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#6f8c7b"; g.beginPath(); g.moveTo(0, h * .72); g.lineTo(48, h * .45); g.lineTo(92, h * .62); g.lineTo(140, h * .34); g.lineTo(196, h * .6); g.lineTo(232, h * .42); g.lineTo(w, h * .68); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.fillStyle = "#4d6a5c"; g.beginPath(); g.moveTo(0, h * .82); g.lineTo(60, h * .64); g.lineTo(120, h * .76); g.lineTo(178, h * .58); g.lineTo(240, h * .78); g.lineTo(w, h * .7); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill();
    g.fillStyle = "rgba(36,64,49,.7)"; for (let i = 0; i < 18; i++) { const x = 4 + i * 14, bh = 18 + ((i * 37) % 25); g.beginPath(); g.moveTo(x, h); g.lineTo(x + 5, h - bh); g.lineTo(x + 10, h); g.closePath(); g.fill(); }
    g.fillStyle = "rgba(226,234,230,.35)"; g.fillRect(0, h * .58, w, 8);
  }, { rx: 1, ry: 1 });
  plane(2.52, .98, mat("#ffffff", { map: viewTex, roughness: .86, emissive: "#d9e4e2", emissiveIntensity: .22, side: "double" }), -.4, 4.23, -4.665);
  box(.09, 1.08, .15, darkWood, -1.72, 4.23, -4.58);
  box(.09, 1.08, .15, darkWood, .92, 4.23, -4.58);
  box(2.7, .09, .16, darkWood, -.4, 3.68, -4.58);
  box(2.7, .09, .16, darkWood, -.4, 4.78, -4.58);
  box(.06, 1.0, .13, darkWood, -.4, 4.23, -4.58);
  box(1.2, .065, .56, midWood, -.4, 3.32, -3.68);
  [[-.92, -3.92], [.12, -3.92], [-.92, -3.44], [.12, -3.44]].forEach(([x, z]) => box(.06, .32, .06, darkWood, x, 3.13, z));
  rbox(.56, .08, .56, .04, rust, -.4, 3.025, -2.98, { ry: .08 });
  box(.3, .028, .22, mat("#e6ddc8", { roughness: .85 }), -.58, 3.368, -3.68, { ry: .14 });
  box(.26, .03, .2, indigo, -.18, 3.369, -3.62, { ry: -.1 });
  cyl(.055, .045, .18, 10, ceramic, .22, 3.44, -3.75);
  sphere(.055, basic("#ffe7b8"), -.75, 3.5, -3.86, { cast: false });
  box(.48, .95, 1.5, midWood, -4.73, 3.46, -1.6);
  box(.52, .055, 1.56, darkWood, -4.73, 3.96, -1.6);
  [3.21, 3.43, 3.65, 3.87].forEach(y => { box(.035, .18, 1.28, floorWood, -4.465, y, -1.6); box(.045, .028, .3, ink, -4.445, y, -1.6); });
  cyl(.1, .13, .32, 12, ceramic, -4.7, 4.13, -2.05);
  [[-.02, .14, .06], [.06, .2, -.04], [0, .26, 0]].forEach(([dx, dy, dz], i) => sphere(.075, mat(i ? "#5c7a4d" : "#49663f", { roughness: .95 }), -4.7 + dx, 4.28 + dy, -2.05 + dz, { sy: 1.15, seg: 8 }));
  rbox(1.0, .22, .76, .07, indigo, 2.95, 3.1, -3.6);
  rbox(.96, .19, .72, .07, mat("#d6c8ab", { roughness: .94 }), 2.95, 3.3, -3.6, { ry: .04 });
  rbox(.42, .13, .3, .06, white, 2.95, 3.45, -3.68);
  box(.05, 1.72, .05, darkWood, 2.25, 3.85, -.95);
  box(.05, 1.72, .05, darkWood, 3.15, 3.85, -.95);
  cyl(.025, .025, .9, 8, darkWood, 2.7, 4.66, -.95, { rz: M / 2 });
  box(.42, .95, .035, indigo, 2.5, 4.12, -.95, { cast: false });
  box(.38, .78, .035, rust, 2.92, 4.22, -.95, { cast: false });
  box(.86, .42, .45, midWood, 3.2, 3.18, 1.9);
  box(.9, .045, .49, darkWood, 3.2, 3.4, 1.9);
  cyl(.012, .012, .48, 6, ink, .3, 4.7, -.9);
  const upperShade = cyl(.13, .24, .24, 16, mat("#f1e2c4", { emissive: "#ffdc9d", emissiveIntensity: .58, roughness: .88 }), .3, 4.45, -.9);
  const upperLamp = light.point("#ffd9a6", .42, .3, 4.3, -.9, { distance: 6.5, decay: 1.3 });

  /* ---------- courtyard garden, kura storehouse and stone lantern ---------- */
  [[-5.1, 0], [-5.82, .1], [-6.54, -.08], [-7.26, .08], [-7.98, -.05], [-8.7, .12], [-9.42, 0]].forEach(([z, ry], i) => box(i > 4 ? .62 : .72, .05, .55, stoneMat, -4.0 + (i > 4 ? .3 : 0), .065, z, { ry, cast: false }));
  box(2.8, 2.86, 1.9, plasterMat, -3.25, 1.58, -10.3, { cast: false });
  box(2.84, .86, 1.94, darkWood, -3.25, .58, -10.3, { cast: false });
  box(2.86, .14, 1.96, darkWood, -3.25, 1.02, -10.3, { cast: false });
  box(.56, .62, .06, darkWood, -3.25, 2.1, -9.34, { cast: false });
  box(.42, .48, .07, mat("#d9d2c2", { roughness: .85 }), -3.25, 2.1, -9.33, { cast: false });
  box(3.45, .13, 1.28, roofMat, -3.25, 3.26, -9.86, { rx: .34 });
  box(3.45, .13, 1.28, roofMat, -3.25, 3.26, -10.74, { rx: -.34 });
  cyl(.095, .095, 3.5, 8, roofDark, -3.25, 3.5, -10.3, { rz: M / 2 });
  const mapleLeaves = [];
  cyl(.09, .16, 2.35, 8, darkWood, .45, 1.18, -7.1);
  [[-.5, 2.35, .7, -.45], [.6, 2.5, -.4, .55], [.15, 2.65, .2, -.1]].forEach(([dx, y, dz, rz], i) => cyl(.035, .06, 1.35, 6, darkWood, .45 + dx * .45, y, -7.1 + dz * .45, { rz, ry: i * 1.7 }));
  [[.05, 3.0, -7.05, .78, "#b6532f"], [-.62, 2.72, -6.95, .6, "#c96c34"], [.86, 2.78, -7.22, .62, "#a6422b"], [.28, 3.34, -7.28, .56, "#d1873e"], [-.28, 2.94, -7.5, .52, "#b24b2e"], [.7, 3.12, -6.82, .48, "#c45c31"]].forEach(([x, y, z, r, c], i) => {
    const m = sphere(r, mat(c, { roughness: .95 }), x, y, z, { sx: 1.05, sy: .8, sz: 1.05, seg: 9 });
    mapleLeaves.push({ m, ph: i * 1.13, rz: (i % 3 - 1) * .12, rx: (i % 2 ? .08 : -.06) });
  });
  /* stone lantern */
  box(.52, .16, .52, stoneMat, -1.65, .08, -7.85);
  cyl(.1, .13, .86, 8, stoneMat, -1.65, .59, -7.85);
  box(.46, .09, .46, stoneMat, -1.65, 1.06, -7.85);
  const lanternCore = mat("#f3e4c0", { emissive: "#ffd894", emissiveIntensity: .5, roughness: .9 });
  box(.3, .32, .3, lanternCore, -1.65, 1.26, -7.85);
  cyl(.06, .4, .26, 4, stoneMat, -1.65, 1.55, -7.85, { ry: M / 4 });
  sphere(.085, stoneMat, -1.65, 1.72, -7.85);
  /* tsukubai basin and ferns */
  cyl(.34, .42, .36, 12, stoneMat, 1.6, .21, -6.35);
  cyl(.27, .27, .035, 12, mat("#3e5d62", { roughness: .14, metalness: .18 }), 1.6, .41, -6.35);
  cyl(.03, .035, .72, 8, mat("#9a9368", { roughness: .9 }), 1.2, .72, -6.35, { rz: .5 });
  [[2.05, .24, -6.1, .32], [1.95, .2, -6.65, .26], [1.5, .18, -7.0, .24], [-.45, .26, -8.75, .44], [2.5, .22, -8.1, .35], [-.9, .18, -6.0, .27]].forEach(([x, y, z, r], i) => sphere(r, mat(i % 2 ? "#49683e" : "#3e5c36", { roughness: .97 }), x, y, z, { sx: 1.25, sy: .5, sz: 1.05, seg: 9, cast: false }));
  /* bamboo fence along the back of the garden */
  for (let i = 0; i < 13; i++) box(.045, 1.42, .045, mat("#a39065", { roughness: .88 }), -1.2 + i * .46, .78, -10.62, { cast: false });
  [.86, 1.26].forEach(y => box(5.7, .055, .05, mat("#8d7c55", { roughness: .88 }), 1.56, y, -10.6, { cast: false }));
  cyl(.015, .015, 2.6, 5, beamMat, -5.15, 2.56, -6.3, { rx: M / 2 });
  /* passage light and garden lantern glow */
  const passageLamp = light.point("#ffd7a2", .4, -4.0, 1.95, .2, { distance: 6.5, decay: 1.3 });

  ctx.onFrame(now => {
    if (reduceMotion) return;
    const t = now * .001;
    for (let i = 0; i < norenPanels.length; i++) {
      const n = norenPanels[i];
      n.m.rotation.x = Math.sin(t * 1.2 + n.ph) * .04;
      n.m.rotation.y = n.ry + Math.sin(t * .82 + n.ph) * .03;
    }
    for (let i = 0; i < mapleLeaves.length; i++) {
      const l = mapleLeaves[i];
      l.m.rotation.z = l.rz + Math.sin(t * .82 + l.ph) * .035;
      l.m.rotation.x = l.rx + Math.cos(t * .63 + l.ph) * .022;
    }
    passageLantern.material.emissiveIntensity = .68 + Math.sin(t * 2.1) * .04;
    lanternCore.emissiveIntensity = .5 + Math.sin(t * 1.7) * .06;
    livingLamp.intensity = .62 + Math.sin(t * .9) * .03;
  });

  return {
    fov: 60,
    shots: [
      {
        key: "Lane", title: "A dark timber merchant house in Chichibu",
        text: "This sample merchant house sits on a quiet Chichibu lane, its dark lattice front and tiled eave set against cedar mountains.",
        eye: V(-6.6, 1.78, 8.7), look: V(.6, 2.45, 1.4), hold: 3.4
      },
      {
        key: "Passage", title: "An earthen passage runs through the house",
        text: "The long doma passage keeps its earth floor and old shelving, leading past the shop to a mossy courtyard and plaster storehouse.",
        eye: V(-4.05, 1.62, 1.55), look: V(-3.95, 1.2, -7.8), hold: 3.0, travel: 5.2,
        via: [V(-5.3, 1.72, 6.5), V(-4.35, 1.65, 4.4), V(-4.05, 1.62, 3.2), V(-4.05, 1.62, 2.3)],
        lookVia: [V(-3.0, 1.7, 2.0), V(-4.05, 1.45, -1.5), V(-4.0, 1.2, -5.5)]
      },
      {
        key: "Living", title: "Tatami living room behind the shopfront",
        text: "Beyond the lattice windows, the tatami room keeps its low table, tansu chest and scroll, with fresh mats laid in the renovation.",
        eye: V(-.1, 1.62, 2.05), look: V(-1.35, .92, -.45), hold: 3.1, travel: 4.4,
        via: [V(-3.8, 1.62, 1.15), V(-3.1, 1.62, 1.05), V(-2.4, 1.62, 1.45), V(-1.4, 1.62, 1.95), V(-.5, 1.62, 2.0)]
      },
      {
        key: "Kitchen", title: "A compact kitchen at the back of the house",
        text: "The renovated galley kitchen adds a stainless sink, gas hob and open shelves under the old timber beam and garden window.",
        eye: V(-.35, 1.68, -1.55), look: V(-1.5, 1.05, -4.25), hold: 3.0, travel: 4.2,
        via: [V(-.75, 1.62, .25), V(-.75, 1.62, -.85), V(-.55, 1.65, -1.35)]
      },
      {
        key: "Bath", title: "A rebuilt bathroom in pale tile",
        text: "The sample renovation replaces the old bath with pale tile, a deep tub, a wooden stool and a frosted window for morning light.",
        eye: V(3.8, 1.62, -1.95), look: V(4.35, .78, -3.85), hold: 3.1, travel: 5.2,
        via: [V(-.65, 1.62, -.95), V(-.65, 1.62, -.1), V(-.15, 1.62, .55), V(.45, 1.62, .85), V(1.35, 1.62, .85), V(2.2, 1.64, .2), V(3.0, 1.64, -.7), V(3.72, 1.63, -1.25)]
      },
      {
        key: "Upper", title: "An upper room under the roof beams",
        text: "Upstairs, a quiet tatami room looks past a writing desk to the cedar ridge, with beams and old plaster kept in the repair.",
        eye: V(-.15, 4.5, 1.65), look: V(-.9, 3.85, -4.35), hold: 3.2, travel: 5.0,
        via: [V(3.7, 1.72, -1.1), V(3.95, 2.35, .2), V(4.02, 3.35, .6), V(3.9, 4.25, 1.1), V(2.4, 4.5, 1.55), V(.6, 4.5, 1.68)]
      }
    ]
  };
};
