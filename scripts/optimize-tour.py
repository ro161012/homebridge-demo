from pathlib import Path
import sys

p = Path(sys.argv[1])
s = p.read_text()


def rep(old, new, count=1, label=""):
    global s
    n = s.count(old)
    if n != count:
        raise SystemExit(f"expected {count} of {label or old[:50]!r}, found {n}")
    s = s.replace(old, new, count)


# ---------- loading shell + fail layer ----------
rep(
    "#fail{position:fixed;inset:0;display:none;place-items:center;text-align:center;padding:24px;background:#10161d}",
    "#loading{position:fixed;inset:0;z-index:5;display:grid;place-items:center;background:#0c1218;color:#f3efe6;transition:opacity .7s ease;font:600 15px/1.5 inherit;letter-spacing:.01em;text-align:center}\n"
    "#loading .spinner{width:34px;height:34px;border:2px solid #f3efe633;border-top-color:#e5583f;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 14px}\n"
    "@keyframes spin{to{transform:rotate(360deg)}}\n"
    "body.live #loading{opacity:0;visibility:hidden}\n"
    "#fail{position:fixed;inset:0;display:none;place-items:center;text-align:center;padding:24px;background:#10161d;z-index:10}",
    label="fail CSS",
)
rep(
    '<div id="grain" aria-hidden="true"></div>',
    '<div id="grain" aria-hidden="true"></div>\n<div id="loading" role="status"><div><div class="spinner"></div>Preparing the walkthrough…</div></div>',
    label="loading div",
)

# ---------- defer the expensive scene build so the shell paints first ----------
rep("<script>\n{\nif (!window.THREE)", "<script>\nfunction startTour() {\nif (!window.THREE)", label="script open")
rep(
    "requestAnimationFrame(frame);\n}\n</script>",
    "requestAnimationFrame(frame);\n}\nsetTimeout(startTour, 120);\n</script>",
    label="script close",
)

# ---------- renderer quality policy ----------
rep(
    'const canvas = document.getElementById("scene");\nlet renderer;',
    'const canvas = document.getElementById("scene");\nconst LOW_POWER = matchMedia("(max-width: 760px)").matches || (navigator.hardwareConcurrency || 8) <= 4;\nlet renderer;',
    label="low power",
)
rep(
    'renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });',
    'renderer = new T.WebGLRenderer({ canvas, antialias: !LOW_POWER, powerPreference: LOW_POWER ? "default" : "high-performance" });',
    label="renderer",
)
rep("renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1));\nrenderer.shadowMap.enabled = true;", "renderer.shadowMap.enabled = true;", label="initial pixel ratio")
rep("renderer.shadowMap.enabled = true;", "renderer.shadowMap.enabled = !LOW_POWER;", label="shadow enable")
rep("renderer.shadowMap.type = T.PCFSoftShadowMap;", "renderer.shadowMap.type = T.PCFShadowMap;", label="shadow type")
rep(
    "const MAX_ANISO = Math.min(16, renderer.capabilities.getMaxAnisotropy());",
    "const MAX_ANISO = Math.min(LOW_POWER ? 2 : 4, renderer.capabilities.getMaxAnisotropy());",
    label="aniso",
)

# ---------- remove PMREM IBL pass ----------
start = "/* image-based lighting: a warm room with a bright garden opening, captured to PMREM */"
end = '} catch (e) { console.warn("IBL unavailable", e); }'
i = s.find(start)
j = s.find(end, i)
if i < 0 or j < 0:
    raise SystemExit("IBL block not found")
s = s[:i] + "/* no PMREM pass: the sun, sky fill and local lamps carry the lighting */" + s[j + len(end):]

# ---------- smaller procedural bases ----------
rep("const skyTex = canvasTex(cvs(1024, 512,", "const skyTex = canvasTex(cvs(512, 256,", label="sky")
rep("const tatamiColor = cvs(1024, 512,", "const tatamiColor = cvs(512, 256,", label="tatami")
rep("const woodColor = cvs(1024, 1024,", "const woodColor = cvs(512, 512,", label="wood")
rep("const plankColor = cvs(1024, 1024,", "const plankColor = cvs(512, 512,", label="plank")
rep("const domaColor = cvs(1024, 1024,", "const domaColor = cvs(512, 512,", label="doma")

