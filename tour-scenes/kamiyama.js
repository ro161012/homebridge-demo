/* Paint the UI and poster first, then build the 3D scene. */
requestAnimationFrame(() => setTimeout(() => {
{
if (!window.THREE) { document.getElementById("fail").style.display = "grid"; throw new Error("three.js missing"); }
const T = THREE;
const canvas = document.getElementById("scene");
function softwareGL() {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl") || probe.getContext("experimental-webgl");
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|software|swangle|basic render/i.test(String(name));
  } catch { return false; }
}
const GL_OK = window.HBSoftRenderer ? window.HBSoftRenderer.canUseWebGL() : true;
const SOFTWARE_GL = softwareGL();
let SOFTWARE = SOFTWARE_GL || !GL_OK;
let LOW_POWER = matchMedia("(max-width: 760px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || SOFTWARE;
const tBuildStart = performance.now();
if (window.__hbLoad) window.__hbLoad(30, "Building the room");
let renderer = null;
if (GL_OK) {
  try { renderer = new T.WebGLRenderer({ canvas, antialias: !SOFTWARE_GL, powerPreference: LOW_POWER ? "default" : "high-performance" }); }
  catch (e) { console.warn("Tour WebGL unavailable, using the Canvas 2D fallback", e); renderer = null; }
}
if (!renderer) {
  if (!window.HBSoftRenderer) { document.getElementById("fail").style.display = "grid"; throw new Error("WebGL unavailable"); }
  try { renderer = window.HBSoftRenderer.create(T, canvas, { label: "tour-kamiyama" }); }
  catch (e) { console.error("Tour fallback renderer unavailable", e); document.getElementById("fail").style.display = "grid"; throw e; }
  LOW_POWER = true;
  SOFTWARE = true;
}
renderer.shadowMap.enabled = !SOFTWARE;
renderer.shadowMap.type = LOW_POWER ? T.PCFShadowMap : T.PCFSoftShadowMap;
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = .95;
const MAX_ANISO = Math.min(LOW_POWER ? 4 : 8, renderer.capabilities.getMaxAnisotropy());

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(60, 1, 0.12, 160);
camera.rotation.order = "YXZ";

/* ---------- fast-start textures ----------
   The photographic scans in assets/textures are the real surface maps. The
   first frame uses 4px colour swatches plus shared flat normal and roughness
   maps. Each photo set swaps in as soon as it has decoded. */
function cvs(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; }
function canvasTex(c, { srgb = true, rx = 1, ry = 1, wrap = true } = {}) {
  const t = new T.CanvasTexture(c);
  if (srgb) t.encoding = T.sRGBEncoding;
  t.wrapS = t.wrapT = wrap ? T.RepeatWrapping : T.ClampToEdgeWrapping;
  t.repeat.set(rx, ry); t.anisotropy = MAX_ANISO;
  return t;
}
function withRepeat(mat, rx, ry, tint) {
  const m = mat.clone();
  ["map", "normalMap", "roughnessMap", "bumpMap", "emissiveMap"].forEach(k => {
    if (!mat[k]) return;
    const t = mat[k].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; m[k] = t;
  });
  if (tint !== undefined) m.color.setHex(tint);
  return m;
}
/* deterministic random so every load builds the same garden and textures */
const rnd = (() => { let s = 73; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();

/* sky: high-cloud dawn plate, also drives the background */
const skyTex = canvasTex(cvs(512, 256, (g, w, h) => {
  let ss = 911;
  const sr = () => ((ss = (ss * 1664525 + 1013904223) >>> 0) / 4294967296);
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, "#4a7aa6"); gr.addColorStop(.30, "#82a7c4");
  gr.addColorStop(.56, "#bdd2da"); gr.addColorStop(.74, "#e3e3d8");
  gr.addColorStop(.88, "#e9e2cf"); gr.addColorStop(1, "#d5d8c8");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const hz = g.createLinearGradient(0, h * .58, 0, h * .82);
  hz.addColorStop(0, "rgba(255,246,226,0)"); hz.addColorStop(.6, "rgba(255,244,220,.20)"); hz.addColorStop(1, "rgba(255,244,220,0)");
  g.fillStyle = hz; g.fillRect(0, h * .58, w, h * .24);
  const sun = g.createRadialGradient(w * .19, h * .68, 0, w * .19, h * .68, h * .36);
  sun.addColorStop(0, "rgba(255,228,180,.38)"); sun.addColorStop(.4, "rgba(255,224,178,.12)"); sun.addColorStop(1, "rgba(255,224,178,0)");
  g.fillStyle = sun; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) {
    const cy = h * (.16 + sr() * .36), cx = sr() * w, cs = .55 + sr() * .95, n = 3 + Math.floor(sr() * 4);
    for (let k = 0; k < n; k++) {
      const y = cy + (sr() - .5) * 16 * cs, x = cx + (sr() - .5) * 86 * cs, rw = 36 + sr() * 90 * cs, rh = 5 + sr() * 11 * cs;
      const cg = g.createRadialGradient(x, y, 1, x, y, rw);
      cg.addColorStop(0, `rgba(255,252,242,${.15 + sr() * .15})`); cg.addColorStop(.5, "rgba(252,246,232,.08)"); cg.addColorStop(1, "rgba(255,252,242,0)");
      g.save(); g.translate(x, y); g.scale(1, rh / rw); g.translate(-x, -y);
      g.fillStyle = cg; g.beginPath(); g.arc(x, y, rw, 0, 7); g.fill(); g.restore();
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = sr() * w, y = h * (.08 + sr() * .18), len = 90 + sr() * 130;
    g.strokeStyle = `rgba(255,255,255,${.06 + sr() * .05})`; g.lineWidth = 2 + sr() * 3;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * .35, y - 5, x + len * .65, y + 5, x + len, y + (sr() - .5) * 5); g.stroke();
  }
  const img = g.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (sr() - .5) * 6; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(img, 0, 0);
}), { wrap: false });
skyTex.wrapS = skyTex.wrapT = T.ClampToEdgeWrapping;
scene.background = skyTex;
scene.fog = new T.Fog("#d7e0de", 28, 92);

/* shared flat maps and one tiny colour swatch per photo set */
const flatNormal = canvasTex(cvs(4, 4, g => { g.fillStyle = "#8080ff"; g.fillRect(0, 0, 4, 4); }), { srgb: false });
const flatRough = canvasTex(cvs(4, 4, g => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 4, 4); }), { srgb: false });
const swatchCache = new Map();
function swatch(hex) {
  let t = swatchCache.get(hex);
  if (!t) { t = canvasTex(cvs(4, 4, g => { g.fillStyle = hex; g.fillRect(0, 0, 4, 4); })); swatchCache.set(hex, t); }
  return t;
}
/* mean colour of each graded photo scan, used only before the scan arrives */
const SW = {
  tatami: "#8a7f61", wood: "#75593f", plank: "#705942", plaster: "#e1ddda", doma: "#9c7d60",
  paper: "#f4f3f1", grass: "#93825e", moss: "#635542", gravel: "#503e2b", raked: "#6c6152",
  thatch: "#4f4c46", tile: "#d0cbbb", stone: "#6b6054", fabric: "#94a9c8", bamboo: "#cead88",
  ash: "#625548", table: "#5c3e2a", lacquer: "#2a190e",
  bark: "#473423", gardenRock: "#6c6a56", kawara: "#605c4a", forest: "#44351f"
};

/* shoji emissive lattice (the colour map comes from the paper photo set) */
const shojiGlow = canvasTex(cvs(256, 512, (g, w, h) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#101010";
  for (let i = 0; i <= 4; i++) g.fillRect(i * w / 4 - 1.75, 0, 3.5, h);
  for (let j = 0; j <= 8; j++) g.fillRect(0, j * h / 8 - 1.75, w, 3.5);
  g.fillRect(0, 0, 8.5, h); g.fillRect(w - 8.5, 0, 8.5, h); g.fillRect(0, 0, w, 8.5); g.fillRect(0, h - 8.5, w, 8.5);
}));

/* mottled leaf canopies with veins and leaf-scale flecks (not part of the photo sets) */
function leafCanvas(base, tones) {
  return cvs(384, 384, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = tones[(rnd() * tones.length) | 0]; g.globalAlpha = .08 + rnd() * .1; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 18 + rnd() * 68, 12 + rnd() * 45, rnd() * 3, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    for (let i = 0; i < 3400; i++) {
      const x = rnd() * w, y = rnd() * h, r = 1.1 + rnd() * 3.8;
      g.fillStyle = tones[(rnd() * tones.length) | 0];
      g.save(); g.translate(x, y); g.rotate(rnd() * 6.28);
      g.beginPath(); g.ellipse(0, 0, r, r * .52, 0, 0, 7); g.fill();
      if (r > 2.2) { g.strokeStyle = `rgba(226,235,196,${.04 + rnd() * .075})`; g.lineWidth = .4; g.beginPath(); g.moveTo(-r * .7, 0); g.lineTo(r * .7, 0); g.stroke(); }
      g.restore();
    }
    for (let i = 0; i < 1000; i++) { g.fillStyle = `rgba(${rnd() < .5 ? "18,28,15" : "218,229,181"},${.025 + rnd() * .07})`; g.fillRect(rnd() * w, rnd() * h, 1, 1); }
  });
}
const leafGreenTex = canvasTex(leafCanvas("#4a6d3b", ["#3b5a30", "#537844", "#628c4f", "#33502a", "#739b5c"]), { rx: 2, ry: 2 });
const leafRedTex = canvasTex(leafCanvas("#94472a", ["#aa542c", "#bd6537", "#7c3a20", "#ce7a45", "#a84b2a"]), { rx: 2, ry: 2 });

/* glow and contact-shadow sprites */
const glowTex = canvasTex(cvs(128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,196,116,.95)"); gr.addColorStop(.35, "rgba(255,126,44,.42)"); gr.addColorStop(1, "rgba(255,96,24,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));
const shadowTex = canvasTex(cvs(128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  gr.addColorStop(0, "rgba(0,0,0,.62)"); gr.addColorStop(.42, "rgba(0,0,0,.30)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));
shadowTex.wrapS = shadowTex.wrapT = T.ClampToEdgeWrapping;
const mossAlpha = canvasTex(cvs(64, 64, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2);
  gr.addColorStop(0, "#fff"); gr.addColorStop(.62, "#fff"); gr.addColorStop(1, "#000");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
}), { srgb: false });

/* fusuma: ink landscape on warm paper, gold flecks, dark frame (not part of the photo sets) */
const fusumaTex = canvasTex(cvs(384, 768, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f1e7d0"); gr.addColorStop(1, "#e4d6b8");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,244,210,${.05 + rnd() * .12})`; g.fillRect(rnd() * w, rnd() * h, 1, 1); }
  g.fillStyle = "rgba(64,82,70,.26)"; g.beginPath(); g.moveTo(0, h * .74); g.lineTo(w * .28, h * .56); g.lineTo(w * .5, h * .66); g.lineTo(w * .78, h * .49); g.lineTo(w, h * .6); g.lineTo(w, h * .84); g.lineTo(0, h * .84); g.fill();
  g.fillStyle = "rgba(48,64,54,.20)"; g.beginPath(); g.moveTo(0, h * .64); g.lineTo(w * .22, h * .58); g.lineTo(w * .42, h * .69); g.lineTo(w * .68, h * .56); g.lineTo(w, h * .67); g.lineTo(w, h * .74); g.lineTo(0, h * .74); g.fill();
  g.strokeStyle = "rgba(32,42,36,.30)"; g.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(w * (.1 + i * .14), h * .8); g.bezierCurveTo(w * .2, h * .7, w * .3, h * .78, w * .4, h * .66); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(190,154,72,${.2 + rnd() * .35})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 1.5); }
  g.fillStyle = "#3a2414"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h);
  g.fillStyle = "#1f1f1f"; g.beginPath(); g.arc(w * .82, h * .5, 7, 0, 7); g.fill();
  g.fillStyle = "#b8321e"; g.beginPath(); g.arc(w * .82, h * .5, 3, 0, 7); g.fill();
}));

/* hanging scroll with calligraphy (not part of the photo sets) */
const scrollTex = canvasTex(cvs(192, 576, (g, w, h) => {
  g.fillStyle = "#43564d"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#f3e8ce"; g.fillRect(16, 45, w - 32, h - 105);
  for (let i = 0; i < 250; i++) { g.fillStyle = `rgba(120,104,76,${rnd() * .06})`; g.fillRect(16 + rnd() * (w - 32), 45 + rnd() * (h - 105), 1, 1); }
  g.strokeStyle = "#1a1a1a"; g.lineCap = "round";
  g.lineWidth = 5; g.beginPath(); g.moveTo(w * .34, h * .63); g.bezierCurveTo(w * .4, h * .51, w * .52, h * .44, w * .64, h * .34); g.stroke();
  g.lineWidth = 3; g.beginPath(); g.moveTo(w * .46, h * .51); g.quadraticCurveTo(w * .56, h * .46, w * .69, h * .47); g.stroke();
  g.lineWidth = 2; g.beginPath(); g.moveTo(w * .42, h * .55); g.quadraticCurveTo(w * .34, h * .5, w * .29, h * .43); g.stroke();
  [[.4, .53], [.48, .47], [.56, .41], [.63, .35], [.69, .46], [.33, .43]].forEach(([px, py], i) => {
    g.fillStyle = i % 2 ? "#b8321e" : "#d9695a"; g.beginPath(); g.arc(w * px, h * py, 5, 0, 7); g.fill();
    g.fillStyle = "#f3e8ce"; g.beginPath(); g.arc(w * px, h * py, 2, 0, 7); g.fill();
  });
  g.fillStyle = "#b8321e"; g.fillRect(w * .56, h * .62, 9, 9);
  g.fillStyle = "#2b2b2b"; g.fillRect(4, h - 30, w - 8, 12);
}));

