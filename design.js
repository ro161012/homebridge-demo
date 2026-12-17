/* HomeBridge Interior Studio — a customizable 3D sample room.
   Stage 1: room shell, garden, finishes, lighting and camera. */
(function () {
  "use strict";

  const docEl = document.documentElement;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TAU = Math.PI * 2;
  const reduceMq = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let REDUCE_MOTION = !!(reduceMq && reduceMq.matches);

  const app = $("#studioApp");
  const stage = $("#stage");
  const canvas = $("#scene");
  const panelBody = $("#panelBody");
  const stageHint = $("#stageHint");
  let saveKey = "hb-studio-v1";

  /* ---------- data: finishes and lighting ---------- */
  const ROOM = { W: 7.4, D: 5.6, H: 2.85, xMin: -3.7, xMax: 3.7, zMin: -2.8, zMax: 2.8, wallX: -3.7, wallZ: -2.8 };

  const WALLS = [
    { id: "warm", name: "Warm plaster", hex: "#f0e4d0" },
    { id: "chalk", name: "Chalk white", hex: "#f4f0e8" },
    { id: "sage", name: "Sage limewash", hex: "#c2c9b2" },
    { id: "clay", name: "Clay blush", hex: "#dcb69d" },
    { id: "slate", name: "Slate blue", hex: "#91a7b6" },
    { id: "ink", name: "Ink blue", hex: "#5c6f84" },
    { id: "tea", name: "Matcha plaster", hex: "#c9c7a2" },
    { id: "ochre", name: "Ochre limewash", hex: "#d9bd8b" },
    { id: "rose", name: "Dusty rose", hex: "#d6b3ab" },
    { id: "charcoal", name: "Charcoal plaster", hex: "#6f6c65" }
  ];

  const FLOORS = [
    { id: "oak", name: "Oak planks", key: "oakfloor", color: "#fff3e0", repeat: [3.2, 2.4], roughness: 0.5, normalScale: 0.5, chip: "linear-gradient(135deg,#d3ae80,#a37b50)" },
    { id: "cedar", name: "Cedar honey", key: "plank", color: "#f8ead9", repeat: [2.6, 2.0], roughness: 0.55, normalScale: 0.55, rotation: Math.PI / 2, chip: "linear-gradient(135deg,#dfb076,#b07c46)" },
    { id: "smoked", name: "Smoked oak", key: "oakfloor", color: "#a99b8f", repeat: [3.2, 2.4], roughness: 0.46, normalScale: 0.5, chip: "linear-gradient(135deg,#88786c,#5d4e44)" },
    { id: "walnut", name: "Walnut", key: "table", color: "#e6d0b5", repeat: [2.8, 2.2], roughness: 0.5, normalScale: 0.62, chip: "linear-gradient(135deg,#9a6d47,#5f4029)" },
    { id: "tatami", name: "Tatami mats", key: "tatami", color: "#f6edcc", repeat: [4, 3.1], roughness: 0.86, normalScale: 0.35, chip: "linear-gradient(135deg,#cdc690,#9e9862)" },
    { id: "bamboo", name: "Bamboo", key: "bamboo", color: "#fff2da", repeat: [3.2, 2.4], roughness: 0.46, normalScale: 0.45, chip: "linear-gradient(135deg,#e8c88c,#b68d4d)" },
    { id: "ash", name: "Pale ash", key: "ash", color: "#fff6e8", repeat: [3.0, 2.2], roughness: 0.52, normalScale: 0.5, chip: "linear-gradient(135deg,#e9d9bd,#bca887)" },
    { id: "charred", name: "Charred cedar", key: "wood", color: "#8a796a", repeat: [3.2, 2.4], roughness: 0.5, normalScale: 0.55, chip: "linear-gradient(135deg,#6f5b4a,#3c3028)" },
    { id: "slate", name: "Slate stone", key: "stone", color: "#a7adb2", repeat: [3.4, 2.6], roughness: 0.72, normalScale: 0.6, chip: "linear-gradient(135deg,#9aa1a7,#5e666d)" },
    { id: "doma", name: "Earthen doma", key: "doma", color: "#d8c4a8", repeat: [3.2, 2.4], roughness: 0.92, normalScale: 0.5, chip: "linear-gradient(135deg,#bfa582,#7e664b)" }
  ];

  const LIGHTS = [
    {
      id: "morning", name: "Morning sun", sub: "Warm light, clear shadows",
      chipSky: "linear-gradient(180deg,#c9c1ae 0%,#efe2c8 62%,#8c8372 100%)",
      bg: ["#2b2922", "#6f6552", "#1a1814"], sunGlow: "rgba(255,232,196,.3)",
      sun: { color: "#fff0d8", intensity: 1.95, pos: [-6.2, 8.4, -8.4], target: [1.3, 0, 1.2] },
      hemi: { sky: "#f0ecff", ground: "#9c8368", intensity: 0.78 },
      ambient: { color: "#ffe9d2", intensity: 0.18 },
      fill: { color: "#ffe4c4", intensity: 0.62 }, bounce: 0.34,
      exposure: 1.02, lamp: 0.28, shoji: 0.55
    },
    {
      id: "golden", name: "Golden hour", sub: "Low amber sun",
      chipSky: "linear-gradient(180deg,#4a4039 0%,#e3a274 56%,#6a4c3d 100%)",
      bg: ["#2f2620", "#8a5c42", "#17120f"], sunGlow: "rgba(255,176,114,.46)",
      sun: { color: "#ffb36c", intensity: 2.6, pos: [-8.2, 4.4, -9.2], target: [1.6, 0, 1.2] },
      hemi: { sky: "#b7bce0", ground: "#6a4c3c", intensity: 0.46 },
      ambient: { color: "#ffd5b5", intensity: 0.08 },
      fill: { color: "#ffc48e", intensity: 0.48 }, bounce: 0.26,
      exposure: 1.04, lamp: 1.05, shoji: 0.82
    },
    {
      id: "overcast", name: "Soft overcast", sub: "Cool, even light",
      chipSky: "linear-gradient(180deg,#a39e91 0%,#d5cec0 58%,#8b8578 100%)",
      bg: ["#34332d", "#777368", "#1b1a17"], sunGlow: "rgba(246,236,214,.22)",
      sun: { color: "#e8eef6", intensity: 1.45, pos: [-5.2, 9.2, -8], target: [1.0, 0, 1.2] },
      hemi: { sky: "#cfdae6", ground: "#7a7b76", intensity: 0.86 },
      ambient: { color: "#dbe5ee", intensity: 0.16 },
      fill: { color: "#e7eef6", intensity: 0.56 }, bounce: 0.3,
      exposure: 1.02, lamp: 0.52, shoji: 0.42
    },
    {
      id: "evening", name: "Lantern evening", sub: "Dusk light, warm lamps",
      chipSky: "linear-gradient(180deg,#151513 0%,#37322a 62%,#0f0f0d 100%)",
      bg: ["#141513", "#2e2b24", "#0f0f0d"], sunGlow: "rgba(236,176,112,.18)",
      sun: { color: "#9db9ff", intensity: 0.3, pos: [-4.5, 7.6, -8], target: [1.2, 0, 1.2] },
      hemi: { sky: "#3b5486", ground: "#26211e", intensity: 0.3 },
      ambient: { color: "#6d83b5", intensity: 0.08 },
      fill: { color: "#ffcf99", intensity: 0.22 }, bounce: 0.14,
      exposure: 0.74, lamp: 3.0, shoji: 1.3
    },
    {
      id: "snow", name: "Snow daylight", sub: "Crisp, bright winter sun",
      chipSky: "linear-gradient(180deg,#b9cfe6 0%,#eef4fa 58%,#9aa9b8 100%)",
      bg: ["#c7d8ea", "#eaf1f7", "#8292a3"], sunGlow: "rgba(255,246,222,.36)",
      sun: { color: "#fff7e8", intensity: 2.15, pos: [-5.4, 7.8, -9.2], target: [1.2, 0, 1.0] },
      hemi: { sky: "#e4f0ff", ground: "#c2c7cf", intensity: 0.95 },
      ambient: { color: "#e8f1ff", intensity: 0.22 },
      fill: { color: "#fff2de", intensity: 0.6 }, bounce: 0.36,
      exposure: 1.04, lamp: 0.42, shoji: 0.62
    },
    {
      id: "bluehour", name: "Blue hour", sub: "Cool dusk, early lamps",
      chipSky: "linear-gradient(180deg,#0e1c33 0%,#34507a 55%,#b9a08c 100%)",
      bg: ["#15233b", "#3a5377", "#0c1424"], sunGlow: "rgba(255,196,140,.18)",
      sun: { color: "#a9c1ff", intensity: 0.42, pos: [-5.5, 6.8, -8.4], target: [1.2, 0, 1.2] },
      hemi: { sky: "#5473a8", ground: "#2c2a2a", intensity: 0.38 },
      ambient: { color: "#8096c6", intensity: 0.1 },
      fill: { color: "#ffc890", intensity: 0.34 }, bounce: 0.18,
      exposure: 0.84, lamp: 2.1, shoji: 1.05
    },
    {
      id: "mist", name: "Misty morning", sub: "Soft grey light, low contrast",
      chipSky: "linear-gradient(180deg,#aeb7b8 0%,#dcded8 58%,#8e9794 100%)",
      bg: ["#4a5152", "#9ba3a1", "#2b3131"], sunGlow: "rgba(255,244,224,.16)",
      sun: { color: "#eef1ea", intensity: 1.15, pos: [-4.6, 8.6, -8.2], target: [1.0, 0, 1.1] },
      hemi: { sky: "#d8e2e2", ground: "#7b807a", intensity: 0.92 },
      ambient: { color: "#e2ebea", intensity: 0.2 },
      fill: { color: "#e9eee8", intensity: 0.55 }, bounce: 0.3,
      exposure: 0.98, lamp: 0.7, shoji: 0.6
    }
  ];

  const TRIMS = [
    { id: "cedar", name: "Warm cedar", timber: "#94745a", dark: "#5c4636", plinth: "#4d3d31", chip: "linear-gradient(135deg,#c69a74,#7b5c45)" },
    { id: "oak", name: "Pale oak", timber: "#c7a881", dark: "#8a6c4d", plinth: "#6d5741", chip: "linear-gradient(135deg,#e1c7a1,#a58461)" },
    { id: "dark", name: "Dark cedar", timber: "#6b4d3a", dark: "#3b2b21", plinth: "#32251d", chip: "linear-gradient(135deg,#8a6550,#3b2b21)" },
    { id: "ebony", name: "Black lacquer", timber: "#3a3430", dark: "#1d1a18", plinth: "#171514", chip: "linear-gradient(135deg,#5b534d,#1d1a18)" }
  ];

  const ACCENTS = [
    { id: "indigo", name: "Indigo", hex: "#51647a" },
    { id: "moss", name: "Moss green", hex: "#7c8a6e" },
    { id: "clay", name: "Clay", hex: "#b47e63" },
    { id: "ochre", name: "Ochre", hex: "#c39a5e" },
    { id: "ink", name: "Deep ink", hex: "#4b5560" },
    { id: "madder", name: "Madder red", hex: "#8f554b" }
  ];

  const ACCENT_WALLS = [
    { id: "none", name: "None" },
    { id: "back", name: "Window wall" },
    { id: "left", name: "Shoji wall" },
    { id: "both", name: "Both walls" }
  ];

  const GARDENS = [
    { id: "autumn", name: "Maple autumn", sub: "Red maple, green bamboo", chip: "linear-gradient(135deg,#b4462e 0%,#d3924a 45%,#4f7450 100%)" },
    { id: "spring", name: "Spring blossom", sub: "Pink maple, fresh green", chip: "linear-gradient(135deg,#e7a2aa 0%,#f3d3cf 48%,#6f9565 100%)" },
    { id: "snow", name: "Winter snow", sub: "Snow on tree and bamboo", chip: "linear-gradient(135deg,#e8eff5 0%,#b9c8d6 52%,#6a7a88 100%)" }
  ];

  const GARDEN_THEMES = {
    autumn: {
      grass: "#dce6cf", moss: "#d3ddc0",
      maple: ["#b43a2b", "#c9582d", "#da8c3f", "#933d2c", "#c46a35", "#6c7d48"],
      bamboo: ["#557a4a", "#6e9359", "#86a76c", "#47693f", "#7b9b62"],
      hedge: ["#2e4c36", "#3c6044", "#27412f", "#4a6d50", "#34543a"]
    },
    spring: {
      grass: "#d5e6c1", moss: "#cfe0b6",
      maple: ["#e9a3ad", "#f3c5c7", "#f7e1dd", "#d98694", "#c4d29e", "#7e9a68"],
      bamboo: ["#5d8a54", "#78a368", "#93b67f", "#4f7a49", "#86ad70"],
      hedge: ["#3a5d3f", "#4a7350", "#2f5038", "#58815d", "#416a48"]
    },
    snow: {
      grass: "#eef3f8", moss: "#e4edf4",
      maple: ["#b9c6d3", "#dbe6ee", "#8d9bab", "#f4f8fb", "#a3b1bd", "#7a8896"],
      bamboo: ["#52705a", "#67886a", "#e3edf3", "#4a6652", "#d7e3ea"],
      hedge: ["#2e4c36", "#3c6044", "#e3edf3", "#4a6d50", "#cbd9e2"]
    }
  };

  const TAB_META = {
    sets: { title: "Room sets" },
    furniture: { title: "Furniture" },
    decor: { title: "Decor" },
    walls: { title: "Wall decor" },
    room: { title: "House brief" }
  };

  const TEX_KEYS = ["ash", "bamboo", "doma", "grass", "gravel", "lacquer", "linen", "moss", "oakfloor", "paper", "plank", "plaster", "raked", "stone", "table", "tatami", "wood"];
  const NEUTRAL_KEYS = { linen: [0.8, 1.3], plaster: [0.9, 1.25], paper: [0.93, 1.2] };

  /* ---------- preset room sets ---------- */
  const SETS = [
    {
      id: "kamiyama", name: "Morning living room", tag: "Living room · 11 pieces",
      blurb: "Oat linen, warm oak and low morning sun. A sofa, low table and reading chair for everyday use.",
      wall: "warm", floor: "oak", light: "morning",
      dots: ["#f0e4d0", "#d2a878", "#b7a68a", "#8b9a7f"],
      items: [
        { id: "rug", x: -0.35, z: 0.1, ry: 0.06, c: 0 },
        { id: "sofa", x: -0.35, z: -1.15, ry: 0, c: 0 },
        { id: "lowtable", x: -0.35, z: 0.32, ry: 0.03, c: 0 },
        { id: "lounge", x: 1.35, z: 0.45, ry: -0.95, c: 0 },
        { id: "plant", x: 2.9, z: 1.55, ry: 0.3, c: 0 },
        { id: "tansu", x: 2.82, z: -1.75, ry: 0, c: 0 },
        { id: "andon", x: -2.85, z: -1.2, ry: 0.2, c: 0 },
        { id: "ikebana", x: -2.9, z: 1.35, ry: -0.2, c: 0 },
        { id: "art", slot: 0, c: 0 },
        { id: "hanging", slot: 2, c: 0 },
        { id: "mirror", slot: 3, c: 0 }
      ]
    },
    {
      id: "tea", name: "Tatami tea room", tag: "Tea room · 11 pieces",
      blurb: "Tatami floor, two zabuton cushions and a painted folding screen. Set up for tea, or as a spare guest room.",
      wall: "sage", floor: "tatami", light: "golden",
      dots: ["#c2c9b2", "#cdc690", "#3a5073", "#c9a45c"],
      items: [
        { id: "lowtable", x: 0.1, z: 0.15, ry: 0, c: 2 },
        { id: "zabuton", x: 0.1, z: 1.4, ry: Math.PI, c: 0 },
        { id: "zabuton", x: 0.1, z: -1.1, ry: 0, c: 1 },
        { id: "teatable", x: -2.35, z: 1.25, ry: 0.4, c: 0 },
        { id: "ikebana", x: -2.75, z: -0.45, ry: 0.1, c: 2 },
        { id: "bonsai", x: 2.65, z: 1.5, ry: -0.4, c: 0 },
        { id: "andon", x: 2.9, z: 0.2, ry: 0.3, c: 1 },
        { id: "screen", x: 2.3, z: -1.4, ry: 0, c: 0 },
        { id: "pendant", x: 0.1, z: 0.15, ry: 0, c: 0 },
        { id: "art", slot: 0, c: 0 },
        { id: "hanging", slot: 2, c: 1 }
      ]
    },
    {
      id: "indigo", name: "Lantern lounge", tag: "Lounge · 13 pieces",
      blurb: "Ink-blue walls, walnut floor and two andon lanterns. A darker room for evenings, built around a sofa and low table.",
      wall: "ink", floor: "walnut", light: "evening",
      dots: ["#5c6f84", "#7a5840", "#3a5073", "#ffb45f"],
      items: [
        { id: "rug", x: -0.3, z: 0.2, ry: -0.05, c: 2 },
        { id: "sofa", x: -0.3, z: -1.1, ry: 0, c: 4 },
        { id: "teatable", x: -0.25, z: 0.35, ry: 0, c: 3 },
        { id: "lounge", x: 1.55, z: 0.55, ry: -1.05, c: 4 },
        { id: "sidetable", x: -1.65, z: -0.45, ry: 0, c: 4 },
        { id: "tansu", x: 2.82, z: -1.75, ry: 0, c: 2 },
        { id: "andon", x: -2.8, z: -1.35, ry: 0.15, c: 2 },
        { id: "andon", x: 2.85, z: 1.55, ry: 0.5, c: 0 },
        { id: "plant", x: -2.95, z: 1.5, ry: 0.4, c: 2 },
        { id: "pendant", x: 0.1, z: 0.25, ry: 0, c: 0 },
        { id: "art", slot: 2, c: 1 },
        { id: "hanging", slot: 0, c: 2 },
        { id: "mirror", slot: 3, c: 3 }
      ]
    },
    {
      id: "scandi", name: "Overcast studio", tag: "Studio · 12 pieces",
      blurb: "Chalk walls, pale oak and overcast daylight. The lightest of the four sets, with a low table and open shelving.",
      wall: "chalk", floor: "oak", light: "overcast",
      dots: ["#f4f0e8", "#d2a878", "#8b9a7f", "#e0d4be"],
      items: [
        { id: "rug", x: 0.05, z: 0.25, ry: 0.08, c: 0 },
        { id: "sofa", x: 0.05, z: -1.12, ry: 0, c: 0 },
        { id: "lowtable", x: 0.05, z: 0.35, ry: 0, c: 0 },
        { id: "lounge", x: -1.85, z: 0.9, ry: 0.9, c: 1 },
        { id: "pouf", x: -0.95, z: 0.45, ry: 0, c: 1 },
        { id: "shelf", x: -2.7, z: -1.75, ry: 0, c: 3 },
        { id: "plant", x: 2.9, z: -1.35, ry: 0.2, c: 1 },
        { id: "sidetable", x: 2.65, z: 0.85, ry: 0, c: 1 },
        { id: "pendant", x: 0.05, z: 0.25, ry: 0, c: 2 },
        { id: "hanging", slot: 0, c: 3 },
        { id: "wallshelf", slot: 1, c: 0 },
        { id: "art", slot: 3, c: 0 }
      ]
    },
    {
      id: "snowkitchen", name: "Snow-country kitchen", tag: "Kitchen & hearth · 12 pieces",
      blurb: "Cream cabinets, warm cedar and a cast-iron stove. A dining table, bench and kettle for long winters.",
      wall: "warm", floor: "cedar", light: "snow",
      dots: ["#f0e4d0", "#f8ead9", "#e8dfcf", "#2c2d30"],
      items: [
        { id: "rug", x: 0.65, z: 0.2, ry: 0.02, c: 0 },
        { id: "kitchen", x: -3.2, z: 1.55, ry: Math.PI / 2, c: 0 },
        { id: "diningtable", x: 0.65, z: 0.15, ry: 0, c: 0 },
        { id: "bench", x: 0.65, z: -0.74, ry: 0, c: 0 },
        { id: "bench", x: 0.65, z: 1.04, ry: Math.PI, c: 0 },
        { id: "woodstove", x: 2.75, z: -1.85, ry: -0.35, c: 0 },
        { id: "shelf", x: 2.9, z: 1.75, ry: 0, c: 1 },
        { id: "plant", x: 2.55, z: 0.35, ry: 0.3, c: 0 },
        { id: "pouf", x: -0.85, z: 1.2, ry: 0, c: 1 },
        { id: "pendant", x: 0.65, z: 0.15, ry: 0, c: 0 },
        { id: "hanging", slot: 0, c: 1 },
        { id: "art", slot: 2, c: 1 }
      ]
    },
    {
      id: "hearth", name: "Hearth room", tag: "Tatami & irori · 12 pieces",
      blurb: "Tatami mats, a sunken irori with a hanging kettle and floor cushions. Warm light for winter evenings.",
      wall: "clay", floor: "tatami", light: "golden",
      dots: ["#dcb69d", "#cdc690", "#6f5846", "#ff9a3c"],
      items: [
        { id: "irori", x: 0.2, z: 0.1, ry: 0, c: 0 },
        { id: "zabuton", x: 0.2, z: 1.55, ry: Math.PI, c: 0 },
        { id: "zabuton", x: 0.2, z: -1.35, ry: 0, c: 1 },
        { id: "zabuton", x: 1.75, z: 0.15, ry: -Math.PI / 2, c: 2 },
        { id: "tansu", x: -2.8, z: -1.8, ry: 0, c: 2 },
        { id: "screen", x: 2.55, z: 1.45, ry: -0.25, c: 0 },
        { id: "bonsai", x: 2.7, z: -1.55, ry: -0.3, c: 0 },
        { id: "andon", x: -2.8, z: 0.55, ry: 0.2, c: 0 },
        { id: "ikebana", x: -2.85, z: 1.75, ry: 0.1, c: 0 },
        { id: "art", slot: 2, c: 1 },
        { id: "hanging", slot: 0, c: 0 },
        { id: "mirror", slot: 3, c: 0 }
      ]
    }
  ];

  /* ---------- house starter styles ---------- */
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function getHouses() {
    const src = window.HB && Array.isArray(window.HB.listings) ? window.HB.listings : [];
    return src.filter(h => h && typeof h.id === "string" && !h.pending);
  }
  function getHouse(id) {
    if (!id) return null;
    const key = String(id).toLowerCase();
    return getHouses().find(h => h.id.toLowerCase() === key) || null;
  }
  function houseStarter(h) {
    const text = [h.title, h.blurb, h.structure, h.heating, h.water, h.access, Array.isArray(h.works) ? h.works.join(" ") : ""].join(" ").toLowerCase();
    const pref = String(h.pref || "").toLowerCase();
    const seed = hashStr([h.id, h.pref, h.town, h.year, h.size, h.rooms].join("|"));
    const bit = n => (seed >>> n) & 1;
    const pick = (arr, shift) => arr[((seed >>> shift) >>> 0) % arr.length];
    const cold = /hokkaido|aomori|iwate|akita|yamagata|niigata|toyama|ishikawa|fukui|nagano|gifu/.test(pref);
    const snowy = (cold && /snow|stove|insulat|winter|irori|thatched|heat/.test(text)) || /deep-snow|snow country|snow-belt/.test(text);
    const tatami = /tatami|irori|hearth|shoji|engawa|tokonoma/.test(text);
    const machiya = /machiya|townhouse|lattice|port|samurai|street|merchant|plaster/.test(text);
    const kitchenCue = /kitchen|wood stove|stove/.test(text);
    let pool;
    if (snowy && kitchenCue) pool = ["snowkitchen", "snowkitchen", "kamiyama", "indigo"];
    else if (tatami) pool = ["hearth", "hearth", "tea", "kamiyama"];
    else if (machiya) pool = ["indigo", "indigo", "tea", "scandi"];
    else pool = ["kamiyama", "scandi", "indigo", "tea", "snowkitchen"];
    const setId = pick(pool, 0);
    const wallPools = {
      snowkitchen: ["warm", "chalk", "ochre", "tea", "sage"],
      hearth: ["clay", "warm", "sage", "ochre", "tea"],
      tea: ["sage", "warm", "tea", "ochre", "chalk"],
      indigo: ["ink", "slate", "charcoal", "clay", "warm"],
      scandi: ["chalk", "warm", "rose", "sage", "tea"],
      kamiyama: ["warm", "chalk", "sage", "clay", "ochre", "rose", "tea"]
    };
    const wall = pick(wallPools[setId] || wallPools.kamiyama, 3);
    let floor;
    if (setId === "hearth" || setId === "tea") floor = "tatami";
    else if (/bamboo/.test(text)) floor = "bamboo";
    else if (/earthen|doma|earth floor/.test(text)) floor = "doma";
    else if (/oak|flooring|floors renewed|floor renewed/.test(text)) floor = pick(["oak", "ash", "oak"], 6);
    else if (/cedar/.test(text) && bit(6)) floor = "cedar";
    else {
      const floorPools = {
        snowkitchen: ["cedar", "oak", "bamboo", "ash", "smoked"],
        indigo: ["smoked", "walnut", "charred", "oak"],
        scandi: ["oak", "ash", "bamboo", "cedar"],
        kamiyama: ["oak", "cedar", "bamboo", "ash", "smoked"]
      };
      floor = pick(floorPools[setId] || floorPools.kamiyama, 6);
    }
    let lightPool;
    const nature = /forest|mountain|moss|mist|rain|valley|satoyama|woodland/.test(pref + " " + text);
    if (snowy) lightPool = ["snow", "snow", "morning", "overcast", "bluehour"];
    else if (nature) lightPool = ["mist", "overcast", "morning", "golden"];
    else if (/coast|island|sea|beach|harbor|port/.test(pref + " " + text)) lightPool = ["morning", "snow", "golden", "overcast"];
    else if (/lantern|evening|dusk|hearth|irori/.test(text)) lightPool = ["golden", "evening", "bluehour", "morning"];
    else lightPool = ["morning", "golden", "overcast", "mist", "bluehour"];
    const light = pick(lightPool, 9);
    const trimPool = /thatched|timber frame|post-and-beam|dark beams|old beams|machiya|townhouse|samurai|cedar frame|timber walls|dark posts/.test(text) ? ["cedar", "dark", "dark", "cedar", "ebony"] : /plaster|white|island|coast|bamboo/.test(text) ? ["oak", "cedar", "oak", "dark"] : ["cedar", "oak", "dark"];
    const trim = pick(trimPool, 12);
    const awRoll = (seed >>> 14) % 5;
    const accentWall = awRoll <= 1 ? "none" : awRoll === 2 ? "both" : (bit(17) ? "back" : "left");
    const prefTint = { hokkaido: 0, aomori: 0, iwate: 0, akita: 0, yamagata: 0, niigata: 0, toyama: 0, nagano: 2, gifu: 2, ishikawa: 4, fukui: 4, kyoto: 5, nara: 5, wakayama: 5, okayama: 2, hiroshima: 2, yamaguchi: 3, tokushima: 1, kagawa: 1, ehime: 1, kochi: 1, fukuoka: 3, saga: 3, nagasaki: 4, kumamoto: 2, oita: 2, miyazaki: 1, kagoshima: 1, okinawa: 3 }[pref];
    const accent = ACCENTS[(prefTint != null ? prefTint + ((seed >>> 21) % 2) : ((seed >>> 21) % ACCENTS.length)) % ACCENTS.length].hex;
    let garden;
    if (/snow/.test(text) || snowy) garden = (seed % 4 === 0 && !/deep-snow|snow country|snow-belt/.test(text)) ? "spring" : "snow";
    else if (/plum|cherry|blossom|flower|azalea|garden|satoyama/.test(text)) garden = bit(22) ? "spring" : "autumn";
    else garden = pick(["autumn", "spring", "autumn"], 22);
    return { setId, wall, floor, light, trim, accentWall, accent, garden };
  }

  /* ---------- state ---------- */
  const state = { house: null, wall: "warm", floor: "oak", light: "morning", trim: "cedar", accentWall: "none", accent: ACCENTS[0].hex, garden: "autumn", items: [], preset: null, tab: "sets", selected: null };
  const history = [];
  const MAX_ITEMS = 20;
  const WALL_SLOTS = [
    { wall: "left", x: -3.69, z: 0.96, ry: Math.PI / 2, w: 0.98 },
    { wall: "left", x: -3.69, z: 1.99, ry: Math.PI / 2, w: 0.98 },
    { wall: "back", x: -2.91, z: -2.79, ry: 0, w: 1.0 },
    { wall: "back", x: 2.91, z: -2.79, ry: 0, w: 1.0 }
  ];

  /* ---------- runtime handles ---------- */
  let T, renderer, scene, camera, K, CAT = null;
  let sun, hemi, ambient, fillLight, bounceLight;
  let world = null;
  let itemsGroup = null, ring = null, place = null;
  let ray = null, floorPlane = null, hitPt = null;
  let uidSeq = 1, savedItems = null, applying = false, hadSavedDesign = false;
  let presetThumbs = {}, presetGenTried = false, presetGenScheduled = false, presetGenFailures = 0, interacting = false;
  let rawTex = {};
  let texturesReady = false;
  let ready = false;
  let LOW_POWER = false;
  let MAX_ANISO = 4;
  let lampBoost = 0.3;
  let toastTimer = 0;
  let saveTimer = 0;
  let lastDraw = 0;
  let needsRender = true;
  let bootStart = performance.now();
  let ambientFx = null, lightTween = null;
  const spawnAnims = [];
  function requestRender(updateShadows = true) {
    needsRender = true;
    if (updateShadows !== false && renderer && renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
  }

  const cam = { theta: 0.62, phi: 1.08, zoom: 1 };
  const camGoal = { theta: 0.62, phi: 1.08, zoom: 1 };
  const CAM_PRESETS = {
    corner: { theta: 0.56, phi: 1.06, zoom: 1 },
    front: { theta: 0.06, phi: 1.2, zoom: 1.02 },
    plan: { theta: 0.1, phi: 0.58, zoom: 0.92 },
    eye: { theta: 0.42, phi: 1.36, zoom: 0.66 }
  };
  const LIMITS = { thetaMin: -0.38, thetaMax: 1.32, phiMin: 0.54, phiMax: 1.43, zoomMin: 0.56, zoomMax: 1.9 };
  const camTarget = { x: 0.08, y: 0.96, z: -0.22 };
  const tmpTarget = { x: 0, y: 0, z: 0 };

  /* ---------- loader ---------- */
  let loadPct = 0;
  function setLoad(pct, note) {
    if (pct != null) {
      loadPct = Math.max(loadPct, clamp(Math.round(pct), 0, 100));
      const f = $("#ldFill"), p = $("#ldPct"), t = $("#ldTrack");
      if (f) f.style.width = loadPct + "%";
      if (p) p.textContent = loadPct + "%";
      if (t) t.setAttribute("aria-valuenow", String(loadPct));
    }
    if (note) { const n = $("#ldNote"); if (n) n.textContent = note; }
  }

  function showFail(message) {
    app.classList.add("is-failed");
    const f = $("#fail");
    if (f) f.hidden = false;
    if (message) { const p = $("#failText"); if (p) p.textContent = message; }
    docEl.classList.add("studio-ready");
  }
  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    window.clearTimeout(toastTimer);
    t.textContent = msg;
    t.hidden = false;
    toastTimer = window.setTimeout(() => { t.hidden = true; }, 2600);
  }

  /* ---------- texture loading ---------- */
  function loadImg(url) {
    return new Promise(resolve => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img.naturalWidth ? img : null);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  function loadTexSet(hiBase, fallbackBase, key, file) {
    return loadImg(`${hiBase}/${key}/${file}?v=20261217b`).then(img => img || loadImg(`${fallbackBase}/${key}/${file}`));
  }

  async function loadAllTextures() {
    const files = ["diffuse.webp", "normal.webp", "rough.webp"];
    let total = TEX_KEYS.length * 3, done = 0;
    const jobs = [];
    TEX_KEYS.forEach(key => {
      rawTex[key] = { key, diffuse: null, normal: null, rough: null, neutral: null, sizes: {} };
      files.forEach((file, idx) => {
        const field = idx === 0 ? "diffuse" : idx === 1 ? "normal" : "rough";
        jobs.push(loadTexSet("assets/textures-hi", "assets/textures-opt", key, file).then(img => {
          if (img) {
            rawTex[key][field] = img;
            rawTex[key].sizes[field] = [img.naturalWidth, img.naturalHeight];
          }
          done++;
          setLoad(8 + (done / total) * 62, "Loading materials");
        }));
      });
    });
    await Promise.all(jobs);
    texturesReady = true;
    try {
      Object.keys(NEUTRAL_KEYS).forEach(key => {
        const rec = rawTex[key];
        if (rec && rec.diffuse) rec.neutral = makeNeutralCanvas(rec.diffuse, NEUTRAL_KEYS[key][0], NEUTRAL_KEYS[key][1]);
      });
    } catch (e) { console.warn("Texture neutral pass skipped", e); }
  }

  function makeNeutralCanvas(img, target, contrast) {
    const sw = img.naturalWidth || 512, sh = img.naturalHeight || 512;
    const w = 512, h = Math.max(1, Math.round(512 * sh / sw));
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0, w, h);
    const id = g.getImageData(0, 0, w, h), d = id.data, lum = new Float32Array(w * h);
    let sum = 0;
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      lum[p] = l; sum += l;
    }
    const mean = sum / (w * h) || 0.7;
    for (let p = 0, i = 0; p < lum.length; p++, i += 4) {
      const v = clamp(target + (lum[p] - mean) * contrast, 0.2, 1);
      const b = Math.round(v * 255);
      d[i] = b; d[i + 1] = b; d[i + 2] = b; d[i + 3] = 255;
    }
    g.putImageData(id, 0, 0);
    return c;
  }

  /* ---------- material kit ---------- */
  function buildKit() {
    const templates = {};
    TEX_KEYS.forEach(key => {
      const r = rawTex[key];
      if (!r || !r.diffuse) return;
      const make = (img, srgb) => {
        if (!img) return null;
        const t = new T.Texture(img);
        if (srgb) t.encoding = T.sRGBEncoding;
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = MAX_ANISO;
        t.needsUpdate = true;
        return t;
      };
      templates[key] = {
        diffuse: make(r.diffuse, true),
        neutral: r.neutral ? make(r.neutral, true) : null,
        normal: make(r.normal, false),
        rough: make(r.rough, false)
      };
    });

    const cloneCache = new Map();
    function texClone(key, kind, opts) {
      const tpl = templates[key];
      if (!tpl) return null;
      const base = kind === "neutral" ? (tpl.neutral || tpl.diffuse) : tpl[kind];
      if (!base) return null;
      const repeat = opts.repeat || [1, 1];
      const rotation = opts.rotation || 0;
      const ck = key + "|" + kind + "|" + repeat[0] + "|" + repeat[1] + "|" + rotation.toFixed(3);
      if (cloneCache.has(ck)) return cloneCache.get(ck);
      const t = base.clone();
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.repeat.set(repeat[0], repeat[1]);
      if (rotation) { t.center.set(0.5, 0.5); t.rotation = rotation; }
      t.anisotropy = MAX_ANISO;
      t.needsUpdate = true;
      cloneCache.set(ck, t);
      return t;
    }

    function texFromCanvas(cv, opts = {}) {
      const t = new T.CanvasTexture(cv);
      if (opts.srgb !== false) t.encoding = T.sRGBEncoding;
      t.wrapS = t.wrapT = opts.wrap === false ? T.ClampToEdgeWrapping : T.RepeatWrapping;
      const rep = opts.repeat || [1, 1];
      t.repeat.set(rep[0], rep[1]);
      if (opts.rotation) { t.center.set(0.5, 0.5); t.rotation = opts.rotation; }
      t.anisotropy = MAX_ANISO;
      t.needsUpdate = true;
      return t;
    }

    K = {
      T,
      has: key => !!templates[key],
      texFor: texClone,
      makeCanvas(w, h, draw) {
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        draw(c.getContext("2d"), w, h);
        return c;
      },
      makeTex(w, h, draw, opts = {}) {
        return texFromCanvas(K.makeCanvas(w, h, draw), opts);
      },
      texFromCanvas,
      pbr(key, opts = {}) {
        const neutral = !!opts.neutral && !!NEUTRAL_KEYS[key];
        const map = texClone(key, neutral ? "neutral" : "diffuse", opts);
        const normalMap = texClone(key, "normal", opts);
        const roughnessMap = texClone(key, "rough", opts);
        const m = new T.MeshStandardMaterial({
          color: new T.Color(opts.color || "#ffffff"),
          roughness: opts.roughness ?? 0.8,
          metalness: opts.metalness ?? 0,
          map: map || null,
          normalMap: normalMap || null,
          roughnessMap: roughnessMap || null,
          emissive: new T.Color(opts.emissive || "#000000"),
          emissiveIntensity: opts.emissiveIntensity ?? 0,
          transparent: !!opts.transparent,
          opacity: opts.opacity ?? 1,
          side: opts.side === "double" ? T.DoubleSide : T.FrontSide,
          depthWrite: opts.depthWrite !== false
        });
        if (m.normalMap) {
          const ns = opts.normalScale ?? 0.55;
          m.normalScale.set(ns, ns);
        }
        if (opts.bumpMap) { m.bumpMap = opts.bumpMap; m.bumpScale = opts.bumpScale ?? 0.02; }
        if (opts.emissiveMap) m.emissiveMap = opts.emissiveMap;
        m.envMapIntensity = opts.envMapIntensity ?? 0.65;
        m.userData = { key, neutral };
        return m;
      },
      mat(opts = {}) {
        const m = new T.MeshStandardMaterial({
          color: new T.Color(opts.color || "#cccccc"),
          roughness: opts.roughness ?? 0.8,
          metalness: opts.metalness ?? 0,
          emissive: new T.Color(opts.emissive || "#000000"),
          emissiveIntensity: opts.emissiveIntensity ?? 0,
          transparent: !!opts.transparent,
          opacity: opts.opacity ?? 1,
          side: opts.side === "double" ? T.DoubleSide : T.FrontSide,
          depthWrite: opts.depthWrite !== false,
          flatShading: !!opts.flat,
          map: opts.map || null
        });
        m.envMapIntensity = opts.envMapIntensity ?? 0.6;
        return m;
      },
      basic(opts = {}) {
        return new T.MeshBasicMaterial({
          color: new T.Color(opts.color || "#ffffff"),
          map: opts.map || null,
          transparent: !!opts.transparent,
          opacity: opts.opacity ?? 1,
          side: opts.side === "double" ? T.DoubleSide : T.FrontSide,
          depthWrite: opts.depthWrite !== false,
          fog: opts.fog !== false
        });
      }
    };
  }

  /* ---------- small geometry helpers ---------- */
  function rng(seed) {
    let s = (seed || 7) >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, o = {}) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
    m.castShadow = o.cast !== false;
    m.receiveShadow = o.receive !== false;
    if (o.name) m.name = o.name;
    parent.add(m);
    return m;
  }
  function addBox(parent, w, h, d, mat, x, y, z, o = {}) {
    return addMesh(parent, new T.BoxGeometry(w, h, d), mat, x, y, z, o);
  }
  function addRbox(parent, w, h, d, r, mat, x, y, z, o = {}) {
    const geo = T.RoundedBoxGeometry
      ? new T.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.05, h / 2.05, d / 2.05))
      : new T.BoxGeometry(w, h, d);
    return addMesh(parent, geo, mat, x, y, z, o);
  }
  function addCyl(parent, rt, rb, h, seg, mat, x, y, z, o = {}) {
    return addMesh(parent, new T.CylinderGeometry(rt, rb, h, seg || 16), mat, x, y, z, o);
  }
  function addSphere(parent, r, mat, x, y, z, o = {}) {
    return addMesh(parent, new T.SphereGeometry(r, o.seg || 14, o.seg ? Math.max(6, Math.round(o.seg * 0.7)) : 10), mat, x, y, z, o);
  }
  function addTube(parent, mat, a, b, ra, rb, seg = 7) {
    const va = new T.Vector3(a[0], a[1], a[2]), vb = new T.Vector3(b[0], b[1], b[2]);
    const dir = vb.clone().sub(va), len = dir.length();
    const mesh = new T.Mesh(new T.CylinderGeometry(rb, ra, len, seg), mat);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function meshPlane(parent, w, h, mat, x, y, z, o = {}) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.receiveShadow = o.receive !== false;
    m.castShadow = !!o.cast;
    parent.add(m);
    return m;
  }

  /* ---------- custom canvas textures for the room and garden ---------- */
  function makeShojiTexture() {
    return K.makeTex(768, 1024, (g, w, h) => {
      g.scale(2, 2); w = 384; h = 512;
      const r = rng(118);
      g.fillStyle = "#f2ead8"; g.fillRect(0, 0, w, h);
      const glow = g.createLinearGradient(0, 0, 0, h);
      glow.addColorStop(0, "rgba(255,251,235,.55)"); glow.addColorStop(0.55, "rgba(255,246,226,.12)"); glow.addColorStop(1, "rgba(206,184,150,.16)");
      g.fillStyle = glow; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) {
        const x = r() * w, y = r() * h, rad = 30 + r() * 60;
        const rg = g.createRadialGradient(x, y, 0, x, y, rad);
        rg.addColorStop(0, r() > 0.5 ? "rgba(255,255,248,.12)" : "rgba(160,138,105,.07)"); rg.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      for (let i = 0; i < 380; i++) {
        g.strokeStyle = r() > 0.5 ? "rgba(150,128,98,.10)" : "rgba(255,255,250,.2)";
        g.lineWidth = 0.6;
        const x = r() * w, y = r() * h, len = 3 + r() * 8, a = r() * TAU;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
      }
      const bar = (x, y, bw, bh) => {
        g.fillStyle = "rgba(40,28,18,.34)"; g.fillRect(x + 2, y + 2.2, bw, bh);
        g.fillStyle = "#6a4e37"; g.fillRect(x, y, bw, bh);
        g.fillStyle = "rgba(255,232,196,.2)"; g.fillRect(x + 0.5, y + 0.5, bw - 1, Math.min(1.5, bh * 0.3));
      };
      const cols = 3, rows = 5, edge = 15;
      for (let i = 1; i < cols; i++) bar(Math.round(i * w / cols) - 3.5, edge, 7, h - edge * 2);
      for (let j = 1; j < rows; j++) bar(edge, Math.round(j * h / rows) - 3.5, w - edge * 2, 7);
      bar(0, 0, w, edge); bar(0, h - edge, w, edge); bar(0, 0, edge, h); bar(w - edge, 0, edge, h);
    }, { wrap: false });
  }

  function makeRakedCanvas() {
    return K.makeCanvas(1024, 768, (g, w, h) => {
      g.scale(2, 2); w = 512; h = 384;
      const r = rng(91);
      g.fillStyle = "#d8d0bd"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) {
        const x = r() * w, y = r() * h, rad = 30 + r() * 70;
        const rg = g.createRadialGradient(x, y, 0, x, y, rad);
        rg.addColorStop(0, r() > 0.5 ? "rgba(255,252,240,.16)" : "rgba(120,108,88,.10)"); rg.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      for (let y = 8; y < h + 8; y += 12) {
        for (let pass = 0; pass < 2; pass++) {
          g.strokeStyle = pass === 0 ? "rgba(255,252,242,.4)" : "rgba(116,105,86,.32)";
          g.lineWidth = pass === 0 ? 3.4 : 2;
          g.beginPath();
          for (let x = 0; x <= w; x += 6) {
            const yy = y + pass * 5.6 + Math.sin(x * 0.017 + y * 0.075) * 3.2 + Math.sin(x * 0.043 + pass) * 1.2;
            if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
          }
          g.stroke();
        }
      }
      for (let i = 0; i < 2000; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,248,.34)" : "rgba(96,88,74,.22)";
        g.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.1);
      }
    });
  }

  function makeFoliageTexture(palette, seed, count, spread) {
    return K.makeTex(512, 512, (g, w, h) => {
      g.scale(2, 2); w = 256; h = 256;
      const r = rng(seed);
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < count; i++) {
        const a = r() * TAU, rad = Math.pow(r(), 0.62) * spread;
        const x = w / 2 + Math.cos(a) * rad, y = h / 2 + Math.sin(a) * rad * 0.94;
        const len = 8 + r() * 12, wid = len * (0.34 + r() * 0.2);
        const col = palette[Math.floor(r() * palette.length)];
        g.save();
        g.translate(x, y);
        g.rotate(a + (r() - 0.5) * 2.2);
        g.globalAlpha = 0.82 + r() * 0.18;
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(-len, 0);
        g.quadraticCurveTo(0, -wid, len, 0);
        g.quadraticCurveTo(0, wid, -len, 0);
        g.fill();
        g.globalAlpha = 0.32;
        g.strokeStyle = r() > 0.5 ? "rgba(255,246,220,.55)" : "rgba(20,26,14,.55)";
        g.lineWidth = 1;
        g.beginPath(); g.moveTo(-len * 0.85, 0); g.lineTo(len * 0.85, 0); g.stroke();
        g.restore();
      }
    }, { wrap: false });
  }

  function makeLeafMaterial(palette, seed, count, spread) {
    const tex = makeFoliageTexture(palette, seed, count, spread);
    const m = new T.MeshStandardMaterial({
      map: tex, alphaTest: 0.36, transparent: false, side: T.DoubleSide,
      roughness: 0.86, metalness: 0, color: 0xffffff
    });
    m.envMapIntensity = 0.35;
    return m;
  }

  function addFoliageCards(parent, mat, points, seed, opts = {}) {
    const r = rng(seed);
    const cards = [];
    points.forEach(p => {
      const count = p.count || 2;
      for (let i = 0; i < count; i++) {
        const size = (p.size || 1.25) * (0.82 + r() * 0.36);
        const geo = new T.PlaneGeometry(size, size);
        const m = new T.Mesh(geo, mat);
        m.position.set(
          p.x + (r() - 0.5) * (p.spread || 0.55),
          p.y + (r() - 0.5) * (p.spread || 0.55) * 0.7,
          p.z + (r() - 0.5) * (p.spread || 0.55)
        );
        if (opts.face) m.rotation.set((r() - 0.5) * 0.22, (r() - 0.5) * 0.7, (r() - 0.5) * 0.16);
        else m.rotation.set((r() - 0.5) * 0.7, r() * TAU, (r() - 0.5) * 0.55);
        m.castShadow = opts.cast !== false;
        m.receiveShadow = false;
        parent.add(m);
        cards.push(m);
      }
    });
    return cards;
  }

  /* ---------- scene lights and backdrop ---------- */
  const backdropCache = new Map();
  function makeBackdrop(L) {
    if (backdropCache.has(L.id)) return backdropCache.get(L.id);
    const cv = K.makeCanvas(1600, 1000, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, L.bg[0]); gr.addColorStop(0.52, L.bg[1]); gr.addColorStop(1, L.bg[2]);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const rg = g.createRadialGradient(w * 0.3, h * 0.38, 10, w * 0.3, h * 0.38, w * 0.62);
      rg.addColorStop(0, L.sunGlow); rg.addColorStop(0.5, L.sunGlow.replace(/[\d.]+\)$/, "0.1)")); rg.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
      const vg = g.createRadialGradient(w * 0.55, h * 0.46, w * 0.25, w * 0.55, h * 0.46, w * 0.82);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(12,10,8,.58)");
      g.fillStyle = vg; g.fillRect(0, 0, w, h);
    });
    const tex = K.texFromCanvas(cv, { wrap: false });
    backdropCache.set(L.id, tex);
    return tex;
  }

  function buildLights() {
    hemi = new T.HemisphereLight("#dcecff", "#8b7762", 0.66);
    scene.add(hemi);
    ambient = new T.AmbientLight("#c9dcf2", 0.14);
    scene.add(ambient);

    sun = new T.DirectionalLight("#fff0d8", 2.35);
    sun.position.set(-6.2, 8.4, -8.4);
    sun.target.position.set(1.3, 0, 1.2);
    scene.add(sun.target);
    scene.add(sun);
    sun.castShadow = true;
    const size = LOW_POWER ? 1024 : 2048;
    sun.shadow.mapSize.set(size, size);
    sun.shadow.camera.left = -9.5;
    sun.shadow.camera.right = 9.5;
    sun.shadow.camera.top = 9.5;
    sun.shadow.camera.bottom = -9.5;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 36;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.022;

    fillLight = new T.PointLight("#ffe8cc", 0.52, 13, 1.6);
    fillLight.position.set(0.4, 2.15, 0.25);
    scene.add(fillLight);

    bounceLight = new T.PointLight("#ffd9b0", 0.3, 9, 1.8);
    bounceLight.position.set(2.4, 1.25, 2.3);
    scene.add(bounceLight);
  }

  /* ---------- room shell ---------- */
  function buildShell() {
    const shell = new T.Group();
    shell.name = "room-shell";
    scene.add(shell);
    world.shell = shell;
    world.walls = [];

    const timber = K.pbr("wood", { color: "#94745a", repeat: [2, 1.4], roughness: 0.68, normalScale: 0.55, envMapIntensity: 0.45 });
    const timberDark = K.pbr("wood", { color: "#5c4636", repeat: [2, 1.4], roughness: 0.64, normalScale: 0.55, envMapIntensity: 0.5 });
    const plinthMat = K.pbr("wood", { color: "#4d3d31", repeat: [4, 1], roughness: 0.72, normalScale: 0.5, envMapIntensity: 0.35 });
    const floorPlaceholder = K.pbr("wood", { color: "#f2ddc0", repeat: [3.2, 2.4], roughness: 0.5, normalScale: 0.5, envMapIntensity: 0.7 });
    world.timber = timber; world.timberDark = timberDark; world.plinthMat = plinthMat;

    /* diorama plinth and floor */
    addBox(shell, 7.72, 0.22, 5.92, plinthMat, 0, -0.25, 0, { cast: false });
    world.floorMesh = addBox(shell, ROOM.W, 0.14, ROOM.D, floorPlaceholder, 0, -0.07, 0, { cast: false, receive: true, name: "floor" });

    /* walls: back wall has a large garden window, left wall stays whole */
    const wallSpecs = [
      [1.5, ROOM.H, 0.16, -2.95, ROOM.H / 2, -2.88],
      [1.5, ROOM.H, 0.16, 2.95, ROOM.H / 2, -2.88],
      [4.4, 0.26, 0.16, 0, 0.13, -2.88],
      [4.4, 0.47, 0.16, 0, 2.615, -2.88],
      [0.16, ROOM.H, 5.6, -3.78, ROOM.H / 2, 0]
    ];
    wallSpecs.forEach(spec => {
      const m = addBox(shell, spec[0], spec[1], spec[2], floorPlaceholder, spec[3], spec[4], spec[5], { name: "wall" });
      world.walls.push(m);
    });

    /* invisible shadow ceiling makes sunlight enter only through the window */
    const shadowCeil = new T.Mesh(
      new T.BoxGeometry(7.84, 0.14, 6.24),
      new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false })
    );
    shadowCeil.position.set(0, 2.95, 0);
    shadowCeil.castShadow = true;
    shadowCeil.receiveShadow = false;
    shadowCeil.raycast = function () {};
    shell.add(shadowCeil);

    /* top caps and exposed beams */
    addBox(shell, 7.76, 0.09, 0.22, timberDark, 0, 2.895, -2.86, { cast: false });
    addBox(shell, 0.22, 0.09, 5.66, timberDark, -3.78, 2.895, 0, { cast: false });
    addBox(shell, 7.44, 0.16, 0.13, timber, 0, 2.77, -2.71);
    addBox(shell, 0.12, 0.16, 5.52, timber, -3.63, 2.77, 0);
    addBox(shell, 4.58, 0.13, 0.16, timber, 0, 2.4, -2.74);

    /* timber posts */
    addBox(shell, 0.15, 2.74, 0.15, timber, -3.63, 1.37, -2.72);
    addBox(shell, 0.15, 2.74, 0.15, timber, 3.63, 1.37, -2.72);
    addBox(shell, 0.15, 2.74, 0.15, timber, -3.63, 1.37, 2.72);
    addBox(shell, 0.14, 2.28, 0.18, timber, -2.2, 1.34, -2.72);
    addBox(shell, 0.14, 2.28, 0.18, timber, 2.2, 1.34, -2.72);
    addBox(shell, 0.12, 2.74, 0.12, timber, -3.64, 1.37, -2.3);
    addBox(shell, 0.12, 2.74, 0.12, timber, -3.64, 1.37, 0.12);

    /* window frame, mullions and glass */
    addBox(shell, 4.48, 0.09, 0.13, timberDark, 0, 2.32, -2.77);
    addBox(shell, 4.48, 0.08, 0.2, timberDark, 0, 0.3, -2.75);
    [-2.2, 2.2].forEach(x => addBox(shell, 0.09, 2.04, 0.13, timberDark, x, 1.31, -2.77));
    [-1.1, 0, 1.1].forEach(x => addBox(shell, 0.045, 2.0, 0.07, timberDark, x, 1.31, -2.8));
    addBox(shell, 4.34, 0.04, 0.07, timberDark, 0, 2.12, -2.8);

    world.glassMat = new T.MeshStandardMaterial({
      color: new T.Color("#dcecf7"), roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.13,
      depthWrite: false, side: T.DoubleSide, envMapIntensity: 1.25
    });
    meshPlane(shell, 4.3, 2.02, world.glassMat, 0, 1.31, -2.84, { receive: false });

    /* interior window ledge in wood */
    const deckMat = K.pbr("plank", { color: "#e2c19d", repeat: [5, 1.1], roughness: 0.72, normalScale: 0.5, envMapIntensity: 0.45 });
    world.deckMat = deckMat;
    addBox(shell, 4.5, 0.055, 0.28, deckMat, 0, 0.305, -2.62);

    /* skirting boards */
    addBox(shell, 1.5, 0.11, 0.035, timberDark, -2.95, 0.055, -2.785, { cast: false });
    addBox(shell, 1.5, 0.11, 0.035, timberDark, 2.95, 0.055, -2.785, { cast: false });
    addBox(shell, 0.035, 0.11, 5.5, timberDark, -3.622, 0.055, 0, { cast: false });

    /* shoji screens on the back half of the left wall */
    const shojiTex = makeShojiTexture();
    world.shojiMat = new T.MeshStandardMaterial({
      map: shojiTex, emissive: new T.Color("#ffd9a3"), emissiveMap: shojiTex, emissiveIntensity: 0.55,
      roughness: 0.9, metalness: 0, side: T.DoubleSide
    });
    world.shojiMat.envMapIntensity = 0.25;
    meshPlane(shell, 1.1, 1.94, world.shojiMat, -3.615, 1.25, -1.62, { ry: Math.PI / 2 });
    meshPlane(shell, 1.1, 1.94, world.shojiMat, -3.6, 1.25, -0.5, { ry: Math.PI / 2 });
    addBox(shell, 0.07, 0.06, 2.3, timberDark, -3.595, 0.25, -1.06);
    addBox(shell, 0.07, 0.06, 2.3, timberDark, -3.595, 2.26, -1.06);
    addBox(shell, 0.08, 2.08, 0.08, timberDark, -3.6, 1.25, -2.2);
    addBox(shell, 0.08, 2.08, 0.08, timberDark, -3.6, 1.25, 0.08);

    /* corner floor trim for a clean cutaway edge */
    addBox(shell, 0.1, 0.05, 5.64, timberDark, 3.66, 0.025, 0, { cast: false });
    addBox(shell, 7.46, 0.05, 0.1, timberDark, 0, 0.025, 2.76, { cast: false });
  }

  /* ---------- garden, deck and backdrop outside the window ---------- */
  function buildGarden(themeId) {
    const G = GARDEN_THEMES[themeId] || GARDEN_THEMES.autumn;
    const garden = new T.Group();
    garden.name = "garden";
    scene.add(garden);
    world.garden = garden;

    /* garden slab, lawn and engawa deck */
    const baseMat = K.pbr("stone", { color: "#8d8375", repeat: [4, 2.2], roughness: 0.92, normalScale: 0.55, envMapIntensity: 0.3 });
    const grassMat = K.pbr("grass", { color: G.grass, repeat: [5.5, 2.6], roughness: 0.98, normalScale: 0.5, envMapIntensity: 0.25 });
    addBox(garden, 14.2, 0.26, 6.1, baseMat, 0, -0.31, -6.92, { receive: true });
    meshPlane(garden, 14.2, 6.1, grassMat, 0, -0.176, -6.92, { rx: -Math.PI / 2 });
    addBox(garden, 7.6, 0.1, 1.0, world.deckMat, 0, -0.07, -3.43, { receive: true });
    addBox(garden, 7.6, 0.08, 0.08, world.timberDark, 0, -0.1, -3.93, { cast: false });
    [-3.5, 3.5].forEach(x => addBox(garden, 0.16, 0.14, 0.9, world.timberDark, x, -0.21, -3.45, { cast: false }));

    /* raked gravel bed with stone border and stepping stones */
    const rakedCanvas = makeRakedCanvas();
    const gravelMap = K.texFromCanvas(rakedCanvas, { repeat: [1, 1] });
    const gravelBump = K.texFromCanvas(rakedCanvas, { srgb: false, repeat: [1, 1] });
    const gravelMat = new T.MeshStandardMaterial({ map: gravelMap, bumpMap: gravelBump, bumpScale: 0.025, roughness: 0.96, metalness: 0, envMapIntensity: 0.22 });
    meshPlane(garden, 4.8, 3.3, gravelMat, -0.15, -0.166, -6.12, { rx: -Math.PI / 2 });

    const borderMat = K.pbr("stone", { color: "#a39a8c", repeat: [2, 1], roughness: 0.9, normalScale: 0.65, envMapIntensity: 0.3 });
    addBox(garden, 5.05, 0.06, 0.14, borderMat, -0.15, -0.15, -4.43);
    addBox(garden, 5.05, 0.06, 0.14, borderMat, -0.15, -0.15, -7.81);
    addBox(garden, 0.14, 0.06, 3.38, borderMat, -2.62, -0.15, -6.12);
    addBox(garden, 0.14, 0.06, 3.38, borderMat, 2.32, -0.15, -6.12);

    const stepMat = K.pbr("stone", { color: "#9a9890", repeat: [1, 1], roughness: 0.84, normalScale: 0.7, envMapIntensity: 0.35 });
    [
      [0.12, -0.137, -4.23, 0.82, 0.075, 0.54, 0.1],
      [-0.2, -0.135, -4.98, 0.74, 0.075, 0.5, -0.18],
      [0.42, -0.134, -5.62, 0.7, 0.075, 0.48, 0.22]
    ].forEach(s => addRbox(garden, s[3], s[4], s[5], 0.05, stepMat, s[0], s[1], s[2], { ry: s[6] }));

    /* moss cushions */
    const mossMat = K.pbr("moss", { color: G.moss, repeat: [1.5, 1.5], roughness: 1, normalScale: 0.6, envMapIntensity: 0.2 });
    [[-3.15, -0.14, -7.2, 0.85], [2.9, -0.14, -4.85, 0.72], [-3.05, -0.14, -4.75, 0.62], [3.05, -0.14, -7.35, 0.8]].forEach(m => {
      addSphere(garden, m[3], mossMat, m[0], m[1], m[2], { sx: 1.35, sy: 0.2, sz: 1.0, seg: 14, cast: false });
    });

    /* Japanese maple leaning into the window view */
    const barkMat = K.pbr("plank", { color: "#9c8b7b", repeat: [1, 1], roughness: 0.92, normalScale: 0.6, envMapIntensity: 0.25 });
    const mapleLeaf = makeLeafMaterial(G.maple, 41, 165, 104);
    addTube(garden, barkMat, [-4.35, -0.17, -5.92], [-3.95, 0.72, -5.86], 0.17, 0.125, 8);
    addTube(garden, barkMat, [-3.95, 0.72, -5.86], [-3.42, 1.34, -5.72], 0.125, 0.085, 8);
    addTube(garden, barkMat, [-3.42, 1.34, -5.72], [-2.96, 1.74, -5.62], 0.085, 0.055, 7);
    addTube(garden, barkMat, [-3.42, 1.34, -5.72], [-2.52, 1.82, -5.48], 0.062, 0.028, 6);
    addTube(garden, barkMat, [-3.42, 1.34, -5.72], [-3.25, 1.95, -6.14], 0.058, 0.028, 6);
    addTube(garden, barkMat, [-2.96, 1.74, -5.62], [-2.16, 1.9, -5.9], 0.048, 0.025, 6);
    addTube(garden, barkMat, [-3.35, 1.3, -5.74], [-3.92, 1.86, -5.4], 0.05, 0.025, 6);
    addFoliageCards(garden, mapleLeaf, [
      { x: -2.52, y: 1.82, z: -5.48, size: 1.35, spread: 0.75, count: 3 },
      { x: -2.25, y: 1.86, z: -5.86, size: 1.25, spread: 0.65, count: 3 },
      { x: -3.18, y: 1.98, z: -6.04, size: 1.3, spread: 0.7, count: 3 },
      { x: -3.88, y: 1.86, z: -5.42, size: 1.3, spread: 0.6, count: 2 },
      { x: -3.02, y: 2.08, z: -5.68, size: 1.25, spread: 0.6, count: 2 },
      { x: -2.72, y: 1.62, z: -5.74, size: 1.05, spread: 0.5, count: 2 }
    ], 53);

    /* bamboo grove on the right edge of the window */
    const bambooMat = K.pbr("bamboo", { color: "#c7c08e", repeat: [1, 3], roughness: 0.6, normalScale: 0.35, envMapIntensity: 0.5 });
    const bambooNode = K.mat({ color: "#6f744a", roughness: 0.75 });
    const bambooLeaf = makeLeafMaterial(G.bamboo, 67, 120, 100);
    [[3.18, -6.25, 3.4, 0.02], [3.55, -6.55, 3.9, -0.03], [3.86, -6.18, 3.2, 0.04], [3.35, -6.85, 4.15, -0.02], [4.15, -6.75, 3.6, 0.03]].forEach(b => {
      const bx = b[0], bz = b[1], bh = b[2], lean = b[3];
      addCyl(garden, 0.05, 0.062, bh, 8, bambooMat, bx, -0.17 + bh / 2, bz, { rz: lean });
      for (let k = 1; k < 4; k++) {
        addCyl(garden, 0.068, 0.068, 0.025, 8, bambooNode, bx + lean * (k * 0.8), -0.17 + bh * (k / 4), bz, { rz: lean, cast: false });
      }
    });
    addFoliageCards(garden, bambooLeaf, [
      { x: 3.1, y: 2.15, z: -6.2, size: 1.2, spread: 0.7, count: 3 },
      { x: 3.62, y: 2.42, z: -6.45, size: 1.3, spread: 0.7, count: 3 },
      { x: 3.36, y: 1.68, z: -6.55, size: 1.1, spread: 0.6, count: 2 },
      { x: 3.95, y: 2.05, z: -6.3, size: 1.25, spread: 0.65, count: 2 }
    ], 79);

    /* stone lantern beside the gravel */
    const lantern = new T.Group();
    lantern.position.set(1.32, -0.16, -5.02);
    garden.add(lantern);
    const stoneMat = K.pbr("stone", { color: "#a8a59c", repeat: [1, 1], roughness: 0.86, normalScale: 0.7, envMapIntensity: 0.3 });
    addCyl(lantern, 0.36, 0.42, 0.12, 6, stoneMat, 0, 0.06, 0);
    addCyl(lantern, 0.24, 0.31, 0.1, 6, stoneMat, 0, 0.17, 0);
    addCyl(lantern, 0.1, 0.13, 0.62, 8, stoneMat, 0, 0.53, 0);
    addCyl(lantern, 0.3, 0.23, 0.1, 6, stoneMat, 0, 0.89, 0);
    [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]].forEach(p => addBox(lantern, 0.035, 0.3, 0.035, stoneMat, p[0], 1.08, p[1]));
    world.lanternGlowMat = new T.MeshStandardMaterial({ color: "#f4e3c2", emissive: new T.Color("#ffbf70"), emissiveIntensity: 0.45, roughness: 0.85, metalness: 0 });
    addBox(lantern, 0.19, 0.24, 0.016, world.lanternGlowMat, 0, 1.08, 0.1, { cast: false });
    addBox(lantern, 0.19, 0.24, 0.016, world.lanternGlowMat, 0, 1.08, -0.1, { cast: false });
    addBox(lantern, 0.016, 0.24, 0.19, world.lanternGlowMat, 0.1, 1.08, 0, { cast: false });
    addBox(lantern, 0.016, 0.24, 0.19, world.lanternGlowMat, -0.1, 1.08, 0, { cast: false });
    const roofGeo = new T.CylinderGeometry(0.045, 0.43, 0.25, 4);
    const roof = addMesh(lantern, roofGeo, stoneMat, 0, 1.34, 0, { ry: Math.PI / 4 });
    roof.scale.set(1, 1, 1);
    addSphere(lantern, 0.065, stoneMat, 0, 1.52, 0, { seg: 10 });

    /* fence and hedge at the back of the garden */
    const fenceMat = K.pbr("bamboo", { color: "#d1b58d", repeat: [1, 2], roughness: 0.68, normalScale: 0.35, envMapIntensity: 0.4 });
    for (let i = 0; i < 27; i++) {
      const x = -6.8 + i * 0.52;
      addCyl(garden, 0.032, 0.036, 1.5, 6, fenceMat, x, 0.59, -9.38, { cast: false });
    }
    addCyl(garden, 0.045, 0.045, 13.9, 7, K.mat({ color: "#7d684e", roughness: 0.8 }), 0, 1.2, -9.33, { rz: Math.PI / 2, cast: false });
    addCyl(garden, 0.04, 0.04, 13.9, 7, K.mat({ color: "#7d684e", roughness: 0.8 }), 0, 0.42, -9.33, { rz: Math.PI / 2, cast: false });
    const hedgeLeaf = makeLeafMaterial(G.hedge, 97, 190, 108);
    addBox(garden, 14.2, 0.9, 0.35, K.mat({ color: "#233d2e", roughness: 1 }), 0, 0.22, -10.45, { cast: false });
    const hedgePoints = [];
    for (let i = 0; i < 15; i++) {
      hedgePoints.push({ x: -6.4 + i * 0.92, y: 0.95 + (i % 3) * 0.1, z: -10.3 - (i % 2) * 0.12, size: 1.75, spread: 0.85, count: 2 });
      if (i % 2 === 0) hedgePoints.push({ x: -5.9 + i * 0.92, y: 1.28, z: -10.38, size: 1.55, spread: 0.7, count: 1 });
    }
    addFoliageCards(garden, hedgeLeaf, hedgePoints, 101, { face: true, cast: false });
    world.gardenTheme = GARDEN_THEMES[themeId] ? themeId : "autumn";
  }

  function buildWorld() {
    buildLights();
    world = { walls: [], lampEntries: [], gardenGlow: [] };
    buildShell();
    applyTrim(state.trim, { save: false });
    buildGarden(state.garden);
    itemsGroup = new T.Group();
    itemsGroup.name = "items";
    scene.add(itemsGroup);
    applyWall(state.wall, { save: false });
    applyFloor(state.floor, { save: false });
    applyLight(state.light, { save: false });
  }

  /* ---------- apply room finishes and lighting ---------- */
  function updateChipText() {
    const w = WALLS.find(x => x.id === state.wall) || WALLS[0];
    const f = FLOORS.find(x => x.id === state.floor) || FLOORS[0];
    const l = LIGHTS.find(x => x.id === state.light) || LIGHTS[0];
    const chip = $("#roomChipText");
    if (chip) {
      chip.innerHTML = `<span class="st-chip-part"><span class="st-chip-label">Walls:</span> <span class="st-chip-value">${esc(w.name)}</span></span> <span class="st-chip-sep" aria-hidden="true">·</span> <span class="st-chip-part"><span class="st-chip-label">Floor:</span> <span class="st-chip-value">${esc(f.name)}</span></span> <span class="st-chip-sep" aria-hidden="true">·</span> <span class="st-chip-part"><span class="st-chip-label">Light:</span> <span class="st-chip-value">${esc(l.name)}</span></span>`;
    }
    stage.dataset.activeWall = state.wall; stage.dataset.activeFloor = state.floor; stage.dataset.activeLight = state.light;
  }

  function syncRoomControls() {
    if (panelBody) {
      $$("[data-wall]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.wall === state.wall)));
      $$("[data-floor]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.floor === state.floor)));
      $$("[data-light]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.light === state.light)));
      $$("[data-trim]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.trim === state.trim)));
      $$("[data-accent-wall]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.accentWall === state.accentWall)));
      $$("[data-accent]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.accent === state.accent)));
      $$("[data-garden]", panelBody).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.garden === state.garden)));
    }
    const wall = WALLS.find(x => x.id === state.wall) || WALLS[0];
    const floor = FLOORS.find(x => x.id === state.floor) || FLOORS[0];
    const light = LIGHTS.find(x => x.id === state.light) || LIGHTS[0];
    const trim = TRIMS.find(x => x.id === state.trim) || TRIMS[0];
    const aw = ACCENT_WALLS.find(x => x.id === state.accentWall) || ACCENT_WALLS[0];
    const ac = ACCENTS.find(x => x.hex === state.accent) || ACCENTS[0];
    const garden = GARDENS.find(x => x.id === state.garden) || GARDENS[0];
    const wv = $("#wallValue"), fv = $("#floorValue"), lv = $("#lightValue"), tv = $("#trimValue"), av = $("#accentValue"), gv = $("#gardenValue");
    if (wv) wv.textContent = wall.name;
    if (fv) fv.textContent = floor.name;
    if (lv) lv.textContent = light.name;
    if (tv) tv.textContent = trim.name;
    if (av) av.textContent = state.accentWall === "none" ? "No accent wall" : aw.name + " · " + ac.name;
    if (gv) gv.textContent = garden.name;
    updateChipText();
  }

  function makeWallMat(hex) {
    return K.pbr("plaster", { color: hex, repeat: [2.1, 1.35], neutral: true, roughness: 0.94, normalScale: 0.26, envMapIntensity: 0.32 });
  }
  function refreshWallMaterials() {
    if (!world || !world.walls) return;
    const back = state.accentWall === "back" || state.accentWall === "both";
    const left = state.accentWall === "left" || state.accentWall === "both";
    world.walls.forEach((m, i) => {
      const acc = (i <= 3 && back) || (i === 4 && left);
      m.material = acc && world.accentMat ? world.accentMat : world.wallMat;
    });
  }

  function applyWall(id, opts = {}) {
    const W = WALLS.find(w => w.id === id) || WALLS[0];
    if (!world) { state.wall = W.id; return; }
    const mat = makeWallMat(W.hex);
    const oldWall = world.wallMat;
    world.wallMat = mat;
    if (!world.accentMat) world.accentMat = makeWallMat(state.accent);
    refreshWallMaterials();
    if (oldWall && oldWall !== mat) oldWall.dispose();
    state.wall = W.id;
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    updateChipText();
    requestRender();
  }

  function applyTrim(id, opts = {}) {
    const TR = TRIMS.find(t => t.id === id) || TRIMS[0];
    state.trim = TR.id;
    if (world) {
      if (world.timber) world.timber.color.set(TR.timber);
      if (world.timberDark) world.timberDark.color.set(TR.dark);
      if (world.plinthMat) world.plinthMat.color.set(TR.plinth);
    }
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    updateChipText();
    requestRender();
  }

  function applyAccentWall(id, opts = {}) {
    const AW = ACCENT_WALLS.find(a => a.id === id) || ACCENT_WALLS[0];
    state.accentWall = AW.id;
    if (world) {
      if (!world.accentMat) world.accentMat = makeWallMat(state.accent);
      refreshWallMaterials();
    }
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    requestRender();
  }

  function applyAccentColor(hex, opts = {}) {
    const A = ACCENTS.find(a => a.hex.toLowerCase() === String(hex || "").toLowerCase()) || ACCENTS[0];
    state.accent = A.hex;
    if (world) {
      const mat = makeWallMat(A.hex);
      const old = world.accentMat;
      world.accentMat = mat;
      refreshWallMaterials();
      if (old && old !== mat) old.dispose();
    }
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    requestRender();
  }

  function applyGarden(id, opts = {}) {
    const G = GARDENS.find(g => g.id === id) || GARDENS[0];
    const changed = state.garden !== G.id;
    state.garden = G.id;
    if (world && world.garden && (changed || world.gardenTheme !== G.id)) {
      const old = world.garden;
      scene.remove(old);
      old.traverse(o => { if (o.geometry) { try { o.geometry.dispose(); } catch (e) { /* ignore */ } } });
      world.garden = null;
      buildGarden(G.id);
      const L = LIGHTS.find(l => l.id === state.light) || LIGHTS[0];
      if (world.lanternGlowMat) world.lanternGlowMat.emissiveIntensity = 0.25 + L.lamp * 0.55;
    }
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    updateChipText();
    requestRender();
  }

  function applyFloor(id, opts = {}) {
    const F = FLOORS.find(f => f.id === id) || FLOORS[0];
    if (!world) { state.floor = F.id; return; }
    const mat = K.pbr(F.key, {
      color: F.color, repeat: F.repeat, rotation: F.rotation || 0, roughness: F.roughness,
      normalScale: F.normalScale, envMapIntensity: 0.72
    });
    const old = world.floorMesh.material;
    world.floorMesh.material = mat;
    if (old && old !== mat && old.dispose) old.dispose();
    world.floorMat = mat;
    state.floor = F.id;
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    updateChipText();
    requestRender();
  }

  function applyLight(id, opts = {}) {
    const L = LIGHTS.find(l => l.id === id) || LIGHTS[0];
    state.light = L.id;
    lampBoost = L.lamp;
    if (!world) { updateChipText(); return; }
    sun.color.set(L.sun.color);
    sun.position.set(L.sun.pos[0], L.sun.pos[1], L.sun.pos[2]);
    sun.target.position.set(L.sun.target[0], L.sun.target[1], L.sun.target[2]);
    sun.target.updateMatrixWorld();
    hemi.color.set(L.hemi.sky); hemi.groundColor.set(L.hemi.ground);
    ambient.color.set(L.ambient.color);
    fillLight.color.set(L.fill.color);
    if (scene) scene.background = makeBackdrop(L);
    const toShoji = L.shoji;
    const toLantern = 0.25 + L.lamp * 0.55;
    const lamps = world.lampEntries.map(entry => {
      const li = entry.base * Math.max(0.04, L.lamp);
      const em = entry.emissive * (L.lamp > 1 ? 1.12 : Math.max(0.22, L.lamp));
      entry.fxLight = li;
      entry.fxEmissive = em;
      return { entry, light: li, emissive: em };
    });
    const animate = ready && !applying && !REDUCE_MOTION;
    if (animate) {
      const curShoji = world.shojiMat ? world.shojiMat.emissiveIntensity : toShoji;
      const curLantern = world.lanternGlowMat ? world.lanternGlowMat.emissiveIntensity : toLantern;
      lightTween = {
        start: performance.now(), dur: 350,
        from: {
          sun: sun.intensity, hemi: hemi.intensity, ambient: ambient.intensity,
          fill: fillLight.intensity, bounce: bounceLight.intensity,
          exposure: renderer.toneMappingExposure, shoji: curShoji, lantern: curLantern
        },
        to: { sun: L.sun.intensity, hemi: L.hemi.intensity, ambient: L.ambient.intensity, fill: L.fill.intensity, bounce: L.bounce, exposure: L.exposure, shoji: toShoji, lantern: toLantern },
        lamps: lamps.map(l => ({
          entry: l.entry, light: l.light, emissive: l.emissive,
          fromLight: l.entry.light.intensity,
          fromEmissive: (l.entry.mats[0] && typeof l.entry.mats[0].emissiveIntensity === "number") ? l.entry.mats[0].emissiveIntensity : l.emissive
        }))
      };
    } else {
      lightTween = null;
      sun.intensity = L.sun.intensity;
      hemi.intensity = L.hemi.intensity;
      ambient.intensity = L.ambient.intensity;
      fillLight.intensity = L.fill.intensity;
      bounceLight.intensity = L.bounce;
      renderer.toneMappingExposure = L.exposure;
      if (world.shojiMat) world.shojiMat.emissiveIntensity = toShoji;
      if (world.lanternGlowMat) world.lanternGlowMat.emissiveIntensity = toLantern;
      lamps.forEach(({ entry, light, emissive }) => {
        entry.light.intensity = light;
        entry.mats.forEach(m => { m.emissiveIntensity = emissive; });
      });
    }
    if (opts.save !== false) persist();
    if (ready) syncRoomControls();
    updateChipText();
    requestRender();
  }

  /* ---------- catalog panel rendering ---------- */
  function setTab(tab) {
    if (!TAB_META[tab]) tab = "sets";
    state.tab = tab;
    $$("#tabs [role=tab]").forEach(b => {
      const on = b.dataset.tab === tab;
      b.setAttribute("aria-selected", String(on));
      b.setAttribute("tabindex", on ? "0" : "-1");
    });
    const title = $("#panelTitle"); if (title) title.textContent = TAB_META[tab].title;
    if (panelBody) panelBody.setAttribute("aria-labelledby", "tab-" + tab);
    renderPanel();
  }

  function renderPanel() {
    if (!panelBody) return;
    if (state.tab === "room") { renderRoomPanel(); return; }
    if (state.tab === "sets") { renderSetsPanel(); return; }
    renderCatalogTab();
  }

  function itemCardHTML(def) {
    const url = CAT && CAT.thumbs[def.id];
    return `<button type="button" class="st-card" data-add="${esc(def.id)}" aria-pressed="false" title="Add ${esc(def.name)}">
      <span class="st-thumb ${url ? "" : "is-empty"}" data-thumb-slot="${esc(def.id)}"><img alt="" ${url ? `src="${url}"` : "hidden"}></span>
      <span class="st-card-body"><span class="st-card-text"><span class="st-card-name">${esc(def.name)}</span><span class="st-card-sub">${esc(def.sub)}</span></span><span class="st-card-plus" aria-hidden="true">+</span></span>
    </button>`;
  }

  function renderCatalogTab() {
    if (!panelBody) return;
    if (!CAT) { panelBody.innerHTML = `<div class="st-empty">The catalog could not load. Reload the studio to try again.</div>`; return; }
    const groups = CAT.groups[state.tab] || [];
    panelBody.innerHTML = groups.map(g => `<div class="st-group"><div class="st-group-head"><span>${esc(g.label)}</span><b>${g.items.length} pieces</b></div><div class="st-cards">${g.items.map(itemCardHTML).join("")}</div></div>`).join("");
    fillThumbs();
  }

  function fillThumbs() {
    if (!CAT || !panelBody) return;
    $$("[data-thumb-slot]", panelBody).forEach(slot => {
      const url = CAT.thumbs[slot.dataset.thumbSlot];
      const img = slot.querySelector("img");
      if (!url) return;
      slot.classList.remove("is-empty", "is-noimg");
      if (img) { if (img.getAttribute("src") !== url) img.src = url; img.hidden = false; }
    });
  }

  function onThumbReady(id, url) {
    if (!presetGenTried) maybeGeneratePresets();
    if (!panelBody || !url) return;
    const slot = panelBody.querySelector(`[data-thumb-slot="${id}"]`);
    if (!slot) return;
    const img = slot.querySelector("img");
    slot.classList.remove("is-empty");
    if (img) { img.src = url; img.hidden = false; }
  }

  /* ---------- preset sets: cards, previews, apply, surprise and export ---------- */
  function presetFallbackHTML(set, hidden) {
    return `<span class="st-preset-fallback" aria-hidden="true"${hidden ? " hidden" : ""}><span class="st-preset-plan"></span><span class="st-preset-swatches">${set.dots.map(c => `<i style="background:${esc(c)}"></i>`).join("")}</span></span>`;
  }

  function presetCardHTML(set) {
    const url = presetThumbs[set.id] || "";
    const picked = state.preset === set.id;
    return `<button type="button" class="st-preset" data-preset="${esc(set.id)}" aria-pressed="${picked}" title="Use ${esc(set.name)}">
      <span class="st-preset-thumb ${url ? "" : "is-noimg"}" data-set-thumb="${esc(set.id)}">${presetFallbackHTML(set, !!url)}<img alt="" ${url ? `src="${url}"` : "hidden"}></span>
      <span class="st-preset-info">
        <span class="st-preset-tag">${esc(set.tag)}</span>
        <b>${esc(set.name)}</b>
        <p>${esc(set.blurb)}</p>
        <span class="st-preset-dots-wrap"><span class="st-preset-dots">${set.dots.map(c => `<i style="background:${esc(c)}"></i>`).join("")}</span><span class="st-preset-apply">${picked ? "Selected" : ""}</span></span>
      </span>
    </button>`;
  }

  function renderSetsPanel() {
    if (!panelBody) return;
    const h = getHouse(state.house);
    const starterSet = h ? (SETS.find(s => s.id === houseStarter(h).setId) || SETS[0]) : null;
    panelBody.innerHTML = `<div class="st-group">
      <p class="st-group-note">${h ? `Starting points for <b>${esc(h.short || h.title)}</b>. Pick a set, then move, recolor, remove or add pieces.` : "Pick a starting room, then move, recolor, remove or add pieces."} Six sets, 11 to 13 pieces each.</p>
      ${h ? `<div class="st-house-mini"><span>House starting style: <b>${esc(starterSet.name)}</b></span><button type="button" class="st-text-btn st-text-btn-sm" data-apply-house>Apply</button></div>` : ""}
      <div class="st-cards-sets">${SETS.map(presetCardHTML).join("")}</div>
    </div>`;
    syncSetThumbs();
  }

  function updateSetThumb(id, url) {
    if (!panelBody) return;
    const slot = panelBody.querySelector(`[data-set-thumb="${id}"]`);
    if (!slot) return;
    const img = slot.querySelector("img");
    const fallback = slot.querySelector(".st-preset-fallback");
    if (!url) {
      slot.classList.remove("is-empty");
      slot.classList.add("is-noimg");
      if (img) img.hidden = true;
      if (fallback) fallback.hidden = false;
      return;
    }
    slot.classList.remove("is-empty", "is-noimg");
    if (fallback) fallback.hidden = true;
    if (img) { if (img.getAttribute("src") !== url) img.src = url; img.hidden = false; }
  }

  function syncSetThumbs() {
    if (!panelBody) return;
    SETS.forEach(set => updateSetThumb(set.id, presetThumbs[set.id] || null));
  }

  function buildSetItems(set) {
    let made = 0;
    set.items.forEach(raw => {
      const def = CAT.byId[raw.id];
      if (!def || state.items.length >= MAX_ITEMS) return;
      let opts;
      if (def.layer === "wall") {
        const slot = raw.slot != null ? raw.slot : freeSlot(def);
        if (slot < 0 || slot >= WALL_SLOTS.length || slotTaken(slot) || (def.w || 0.9) > WALL_SLOTS[slot].w) return;
        opts = { slot, c: raw.c | 0 };
      } else {
        opts = { x: raw.x, z: raw.z, ry: raw.ry || 0, c: raw.c | 0 };
      }
      const it = createItem(raw.id, opts);
      if (it) { state.items.push(it); made++; }
    });
    return made;
  }

  function applyPresetById(id, opts = {}) {
    const set = SETS.find(s => s.id === id);
    if (!set || !CAT || !ready) return false;
    pushHistory();
    cancelPlacement(true);
    deselect(true);
    applying = true;
    applyWall(set.wall, { save: false });
    applyFloor(set.floor, { save: false });
    applyLight(set.light, { save: false });
    clearAllItems();
    const made = buildSetItems(set);
    state.preset = set.id;
    applying = false;
    state.selected = null;
    updateCount(); syncCardPressed(); syncPresetCards(); syncUndo(); persist();
    setCamera("corner");
    requestRender();
    if (!opts.silent) showToast(set.name + " applied (" + made + " pieces).");
    return true;
  }

  function applyHouseStarter(opts = {}) {
    const h = getHouse(state.house);
    if (!h || !CAT || (!ready && !opts.boot)) return false;
    const st = houseStarter(h);
    const set = SETS.find(s => s.id === st.setId) || SETS[0];
    if (!opts.noHistory) pushHistory();
    cancelPlacement(true);
    deselect(true);
    applying = true;
    applyWall(st.wall, { save: false });
    applyFloor(st.floor, { save: false });
    applyLight(st.light, { save: false });
    applyTrim(st.trim, { save: false });
    applyAccentColor(st.accent, { save: false });
    applyAccentWall(st.accentWall, { save: false });
    applyGarden(st.garden, { save: false });
    clearAllItems();
    const made = buildSetItems(set);
    state.preset = set.id;
    applying = false;
    state.selected = null;
    updateCount(); syncCardPressed(); syncPresetCards(); syncUndo(); persist(); requestRender();
    if (!opts.silent) showToast((h.short || h.title) + " starting style applied (" + made + " pieces).");
    return true;
  }

  function buildHouseOptions(sel) {
    const list = getHouses().slice().sort((a, b) => String(a.pref || "").localeCompare(String(b.pref || "")) || String(a.town || "").localeCompare(String(b.town || "")));
    const byPref = new Map();
    list.forEach(h => { const p = h.pref || "Other"; if (!byPref.has(p)) byPref.set(p, []); byPref.get(p).push(h); });
    sel.innerHTML = `<option value="">Choose a house…</option>` + [...byPref.keys()].sort().map(p => `<optgroup label="${esc(p)}">` + byPref.get(p).map(h => { const town = String(h.town || ""); const name = String(h.title || h.short || ""); const label = town && !name.toLowerCase().includes(town.toLowerCase()) ? name + " · " + town : name; return `<option value="${esc(h.id)}">${esc(label)}</option>`; }).join("") + `</optgroup>`).join("");
    sel.dataset.ready = "1";
  }

  function updateHouseUI() {
    const h = getHouse(state.house);
    const sel = $("#houseSelect");
    if (sel) {
      if (sel.dataset.ready !== "1") buildHouseOptions(sel);
      sel.value = h ? h.id : "";
    }
    const thumb = $("#houseThumb");
    if (thumb) {
      let img = thumb.querySelector("img");
      if (h) {
        if (!img) { img = document.createElement("img"); img.alt = ""; thumb.appendChild(img); }
        if (img.getAttribute("src") !== h.photo) img.src = h.photo || "";
        img.hidden = !h.photo;
        thumb.classList.add("has-photo");
        thumb.title = h.title || "";
      } else {
        if (img) img.hidden = true;
        thumb.classList.remove("has-photo");
        thumb.removeAttribute("title");
      }
    }
    const link = $("#houseLink");
    if (link) {
      link.hidden = !h;
      if (h) link.href = "portal.html#browse";
    }
    const small = $("#titleSmall"), main = $("#titleMain");
    if (small) small.textContent = h ? `Designing for · ${h.town}, ${h.pref}` : "Interior studio · 56 houses to style";
    if (main) main.textContent = h ? (h.short || h.title) : "Customize a house";
    document.title = h ? `${h.short || h.title} — Interior studio | HomeBridge demo` : "Interior studio — customize a house in 3D | HomeBridge demo";
  }

  function writeHouseUrl(id) {
    try {
      const clean = location.pathname + (id ? "?home=" + encodeURIComponent(id) : "") + location.hash;
      window.history.replaceState(null, "", clean);
    } catch (e) { /* history may be blocked on some file URLs */ }
  }

  function selectHouse(id, opts = {}) {
    if (!ready) return false;
    const h = getHouse(id);
    const nextId = h ? h.id : null;
    if (nextId === state.house && !opts.force) return true;
    persistNow();
    cancelPlacement(true);
    deselect(true);
    history.length = 0;
    syncUndo();
    state.house = nextId;
    saveKey = nextId ? "hb-studio-v1:house:" + nextId : "hb-studio-v1";
    const data = readSave(saveKey);
    applying = true;
    const loaded = data ? applySavedData(data) : false;
    if (loaded) {
      applyStateAll();
      restoreSavedItems();
      applying = false;
      hadSavedDesign = true;
      updateCount(); syncCardPressed(); syncPresetCards(); syncUndo();
      if (!opts.silent) showToast((h ? (h.short || h.title) : "Studio") + ": your saved design loaded.");
    } else {
      applying = false;
      if (h) applyHouseStarter({ silent: true, noHistory: true });
      else applyPresetById(SETS[0].id, { silent: true });
      if (!opts.silent) showToast(h ? ("Starting style loaded for " + (h.short || h.title) + ".") : "Studio design loaded.");
    }
    history.length = 0;
    syncUndo();
    updateHouseUI();
    if (state.tab === "sets" || state.tab === "room") renderPanel();
    syncRoomControls();
    setCamera("corner");
    persistNow();
    if (opts.updateUrl !== false) writeHouseUrl(nextId);
    requestRender();
    return true;
  }

  function surpriseMe() {
    if (!ready) return;
    const pool = SETS.filter(s => s.id !== state.preset);
    const set = pool[Math.floor(Math.random() * pool.length)] || SETS[0];
    applyPresetById(set.id);
  }

  function exportImage() {
    if (!ready) return;
    cancelPlacement(true);
    try {
      if (renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera);
      const url = canvas.toDataURL("image/png");
      const d = new Date();
      const stamp = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      const a = document.createElement("a");
      a.href = url;
      a.download = "homebridge-interior-" + stamp + ".png";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      window.setTimeout(() => { if (a.parentNode) a.parentNode.removeChild(a); }, 800);
      showToast("Image saved.");
    } catch (e) {
      console.warn("Image export failed", e);
      showToast("Could not save the image in this browser.");
    }
  }

  function maybeGeneratePresets() {
    if (presetGenTried || presetGenScheduled || !ready || !CAT) return;
    presetGenScheduled = true;
    window.setTimeout(runPresetThumbs, LOW_POWER ? 160 : 80);
  }

  function runPresetThumbs() {
    presetGenScheduled = false;
    if (presetGenTried || !ready || !renderer) return;
    if (place || interacting) { presetGenScheduled = true; window.setTimeout(runPresetThumbs, 350); return; }
    presetGenTried = true;
    const prev = {
      wall: state.wall, floor: state.floor, light: state.light, preset: state.preset,
      items: state.items.map(serializeItem),
      cam: { theta: cam.theta, phi: cam.phi, zoom: cam.zoom },
      goal: { theta: camGoal.theta, phi: camGoal.phi, zoom: camGoal.zoom },
      selected: state.selected
    };
    let generated = 0;
    applying = true;
    try {
      renderer.setPixelRatio(1);
      const ps = LOW_POWER ? 360 : 480;
      renderer.setSize(ps, ps, false);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
      cam.theta = CAM_PRESETS.corner.theta; cam.phi = CAM_PRESETS.corner.phi; cam.zoom = CAM_PRESETS.corner.zoom;
      applyCamera();
      SETS.forEach(set => {
        try {
          applyWall(set.wall, { save: false });
          applyFloor(set.floor, { save: false });
          applyLight(set.light, { save: false });
          clearAllItems();
          buildSetItems(set);
          if (renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
          renderer.render(scene, camera);
          let url = null;
          try { url = canvas.toDataURL("image/jpeg", 0.86); } catch (e) { url = null; }
          presetThumbs[set.id] = url || null;
          if (url) generated++;
          updateSetThumb(set.id, url);
        } catch (e) {
          presetThumbs[set.id] = null;
          updateSetThumb(set.id, null);
          console.warn("Preset preview skipped for " + set.id, e);
        }
      });
    } catch (e) {
      console.warn("Preset previews skipped", e);
    } finally {
      try {
        applyWall(prev.wall, { save: false });
        applyFloor(prev.floor, { save: false });
        applyLight(prev.light, { save: false });
        restoreItems(prev.items);
        state.preset = prev.preset;
        cam.theta = prev.cam.theta; cam.phi = prev.cam.phi; cam.zoom = prev.cam.zoom;
        camGoal.theta = prev.goal.theta; camGoal.phi = prev.goal.phi; camGoal.zoom = prev.goal.zoom;
      } catch (e) {
        console.warn("Preset preview restore failed", e);
      }
      applying = false;
      try { resize(); } catch (e) { console.warn("Studio resize failed", e); }
      if (generated < SETS.length && presetGenFailures < 2) {
        presetGenFailures++;
        presetGenTried = false;
        presetGenScheduled = true;
        window.setTimeout(() => { presetGenScheduled = false; runPresetThumbs(); }, 900 * presetGenFailures);
      }
      updateCount(); syncCardPressed(); syncPresetCards(); syncSetThumbs();
      if (prev.selected && state.items.some(it => it.uid === prev.selected)) selectItem(prev.selected);
      requestRender();
    }
  }

  /* ---------- items: ray helpers, history and placement rules ---------- */
  function initRay() {
    ray = new T.Raycaster();
    floorPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
    hitPt = new T.Vector3();
  }

  function setRay(clientX, clientY) {
    if (!ray) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    ray.setFromCamera({ x: nx, y: ny }, camera);
  }

  function floorPoint(clientX, clientY) {
    if (!ray) return null;
    setRay(clientX, clientY);
    const p = ray.ray.intersectPlane(floorPlane, hitPt);
    return p ? { x: p.x, z: p.z } : null;
  }

  function itemAt(clientX, clientY) {
    if (!ray || !itemsGroup || !itemsGroup.children.length) return null;
    setRay(clientX, clientY);
    const hits = ray.intersectObjects(itemsGroup.children, true);
    for (let i = 0; i < hits.length; i++) {
      let o = hits[i].object;
      while (o && o !== itemsGroup) {
        if (o.userData && o.userData.uid) return o.userData.uid;
        o = o.parent;
      }
    }
    return null;
  }

  function serializeItem(it) {
    const base = { id: it.id, uid: it.uid, c: it.c, x: +it.x.toFixed(3), z: +it.z.toFixed(3), ry: +it.ry.toFixed(3) };
    if (it.def.layer === "wall") { base.slot = it.slot; base.wall = it.wall || null; }
    return base;
  }

  function snapshot() {
    return { wall: state.wall, floor: state.floor, light: state.light, trim: state.trim, accentWall: state.accentWall, accent: state.accent, garden: state.garden, preset: state.preset, items: state.items.map(serializeItem) };
  }

  function pushHistory() {
    if (!ready || applying) return;
    history.push(snapshot());
    if (history.length > 40) history.shift();
    syncUndo();
  }

  function syncUndo() {
    const b = $("#undoBtn");
    if (b) b.disabled = history.length === 0;
  }

  function removeItem(uid) {
    const idx = state.items.findIndex(x => x.uid === uid);
    if (idx < 0) return false;
    const it = state.items[idx];
    if (it.lampEntry) {
      const li = world.lampEntries.indexOf(it.lampEntry);
      if (li >= 0) world.lampEntries.splice(li, 1);
    }
    for (let i = spawnAnims.length - 1; i >= 0; i--) {
      if (spawnAnims[i].group === it.group) spawnAnims.splice(i, 1);
    }
    if (it.lampEntry && lightTween && Array.isArray(lightTween.lamps)) {
      lightTween.lamps = lightTween.lamps.filter(l => l.entry !== it.lampEntry);
    }
    itemsGroup.remove(it.group);
    if (CAT) CAT.dispose(it.group);
    state.items.splice(idx, 1);
    if (state.selected === uid) deselect(true);
    updateCount(); syncCardPressed(); requestRender();
    return true;
  }

  function clampItemPos(def, x, z) {
    const r = def.r || 0.3;
    return { x: clamp(x, -3.48 + r, 3.48 - r), z: clamp(z, -2.46 + r, 2.52 - r) };
  }

  function isFree(def, x, z, ignoreUid) {
    const L = def.layer || "floor";
    if (L !== "floor") return true;
    for (let i = 0; i < state.items.length; i++) {
      const it = state.items[i];
      if (ignoreUid && it.uid === ignoreUid) continue;
      if ((it.def.layer || "floor") !== "floor") continue;
      const rr = (def.r || 0.3) + (it.def.r || 0.3);
      const dx = it.x - x, dz = it.z - z;
      if (dx * dx + dz * dz < rr * rr) return false;
    }
    return true;
  }

  function findFreeSpot(def, x, z) {
    const first = clampItemPos(def, x, z);
    if (isFree(def, first.x, first.z, null)) return first;
    for (let ringN = 1; ringN <= 14; ringN++) {
      const rad = ringN * 0.32;
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * TAU + ringN * 0.26;
        const p = clampItemPos(def, x + Math.cos(a) * rad, z + Math.sin(a) * rad);
        if (isFree(def, p.x, p.z, null)) return p;
      }
    }
    return null;
  }

  function slotTaken(slot, ignoreUid) {
    return state.items.some(it => it.def.layer === "wall" && it.slot === slot && it.uid !== ignoreUid);
  }

  function freeSlot(def, preferSlot) {
    const w = def.w || 0.9;
    if (preferSlot != null && preferSlot >= 0 && preferSlot < WALL_SLOTS.length && !slotTaken(preferSlot) && w <= WALL_SLOTS[preferSlot].w) return preferSlot;
    for (let i = 0; i < WALL_SLOTS.length; i++) {
      if (w <= WALL_SLOTS[i].w && !slotTaken(i)) return i;
    }
    return -1;
  }

  function updateCount() {
    const el = $("#pieceCount");
    if (!el) return;
    el.textContent = state.items.length + " of " + MAX_ITEMS + " pieces";
    el.classList.toggle("is-full", state.items.length >= MAX_ITEMS);
  }

  function selectedItem() {
    if (state.selected == null) return null;
    return state.items.find(it => it.uid === state.selected) || null;
  }

  function syncCardPressed() {
    if (!panelBody) return;
    const sel = selectedItem();
    $$("[data-add]", panelBody).forEach(b => {
      const pressed = (place && place.def.id === b.dataset.add) || (sel && sel.id === b.dataset.add);
      b.setAttribute("aria-pressed", String(!!pressed));
    });
  }

  function syncPresetCards() {
    if (!panelBody) return;
    $$("[data-preset]", panelBody).forEach(b => {
      const on = b.dataset.preset === state.preset;
      b.setAttribute("aria-pressed", String(on));
      const label = b.querySelector(".st-preset-apply");
      if (label) label.textContent = on ? "Selected" : "";
    });
  }

  function clearPresetMark() {
    state.preset = null;
    syncPresetCards();
  }

  function updateHint() {
    if (!stageHint) return;
    if (place) stageHint.textContent = "Click the floor to place · R rotates · Esc cancels";
    else if (state.selected != null) {
      const sel = selectedItem();
      const rot = sel && (sel.def.layer === "floor" || sel.def.layer === "rug");
      stageHint.textContent = rot ? "Drag the piece to move · R rotates · Delete removes" : "Remove the piece to free the spot · Esc closes the editor";
    }
    else if (!state.items.length) stageHint.textContent = "Pick a room set or add a piece from the catalog.";
    else stageHint.textContent = "Drag to look · Scroll to zoom · Click a piece to edit.";
  }

  function ensureRing() {
    if (ring || !T || !scene) return;
    const mat = new T.MeshBasicMaterial({ color: "#8ee2a8", transparent: true, opacity: 0.9, side: T.DoubleSide, depthWrite: false });
    ring = new T.Mesh(new T.RingGeometry(0.9, 1.0, 48), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.renderOrder = 6;
    ring.visible = false;
    ring.raycast = function () {};
    scene.add(ring);
  }

  function updateRing(r, ok) {
    if (!ring) return;
    ring.scale.set(r * 1.02, r * 1.02, 1);
    ring.material.color.set(ok ? "#8ee2a8" : "#ff927d");
    ring.visible = true;
  }

  function createItem(defId, opts) {
    if (!CAT) return null;
    const def = CAT.byId[defId];
    if (!def) return null;
    const cidx = clamp(opts && opts.c != null ? opts.c | 0 : 0, 0, def.colors.length - 1);
    const res = CAT.build(defId, cidx);
    if (!res) return null;
    const g = res.group;
    const uid = (opts && typeof opts.uid === "string" && opts.uid) ? opts.uid : ("i" + (uidSeq++));
    const it = { uid, id: defId, def, c: cidx, x: 0, z: 0, ry: 0, slot: null, wall: null, group: g, lampEntry: null };
    const L = def.layer || "floor";
    if (L === "wall") {
      const slot = clamp((opts && opts.slot != null ? opts.slot : 0) | 0, 0, WALL_SLOTS.length - 1);
      const s = WALL_SLOTS[slot];
      it.slot = slot; it.wall = s.wall; it.x = s.x; it.z = s.z; it.ry = s.ry;
    } else {
      const pos = clampItemPos(def, Number(opts && opts.x) || 0, Number(opts && opts.z) || 0);
      it.x = pos.x; it.z = pos.z; it.ry = Number(opts && opts.ry) || 0;
    }
    g.position.set(it.x, 0, it.z);
    g.rotation.y = it.ry;
    if (res.lamp) {
      const lp = res.lamp;
      const light = new T.PointLight(new T.Color(lp.color || "#ffb866"), 1, lp.distance || 6.5, 1.5);
      light.position.set(0, lp.y || 0.8, 0);
      g.add(light);
      const entry = { light, base: lp.base, emissive: lp.emissive, mats: lp.mats || [], uid };
      world.lampEntries.push(entry);
      it.lampEntry = entry;
      const L0 = LIGHTS.find(l => l.id === state.light) || LIGHTS[0];
      entry.light.intensity = entry.base * Math.max(0.04, L0.lamp);
      const ev = entry.emissive * (L0.lamp > 1 ? 1.12 : Math.max(0.22, L0.lamp));
      entry.mats.forEach(m => { m.emissiveIntensity = ev; });
      entry.fxLight = entry.light.intensity;
      entry.fxEmissive = ev;
    }
    g.userData.uid = uid;
    g.userData.colorIdx = cidx;
    itemsGroup.add(g);
    if (ready && !applying && !REDUCE_MOTION && L !== "wall" && L !== "ceiling") {
      g.scale.setScalar(0.84);
      spawnAnims.push({ group: g, start: performance.now(), dur: 320 });
    }
    return it;
  }

  function deselect(immediate) {
    const had = state.selected != null || app.classList.contains("has-inspector");
    state.selected = null;
    const insp = $("#inspector");
    if (insp) insp.hidden = true;
    app.classList.remove("has-inspector");
    if (had) { syncCardPressed(); updateHint(); if (!immediate) requestRender(false); }
  }

  function clearAllItems() {
    state.items.forEach(it => {
      if (it.lampEntry) {
        const li = world.lampEntries.indexOf(it.lampEntry);
        if (li >= 0) world.lampEntries.splice(li, 1);
      }
      if (itemsGroup) itemsGroup.remove(it.group);
      if (CAT) CAT.dispose(it.group);
    });
    state.items.length = 0;
    spawnAnims.length = 0;
    if (lightTween && Array.isArray(lightTween.lamps)) lightTween.lamps = [];
    deselect(true);
  }

  function restoreItems(list) {
    clearAllItems();
    if (!Array.isArray(list) || !CAT) { updateCount(); return; }
    list.slice(0, MAX_ITEMS).forEach(raw => {
      if (!raw || typeof raw.id !== "string") return;
      const def = CAT.byId[raw.id];
      if (!def) return;
      if (def.max && state.items.filter(x => x.id === def.id).length >= def.max) return;
      let opts;
      if (def.layer === "wall") {
        const slot = raw.slot | 0;
        if (slot < 0 || slot >= WALL_SLOTS.length || slotTaken(slot) || (def.w || 0.9) > WALL_SLOTS[slot].w) return;
        opts = { uid: typeof raw.uid === "string" ? raw.uid : null, slot, c: raw.c | 0 };
      } else {
        const pos = clampItemPos(def, Number(raw.x) || 0, Number(raw.z) || 0);
        if (def.layer === "floor" && !isFree(def, pos.x, pos.z, null)) {
          const spot = findFreeSpot(def, pos.x, pos.z);
          if (!spot) return;
          pos.x = spot.x; pos.z = spot.z;
        }
        opts = { uid: typeof raw.uid === "string" ? raw.uid : null, x: pos.x, z: pos.z, ry: Number(raw.ry) || 0, c: raw.c | 0 };
      }
      const it = createItem(def.id, opts);
      if (!it) return;
      state.items.push(it);
      const m = /^i(\d+)/.exec(it.uid);
      if (m) uidSeq = Math.max(uidSeq, parseInt(m[1], 10) + 1);
    });
    updateCount(); syncCardPressed(); requestRender();
  }

  function restoreSavedItems() {
    if (savedItems) { const list = savedItems; savedItems = null; restoreItems(list); }
    updateCount();
  }

  /* ---------- placement mode ---------- */
  function updatePlaceBar() {
    const bar = $("#placeBar"), txt = $("#placeText");
    if (!place) {
      if (bar) bar.hidden = true;
      if (stage) stage.classList.remove("is-placing");
      if (canvas) canvas.classList.remove("is-pointing");
      return;
    }
    if (bar) bar.hidden = false;
    if (stage) stage.classList.add("is-placing");
    if (canvas) canvas.classList.add("is-pointing");
    const def = place.def;
    if (txt) {
      const hint = place.ok ? `<span class="st-place-full"> · click the floor</span>` : `<span class="st-place-full"> · blocked, pick a free spot</span>`;
      txt.innerHTML = `${place.ok ? "Placing" : "Blocked"} <b>${esc(def.name)}</b>${hint}`;
    }
    const dot = bar && bar.querySelector(".st-place-dot");
    if (dot) dot.classList.toggle("is-bad", !place.ok);
  }

  function startPlacement(defId) {
    if (!ready || !CAT) return;
    const def = CAT.byId[defId];
    if (!def) return;
    if (state.items.length >= MAX_ITEMS) { showToast("The room is full (20 pieces). Remove one first."); return; }
    if (def.max && state.items.filter(it => it.id === def.id).length >= def.max) {
      cancelPlacement(true);
      const existing = state.items.find(it => it.id === def.id);
      if (existing) selectItem(existing.uid);
      showToast("Only one rug fits. Select it to change the pattern or remove it.");
      return;
    }
    if (def.layer === "wall") {
      const slot = freeSlot(def);
      if (slot < 0) { showToast("Wall spots are full. Remove a wall piece first."); return; }
      cancelPlacement(true);
      pushHistory();
      const item = createItem(def.id, { slot, c: 0 });
      if (!item) { history.pop(); syncUndo(); return; }
      state.items.push(item);
      clearPresetMark();
      updateCount(); syncCardPressed(); persist();
      selectItem(item.uid);
      showToast(def.name + " added to the wall.");
      requestRender();
      return;
    }
    cancelPlacement(true);
    deselect(true);
    const built = CAT.build(defId, 0);
    if (!built) return;
    const ghost = built.group;
    ghost.name = "ghost";
    ghost.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = false; o.receiveShadow = false;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => {
        if (!m || m.userData.ghosted) return;
        m.userData.ghosted = true;
        m.transparent = true; m.opacity = 0.7; m.depthWrite = false; m.needsUpdate = true;
      });
    });
    itemsGroup.add(ghost);
    ensureRing();
    const start = findFreeSpot(def, 0.15, 0.35) || clampItemPos(def, 0.15, 0.35);
    place = { def, ghost, x: start.x, z: start.z, ry: 0, ok: isFree(def, start.x, start.z, null) };
    ghost.position.set(place.x, 0, place.z);
    const rr = def.layer === "rug" ? 1.15 : (def.r || 0.35);
    updateRing(rr, place.ok);
    if (ring) ring.position.set(place.x, 0.028, place.z);
    updatePlaceBar(); updateHint(); syncCardPressed(); requestRender(false);
  }

  function movePlace(x, z) {
    if (!place) return;
    const def = place.def;
    const p = clampItemPos(def, x, z);
    const free = isFree(def, p.x, p.z, null);
    if (place.x === p.x && place.z === p.z && place.ok === free) return;
    place.x = p.x; place.z = p.z; place.ok = free;
    place.ghost.position.set(p.x, 0, p.z);
    const rr = def.layer === "rug" ? 1.15 : (def.r || 0.35);
    updateRing(rr, free);
    if (ring) ring.position.set(p.x, 0.028, p.z);
    updatePlaceBar();
    requestRender(false);
  }

  function rotatePlace() {
    if (!place) return;
    place.ry += Math.PI / 4;
    place.ghost.rotation.y = place.ry;
    requestRender(false);
  }

  function endPlacement() {
    if (!place) return;
    if (itemsGroup) itemsGroup.remove(place.ghost);
    if (CAT) CAT.dispose(place.ghost);
    place = null;
    if (ring) ring.visible = false;
    updatePlaceBar(); updateHint(); syncCardPressed(); requestRender(false);
  }

  function cancelPlacement(silent) {
    if (!place) return;
    endPlacement();
    if (!silent) showToast("Placement cancelled.");
  }

  function confirmPlacement() {
    if (!place) return false;
    const p = place, def = p.def;
    if (!isFree(def, p.x, p.z, null)) { showToast("Blocked here. Move the piece to a free spot."); return false; }
    if (state.items.length >= MAX_ITEMS) { showToast("The room is full (20 pieces). Remove one first."); return false; }
    pushHistory();
    const item = createItem(def.id, { x: p.x, z: p.z, ry: p.ry, c: 0 });
    if (!item) { history.pop(); syncUndo(); return false; }
    state.items.push(item);
    endPlacement();
    clearPresetMark();
    updateCount(); syncCardPressed(); persist();
    selectItem(item.uid);
    showToast(def.name + " added to the room.");
    requestRender();
    return true;
  }

  /* ---------- selection, inspector, rotation and colors ---------- */
  function selectItem(uid) {
    const it = state.items.find(x => x.uid === uid);
    if (!it) return;
    state.selected = uid;
    const insp = $("#inspector");
    if (!insp) return;
    const def = it.def;
    const kicker = $("#inspCat");
    if (kicker) kicker.textContent = def.cat === "furniture" ? "Furniture" : def.cat === "decor" ? "Decor" : "Wall decor";
    const nameEl = $("#inspName");
    if (nameEl) nameEl.textContent = def.name;
    const colors = $("#inspColors");
    if (colors) {
      const current = def.colors[it.c] || def.colors[0];
      colors.innerHTML = def.colors.map((c, i) => `<button type="button" class="st-color" data-color="${i}" aria-pressed="${i === it.c}" title="${esc(c.name)}" aria-label="${esc(c.name)}" style="background:${esc(c.ui || c.hex)}"><span>${esc(c.name)}</span></button>`).join("") +
        `<span class="st-insp-color-name" aria-live="polite">${esc(current.name)}</span>`;
    }
    const acts = insp.querySelector(".st-insp-actions");
    const L = def.layer || "floor";
    const rotatable = L === "floor" || L === "rug";
    const rotL = $("#inspRotL"), rotR = $("#inspRotR");
    if (rotL) rotL.hidden = !rotatable;
    if (rotR) rotR.hidden = !rotatable;
    if (acts) acts.classList.toggle("is-single", !rotatable);
    const hint = $("#inspHint");
    if (hint) hint.textContent = L === "wall" ? "Mounted on the wall. Remove it to free the spot."
      : L === "rug" ? "Sits under furniture. Drag to move it; pick a pattern above."
      : L === "ceiling" ? "Hangs from the ceiling. Drag it to move it over a table."
      : "Drag the piece on the floor to move it. Rotate with the buttons or R.";
    insp.hidden = false;
    app.classList.add("has-inspector");
    syncCardPressed();
    updateHint();
    requestRender(false);
  }

  function changeItemColor(idx) {
    const it = selectedItem();
    if (!it) return;
    const def = it.def;
    idx = idx | 0;
    if (idx === it.c || idx < 0 || idx >= def.colors.length) return;
    pushHistory();
    it.c = idx;
    const ud = it.group.userData;
    if (ud && typeof ud.onColor === "function") ud.onColor(ud.mainMats, def.colors[idx]);
    ud.colorIdx = idx;
    clearPresetMark();
    $$("#inspColors [data-color]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.color | 0) === idx)));
    const colorName = $("#inspColors .st-insp-color-name");
    if (colorName) colorName.textContent = def.colors[idx].name;
    persist();
    requestRender(false);
  }

  function rotateSelected(dir) {
    const it = selectedItem();
    if (!it) return;
    const L = it.def.layer || "floor";
    if (L === "wall" || L === "ceiling") return;
    pushHistory();
    it.ry += (dir < 0 ? -1 : 1) * Math.PI / 4;
    it.group.rotation.y = it.ry;
    clearPresetMark();
    persist();
    requestRender();
  }

  function removeSelected() {
    const it = selectedItem();
    if (!it) return;
    const name = it.def.name;
    pushHistory();
    removeItem(it.uid);
    clearPresetMark();
    persist();
    showToast(name + " removed.");
  }

  function undoLast() {
    if (!history.length) { showToast("Nothing to undo."); return; }
    const snap = history.pop();
    cancelPlacement(true);
    deselect(true);
    applying = true;
    applyWall(snap.wall, { save: false });
    applyFloor(snap.floor, { save: false });
    applyLight(snap.light, { save: false });
    if (snap.trim) applyTrim(snap.trim, { save: false });
    if (snap.accent) applyAccentColor(snap.accent, { save: false });
    if (snap.accentWall) applyAccentWall(snap.accentWall, { save: false });
    if (snap.garden) applyGarden(snap.garden, { save: false });
    restoreItems(snap.items);
    state.preset = snap.preset || null;
    applying = false;
    deselect(true);
    updateCount(); syncCardPressed(); syncPresetCards(); syncUndo(); persist(); requestRender();
    showToast("Last change undone.");
  }

  function renderRoomPanel() {
    if (!panelBody) return;
    const h = getHouse(state.house);
    const wall = WALLS.find(x => x.id === state.wall) || WALLS[0];
    const floor = FLOORS.find(x => x.id === state.floor) || FLOORS[0];
    const light = LIGHTS.find(x => x.id === state.light) || LIGHTS[0];
    const trim = TRIMS.find(x => x.id === state.trim) || TRIMS[0];
    const aw = ACCENT_WALLS.find(x => x.id === state.accentWall) || ACCENT_WALLS[0];
    const ac = ACCENTS.find(x => x.hex === state.accent) || ACCENTS[0];
    const garden = GARDENS.find(x => x.id === state.garden) || GARDENS[0];
    const starterSet = h ? (SETS.find(s => s.id === houseStarter(h).setId) || SETS[0]) : null;
    const houseCard = h ? `<div class="st-group st-house-card">
        <figure class="st-house-photo"><img src="${esc(h.photo || "")}" alt="${esc(h.title)}" loading="lazy" decoding="async"><figcaption>${esc(h.ref || "Sample home")} · ${esc(h.town)}, ${esc(h.pref)}</figcaption></figure>
        <div class="st-house-info">
          <div class="st-group-head"><span>Selected house</span><b>${esc(h.size)} m² · ${esc(h.rooms)} rooms</b></div>
          <h3>${esc(h.short || h.title)}</h3>
          <p class="st-house-sub">${esc(h.title)} · Built ${esc(h.year)}</p>
          ${h.structure ? `<p class="st-house-line"><span>Structure</span>${esc(h.structure)}</p>` : ""}
          ${h.heating ? `<p class="st-house-line"><span>Heating</span>${esc(h.heating)}</p>` : ""}
          ${Array.isArray(h.works) && h.works.length ? `<div class="st-house-works"><span>Renovation includes</span><ul>${h.works.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}
          <p class="st-house-note">Starting style: <b>${esc(starterSet.name)}</b>. This house keeps its own saved design in this browser.</p>
          <div class="st-room-actions">
            <button type="button" class="st-text-btn" data-apply-house>Apply starting style</button>
            ${h.tour ? `<a class="st-text-btn" href="${esc(tourHrefFor(h))}">Open 3D tour</a>` : ""}
            <a class="st-text-btn" href="portal.html#browse">Back to catalog</a>
          </div>
        </div>
      </div>` : `<div class="st-group st-house-empty">
        <div class="st-group-head"><span>Selected house</span><b>None yet</b></div>
        <p class="st-group-note">Pick any of the 56 catalog houses in the menu above. The studio loads that house's starting style, shows its facts and renovation list, and keeps a separate saved design for it.</p>
        <div class="st-room-actions"><a class="st-text-btn" href="portal.html#browse">Browse houses</a></div>
      </div>`;
    panelBody.innerHTML = `
      ${houseCard}
      <div class="st-group">
        <div class="st-group-head"><span>Wall finish</span><b id="wallValue">${wall.name}</b></div>
        <div class="st-finish-grid">
          ${WALLS.map(w => `<button type="button" class="st-finish" data-wall="${w.id}" aria-pressed="${w.id === state.wall}"><span class="st-finish-chip" data-kind="wall" style="background:${w.hex}"></span><span class="st-finish-name">${w.name}</span></button>`).join("")}
        </div>
      </div>
      <div class="st-group">
        <div class="st-group-head"><span>Accent wall</span><b id="accentValue">${state.accentWall === "none" ? "No accent wall" : esc(aw.name + " · " + ac.name)}</b></div>
        <div class="st-chip-row">${ACCENT_WALLS.map(a => `<button type="button" class="st-chip-btn" data-accent-wall="${a.id}" aria-pressed="${a.id === state.accentWall}">${a.name}</button>`).join("")}</div>
        <div class="st-accent-row">${ACCENTS.map(a => `<button type="button" class="st-accent-btn" data-accent="${a.hex}" aria-pressed="${a.hex === state.accent}" title="${a.name}" aria-label="Accent color: ${a.name}" style="background:${a.hex}"></button>`).join("")}</div>
        <p class="st-room-note">Paint one wall or both walls in a second color. Pick a color to turn an accent wall on.</p>
      </div>
      <div class="st-group">
        <div class="st-group-head"><span>Floor finish</span><b id="floorValue">${floor.name}</b></div>
        <div class="st-finish-grid">
          ${FLOORS.map(f => `<button type="button" class="st-finish" data-floor="${f.id}" aria-pressed="${f.id === state.floor}"><span class="st-finish-chip" data-kind="${f.id === "tatami" ? "tatami" : "floor"}" style="background:${f.chip}"></span><span class="st-finish-name">${f.name}</span></button>`).join("")}
        </div>
      </div>
      <div class="st-group">
        <div class="st-group-head"><span>Timber trim</span><b id="trimValue">${trim.name}</b></div>
        <div class="st-finish-grid">
          ${TRIMS.map(t => `<button type="button" class="st-finish" data-trim="${t.id}" aria-pressed="${t.id === state.trim}"><span class="st-finish-chip" data-kind="wall" style="background:${t.chip}"></span><span class="st-finish-name">${t.name}</span></button>`).join("")}
        </div>
        <p class="st-room-note">Posts, beams, window frame and skirting in this room.</p>
      </div>
      <div class="st-group">
        <div class="st-group-head"><span>Lighting</span><b id="lightValue">${light.name}</b></div>
        <div class="st-light-grid">
          ${LIGHTS.map(l => `<button type="button" class="st-light" data-light="${l.id}" aria-pressed="${l.id === state.light}"><span class="st-light-sky" style="background:${l.chipSky}"></span><span class="st-light-body"><b>${l.name}</b><small>${l.sub}</small></span></button>`).join("")}
        </div>
        <p class="st-room-note">Lighting changes the sun, shadows, sky and warm lamps together. Lamps you add later glow brighter at dusk.</p>
      </div>
      <div class="st-group">
        <div class="st-group-head"><span>Garden view</span><b id="gardenValue">${garden.name}</b></div>
        <div class="st-light-grid">
          ${GARDENS.map(g => `<button type="button" class="st-light" data-garden="${g.id}" aria-pressed="${g.id === state.garden}"><span class="st-light-sky st-garden-sky" style="background:${g.chip}"></span><span class="st-light-body"><b>${g.name}</b><small>${g.sub}</small></span></button>`).join("")}
        </div>
        <p class="st-room-note">Changes the trees, lawn and moss outside the window.</p>
      </div>
      <div class="st-group">
        <div class="st-group-head"><span>Studio</span></div>
        <div class="st-room-actions">
          <button type="button" class="st-text-btn" data-reset-camera>Reset camera</button>
          <button type="button" class="st-text-btn" data-reset-room>${h ? "Reset to house style" : "Reset room"}</button>
        </div>
        <p class="st-room-note">Sample interior for the HomeBridge demo. Changes stay in this browser and nothing is sent to a server.</p>
      </div>`;
  }

  /* ---------- persistence ---------- */
  function persistPayload() {
    return { v: 3, house: state.house || null, wall: state.wall, floor: state.floor, light: state.light, trim: state.trim, accentWall: state.accentWall, accent: state.accent, garden: state.garden, items: state.items.map(serializeItem), preset: state.preset };
  }
  function persistNow() {
    window.clearTimeout(saveTimer); saveTimer = 0;
    if (!ready) return;
    try { localStorage.setItem(saveKey, JSON.stringify(persistPayload())); } catch (e) { /* storage can be blocked in private mode */ }
  }
  function persist() {
    if (!ready) return;
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(persistNow, 120);
  }
  function readSave(key) {
    try { const data = JSON.parse(localStorage.getItem(key) || "null"); return data && typeof data === "object" ? data : null; } catch (e) { return null; }
  }
  function applySavedData(data) {
    if (!data || typeof data !== "object") return false;
    if (WALLS.some(w => w.id === data.wall)) state.wall = data.wall;
    if (FLOORS.some(f => f.id === data.floor)) state.floor = data.floor;
    if (LIGHTS.some(l => l.id === data.light)) state.light = data.light;
    if (TRIMS.some(t => t.id === data.trim)) state.trim = data.trim;
    if (ACCENT_WALLS.some(a => a.id === data.accentWall)) state.accentWall = data.accentWall;
    const acc = ACCENTS.find(a => a.hex.toLowerCase() === String(data.accent || "").toLowerCase());
    if (acc) state.accent = acc.hex;
    if (GARDENS.some(g => g.id === data.garden)) state.garden = data.garden;
    if (typeof data.preset === "string") state.preset = data.preset;
    savedItems = Array.isArray(data.items) ? data.items : [];
    return true;
  }
  function restore() {
    const data = readSave(saveKey);
    if (!data) return;
    hadSavedDesign = true;
    applySavedData(data);
  }
  function applyStateAll() {
    applyWall(state.wall, { save: false });
    applyFloor(state.floor, { save: false });
    applyLight(state.light, { save: false });
    applyTrim(state.trim, { save: false });
    applyAccentColor(state.accent, { save: false });
    applyAccentWall(state.accentWall, { save: false });
    applyGarden(state.garden, { save: false });
  }

  function tourHrefFor(h) { return h.id === "kamiyama" ? "tour.html" : "tour-house.html?home=" + encodeURIComponent(h.id); }

  /* ---------- camera, orbit and zoom ---------- */
  function baseRadius() {
    const aspect = camera.aspect || 1.5;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const narrow = aspect < 0.98;
    const halfW = narrow ? 4.65 : 4.6;
    const fitW = halfW / (tan * aspect);
    const fitH = 2.4 / tan;
    return Math.max(fitW * (narrow ? 1.17 : 1.34), fitH * (narrow ? 1.2 : 1.36), 13.0);
  }

  function applyCamera() {
    const aspect = camera.aspect || 1.5;
    camera.fov = aspect < 0.98 ? 38 : 33;
    camera.updateProjectionMatrix();
    const r = baseRadius() * cam.zoom;
    const sp = Math.sin(cam.phi), cp = Math.cos(cam.phi);
    camera.position.set(
      camTarget.x + r * sp * Math.sin(cam.theta),
      camTarget.y + r * cp,
      camTarget.z + r * sp * Math.cos(cam.theta)
    );
    tmpTarget.x = camTarget.x; tmpTarget.y = camTarget.y; tmpTarget.z = camTarget.z;
    camera.lookAt(tmpTarget.x, tmpTarget.y, tmpTarget.z);
  }

  function updateCamera(dt) {
    const d0 = Math.abs(camGoal.theta - cam.theta) + Math.abs(camGoal.phi - cam.phi) + Math.abs(camGoal.zoom - cam.zoom);
    if (d0 < 0.0004) {
      if (d0 > 0) {
        cam.theta = camGoal.theta; cam.phi = camGoal.phi; cam.zoom = camGoal.zoom;
        applyCamera();
        return true;
      }
      return false;
    }
    const k = 1 - Math.exp(-dt * 9);
    cam.theta += (camGoal.theta - cam.theta) * k;
    cam.phi += (camGoal.phi - cam.phi) * k;
    cam.zoom += (camGoal.zoom - cam.zoom) * k;
    applyCamera();
    return true;
  }

  function setCamera(name, immediate) {
    const preset = CAM_PRESETS[name] || CAM_PRESETS.corner;
    camGoal.theta = preset.theta; camGoal.phi = preset.phi; camGoal.zoom = preset.zoom;
    if (immediate) { cam.theta = preset.theta; cam.phi = preset.phi; cam.zoom = preset.zoom; }
    $$("[data-cam]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cam === name)));
    stage.dataset.activeView = name;
    requestRender(false);
  }

  function clearViewPreset() {
    $$("[data-cam]").forEach(b => b.setAttribute("aria-pressed", "false"));
    stage.dataset.activeView = "free";
  }

  function zoomBy(delta) {
    camGoal.zoom = clamp(camGoal.zoom * delta, LIMITS.zoomMin, LIMITS.zoomMax);
    clearViewPreset();
    requestRender(false);
  }

  function initPointer() {
    const pointers = new Map();
    let orbit = null, pinch = null, drag = null, placeTap = null;

    canvas.addEventListener("pointerdown", e => {
      if (e.button != null && e.button !== 0 && e.pointerType === "mouse") return;
      interacting = true;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      if (place) {
        const fp = floorPoint(e.clientX, e.clientY);
        if (fp) movePlace(fp.x, fp.z);
        placeTap = { id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false };
        return;
      }
      if (pointers.size === 1) {
        const uid = itemAt(e.clientX, e.clientY);
        const it = uid ? state.items.find(x => x.uid === uid) : null;
        if (it && it.def.layer !== "wall") {
          const fp = floorPoint(e.clientX, e.clientY);
          drag = { id: e.pointerId, item: it, sx: e.clientX, sy: e.clientY, moved: false, before: null, blocked: false, offX: fp ? it.x - fp.x : 0, offZ: fp ? it.z - fp.z : 0 };
        } else {
          orbit = { id: e.pointerId, sx: e.clientX, sy: e.clientY, theta: camGoal.theta, phi: camGoal.phi, moved: false, tapUid: uid || null };
        }
        canvas.classList.add("is-grabbing");
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        pinch = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1, zoom: camGoal.zoom };
        orbit = null;
        if (drag && !drag.moved) drag = null;
      }
    });

    canvas.addEventListener("pointermove", e => {
      const known = pointers.has(e.pointerId);
      if (known) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (place) {
        if (placeTap && placeTap.id === e.pointerId && Math.hypot(e.clientX - placeTap.sx, e.clientY - placeTap.sy) > 7) placeTap.moved = true;
        if (e.pointerType === "mouse" || known) {
          const fp = floorPoint(e.clientX, e.clientY);
          if (fp) movePlace(fp.x, fp.z);
        }
        return;
      }
      if (pinch && pointers.size >= 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        camGoal.zoom = clamp(pinch.zoom * (pinch.dist / dist), LIMITS.zoomMin, LIMITS.zoomMax);
        clearViewPreset();
        requestRender(false);
        return;
      }
      if (drag && drag.id === e.pointerId) {
        const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
        if (!drag.moved && Math.hypot(dx, dy) > 5) {
          drag.moved = true;
          drag.before = snapshot();
          deselect(true);
          stage.classList.add("is-dragging");
        }
        if (!drag.moved) return;
        const fp = floorPoint(e.clientX, e.clientY);
        if (!fp) return;
        const it = drag.item, def = it.def;
        const want = clampItemPos(def, fp.x + drag.offX, fp.z + drag.offZ);
        const ok = isFree(def, want.x, want.z, it.uid);
        drag.blocked = !ok;
        if (ok) {
          it.x = want.x; it.z = want.z;
          it.group.position.set(it.x, 0, it.z);
        }
        ensureRing();
        const rr = def.layer === "rug" ? 1.15 : (def.r || 0.35);
        updateRing(rr, ok);
        if (ring) ring.position.set(want.x, 0.028, want.z);
        if (state.preset) clearPresetMark();
        requestRender();
        return;
      }
      if (orbit && orbit.id === e.pointerId) {
        const dx = e.clientX - orbit.sx, dy = e.clientY - orbit.sy;
        if (!orbit.moved && Math.hypot(dx, dy) > 3) { orbit.moved = true; clearViewPreset(); canvas.classList.remove("is-hover-item"); }
        if (!orbit.moved) return;
        camGoal.theta = clamp(orbit.theta - dx * 0.0056, LIMITS.thetaMin, LIMITS.thetaMax);
        camGoal.phi = clamp(orbit.phi - dy * 0.0046, LIMITS.phiMin, LIMITS.phiMax);
        requestRender(false);
        return;
      }
      if (!known && ready && e.pointerType === "mouse") {
        canvas.classList.toggle("is-hover-item", !!itemAt(e.clientX, e.clientY));
      }
    });

    const endPointer = e => {
      const wasKnown = pointers.delete(e.pointerId);
      if (pointers.size === 0) interacting = false;
      if (pinch && pointers.size < 2) pinch = null;
      if (place) {
        if (placeTap && placeTap.id === e.pointerId) {
          const tap = placeTap; placeTap = null;
          if (wasKnown && e.type === "pointerup" && !tap.moved) confirmPlacement();
        }
        if (pointers.size === 0) canvas.classList.remove("is-grabbing");
        return;
      }
      if (drag && drag.id === e.pointerId) {
        const d = drag; drag = null;
        stage.classList.remove("is-dragging");
        if (ring) ring.visible = false;
        if (d.moved) {
          if (d.before) { history.push(d.before); if (history.length > 40) history.shift(); syncUndo(); }
          if (d.blocked) showToast("Something is in the way. The piece moved to the nearest free spot.");
          persist();
          requestRender();
        } else if (wasKnown && e.type === "pointerup") {
          selectItem(d.item.uid);
        }
        if (pointers.size === 0) canvas.classList.remove("is-grabbing");
        return;
      }
      if (orbit && orbit.id === e.pointerId) {
        const o = orbit; orbit = null;
        if (pointers.size === 0) canvas.classList.remove("is-grabbing");
        if (wasKnown && e.type === "pointerup" && !o.moved) {
          if (o.tapUid) selectItem(o.tapUid); else deselect();
        }
      }
    };
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", endPointer);
    canvas.addEventListener("pointerleave", () => { if (!pointers.size) canvas.classList.remove("is-hover-item"); });
    canvas.addEventListener("wheel", e => {
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
      camGoal.zoom = clamp(camGoal.zoom * Math.exp(delta * 0.001), LIMITS.zoomMin, LIMITS.zoomMax);
      clearViewPreset();
      requestRender(false);
    }, { passive: false });

    /* avoid iOS page pinch zoom on the studio */
    canvas.addEventListener("gesturestart", e => e.preventDefault());
  }

  function initUI() {
    /* house picker */
    const houseSel = $("#houseSelect");
    if (houseSel) houseSel.addEventListener("change", () => selectHouse(houseSel.value));

    /* tabs */
    const tabs = $("#tabs");
    if (tabs) {
      tabs.addEventListener("click", e => {
        const btn = e.target.closest("[role=tab]");
        if (!btn) return;
        setTab(btn.dataset.tab);
      });
      tabs.addEventListener("keydown", e => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
        const list = $$("[role=tab]", tabs);
        const idx = list.indexOf(document.activeElement);
        if (idx < 0) return;
        e.preventDefault();
        let nextIdx;
        if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = list.length - 1;
        else nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
        const next = list[nextIdx];
        next.focus();
        setTab(next.dataset.tab);
      });
    }

    /* panel actions */
    panelBody.addEventListener("click", e => {
      const addBtn = e.target.closest("[data-add]");
      if (addBtn) { startPlacement(addBtn.dataset.add); return; }
      const presetBtn = e.target.closest("[data-preset]");
      if (presetBtn) { if (typeof applyPresetById === "function") applyPresetById(presetBtn.dataset.preset); return; }
      const wallBtn = e.target.closest("[data-wall]");
      if (wallBtn) {
        if (wallBtn.dataset.wall !== state.wall) { pushHistory(); applyWall(wallBtn.dataset.wall); clearPresetMark(); }
        return;
      }
      const floorBtn = e.target.closest("[data-floor]");
      if (floorBtn) {
        if (floorBtn.dataset.floor !== state.floor) { pushHistory(); applyFloor(floorBtn.dataset.floor); clearPresetMark(); }
        return;
      }
      const lightBtn = e.target.closest("[data-light]");
      if (lightBtn) {
        if (lightBtn.dataset.light !== state.light) { pushHistory(); applyLight(lightBtn.dataset.light); clearPresetMark(); }
        return;
      }
      const trimBtn = e.target.closest("[data-trim]");
      if (trimBtn) {
        if (trimBtn.dataset.trim !== state.trim) { pushHistory(); applyTrim(trimBtn.dataset.trim); clearPresetMark(); }
        return;
      }
      const awBtn = e.target.closest("[data-accent-wall]");
      if (awBtn) {
        if (awBtn.dataset.accentWall !== state.accentWall) { pushHistory(); applyAccentWall(awBtn.dataset.accentWall); clearPresetMark(); }
        return;
      }
      const accBtn = e.target.closest("[data-accent]");
      if (accBtn) {
        const hex = accBtn.dataset.accent;
        if (hex !== state.accent || state.accentWall === "none") {
          pushHistory();
          if (state.accentWall === "none") applyAccentWall("back", { save: false });
          applyAccentColor(hex);
          clearPresetMark();
        }
        return;
      }
      const gardenBtn = e.target.closest("[data-garden]");
      if (gardenBtn) {
        if (gardenBtn.dataset.garden !== state.garden) { pushHistory(); applyGarden(gardenBtn.dataset.garden); clearPresetMark(); }
        return;
      }
      const houseApplyBtn = e.target.closest("[data-apply-house]");
      if (houseApplyBtn) { applyHouseStarter(); return; }
      const camBtn = e.target.closest("[data-reset-camera]");
      if (camBtn) { setCamera("corner"); showToast("Camera reset to the corner view."); return; }
      const resetBtn = e.target.closest("[data-reset-room]");
      if (resetBtn) { resetRoom(); return; }
    });

    /* piece inspector */
    const insp = $("#inspector");
    if (insp) {
      insp.addEventListener("click", e => {
        const colorBtn = e.target.closest("[data-color]");
        if (colorBtn) { changeItemColor(colorBtn.dataset.color | 0); return; }
        if (e.target.closest("#inspClose")) { deselect(); return; }
        if (e.target.closest("#inspRotL")) { rotateSelected(-1); return; }
        if (e.target.closest("#inspRotR")) { rotateSelected(1); return; }
        if (e.target.closest("#inspRemove")) { removeSelected(); return; }
      });
    }

    /* top bar and placement bar */
    const undoBtn = $("#undoBtn");
    if (undoBtn) undoBtn.addEventListener("click", undoLast);
    const surpriseBtn = $("#surpriseBtn");
    if (surpriseBtn) surpriseBtn.addEventListener("click", surpriseMe);
    const exportBtn = $("#exportBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportImage);
    const placeRotate = $("#placeRotate");
    if (placeRotate) placeRotate.addEventListener("click", rotatePlace);
    const placeConfirm = $("#placeConfirm");
    if (placeConfirm) placeConfirm.addEventListener("click", confirmPlacement);
    const placeCancel = $("#placeCancel");
    if (placeCancel) placeCancel.addEventListener("click", () => cancelPlacement());

    /* camera views and zoom */
    $(".st-viewbar").addEventListener("click", e => {
      const btn = e.target.closest("[data-cam]");
      if (btn) setCamera(btn.dataset.cam);
    });
    $(".st-zoom").addEventListener("click", e => {
      const btn = e.target.closest("[data-zoom]");
      if (!btn) return;
      zoomBy(btn.dataset.zoom === "in" ? 0.88 : 1.14);
    });

    /* keyboard shortcuts */
    window.addEventListener("keydown", e => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const tgt = e.target;
      const tag = (tgt && tgt.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (tgt && tgt.isContentEditable)) return;
      if (e.key === "Escape") {
        if (place) { cancelPlacement(); e.preventDefault(); }
        else if (state.selected != null) { deselect(); e.preventDefault(); }
        return;
      }
      if (e.key === "r" || e.key === "R") {
        if (place) { rotatePlace(); e.preventDefault(); }
        else if (state.selected != null) { rotateSelected(e.shiftKey ? -1 : 1); e.preventDefault(); }
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && state.selected != null && !place) {
        removeSelected(); e.preventDefault(); return;
      }
      if (e.key === "Enter" && place) { confirmPlacement(); e.preventDefault(); }
    });
  }

  function resetRoom() {
    const h = getHouse(state.house);
    if (h) {
      applyHouseStarter({ noHistory: false, silent: true });
      showToast("Room reset to the starting style for " + (h.short || h.title) + ".");
      return;
    }
    pushHistory();
    cancelPlacement(true);
    clearAllItems();
    state.wall = "warm"; state.floor = "oak"; state.light = "morning"; state.trim = "cedar"; state.accentWall = "none"; state.accent = ACCENTS[0].hex; state.garden = "autumn"; state.preset = null; state.selected = null;
    applying = true;
    applyWall(state.wall, { save: false });
    applyFloor(state.floor, { save: false });
    applyLight(state.light, { save: false });
    applyTrim(state.trim, { save: false });
    applyAccentWall(state.accentWall, { save: false });
    applyAccentColor(state.accent, { save: false });
    applyGarden(state.garden, { save: false });
    applying = false;
    updateCount(); syncCardPressed(); syncPresetCards(); syncUndo(); persist(); requestRender();
    if (state.tab === "room") syncRoomControls();
    showToast("Room reset to the original layout.");
  }

  /* ---------- ambient scene motion: dust, lamps, sway and spawn ---------- */
  function ambientDebug() {
    if (!window.__studio) return null;
    const info = { count: ambientFx ? ambientFx.count : 0, active: !!(ambientFx && !REDUCE_MOTION) };
    window.__studio.ambient = info;
    return info;
  }

  function handleReduceMotionChange(e) {
    REDUCE_MOTION = !!(e && e.matches);
    if (REDUCE_MOTION) {
      for (let i = 0; i < spawnAnims.length; i++) {
        const a = spawnAnims[i];
        if (a && a.group) a.group.scale.setScalar(1);
      }
      spawnAnims.length = 0;
      if (state && state.items) {
        state.items.forEach(it => {
          const g = it && it.group;
          if (!g) return;
          const fx = g.userData && g.userData.hbMotion;
          const list = Array.isArray(fx) ? fx : (fx ? [fx] : []);
          if (list.some(m => m && m.type === "sway")) { g.rotation.x = 0; g.rotation.z = 0; }
        });
      }
      if (!lightTween && world && world.lampEntries) {
        world.lampEntries.forEach(entry => {
          if (!entry) return;
          if (entry.light && entry.fxLight != null) entry.light.intensity = entry.fxLight;
          if (entry.mats && entry.fxEmissive != null) entry.mats.forEach(m => { m.emissiveIntensity = entry.fxEmissive; });
        });
      }
      if (ambientFx) ambientFx.lastTick = 0;
    } else if (ready) {
      initAmbientFx();
    }
    if (renderer && renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
    requestRender(false);
    ambientDebug();
  }
  if (reduceMq) {
    if (typeof reduceMq.addEventListener === "function") reduceMq.addEventListener("change", handleReduceMotionChange);
    else if (typeof reduceMq.addListener === "function") reduceMq.addListener(handleReduceMotionChange);
  }

  function initAmbientFx() {
    if (REDUCE_MOTION || !T || !scene || !K || ambientFx) return;
    const count = LOW_POWER ? 14 : 36;
    const positions = new Float32Array(count * 3);
    const meta = new Array(count);
    const rnd = rng(0x51a7);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = ROOM.xMin + 0.35 + rnd() * (ROOM.W - 0.7);
      positions[i3 + 1] = 0.18 + rnd() * (ROOM.H - 0.42);
      positions[i3 + 2] = ROOM.zMin + 0.3 + rnd() * (ROOM.D - 0.6);
      meta[i] = {
        vx: (rnd() - 0.5) * 0.075,
        vy: 0.006 + rnd() * 0.018,
        vz: (rnd() - 0.5) * 0.075,
        ph: rnd() * TAU,
        drift: 0.25 + rnd() * 0.55
      };
    }
    const sprite = K.texFromCanvas(K.makeCanvas(64, 64, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gr.addColorStop(0, "rgba(255,250,240,0.95)");
      gr.addColorStop(0.35, "rgba(255,242,222,0.55)");
      gr.addColorStop(1, "rgba(255,242,222,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
    }), { wrap: false, srgb: false });
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(positions, 3));
    const mat = new T.PointsMaterial({
      map: sprite, color: 0xfff0d8, size: 0.05, sizeAttenuation: true,
      transparent: true, opacity: 0.4, depthWrite: false, blending: T.AdditiveBlending
    });
    const points = new T.Points(geo, mat);
    points.name = "ambient-dust";
    points.frustumCulled = false;
    points.renderOrder = 4;
    points.raycast = function () {};
    scene.add(points);
    ambientFx = { points, material: mat, texture: sprite, positions, meta, count, lastTick: 0 };
    ambientDebug();
  }

  function updateAmbient(now, dt) {
    if (!ambientFx || REDUCE_MOTION || document.hidden) return false;
    const t = now * 0.001;
    const { points, material, positions, meta, count } = ambientFx;
    const xMin = ROOM.xMin + 0.22, xMax = ROOM.xMax - 0.22;
    const yMin = 0.12, yMax = ROOM.H - 0.12;
    const zMin = ROOM.zMin + 0.22, zMax = ROOM.zMax - 0.22;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3, m = meta[i];
      let x = positions[i3] + (m.vx + Math.sin(t * m.drift + m.ph) * 0.012) * dt;
      let y = positions[i3 + 1] + (m.vy + Math.sin(t * 0.33 + m.ph * 1.7) * 0.006) * dt;
      let z = positions[i3 + 2] + (m.vz + Math.cos(t * m.drift * 0.8 + m.ph) * 0.012) * dt;
      if (x > xMax) x = xMin; else if (x < xMin) x = xMax;
      if (y > yMax) y = yMin; else if (y < yMin) y = yMax;
      if (z > zMax) z = zMin; else if (z < zMin) z = zMax;
      positions[i3] = x; positions[i3 + 1] = y; positions[i3 + 2] = z;
    }
    points.geometry.attributes.position.needsUpdate = true;
    material.opacity = 0.36 + Math.sin(t * 0.42) * 0.07;

    /* item sway + per-item lamp flicker metadata (group.userData.hbMotion) */
    let itemFlicker = null;
    for (let k = 0; k < state.items.length; k++) {
      const it = state.items[k];
      const g = it && it.group;
      if (!g) continue;
      const fx = g.userData && g.userData.hbMotion;
      if (!fx) continue;
      const list = Array.isArray(fx) ? fx : [fx];
      for (let j = 0; j < list.length; j++) {
        const m = list[j];
        if (!m || typeof m !== "object") continue;
        if (m.type === "sway") {
          const layer = (it.def && it.def.layer) || "floor";
          if (layer === "wall" || layer === "ceiling") continue;
          const amp = clamp(Number(m.amp) || 0.02, 0, 0.09);
          const speed = Math.max(0.05, Number(m.speed) || 1.1);
          const phase = Number.isFinite(Number(m.phase)) ? Number(m.phase) : (k + 1) * 0.73;
          g.rotation.z = Math.sin(t * speed + phase) * amp;
          g.rotation.x = Math.cos(t * speed * 0.82 + phase * 1.3) * amp * 0.55;
        } else if (m.type === "flicker" && it.lampEntry) {
          const amp = clamp(Number(m.amp) || 0.06, 0, 0.35);
          const speed = Math.max(0.05, Number(m.speed) || 2);
          if (!itemFlicker) itemFlicker = new Map();
          const prev = itemFlicker.get(it.lampEntry) || { amp: 0, speed, phase: (k + 1) * 1.37 };
          prev.amp = Math.max(prev.amp, amp);
          prev.speed = speed;
          itemFlicker.set(it.lampEntry, prev);
        }
      }
    }

    if (!lightTween && world && world.lampEntries) {
      for (let i = 0; i < world.lampEntries.length; i++) {
        const entry = world.lampEntries[i];
        if (!entry || !entry.light) continue;
        const baseL = entry.fxLight != null ? entry.fxLight : entry.light.intensity;
        const baseE = entry.fxEmissive != null ? entry.fxEmissive : ((entry.mats[0] && entry.mats[0].emissiveIntensity) || 0);
        const seed = i * 1.73 + 0.4;
        let factor = 1 + Math.sin(t * 5.3 + seed) * 0.026 + Math.sin(t * 11.9 + seed * 2.1) * 0.018 + Math.sin(t * 2.1 + seed * 0.7) * 0.016;
        const extra = itemFlicker && itemFlicker.get(entry);
        if (extra) factor += Math.sin(t * extra.speed + extra.phase) * extra.amp + Math.sin(t * extra.speed * 2.13 + extra.phase * 1.9) * extra.amp * 0.35;
        factor = Math.max(0.35, factor);
        entry.light.intensity = baseL * factor;
        const em = baseE * factor;
        if (entry.mats) entry.mats.forEach(mat => { mat.emissiveIntensity = em; });
      }
    }
    return true;
  }

  function updateSpawnAnims(now) {
    if (!spawnAnims.length) return false;
    for (let i = spawnAnims.length - 1; i >= 0; i--) {
      const a = spawnAnims[i];
      const p = clamp((now - a.start) / a.dur, 0, 1);
      const c1 = 1.35, c3 = c1 + 1;
      const e = 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
      a.group.scale.setScalar(p >= 1 ? 1 : 0.84 + 0.16 * e);
      if (p >= 1) {
        spawnAnims.splice(i, 1);
        if (renderer && renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
      }
    }
    return true;
  }

  function updateLightTween(now) {
    if (!lightTween) return false;
    const tw = lightTween;
    const p = clamp((now - tw.start) / tw.dur, 0, 1);
    const e = 1 - Math.pow(1 - p, 3);
    const lerp = (a, b) => a + (b - a) * e;
    sun.intensity = lerp(tw.from.sun, tw.to.sun);
    hemi.intensity = lerp(tw.from.hemi, tw.to.hemi);
    ambient.intensity = lerp(tw.from.ambient, tw.to.ambient);
    fillLight.intensity = lerp(tw.from.fill, tw.to.fill);
    bounceLight.intensity = lerp(tw.from.bounce, tw.to.bounce);
    renderer.toneMappingExposure = lerp(tw.from.exposure, tw.to.exposure);
    if (world.shojiMat) world.shojiMat.emissiveIntensity = lerp(tw.from.shoji, tw.to.shoji);
    if (world.lanternGlowMat) world.lanternGlowMat.emissiveIntensity = lerp(tw.from.lantern, tw.to.lantern);
    tw.lamps.forEach(l => {
      l.entry.light.intensity = lerp(l.fromLight, l.light);
      const em = lerp(l.fromEmissive, l.emissive);
      l.entry.mats.forEach(m => { m.emissiveIntensity = em; });
    });
    if (p >= 1) lightTween = null;
    return true;
  }

  /* ---------- renderer and sizing ---------- */
  function softwareGL() {
    try {
      const probe = document.createElement("canvas");
      const gl = probe.getContext("webgl") || probe.getContext("experimental-webgl");
      if (!gl) return true;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return /swiftshader|llvmpipe|software|swangle|basic render/i.test(String(name));
    } catch (e) { return true; }
  }

  function buildEnvironment() {
    if (renderer && renderer.isSoftRenderer) return;
    try {
      const pm = new T.PMREMGenerator(renderer);
      const envScene = new T.Scene();
      const cv = K.makeCanvas(1024, 512, (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h);
        gr.addColorStop(0, "#dfeaf5"); gr.addColorStop(0.42, "#a9c0d4"); gr.addColorStop(0.5, "#e8d8bd");
        gr.addColorStop(0.55, "#6d6253"); gr.addColorStop(1, "#2a2520");
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        const rg = g.createRadialGradient(w * 0.28, h * 0.3, 4, w * 0.28, h * 0.3, w * 0.24);
        rg.addColorStop(0, "rgba(255,248,228,1)"); rg.addColorStop(0.35, "rgba(255,244,220,.65)"); rg.addColorStop(1, "rgba(255,244,220,0)");
        g.fillStyle = rg; g.fillRect(0, 0, w, h);
        g.fillStyle = "rgba(255,242,220,.95)"; g.fillRect(w * 0.6, h * 0.34, w * 0.17, h * 0.2);
      });
      const tex = K.texFromCanvas(cv, { wrap: false });
      tex.mapping = T.EquirectangularReflectionMapping;
      envScene.background = tex;
      const rt = pm.fromScene(envScene, 0.03);
      scene.environment = rt.texture;
      pm.dispose();
      tex.dispose();
    } catch (e) { console.warn("Environment map skipped", e); }
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (w < 2 || h < 2 || !renderer) return;
    const baseDpr = Math.min(window.devicePixelRatio || 1, LOW_POWER ? 1 : 1.8);
    const pixelCap = Math.sqrt((LOW_POWER ? 1e6 : 2.7e6) / (w * h));
    renderer.setPixelRatio(Math.max(0.6, Math.min(baseDpr, pixelCap)));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.98 ? 38 : 33;
    camera.updateProjectionMatrix();
    applyCamera();
    requestRender(false);
  }

  let rafId = 0;
  function frame(now) {
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.06, Math.max(0.001, (now - (lastDraw || now)) / 1000));
    const moving = updateCamera(dt);
    let tweenActive = false, popActive = false, ambientTick = false;
    if (ready) {
      tweenActive = updateLightTween(now);
      popActive = updateSpawnAnims(now);
      if (ambientFx && !REDUCE_MOTION && !document.hidden) {
        const interval = LOW_POWER ? 1000 / 10 : 1000 / 14;
        if (!ambientFx.lastTick) ambientFx.lastTick = now - interval;
        if (now - ambientFx.lastTick >= interval) {
          const adt = Math.min(0.2, Math.max(0.001, (now - ambientFx.lastTick) / 1000));
          ambientFx.lastTick = now;
          if (updateAmbient(now, adt)) ambientTick = true;
        }
      } else if (ambientFx && document.hidden) {
        ambientFx.lastTick = 0;
      }
      if (tweenActive || popActive || ambientTick) needsRender = true;
    }
    if (ready && !needsRender && !moving) return;
    lastDraw = now;
    needsRender = false;
    renderer.render(scene, camera);
    if (!ready) {
      if (renderer.shadowMap) { renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = false; }
      ready = true;
      if (!hadSavedDesign) { hadSavedDesign = true; persist(); }
      setLoad(100, "Ready");
      docEl.classList.add("studio-ready");
      app.dataset.ready = "true";
      const dbg = window.__studio || (window.__studio = {});
      dbg.readyMs = Math.round(performance.now() - bootStart);
      if (CAT) {
        window.setTimeout(() => {
          maybeGeneratePresets();
          window.setTimeout(() => CAT.startThumbnails(), LOW_POWER ? 420 : 260);
        }, LOW_POWER ? 140 : 60);
      }
    }
  }

  /* ---------- boot ---------- */
  async function boot() {
    bootStart = performance.now();
    setLoad(5, "Setting up the studio");
    if (!window.THREE) { showFail("The 3D library could not load. Check your connection and reload."); return; }

    T = window.THREE;
    try {
      const hp = new URLSearchParams(location.search);
      const wanted = getHouse(hp.get("home") || hp.get("house") || "");
      if (wanted) {
        state.house = wanted.id;
        saveKey = "hb-studio-v1:house:" + wanted.id;
        const st = houseStarter(wanted);
        state.wall = st.wall; state.floor = st.floor; state.light = st.light;
        state.trim = st.trim; state.accentWall = st.accentWall; state.accent = st.accent;
        state.garden = st.garden; state.preset = st.setId;
      }
    } catch (e) { /* no house parameter */ }
    const glOK = window.HBSoftRenderer ? window.HBSoftRenderer.canUseWebGL() : true;
    const softwareProbe = softwareGL();
    LOW_POWER = matchMedia("(max-width: 900px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || softwareProbe || !glOK;

    renderer = null;
    if (glOK) {
      try {
        renderer = new T.WebGLRenderer({ canvas, antialias: !LOW_POWER, powerPreference: "high-performance" });
      } catch (e) {
        console.warn("Studio WebGL unavailable, using the Canvas 2D fallback", e);
        renderer = null;
      }
    }
    if (!renderer) {
      if (!window.HBSoftRenderer) {
        showFail("Your browser could not start the room view. Try a newer browser.");
        return;
      }
      try {
        renderer = window.HBSoftRenderer.create(T, canvas, { label: "studio" });
      } catch (e2) {
        console.error("Studio fallback renderer unavailable", e2);
        showFail("Your browser could not start the room view. Try a newer browser.");
        return;
      }
      LOW_POWER = true;
    }
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = LOW_POWER ? T.PCFShadowMap : T.PCFSoftShadowMap;
    MAX_ANISO = Math.min(LOW_POWER ? 8 : 16, renderer.capabilities.getMaxAnisotropy());

    scene = new T.Scene();
    camera = new T.PerspectiveCamera(33, 1, 0.1, 150);

    await loadAllTextures();
    if (ready) return;
    setLoad(74, "Building the room");
    buildKit();
    setLoad(84, "Setting the light");
    buildLightsEnv();
    buildWorld();
    initAmbientFx();
    if (window.HBStudioCatalog && typeof window.HBStudioCatalog.init === "function") {
      CAT = window.HBStudioCatalog.init(K, { env: scene.environment, low: LOW_POWER });
      if (CAT) CAT.onThumb(onThumbReady);
    }
    restore();
    initRay();
    applying = true;
    applyStateAll();
    restoreSavedItems();
    applying = false;
    const bootHouse = getHouse(state.house);
    if (!hadSavedDesign && CAT) {
      if (bootHouse) {
        applyHouseStarter({ noHistory: true, silent: true, boot: true });
      } else {
        const startSet = SETS[0];
        if (startSet) {
          applying = true;
          applyWall(startSet.wall, { save: false });
          applyFloor(startSet.floor, { save: false });
          applyLight(startSet.light, { save: false });
          clearAllItems();
          buildSetItems(startSet);
          state.preset = startSet.id;
          applying = false;
          updateCount(); syncCardPressed(); syncPresetCards();
        }
      }
    }

    initUI();
    initPointer();
    updateHouseUI();
    setTab("sets");
    setCamera("corner", true);
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
    window.addEventListener("resize", resize);

    setLoad(94, "Finishing touches");
    /* first frame is drawn in frame(); mark UI ready before the reveal */
    ready = false;
    rafId = requestAnimationFrame(frame);

    const dbg = window.__studio = {
      get scene() { return scene; }, get camera() { return camera; }, get renderer() { return renderer; }, get soft() { return !!(renderer && renderer.isSoftRenderer); }, get textures() { return rawTex; },
      get world() { return world; }, get catalog() { return CAT; }, state, history, SETS, WALLS, FLOORS, LIGHTS, TRIMS, ACCENTS, ACCENT_WALLS, GARDENS,
      applyWall, applyFloor, applyLight, applyTrim, applyAccentWall, applyAccentColor, applyGarden, setCamera, setTab, resetRoom,
      applyPreset: applyPresetById, applyHouseStarter, selectHouse, surpriseMe, exportImage,
      getHouseList: getHouses, get house() { return getHouse(state.house); },
      houseStarter: (id) => { const hh = getHouse(id) || getHouse(state.house); return hh ? houseStarter(hh) : null; },
      get saveKey() { return saveKey; },
      get presetThumbs() { return presetThumbs; },
      get presetGen() { return { tried: presetGenTried, scheduled: presetGenScheduled, failures: presetGenFailures }; },
      get cameraState() { return { cam, camGoal }; },
      get itemsGroup() { return itemsGroup; },
      get place() { return place; },
      items: {
        startPlacement, movePlace, rotatePlace, confirmPlacement, cancelPlacement, selectItem, deselect, removeSelected, changeItemColor, rotateSelected,
        undo: undoLast, isFree, findFreeSpot, clampItemPos, slotTaken, wallSlots: WALL_SLOTS,
        get selectedItem() { return selectedItem(); }
      }
    };
    ambientDebug();
    if (window.HBStudioItems) window.HBStudioItems.attach(dbg);
  }

  function buildLightsEnv() {
    buildEnvironment();
  }

  window.HBStudioApp = { state, history, showToast, persist, $, $$, clamp, getKit: () => K, getScene: () => scene };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