# ---------- lighter lights ----------
rep('scene.add(new T.AmbientLight("#f4ead6", .015));\n', "", label="ambient")
rep('new T.HemisphereLight("#e4edf5", "#5a4a36", .46)', 'new T.HemisphereLight("#e4edf5", "#5a4a36", .62)', label="hemi")
rep("sun.shadow.mapSize.set(2048, 2048);", "sun.shadow.mapSize.set(1024, 1024);", label="shadow size")
rep('const windowSun = new T.DirectionalLight("#ffddb0", .6);', 'const windowSun = new T.DirectionalLight("#ffddb0", .75);', label="window sun")
rep(
    'const winSpot = new T.SpotLight("#ffe6c8", 2.0, 16, .42, .85, 2);\nwinSpot.position.set(1.5, 2.7, 4.1); winSpot.target.position.set(1.5, .6, -1.5); scene.add(winSpot.target);\nwinSpot.castShadow = false; scene.add(winSpot);\n',
    "",
    label="spot",
)
rep('const bounce = new T.PointLight("#ffd7ae", .28, 9, 2); bounce.position.set(1, 1.1, .4); scene.add(bounce);\n', "", label="bounce")
rep('const kitLight = new T.PointLight("#fff1d6", .3, 7, 2);', 'const kitLight = new T.PointLight("#fff1d6", .45, 7, 2);', label="kitchen light")

# ---------- photo sets: garden first, one shared map per set ----------
old_sets = """const photoSets = [
  { key: 'doma', mats: [M.doma], repeat: [2, 2] },
  { key: 'paper', mats: [M.shoji, M.fusuma, M.scroll, M.paper, M.paperShade], repeat: [1, 1] },
  { key: 'grass', mats: [M.grass], repeat: [38, 38] },
  { key: 'moss', mats: [M.moss], repeat: [2, 2] },
  { key: 'gravel', mats: [M.gravel] },
  { key: 'raked', mats: [M.raked], repeat: [3, 2] },
  { key: 'thatch', mats: [M.thatch], repeat: [2, 2] },
  { key: 'tile', mats: [M.tile], repeat: [2, 2] },
  { key: 'fabric', mats: [M.cushion, M.cushionNatural], repeat: [1, 1] },
  { key: 'bamboo', mats: [M.bamboo], repeat: [1, 1] },
  { key: 'ash', mats: [M.ash], repeat: [1, 1] },
  { key: 'table', mats: [M.table], repeat: [1, 1] },
  { key: 'lacquer', mats: [M.lacquer], repeat: [1, 1] }
];"""
new_sets = """const photoSets = [
  { key: 'grass', mats: [M.grass], repeat: [38, 38] },
  { key: 'moss', mats: [M.moss], repeat: [2, 2] },
  { key: 'raked', mats: [M.raked], repeat: [3, 2] },
  { key: 'thatch', mats: [M.thatch], repeat: [2, 2] },
  { key: 'gravel', mats: [M.gravel] },
  { key: 'doma', mats: [M.doma], repeat: [2, 2] },
  { key: 'paper', mats: [M.shoji, M.fusuma, M.scroll, M.paper, M.paperShade], repeat: [1, 1] },
  { key: 'tile', mats: [M.tile], repeat: [2, 2] },
  { key: 'fabric', mats: [M.cushion, M.cushionNatural], repeat: [1, 1] },
  { key: 'bamboo', mats: [M.bamboo], repeat: [1, 1] },
  { key: 'ash', mats: [M.ash], repeat: [1, 1] },
  { key: 'table', mats: [M.table], repeat: [1, 1] },
  { key: 'lacquer', mats: [M.lacquer], repeat: [1, 1] }
];"""
rep(old_sets, new_sets, label="photo sets")

loader_start = "photoSets.forEach((set) => {"
loader_end = "M.cushion.color.setHex(0x4a5570);"
i = s.find(loader_start)
j = s.find(loader_end, i)
if i < 0 or j < 0:
    raise SystemExit("photo loader block not found")