/* ---------- materials ---------- */
const M = {
  tatami: new T.MeshStandardMaterial({ map: swatch(SW.tatami), normalMap: flatNormal, normalScale: new T.Vector2(.32, .32), roughnessMap: flatRough, roughness: 1, envMapIntensity: .3 }),
  tatami2: new T.MeshStandardMaterial({ map: swatch(SW.tatami), color: 0xf4ecd8, normalMap: flatNormal, normalScale: new T.Vector2(.32, .32), roughnessMap: flatRough, roughness: 1, envMapIntensity: .3 }),
  tatami3: new T.MeshStandardMaterial({ map: swatch(SW.tatami), color: 0xe9dfc8, normalMap: flatNormal, normalScale: new T.Vector2(.32, .32), roughnessMap: flatRough, roughness: 1, envMapIntensity: .3 }),
  wood: new T.MeshStandardMaterial({ map: swatch(SW.wood), color: 0xc9a37e, normalMap: flatNormal, normalScale: new T.Vector2(.45, .45), roughnessMap: flatRough, roughness: 1, envMapIntensity: .5 }),
  woodDark: new T.MeshStandardMaterial({ map: swatch(SW.wood), color: 0x8d8174, normalMap: flatNormal, normalScale: new T.Vector2(.45, .45), roughnessMap: flatRough, roughness: 1, envMapIntensity: .55 }),
  woodLight: new T.MeshStandardMaterial({ map: swatch(SW.wood), color: 0xe0d0ba, normalMap: flatNormal, normalScale: new T.Vector2(.45, .45), roughnessMap: flatRough, roughness: 1, envMapIntensity: .45 }),
  plank: new T.MeshStandardMaterial({ map: swatch(SW.plank), color: 0xd0b795, normalMap: flatNormal, normalScale: new T.Vector2(.7, .7), roughnessMap: flatRough, roughness: 1, envMapIntensity: .55 }),
  floor: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.plank), normalMap: flatNormal, normalScale: new T.Vector2(.72, .72), roughnessMap: flatRough, roughness: 1, envMapIntensity: .6 }), 6, 3, 0xf6e9d6),
  engawa: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.plank), normalMap: flatNormal, normalScale: new T.Vector2(.65, .65), roughnessMap: flatRough, roughness: 1, envMapIntensity: .65 }), 6, .6, 0xe2cfb4),
  cabinet: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.plank), normalMap: flatNormal, normalScale: new T.Vector2(.5, .5), roughnessMap: flatRough, roughness: 1, envMapIntensity: .5 }), 1.2, .7, 0xd8c4a8),
  plaster: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.plaster), normalMap: flatNormal, normalScale: new T.Vector2(.2, .2), roughnessMap: flatRough, roughness: 1, envMapIntensity: .3 }), 10, 4),
  doma: new T.MeshStandardMaterial({ map: swatch(SW.doma), normalMap: flatNormal, normalScale: new T.Vector2(.45, .45), roughnessMap: flatRough, roughness: 1, envMapIntensity: .3 }),
  shoji: new T.MeshStandardMaterial({ map: swatch(SW.paper), emissiveMap: shojiGlow, emissive: new T.Color("#ffd9a0"), emissiveIntensity: .32, normalMap: flatNormal, normalScale: new T.Vector2(.5, .5), roughnessMap: flatRough, roughness: .94, side: T.DoubleSide, envMapIntensity: .25 }),
  fusuma: new T.MeshStandardMaterial({ map: fusumaTex, roughness: .9, side: T.DoubleSide, envMapIntensity: .2 }),
  scroll: new T.MeshStandardMaterial({ map: scrollTex, roughness: .92, envMapIntensity: .15 }),
  grass: new T.MeshStandardMaterial({ map: swatch(SW.grass), color: 0xb0ad95, normalMap: flatNormal, normalScale: new T.Vector2(.35, .35), roughnessMap: flatRough, roughness: 1, envMapIntensity: .2 }),
  moss: new T.MeshStandardMaterial({ map: swatch(SW.moss), normalMap: flatNormal, normalScale: new T.Vector2(.25, .25), roughnessMap: flatRough, alphaMap: mossAlpha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, roughness: 1, envMapIntensity: .22 }),
  gravel: new T.MeshStandardMaterial({ map: swatch(SW.gravel), color: 0xb5ab99, normalMap: flatNormal, normalScale: new T.Vector2(.4, .4), roughnessMap: flatRough, roughness: 1, envMapIntensity: .24 }),
  raked: new T.MeshStandardMaterial({ map: swatch(SW.raked), color: 0x9a958a, normalMap: flatNormal, normalScale: new T.Vector2(.25, .25), roughnessMap: flatRough, roughness: 1, envMapIntensity: .24 }),
  thatch: new T.MeshStandardMaterial({ map: swatch(SW.thatch), color: 0xb8aa90, normalMap: flatNormal, normalScale: new T.Vector2(.5, .5), roughnessMap: flatRough, roughness: .98, envMapIntensity: .16 }),
  tile: new T.MeshStandardMaterial({ map: swatch(SW.tile), normalMap: flatNormal, normalScale: new T.Vector2(.5, .5), roughnessMap: flatRough, roughness: 1, envMapIntensity: .9 }),
  ash: new T.MeshStandardMaterial({ map: swatch(SW.ash), color: 0x6f6a61, normalMap: flatNormal, normalScale: new T.Vector2(.45, .45), roughnessMap: flatRough, roughness: 1, envMapIntensity: .2 }),
  iron: new T.MeshStandardMaterial({ map: swatch("#6e6a62"), normalMap: flatNormal, normalScale: new T.Vector2(.35, .35), roughnessMap: flatRough, color: 0x29251f, roughness: .56, metalness: .55, envMapIntensity: 1.0 }),
  steel: new T.MeshStandardMaterial({ color: 0x9aa0a4, roughness: .34, metalness: 1, envMapIntensity: 1.1 }),
  fridge: new T.MeshStandardMaterial({ map: swatch(SW.plaster), normalMap: flatNormal, normalScale: new T.Vector2(.2, .2), roughnessMap: flatRough, color: 0xded9cd, roughness: .34, metalness: .2, envMapIntensity: .65 }),
  charcoal: new T.MeshStandardMaterial({ map: swatch(SW.wood), normalMap: flatNormal, normalScale: new T.Vector2(.4, .4), roughnessMap: flatRough, color: 0x241c16, roughness: .97, metalness: .02 }),
  stone: new T.MeshStandardMaterial({ map: swatch(SW.stone), color: 0xc9c3b6, normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, roughness: .95, envMapIntensity: .35 }),
  stoneDark: new T.MeshStandardMaterial({ map: swatch(SW.stone), color: 0x8e8a80, normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, roughness: .95, envMapIntensity: .35 }),
  stoneLight: new T.MeshStandardMaterial({ map: swatch(SW.stone), color: 0xd6d0c4, normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, roughness: .9, envMapIntensity: .35 }),
  foundation: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.stone), color: 0x79736a, normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, roughness: .96, envMapIntensity: .3 }), 6, .5),
  cushion: new T.MeshStandardMaterial({ map: swatch(SW.fabric), normalMap: flatNormal, normalScale: new T.Vector2(.5, .5), roughnessMap: flatRough, roughness: .96, envMapIntensity: .22 }),
  cushionNatural: new T.MeshStandardMaterial({ map: swatch(SW.fabric), normalMap: flatNormal, normalScale: new T.Vector2(.5, .5), roughnessMap: flatRough, roughness: .96, envMapIntensity: .22 }),
  ember: new T.MeshStandardMaterial({ color: 0x2a0d04, emissive: new T.Color("#ff4a0a"), emissiveIntensity: 1.9, roughness: .9 }),
  paper: new T.MeshStandardMaterial({ map: swatch(SW.paper), normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, color: 0xfff3d8, emissive: new T.Color("#ffcf8a"), emissiveIntensity: .95, roughness: .9, envMapIntensity: .1 }),
  paperShade: new T.MeshStandardMaterial({ map: swatch(SW.paper), normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, color: 0xfff5de, emissive: new T.Color("#ffd9a0"), emissiveIntensity: .8, roughness: .92, envMapIntensity: .1 }),
  counter: new T.MeshStandardMaterial({ map: swatch(SW.stone), color: 0xe4dccd, normalMap: flatNormal, normalScale: new T.Vector2(.25, .25), roughness: .3, envMapIntensity: .8 }),
  dark: new T.MeshStandardMaterial({ map: swatch(SW.wood), normalMap: flatNormal, normalScale: new T.Vector2(.35, .35), roughnessMap: flatRough, color: 0x2c2a26, roughness: .62, envMapIntensity: .4 }),
  glass: new T.MeshStandardMaterial({ color: 0xe8f3f6, transparent: true, opacity: .15, roughness: .05, metalness: 0, envMapIntensity: .7, side: T.DoubleSide, depthWrite: false }),
  ceramic: new T.MeshStandardMaterial({ color: 0xe9e2d4, roughness: .18, metalness: 0, envMapIntensity: 1.25 }),
  celadon: new T.MeshStandardMaterial({ color: 0x5d7b6d, roughness: .15, metalness: 0, envMapIntensity: 1.3 }),
  lacquer: new T.MeshStandardMaterial({ map: swatch(SW.lacquer), normalMap: flatNormal, normalScale: new T.Vector2(.3, .3), roughnessMap: flatRough, color: 0x341d12, roughness: .26, metalness: 0, envMapIntensity: .55 }),
  table: new T.MeshStandardMaterial({ map: swatch(SW.table), normalMap: flatNormal, normalScale: new T.Vector2(.35, .35), roughnessMap: flatRough, color: 0x6a4029, roughness: .3, metalness: .02, envMapIntensity: .6 }),
  water: new T.MeshStandardMaterial({ color: 0x27373b, roughness: .04, metalness: 0, envMapIntensity: 2.0 }),
  bamboo: new T.MeshStandardMaterial({ map: swatch(SW.bamboo), normalMap: flatNormal, normalScale: new T.Vector2(.4, .4), roughnessMap: flatRough, color: 0x6e7a42, roughness: .58, envMapIntensity: .45 }),
  leafG: new T.MeshStandardMaterial({ map: leafGreenTex, color: 0xffffff, roughness: 1, envMapIntensity: .18 }),
  leafMid: new T.MeshStandardMaterial({ map: leafGreenTex, color: 0xeef4e2, roughness: 1, envMapIntensity: .18 }),
  leafR: new T.MeshStandardMaterial({ map: leafRedTex, color: 0xfff0e4, roughness: 1, envMapIntensity: .18 }),
  hill: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.forest), normalMap: flatNormal, normalScale: new T.Vector2(.35, .35), roughnessMap: flatRough, roughness: 1, envMapIntensity: .12 }), 4, 2, 0x5e7861),
  forest: withRepeat(new T.MeshStandardMaterial({ map: swatch(SW.forest), normalMap: flatNormal, normalScale: new T.Vector2(.4, .4), roughnessMap: flatRough, roughness: 1, envMapIntensity: .15 }), 4, 2, 0x9fbf74),
  bark: new T.MeshStandardMaterial({ map: swatch(SW.bark), normalMap: flatNormal, normalScale: new T.Vector2(.6, .6), roughnessMap: flatRough, roughness: 1, envMapIntensity: .25 }),
  gardenRock: new T.MeshStandardMaterial({ map: swatch(SW.gardenRock), normalMap: flatNormal, normalScale: new T.Vector2(.55, .55), roughnessMap: flatRough, roughness: .95, envMapIntensity: .3 }),
  kawara: new T.MeshStandardMaterial({ map: swatch(SW.kawara), normalMap: flatNormal, normalScale: new T.Vector2(.6, .6), roughnessMap: flatRough, roughness: .9, envMapIntensity: .5 })
};

/* ---------- photographic PBR textures ---------- */
const photoSets = [
  { key: 'tatami', mats: [M.tatami, M.tatami2, M.tatami3] },
  { key: 'wood', mats: [M.wood, M.woodDark, M.woodLight, M.cabinet, M.charcoal, M.dark, M.engawa, M.floor] },
  { key: 'plank', mats: [M.plank] },
  { key: 'plaster', mats: [M.plaster, M.fridge] },
  { key: 'doma', mats: [M.doma], repeat: [2, 2] },
  { key: 'paper', mats: [M.shoji, M.paper, M.paperShade], repeat: [1, 1] },
  { key: 'grass', mats: [M.grass], repeat: [38, 38] },
  { key: 'moss', mats: [M.moss], repeat: [2, 2] },
  { key: 'gravel', mats: [M.gravel] },
  { key: 'raked', mats: [M.raked], repeat: [3, 2] },
  { key: 'thatch', mats: [M.thatch], repeat: [2, 2] },
  { key: 'walltile', mats: [M.tile], repeat: [2, 2] },
  { key: 'stone', mats: [M.stone, M.stoneDark, M.stoneLight, M.foundation, M.counter] },
  { key: 'fabric', mats: [M.cushion, M.cushionNatural], repeat: [1, 1] },
  { key: 'bamboo', mats: [M.bamboo], repeat: [1, 1] },
  { key: 'ash', mats: [M.ash], repeat: [1, 1] },
  { key: 'table', mats: [M.table], repeat: [1, 1] },
  { key: 'lacquer', mats: [M.lacquer], repeat: [1, 1] },
  { key: 'metal', mats: [M.iron], repeat: [2, 2] },
  { key: 'bark', mats: [M.bark], repeat: [1, 2] },
  { key: 'mossyrock', mats: [M.gardenRock], repeat: [1, 1] },
  { key: 'kawara', mats: [M.kawara], repeat: [2, 1] },
  { key: 'leaves', mats: [M.leafR, M.forest, M.hill] }
];

const loadPhoto = (url, srgb, priority, fallback) => new Promise((resolve) => {
  const pre = window.__hbTexImg && window.__hbTexImg[url];
  const img = pre || new Image();
  img.decoding = "async";
  if ("fetchPriority" in img) img.fetchPriority = priority;
  if (!pre) img.src = url;
  const make = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => {
    const t = new T.Texture(img);
    if (srgb) t.encoding = T.sRGBEncoding;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = MAX_ANISO;
    t.needsUpdate = true;
    resolve(t);
  });
  const fallbackImg = () => {
    if (!fallback) { resolve(null); return; }
    const alt = new Image(); alt.decoding = "async"; if ("fetchPriority" in alt) alt.fetchPriority = priority;
    alt.onload = () => (alt.decode ? alt.decode().catch(() => {}) : Promise.resolve()).then(() => {
      const t = new T.Texture(alt);
      if (srgb) t.encoding = T.sRGBEncoding;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = MAX_ANISO;
      t.needsUpdate = true;
      resolve(t);
    });
    alt.onerror = () => resolve(null);
    alt.src = fallback;
  };
  if (img.complete) {
    if (img.naturalWidth > 0) make(); else fallbackImg();
  } else {
    img.addEventListener("load", make, { once: true });
    img.addEventListener("error", fallbackImg, { once: true });
  }
});
const clonePhoto = (source, reference, repeat) => {
  const t = source.clone();
  t.encoding = source.encoding;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = MAX_ANISO;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  else if (reference && reference.repeat) t.repeat.copy(reference.repeat);
  else t.repeat.set(1, 1);
  t.needsUpdate = true;
  return t;
};

