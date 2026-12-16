/* Kozagawa, Wakayama — invented 1974 river-view single-storey house (96 m², 4 rooms).
   Sample tour for the HomeBridge demo. All finishes and furnishings are illustrative. */
window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["kozagawa"] = function (ctx) {
  const { T, V, textures, mat, basic, box, rbox, cyl, sphere, plane, sky, light } = ctx;
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  let ambClock = 0;
  /* Sky and light: bright, humid late spring on the Koza River */
  sky("#8fbfda", "#d5e5e3", "#eef0dd", { fog: "#d8e5e1", fogNear: 22, fogFar: 104 });
  light.hemi("#dceef8", "#647052", 0.78);
  light.dir("#fff1d5", 2.05, -9, 12, 11, { tx: 0, ty: .6, tz: 0, size: 15, map: 1024 });
  /* Palette and surfaces */
  const extPlaster = mat("#f2ece0", { map: textures.plaster({ base: "#f2ece0", seed: 5, rx: 3, ry: 1 }) });
  const inPlaster = mat("#ede6d6", { map: textures.plaster({ base: "#ede6d6", seed: 7, rx: 2, ry: 1 }) });
  const darkWood = mat("#5a4332", { map: textures.wood({ base: "#5a4332", dark: "#38281d", light: "#755842", planks: 4, rx: 2, ry: 1 }), roughness: .8 });
  const midWood = mat("#8c6347", { map: textures.wood({ base: "#8c6347", dark: "#654733", light: "#a87d5c", planks: 5, rx: 2, ry: 1 }), roughness: .74 });
  const refFloor = mat("#b98a5c", { map: textures.wood({ base: "#b98a5c", dark: "#8f6642", light: "#d2a273", planks: 7, rx: 3, ry: 3 }), roughness: .62 });
  const ceiling = mat("#9a7857", { map: textures.wood({ base: "#9a7857", dark: "#725640", light: "#b4906d", planks: 8, rx: 5, ry: 4 }), roughness: .84 });
  const siding = mat("#5a4738", { map: textures.wood({ base: "#5a4738", dark: "#392c22", light: "#755e4b", planks: 9, rx: 4, ry: 1 }), roughness: .86 });
  const roofMat = mat("#4b5560", { map: textures.tile({ photo: false, base: "#4b5560", dark: "#2c343b", light: "#7a8792", rx: 5, ry: 2 }), roughness: .68 });
  const ridgeMat = mat("#3a444e", { roughness: .55 });
  const stoneMat = mat("#8f8b80", { map: textures.stone({ base: "#8f8b80", dark: "#5f5d55", light: "#ada99d", rx: 2, ry: 2 }), roughness: .92 });
  const grassMat = mat("#6e8a4c", { map: textures.grass({ base: "#6e8a4c", dark: "#4b6835", light: "#8ca85f", rx: 6, ry: 4 }), roughness: .95 });
  const laneTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#74797c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 3 ? "rgba(40,44,46,.22)" : "rgba(200,204,204,.15)"; g.fillRect((i * 17) % w, (i * 29) % h, 2, 2); }
  }, { rx: 9, ry: 1 });
  const shojiMat = mat("#ffffff", { map: textures.shoji({ cols: 4, rows: 5 }), roughness: .95, emissive: "#fff0d2", emissiveIntensity: .22, side: "double" });
  const glassMat = mat("#cfe0e4", { transparent: true, opacity: .32, roughness: .15, side: "double" });
  const tileTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#d2c8b0"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#9f9276"; g.lineWidth = 1.2;
    for (let i = 0; i <= 4; i++) { const p = i * 16; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.13)"; g.fillRect(2, 2, 12, 2);
    for (let i = 0; i < 46; i++) { g.fillStyle = i % 2 ? "rgba(90,76,54,.09)" : "rgba(255,252,240,.08)"; g.fillRect((i * 17) % w, (i * 29) % h, 2, 2); }
    for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(80,72,56,.06)"; g.fillRect((i * 37) % w, h - 18 - (i % 3) * 4, 22, 16); }
  }, { rx: 5, ry: 4 });
  const bathTile = mat("#e6deca", { map: tileTex, roughness: .55 });
  const genkanTex = ctx.tex(64, 64, (g, w, h) => {
    g.fillStyle = "#898b89"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#686c6b"; g.lineWidth = 2;
    for (let i = 0; i <= 2; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(3, 3, 24, 24);
  }, { rx: 3, ry: 2 });
  const genkanTile = mat("#ffffff", { map: genkanTex, roughness: .7 });
  const tatamiMat = mat("#ffffff", { map: textures.tatami({ rx: 2, ry: 1, base: "#aaa374", dark: "#6d6a48" }), roughness: .95 });
  const indigo = mat("#34445d", { map: textures.fabric({ photo: false, base: "#34445d", dark: "#232f42", light: "#4c5f7c", rx: 3, ry: 3 }), roughness: .93 });
  const ochre = mat("#b18a4c", { map: textures.fabric({ photo: false, base: "#b18a4c", dark: "#876333", light: "#cbab70", rx: 3, ry: 3 }), roughness: .93 });
  const metal = mat("#9aa3a6", { roughness: .35, metalness: .6 });
  const white = mat("#f2efe7", { roughness: .55 });
  const ceramic = mat("#3a4a42", { roughness: .35 });
  const ink = mat("#2b2f31", { roughness: .5, metalness: .2 });
  function wallX(x0, x1, z, y0, y1, t, m) { box(x1 - x0, y1 - y0, t, m || extPlaster, (x0 + x1) / 2, (y0 + y1) / 2, z); }
  function wallZ(z0, z1, x, y0, y1, t, m) { box(t, y1 - y0, z1 - z0, m || extPlaster, x, (y0 + y1) / 2, (z0 + z1) / 2); }
  /* ---------- valley, lane, river and opposite slope ---------- */
  const laneMat = mat("#ffffff", { map: laneTex, roughness: .9 });
  plane(60, 32, grassMat, 0, -.02, -9.4, { rx: -Math.PI / 2 });
  plane(60, 34, grassMat, 0, -.02, 34.5, { rx: -Math.PI / 2 });
  plane(60, 2.0, laneMat, 0, .012, 5.58, { rx: -Math.PI / 2 });
  box(60, .08, .12, stoneMat, 0, .02, 4.52, { cast: false });
  box(60, .9, .56, grassMat, 0, -.48, 6.86, { cast: false });
  box(60, .95, .34, stoneMat, 0, -.48, 6.98, { cast: false });
  box(60, .9, .8, grassMat, 0, -.45, 17.58, { cast: false });
  box(60, .34, .4, stoneMat, 0, -.78, 17.2, { cast: false });
  const waterTex = textures.water({ base: "#2f5256", light: "#6f9391", dark: "#1b363d", rx: 5, ry: 2, seed: 9 });
  const waterMat = mat("#9bada9", { map: waterTex, roughness: .15, metalness: .22 });
  [[-11.8, 7.15, .62], [-6.2, 7.1, .5], [-1.4, 7.16, .58], [2.1, 7.08, .46], [6.8, 7.12, .55], [10.6, 7.1, .48]].forEach(([x, z, s], i) => {
    sphere(s, mat(i % 2 ? "#486e52" : "#527a5a", { roughness: .95 }), x, -.3, z, { sy: .62, seg: 10, cast: false, receive: false });
  });
  plane(44, 10.4, waterMat, 0, -.95, 12.35, { rx: -Math.PI / 2, cast: false });
  const reedBlades = [];
  {
    const reedMat = mat("#576a43", { map: textures.grass({ photo: false, base: "#576a43", dark: "#3c4f33", light: "#74885d", rx: 1, ry: 2 }), roughness: .95 });
    const reedHead = mat("#5f4a33", { roughness: .92 });
    [[-11.2, 7.05, 1.15], [-8.7, 6.98, .9], [-4.4, 7.02, 1.05], [3.9, 6.99, .95], [4.6, 7.06, 1.2], [8.3, 7.0, .85], [11.6, 7.04, 1.1]].forEach(([bx, bz, bh]) => {
      for (let k = 0; k < 6; k++) {
        const hh = bh * (.55 + ((k * 37) % 11) / 22), ox = (k - 2.5) * .075, oz = (((k * 13) % 5) - 2) * .045;
        const blade = cyl(.008, .016, hh, 5, reedMat, bx + ox, -.56 + hh / 2, bz + oz, { rx: ((k % 3) - 1) * .08, rz: ((k * 7) % 5 - 2) * .05, cast: false, receive: false });
        reedBlades.push({ m: blade, rx: blade.rotation.x, rz: blade.rotation.z, phase: bx * .41 + k * .77, speed: .82 + (k % 4) * .11, amp: .018 + (k % 3) * .009 });
        if (k % 3 === 0) {
          const head = cyl(.02, .026, hh * .16, 6, reedHead, bx + ox + .03, -.42 + hh, bz + oz, { cast: false, receive: false });
          reedBlades.push({ m: head, rx: head.rotation.x, rz: head.rotation.z, phase: bx * .41 + k * .77 + .2, speed: .82 + (k % 4) * .11, amp: .014 + (k % 3) * .007 });
        }
      }
    });
  }
  const hillMat = mat("#4c775d", { roughness: .96 });
  sphere(18, hillMat, -16, 3.4, 36, { sx: 1.2, sy: .4, sz: .78, seg: 22, cast: false, receive: false });
  sphere(19, mat("#48725a", { roughness: .96 }), 3, 4.0, 40, { sx: 1.25, sy: .42, sz: .82, seg: 22, cast: false, receive: false });
  sphere(17, mat("#587f68", { roughness: .96 }), 21, 3.2, 34, { sx: 1.15, sy: .4, sz: .75, seg: 22, cast: false, receive: false });
  const treeMats = [mat("#3f6b55", { roughness: .95 }), mat("#4a7a5c", { roughness: .95 }), mat("#355d4c", { roughness: .95 })];
  function cedar(x, z, h, tone, r) {
    cyl(.08, .12, h * .46, 7, darkWood, x, h * .23, z, { cast: false, receive: false });
    const m = treeMats[tone % 3], rad = r || h * .19;
    for (let k = 0; k < 4; k++) {
      const rr = rad * (1 - k * .21), ch = h * (.30 - k * .035), yy = h * (.40 + k * .16);
      cyl(0, rr, ch, 10, m, x + (k % 2 ? .055 : -.045) * (1 + k * .2), yy, z + ((k % 3) - 1) * .04, { cast: false, receive: false });
    }
    cyl(.02, rad * .26, h * .16, 10, m, x, h * .9, z, { cast: false, receive: false });
  }
  [[-13, 20.5, 5.4, 0], [-8, 21, 4.5, 1], [-2.5, 20, 5.9, 2], [3, 20.5, 4.9, 0], [8.5, 21, 5.5, 1], [14, 20, 4.6, 2]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  [[-11.8, 1.9, 4.1, 0], [-10.6, -6.6, 5.0, 1], [2.2, -8.8, 4.7, 2], [8.6, -7.2, 5.1, 0]].forEach(([x, z, h, t]) => cedar(x, z, h, t));
  /* riverside details: kei truck, utility pole, front path stones */
  {
    const tx = 6.6, tz = 5.58;
    box(3.0, .44, 1.34, white, tx, .68, tz);
    box(1.0, .84, 1.28, white, tx - .98, 1.0, tz);
    box(.04, .34, 1.02, glassMat, tx - 1.49, 1.13, tz, { cast: false });
    box(.62, .34, .04, glassMat, tx - .98, 1.13, tz + .64, { cast: false });
    box(1.8, .2, .06, white, tx + .52, .92, tz - .64);
    box(1.8, .2, .06, white, tx + .52, .92, tz + .64);
    box(.06, .2, 1.3, white, tx + 1.47, .92, tz);
    [[5.82, 5.0], [5.82, 6.16], [7.42, 5.0], [7.42, 6.16]].forEach(([x, z]) => cyl(.25, .25, .17, 12, ink, x, .28, z, { rx: Math.PI / 2 }));
    box(.05, .1, .14, mat("#b54537", { roughness: .4 }), tx + 1.5, .72, tz - .48);
    box(.05, .1, .14, mat("#b54537", { roughness: .4 }), tx + 1.5, .72, tz + .48);
  }
  cyl(.09, .11, 6.4, 6, darkWood, 9.9, 3.2, 6.42);
  box(1.15, .07, .07, darkWood, 9.9, 5.75, 6.42);
  [-5.62, -3.75].forEach(x => box(1.25, .09, .52, stoneMat, x, .04, -4.74, { cast: false }));
  /* ---------- exterior shell, tiled roof and engawa ---------- */
  const ET = .14;
  /* north wall (z = -4.4): genkan door opening and kitchen window */
  wallX(-5.4, -4.35, -4.4, 0, 2.75, ET);
  wallX(-4.35, -3.15, -4.4, 2.15, 2.75, ET);
  wallX(-3.15, 3.15, -4.4, 0, 2.75, ET);
  wallX(3.15, 4.3, -4.4, 0, 1.25, ET);
  wallX(3.15, 4.3, -4.4, 2.1, 2.75, ET);
  wallX(4.3, 5.4, -4.4, 0, 2.75, ET);
  /* south wall (z = 2.55): wide river opening and tatami-room shoji window */
  wallX(-5.4, -1.95, 2.55, 0, 2.75, ET);
  wallX(-1.95, 1.75, 2.55, 2.35, 2.75, ET);
  wallX(1.75, 2.35, 2.55, 0, 2.75, ET);
  wallX(2.35, 2.95, 2.55, 0, 2.75, ET);
  wallX(4.85, 5.4, 2.55, 0, 2.75, ET);
  wallX(2.95, 4.85, 2.55, 0, 1.1, ET);
  wallX(2.95, 4.85, 2.55, 2.35, 2.75, ET);
  /* east wall (x = 5.4): frosted bath window */
  wallZ(-4.4, -0.5, 5.4, 0, 2.75, ET);
  wallZ(-0.5, 0.4, 5.4, 0, 1.45, ET);
  wallZ(-0.5, 0.4, 5.4, 2.05, 2.75, ET);
  wallZ(0.4, 2.55, 5.4, 0, 2.75, ET);
  /* west wall (x = -5.4) */
  wallZ(-4.4, 2.6, -5.4, 0, 2.75, ET);
  /* charred cedar lower cladding, corner posts and beams */
  box(3.28, .72, .03, siding, -3.69, .72, 2.632);
  box(5.8, .72, .03, siding, 0, .72, -4.482);
  box(.03, .72, 3.6, siding, 5.482, .72, -2.4);
  box(.03, .72, 6.6, siding, -5.482, .72, -.9);
  [[-5.4, -4.4], [5.4, -4.4], [-5.4, 2.55], [5.4, 2.55]].forEach(([x, z]) => box(.2, 2.8, .2, darkWood, x, 1.4, z));
  box(10.95, .17, .15, darkWood, 0, 2.7, 2.64);
  box(10.95, .17, .15, darkWood, 0, 2.7, -4.49);
  box(11.9, .13, .1, darkWood, 0, 2.61, 3.05);
  box(11.9, .13, .1, darkWood, 0, 2.61, -4.85);
  /* main gable roof: dark kawara tile through textured slabs */
  box(11.8, .16, 4.35, roofMat, 0, 3.58, 1.075, { rx: .44 });
  box(11.8, .16, 4.35, roofMat, 0, 3.58, -2.875, { rx: -.44 });
  cyl(.15, .15, 11.9, 10, ridgeMat, 0, 4.47, -.9, { rz: Math.PI / 2 });
  [-5.62, -3.3, -.9, 1.5, 4.0, 5.62].forEach(x => cyl(.07, .07, .62, 8, ridgeMat, x, 4.52, -.9, { rz: Math.PI / 2 }));
  const gableShape = new T.Shape();
  gableShape.moveTo(-3.5, 0); gableShape.lineTo(3.5, 0); gableShape.lineTo(0, 1.68); gableShape.closePath();
  const gableGeo = new T.ShapeGeometry(gableShape);
  const gableMat = mat("#f2ece0", { side: "double", map: textures.plaster({ base: "#f2ece0", seed: 5 }) });
  [-5.42, 5.42].forEach(x => { const g = new T.Mesh(gableGeo, gableMat); g.position.set(x, 2.75, -.9); g.rotation.y = Math.PI / 2; g.castShadow = true; g.receiveShadow = true; ctx.scene.add(g); });
  /* engawa deck, lean-to roof and posts */
  box(10.5, .11, 1.58, midWood, 0, .315, 3.37);
  box(10.9, .09, 1.75, roofMat, 0, 2.45, 3.42, { rx: .203 });
  box(10.86, .035, 1.68, ceiling, 0, 2.395, 3.40, { rx: .203, cast: false });
  const deckBeam = box(10.5, .1, .1, darkWood, 0, 2.24, 4.1);
  [-4.9, -1.65, 1.6, 4.9].forEach(x => {
    cyl(.065, .075, 1.9, 8, darkWood, x, 1.29, 4.1);
    box(.28, .12, .28, stoneMat, x, .06, 4.1, { cast: false });
  });
  /* low timber rail on the river side, broken by the tea bench */
  [-5.15, -3.25, 2.4, 3.75, 5.15].forEach(x => box(.07, .6, .07, midWood, x, .67, 4.14));
  box(5.7, .07, .09, midWood, -2.3, .97, 4.14);
  box(2.75, .07, .09, midWood, 3.78, .97, 4.14);
  /* exterior window details: south lattice, tatami shoji, bath and kitchen glass */
  plane(1.05, .8, shojiMat, -3.85, 1.65, 2.63);
  box(1.18, .06, .08, darkWood, -3.85, 2.08, 2.62);
  box(1.18, .06, .08, darkWood, -3.85, 1.22, 2.62);
  box(.06, .9, .08, darkWood, -4.42, 1.65, 2.62);
  box(.06, .9, .08, darkWood, -3.28, 1.65, 2.62);
  [3.27, 3.9, 4.53].forEach(x => plane(.62, 1.21, shojiMat, x, 1.725, 2.57));
  box(1.98, .07, .14, darkWood, 3.9, 1.08, 2.57);
  box(1.98, .08, .14, darkWood, 3.9, 2.38, 2.57);
  const frosted = mat("#e8f2f2", { transparent: true, opacity: .72, roughness: .4, emissive: "#e8f4f4", emissiveIntensity: .35, side: "double" });
  plane(.88, .58, frosted, 5.37, 1.75, -.05, { ry: Math.PI / 2 });
  box(.08, .05, .98, darkWood, 5.35, 1.44, -.05);
  box(.08, .05, .98, darkWood, 5.35, 2.06, -.05);
  plane(1.13, .83, glassMat, 3.725, 1.675, -4.36);
  box(.06, .9, .1, darkWood, 3.15, 1.675, -4.34);
  box(.06, .9, .1, darkWood, 4.3, 1.675, -4.34);
  box(1.24, .06, .16, darkWood, 3.725, 1.245, -4.33);
  box(.04, .83, .06, darkWood, 3.725, 1.675, -4.35);
  /* sliding front door, parked open over the wall left of the genkan opening */
  box(1.0, 1.98, .05, darkWood, -4.88, 1.13, -4.34);
  box(.86, 1.8, .06, glassMat, -4.88, 1.13, -4.34, { cast: false });
  /* ---------- floors, ceiling, partitions and sliding doors ---------- */
  box(8.3, .34, 6.86, stoneMat, 1.2, .17, -.9);
  box(2.42, .34, 5.1, stoneMat, -4.14, .17, -.06);
  plane(5.3, 6.85, refFloor, -.3, .36, -.875, { rx: -Math.PI / 2 });
  plane(2.0, 5.15, refFloor, -3.95, .36, -.025, { rx: -Math.PI / 2 });
  plane(2.0, 1.7, genkanTile, -3.95, .1, -3.45, { rx: -Math.PI / 2 });
  box(2.0, .26, .22, midWood, -3.95, .23, -2.6);
  plane(3.0, 2.7, refFloor, 3.85, .36, -2.95, { rx: -Math.PI / 2 });
  plane(2.95, 2.55, bathTile, 3.875, .365, -.275, { rx: -Math.PI / 2 });
  plane(2.93, 1.45, tatamiMat, 3.865, .362, 1.775, { rx: -Math.PI / 2 });
  box(10.8, .06, 7.0, ceiling, 0, 2.72, -.9);
  [-2.55, -.9, 1.05].forEach(z => box(10.6, .16, .16, darkWood, 0, 2.6, z));
  box(.16, 2.4, .16, darkWood, -2.95, 1.56, -2.6);
  box(.16, 2.4, .16, darkWood, 2.35, 1.56, -1.6);
  box(.16, 2.4, .16, darkWood, 2.35, 1.56, 1.02);
  /* partition x = 2.35 with openings to kitchen, bath and tatami room */
  [[-4.3, -3.15], [-1.95, -1.65], [-1.65, -.45], [.45, 1.05], [1.05, 1.25], [2.35, 2.55]].forEach(([a, b]) => wallZ(a, b, 2.35, .36, 2.75, .12, inPlaster));
  [[-3.15, -1.95], [-.45, .45], [1.25, 2.35]].forEach(([a, b]) => wallZ(a, b, 2.35, 2.28, 2.75, .12, inPlaster));
  wallX(2.35, 5.4, -1.6, .36, 2.75, .12, inPlaster);
  wallX(2.35, 5.4, 1.02, .36, 2.75, .12, inPlaster);
  /* dark timber door frames */
  [[-3.17, -1.93, -2.55], [-.47, .47, 0], [1.23, 2.37, 1.8]].forEach(([z1, z2, mid]) => {
    box(.16, 2.0, .09, darkWood, 2.35, 1.35, z1);
    box(.16, 2.0, .09, darkWood, 2.35, 1.35, z2);
    box(.16, .1, Math.abs(z2 - z1), darkWood, 2.35, 2.32, mid);
  });
  /* kitchen sliding door parked over the wall, opening left clear */
  box(.05, 1.98, 1.0, darkWood, 2.27, 1.35, -1.45);
  box(.06, 1.8, .86, glassMat, 2.27, 1.35, -1.45, { cast: false });
  /* bath sliding door parked open */
  box(.05, 1.98, .8, darkWood, 2.27, 1.35, .85);
  box(.06, 1.8, .68, glassMat, 2.27, 1.35, .85, { cast: false });
  /* half-drawn indigo fusuma into the tatami room */
  box(.07, 1.95, .57, indigo, 2.34, 1.35, 1.535);
  box(.09, .07, .62, darkWood, 2.34, .39, 1.535);
  box(.09, .07, .62, darkWood, 2.34, 2.31, 1.535);
  /* ---------- genkan ---------- */
  box(.38, .95, 1.0, midWood, -4.74, .575, -3.45);
  box(.42, .05, 1.04, darkWood, -4.74, 1.07, -3.45);
  [[-3.4, -2.95, .18], [-3.2, -2.9, -.05]].forEach(([x, z, r]) => {
    box(.13, .045, .27, midWood, x, .135, z, { ry: r });
    box(.035, .045, .09, darkWood, x, .18, z, { ry: r });
    box(.13, .035, .06, darkWood, x, .095, z - .07, { ry: r });
    box(.13, .035, .06, darkWood, x, .095, z + .07, { ry: r });
  });
  cyl(.14, .12, .5, 12, ceramic, -4.5, .35, -3.95);
  cyl(.018, .018, .8, 6, darkWood, -4.45, .72, -3.98, { rz: .12 });
  cyl(.018, .018, .76, 6, darkWood, -4.55, .7, -3.92, { rz: -.09 });
  sphere(.045, midWood, -4.38, 1.0, -3.98);
  /* ---------- living room ---------- */
  const drawerWood = mat("#9a6f4a", { map: textures.wood({ base: "#9a6f4a", dark: "#6f4c32", light: "#b3865e", planks: 3, seed: 12, rx: 1, ry: 1 }), roughness: .7 });
  const lampPaper = mat("#fff0d2", { emissive: "#ffd9a0", emissiveIntensity: .9, roughness: .8 });
  const leafMat = mat("#4f7a4a", { flat: true, roughness: .9 });
  const leafMat2 = mat("#5f8a54", { flat: true, roughness: .9 });
  /* tansu chest on the north wall */
  box(1.7, .92, .48, midWood, -1.6, .82, -4.08);
  box(1.78, .06, .52, darkWood, -1.6, 1.31, -4.08);
  box(1.78, .08, .54, darkWood, -1.6, .4, -4.08);
  [.53, .74, .95, 1.15].forEach(y => {
    box(1.54, .17, .03, drawerWood, -1.6, y, -3.83);
    box(.16, .025, .03, ink, -1.6, y, -3.81);
  });
  cyl(.07, .09, .26, 12, ceramic, -1.25, 1.47, -4.08);
  [[-.04, .08, .1], [.05, .12, -.06], [0, .16, 0]].forEach(([dx, dy, dz], i) => sphere(.07, i ? leafMat2 : leafMat, -1.25 + dx, 1.62 + dy, -4.08 + dz, { sy: 1.2, seg: 8 }));
  /* low table, tea tray and cushions */
  box(1.5, .08, .85, midWood, .25, .72, -.85);
  [[-.62, -.33], [.62, -.33], [-.62, .33], [.62, .33]].forEach(([dx, dz]) => box(.09, .34, .09, darkWood, .25 + dx, .51, -.85 + dz));
  box(.55, .03, .36, ink, .18, .775, -.85);
  sphere(.085, ceramic, .06, .85, -.88, { sy: .85, seg: 12 });
  cyl(.025, .03, .06, 8, ceramic, .06, .94, -.88);
  cyl(.014, .018, .12, 6, ceramic, .16, .87, -.86, { rz: -1.0 });
  cyl(.04, .034, .065, 10, white, .32, .82, -.8);
  cyl(.04, .034, .065, 10, white, .42, .82, -.92);
  rbox(.56, .08, .56, .04, indigo, -.62, .42, -.8, { ry: .15 });
  rbox(.56, .08, .56, .04, ochre, 1.05, .42, -.5, { ry: -.22 });
  rbox(.52, .08, .52, .04, mat("#6f7f8f", { map: textures.fabric({ photo: false, base: "#6f7f8f", dark: "#4f5d6c", light: "#8e9dac", rx: 3, ry: 3 }), roughness: .95 }), -.45, .42, .05, { ry: .4 });
  /* decorative shoji panel on the west wall and a plant in the corner */
  plane(1.7, 1.45, shojiMat, -5.3, 1.55, -.3, { ry: Math.PI / 2 });
  box(.08, .07, 1.86, darkWood, -5.27, 2.3, -.3);
  box(.08, .07, 1.86, darkWood, -5.27, .8, -.3);
  box(.08, 1.56, .07, darkWood, -5.27, 1.55, -1.18);
  box(.08, 1.56, .07, darkWood, -5.27, 1.55, .58);
  cyl(.18, .14, .36, 12, ceramic, -4.55, .54, 1.95);
  sphere(.22, leafMat, -4.55, 1.0, 1.95, { sx: 1.1, sy: .9, sz: 1.1, seg: 8 });
  sphere(.16, leafMat2, -4.38, 1.16, 1.9, { seg: 8 });
  /* paper pendant over the table */
  cyl(.012, .012, .5, 6, ink, .2, 2.44, -.85);
  const pendantLamp = cyl(.15, .26, .26, 16, lampPaper, .2, 2.08, -.85);
  /* ---------- kitchen ---------- */
  box(2.45, .82, .58, midWood, 3.82, .77, -3.95);
  box(2.55, .05, .64, mat("#8d9291", { roughness: .45, metalness: .25 }), 3.82, 1.2, -3.94);
  box(2.42, .56, .03, bathTile, 3.82, 1.5, -4.32);
  box(.6, .03, .4, metal, 3.72, 1.226, -3.95, { cast: false });
  box(.5, .02, .3, ink, 3.72, 1.236, -3.95, { cast: false });
  cyl(.022, .022, .3, 8, metal, 3.72, 1.36, -4.14);
  cyl(.018, .018, .2, 8, metal, 3.72, 1.5, -4.05, { rx: Math.PI / 2 });
  box(.46, .05, .4, ink, 3.02, 1.25, -3.96);
  cyl(.15, .14, .2, 14, metal, 3.02, 1.38, -3.96);
  cyl(.16, .16, .03, 14, ink, 3.02, 1.495, -3.96);
  box(.42, .035, .28, drawerWood, 4.25, 1.245, -3.95);
  sphere(.075, leafMat2, 4.25, 1.31, -3.95, { sy: .7, seg: 8 });
  rbox(.3, .26, .3, .05, white, 4.82, 1.35, -3.95);
  box(.26, .02, .2, ink, 4.82, 1.49, -3.95);
  cyl(.07, .07, .16, 10, ceramic, 4.55, 1.3, -3.98);
  rbox(.58, 1.5, .62, .06, mat("#e9e6dd", { roughness: .5 }), 5.02, 1.11, -2.95);
  box(.02, .025, .54, mat("#c4c1b8", { roughness: .55 }), 4.7, 1.24, -2.95, { cast: false });
  box(.025, .3, .035, mat("#9aa0a2", { roughness: .4, metalness: .5 }), 4.69, 1.46, -2.76, { cast: false });
  box(.025, .24, .035, mat("#9aa0a2", { roughness: .4, metalness: .5 }), 4.69, 1.08, -2.76, { cast: false });
  box(.025, 1.38, .025, metal, 4.72, 1.11, -2.64);
  cyl(.2, .2, .05, 16, lampPaper, 3.8, 2.66, -2.9);
  /* ---------- rebuilt bathroom ---------- */
  const bandTile = mat("#52616b", { roughness: .4 });
  box(.06, .26, 1.7, midWood, -2.96, .23, -3.45);
  box(2.9, 1.88, .03, bathTile, 3.875, 1.31, -1.52);
  box(2.9, 1.88, .03, bathTile, 3.875, 1.31, .945);
  box(.03, 1.88, .98, bathTile, 2.43, 1.31, -1.01);
  box(.03, 1.88, .5, bathTile, 2.43, 1.31, .72);
  box(.03, 1.08, 2.49, bathTile, 5.315, .91, -.275);
  box(.03, .2, 2.49, bathTile, 5.315, 2.15, -.275);
  box(.03, .6, .98, bathTile, 5.315, 1.75, -1.01);
  box(.03, .6, .57, bathTile, 5.315, 1.75, .685);
  box(2.86, .09, .035, bandTile, 3.875, 1.34, -1.5, { cast: false });
  box(2.86, .09, .035, bandTile, 3.875, 1.34, .922, { cast: false });
  box(.035, .09, 2.45, bandTile, 5.295, 1.34, -.275, { cast: false });
  /* tub, water, rim and shower fittings */
  const bathWater = mat("#eef6f4", { map: textures.water({ base: "#6a8f8d", light: "#a9c4c0", dark: "#557b7b", rx: 2, ry: 1, seed: 14 }), roughness: .2, metalness: .1 });
  rbox(.94, .6, 1.56, .1, white, 4.78, .67, -.05);
  plane(.8, 1.4, bathWater, 4.78, .978, -.05, { rx: -Math.PI / 2, cast: false });
  [4.335, 5.225].forEach(x => box(.032, .04, 1.64, white, x, .992, -.05));
  [-.855, .755].forEach(z => box(.9, .04, .032, white, 4.78, .992, z));
  cyl(.022, .022, 1.15, 8, metal, 5.26, 1.6, -1.25);
  cyl(.085, .085, .04, 12, metal, 5.18, 2.13, -1.17, { rz: .5 });
  cyl(.02, .02, .2, 8, metal, 4.78, 1.08, -.92);
  rbox(.38, .28, .3, .03, white, 4.0, .51, .56);
  cyl(.15, .12, .26, 12, mat("#d8e4e2", { roughness: .5 }), 4.42, .5, .6);
  cyl(.13, .1, .1, 12, white, 4.0, .7, .56);
  box(.7, .54, .03, ink, 4.55, 1.62, .925);
  plane(.64, .48, mat("#c9dde2", { roughness: .12, metalness: .65 }), 4.55, 1.62, .908, { ry: Math.PI });
  box(.5, .04, .14, white, 4.55, 1.28, .86);
  cyl(.03, .03, .14, 8, ceramic, 4.4, 1.37, .86);
  cyl(.025, .025, .12, 8, mat("#6d8ea2", { roughness: .45 }), 4.62, 1.36, .86);
  cyl(.2, .2, .05, 16, lampPaper, 3.75, 2.66, -.25);
  /* ---------- tatami room (fourth room) ---------- */
  box(.85, .06, .55, midWood, 3.75, .55, 1.78);
  [[-.34, -.2], [.34, -.2], [-.34, .2], [.34, .2]].forEach(([dx, dz]) => box(.06, .16, .06, darkWood, 3.75 + dx, .45, 1.78 + dz));
  cyl(.055, .045, .07, 10, white, 3.75, .615, 1.78);
  rbox(.5, .07, .5, .03, ochre, 4.65, .41, 1.55, { ry: .3 });
  const scrollMat = mat("#ffffff", { roughness: .95, map: ctx.tex(64, 128, (g, w, h) => {
    g.fillStyle = "#f1ead8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#2b2a27"; g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h * .4, 15, .45, 5.8); g.stroke();
    g.fillStyle = "#2b2a27"; g.fillRect(w / 2 - 10, h * .78, 20, 2);
  }, { wrap: false }) });
  plane(.48, 1.05, scrollMat, 5.31, 1.66, 1.78, { ry: -Math.PI / 2 });
  box(.04, .04, .6, darkWood, 5.29, 2.21, 1.78);
  box(.04, .04, .6, darkWood, 5.29, 1.11, 1.78);
  box(.34, .58, .9, midWood, 5.06, .65, 1.78);
  cyl(.05, .06, .22, 12, ceramic, 5.06, 1.05, 1.5);
  sphere(.09, leafMat, 5.06, 1.24, 1.5, { sx: 1.2, sy: .8, seg: 8 });
  /* ---------- engawa: tea bench, tray, binoculars and plant ---------- */
  box(1.4, .07, .55, midWood, 1.0, .72, 3.22);
  [[-.58, -.18], [.58, -.18], [-.58, .18], [.58, .18]].forEach(([dx, dz]) => box(.08, .35, .08, darkWood, 1.0 + dx, .545, 3.22 + dz));
  rbox(.56, .08, .52, .04, ochre, 1.15, .795, 3.22);
  box(.5, .03, .34, ink, .5, .79, 3.2);
  sphere(.08, ceramic, .4, .87, 3.2, { sy: .85, seg: 12 });
  cyl(.014, .018, .11, 6, ceramic, .49, .89, 3.2, { rz: -1.0 });
  cyl(.04, .034, .06, 10, white, .62, .835, 3.14);
  cyl(.04, .034, .06, 10, white, .7, .835, 3.25);
  [2.68, 2.82].forEach(x => cyl(.04, .04, .12, 10, ink, x, 1.04, 4.11, { rx: Math.PI / 2 }));
  box(.1, .03, .03, ink, 2.75, 1.06, 4.14);
  cyl(.14, .11, .3, 12, ceramic, -4.4, .52, 3.5);
  sphere(.2, leafMat, -4.4, .95, 3.5, { sx: 1.1, sy: .85, seg: 8 });
  sphere(.13, leafMat2, -4.24, 1.1, 3.44, { seg: 8 });
  /* interior point lights: living, kitchen, bath */
  const livingLight = light.point("#ffd6a0", .95, .2, 2.15, -.55, { distance: 8.5, decay: 1.2 });
  const kitchenLight = light.point("#ffe4bd", .36, 3.8, 2.15, -2.9, { distance: 5.5, decay: 1.2 });
  const bathLight = light.point("#e6f2ff", .34, 3.7, 2.15, -.2, { distance: 5, decay: 1.2 });

  /* Collect the loose foliage clusters so they can breathe and sway gently. */
  const foliage = [];
  ctx.scene.traverse(obj => {
    if (obj.isMesh && (obj.material === leafMat || obj.material === leafMat2)) {
      foliage.push({ m: obj, y: obj.position.y, rx: obj.rotation.x, rz: obj.rotation.z, phase: obj.position.x * 1.31 + obj.position.z * .73 });
    }
  });

  /* A few sunlit pollen/dust motes drifting through the open engawa. */
  let motes = null, moteBase = null, motePhase = null;
  if (!reduceMotion) {
    const N = 16, pos = new Float32Array(N * 3);
    moteBase = new Float32Array(N * 3);
    motePhase = new Float32Array(N);
    let seed = 0x5eed1234;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < N; i++) {
      const x = -5.6 + rnd() * 11.2, y = .55 + rnd() * 2.15, z = -2.8 + rnd() * 7.2;
      pos[i * 3] = moteBase[i * 3] = x;
      pos[i * 3 + 1] = moteBase[i * 3 + 1] = y;
      pos[i * 3 + 2] = moteBase[i * 3 + 2] = z;
      motePhase[i] = rnd() * Math.PI * 2;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    const moteTex = ctx.tex(32, 32, (g, w, h) => {
      const rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      rg.addColorStop(0, "rgba(255,246,220,.95)");
      rg.addColorStop(.45, "rgba(255,238,198,.4)");
      rg.addColorStop(1, "rgba(255,238,198,0)");
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    }, { wrap: false });
    const pm = new T.PointsMaterial({ map: moteTex, color: 0xfff0cf, size: .045, sizeAttenuation: true, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending });
    motes = new T.Points(geo, pm);
    motes.frustumCulled = false;
    motes.renderOrder = 2;
    ctx.scene.add(motes);
  }

  ctx.onFrame((now, time, dt) => {
    if (reduceMotion) return;
    ambClock += dt;
    const t = ambClock;
    /* River and bath water: slow surface flow with a light shimmer. */
    waterTex.offset.x = (waterTex.offset.x + dt * .018) % 1;
    waterTex.offset.y = (waterTex.offset.y + dt * .006) % 1;
    waterMat.roughness = .15 + Math.sin(now * .0011) * .022;
    if (bathWater.map) {
      bathWater.map.offset.x = Math.sin(t * .22) * .025;
      bathWater.map.offset.y = (bathWater.map.offset.y + dt * .016) % 1;
    }
    /* Reeds along the riverbank. */
    for (let i = 0; i < reedBlades.length; i++) {
      const r = reedBlades[i];
      r.m.rotation.z = r.rz + Math.sin(t * r.speed + r.phase) * r.amp;
      r.m.rotation.x = r.rx + Math.cos(t * r.speed * .83 + r.phase * 1.3) * r.amp * .55;
    }
    /* Potted foliage around the rooms and engawa. */
    for (let i = 0; i < foliage.length; i++) {
      const f = foliage[i];
      f.m.rotation.z = f.rz + Math.sin(t * .72 + f.phase) * .035;
      f.m.rotation.x = f.rx + Math.cos(t * .58 + f.phase * .7) * .022;
      f.m.position.y = f.y + Math.sin(t * .64 + f.phase) * .006;
    }
    /* Warm interior lights and paper lanterns. */
    const fl = .93 + Math.sin(now * .0021) * .05 + Math.sin(now * .0057 + 1.3) * .025;
    livingLight.intensity = .95 * fl;
    kitchenLight.intensity = .36 * (.94 + Math.sin(now * .0018 + .8) * .04 + Math.sin(now * .0049) * .018);
    bathLight.intensity = .34 * (.95 + Math.sin(now * .0016 + 2.1) * .035);
    lampPaper.emissiveIntensity = .86 + Math.sin(now * .0019) * .06;
    shojiMat.emissiveIntensity = .22 + Math.sin(now * .0012 + .5) * .028;
    if (pendantLamp) {
      pendantLamp.rotation.z = Math.sin(t * .78 + .4) * .02;
      pendantLamp.rotation.x = Math.cos(t * .61) * .014;
    }
    /* Slow drifting pollen in the afternoon light. */
    if (motes) {
      const arr = motes.geometry.attributes.position.array;
      for (let i = 0, n = motePhase.length; i < n; i++) {
        const ph = motePhase[i];
        arr[i * 3] = moteBase[i * 3] + Math.sin(t * .16 + ph) * .26;
        arr[i * 3 + 1] = moteBase[i * 3 + 1] + Math.sin(t * .23 + ph * 1.7) * .13;
        arr[i * 3 + 2] = moteBase[i * 3 + 2] + Math.cos(t * .14 + ph * .6) * .2;
      }
      motes.geometry.attributes.position.needsUpdate = true;
      motes.material.opacity = .42 + Math.sin(t * .38) * .08;
    }
  });
  return {
    fov: 62,
    exposure: .93,
    shots: [
      {
        key: "Road", title: "A riverside lane in Kozagawa",
        text: "Along Kozagawa's clear river, homes line the narrow lane; this sample 1974 house has repainted walls and a dark tiled roof.",
        eye: V(-10.8, 1.86, 6.1), look: V(.6, 1.55, 3.4), hold: 3.4
      },
      {
        key: "Genkan", title: "Genkan: tile, timber and a step up",
        text: "A sunken tile floor and raised step mark the sample genkan, with geta sandals and a slim umbrella stand beside the sliding door.",
        eye: V(-3.1, 1.6, -1.6), look: V(-4.05, .72, -3.7), hold: 3.0, travel: 5.4,
        via: [V(-8.9, 1.8, 4.6), V(-8.3, 1.74, .5), V(-8.0, 1.7, -4.4), V(-6.6, 1.68, -5.5), V(-5.0, 1.66, -5.45), V(-4.0, 1.62, -5.0), V(-3.72, 1.6, -4.35), V(-3.5, 1.6, -3.1)],
        lookVia: [V(-5.0, 1.5, 1.5), V(-4.3, 1.2, -2.6), V(-4.0, .9, -3.4)]
      },
      {
        key: "Living", title: "Living room, refinished floors",
        text: "Refinished wood floors warm the living room, where a low table sits beside an old tansu chest and shoji soften the afternoon light.",
        eye: V(1.55, 1.8, 2.0), look: V(-1.0, 1.05, -2.6), hold: 3.1, travel: 4.6,
        via: [V(-2.45, 1.75, -2.1), V(-1.6, 1.8, -1.0), V(-.5, 1.82, .5), V(.5, 1.8, 1.45)],
        lookVia: [V(-3.5, 1.0, -2.0)]
      },
      {
        key: "Kitchen", title: "Kitchen: practical, simple and bright",
        text: "This sample kitchen keeps a simple older layout, with a compact sink, counter space and a window over the worktop beside the refinished floor.",
        eye: V(2.85, 1.78, -2.55), look: V(4.35, 1.12, -3.55), hold: 3.0, travel: 4.2,
        via: [V(1.1, 1.8, .7), V(1.45, 1.8, -1.2), V(1.9, 1.8, -2.55)]
      },
      {
        key: "Bath", title: "A fresh, rebuilt bathroom",
        text: "The bathroom has been replaced in the sample renovation, with a compact tub, pale tile, and a wooden stool and bucket for daily washing.",
        eye: V(2.95, 1.78, -.45), look: V(4.7, .86, .1), hold: 3.1, travel: 5.4,
        via: [V(2.05, 1.8, -2.55), V(1.6, 1.8, -1.7), V(1.65, 1.8, -.1), V(2.35, 1.76, 0)],
        lookVia: [V(3.0, 1.35, -2.0), V(4.2, 1.0, -.2)]
      },
      {
        key: "River", title: "River view through a wide opening",
        text: "A wide opening frames the engawa, the Koza River and the forested slope beyond; a cushion, tea set and binoculars wait by the rail.",
        eye: V(.55, 1.8, 1.85), look: V(.5, .75, 11.5), hold: 3.4, travel: 4.6,
        via: [V(2.35, 1.76, 0), V(1.5, 1.8, .5), V(.8, 1.8, 1.3)],
        lookVia: [V(2.4, 1.0, .3), V(1.0, 1.0, 6.0)]
      }
    ]
  };
};