new_loader = """function loadPhotoSet(set) {
  const base = `assets/textures/${set.key}/`;
  return Promise.all([
    loadPhoto(base + 'diffuse.jpg', true),
    loadPhoto(base + 'normal.jpg', false),
    loadPhoto(base + 'rough.jpg', false)
  ]).then(([diffuse, normal, rough]) => {
    if (!diffuse) return;
    const lifted = processPhoto(diffuse, set.key);
    const rep = set.repeat || (set.mats[0] && set.mats[0].map && set.mats[0].map.repeat) || null;
    const map = clonePhoto(lifted, null, rep);
    const nrm = normal ? clonePhoto(normal, null, rep) : null;
    const rgh = rough ? clonePhoto(rough, null, rep) : null;
    set.mats.forEach((mat) => {
      mat.map = map;
      if (nrm) mat.normalMap = nrm;
      if (rgh) mat.roughnessMap = rgh;
      mat.needsUpdate = true;
    });
  });
}
let photoStarted = false;
function startPhotoTextures() {
  if (photoStarted) return;
  photoStarted = true;
  const queue = photoSets.slice();
  let active = 0;
  const pump = () => {
    while (active < 2 && queue.length) {
      const set = queue.shift();
      active++;
      loadPhotoSet(set).catch(() => {}).finally(() => { active--; setTimeout(pump, 90); });
    }
  };
  setTimeout(pump, 0);
}

"""
s = s[:i] + new_loader + s[j:]

# ---------- guarded caption / scrub writes ----------
rep(
    "let shownIdx = -1;\nfunction caption(st) {\n  const idx = st.i;\n  if (idx !== shownIdx) {\n    shownIdx = idx;\n    capT.textContent = shots[idx].title;\n    capS.textContent = shots[idx].text;\n  }\n  [...stopsEl.children].forEach(b => b.setAttribute(\"aria-current\", +b.dataset.i === idx));\n}",
    "let shownIdx = -1, shownAria = -1;\nfunction caption(st) {\n  const idx = st.i;\n  if (idx !== shownIdx) {\n    shownIdx = idx;\n    capT.textContent = shots[idx].title;\n    capS.textContent = shots[idx].text;\n  }\n  if (idx !== shownAria) {\n    shownAria = idx;\n    [...stopsEl.children].forEach(b => b.setAttribute(\"aria-current\", +b.dataset.i === idx));\n  }\n}",
    label="caption",
)

# ---------- resolution cap and adaptive fallback ----------
rep(
    "function resize() {\n  const w = innerWidth, h = innerHeight;\n  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1));\n  renderer.setSize(w, h, false); camera.aspect = w / h;\n  camera.fov = w < 640 ? 70 : 60; camera.updateProjectionMatrix();\n}",
    "let renderQuality = 1;\nfunction resize() {\n  const w = innerWidth, h = innerHeight;\n  const maxPixels = LOW_POWER ? 1280 * 720 : 1920 * 1080;\n  const capped = Math.min(Math.min(devicePixelRatio || 1, 1), Math.sqrt(maxPixels / Math.max(1, w * h)));\n  renderer.setPixelRatio(Math.max(.55, capped * renderQuality));\n  renderer.setSize(w, h, false); camera.aspect = w / h;\n  camera.fov = w < 640 ? 70 : 60; camera.updateProjectionMatrix();\n}",
    label="resize",
)
rep(
    "let live = false, lastDraw = 0;",
    "let live = false, lastDraw = 0, perfStart = 0, perfFrames = 0, perfAdjusted = false;",
    label="perf vars",
)
rep(
    '  if (!live) { live = true; document.body.classList.add("live"); }',
    '  if (!live) { live = true; document.body.classList.add("live"); perfStart = now; setTimeout(startPhotoTextures, 900); }\n'
    '  else if (!perfAdjusted) {\n'
    '    perfFrames++;\n'
    '    if (now - perfStart > 4000) {\n'
    '      perfAdjusted = true;\n'
    '      const fps = perfFrames / ((now - perfStart) / 1000);\n'
    '      if (fps < 32 && renderQuality > .6) { renderQuality = .65; resize(); }\n'
    '    }\n'
    '  }',
    label="live block",
)
rep(
    "  if (document.activeElement !== scrub) scrub.value = Math.round(time / TOTAL * 1000);",
    "  if (document.activeElement !== scrub) { const sv = String(Math.round(time / TOTAL * 1000)); if (scrub.value !== sv) scrub.value = sv; }",
    label="scrub write",
)

# the alternating dark stepping stones read as holes in the garden
rep(
    "new T.DodecahedronGeometry(r, 0), i % 2 ? M.stone : M.stoneDark",
    "new T.DodecahedronGeometry(r, 0), M.stone",
    label="stepping stones",
)
# lift the remaining dark garden stone so it does not read as a hole
rep(
    "stoneDark: new T.MeshStandardMaterial({ map: stoneTex, color: 0x8e8a80,",
    "stoneDark: new T.MeshStandardMaterial({ map: stoneTex, color: 0xb7b0a3,",
    label="stone dark color",
)

p.write_text(s)
print(f"optimized {p} ({len(s)} bytes)")