const TEX_VERSION = '?v=20261217b';
function preparePhotoSet(set, priority) {
  const base = `assets/textures-hi/${set.key}/`, legacy = `assets/textures-opt/${set.key}/`;
  return Promise.all([
    loadPhoto(base + 'diffuse.webp' + TEX_VERSION, true, priority, legacy + 'diffuse.webp'),
    loadPhoto(base + 'normal.webp' + TEX_VERSION, false, priority, legacy + 'normal.webp'),
    loadPhoto(base + 'rough.webp' + TEX_VERSION, false, priority, legacy + 'rough.webp')
  ]).then(([diffuse, normal, rough]) => diffuse ? { set, diffuse, normal, rough } : null);
}
function applyPhotoSet({ set, diffuse, normal, rough }) {
  const cache = new Map();
  const cloneFor = (source, ref, repeat, slot) => {
    const rx = repeat ? repeat[0] : 1, ry = repeat ? repeat[1] : 1;
    const key = `${slot}:${rx}x${ry}`;
    if (!cache.has(key)) cache.set(key, clonePhoto(source, ref, repeat));
    return cache.get(key);
  };
  set.mats.forEach((mat) => {
    const ref = mat.map || mat.normalMap || mat.roughnessMap;
    const rep = set.repeat || (ref && ref.repeat ? [ref.repeat.x, ref.repeat.y] : null);
    mat.map = cloneFor(diffuse, ref, rep, 'map');
    if (normal) mat.normalMap = cloneFor(normal, ref, rep, 'normal');
    if (rough && mat !== M.counter) mat.roughnessMap = cloneFor(rough, ref, rep, 'rough');
    mat.needsUpdate = true;
  });
  return 1 + (normal ? 1 : 0) + (rough ? 1 : 0);
}

/* All photo sets load at once and the loader waits for them (max 4 s), so no
   surface swaps texture after the first visible frame. */
const PHOTO_ORDER = ['grass', 'thatch', 'gravel', 'stone', 'fabric', 'wood', 'plank', 'plaster', 'paper', 'walltile', 'doma', 'raked', 'moss', 'bamboo', 'ash', 'tatami', 'table', 'lacquer', 'metal', 'bark', 'mossyrock', 'kawara', 'leaves'];
const PHOTO_FIRST = 8;
const photoJobs = [];
const photoDebug = location.search.includes("debug") ? (window.__tourPhotos = { loaded: 0, applied: 0, total: PHOTO_ORDER.length * 3 }) : null;
let photoStarted = false;
function queuePhotoSet(key, idx) {
  const set = photoSets.find(s => s.key === key);
  if (!set) return;
  const job = { state: 0, result: null, count: 0 };
  photoJobs.push(job);
  preparePhotoSet(set, idx < PHOTO_FIRST ? "high" : "auto").then(result => {
    job.result = result; job.state = result ? 1 : 2;
    if (result) {
      job.count = 1 + (result.normal ? 1 : 0) + (result.rough ? 1 : 0);
      if (photoDebug) photoDebug.loaded += job.count;
    }
  }).catch(() => { job.state = 2; });
}
function startPhotoTextures() {
  if (photoStarted) return;
  photoStarted = true;
  PHOTO_ORDER.forEach((key, idx) => queuePhotoSet(key, idx));
}
function applyReadyPhotoSets(limit) {
  for (let i = 0, done = 0; i < photoJobs.length && done < limit; i++) {
    const job = photoJobs[i];
    if (job.state !== 1) continue;
    job.state = 2;
    applyPhotoSet(job.result);
    job.result = null;
    if (photoDebug) photoDebug.applied += job.count;
    done++;
  }
}
/* Start texture downloads at once; they overlap the scene build below. */
startPhotoTextures();

/* Colour grades matched to the graded photo scans. */
M.plaster.color.setHex(0xfff5e6);
M.tatami.color.setHex(0xf6efd8);
M.doma.color.setHex(0xb7a184);
M.tile.color.setHex(0xf7f2e8);
M.cabinet.color.setRGB(2.0, 1.85, 1.65);
M.plank.color.setHex(0xcdbca8);
M.engawa.color.setRGB(2.3, 2.05, 1.8);
M.floor.color.setRGB(2.1, 1.9, 1.7);
M.counter.color.setHex(0xe8e0d2);
M.cushion.color.setHex(0x4c4b48);
M.cushion.roughness = .98;
if (M.cushion.normalMap) M.cushion.normalScale.set(1.4, 1.4);
M.cushionNatural.color.setHex(0xb8a184);
M.table.color.setHex(0xffffff);
M.lacquer.color.setHex(0xffffff);
M.bamboo.color.setHex(0x9ba36e);
M.wood.color.setHex(0xd6c0a4);
M.grass.color.setHex(0xa4c47e);
M.thatch.color.setHex(0xd2b486);
M.fridge.color.setRGB(1.55, 1.55, 1.5);
M.iron.color.setHex(0x9a9184);
M.charcoal.color.setHex(0x5a4a3c);
M.dark.color.setHex(0x4a443c);
M.leafR.color.setRGB(2.8, 1.15, 0.65);
M.leafR.normalScale = new T.Vector2(.5, .5);
M.forest.color.setRGB(1.7, 2.0, 1.3);
M.hill.color.setRGB(1.5, 1.8, 1.3);
M.kawara.color.setHex(0xe8eef2);
M.cushion.normalScale.set(1.05, 1.05);
M.cushionNatural.normalScale.set(.9, .9);
/* ---------- end photographic PBR textures ---------- */

const batchTransparent = new Set([M.moss, M.glass]);


function box(w, h, d, mat, x, y, z, opts = {}) {
  const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = opts.cast !== false; m.receiveShadow = true;
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rx) m.rotation.x = opts.rx;
  if (opts.rz) m.rotation.z = opts.rz;
  scene.add(m); return m;
}
function rbox(w, h, d, mat, x, y, z, opts = {}) {
  const rad = Math.min(opts.r === undefined ? .012 : opts.r, Math.min(w, h, d) * .44);
  const geo = (T.RoundedBoxGeometry && rad > .0004) ? new T.RoundedBoxGeometry(w, h, d, opts.seg || 3, rad) : new T.BoxGeometry(w, h, d);
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = opts.cast !== false; m.receiveShadow = true;
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rx) m.rotation.x = opts.rx;
  if (opts.rz) m.rotation.z = opts.rz;
  scene.add(m); return m;
}
function plane(w, h, mat, x, y, z, rx = 0, ry = 0) {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true;
  scene.add(m); return m;
}
const repeatMat = (base, rx, ry) => withRepeat(base, rx, ry);
const contactMats = new Map();
function contact(w, d, x, z, op = .34, y = FL + .046) {
  let mat = contactMats.get(op);
  if (!mat) {
    mat = new T.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    mat.userData.batchTransparent = true;
    contactMats.set(op, mat);
  }
  const m = new T.Mesh(new T.PlaneGeometry(w, d), mat);
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 2; scene.add(m); return m;
}

/* ---------- layout (metres) ----------
   doma (earthen entry + kitchen): x -8..-4, floor y 0
   ima (irori room): x -4..2, raised floor y .45
   zashiki (guest room): x 2..8, raised floor y .45
   engawa (veranda): z 3..4.4 along x -4..8
   garden: z > 4.4                                   */
const FL = 0.45, CEIL = 3.3, Z0 = -4, Z1 = 3;

/* ground and garden */
plane(200, 200, M.grass, 0, -0.01, 34, -Math.PI / 2);
plane(4, 7, M.doma, -6, 0.005, -0.5, -Math.PI / 2);
const mossPatch = new T.Mesh(new T.CircleGeometry(2.25, 28), M.moss);
mossPatch.rotation.x = -Math.PI / 2; mossPatch.position.set(2.7, .008, 6.9); mossPatch.receiveShadow = true; scene.add(mossPatch);
const mossPatch2 = new T.Mesh(new T.CircleGeometry(1.25, 22), M.moss);
mossPatch2.rotation.x = -Math.PI / 2; mossPatch2.position.set(9.1, .007, 5.2); mossPatch2.receiveShadow = true; scene.add(mossPatch2);

/* gravel approach path under the stepping stones, made of overlapping patches so it has no hard edges;
   each disc is staggered .8 mm in Y so the opaque overlaps never share a depth plane, and the top .0078 stays under the .009 moss seams */
[[-5.9, 4.7, .42], [-5.6, 5.6, .48], [-5.2, 6.5, .5], [-4.6, 7.4, .52], [-3.8, 8.2, .5], [-2.9, 8.8, .46], [-2.0, 9.2, .4]].forEach(([x, z, r], i) => {
  const c = new T.Mesh(new T.CircleGeometry(r, 18), M.gravel);
  c.rotation.x = -Math.PI / 2; c.position.set(x, .003 + i * .0008, z); c.receiveShadow = true; scene.add(c);
});

/* stepping-stone path from the garden to the entry */
[[-6.0, 4.3], [-5.7, 5.2], [-5.2, 6.1], [-4.5, 7.0], [-3.6, 7.8], [-2.6, 8.5], [-1.6, 9.1]].forEach(([x, z], i) => {
  const r = .29 + (i % 3) * .025;
  const s = new T.Mesh(new T.DodecahedronGeometry(r, 0), M.gardenRock);
  s.position.set(x, .022, z); s.scale.set(1.08, .22, .92); s.rotation.set(0, i * 1.7, 0);
  s.receiveShadow = true; s.castShadow = true; scene.add(s);

});

/* raised tatami floors */
box(12, FL, Z1 - Z0, M.floor, 2, FL / 2 - 0.02, (Z0 + Z1) / 2, { cast: false });
function tatamiRoom(x0, x1, z0, z1) {
  const mw = 1.8, md = 0.9;
  let row = 0;
  for (let z = z0; z < z1 - 0.01; z += md, row++) {
    const d = Math.min(md, z1 - z);
    let x = x0;
    if (row % 2) { const w = Math.min(md, x1 - x); addMat(x, z, w, d); x += w; }
    for (; x < x1 - 0.01; x += mw) { const w = Math.min(mw, x1 - x); addMat(x, z, w, d); }
  }
  function addMat(x, z, w, d) {
    const mats = [M.tatami, M.tatami2, M.tatami3];
    const mi = Math.abs(Math.round((x * 13 + z * 7) / 1.8)) % 3;
    const m = new T.Mesh(new T.BoxGeometry(w - 0.008, 0.04, d - 0.008), mats[mi]);
    m.position.set(x + w / 2, FL + 0.02, z + d / 2); m.receiveShadow = true; scene.add(m);
  }
}
tatamiRoom(-4, 2, Z0, Z1);
tatamiRoom(2, 8, Z0, Z1);

/* engawa veranda */
box(12, 0.08, 1.4, M.engawa, 2, FL - 0.02, 3.7);
for (let x = -3.8; x <= 8; x += 1.95) box(.14, FL, .14, M.wood, x, FL / 2 - .05, 4.3);
box(1.4, .26, .7, M.stone, -6.0, .13, 4.05);
box(2.0, .12, .46, M.stoneDark, -5.45, .06, 3.55);
/* veranda bench, tray, plants and wind chime */
rbox(2.0, .09, .38, M.engawa, 3.0, .86, 4.0, { r: .012 });
[[2.15, 4.0], [3.85, 4.0]].forEach(([x, z]) => { rbox(.07, .35, .3, M.woodDark, x, .645, z, { r: .006 }); contact(.5, .5, x, z, .18, .476); });
[[2.6, 4.0], [3.4, 4.0]].forEach(([x, z]) => rbox(.5, .06, .34, M.cushion, x, .935, z, { r: .025, seg: 3 }));
rbox(.5, .012, .3, M.woodLight, 3.0, .911, 4.0, { r: .004, cast: false });
const vcup = new T.Mesh(new T.CylinderGeometry(.04, .033, .06, 12), M.ceramic); vcup.position.set(3.0, .947, 3.98); scene.add(vcup);
/* gentle sway targets kept out of the static merge batch */
const swayFoliage = [];
function addSway(o, amp = .025, speed = 1) {
  if (!o) return o;
  o.userData.noBatch = true;
  swayFoliage.push({
    o, x: o.position.x, y: o.position.y, z: o.position.z,
    rx: o.rotation.x, ry: o.rotation.y, rz: o.rotation.z,
    phase: swayFoliage.length * 1.37, amp, speed
  });
  return o;
}
function potted(x, z, s, base = FL + .02) {
  const p = new T.Mesh(new T.CylinderGeometry(.14 * s, .1 * s, .24 * s, 12), M.ceramic); p.position.set(x, base + .12 * s, z); p.castShadow = true; scene.add(p);
  for (let i = 0; i < 6; i++) { const leaf = new T.Mesh(new T.IcosahedronGeometry(.1 * s, 0), i % 2 ? M.leafG : M.leafMid); leaf.position.set(x + (rnd() - .5) * .22 * s, base + .3 * s + rnd() * .16 * s, z + (rnd() - .5) * .22 * s); leaf.scale.y = .7; leaf.castShadow = true; scene.add(leaf); }
}
potted(-3.8, 4.05, .9); potted(7.35, 4.05, 1.0); potted(-4.85, 4.0, .7, -.01); potted(1.15, 4.02, .8);
{
  const chime = new T.Group();
  const cc = new T.Mesh(new T.CylinderGeometry(.003, .003, .5, 4), M.iron); cc.position.y = .25; cc.userData.noBatch = true; chime.add(cc);
  const bell = new T.Mesh(new T.CylinderGeometry(.07, .05, .1, 12), M.glass); bell.userData.noBatch = true; bell.position.y = -.02; chime.add(bell);
  const strip = new T.Mesh(new T.BoxGeometry(.055, .24, .004), M.paper); strip.position.y = -.2; strip.userData.noBatch = true; chime.add(strip);
  chime.position.set(2.2, 2.68, 4.18); scene.add(chime);
  addSway(chime, .045, .55);
}

/* walls */
box(16, CEIL, .2, M.plaster, 0, CEIL / 2, Z0 - .1);
box(.2, CEIL, 8.0, M.plaster, -8.1, CEIL / 2, 0);
box(.2, CEIL, 8.0, M.plaster, 8.1, CEIL / 2, 0);
// front wall of the doma with the entry gap
box(1.6, CEIL, .2, M.plaster, -7.3, CEIL / 2, Z1 + .1);
box(2.1, CEIL - 2.1, .2, M.plaster, -5.45, CEIL - (CEIL - 2.1) / 2, Z1 + .1);
box(.4, CEIL, .2, M.plaster, -4.2, CEIL / 2, Z1 + .1);
// entry frame
box(.16, 2.14, .24, M.wood, -6.55, 1.07, Z1 + .02);
box(.16, 2.14, .24, M.wood, -4.35, 1.07, Z1 + .02);
box(2.4, .18, .26, M.wood, -5.45, 2.12, Z1 + .02);
/* noren drawn to one side of the entry, outside wall lantern and geta */
{
  const nm = M.cushion.clone(); nm.side = T.DoubleSide;
  [-6.3, -5.98, -5.66].forEach(x => { const p = new T.Mesh(new T.PlaneGeometry(.29, .92), nm); p.position.set(x, 1.98, Z1 - .06); scene.add(p); });
  const nrod = new T.Mesh(new T.CylinderGeometry(.02, .02, .95, 8), M.bamboo); nrod.rotation.z = Math.PI / 2; nrod.position.set(-5.98, 2.45, Z1 - .06); scene.add(nrod);
  const crest = new T.Mesh(new T.CircleGeometry(.075, 18), M.paper); crest.position.set(-5.98, 2.02, Z1 - .07); scene.add(crest);
}
/* small tiled canopy over the entry, on timber brackets */
box(2.8, .07, 1.15, M.kawara, -5.45, 2.62, 3.55, { rx: .22 });
box(2.84, .09, .06, M.woodDark, -5.45, 2.48, 4.13, { cast: false });
box(2.84, .07, .07, M.woodDark, -5.45, 2.76, 3.0, { cast: false });
[-6.55, -4.35].forEach(x => {
  box(.09, .09, 1.0, M.woodDark, x, 2.4, 3.5, { cast: false });
  box(.07, .07, .66, M.woodDark, x, 2.25, 3.45, { rx: -.45, cast: false });
});
[-6.2, -5.45, -4.7].forEach(x => box(.05, .06, 1.1, M.woodDark, x, 2.52, 3.55, { rx: .22, cast: false }));
box(.96, .84, .34, M.cabinet, -7.02, .42, Z1 + .22);
box(1.04, .03, .38, M.woodDark, -7.0, .855, Z1 + .22, { cast: false });
[-7.27, -6.77].forEach(x => { box(.44, .66, .02, M.woodLight, x, .43, Z1 + .40, { cast: false }); box(.02, .14, .02, M.iron, x + .14, .5, Z1 + .41, { cast: false }); });
{
  const frame = new T.Mesh(new T.BoxGeometry(.16, .3, .16), M.woodDark); frame.position.set(-4.2, 2.24, Z1 + .04); scene.add(frame);
  const shadeBox = new T.Mesh(new T.BoxGeometry(.12, .22, .12), M.paper); shadeBox.position.set(-4.2, 2.24, Z1 - .01); scene.add(shadeBox);
}
[[-5.85, 4.02], [-5.55, 4.08]].forEach(([x, z], i) => { box(.1, .05, .24, M.woodLight, x, .29, z); box(.11, .02, .03, M.dark, x, .32, z + .06 * (i ? 1 : -1), { cast: false }); });
box(.3, .14, .03, M.woodDark, -4.3, 1.45, Z1 + .06, { cast: false });
// foundation line
box(16, .26, .1, M.stoneDark, 0, .13, Z1 + .2, { cast: false });
// doma to ima: open, only the agarikamachi step
box(.25, .12, Z1 - Z0 - .06, M.wood, -4, FL + .02, (Z0 + Z1) / 2);
// ima to zashiki: fusuma, two slid open
[-3.4, -2.5].forEach(z => plane(.9, 1.8, M.fusuma, 2, FL + .9, z, 0, Math.PI / 2));
[1.6, 2.5].forEach(z => plane(.9, 1.8, M.fusuma, 2.02, FL + .9, z, 0, Math.PI / 2));
box(.12, CEIL - (FL + 1.9), Z1 - Z0, M.plaster, 2, (CEIL + FL + 1.9) / 2, (Z0 + Z1) / 2);
box(.14, .1, Z1 - Z0, M.wood, 2, FL + 1.85, (Z0 + Z1) / 2);
// front shoji, mostly slid aside to open the rooms onto the engawa
const shojiW = .95, shojiH = 1.8;
function frontShoji(x) {
  plane(shojiW, shojiH, M.shoji, x, FL + shojiH / 2, Z1 + .02);
}
const shojiXs = [-3.5, -2.55, 6.6, 7.55];
shojiXs.forEach(frontShoji);
// one shared rail and mullion per sliding pair, so the frames never occupy the same box
[[0, 1], [2, 3]].forEach(([i, j]) => {
  const a = shojiXs[i] - shojiW / 2, b = shojiXs[j] + shojiW / 2;
  const mid = (a + b) / 2, len = b - a + .05;
  box(len, .05, .05, M.wood, mid, FL + .03, Z1 + .05, { cast: false });
  box(len, .05, .05, M.wood, mid, FL + shojiH, Z1 + .05, { cast: false });
  [a, mid, b].forEach(x => box(.04, shojiH, .04, M.wood, x, FL + shojiH / 2, Z1 + .05, { cast: false }));
});
box(12, .05, .08, M.wood, 2, FL + shojiH + .03, Z1 + .05, { cast: false });
// transom and lintel above the open front
box(12, CEIL - FL - shojiH, .16, M.plaster, 2, FL + shojiH + (CEIL - FL - shojiH) / 2, Z1 + .02);
box(12, .14, .2, M.wood, 2, FL + shojiH + .05, Z1 + .02);
// new double-glazed sliding doors beyond the shoji (renovation)
[-1, 1, 3, 5].forEach(x => {
  const g = plane(1.96, shojiH, M.glass, x, FL + shojiH / 2, 4.40); g.receiveShadow = false;
  box(1.96, .06, .06, M.woodDark, x, FL + shojiH, 4.41, { cast: false });
  [-.98, .98].forEach(dx => box(.04, shojiH, .04, M.woodDark, x + dx, FL + shojiH / 2, 4.41, { cast: false }));
});
box(12.2, .05, .12, M.woodDark, 2, FL + .04, 4.43, { cast: false }); // wood cap 15 mm proud of the stone top
// side shoji in zashiki
[-2.6, -1.6, -.6].forEach(z => plane(1, 1.8, M.shoji, 7.98, FL + 1.1, z, 0, -Math.PI / 2));

/* boards to ground the plaster walls */
box(13.5, .1, .06, M.wood, -1.15, FL + .05, Z0 + .04, { cast: false });
box(.06, .1, 7.8, M.wood, -7.96, FL + .05, -.5, { cast: false });
box(.06, .1, 7.8, M.wood, 7.96, FL + .05, -.5, { cast: false });
box(3.9, .1, .06, M.wood, -6, .05, Z0 + .03, { cast: false });

/* posts and beams */
[-8, -4, 2, 8].forEach(x => [Z0, Z1].forEach(z => box(.24, CEIL, .24, M.wood, x, CEIL / 2, z)));
[-1, 5].forEach(x => box(.2, CEIL, .2, M.wood, x, CEIL / 2, Z0 + .05));
for (let x = -8; x <= 8; x += 2) box(.22, .26, Z1 - Z0 + 1.6, M.wood, x, CEIL - .13, (Z0 + Z1) / 2 + .7);
box(16.3, .42, .34, M.wood, 0, CEIL - .3, Z1);
box(16.3, .42, .34, M.wood, 0, CEIL - .3, Z0);
box(16.3, .5, .4, M.wood, 0, CEIL - .1, -.5);
// ceiling boards (new insulation hidden above)
plane(16.4, Z1 - Z0 + 1.6, repeatMat(M.plank, 8, 1), 0, CEIL + .02, (Z0 + Z1) / 2 + .7, Math.PI / 2);
// eave beyond the engawa
box(16.3, .12, 1.6, M.wood, 0, CEIL + .1, Z1 + 1.6);
/* timber fascia under the thatch eave edges */
box(17.6, .12, .08, M.woodDark, 0, 3.5, 4.99, { cast: false });
box(17.6, .12, .08, M.woodDark, 0, 3.5, -4.49, { cast: false });

/* thatched gable roof: deep eaves, rafters, bargeboards and closed gable ends */
const RY = 3.56, RIDGE = 6.05, EZ = 4.98, RZ = .5;
const rAng = Math.atan2(RIDGE - RY, EZ - RZ);
const rLen = Math.hypot(RIDGE - RY, EZ - RZ) + .12;
const roofFront = new T.Mesh(new T.BoxGeometry(17.6, .28, rLen), M.thatch);
roofFront.position.set(0, (RY + RIDGE) / 2, (EZ + RZ) / 2); roofFront.rotation.x = rAng;
roofFront.castShadow = true; roofFront.receiveShadow = true; scene.add(roofFront);
const roofBack = new T.Mesh(new T.BoxGeometry(17.6, .28, rLen), M.thatch);
roofBack.position.set(0, (RY + RIDGE) / 2, (RZ - EZ) / 2); roofBack.rotation.x = -rAng;
roofBack.castShadow = true; roofBack.receiveShadow = true; scene.add(roofBack);
const ridge = new T.Mesh(new T.CylinderGeometry(.31, .35, 17.8, 18), M.thatch);
ridge.rotation.z = Math.PI / 2; ridge.position.set(0, RIDGE + .07, RZ); ridge.castShadow = true; scene.add(ridge);
for (let x = -8.3; x <= 8.3; x += 1.2) box(.05, .08, .8, M.woodDark, x, RIDGE + .33, RZ, { cast: false });
for (const s of [1, -1]) {
  box(.14, .2, rLen, M.woodDark, 8.8 * s, (RY + RIDGE) / 2, (EZ + RZ) / 2, { rx: rAng, cast: false });
  box(.14, .2, rLen, M.woodDark, 8.8 * s, (RY + RIDGE) / 2, (RZ - EZ) / 2, { rx: -rAng, cast: false });
}
for (let x = -8.1; x <= 8.1; x += .92) box(.055, .09, 1.92, M.woodDark, x, 3.31, 3.96, { rx: .12, cast: false });
const gableMat = M.plaster.clone(); gableMat.side = T.DoubleSide;
for (const s of [1, -1]) {
  const sh = new T.Shape();
  const zs = s > 0 ? [-EZ, EZ, RZ] : [EZ, -EZ, -RZ];
  sh.moveTo(zs[0], 3.3); sh.lineTo(zs[1], 3.3); sh.lineTo(zs[2], RIDGE); sh.closePath();
  const gm = new T.Mesh(new T.ShapeGeometry(sh), gableMat);
  gm.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
  gm.position.set(s * 8.15, 0, 0); gm.receiveShadow = true; scene.add(gm);
}
/* stone foundation and veranda footings so the house sits on the ground */
box(12.1, .45, .22, M.foundation, 2, .225, Z1 + .01, { cast: false });
box(12.0, .16, .26, M.stone, 2, .08, Z1 + .01, { cast: false });
box(12.1, .45, .18, M.foundation, 2, .225, 4.36, { cast: false });
box(12.0, .5, .16, M.foundation, 2, .25, 4.46, { cast: false });
box(.22, .45, 1.15, M.foundation, -4.1, .225, 3.695, { cast: false });
box(.22, .45, 1.15, M.foundation, 8.1, .225, 3.695, { cast: false });
for (let x = -3.8; x <= 8; x += 1.95) box(.34, .2, .34, M.stoneDark, x, .1, 4.3, { cast: false });


/* irori hearth in the ima */
const IX = -1, IZ = -0.6;
rbox(1.62, .15, .18, M.woodDark, IX, FL + .065, IZ - .67, { r: .012 }); rbox(1.62, .15, .18, M.woodDark, IX, FL + .065, IZ + .67, { r: .012 });
rbox(.18, .15, 1.62, M.woodDark, IX - .67, FL + .065, IZ, { r: .012 }); rbox(.18, .15, 1.62, M.woodDark, IX + .67, FL + .065, IZ, { r: .012 });
rbox(1.3, .05, .12, M.stoneDark, IX, FL + .045, IZ - .58, { r: .006, cast: false }); rbox(1.3, .05, .12, M.stoneDark, IX, FL + .045, IZ + .58, { r: .006, cast: false });
plane(1.2, 1.2, M.ash, IX, FL + .045, IZ, -Math.PI / 2);
/* hearth tools, tea and firewood */
[[.68, .42, 1.18], [.58, .5, 1.3]].forEach(([dx, dz, rz]) => { const rod = new T.Mesh(new T.CylinderGeometry(.012, .012, .68, 6), M.iron); rod.position.set(IX + dx, FL + .15, IZ + dz); rod.rotation.z = rz; rod.rotation.y = .35; scene.add(rod); });
[[-.45, .67], [-.25, .67]].forEach(([dx, dz]) => { const cup = new T.Mesh(new T.CylinderGeometry(.04, .034, .06, 12), M.ceramic); cup.position.set(IX + dx, FL + .17, IZ + dz); scene.add(cup); });
{
  const caddy = new T.Mesh(new T.CylinderGeometry(.055, .06, .12, 12), M.celadon); caddy.position.set(IX + .52, FL + .2, IZ + .67); caddy.castShadow = true; scene.add(caddy);
  for (let i = 0; i < 6; i++) { const log = new T.Mesh(new T.CylinderGeometry(.08, .09, .82, 9), M.charcoal); log.rotation.z = Math.PI / 2; log.position.set(-3.55, FL + .1 + (i % 3) * .155, -2.25 + (i % 2) * .17); log.castShadow = true; scene.add(log); }
}
const embers = [];
for (let i = 0; i < 12; i++) {
  const e = new T.Mesh(new T.IcosahedronGeometry(.035 + rnd() * .035, 0), M.ember);
  e.position.set(IX + (rnd() - .5) * .46, FL + .07 + rnd() * .025, IZ + (rnd() - .5) * .46);
  e.scale.y = .45; e.rotation.y = rnd() * 3; e.castShadow = false; scene.add(e); embers.push(e);
}
const fireGlow = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xff9a52, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .15 }));
fireGlow.scale.set(1.0, .68, 1); fireGlow.position.set(IX, FL + .17, IZ); scene.add(fireGlow);
const flames = [];
[0xff5a10, 0xff8c22, 0xffcf62].forEach((col, i) => {
  const fmat = new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .62, depthWrite: false }); fmat.toneMapped = false;
  const f = new T.Mesh(new T.ConeGeometry(.085 - i * .018, .24 + i * .04, 9), fmat);
  f.position.set(IX + (i - 1) * .1, FL + .2 + i * .03, IZ + (i % 2 ? .07 : -.06));
  scene.add(f); flames.push(f);
});
// charcoal logs under the embers so the fire has structure
[[-.3, .12], [.28, -.18], [-.18, -.26]].forEach(([dx, dz], i) => {
  const log = new T.Mesh(new T.CylinderGeometry(.05, .06, .6, 7), M.charcoal);
  log.rotation.z = Math.PI / 2; log.rotation.y = i * 1.1; log.position.set(IX + dx, FL + .08, IZ + dz); scene.add(log);
});
/* jizai hook: ceiling rod, bamboo lever and adjustable rod down to the kettle */
const ironTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); g.fillStyle = "#6e6a62"; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 1100; i++) { g.fillStyle = rnd() > .5 ? "rgba(230,226,214,.22)" : "rgba(20,18,16,.26)"; g.beginPath(); g.arc(rnd() * 128, rnd() * 128, .5 + rnd() * 2.4, 0, 7); g.fill(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(3, 3); return t; })();
const tetsubin = new T.MeshStandardMaterial({ color: 0x2a2825, roughness: .62, metalness: .48, envMapIntensity: .35, map: ironTex, bumpMap: ironTex, bumpScale: .018 });
const hookRod = new T.Mesh(new T.CylinderGeometry(.015, .015, 1.15, 8), M.dark); hookRod.position.set(IX, 2.72, IZ); scene.add(hookRod);
const lever = new T.Mesh(new T.CylinderGeometry(.016, .016, 1.05, 8), M.wood); lever.rotation.z = Math.PI / 2; lever.position.set(IX + .1, 2.15, IZ); lever.castShadow = true; scene.add(lever);
const chain = new T.Mesh(new T.CylinderGeometry(.007, .007, .78, 6), M.dark); chain.position.set(IX, 1.76, IZ); scene.add(chain);
const kettle = new T.Mesh(new T.SphereGeometry(.2, 22, 16), tetsubin); kettle.scale.set(1, .8, 1); kettle.position.set(IX, 1.13, IZ); kettle.castShadow = true; scene.add(kettle);
const lid = new T.Mesh(new T.CylinderGeometry(.08, .09, .05, 16), tetsubin); lid.position.set(IX, 1.29, IZ); scene.add(lid);
const knob = new T.Mesh(new T.SphereGeometry(.025, 10, 8), tetsubin); knob.position.set(IX, 1.32, IZ); scene.add(knob);
const handle = new T.Mesh(new T.TorusGeometry(.14, .013, 6, 16, Math.PI), tetsubin); handle.position.set(IX, 1.26, IZ); scene.add(handle);
const lidSeam = new T.Mesh(new T.TorusGeometry(.092, .007, 6, 20), tetsubin); lidSeam.rotation.x = Math.PI / 2; lidSeam.position.set(IX, 1.268, IZ); scene.add(lidSeam);
const spout = new T.Mesh(new T.ConeGeometry(.045, .18, 8), tetsubin); spout.rotation.z = -1.15; spout.position.set(IX + .21, 1.14, IZ); scene.add(spout);
[[0, -1.15], [0, 1.15], [-1.15, 0], [1.15, 0]].forEach(([dx, dz]) => { rbox(.62, .1, .62, M.cushion, IX + dx, FL + .08, IZ + dz, { r: .035, seg: 4 }); contact(.7, .7, IX + dx, IZ + dz, .3); });
const fire = new T.PointLight("#ff8a3c", 2.15, 5.6, 2); fire.position.set(IX, FL + .35, IZ); scene.add(fire);

/* ---------- ambient steam and sunbeam dust ---------- */
const steamTex = canvasTex(cvs(64, 64, (g) => {
  const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  rg.addColorStop(0, "rgba(255,248,236,.6)");
  rg.addColorStop(.45, "rgba(255,248,236,.24)");
  rg.addColorStop(1, "rgba(255,248,236,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
}), { wrap: false });
const steamPuffs = [];
const STEAM_N = LOW_POWER ? 2 : 4;
for (let i = 0; i < STEAM_N; i++) {
  const sm = new T.SpriteMaterial({ map: steamTex, color: 0xfff2df, transparent: true, opacity: .07, depthWrite: false });
  const sp = new T.Sprite(sm);
  sp.position.set(IX + .21, 1.3, IZ);
  sp.scale.set(.16, .15, 1);
  sp.userData.phase = i / STEAM_N + (rnd() - .5) * .08;
  scene.add(sp); steamPuffs.push(sp);
}
const dustTex = canvasTex(cvs(32, 32, (g) => {
  const rg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  rg.addColorStop(0, "rgba(255,243,214,.95)");
  rg.addColorStop(.4, "rgba(255,238,204,.42)");
  rg.addColorStop(1, "rgba(255,238,204,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
}), { wrap: false });
const DUST_N = LOW_POWER ? 10 : 24;
const dustBase = new Float32Array(DUST_N * 3), dustPos = new Float32Array(DUST_N * 3), dustPhase = new Float32Array(DUST_N);
for (let i = 0; i < DUST_N; i++) {
  dustBase[i * 3] = -6.8 + rnd() * 13.6;
  dustBase[i * 3 + 1] = .7 + rnd() * 2.2;
  dustBase[i * 3 + 2] = -3.4 + rnd() * 7.2;
  dustPos[i * 3] = dustBase[i * 3];
  dustPos[i * 3 + 1] = dustBase[i * 3 + 1];
  dustPos[i * 3 + 2] = dustBase[i * 3 + 2];
  dustPhase[i] = rnd() * Math.PI * 2;
}
const dustGeo = new T.BufferGeometry();
dustGeo.setAttribute("position", new T.BufferAttribute(dustPos, 3));
const dustMat = new T.PointsMaterial({ map: dustTex, color: 0xffe9c2, size: .055, sizeAttenuation: true, transparent: true, opacity: .36, depthWrite: false, blending: T.AdditiveBlending });
const dustMotes = new T.Points(dustGeo, dustMat);
dustMotes.frustumCulled = false;
scene.add(dustMotes);

/* zashiki: tokonoma, low table, lantern */
box(2.3, .16, .9, M.wood, 6.75, FL + .08, Z0 + .45);
box(.16, CEIL - FL, .16, M.wood, 5.6, FL + (CEIL - FL) / 2, Z0 + .9);
box(2.3, .3, .9, M.plaster, 6.75, 2.6, Z0 + .45);
plane(.55, 1.65, M.scroll, 6.75, 1.55, Z0 + .02);
const vase = new T.Mesh(new T.LatheGeometry([
  new T.Vector2(.06, 0), new T.Vector2(.11, .015), new T.Vector2(.13, .12),
  new T.Vector2(.1, .25), new T.Vector2(.055, .3), new T.Vector2(.07, .34)
], 24), M.celadon); vase.position.set(7.4, FL + .16, Z0 + .45); vase.castShadow = true; scene.add(vase);
for (let i = 0; i < 3; i++) {
  const br = new T.Mesh(new T.CylinderGeometry(.007, .012, .72, 5), M.woodDark); br.position.set(7.4 + (i - 1) * .06, FL + .61, Z0 + .45); br.rotation.z = (i - 1) * .32; scene.add(br);
  const fl = new T.Mesh(new T.IcosahedronGeometry(.045, 0), i === 1 ? M.leafR : M.leafMid); fl.position.set(7.4 + (i - 1) * .18, FL + .96, Z0 + .45); fl.scale.set(1, .6, 1); scene.add(fl);
}
/* round paper window on the blank west wall */
const roundWin = new T.Mesh(new T.CircleGeometry(.48, 32), M.paper);
roundWin.position.set(3.55, 2.16, Z0 + .015); scene.add(roundWin);
const winRing = new T.Mesh(new T.TorusGeometry(.48, .028, 6, 32), M.woodDark);
winRing.position.set(3.55, 2.16, Z0 + .02); scene.add(winRing);
for (let i = -1; i <= 1; i++) {
  box(.94, .014, .014, M.woodDark, 3.55, 2.16 + i * .23, Z0 + .03, { cast: false });
  box(.014, .94, .014, M.woodDark, 3.55 + i * .23, 2.16, Z0 + .03, { cast: false });
}
const table = new T.Mesh(new T.CylinderGeometry(.6, .6, .05, 40), M.table); table.position.set(6.0, FL + .33, -1.3); table.castShadow = true; scene.add(table);
const tableEdge = new T.Mesh(new T.TorusGeometry(.595, .026, 8, 48), M.table); tableEdge.rotation.x = Math.PI / 2; tableEdge.position.set(6.0, FL + .335, -1.3); tableEdge.castShadow = true; scene.add(tableEdge);
contact(.95, .95, 6.0, -1.3, .3);
[[-.35, -.35], [.35, -.35], [-.35, .35], [.35, .35]].forEach(([dx, dz]) => box(.05, .3, .05, M.wood, 6.0 + dx, FL + .16, -1.3 + dz));
[[0, -1], [0, .9]].forEach(([dx, dz]) => { rbox(.62, .1, .62, M.cushion, 6.0 + dx, FL + .08, -1.3 + dz, { r: .035, seg: 4 }); contact(.7, .7, 6.0 + dx, -1.3 + dz, .3); });
/* tea set on a bamboo tray */
rbox(.82, .012, .5, M.woodLight, 6.0, FL + .361, -1.3, { r: .004, cast: false });
const teaPot = new T.Mesh(new T.SphereGeometry(.1, 18, 12), M.celadon); teaPot.scale.set(1, .8, 1); teaPot.position.set(5.82, FL + .447, -1.3); teaPot.castShadow = true; scene.add(teaPot);
const teaLid = new T.Mesh(new T.CylinderGeometry(.035, .045, .022, 12), M.celadon); teaLid.position.set(5.82, FL + .538, -1.3); scene.add(teaLid);
const teaSpout = new T.Mesh(new T.CylinderGeometry(.012, .022, .13, 8), M.celadon); teaSpout.rotation.z = -1.1; teaSpout.position.set(5.92, FL + .45, -1.3); scene.add(teaSpout);
const teaHandle = new T.Mesh(new T.TorusGeometry(.055, .009, 6, 12, Math.PI), M.bamboo); teaHandle.position.set(5.82, FL + .5, -1.3); scene.add(teaHandle);
[[6.14, -.3], [6.2, -.45]].forEach(([tx, tz]) => { const cup = new T.Mesh(new T.CylinderGeometry(.04, .034, .065, 14), M.ceramic); cup.position.set(tx, FL + .3875, -1.3 + tz); cup.castShadow = true; scene.add(cup); });
/* two paper lanterns, smaller and warmer */
const lantern = new T.Mesh(new T.SphereGeometry(.17, 20, 14), M.paper); lantern.scale.set(1, 1.15, 1); lantern.position.set(6.0, 2.52, -1.3); lantern.castShadow = true; scene.add(lantern);
[[2.44, .135], [2.52, .17], [2.60, .135]].forEach(([y, r]) => { const rib = new T.Mesh(new T.TorusGeometry(r, .0035, 4, 24), M.woodDark); rib.rotation.x = Math.PI / 2; rib.position.set(6.0, y, -1.3); scene.add(rib); });
box(.08, .03, .08, M.dark, 6.0, 2.73, -1.3, { cast: false });
box(.08, .03, .08, M.dark, 6.0, 2.31, -1.3, { cast: false });
const cord = new T.Mesh(new T.CylinderGeometry(.009, .009, CEIL - 2.78, 4), M.iron); cord.position.set(6.0, (CEIL + 2.78) / 2, -1.3); scene.add(cord);
const lanternGlow = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xffd9a0, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .12 }));
lanternGlow.scale.set(.65, .65, 1); lanternGlow.position.set(6.0, 2.5, -1.3); scene.add(lanternGlow);
const lamp = new T.PointLight("#ffd08a", .22, 5.2, 2); lamp.position.set(6.0, 2.2, -1.3); scene.add(lamp);
/* andon floor lamp by the alcove */
{
  const g = new T.Group();
  const shade = new T.Mesh(new T.BoxGeometry(.36, .46, .36), M.paperShade); shade.position.y = .58; g.add(shade);
  for (const [x, z] of [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]]) {
    const p = new T.Mesh(new T.BoxGeometry(.025, .78, .025), M.woodDark); p.position.set(x, .39, z); g.add(p);
  }
  const base = new T.Mesh(new T.BoxGeometry(.48, .04, .48), M.woodDark); base.position.y = .02; g.add(base);
  for (const y of [.35, .805]) for (const [dx, dz, w, d] of [[0, .19, .4, .025], [0, -.19, .4, .025], [.19, 0, .025, .4], [-.19, 0, .025, .4]]) {
    const rail = new T.Mesh(new T.BoxGeometry(w, .025, d), M.woodDark); rail.position.set(dx, y, dz); g.add(rail);
  }
  g.position.set(7.25, FL + .04, -2.25); scene.add(g);
}

/* doma: rebuilt kitchen (renovation) */
rbox(3.4, .88, .64, M.cabinet, -6.1, .44, Z0 + .35, { r: .01 });
rbox(3.5, .055, .72, M.counter, -6.1, .905, Z0 + .36, { r: .012 });
rbox(3.3, .12, .56, M.dark, -6.1, .06, Z0 + .33, { r: .006, cast: false });
contact(3.8, 1.05, -6.1, Z0 + .38, .32, .018);
plane(3.4, .55, M.tile, -6.1, 1.24, Z0 + .012);
box(.7, .06, .45, M.iron, -6.8, .94, Z0 + .35);
const tap = new T.Mesh(new T.TorusGeometry(.12, .015, 6, 12, Math.PI), M.steel); tap.position.set(-6.8, 1.25, Z0 + .16); tap.rotation.y = Math.PI / 2; scene.add(tap);
box(.8, .7, .35, M.cabinet, -7.55, 2.12, Z0 + .2);
box(.9, .7, .35, M.cabinet, -4.55, 2.12, Z0 + .2);
box(.8, .32, .5, M.dark, -6.2, 2.32, Z0 + .3);
box(.32, .68, .32, M.dark, -6.2, 2.9, Z0 + .3);
box(.84, .03, .52, M.steel, -6.2, 2.15, Z0 + .3, { cast: false });
[[-7.55, .8], [-4.55, .9]].forEach(([cx, w]) => {
  box(.012, .66, .012, M.woodDark, cx, 2.12, Z0 + .375, { cast: false });
  box(.12, .018, .018, M.steel, cx - w * .22, 1.88, Z0 + .38, { cast: false });
  box(.12, .018, .018, M.steel, cx + w * .22, 1.88, Z0 + .38, { cast: false });
});
/* fridge: grouped so the door faces east into the kitchen, not south along the wall */
{
  const fridge = new T.Group();
  const body = new T.Mesh(
    T.RoundedBoxGeometry ? new T.RoundedBoxGeometry(.62, 1.9, .62, 3, .02) : new T.BoxGeometry(.62, 1.9, .62),
    M.fridge
  );
  body.position.y = .95; body.castShadow = true; body.receiveShadow = true; fridge.add(body);
  const detail = (w, h, d, mat, x, y, z) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.receiveShadow = true; fridge.add(m); return m;
  };
  detail(.62, .012, .02, M.dark, 0, 1.32, .32);
  detail(.04, .5, .04, M.steel, .28, 1.1, .33);
  detail(.22, .02, .02, M.steel, .28, 1.22, .33);
  detail(.6, .035, .02, M.dark, 0, .07, .32);
  detail(.1, .025, .01, M.steel, 0, 1.6, .315);
  fridge.position.set(-7.65, 0, -1.6);
  fridge.rotation.y = Math.PI / 2;
  scene.add(fridge);
}
rbox(.42, .025, .28, M.woodLight, -5.2, .945, Z0 + .4, { r: .005, cast: false });
const cooktopMat = new T.MeshStandardMaterial({ color: 0x0e0e10, roughness: .16, metalness: .35, envMapIntensity: .5 });
rbox(.72, .016, .48, cooktopMat, -6.2, .945, Z0 + .36, { r: .01, cast: false });
const burnerMat = new T.MeshStandardMaterial({ color: 0x4a4a4a, roughness: .32, metalness: .6 });
[[-6.36, Z0 + .3], [-6.04, Z0 + .3], [-6.2, Z0 + .48]].forEach(([x, z]) => { const r = new T.Mesh(new T.TorusGeometry(.095, .007, 6, 16), burnerMat); r.rotation.x = Math.PI / 2; r.position.set(x, .956, z); scene.add(r); });
const pot = new T.Mesh(new T.CylinderGeometry(.16, .14, .18, 16), M.iron); pot.position.set(-6.2, 1.04, Z0 + .35); pot.castShadow = true; scene.add(pot);
const bowl = new T.Mesh(new T.CylinderGeometry(.12, .08, .09, 16), M.ceramic); bowl.position.set(-4.9, .9775, Z0 + .42); bowl.castShadow = true; scene.add(bowl);
const fruitMat = new T.MeshStandardMaterial({ color: 0xd9822b, roughness: .6, envMapIntensity: .2 });
[[-.04, .02], [.04, .01], [0, -.05]].forEach(([dx, dz]) => { const f = new T.Mesh(new T.SphereGeometry(.04, 10, 8), fruitMat); f.position.set(-4.9 + dx, 1.04, Z0 + .42 + dz); scene.add(f); });
/* recessed cabinet fronts, handles, sink and riser */
[-7.4, -6.6, -5.8, -5.0].forEach(x => {
  rbox(.76, .66, .025, M.cabinet, x, .47, Z0 + .68, { r: .006, cast: false });
  box(.28, .018, .018, M.steel, x, .6, Z0 + .70, { cast: false });
});
rbox(.66, .02, .46, M.steel, -6.8, .938, Z0 + .36, { r: .018, cast: false });
rbox(.52, .012, .34, M.dark, -6.8, .941, Z0 + .36, { r: .01, cast: false });
const riser = new T.Mesh(new T.CylinderGeometry(.018, .018, .3, 8), M.steel); riser.position.set(-6.8, 1.1, Z0 + .14); scene.add(riser);
tap.position.set(-6.8, 1.25, Z0 + .14); tap.rotation.z = Math.PI / 2;
box(.1, .02, .03, M.steel, -6.65, 1.06, Z0 + .14, { cast: false });
/* open shelf with jars above the counter */
box(1.0, .04, .22, M.woodLight, -4.55, 1.55, Z0 + .12, { cast: false });
[-4.95, -4.55, -4.15].forEach((x, i) => { const jar = new T.Mesh(new T.CylinderGeometry(.075, .075, .17, 12), i === 0 ? M.iron : i === 1 ? M.celadon : M.ceramic); jar.position.set(x, 1.655, Z0 + .12); jar.castShadow = true; scene.add(jar); });
/* pendant over the counter */
{
  const pc = new T.Mesh(new T.CylinderGeometry(.006, .006, .7, 4), M.iron); pc.position.set(-5.6, 2.95, -3.3); scene.add(pc);
  const pShade = new T.Mesh(new T.ConeGeometry(.17, .2, 18, 1, true), M.ceramic); pShade.position.set(-5.6, 2.48, -3.3); pShade.castShadow = true; scene.add(pShade);
  const bulb = new T.Mesh(new T.SphereGeometry(.05, 12, 8), new T.MeshStandardMaterial({ color: 0xfff3d8, emissive: 0xffd9a0, emissiveIntensity: 2.2 })); bulb.position.set(-5.6, 2.4, -3.3); scene.add(bulb);
}
const kitLight = new T.PointLight("#fff0d8", .62, 7, 2); kitLight.position.set(-6, 2.5, -1.9); scene.add(kitLight);

/* low tansu chest on the back wall of the ima */
rbox(1.2, .52, .42, M.cabinet, -2.7, FL + .26, Z0 + .32, { r: .01 });
rbox(1.26, .035, .48, M.woodDark, -2.7, FL + .54, Z0 + .32, { r: .008, cast: false });
rbox(.52, .17, .03, M.woodLight, -2.96, FL + .4, Z0 + .55, { r: .004, cast: false });
rbox(.52, .17, .03, M.woodLight, -2.44, FL + .4, Z0 + .55, { r: .004, cast: false });
[-3.06, -2.88, -2.52, -2.34].forEach(x => box(.07, .02, .04, M.iron, x, FL + .4, Z0 + .57, { cast: false }));
contact(1.45, .7, -2.7, Z0 + .34, .3);
const tansuVase = new T.Mesh(new T.CylinderGeometry(.055, .075, .2, 14), M.celadon); tansuVase.position.set(-3.05, FL + .66, Z0 + .32); tansuVase.castShadow = true; scene.add(tansuVase);
const tansuPot = new T.Mesh(new T.SphereGeometry(.1, 16, 10), tetsubin); tansuPot.scale.y = .8; tansuPot.position.set(-2.55, FL + .64, Z0 + .32); tansuPot.castShadow = true; scene.add(tansuPot);
const tansuLid = new T.Mesh(new T.CylinderGeometry(.04, .05, .025, 12), tetsubin); tansuLid.position.set(-2.55, FL + .72, Z0 + .32); scene.add(tansuLid);
[[-2.85, .5825], [-2.72, .5825]].forEach(([x, y]) => { const b = new T.Mesh(new T.CylinderGeometry(.055, .045, .05, 12), M.ceramic); b.position.set(x, FL + y, Z0 + .32); scene.add(b); });
/* shelf with vase and candle above the tansu */
box(1.25, .04, .24, M.woodLight, -2.7, 1.78, Z0 + .1, { cast: false });
const shelfVase = new T.Mesh(new T.CylinderGeometry(.05, .07, .18, 14), M.celadon); shelfVase.position.set(-3.0, 1.89, Z0 + .1); scene.add(shelfVase);
const candleHolder = new T.Mesh(new T.CylinderGeometry(.055, .065, .02, 12), M.steel); candleHolder.position.set(-2.4, 1.81, Z0 + .1); scene.add(candleHolder);
const candle = new T.Mesh(new T.CylinderGeometry(.035, .04, .14, 12), M.paper); candle.position.set(-2.4, 1.89, Z0 + .1); scene.add(candle);
const candleFlame = new T.Mesh(new T.ConeGeometry(.02, .06, 6), new T.MeshBasicMaterial({ color: 0xffc75a })); candleFlame.position.set(-2.4, 1.99, Z0 + .1); scene.add(candleFlame);
/* a second hanging scroll fills the wall between tansu and fusuma */
plane(.45, 1.25, M.scroll, -1.55, 1.72, Z0 + .02);
box(.5, .03, .03, M.woodDark, -1.55, 2.37, Z0 + .03, { cast: false });
box(.5, .03, .03, M.woodDark, -1.55, 1.08, Z0 + .03, { cast: false });

/* garden trees, stone lantern, hills */
function tree(x, z, s, red, sway) {
  const tr = new T.Mesh(new T.CylinderGeometry(.1 * s, .17 * s, 2.1 * s, 8), M.bark);
  tr.position.set(x, 1.05 * s, z); tr.castShadow = true; scene.add(tr);
  const b1 = new T.Mesh(new T.CylinderGeometry(.05 * s, .08 * s, 1.0 * s, 6), M.bark);
  b1.position.set(x + .3 * s, 1.9 * s, z - .15 * s); b1.rotation.z = -.5; b1.castShadow = true; scene.add(b1);
  const greens = red ? [M.leafR, M.leafR, M.leafR, M.leafR, M.leafR] : [M.leafG, M.leafMid, M.leafG, M.leafMid, M.leafMid];
  for (let i = 0; i < 6; i++) {
    const r = (.5 + rnd() * .28) * s;
    const geo = new T.SphereGeometry(r, 14, 10), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const q = 1 + Math.sin(p.getX(k) * 4.1 + p.getY(k) * 3.2 + p.getZ(k) * 5.1) * .1; p.setXYZ(k, p.getX(k) * q, p.getY(k) * q, p.getZ(k) * q); }
    geo.computeVertexNormals();
    const f = new T.Mesh(geo, greens[i % greens.length]);
    const a = i / 6 * Math.PI * 2 + (rnd() - .5) * .5;
    const rr = (.46 + rnd() * .24) * s, hy = .68 + rnd() * .22;
    f.position.set(x + Math.cos(a) * rr, (1.95 + (i > 3 ? .42 : 0)) * s, z + Math.sin(a) * rr);
    f.scale.set(.88 + rnd() * .25, hy, .88 + rnd() * .25); f.rotation.y = rnd() * 3; f.castShadow = i < 4; scene.add(f);
    if (sway) addSway(f, .022, .72);
  }
  const core = new T.Mesh(new T.SphereGeometry(.72 * s, 14, 10), red ? M.leafR : M.leafMid);
  core.position.set(x, 2.15 * s, z); core.scale.y = .85; core.castShadow = true; scene.add(core);
  if (sway) addSway(core, .02, .68);
  const top = new T.Mesh(new T.SphereGeometry(.62 * s, 12, 9), red ? M.leafR : M.leafG);
  top.position.set(x, 2.55 * s, z); top.scale.y = .8; top.castShadow = true; scene.add(top);
  if (sway) addSway(top, .02, .66);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2, rr = (.68 + rnd() * .2) * s;
    const clump = new T.Mesh(new T.IcosahedronGeometry((.18 + rnd() * .1) * s, 1), greens[i % greens.length]);
    clump.position.set(x + Math.cos(a) * rr, (1.9 + rnd() * .5) * s, z + Math.sin(a) * rr);
    clump.scale.set(1, .72, 1); clump.castShadow = false; scene.add(clump);
  }
}
tree(-14.8, 9.0, 1.45, true); tree(12.5, 11.5, 1.55, false); tree(11.8, 5.6, 1.4, false);
tree(-17.0, 5.8, 1.3, true); tree(8.5, 20.5, 1.6, false); tree(-10.5, 20.0, 1.4, false);
/* stone lantern */
const LY = 7.4, LX = 5.9;
box(.9, .16, .9, M.gardenRock, LX, .08, LY);
box(.56, .12, .56, M.gardenRock, LX, .21, LY);
const lanternPost = new T.Mesh(new T.CylinderGeometry(.14, .18, 1.0, 8), M.gardenRock); lanternPost.position.set(LX, .77, LY); lanternPost.castShadow = true; scene.add(lanternPost);
box(.58, .4, .58, M.gardenRock, LX, 1.47, LY);
box(.3, .22, .02, M.dark, LX, 1.47, LY + .3); box(.3, .22, .02, M.dark, LX, 1.47, LY - .3);
box(.02, .22, .3, M.dark, LX + .3, 1.47, LY); box(.02, .22, .3, M.dark, LX - .3, 1.47, LY);
const cap = new T.Mesh(new T.ConeGeometry(.72, .36, 4), M.gardenRock); cap.position.set(LX, 1.85, LY); cap.rotation.y = Math.PI / 4; cap.castShadow = true; scene.add(cap);
box(.36, .08, .36, M.gardenRock, LX, 2.06, LY);
const finial = new T.Mesh(new T.SphereGeometry(.11, 12, 8), M.gardenRock); finial.position.set(LX, 2.16, LY); finial.castShadow = true; scene.add(finial);
const lmoss = new T.Mesh(new T.CircleGeometry(.62, 24), M.moss); lmoss.rotation.x = -Math.PI / 2; lmoss.position.set(LX, .012, LY); scene.add(lmoss);
/* low shrubs at the veranda edge */
[[8.6, 5.6, .55], [-8.8, 5.4, .5], [9.6, 7.8, .6]].forEach(([x, z, s]) => {
  const sh = new T.Mesh(new T.IcosahedronGeometry(s, 1), M.leafG);
  sh.position.set(x, s * .45, z); sh.scale.set(1.3, .5, 1.1); sh.castShadow = true; scene.add(sh);
  addSway(sh, .028, .82);
});
/* foundation planting: overlapping clipped azaleas */
function bush(x, z, s) {
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2, b = new T.Mesh(new T.IcosahedronGeometry(s * (.34 + rnd() * .12), 1), i % 2 ? M.leafMid : M.leafG);
    b.position.set(x + Math.cos(a) * s * .42, s * .3 + rnd() * s * .12, z + Math.sin(a) * s * .34);
    b.scale.set(1.05, .6, .95); b.castShadow = true; scene.add(b);
  }
}
[[-7.6, 4.7, .48], [-2.15, 4.62, .4], [0.45, 4.68, .46], [4.25, 4.72, .5], [7.7, 4.68, .42]].forEach(([x, z, s]) => bush(x, z, s));
/* moss seams and a red maple in the garden */
[[-6.5, 5.1, .5], [-4.8, 6.9, .58], [-3.1, 8.3, .48], [2.2, 5.0, .62], [9.4, 9.9, .55]].forEach(([x, z, r]) => {
  const m = new T.Mesh(new T.CircleGeometry(r, 20), M.moss); m.rotation.x = -Math.PI / 2; m.position.set(x, .009, z); m.receiveShadow = true; scene.add(m);
});
tree(-7.4, 5.6, .7, true, true); tree(9.9, 5.4, .75, true, true);
[[-16, 44, 14], [8, 52, 18], [30, 40, 12], [-38, 38, 15], [56, 52, 16]].forEach(([x, z, h]) => { const c = new T.Mesh(new T.ConeGeometry(h * 1.8, h, 7), M.hill); c.position.set(x, h / 2 - 1, z); scene.add(c); });
[[-48, -62, 16], [-18, -70, 20], [14, -64, 15], [42, -72, 19], [66, -58, 14]].forEach(([x, z, h]) => { const c = new T.Mesh(new T.ConeGeometry(h * 2.1, h, 8), M.hill); c.position.set(x, h / 2 - 1, z); scene.add(c); });

/* ---------- garden detail ---------- */
function rockGeo(s) {
  const g = new T.IcosahedronGeometry(s, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const q = 1 + (Math.sin(p.getX(i) * 5.1 + p.getY(i) * 3.7 + p.getZ(i) * 4.3) * .5 + Math.sin(p.getX(i) * 11 + p.getZ(i) * 7) * .5) * .13;
    p.setXYZ(i, p.getX(i) * q, p.getY(i) * q, p.getZ(i) * q);
  }
  g.computeVertexNormals(); return g;
}
function rock(x, z, s, mat, ry = rnd() * 3) {
  const m = new T.Mesh(rockGeo(s), mat);
  m.position.set(x, s * .3, z); m.scale.set(1.08, .5, .88); m.rotation.set(rnd() * .25, ry, rnd() * .2);
  m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
/* raked gravel bed around the stone lantern */
const bed = plane(5.6, 4.4, M.raked, 6.3, .006, 7.7, -Math.PI / 2); bed.receiveShadow = true;
box(5.64, .1, .08, M.bamboo, 6.3, .05, 5.51, { cast: false }); box(5.64, .1, .08, M.bamboo, 6.3, .05, 9.89, { cast: false });
box(.08, .1, 4.4, M.bamboo, 3.49, .05, 7.7, { cast: false }); box(.08, .1, 4.4, M.bamboo, 9.11, .05, 7.7, { cast: false });
[[3.6, 5.6, .3], [4.3, 5.65, .24], [5.2, 5.6, .27], [6.4, 5.65, .22], [7.6, 5.6, .28], [8.6, 5.65, .23], [9.2, 5.7, .26],
 [3.55, 7.2, .27], [3.6, 8.5, .24], [3.55, 9.5, .3], [4.4, 9.85, .23], [5.6, 9.9, .27], [6.8, 9.85, .22], [8.0, 9.9, .28], [9.15, 9.5, .25], [9.2, 8.3, .22]].forEach(([x, z, s]) => rock(x, z, s, M.gardenRock));
/* irregular garden rocks */
[[2.0, 8.6, .52, 0], [8.9, 6.3, .42, 1], [9.7, 8.8, .6, 0], [1.3, 5.6, .36, 1], [-7.3, 8.9, .45, 0], [1.95, 9.35, .28, 0], [.55, 8.45, .22, 1], [10.25, 7.15, .26, 0]].forEach(([x, z, s]) => rock(x, z, s, M.gardenRock));
/* tsukubai stone basin with a bamboo spout */
const basin = new T.Mesh(new T.CylinderGeometry(.33, .43, .38, 18), M.gardenRock);
basin.position.set(1.25, .19, 8.9); basin.castShadow = true; basin.receiveShadow = true; scene.add(basin);
const water = new T.Mesh(new T.CircleGeometry(.29, 28), M.water);
water.rotation.x = -Math.PI / 2; water.position.set(1.25, .383, 8.9); scene.add(water);
const bambooSpout = new T.Mesh(new T.CylinderGeometry(.03, .03, .95, 8), M.bamboo);
bambooSpout.rotation.z = Math.PI / 2; bambooSpout.position.set(.72, .56, 8.9); bambooSpout.castShadow = true; scene.add(bambooSpout);
box(.09, .58, .09, M.bamboo, .28, .29, 8.9, { cast: true });
contact(.95, .95, 1.25, 8.9, .3, .016);
/* bamboo ladle resting across the basin rim */
{
  const ladle = new T.Mesh(new T.CylinderGeometry(.011, .011, .62, 6), M.bamboo);
  ladle.rotation.set(0, .3, 1.25); ladle.position.set(1.2, .45, 8.85); ladle.castShadow = true; scene.add(ladle);
  const cup = new T.Mesh(new T.CylinderGeometry(.042, .036, .075, 10), M.bamboo);
  cup.position.set(.93, .44, 8.80); cup.castShadow = true; scene.add(cup);
}
/* rain chain (kusari-doi) at the west eave corner, into a small stone basin */
{
  const rx0 = -7.9, rz0 = 4.62;
  for (let i = 0; i < 8; i++) {
    const cup = new T.Mesh(new T.CylinderGeometry(.055, .032, .06, 10, 1, true), M.iron);
    cup.position.set(rx0, 3.12 - i * .36, rz0); cup.castShadow = false; scene.add(cup);
  }
  const chain = new T.Mesh(new T.CylinderGeometry(.006, .006, 2.9, 4), M.iron);
  chain.position.set(rx0, 1.75, rz0); scene.add(chain);
  const rbasin = new T.Mesh(new T.CylinderGeometry(.2, .26, .16, 14), M.gardenRock);
  rbasin.position.set(rx0, .08, rz0); rbasin.castShadow = true; rbasin.receiveShadow = true; scene.add(rbasin);
  const rwater = new T.Mesh(new T.CircleGeometry(.17, 18), M.water);
  rwater.rotation.x = -Math.PI / 2; rwater.position.set(rx0, .161, rz0); scene.add(rwater);
}
/* ferns: low fans of narrow fronds */
function fern(x, z, s, sway) {
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2, leaf = new T.Mesh(new T.IcosahedronGeometry(.1 * s, 1), i % 2 ? M.leafMid : M.leafG);
    leaf.position.set(x + Math.cos(a) * .18 * s, .16 * s + (i % 3) * .05 * s, z + Math.sin(a) * .18 * s);
    leaf.scale.set(1.5, .38, .7); leaf.rotation.y = -a; leaf.rotation.z = Math.sin(a) * .25; leaf.castShadow = true; scene.add(leaf);
    if (sway) addSway(leaf, .032, 1.05);
  }
}
[[7.2, 5.1, 1.0, true], [8.8, 9.6, 1.15, true], [2.5, 10.1, .85], [-6.7, 5.0, .9], [10.0, 6.0, .8], [-8.5, 10.6, 1.0]].forEach(([x, z, s, sway]) => fern(x, z, s, sway));
/* grass tufts to break up the lawn */
for (let i = 0; i < 44; i++) {
  const x = -7.5 + rnd() * 19.5, z = 4.4 + rnd() * 8.8;
  if (x > -6.6 && x < -1.3 && z < 9.8) continue;
  if (x > 3.2 && x < 9.4 && z > 5.2 && z < 10.2) continue;
  const rs = .07 + rnd() * .05;
  const t = new T.Mesh(new T.IcosahedronGeometry(rs, 1), i % 4 ? M.leafMid : M.leafG);
  t.position.set(x, rs * .45, z); t.scale.set(1.35, .7 + rnd() * .25, 1.25); t.rotation.y = rnd() * 3; t.castShadow = true; scene.add(t);
}
/* garden pine */
function pine(x, z, s) {
  const tr = new T.Mesh(new T.CylinderGeometry(.1 * s, .17 * s, 3.1 * s, 8), M.bark);
  tr.position.set(x, 1.55 * s, z); tr.rotation.z = .07; tr.castShadow = true; scene.add(tr);
  const offs = [[-.32, .26], [.3, -.16], [-.18, -.28], [.26, .24], [-.06, .06]];
  for (let i = 0; i < 5; i++) {
    const y = (1.5 + i * .4) * s, r = (.78 - i * .1) * s, ox = offs[i][0], oz = offs[i][1];
    const pad = new T.Mesh(new T.IcosahedronGeometry(r, 1), i % 2 ? M.leafG : M.leafMid);
    pad.position.set(x + ox * s, y, z + oz * s);
    pad.scale.set(1.25, .42, 1.05); pad.rotation.y = i * 1.3; pad.castShadow = true; scene.add(pad);
    const sub = new T.Mesh(new T.IcosahedronGeometry(r * .55, 1), i % 2 ? M.leafMid : M.leafG);
    sub.position.set(x + (ox * 1.8 - .1) * s, y - .07 * s, z + oz * 1.5 * s);
    sub.scale.set(1.3, .55, 1.1); sub.rotation.y = i * .7; sub.castShadow = true; scene.add(sub);
  }
}
pine(10.4, 8.0, 1.05); pine(-10.4, 9.6, .9);
/* low bamboo fence framing the west edge */
{
  const x0 = -8.9, z0 = 4.8, z1 = 11.4, n = Math.floor((z1 - z0) / .19);
  const slat = new T.InstancedMesh(new T.CylinderGeometry(.022, .022, 1.45, 6), M.bamboo, n);
  const mat = new T.Matrix4();
  for (let i = 0; i < n; i++) { mat.makeTranslation(x0, .73, z0 + i * .19); slat.setMatrixAt(i, mat); }
  slat.castShadow = true; slat.receiveShadow = true; scene.add(slat);
  for (let z = z0; z <= z1; z += 1.75) box(.1, 1.65, .1, M.woodDark, x0, .82, z, { cast: true });
  [.32, 1.16].forEach(y => box(.06, .06, z1 - z0, M.bamboo, x0, y, (z0 + z1) / 2, { cast: false }));
}
/* distant tree line behind the house */
for (let i = 0; i < 9; i++) {
  const x = -26 + i * 6.4, z = -25 - (i % 3) * 5, s = 1.1 + (i % 4) * .35;
  const tr = new T.Mesh(new T.CylinderGeometry(.16 * s, .26 * s, 3.2 * s, 6), M.bark);
  tr.position.set(x, 1.6 * s, z); scene.add(tr);
  const f = new T.Mesh(new T.IcosahedronGeometry(1.8 * s, 1), i % 3 ? M.forest : M.leafMid);
  f.position.set(x, 3.6 * s, z); f.scale.set(1, .9, 1); scene.add(f);
}

/* lights: cool sky fill, warm low sun, window bounce and image-based ambient */
scene.add(new T.HemisphereLight("#dfeaf6", "#5e4c36", .42));
const sun = new T.DirectionalLight("#ffdca8", SOFTWARE ? 1.38 : 1.72);
sun.position.set(-10, 7.4, 14); sun.target.position.set(1, 0, 0); scene.add(sun.target);
sun.castShadow = !SOFTWARE; const sunMs = LOW_POWER ? 1024 : 2048; sun.shadow.mapSize.set(sunMs, sunMs);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 15, bottom: -12, near: 1, far: 55 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.024; scene.add(sun);
const windowSun = new T.DirectionalLight("#ffddb0", .52);
windowSun.position.set(1.5, 3.2, 8); windowSun.target.position.set(2, .5, -1); scene.add(windowSun.target);
windowSun.castShadow = false; scene.add(windowSun);
(function buildEnvMap() {
  if (!T.PMREMGenerator || renderer.isSoftRenderer) return;
  try {
    const c = cvs(256, 128, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#6f9cc2"); gr.addColorStop(.3, "#a3c0d4"); gr.addColorStop(.46, "#e3e2d8");
      gr.addColorStop(.5, "#dcceb4"); gr.addColorStop(.55, "#6c6452"); gr.addColorStop(1, "#322d26");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * .19, h * .45, 2, w * .19, h * .45, w * .23);
      rg.addColorStop(0, "rgba(255,238,202,.95)"); rg.addColorStop(.35, "rgba(255,232,190,.45)"); rg.addColorStop(1, "rgba(255,230,186,0)");
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    });
    const envTex = canvasTex(c, { wrap: false });
    envTex.mapping = T.EquirectangularReflectionMapping;
    const pm = new T.PMREMGenerator(renderer);
    const rt = pm.fromEquirectangular(envTex);
    scene.environment = rt.texture; scene.userData.envRT = rt;
    pm.dispose(); envTex.dispose();
  } catch (err) { /* environment map is optional */ }
})();

/* merge static meshes by material, zone and shadow flags; this turns hundreds of garden and interior draws into a few batches */
function batchStaticMeshes() {
  const U = T.BufferGeometryUtils;
  if (!U || !U.mergeBufferGeometries) return;
  scene.updateMatrixWorld(true);
  const groups = new Map();
  let mergedGroups = 0, mergedSources = 0;
  scene.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.noBatch) return;
    const m = o.material;
    if (!m || Array.isArray(m) || m === M.ember || m.blending !== T.NormalBlending) return;
    const transparent = !!m.transparent || m.opacity < .999;
    if (transparent && !(batchTransparent.has(m) || m.userData.batchTransparent)) return;
    const bs = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere);
    if (bs && bs.radius > 30) return;
    const p = new T.Vector3(); o.getWorldPosition(p);
    const zone = p.z > 4.4 ? "front" : p.z < -4.3 ? "back" : p.x < -8.25 ? "west" : p.x > 8.25 ? "east" : "house";
    const key = [m.uuid, zone, o.castShadow ? 1 : 0, o.receiveShadow ? 1 : 0, o.renderOrder, transparent ? 1 : 0].join("|");
    let g = groups.get(key);
    if (!g) { g = { mat: m, zone, cast: o.castShadow, receive: o.receiveShadow, order: o.renderOrder, meshes: [] }; groups.set(key, g); }
    g.meshes.push(o);
  });
  groups.forEach(g => {
    if (g.meshes.length < 2) return;
    const geos = [];
    for (const o of g.meshes) {
      const src = o.geometry;
      const geo = src.index ? src.toNonIndexed() : src.clone();
      geo.applyMatrix4(o.matrixWorld);
      geos.push(geo);
    }
    const merged = U.mergeBufferGeometries(geos, false);
    if (!merged) { if (location.search.includes("debug")) console.warn("batch merge failed", g.zone, g.meshes.length); return; }
    merged.computeBoundingSphere();
    const mesh = new T.Mesh(merged, g.mat);
    mesh.castShadow = g.cast; mesh.receiveShadow = g.receive;
    mesh.renderOrder = g.order; mesh.name = "batch-" + g.zone;
    scene.add(mesh);
    for (const o of g.meshes) if (o.parent) o.parent.remove(o);
    mergedGroups++; mergedSources += g.meshes.length;
  });
  if (location.search.includes("debug")) window.__batchStats = { groups: mergedGroups, sources: mergedSources };
}
batchStaticMeshes();

/* all shadow casters and lights are static, so render the shadow maps once */
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = !SOFTWARE;

/* ---------- tour ---------- */
const V = (x, y, z) => new T.Vector3(x, y, z);
const PUSH = .16;
const shots = [
  {
    key: "Garden", title: "Arriving from the garden",
    text: "A 1958 farmhouse in Kamiyama, Tokushima, after its fixed-price renovation.",
    eye: V(-1.5, 2.1, 15.2), look: V(0.8, 2.55, 2.2), hold: 3.6
  },
  {
    key: "Entry", title: "Earthen entry and new kitchen",
    text: "The earthen floor stays. The new kitchen includes counters, a sink, a tiled backsplash and storage, all covered by the ¥3,200,000 renovation quote.",
    eye: V(-5.7, 1.62, 1.2), look: V(-6.8, 1.3, -3.3), hold: 3.4, travel: 7.2,
    via: [V(-2.6, 1.78, 9.6), V(-3.9, 1.70, 5.6)],
    lookVia: [V(-4.4, 1.35, 2.0)]
  },
  {
    key: "Irori", title: "The irori room",
    text: "The sunken hearth and the original 1958 cedar beams stay. New tatami in all three rooms is included in the quote.",
    eye: V(-3.6, 2.02, 2.5), look: V(-1.3, 0.88, -1.1), hold: 3.3, travel: 4.2,
    via: [V(-4.5, 1.85, 1.6), V(-3.7, 2.0, .5)]
  },
  {
    key: "Beams", title: "Original cedar beams",
    text: "New insulation sits above the ceiling boards to keep heat in over winter. The posts and beams are the original 1958 cedar.",
    eye: V(-1.6, 1.50, -2.5), look: V(0.2, 1.60, 1.0), hold: 3.3, travel: 4.9,
    via: [V(-3.8, 2.02, .9), V(-3.9, 2.02, -1.5), V(-2.3, 2.04, -2.5)],
    lookVia: [V(-1.0, 1.25, -1.2)]
  },
  {
    key: "Zashiki", title: "Guest room with tokonoma",
    text: "Sliding fusuma doors open to the guest room and its tokonoma alcove, ready for a hanging scroll and flowers.",
    eye: V(2.5, 1.98, 1.5), look: V(6.25, 1.2, -1.95), hold: 3.3, travel: 5.1,
    via: [V(0.7, 2.04, -1.3), V(1.9, 2.03, -.1)],
    lookVia: [V(4.8, 1.3, -1.6)]
  },
  {
    key: "Engawa", title: "Engawa veranda",
    text: "The veranda opens onto the garden through new double-glazed doors set outside the shoji. All-in total for this home: ¥6,000,000.",
    eye: V(5.0, 1.72, 3.58), look: V(-0.4, 1.42, 3.62), hold: 4.2, travel: 7.2,
    via: [V(4.35, 1.92, 2.55), V(4.85, 1.8, 3.25)],
    lookVia: [V(4.3, 1.45, 3.5)]
  }
];

/* build a spline for each leg, starting where the previous dwell ended */
const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);
const legs = shots.map((s, i) => {
  if (!i) return null;
  const prev = shots[i - 1];
  const dir = prev.look.clone().sub(prev.eye).normalize();
  const from = prev.eye.clone().addScaledVector(dir, PUSH);
  const lookPts = [prev.look.clone(), ...(s.lookVia || []), s.look.clone()];
  return {
    pos: new T.CatmullRomCurve3([from, ...s.via, s.eye.clone()], false, "centripetal"),
    look: lookPts.length > 2 ? new T.CatmullRomCurve3(lookPts, false, "centripetal") : null
  };
});

/* timeline: each shot is a travel leg followed by a hold */
let clock = 0;
shots.forEach((s, i) => {
  if (!i) { s.travelStart = 0; s.arrive = 0; s.leave = s.hold; clock = s.leave; }
  else { s.travelStart = clock; s.arrive = clock + s.travel; s.leave = s.arrive + s.hold; clock = s.leave; }
});
const TOTAL = clock;
const TOUR_SECONDS = 20;
const PLAY_SPEED = Math.max(1, TOTAL / TOUR_SECONDS);

function sample(time) {
  time = Math.max(0, Math.min(TOTAL, time));
  let i = 0;
  for (let k = 1; k < shots.length; k++) { if (time >= shots[k].travelStart) i = k; else break; }
  const s = shots[i];
  if (i > 0 && time < s.arrive) {
    const e = smooth((time - s.travelStart) / s.travel);
    const pos = legs[i].pos.getPointAt(e);
    const look = legs[i].look ? legs[i].look.getPoint(e) : shots[i - 1].look.clone().lerp(s.look, e);
    return { pos, look, i, travelling: true };
  }
  const h = Math.min(1, (time - s.arrive) / s.hold);
  const dir = s.look.clone().sub(s.eye).normalize();
  return { pos: s.eye.clone().addScaledVector(dir, PUSH * smooth(h)), look: s.look.clone(), i, travelling: false };
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let time = 0, playing = !reduce, last = performance.now();
let yaw = 0, pitch = 0, yawGoal = 0, pitchGoal = 0, instant = true;
const smoothLook = new T.Vector3();
const smoothPos = new T.Vector3();
const FWD = new T.Vector3(0, 0, -1), glideDir = new T.Vector3(), glideQ = new T.Quaternion(), glideToQ = new T.Quaternion();
let glide = null;
function beginGlide(fixedDur) {
  const st = sample(time);
  const fromDir = smoothLook.clone().sub(smoothPos);
  if (fromDir.lengthSq() < 1e-8) fromDir.copy(FWD); else fromDir.normalize();
  const toDir = st.look.clone().sub(st.pos);
  if (toDir.lengthSq() < 1e-8) toDir.copy(FWD); else toDir.normalize();
  const dist = smoothPos.distanceTo(st.pos);
  glide = {
    start: performance.now(),
    dur: (fixedDur || Math.min(2.0, Math.max(.7, .6 + dist * .085))) * 1000,
    fromPos: smoothPos.clone(),
    fromQ: new T.Quaternion().setFromUnitVectors(FWD, fromDir),
    fromYaw: yaw, fromPitch: pitch
  };
}

const capT = document.getElementById("capT"), capS = document.getElementById("capS"), stopNow = document.getElementById("stopNow");
const playBtn = document.getElementById("play"), scrub = document.getElementById("scrub"), stopsEl = document.getElementById("stops");
stopsEl.innerHTML = shots.map((s, i) => `<button type="button" data-i="${i}"><i aria-hidden="true">${String(i + 1).padStart(2, "0")}</i><span>${s.key}</span></button>`).join("");
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.25 19 12 7.5 18.75V5.25Z" fill="currentColor"/></svg>';
const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h3.75v14H6.5zM13.75 5h3.75v14h-3.75z" fill="currentColor"/></svg>';
let shownIdx = -1;
function caption(st) {
  const idx = st.i;
  if (idx !== shownIdx) {
    const first = shownIdx === -1;
    shownIdx = idx;
    capT.textContent = shots[idx].title;
    capS.textContent = shots[idx].text;
    if (stopNow) stopNow.textContent = `Stop ${String(idx + 1).padStart(2, "0")} / ${String(shots.length).padStart(2, "0")}`;
    const active = [...stopsEl.children].find(b => +b.dataset.i === idx);
    if (active && stopsEl.scrollWidth > stopsEl.clientWidth + 2) {
      const left = active.getBoundingClientRect().left - stopsEl.getBoundingClientRect().left + stopsEl.scrollLeft - 8;
      stopsEl.scrollTo({ left, behavior: first || reduce ? "auto" : "smooth" });
    }
    [...stopsEl.children].forEach(b => b.setAttribute("aria-current", String(+b.dataset.i === idx)));
    try { document.dispatchEvent(new CustomEvent("hb:shotchange", { detail: { index: idx, count: shots.length, key: shots[idx].key } })); } catch (e) { /* CustomEvent unavailable */ }
  }
}
function setPlaying(v) {
  playing = v;
  playBtn.innerHTML = v ? pauseIcon : playIcon;
  playBtn.setAttribute("aria-label", v ? "Pause tour" : "Play tour");
}
setPlaying(playing);
playBtn.addEventListener("click", () => {
  if (!playing && time >= TOTAL - .01) {
    time = 0;
    if (reduce) { yaw = yawGoal = pitch = pitchGoal = 0; instant = true; }
    else beginGlide();
  }
  setPlaying(!playing);
});
stopsEl.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const i = +b.dataset.i;
  time = shots[i].arrive + .004;
  if (reduce) { yaw = yawGoal = pitch = pitchGoal = 0; instant = true; }
  else { beginGlide(); setPlaying(true); }
});
scrub.addEventListener("input", () => {
  glide = null;
  time = scrub.value / 1000 * TOTAL;
  yaw = yawGoal = pitch = pitchGoal = 0; instant = true; setPlaying(false);
});
document.addEventListener("keydown", e => {
  if (e.key === " " && e.target === document.body) { e.preventDefault(); playBtn.click(); }
});

/* drag to look around */
let drag = null;
canvas.addEventListener("pointerdown", e => {
  if (glide) { glide = null; yawGoal = yaw; pitchGoal = pitch; }
  drag = { x: e.clientX, y: e.clientY, yaw: yawGoal, pitch: pitchGoal };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", e => {
  if (!drag) return;
  yawGoal = drag.yaw - (e.clientX - drag.x) * .004;
  pitchGoal = Math.max(-.6, Math.min(.6, drag.pitch - (e.clientY - drag.y) * .004));
});
canvas.addEventListener("pointerup", () => drag = null);
canvas.addEventListener("pointercancel", () => drag = null);

function resize() {
  const w = innerWidth, h = innerHeight;
  const maxPixels = LOW_POWER ? 1400 * 850 : 1920 * 1080;
  const dprCap = SOFTWARE ? 1 : (LOW_POWER ? 1.75 : 1.5);
  const capped = Math.min(Math.min(devicePixelRatio || 1, dprCap), Math.sqrt(maxPixels / Math.max(1, w * h)));
  renderer.setPixelRatio(Math.max(.55, capped));
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = w < 640 ? 70 : 60; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();

let live = false, rafOn = 0, scrubPct = -1, photoWaitStart = 0;
function frame(now) {
  rafOn = 0;
  if (!live) {
    /* Hold the loader until every photo set has decoded (max 4 s), so no surface swaps after the first frame. */
    if (!photoWaitStart) photoWaitStart = now;
    if (now - photoWaitStart < 4000 && photoJobs.some(j => j.state === 0)) { rafOn = requestAnimationFrame(frame); return; }
    /* First frame only shows the start view; playback starts once it is live. */
    last = now;
  }
  const rawDt = Math.min(.12, Math.max(0, (now - last) / 1000));
  const dt = Math.min(.25, rawDt); last = now;
  const photoBatch = rawDt > .08 ? 8 : rawDt > .04 ? 5 : 3;
  if (playing) {
    time += rawDt * PLAY_SPEED;
    if (time >= TOTAL) { time = TOTAL; setPlaying(false); }
    yawGoal *= Math.exp(-dt * 1.8); pitchGoal *= Math.exp(-dt * 1.8);
  }
  const st = sample(time);
  if (instant) {
    smoothLook.copy(st.look);
    smoothPos.copy(st.pos);
    yaw = yawGoal; pitch = pitchGoal;
    instant = false; glide = null;
  } else if (glide) {
    const k = Math.min(1, Math.max(0, (now - glide.start) / glide.dur));
    const e = smooth(k);
    smoothPos.lerpVectors(glide.fromPos, st.pos, e);
    glideDir.copy(st.look).sub(st.pos);
    if (glideDir.lengthSq() < 1e-8) glideDir.copy(FWD); else glideDir.normalize();
    glideToQ.setFromUnitVectors(FWD, glideDir);
    glideQ.copy(glide.fromQ).slerp(glideToQ, e);
    glideDir.copy(FWD).applyQuaternion(glideQ);
    smoothLook.copy(smoothPos).add(glideDir);
    yaw = glide.fromYaw * (1 - e); pitch = glide.fromPitch * (1 - e);
    yawGoal = yaw; pitchGoal = pitch;
    if (k >= 1) { glide = null; smoothPos.copy(st.pos); smoothLook.copy(st.look); yaw = yawGoal = pitch = pitchGoal = 0; }
  } else {
    smoothLook.lerp(st.look, 1 - Math.exp(-dt * 5.5));
    smoothPos.lerp(st.pos, 1 - Math.exp(-dt * 12));
    const yk = 1 - Math.exp(-dt * 22);
    yaw += (yawGoal - yaw) * yk;
    pitch += (pitchGoal - pitch) * yk;
  }

  const peek = window.__tourPeekView;
  if (peek) { smoothPos.fromArray(peek.e); smoothLook.fromArray(peek.l); }
  camera.position.copy(smoothPos);
  const drift = !reduce && !drag && playing && !peek;
  if (drift) {
    camera.position.x += Math.sin(now * .0003 + .8) * .004;
    camera.position.y += Math.sin(now * .00045) * .006;
  }
  camera.lookAt(smoothLook);
  camera.rotation.y += yaw;
  camera.rotation.x += pitch;
  if (drift) {
    camera.rotation.y += Math.sin(now * .00035 + .4) * .0022;
    camera.rotation.x += Math.sin(now * .00027 + 1.2) * .0016;
  }

  if (document.activeElement !== scrub) { const sv = Math.round(time / TOTAL * 1000); if (+scrub.value !== sv) scrub.value = sv; }
  const pct = Math.round(time / TOTAL * 1000) / 10;
  if (pct !== scrubPct) { scrubPct = pct; scrub.style.setProperty("--hb-p", pct.toFixed(1) + "%"); }
  caption(st);

  if (!reduce) {
    /* fire glow and flames move slowly; room lights stay steady so no wall flickers */
    fireGlow.scale.set(1 + Math.sin(now * .0018) * .03, .68 + Math.cos(now * .0022) * .02, 1);
    flames.forEach((f, n) => {
      f.scale.y = 1 + Math.sin(now * .004 + n * 2.1) * .14;
      f.scale.x = f.scale.z = 1 + Math.sin(now * .005 + n) * .06;
      f.material.opacity = .18 + Math.sin(now * .004 + n) * .04;
      f.rotation.y = now * .0006 + n;
      f.rotation.z = Math.sin(now * .003 + n * 1.7) * .05;
    });

    /* foliage, low shrubs, ferns and the glass chime sway together */
    const ts = now * .001;
    for (let i = 0; i < swayFoliage.length; i++) {
      const s = swayFoliage[i], a = ts * s.speed + s.phase;
      const sx = Math.sin(a) * s.amp, sz = Math.cos(a * .8 + .6) * s.amp * .7;
      s.o.position.x = s.x + sx * .32;
      s.o.position.z = s.z + sz * .32;
      s.o.rotation.z = s.rz + sx * .95;
      s.o.rotation.x = s.rx + sz * .95;
    }

    /* kettle steam rising in soft puffs */
    for (let i = 0; i < steamPuffs.length; i++) {
      const sp = steamPuffs[i], p = ((now * .00019 + sp.userData.phase) % 1 + 1) % 1;
      sp.position.set(IX + .21 + Math.sin(p * 6.283 + i * 1.7) * .055 + p * .07, 1.3 + p * .75, IZ + Math.cos(p * 5.2 + i) * .045);
      const sc = .14 + p * .42;
      sp.scale.set(sc, sc * .92, 1);
      sp.material.opacity = Math.min(.13, p * .55) * (1 - p) * (1 - p) * 1.5;
    }

    /* dust motes drifting through the light */
    const td = now * .001;
    for (let i = 0; i < DUST_N; i++) {
      const ph = dustPhase[i], j = i * 3;
      dustPos[j] = dustBase[j] + Math.sin(td * .16 + ph) * .22;
      dustPos[j + 1] = dustBase[j + 1] + Math.sin(td * .11 + ph * 1.7) * .16;
      dustPos[j + 2] = dustBase[j + 2] + Math.cos(td * .13 + ph) * .2;
    }
    dustGeo.attributes.position.needsUpdate = true;

    /* shallow stone basin ripple */
    const wp = 1 + Math.sin(now * .0018) * .015;
    water.scale.set(wp, 1 + Math.cos(now * .0014) * .012, 1);
  }

  if (photoStarted) applyReadyPhotoSets(live ? photoBatch : 999);
  renderer.render(scene, camera);
  if (!live) { live = true; if (window.__hbLoad) window.__hbLoad(100, "Ready"); if (location.search.includes("debug")) { window.__tourReadyMs = Math.round(performance.now() - tBuildStart); window.__tourLiveAt = Math.round(performance.now()); } document.body.classList.add("live", "hb-tour-ready"); try { document.dispatchEvent(new CustomEvent("hb:tourlive")); } catch (e) { /* CustomEvent unavailable */ } }
  if (!document.hidden) rafOn = requestAnimationFrame(frame);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  last = performance.now();
  if (!rafOn) rafOn = requestAnimationFrame(frame);
});
if (location.search.includes("debug")) {
  window.__tour = { renderer, scene, camera };
  window.__tourBuildMs = Math.round(performance.now() - tBuildStart);
  window.__tourTotal = TOTAL;
  window.__tourShotsData = shots;
  window.__tourSetCamera = (t) => {
    const st = sample(Math.max(0, Math.min(TOTAL, t)));
    camera.position.copy(st.pos); camera.lookAt(st.look); camera.updateMatrixWorld();
    return { i: st.i, travelling: st.travelling };
  };
  window.__tourRender = (t) => { window.__tourSetCamera(t || 0); renderer.render(scene, camera); };
}
/* Draw the first frame now instead of waiting for another animation frame. */
frame(performance.now());
}
}, 0));
