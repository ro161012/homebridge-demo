/* HomeBridge portal — sample data, navigation and demo interactions */
"use strict";

const tourHref = h => !h.tour ? "#" : h.id === "kamiyama" ? "tour.html" : "tour-house.html?home=" + encodeURIComponent(h.id);

/* Lightweight animation event hook. Never let a motion listener break app logic. */
function hbEmit(name, detail) {
  try {
    if (typeof CustomEvent === "function") document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  } catch (e) { /* motion hooks are optional */ }
}

/* Warm only the shared 3D library when the browser is idle. Scene files warm on
   hover, focus or touch of a tour link, so the portal stays light on slow links. */
const TOUR_SCENE_IDS = ["shimanto","kozagawa","iiyama","hokuto","minamikyushu"];
const tourWarmed = new Set();
function connectionSlow() {
  const c = navigator.connection;
  return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")));
}
function warmTourAssets(target, priority) {
  if (connectionSlow()) return;
  const urls = ["assets/vendor/three.min.js", "tour-engine.js?v=20261217h"];
  if (target === "kamiyama") urls.push("tour-scenes/kamiyama.js?v=20261217h");
  else if (target && TOUR_SCENE_IDS.includes(target)) urls.push(`tour-scenes/${target}.js?v=20261217h`);
  urls.forEach(url => {
    if (tourWarmed.has(url)) return;
    tourWarmed.add(url);
    fetch(url, { priority: priority || "low" }).catch(() => {});
  });
}
function initTourWarm() {
  const trigger = e => {
    const a = e.target && e.target.closest && e.target.closest('a[href*="tour"]');
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const m = href.match(/[?&]home=([^&#]+)/);
    const target = m ? decodeURIComponent(m[1]).toLowerCase() : (href.indexOf("tour.html") !== -1 ? "kamiyama" : "");
    warmTourAssets(target, "high");
  };
  document.addEventListener("pointerover", trigger, { passive: true });
  document.addEventListener("focusin", trigger);
  document.addEventListener("touchstart", trigger, { passive: true });
  const go = () => warmTourAssets("", "low");
  const idle = () => { if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 1200); };
  if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
}

const DATA = {
  fees: { assessment: 50000, coordination: 350000, renovation: 600000 },
  prefectures: ["Tokushima","Wakayama","Kochi","Nagano","Yamanashi","Kagoshima","Ehime","Oita","Yamaguchi","Kagawa","Shimane","Akita"],
  listings: [
    {
      id:"kamiyama", title:"Hillside kominka with irori hearth", town:"Kamiyama", pref:"Tokushima",
      price:1800000, reno:3200000, size:128, rooms:5, year:1958, move:3, tour:true,
      land:620, structure:"Post-and-beam cedar frame", parking:"2 cars", water:"Municipal water; septic tank",
      heating:"Irori hearth and new heat pump", access:"10 min to Kamiyama town centre; 50 min to Tokushima city", ref:"HB-KM-01",
      accessList:["Kamiyama town centre: 10 min by car","JR Tokushima Station: 50 min by car","Tokushima Airport: 55 min by car","Supermarket and clinic: within 10 min by car"],
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Gassho-zukuri_farmhouse-01.jpg/1280px-Gassho-zukuri_farmhouse-01.jpg",
      blurb:"A 1950s farmhouse above the Akui River valley, with original cedar beams and a sunken irori hearth in the main room. The renovation covers new tatami, a rebuilt kitchen and bath, insulation and roof work.",
      works:["New tatami in three rooms","Kitchen and bath rebuilt","Insulation and double glazing","Thatch roof repaired"]
    },
    {
      id:"kozagawa", title:"River-view house near the coast", town:"Kozagawa", pref:"Wakayama",
      price:1200000, reno:2600000, size:96, rooms:4, year:1974, move:3, tour:true,
      land:380, structure:"Timber frame with tiled roof", parking:"3 cars", water:"Municipal water; septic tank",
      heating:"Heat pumps", access:"12 min to Koza Station; 20 min to the Pacific coast", ref:"HB-KZ-02",
      accessList:["Koza Station: 12 min by car","Pacific coast: 20 min by car","Tanabe city centre: 35 min by car","Shop and clinic: within 10 min by car"],
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Old_Main_House_of_the_Ando_Family_%28%E6%97%A7%E5%AE%89%E8%97%A4%E5%AE%B6%E4%BD%8F%E5%AE%85%E4%B8%BB%E5%B1%8B%29_in_Jidayubori_Park%27s_Old_Farmhouse_Garden_%28%E6%AC%A1%E5%A4%A7%E5%A4%AB%E5%A0%80%E5%85%AC%E5%9C%92%E6%B0%91%E5%AE%B6%E5%9C%92%29_-_panoramio.jpg/1280px-Old_Main_House_of_the_Ando_Family_%28%E6%97%A7%E5%AE%89%E8%97%A4%E5%AE%B6%E4%BD%8F%E5%AE%85%E4%B8%BB%E5%B1%8B%29_in_Jidayubori_Park%27s_Old_Farmhouse_Garden_%28%E6%AC%A1%E5%A4%A7%E5%A4%AB%E5%A0%80%E5%85%AC%E5%9C%92%E6%B0%91%E5%AE%B6%E5%9C%92%29_-_panoramio.jpg",
      blurb:"A tiled-roof family home on the Koza River, about 20 minutes from the Pacific coast. Solid structure with dated interiors and a straightforward renovation.",
      works:["Bathroom replaced","Floors refinished","Exterior walls repainted"]
    },
    {
      id:"shimanto", title:"Farmhouse with its own rice field", town:"Shimanto", pref:"Kochi",
      price:900000, reno:3800000, size:142, rooms:6, year:1962, move:4, tour:true,
      land:1260, structure:"Traditional timber frame", parking:"4 cars", water:"Private well; municipal water available",
      heating:"Wood stove and heat pump", access:"18 min to Ekawasaki Station; 35 min to Shimanto city", ref:"HB-SM-03",
      accessList:["Ekawasaki Station: 18 min by car","Shimanto city centre: 35 min by car","Kochi Airport: about 100 min by car","Rice field and river: on site"],
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/71-1221a_Kyoto_Hamasaka%2C_Japan_1971_%2851371250636%29.jpg/1280px-71-1221a_Kyoto_Hamasaka%2C_Japan_1971_%2851371250636%29.jpg",
      blurb:"A large farmhouse on the Shimanto River with a 600 m² rice field included. The biggest renovation in the sample set, and the lowest asking price.",
      works:["Foundation reinforced","Kitchen and bath rebuilt","Septic system installed","Roof repaired"]
    },
    {
      id:"iiyama", title:"Snow-country house near the slopes", town:"Iiyama", pref:"Nagano",
      price:2500000, reno:2900000, size:115, rooms:5, year:1980, move:3, tour:true,
      land:510, structure:"Timber frame with steep thatched roof", parking:"2 cars", water:"Municipal water; septic tank",
      heating:"New heat pump and floor heating", access:"15 min to Iiyama Station; 25 min to two ski areas", ref:"HB-IY-04",
      accessList:["Iiyama Station: 15 min by car","Two ski areas: within 25 min by car","Nagano city: about 45 min by car","Shop and clinic: within 10 min by car"],
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Chiiori_House_Winter.jpg/1280px-Chiiori_House_Winter.jpg",
      blurb:"A traditional snow-country house with a steep thatched roof built for heavy snow, 15 minutes from two ski areas. Popular with buyers who work remotely and want a base for winter.",
      works:["Heating system replaced","Windows replaced","Interior repainted"]
    },
    {
      id:"hokuto", title:"Fuji-view townhouse near the station", town:"Hokuto", pref:"Yamanashi",
      price:3800000, reno:1900000, size:88, rooms:3, year:1991, move:2, tour:true,
      land:290, structure:"Two-storey timber frame", parking:"1 car", water:"Municipal water and sewer",
      heating:"Heat pump", access:"8 min on foot to the JR station; 90 min to Tokyo by train", ref:"HB-HK-05",
      accessList:["JR station: 8 min on foot","Kofu city centre: about 35 min by train","Tokyo: about 90 min by train","Shop and clinic: within 10 min by car"],
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Fujiyoshida_-_Fujiyoshida6763.jpg/1280px-Fujiyoshida_-_Fujiyoshida6763.jpg",
      blurb:"A compact two-storey town house on a quiet back street, with Mount Fuji closing the view at the end of the road. The light renovation covers the kitchen, flooring and front windows, so it has the fastest move-in in the sample set.",
      works:["Kitchen updated","New flooring","Front windows replaced"]
    },
    {
      id:"minamikyushu", title:"Tea-field house with a garden", town:"Minamikyushu", pref:"Kagoshima",
      price:600000, reno:3100000, size:104, rooms:4, year:1968, move:3, tour:true,
      land:760, structure:"Single-storey timber frame", parking:"2 cars", water:"Municipal water; septic tank",
      heating:"Heat pump", access:"15 min to the JR station; 20 min to Chiran town centre", ref:"HB-MK-06",
      accessList:["JR station: 15 min by car","Chiran town centre: about 20 min by car","Kagoshima city: about 45 min by car","Shop and clinic: within 10 min by car"],
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Shinden_Rest_House_in_tea_fields_-_Korakuen_%28Okayama%29_-_DSC01549.JPG/1280px-Shinden_Rest_House_in_tea_fields_-_Korakuen_%28Okayama%29_-_DSC01549.JPG",
      blurb:"A single-story house among green tea fields, with a walled garden and stone lantern. Warm winters and the lowest all-in total in the sample.",
      works:["Roof tiles replaced","Bath rebuilt","Garden wall repaired"]
    }
  ],
  steps: {
    buyer: [
      { t:"Consultation", s:"Free, online", fee:"Free", what:["Video call about your budget, location and plans","We explain how buying a home in Japan works for foreigners"], who:"HomeBridge coordinator" },
      { t:"Property match", s:"Translated listings", fee:"Included", what:["We shortlist vacant homes that fit your needs","Translated listings, photos and a live video walkthrough"], who:"HomeBridge coordinator" },
      { t:"True-Cost Report", s:"Know the total first", fee:"¥50,000", what:["Architect inspection of the home you choose","Fixed renovation quote, ownership check, hazard and rebuilding limits"], who:"Licensed inspector and architect" },
      { t:"Purchase", s:"One coordinator", fee:"¥350,000", what:["Contract papers translated and explained in English","We schedule the licensed agent, judicial scrivener and tax professional"], who:"Licensed agent and judicial scrivener" },
      { t:"Move-in", s:"About 3 months", fee:"¥600,000", what:["We manage the renovation to the fixed quote","Final architect inspection, then utilities and local services set up"], who:"Licensed contractors and architect" }
    ],
    owner: [
      { t:"List for free", s:"5 minutes online", fee:"Free", what:["Tell us where the home is and its condition","Upload a few photos from your phone"], who:"You" },
      { t:"Verification", s:"Local check", fee:"Free", what:["A coordinator and licensed local agent confirm ownership","We note repairs the home will need"], who:"HomeBridge and a licensed agent" },
      { t:"Go live", s:"Seen worldwide", fee:"Free", what:["Your home appears to foreign buyers in English","Photos and a video walkthrough are added"], who:"HomeBridge coordinator" },
      { t:"Buyer found", s:"True-Cost Report", fee:"Free", what:["A buyer pays for an inspection and fixed quote","You get a clear offer, explained in Japanese"], who:"Buyer, inspector, licensed agent" },
      { t:"Sale closes", s:"Home in use again", fee:"Free", what:["The licensed agent and scrivener handle the sale","Your home has a new family, and the town a new resident"], who:"Licensed agent and judicial scrivener" }
    ]
  }
};

/* Local WebP copies of the Wikimedia photos; photo credits stay in the page footer. */
const LOCAL_PHOTOS = {
  kamiyama: "assets/photos/kamiyama-720.webp",
  kozagawa: "assets/photos/kozagawa-720.webp",
  shimanto: "assets/photos/shimanto-720.webp",
  iiyama: "assets/photos/iiyama-720.webp",
  hokuto: "assets/photos/hokuto-720.webp",
  minamikyushu: "assets/photos/minamikyushu-720.webp"
};
DATA.listings.forEach(h => { if (LOCAL_PHOTOS[h.id]) h.photo = LOCAL_PHOTOS[h.id]; });
const F = DATA.fees;
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const yen = value => "¥" + Math.round(value).toLocaleString("en-US");
const totalOf = h => h.price + h.reno + F.assessment + F.coordination + F.renovation;
const num = n => Number(n || 0).toLocaleString("en-US");
const yenShort = value => {
  const millions = Math.round(value / 100000) / 10;
  return "¥" + (Number.isInteger(millions) ? millions : millions.toFixed(1)) + "M";
};

const KEYS = { owner:"hb-demo-owner-listings", saved:"hb-demo-shortlist", view:"hb-demo-view", demo:"hb-demo-dismissed" };
const readStored = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; }
};
const writeStored = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

let ownerListings = readStored(KEYS.owner, []);
if (!Array.isArray(ownerListings)) ownerListings = [];
let saved = new Set(Array.isArray(readStored(KEYS.saved, [])) ? readStored(KEYS.saved, []) : []);
const allListings = () => [...ownerListings, ...DATA.listings];
const isComparable = h => !h.pending;

const state = {
  side: "buyer",
  step: 0,
  page: 0,
  photos: [],
  view: ["grid","list"].includes(readStored(KEYS.view, "grid")) ? readStored(KEYS.view, "grid") : "grid",
  filters: { query:"", pref:"", budget:7000000, rooms:0, sort:"total", tourOnly:false },
  match: { budget:"0", rooms:"0", priority:"total" },
  lastFocus: null,
  bookReturnFocus: null,
  toastTimer: null,
  processLockUntil: 0,
  processTargetY: null,
  processLockTimer: 0,
  proofIndex: -1
};
const REDUCE_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const scrollMode = () => REDUCE_MOTION ? "auto" : "smooth";

const houseIcon = `<svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16 16 5l13 11M7 15v12h18V15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 27v-8h6v8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
const heartIcon = `<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

function imageHTML(h) {
  const src = h.photo || (h.photos && h.photos[0]);
  if (src) return `<img src="${esc(src)}" alt="Photograph of ${esc(h.title)}" loading="lazy" decoding="async">`;
  return `<div class="img-placeholder" role="img" aria-label="Illustration of a rural house">${houseIcon}</div>`;
}
function thumbHTML(h) {
  const src = h.photo || (h.photos && h.photos[0]);
  if (src) return `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`;
  return `<div class="img-placeholder" aria-hidden="true">${houseIcon}</div>`;
}
function saveButton(h, extraClass="") {
  const on = saved.has(h.id);
  const action = on ? "Remove from shortlist" : "Save to shortlist";
  return `<button class="${extraClass} save-btn" type="button" data-save="${esc(h.id)}" aria-pressed="${on}" aria-label="${action}: ${esc(h.title)}" title="${action}">${heartIcon}</button>`;
}

/* ---------- theme, header and routing ---------- */
function systemTheme() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function updateThemeButton() {
  const button = $("#themeToggle");
  if (!button) return;
  const active = document.documentElement.dataset.theme || systemTheme();
  const next = active === "dark" ? "light" : "dark";
  button.setAttribute("aria-label", `Switch to ${next} mode`);
  button.setAttribute("title", `Switch to ${next} mode`);
  $('meta[name="theme-color"]')?.setAttribute("content", active === "dark" ? "#061423" : "#f1f5f9");
}
function initTheme() {
  updateThemeButton();
  $("#themeToggle")?.addEventListener("click", () => {
    const active = document.documentElement.dataset.theme || systemTheme();
    const next = active === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("hb-theme", next); } catch {}
    updateThemeButton();
  });
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  media?.addEventListener?.("change", event => {
    let saved = null;
    try { saved = localStorage.getItem("hb-theme"); } catch {}
    if (saved === "light" || saved === "dark") return;
    document.documentElement.dataset.theme = event.matches ? "dark" : "light";
    updateThemeButton();
  });
}
function closeNav() {
  const nav = $("#siteNav"), toggle = $("#navToggle");
  nav?.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
}
function initHeader() {
  const toggle = $("#navToggle"), nav = $("#siteNav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.addEventListener("click", e => { if (e.target.closest("a, button")) closeNav(); });
  document.addEventListener("click", e => {
    if (nav?.classList.contains("is-open") && !e.target.closest(".site-header")) closeNav();
  });
  if (readStored(KEYS.demo, false)) $("#demoBar")?.classList.add("is-hidden");
  $("#demoDismiss")?.addEventListener("click", () => {
    $("#demoBar")?.classList.add("is-hidden");
    writeStored(KEYS.demo, true);
  });
}
const views = ["how","browse","list"];
let lastRoutedView = null;
function currentView() {
  const hash = location.hash.slice(1);
  return views.includes(hash) ? hash : "how";
}
function route() {
  const view = currentView();
  const viewChanged = view !== lastRoutedView;
  lastRoutedView = view;
  $$("[data-section]").forEach(section => { section.hidden = section.dataset.section !== view; });
  $$(".site-nav a[data-view]").forEach(link => {
    if (link.dataset.view === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.body.dataset.hbView = view;
  closeNav();
  if (view === "browse") renderGrid();
  state.processLockUntil = 0;
  state.processTargetY = null;
  window.clearTimeout(state.processLockTimer);
  state.proofIndex = -1;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    requestSceneUpdate();
    observeReveals();
    if (viewChanged) hbEmit("hb:viewchange", { view });
  });
}
function initRouting() {
  window.addEventListener("hashchange", route);
  document.addEventListener("click", e => {
    const viewLink = e.target.closest('a[href^="#"]');
    if (viewLink) {
      const id = viewLink.getAttribute("href").slice(1);
      if (views.includes(id) && location.hash === "#" + id) {
        e.preventDefault();
        route();
      }
    }
    const focusLink = e.target.closest("[data-focus]");
    if (!focusLink) return;
    const target = focusLink.dataset.focus;
    const href = focusLink.getAttribute("href") || "";
    const targetView = href.startsWith("#") && views.includes(href.slice(1)) ? href.slice(1) : "browse";
    if (location.hash !== "#" + targetView) location.hash = targetView;
    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: scrollMode(), block: "start" });
    }, 150);
  });
}

/* ---------- how it works: scroll-driven process ---------- */
function renderSteps(animate = false) {
  const steps = DATA.steps[state.side];
  state.step = Math.max(0, Math.min(state.step, steps.length - 1));
  const routeEl = $("#route");
  if (!routeEl) return;
  routeEl.innerHTML = steps.map((s, index) => `<button type="button" class="step" role="tab" aria-selected="${index === state.step}" aria-controls="stepDetail" tabindex="${index === state.step ? "0" : "-1"}" data-i="${index}"><span class="n">${String(index + 1).padStart(2, "0")}</span><b>${esc(s.t)}</b><small>${esc(s.s)}</small></button>`).join("");
  const activeStep = routeEl.querySelector('.step[aria-selected="true"]');
  if (activeStep && routeEl.scrollWidth > routeEl.clientWidth + 1) {
    const rail = routeEl.getBoundingClientRect(), tab = activeStep.getBoundingClientRect();
    const max = routeEl.scrollWidth - routeEl.clientWidth;
    const left = Math.max(0, Math.min(max, routeEl.scrollLeft + tab.left - rail.left - (routeEl.clientWidth - tab.width) / 2));
    routeEl.scrollTo({ left, behavior: animate && !REDUCE_MOTION ? "smooth" : "auto" });
  }
  const s = steps[state.step];
  const sideLabel = state.side === "buyer" ? "Your cost at this step" : "Cost to you";
  const detailEl = $("#stepDetail");
  if (detailEl) {
    detailEl.innerHTML = `<div class="detail-main">
      <div class="detail-top"><span class="mono">Step ${String(state.step + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}</span><span class="detail-who">${state.side === "buyer" ? "Buyer route" : "Owner route"}</span></div>
      <h3>${esc(s.t)}</h3>
      <p class="detail-sub">${esc(s.s)}</p>
      <ul>${s.what.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
    </div>
    <aside class="detail-ledger">
      <span class="mono">${sideLabel}</span>
      <div class="fee price">${esc(s.fee)}</div>
      <div class="ledger-who"><span class="mono">Handled by</span><b class="who">${esc(s.who)}</b></div>
      <div class="detail-actions">${state.step > 0 ? '<button type="button" class="btn btn-ghost btn-small" data-go="-1">← Previous</button>' : ""}${state.step < steps.length - 1 ? '<button type="button" class="btn btn-primary btn-small" data-go="1">Next step <span aria-hidden="true">→</span></button>' : `<a class="btn btn-primary btn-small" href="${state.side === "buyer" ? "#browse" : "#list"}">${state.side === "buyer" ? "Browse homes" : "List your home"} <span aria-hidden="true">→</span></a>`}</div>
    </aside>`;
    detailEl.classList.remove("is-swap");
    if (animate && !REDUCE_MOTION) { void detailEl.offsetWidth; detailEl.classList.add("is-swap"); }
  }
  $$(".side-toggle button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.side === state.side)));
  const stage = $("#processStage");
  if (stage) { stage.dataset.step = String(state.step); stage.dataset.stepLabel = String(state.step + 1).padStart(2, "0"); }
  const counter = $("#stepCounter");
  if (counter) counter.textContent = `${String(state.step + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}`;
  $$(".bp-node").forEach((node, index) => {
    const title = steps[index]?.t || "";
    node.setAttribute("aria-label", `Show step ${index + 1}${title ? ": " + title : ""}`);
    if (index === state.step) node.setAttribute("aria-current", "step");
    else node.removeAttribute("aria-current");
  });
  hbEmit("hb:stepchange", { step: state.step, side: state.side });
}
function initSteps() {
  $("#route").addEventListener("click", e => {
    const button = e.target.closest(".step");
    if (!button) return;
    seekProcessStep(Number(button.dataset.i));
  });
  $("#route").addEventListener("keydown", e => {
    if (!["ArrowRight","ArrowLeft","Home","End"].includes(e.key)) return;
    e.preventDefault();
    const steps = DATA.steps[state.side];
    let next = state.step;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = steps.length - 1;
    else next = Math.max(0, Math.min(steps.length - 1, state.step + (e.key === "ArrowRight" ? 1 : -1)));
    seekProcessStep(next, true);
  });
  $("#stepDetail").addEventListener("click", e => {
    const button = e.target.closest("[data-go]");
    if (!button) return;
    seekProcessStep(state.step + Number(button.dataset.go));
  });
  const blueprint = $(".blueprint");
  blueprint?.addEventListener("click", e => {
    const node = e.target.closest(".bp-node");
    if (node) seekProcessStep(Number(node.dataset.node));
  });
  blueprint?.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const node = e.target.closest(".bp-node");
    if (!node) return;
    e.preventDefault();
    seekProcessStep(Number(node.dataset.node));
  });
  $$(".side-toggle button").forEach(button => button.addEventListener("click", () => {
    if (state.side === button.dataset.side) return;
    state.side = button.dataset.side;
    state.step = 0;
    seekProcessStep(0);
  }));
}

/* ---------- scroll scenes, reveal and progress ---------- */
let revealObserver = null;
let sceneFrame = 0;
function processPinned() { return !REDUCE_MOTION; }
function proofPinned() { return !REDUCE_MOTION; }
function stepTargetTop(index) {
  const jack = $("#process");
  if (!jack) return 0;
  const total = Math.max(0, jack.offsetHeight - window.innerHeight);
  const steps = DATA.steps[state.side];
  return jack.getBoundingClientRect().top + window.scrollY + total * ((index + 0.5) / steps.length);
}
function cancelProcessSeek() {
  if (state.processTargetY === null && !state.processLockUntil) return;
  state.processTargetY = null;
  state.processLockUntil = 0;
  window.clearTimeout(state.processLockTimer);
  requestSceneUpdate();
}
function seekProcessStep(index, focusStep = false) {
  const steps = DATA.steps[state.side];
  const next = Math.max(0, Math.min(steps.length - 1, index));
  state.step = next;
  renderSteps(true);
  if (focusStep) $(`#route .step[data-i="${next}"]`)?.focus({ preventScroll: true });
  window.clearTimeout(state.processLockTimer);
  if (!processPinned()) {
    state.processTargetY = null;
    state.processLockUntil = 0;
    return;
  }
  const targetY = stepTargetTop(next);
  state.processTargetY = targetY;
  state.processLockUntil = performance.now() + 2600;
  state.processLockTimer = window.setTimeout(() => {
    state.processTargetY = null;
    state.processLockUntil = 0;
    requestSceneUpdate();
  }, 2700);
  window.scrollTo({ top: targetY, left: 0, behavior: scrollMode() });
}
function updateProcessScene() {
  const jack = $("#process"), stage = $("#processStage");
  if (!jack || !stage) return;
  if (!processPinned()) {
    state.processTargetY = null;
    state.processLockUntil = 0;
    window.clearTimeout(state.processLockTimer);
    stage.style.setProperty("--process-p", "0");
    return;
  }
  const total = jack.offsetHeight - window.innerHeight;
  if (total <= 0) { stage.style.setProperty("--process-p", "0"); return; }
  const raw = Math.min(1, Math.max(0, -jack.getBoundingClientRect().top / total));
  stage.style.setProperty("--process-p", raw.toFixed(4));
  if (state.processTargetY !== null) {
    const arrived = Math.abs(window.scrollY - state.processTargetY) <= 2;
    const expired = performance.now() > state.processLockUntil;
    if (!arrived && !expired) return;
    state.processTargetY = null;
    state.processLockUntil = 0;
    window.clearTimeout(state.processLockTimer);
  } else if (performance.now() < state.processLockUntil) return;
  const steps = DATA.steps[state.side];
  const idx = Math.min(steps.length - 1, Math.floor(raw * steps.length * 0.99999));
  if (idx !== state.step) { state.step = idx; renderSteps(true); }
}
function updateProofScene() {
  const jack = $("#proofJack"), stage = $("#proofStage"), viewport = $("#proofViewport"), track = $("#proofTrack");
  if (!jack || !stage || !viewport || !track) return;
  const slides = $$(".proof-slide", track);
  if (!slides.length) return;
  if (!proofPinned()) { track.style.transform = ""; stage.style.setProperty("--proof-p", "0"); return; }
  const total = jack.offsetHeight - window.innerHeight;
  const raw = total > 0 ? Math.min(1, Math.max(0, -jack.getBoundingClientRect().top / total)) : 0;
  const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
  track.style.transform = `translate3d(${(-raw * maxShift).toFixed(2)}px,0,0)`;
  stage.style.setProperty("--proof-p", raw.toFixed(4));
  const idx = Math.min(slides.length - 1, Math.round(raw * (slides.length - 1)));
  if (idx !== state.proofIndex) {
    state.proofIndex = idx;
    const counter = $("#proofCounter");
    if (counter) counter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  }
}
function updateHeaderProgress() {
  const root = document.documentElement;
  const max = Math.max(1, root.scrollHeight - window.innerHeight);
  root.style.setProperty("--scroll-p", Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4));
}
function updateHeroParallax() {
  const hero = $(".hero");
  if (!hero) return;
  hero.style.setProperty("--hero-y", Math.max(0, Math.min(12, window.scrollY * 0.035)).toFixed(2) + "px");
}
function updateScenes() {
  updateHeaderProgress();
  if (currentView() === "how") {
    updateHeroParallax();
    updateProcessScene();
    updateProofScene();
  }
}
function requestSceneUpdate() {
  if (sceneFrame) return;
  sceneFrame = requestAnimationFrame(() => { sceneFrame = 0; updateScenes(); });
}
function observeReveals() {
  const items = $$("[data-reveal]:not(.is-in)");
  if (!items.length) return;
  if (REDUCE_MOTION || !("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-in")); return; }
  if (!revealObserver) revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
  items.forEach(el => revealObserver.observe(el));
}
function initScenes() {
  window.addEventListener("scroll", requestSceneUpdate, { passive: true });
  window.addEventListener("resize", requestSceneUpdate);
  window.addEventListener("load", requestSceneUpdate);
  window.addEventListener("wheel", cancelProcessSeek, { passive: true });
  window.addEventListener("touchstart", cancelProcessSeek, { passive: true });
}

/* ---------- browse ---------- */
const DEFAULT_FILTERS = () => ({ query:"", pref:"", budget:7000000, rooms:0, sort:"total", tourOnly:false });
function isDefaultFilters() {
  const f = state.filters;
  return !f.query.trim() && !f.pref && Number(f.budget) === 7000000 && !Number(f.rooms) && !f.tourOnly;
}
function syncFilterControls() {
  const f = state.filters;
  const set = (selector, value) => { const el = $(selector); if (!el) return; if (String(el.value) !== String(value)) el.value = String(value); refreshCustomSelect(el); };
  set("#searchQuery", f.query);
  set("#fPref", f.pref);
  set("#fRooms", f.rooms);
  set("#fSort", f.sort);
  set("#fBudget", f.budget);
  refreshRange($("#fBudget"));
  const tour = $("#tourOnly"); if (tour) tour.checked = Boolean(f.tourOnly);
  const out = $("#budgetOut"); if (out) out.textContent = yen(f.budget);
  set("#hsPref", f.pref);
  set("#hsRooms", [4, 5].includes(Number(f.rooms)) ? f.rooms : 0);
  const hsBudget = $("#hsBudget");
  if (hsBudget) { hsBudget.value = Number(f.budget) === 5000000 ? "5000000" : Number(f.budget) === 6000000 ? "6000000" : "7000000"; refreshCustomSelect(hsBudget); }
  const collections = { all: isDefaultFilters(), tour: Boolean(f.tourOnly), budget: Number(f.budget) === 5000000, rooms: Number(f.rooms) >= 4 };
  $$("#collectionChips [data-collection]").forEach(button => button.setAttribute("aria-pressed", String(Boolean(collections[button.dataset.collection]))));
}
function populatePrefs() {
  const pref = $("#fPref");
  const options = `<option value="">All prefectures</option>` + [...new Set(DATA.listings.map(h => h.pref))].sort().map(p => `<option>${esc(p)}</option>`).join("");
  pref.innerHTML = options;
  $("#hsPref").innerHTML = options;
  $("#oPref").innerHTML = DATA.prefectures.map(p => `<option>${esc(p)}</option>`).join("");
  ["#fPref", "#hsPref", "#oPref"].forEach(selector => refreshCustomSelect($(selector)));
}
function matchesFilters(h) {
  const q = state.filters.query.trim().toLowerCase();
  if (q && !`${h.title} ${h.town} ${h.pref}`.toLowerCase().includes(q)) return false;
  if (state.filters.pref && h.pref !== state.filters.pref) return false;
  if (state.filters.rooms && h.rooms < Number(state.filters.rooms)) return false;
  if (state.filters.tourOnly && !h.tour) return false;
  if (!h.pending && totalOf(h) > Number(state.filters.budget)) return false;
  return true;
}
function listingCard(h, index = 0) {
  const allIn = h.pending ? "Pending review" : yen(totalOf(h));
  const feeTotal = F.assessment + F.coordination + F.renovation;
  const specs = [
    `${num(h.size)} m² house`,
    h.land ? `${num(h.land)} m² land` : "",
    `${esc(h.rooms)} rooms`,
    `Built ${esc(h.year)}`
  ].filter(Boolean).join(' <span aria-hidden="true">·</span> ');
  const priceNote = h.pending
    ? "Price and renovation quote are set after verification."
    : `Purchase ${yenShort(h.price)} + renovation ${yenShort(h.reno)} + fees ${yenShort(feeTotal)}`;

  return `<article class="listing-card" data-id="${esc(h.id)}" style="--i:${index}">
    <div class="listing-media">
      <button class="listing-image-btn" type="button" data-open="${esc(h.id)}" aria-label="View details for ${esc(h.title)}">${imageHTML(h)}</button>
      <span class="loc-chip">${esc(h.town)}, ${esc(h.pref)}</span>
      ${saveButton(h)}
      ${h.tour ? `<a class="tour-flag" href="${tourHref(h)}" aria-label="Open the 3D tour of ${esc(h.title)}"><i aria-hidden="true"></i> 3D tour</a>` : ""}
    </div>
    <div class="listing-body">
      <span class="listing-kicker">${h.pending ? "Owner listing" : "True-Cost home"} <i aria-hidden="true">/</i> ${h.pending ? "Pending verification" : "Fixed renovation quote"}</span>
      <button class="listing-title-btn" type="button" data-open="${esc(h.id)}">${esc(h.title)}</button>
      <p class="listing-specs">${specs}</p>
      <div class="price-row"><div><span class="price-label">${h.pending ? "Owner listing" : "All-in total"}</span><strong class="price-value ${h.pending ? "muted" : ""}">${allIn}</strong></div><span class="move-chip">${h.pending ? "Move-in: tbc" : h.move === 2 ? "~2 months" : `~${esc(h.move)} months`}</span></div>
      <p class="price-break">${priceNote}</p>
      <div class="listing-actions"><button class="card-more" type="button" data-open="${esc(h.id)}">View full ${h.pending ? "listing" : "costs"} <span aria-hidden="true">→</span></button>${h.tour ? `<a class="tour-link" href="${tourHref(h)}"><i aria-hidden="true"></i> Play 3D tour</a>` : ""}</div>
    </div>
  </article>`;
}
function sortListings(list) {
  return list.sort((a, b) => {
    if (a.pending !== b.pending) return a.pending ? -1 : 1;
    if (state.filters.sort === "size") return b.size - a.size;
    if (state.filters.sort === "move") return a.move - b.move;
    if (state.filters.sort === "year") return Number(b.year) - Number(a.year);
    return totalOf(a) - totalOf(b);
  });
}
function renderGrid() {
  const grid = $("#grid");
  if (!grid) return;
  const list = sortListings(allListings().filter(matchesFilters));
  syncFilterControls();
  $$(".budget-presets button").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.budget) === Number(state.filters.budget))));
  $("#resultCount").innerHTML = isDefaultFilters()
    ? `<b>${list.length}</b> home${list.length === 1 ? "" : "s"} for sale`
    : `<b>${list.length}</b> home${list.length === 1 ? "" : "s"} match your search`;
  grid.classList.toggle("is-list", state.view === "list");
  grid.innerHTML = list.length ? list.map((h, index) => listingCard(h, index)).join("") : `<div class="empty-grid"><b>No homes match those filters.</b><p>Try a higher budget, another prefecture or clear one filter.</p><button class="btn btn-primary btn-small" type="button" data-clear-filters>Clear all filters</button></div>`;
  $$(".view-switch button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.viewMode === state.view)));
  updateCompareButton();
  hbEmit("hb:gridrender", { count: list.length, view: state.view });
}
function updateCompareButton() {
  const button = $("#compareBtn");
  if (!button) return;
  const comparable = shortlistData().filter(isComparable).length;
  button.hidden = comparable < 2;
  button.innerHTML = `Compare <span>${comparable}</span>`;
}
function setView(view) {
  state.view = view === "list" ? "list" : "grid";
  writeStored(KEYS.view, state.view);
  renderGrid();
}
function resetFilters() {
  state.filters = DEFAULT_FILTERS();
  renderGrid();
}
function goToCatalog() {
  const scroll = () => $("#catalog")?.scrollIntoView({ behavior: scrollMode(), block: "start" });
  if (location.hash !== "#browse") {
    location.hash = "browse";
    window.setTimeout(scroll, 170);
  } else {
    scroll();
  }
}
function initBrowse() {
  populatePrefs();
  $("#searchQuery").addEventListener("input", e => { state.filters.query = e.target.value; renderGrid(); });
  $("#fPref").addEventListener("change", e => { state.filters.pref = e.target.value; renderGrid(); });
  $("#fRooms").addEventListener("change", e => { state.filters.rooms = Number(e.target.value); renderGrid(); });
  $("#fSort").addEventListener("change", e => { state.filters.sort = e.target.value; renderGrid(); });
  $("#fBudget").addEventListener("input", e => { state.filters.budget = Number(e.target.value); renderGrid(); });
  $("#tourOnly").addEventListener("change", e => { state.filters.tourOnly = e.target.checked; renderGrid(); });
  $("#clearFilters").addEventListener("click", resetFilters);
  $("#compareBtn").addEventListener("click", openShortlist);
  $("#savedBtn").addEventListener("click", openShortlist);
  $(".budget-presets")?.addEventListener("click", e => {
    const button = e.target.closest("[data-budget]");
    if (!button) return;
    state.filters.budget = Number(button.dataset.budget);
    renderGrid();
  });
  $("#collectionChips")?.addEventListener("click", e => {
    const button = e.target.closest("[data-collection]");
    if (!button) return;
    const kind = button.dataset.collection;
    if (kind === "all") { resetFilters(); return; }
    if (kind === "tour") state.filters.tourOnly = !state.filters.tourOnly;
    else if (kind === "budget") state.filters.budget = Number(state.filters.budget) === 5000000 ? 7000000 : 5000000;
    else if (kind === "rooms") state.filters.rooms = Number(state.filters.rooms) >= 4 ? 0 : 4;
    renderGrid();
  });
  $("#heroSearch")?.addEventListener("submit", e => {
    e.preventDefault();
    state.filters = {
      ...DEFAULT_FILTERS(),
      pref: $("#hsPref").value,
      budget: Number($("#hsBudget").value) || 7000000,
      rooms: Number($("#hsRooms").value) || 0
    };
    renderGrid();
    goToCatalog();
  });
  $(".search-quick")?.addEventListener("click", e => {
    const chip = e.target.closest("[data-quick]");
    if (!chip) return;
    state.filters = DEFAULT_FILTERS();
    if (chip.dataset.quick === "tour") state.filters.tourOnly = true;
    else if (chip.dataset.quick === "budget") state.filters.budget = 5000000;
    else if (chip.dataset.quick === "rooms") state.filters.rooms = 4;
    renderGrid();
    goToCatalog();
  });
  $$(".view-switch button").forEach(button => button.addEventListener("click", () => setView(button.dataset.viewMode)));
  $("#grid").addEventListener("click", e => {
    const save = e.target.closest("[data-save]");
    if (save) { toggleSaved(save.dataset.save); return; }
    const open = e.target.closest("[data-open]");
    if (open) { openDrawer(open.dataset.open); return; }
    if (e.target.closest("[data-clear-filters]")) resetFilters();
  });
}

/* ---------- shortlist ---------- */
function persistSaved() { writeStored(KEYS.saved, [...saved]); }
function syncSaveControls() {
  $$("[data-save]").forEach(button => {
    const home = allListings().find(h => h.id === button.dataset.save);
    const on = saved.has(button.dataset.save);
    const action = on ? "Remove from shortlist" : "Save to shortlist";
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", `${action}: ${home?.title || "home"}`);
    button.title = action;
    button.closest(".listing-card")?.classList.toggle("is-saved", on);
  });
  $$("[data-drawer-save]").forEach(button => {
    const on = saved.has(button.dataset.drawerSave);
    button.setAttribute("aria-pressed", String(on));
    button.innerHTML = `${heartIcon}<span>${on ? "Saved" : "Save home"}</span>`;
  });
  renderSavedCount();
}
function renderSavedCount() {
  const count = $("#savedCount");
  if (count) count.textContent = String(saved.size);
  const savedBtn = $("#savedBtn");
  if (savedBtn) savedBtn.setAttribute("aria-label", `Open shortlist, ${saved.size} saved home${saved.size === 1 ? "" : "s"}`);
  updateCompareButton();
}
function toggleSaved(id) {
  if (!allListings().some(h => h.id === id)) return;
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  persistSaved();
  syncSaveControls();
  if (!$("#shortlistModal").hidden) renderShortlistBody();
  const comparable = shortlistData().filter(isComparable).length;
  if (comparable >= 2) showToast(`${comparable} homes saved. Ready to compare.`, "Compare", openShortlist);
  else if (saved.size === 1) showToast("Saved. Add one more home to compare.", "Open shortlist", openShortlist);
  else if (saved.size > 1) showToast(`${saved.size} homes saved. Add one verified home to compare.`, "Open shortlist", openShortlist);
  else showToast("Removed from your shortlist.");
}
function shortlistData() { return [...saved].map(id => allListings().find(h => h.id === id)).filter(Boolean); }
function openShortlist() {
  const modal = $("#shortlistModal");
  hideToast();
  state.lastFocus = document.activeElement;
  renderShortlistBody();
  modal.hidden = false;
  document.body.classList.add("modal-open");
  $(".modal-close", modal)?.focus();
  hbEmit("hb:modalopen", { modal: "shortlist" });
}
function closeShortlist(restore = true) {
  const modal = $("#shortlistModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if ($("#detailModal").hidden && $("#bookModal").hidden) document.body.classList.remove("modal-open");
  if (restore && state.lastFocus?.focus) state.lastFocus.focus();
  hbEmit("hb:modalclose", { modal: "shortlist" });
}
function shortlistEmpty() {
  return `<div class="shortlist-empty"><b>Your shortlist is empty.</b><p>Tap the heart on any home to keep it here. Save two homes to compare the purchase price, renovation quote and fees side by side.</p><button class="btn btn-primary btn-small" type="button" data-shortlist-browse>Browse homes</button></div>`;
}
function renderShortlistBody() {
  const body = $("#shortlistBody");
  if (!body) return;
  const list = shortlistData();
  const comparable = list.filter(isComparable);
  let html = `<h2 id="shortlistTitle">Your shortlist</h2><p class="shortlist-lede">${list.length ? "Keep the homes you like, then compare the real totals." : "A simple place to keep the homes you want to revisit."}</p>`;
  if (!list.length) {
    html += shortlistEmpty();
  } else if (comparable.length >= 2) {
    const lowest = Math.min(...comparable.map(totalOf));
    html += `<p class="compare-hint">Swipe the table sideways to see every home.</p><div class="compare-wrap"><table class="compare-table"><thead><tr><th>Home</th>${comparable.map(h => `<th><div class="compare-head">${thumbHTML(h)}<div><b>${esc(h.title)}</b><span>${esc(h.town)}, ${esc(h.pref)}</span></div></div></th>`).join("")}</tr></thead><tbody>
      <tr><th>All-in total</th>${comparable.map(h => `<td class="compare-total ${totalOf(h) === lowest ? "is-best" : ""}"><b>${yen(totalOf(h))}</b>${totalOf(h) === lowest ? '<span class="best-tag">Lowest</span>' : ""}</td>`).join("")}</tr>
      <tr><th>Difference</th>${comparable.map(h => `<td>${totalOf(h) === lowest ? "Lowest total" : `+${yen(totalOf(h) - lowest)}`}</td>`).join("")}</tr>
      <tr><th>Purchase price</th>${comparable.map(h => `<td>${yen(h.price)}</td>`).join("")}</tr>
      <tr><th>Renovation quote</th>${comparable.map(h => `<td>${yen(h.reno)}</td>`).join("")}</tr>
      <tr><th>HomeBridge fees</th>${comparable.map(h => `<td>${yen(F.assessment + F.coordination + F.renovation)}</td>`).join("")}</tr>
      <tr><th>Floor area</th>${comparable.map(h => `<td>${esc(h.size)} m²</td>`).join("")}</tr>
      <tr><th>Rooms</th>${comparable.map(h => `<td>${esc(h.rooms)}</td>`).join("")}</tr>
      <tr><th>Move-in</th>${comparable.map(h => `<td>~${esc(h.move)} months</td>`).join("")}</tr>
      <tr><th></th>${comparable.map(h => `<td><div class="compare-actions"><button class="btn btn-ghost btn-small" type="button" data-shortlist-view="${esc(h.id)}">View details</button><button class="remove-link" type="button" data-shortlist-remove="${esc(h.id)}">Remove</button></div></td>`).join("")}</tr>
    </tbody></table></div>
    <p class="shortlist-note">Taxes, registration fees and the licensed agent's commission are confirmed in the True-Cost Report. Sample figures.</p>`;
    const pendingList = list.filter(h => h.pending);
    if (pendingList.length) {
      html += `<p class="shortlist-note">Still in verification:</p>` + pendingList.map(h => `<div class="mini-listing" style="margin-top:8px">${thumbHTML(h)}<div class="mini-listing-info"><b>${esc(h.title)}</b><span>${esc(h.town)}, ${esc(h.pref)} · Pending verification</span></div><div class="mini-listing-actions"><button class="card-more" type="button" data-shortlist-view="${esc(h.id)}">View details</button><button class="remove-link" type="button" data-shortlist-remove="${esc(h.id)}">Remove</button></div></div>`).join("");
    }
  } else {
    html += list.map(h => `<div class="mini-listing">${thumbHTML(h)}<div class="mini-listing-info"><b>${esc(h.title)}</b><span>${esc(h.town)}, ${esc(h.pref)}${h.pending ? " · Pending verification" : ` · ${yen(totalOf(h))} all-in`}</span></div><div class="mini-listing-actions"><button class="card-more" type="button" data-shortlist-view="${esc(h.id)}">View details</button><button class="remove-link" type="button" data-shortlist-remove="${esc(h.id)}">Remove</button></div></div>`).join("");
    html += `<div class="shortlist-empty" style="margin-top:12px"><b>${comparable.length ? "Add one more home to compare." : "This home is still being verified."}</b><p>${comparable.length ? "Save another home and the cost comparison will appear here automatically." : "Owner listings become comparable after verification."}</p><button class="btn btn-primary btn-small" type="button" data-shortlist-browse>Browse homes</button></div>`;
  }
  body.innerHTML = html;
}
function initShortlist() {
  $("#shortlistModal").addEventListener("click", e => {
    if (e.target.closest("[data-close-shortlist]")) { closeShortlist(); return; }
    if (e.target.closest("[data-shortlist-remove]")) { toggleSaved(e.target.closest("[data-shortlist-remove]").dataset.shortlistRemove); return; }
    if (e.target.closest("[data-shortlist-view]")) {
      openDrawer(e.target.closest("[data-shortlist-view]").dataset.shortlistView);
      return;
    }
    if (e.target.closest("[data-shortlist-browse]")) { closeShortlist(); location.hash = "browse"; }
  });
}

/* ---------- match finder ---------- */
function renderMatchButtons() {
  const map = [["[data-match-budget]","budget"],["[data-match-rooms]","rooms"],["[data-match-priority]","priority"]];
  map.forEach(([selector, key]) => $$(selector).forEach(button => button.setAttribute("aria-pressed", String(button.dataset[`match${key[0].toUpperCase()}${key.slice(1)}`] === String(state.match[key])))));
}
function matchedHome() {
  const budget = Number(state.match.budget) || Infinity;
  const rooms = Number(state.match.rooms) || 0;
  return DATA.listings.filter(h => totalOf(h) <= budget && h.rooms >= rooms && (state.match.priority !== "tour" || h.tour)).sort((a,b) => {
    if (state.match.priority === "move") return a.move - b.move || totalOf(a) - totalOf(b);
    return totalOf(a) - totalOf(b);
  })[0];
}
function renderMatcher() {
  renderMatchButtons();
  const home = matchedHome();
  const result = $("#matchResult");
  if (!result) return;
  if (!home) {
    result.innerHTML = `<div class="match-empty"><span class="match-kicker">No exact match</span><b>Try a little more room.</b><p>No home in this sample fits those choices. Raise the budget or choose fewer rooms.</p><button class="btn btn-primary btn-small" type="button" data-match-reset>Reset choices</button></div>`;
    return;
  }
  const reason = state.match.priority === "move" ? `Fastest move-in in this sample · about ${home.move} months` : state.match.priority === "tour" ? "This home has a full 3D walkthrough" : `Lowest all-in total in this sample at ${yen(totalOf(home))}`;
  result.innerHTML = `<div class="match-result-media">${imageHTML(home)}<span>Best fit</span></div><div class="match-result-body"><span class="match-kicker">${esc(home.pref)} · ${esc(home.town)}</span><h3>${esc(home.title)}</h3><p class="match-meta">${esc(home.size)} m² · ${esc(home.rooms)} rooms · built ${esc(home.year)}</p><p class="match-reason">${reason}</p><div class="match-price"><div><span>All-in total</span><b>${yen(totalOf(home))}</b></div><small>${esc(home.rooms)} rooms · ${home.move === 2 ? "~2 months" : `~${home.move} months`} to move in</small></div><div class="match-actions"><button class="btn btn-primary btn-small" type="button" data-match-view="${esc(home.id)}">View full cost <span aria-hidden="true">→</span></button>${home.tour ? `<a class="btn btn-ghost btn-small" href="${tourHref(home)}">3D tour</a>` : ""}</div></div>`;
}
function resetMatch() {
  state.match = { budget:"0", rooms:"0", priority:"total" };
  renderMatcher();
}
function initMatcher() {
  $("#matcher").addEventListener("click", e => {
    const budget = e.target.closest("[data-match-budget]");
    const rooms = e.target.closest("[data-match-rooms]");
    const priority = e.target.closest("[data-match-priority]");
    if (budget) state.match.budget = budget.dataset.matchBudget;
    else if (rooms) state.match.rooms = rooms.dataset.matchRooms;
    else if (priority) state.match.priority = priority.dataset.matchPriority;
    else if (e.target.closest("#matchReset") || e.target.closest("[data-match-reset]")) resetMatch();
    else if (e.target.closest("#surpriseBtn")) {
      const home = DATA.listings[Math.floor(Math.random() * DATA.listings.length)];
      openDrawer(home.id);
    } else if (e.target.closest("[data-match-view]")) {
      openDrawer(e.target.closest("[data-match-view]").dataset.matchView);
    }
    if (budget || rooms || priority) renderMatcher();
  });
}

/* ---------- detail drawer ---------- */
function renderDrawer(h) {
  const pending = Boolean(h.pending);
  const total = pending ? 0 : totalOf(h);
  const fees = F.assessment + F.coordination + F.renovation;
  const pct = value => total ? Math.max(0, Math.min(100, value / total * 100)).toFixed(2) : 0;
  const fact = (value, fallback = "To be confirmed") => esc(value || fallback);
  const ref = pending ? "Assigned after verification" : `${h.ref || "HB"} · Checked December 2026`;
  const costMarkup = pending
    ? `<div class="detail-section cost-pending"><h3>Verification in progress</h3><p class="muted small">This owner listing is waiting for ownership and condition checks. It will get a True-Cost Report before a buyer can proceed.</p></div>`
    : `<div class="detail-section cost-card"><div class="cost-total"><span>All-in total</span><b>${yen(total)}</b></div><div class="cost-bar" aria-hidden="true"><span class="b-price" style="width:${pct(h.price)}%"></span><span class="b-reno" style="width:${pct(h.reno)}%"></span><span class="b-fees" style="width:${pct(fees)}%"></span></div><div class="cost-legend"><span><i class="l-price"></i>Purchase ${yen(h.price)}</span><span><i class="l-reno"></i>Renovation ${yen(h.reno)}</span><span><i class="l-fees"></i>Fees ${yen(fees)}</span></div><table class="cost-table"><tbody><tr><td>Purchase price</td><td>${yen(h.price)}</td></tr><tr><td>Fixed renovation quote</td><td>${yen(h.reno)}</td></tr><tr><td>True-Cost Assessment</td><td>${yen(F.assessment)}</td></tr><tr><td>Purchase coordination</td><td>${yen(F.coordination)}</td></tr><tr><td>Renovation management</td><td>${yen(F.renovation)}</td></tr><tr class="total"><td>All-in total</td><td>${yen(total)}</td></tr></tbody></table><p class="drawer-note">Taxes, registration fees and the licensed agent's commission are not included. They are confirmed in the True-Cost Report before you sign the purchase contract. Sample figures.</p><button class="cost-report-link" type="button" data-book data-book-home="${esc(h.id)}" data-book-intent="assessment">Reserve the True-Cost Report · ¥50,000</button></div>`;
  const actions = `<div class="drawer-actions">
      ${pending ? "" : `<button class="btn btn-primary" type="button" data-book data-book-home="${esc(h.id)}" data-book-intent="viewing">Book a video viewing</button><button class="btn btn-ghost" type="button" data-book data-book-home="${esc(h.id)}" data-book-intent="question">Ask about this home</button>`}
      <button class="${pending ? "btn btn-primary" : "btn btn-ghost"} drawer-save" type="button" data-drawer-save="${esc(h.id)}" aria-pressed="${saved.has(h.id)}">${heartIcon}<span>${saved.has(h.id) ? "Saved" : "Save home"}</span></button>
    </div>${pending ? "" : '<p class="drawer-response">Free and no obligation. A bilingual coordinator replies within 1 business day (Mon–Fri, JST).</p>'}`;
  const target = pending ? 5000000 : total;
  const similar = DATA.listings
    .filter(item => item.id !== h.id)
    .sort((a, b) => Math.abs(totalOf(a) - target) - Math.abs(totalOf(b) - target))
    .slice(0, 2);
  const similarMarkup = similar.length ? `<div class="detail-section"><h3>Similar homes</h3><div class="similar-list">${similar.map(item => `<button class="similar-card" type="button" data-open-home="${esc(item.id)}">${thumbHTML(item)}<span class="similar-info"><small>${esc(item.town)}, ${esc(item.pref)}</small><b>${esc(item.title)}</b><em>${esc(yenShort(totalOf(item)))} all-in · ${esc(item.size)} m²</em></span></button>`).join("")}</div></div>` : "";
  return `<div class="drawer-hero">
      ${imageHTML(h)}
      <div class="drawer-hero-top">
        <span class="drawer-kind">${pending ? "Owner listing" : "True-Cost home"}</span>
        <button class="drawer-close" type="button" data-close-detail aria-label="Close details">×</button>
      </div>
      ${h.tour ? `<a class="drawer-tour-link" href="${tourHref(h)}"><span class="play-dot" aria-hidden="true">▶</span> Take the 3D tour <span aria-hidden="true">↗</span></a>` : ""}
    </div>
    <div class="drawer-content">
      <div class="detail-kicker">${pending ? "Awaiting verification" : h.tour ? "Walkthrough included" : "Fixed price, fixed scope"}</div>
      <h2 id="drawerTitle">${esc(h.title)}</h2>
      <p class="drawer-location">${esc(h.town)}, ${esc(h.pref)} Prefecture</p>
      <div class="drawer-specs"><div><b>${esc(h.size)}</b><span>m² floor area</span></div><div><b>${esc(h.rooms)}</b><span>rooms</span></div><div><b>${esc(h.year)}</b><span>year built</span></div><div><b>${pending ? "—" : `~${esc(h.move)}`}</b><span>${pending ? "move-in tbc" : "months to move in"}</span></div></div>
      <p class="drawer-blurb">${esc(h.blurb || "Submitted by the owner. A HomeBridge coordinator will verify this listing before it goes live.")}</p>
      ${actions}
      ${h.works ? `<div class="detail-section"><h3>Included in the renovation</h3><ul class="works-list">${h.works.map(item => `<li>${esc(item)}</li>`).join("")}</ul></div>` : ""}
      ${costMarkup}
      <div class="detail-section">
        <h3>Home facts</h3>
        <dl class="facts-grid">
          <div><dt>Land area</dt><dd>${h.land ? `${num(h.land)} m²` : "To be confirmed"}</dd></div>
          <div><dt>Structure</dt><dd>${fact(h.structure)}</dd></div>
          <div><dt>Parking</dt><dd>${fact(h.parking)}</dd></div>
          <div><dt>Water &amp; waste</dt><dd>${fact(h.water)}</dd></div>
          <div><dt>Heating</dt><dd>${fact(h.heating)}</dd></div>
          <div><dt>Access</dt><dd>${fact(h.access)}</dd></div>
          <div><dt>Furniture</dt><dd>${pending ? "To be confirmed" : fact(h.furniture, "Not included; can be quoted separately")}</dd></div>
          <div><dt>Listing reference</dt><dd>${esc(ref)}</dd></div>
        </dl>
      </div>
      ${Array.isArray(h.accessList) && h.accessList.length ? `<div class="detail-section"><h3>Getting there &amp; local life</h3><ul class="access-list">${h.accessList.map(item => `<li>${esc(item)}</li>`).join("")}</ul><p class="drawer-note">Sample travel times for this demonstration listing.</p></div>` : ""}
      ${pending ? "" : `<div class="coordinator-card"><span class="coordinator-mark" aria-hidden="true">HB</span><div><h3>One coordinator, from first call to keys</h3><p>Your bilingual coordinator knows this home. They answer questions, arrange the video viewing and explain every document in English before you commit.</p></div></div>`}
      <div class="detail-section">
        <h3>Questions buyers ask</h3>
        <div class="drawer-faq">
          <details><summary>Can I buy this home from outside Japan?</summary><div class="faq-answer"><p>Yes. Start with a free video call. Your coordinator arranges the inspection, quote and contract through licensed local professionals, and explains every document in English. Remote signing needs a notarised power of attorney; your coordinator confirms what your country requires before you commit.</p></div></details>
          <details><summary>What is not included in the all-in total?</summary><div class="faq-answer"><p>Taxes, registration and the licensed agent's commission are not in the figure above, and furniture is not included. These costs are confirmed in the True-Cost Report before you sign the purchase contract.</p></div></details>
          <details><summary>How long does the renovation take?</summary><div class="faq-answer"><p>${pending ? "The schedule is set after verification." : `About ${esc(h.move)} months after closing is the typical schedule for this home. The scope is fixed before contract, and any change after work starts is quoted and agreed in writing first.`}</p></div></details>
        </div>
      </div>
      ${similarMarkup}
      <p class="drawer-provenance">Sample listing${pending ? "" : ` · Ref ${esc(h.ref || "HB")}`} · Details checked December 2026. Photographs are illustrative and costs are sample figures, not an offer.</p>
    </div>`;
}
function openDrawer(id) {
  const home = allListings().find(h => h.id === id);
  if (!home) return;
  const fromShortlist = !$("#shortlistModal").hidden;
  const keepFocus = !$("#detailModal").hidden && !fromShortlist;
  const returnFocus = fromShortlist ? $("#savedBtn") : document.activeElement;
  if (fromShortlist) closeShortlist(false);
  hideToast();
  if (!keepFocus) state.lastFocus = returnFocus;
  const drawer = $("#drawer");
  drawer.innerHTML = renderDrawer(home);
  $("#detailModal").hidden = false;
  document.body.classList.add("modal-open");
  drawer.scrollTop = 0;
  $(".drawer-close", drawer)?.focus();
  syncSaveControls();
  hbEmit("hb:modalopen", { modal: "detail" });
}
function closeDrawer(restore = true) {
  const modal = $("#detailModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if ($("#shortlistModal").hidden && $("#bookModal").hidden) document.body.classList.remove("modal-open");
  if (restore && state.lastFocus?.focus) state.lastFocus.focus();
  hbEmit("hb:modalclose", { modal: "detail" });
}
function initDrawer() {
  $("#detailModal").addEventListener("click", e => {
    if (e.target.closest("[data-close-detail]")) closeDrawer();
  });
  $("#drawer").addEventListener("click", e => {
    const save = e.target.closest("[data-drawer-save]");
    if (save) toggleSaved(save.dataset.drawerSave);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!$("#bookModal").hidden) closeBook();
      else if (!$("#detailModal").hidden) closeDrawer();
      else if (!$("#shortlistModal").hidden) closeShortlist();
      else closeNav();
    }
    if (e.key === "Tab") {
      const dialog = !$("#bookModal").hidden ? $(".book-panel") : !$("#detailModal").hidden ? $("#drawer") : !$("#shortlistModal").hidden ? $(".shortlist-panel") : null;
      if (dialog) trapTab(e, dialog);
    }
  });
}
function trapTab(event, dialog) {
  const focusable = $$("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]):not(.hb-select-native), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])", dialog).filter(el => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

/* ---------- booking and inquiry modal ---------- */
const BOOK_INTENTS = {
  call: { label: "Free 30-minute call", title: "Book a free call", lede: "Tell us a little about your plans. We will suggest a time for a 30-minute video call in English or Japanese.", submit: "Request a call" },
  viewing: { label: "Video viewing of this home", title: "Book a video viewing", lede: "See this home live with your coordinator. They walk through every room, answer questions and point out what the renovation covers.", submit: "Request a viewing" },
  question: { label: "Question about a home", title: "Ask about this home", lede: "Send your question and a coordinator will reply by email, or offer a call if that is easier.", submit: "Send question" },
  assessment: { label: "Reserve the True-Cost Report (¥50,000)", title: "Reserve the True-Cost Report", lede: "An architect inspects the home and returns a fixed renovation quote, an ownership check and a list of known costs. The assessment fee is ¥50,000.", submit: "Request the assessment" }
};
function bookMeta(intent) { return BOOK_INTENTS[intent] || BOOK_INTENTS.call; }
function bookHomeCard(home) {
  if (!home) return "";
  return `<div class="book-home">${thumbHTML(home)}<div><small>${home.pending ? "Owner listing" : "True-Cost home"}</small><b>${esc(home.title)}</b><span>${esc(home.town)}, ${esc(home.pref)}${home.pending ? " · Pending verification" : ` · ${yen(totalOf(home))} all-in`}</span></div></div>`;
}
function renderBooking({ homeId = null, intent = "call" } = {}) {
  const home = homeId ? allListings().find(h => h.id === homeId) : null;
  const safeIntent = BOOK_INTENTS[intent] ? intent : "call";
  const meta = bookMeta(safeIntent);
  const intentKeys = home ? ["call", "viewing", "question", "assessment"] : ["call", "question"];
  const body = $("#bookBody");
  if (openSelectWrap) closeCustomSelect(openSelectWrap, false);
  body.innerHTML = `<p class="book-kicker">${home ? "About this home" : "Talk to HomeBridge"}</p>
    <h2 id="bookTitle">${esc(meta.title)}</h2>
    <p class="book-lede" id="bookLede">${esc(meta.lede)}</p>
    ${bookHomeCard(home)}
    <form id="bookForm" novalidate>
      <div class="field"><label for="bkIntent">What do you need?</label><select id="bkIntent" name="intent">${intentKeys.map(key => `<option value="${key}" ${key === safeIntent ? "selected" : ""}>${esc(BOOK_INTENTS[key].label)}</option>`).join("")}</select></div>
      <div class="book-grid">
        <div class="field"><label for="bkName">Your name</label><input id="bkName" name="name" autocomplete="name" placeholder="Michelle Carter" aria-describedby="bkNameErr"><span class="field-error" id="bkNameErr"></span></div>
        <div class="field"><label for="bkEmail">Email</label><input id="bkEmail" name="email" type="email" inputmode="email" autocomplete="email" spellcheck="false" placeholder="you@example.com" aria-describedby="bkEmailErr"><span class="field-error" id="bkEmailErr"></span></div>
      </div>
      <div class="book-grid">
        <div class="field"><label for="bkCountry">Country or time zone <span class="optional">(optional)</span></label><input id="bkCountry" name="country" autocomplete="country-name" placeholder="United Kingdom · GMT"></div>
        <div class="field"><label for="bkTime">Best time to talk</label><select id="bkTime" name="time"><option>Any weekday (JST)</option><option>Weekday morning (JST)</option><option>Weekday afternoon (JST)</option><option>Weekday evening (JST)</option><option>Weekend (JST)</option><option>Flexible — suggest a time</option></select></div>
      </div>
      <div class="field"><label for="bkMsg">Anything we should know? <span class="optional">(optional)</span></label><textarea id="bkMsg" name="message" rows="3" placeholder="Your budget, timeline or questions…"></textarea></div>
      <p class="book-error" id="bookError" role="alert"></p>
      <div class="book-submit-row">
        <button class="btn btn-primary" id="bookSubmit" type="submit"><span id="bookSubmitLabel">${esc(meta.submit)}</span></button>
        <p class="book-demo-note"><b>Demo only.</b> This form checks your entries in the browser. Nothing is sent or stored on a server.</p>
      </div>
    </form>`;
  enhanceSelects(body);
  $("#bkIntent")?.addEventListener("change", e => {
    const next = bookMeta(e.target.value);
    $("#bookTitle").textContent = next.title;
    $("#bookLede").textContent = next.lede;
    $("#bookSubmitLabel").textContent = next.submit;
  });
  $("#bookForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const nameEl = $("#bkName"), emailEl = $("#bkEmail");
    const name = nameEl.value.trim(), email = emailEl.value.trim();
    const nameErr = $("#bkNameErr"), emailErr = $("#bkEmailErr");
    nameErr.textContent = ""; emailErr.textContent = ""; $("#bookError").textContent = "";
    nameEl.removeAttribute("aria-invalid"); emailEl.removeAttribute("aria-invalid");
    let firstBad = null;
    if (!name) { nameErr.textContent = "Enter your name so we know who to ask for."; nameEl.setAttribute("aria-invalid", "true"); firstBad = nameEl; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailErr.textContent = "Enter a valid email address, such as you@example.com."; emailEl.setAttribute("aria-invalid", "true"); firstBad = firstBad || emailEl; }
    if (firstBad) { firstBad.focus(); return; }
    const metaNow = bookMeta($("#bkIntent").value);
    const time = $("#bkTime").value;
    const country = $("#bkCountry").value.trim();
    const message = $("#bkMsg").value.trim();
    $("#bookBody").innerHTML = `<div class="book-success" role="status">
      <span class="success-mark" aria-hidden="true">✓</span>
      <p class="book-kicker">Demo request ready</p>
      <h2 id="bookTitle">Thank you, ${esc(name)}.</h2>
      <p class="book-success-lede" id="bookLede">In the live service, your coordinator would reply within 1 business day (Mon–Fri, JST) to confirm a time.</p>
      <dl class="book-summary">
        <div><dt>Request</dt><dd>${esc(metaNow.label)}</dd></div>
        ${home ? `<div><dt>Home</dt><dd>${esc(home.title)} · ${esc(home.town)}, ${esc(home.pref)}</dd></div>` : ""}
        <div><dt>Email</dt><dd>${esc(email)}</dd></div>
        <div><dt>Best time</dt><dd>${esc(time)}</dd></div>
        ${country ? `<div><dt>Country / time zone</dt><dd>${esc(country)}</dd></div>` : ""}
        ${message ? `<div><dt>Message</dt><dd>${esc(message)}</dd></div>` : ""}
      </dl>
      <div class="book-success-actions">
        <button class="btn btn-primary" type="button" data-close-book>${home ? "Back to the home" : "Close"}</button>
        ${home ? `<button class="text-btn" type="button" data-book data-book-home="${esc(home.id)}" data-book-intent="question">Ask another question</button>` : ""}
      </div>
      <p class="book-demo-note"><b>Demo only.</b> Nothing was sent or stored. This summary disappears when you close this window.</p>
    </div>`;
    $(".book-success .btn")?.focus();
  });
}
function openBooking({ homeId = null, intent = "call", trigger = null } = {}) {
  const modal = $("#bookModal");
  const home = homeId ? allListings().find(h => h.id === homeId) : null;
  let safeIntent = BOOK_INTENTS[intent] ? intent : "call";
  if (!home && !["call", "question"].includes(safeIntent)) safeIntent = "call";
  if (modal.hidden) state.bookReturnFocus = trigger || document.activeElement;
  hideToast();
  renderBooking({ homeId: home ? home.id : null, intent: safeIntent });
  modal.hidden = false;
  document.body.classList.add("modal-open");
  $(".modal-close", modal)?.focus();
  hbEmit("hb:modalopen", { modal: "book" });
}
function closeBook(restore = true) {
  const modal = $("#bookModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if ($("#detailModal").hidden && $("#shortlistModal").hidden) document.body.classList.remove("modal-open");
  if (restore && state.bookReturnFocus?.isConnected && state.bookReturnFocus.focus) state.bookReturnFocus.focus();
  state.bookReturnFocus = null;
  hbEmit("hb:modalclose", { modal: "book" });
}
function initBooking() {
  $("#bookModal").addEventListener("click", e => {
    if (e.target.closest("[data-close-book]")) closeBook();
  });
  document.addEventListener("click", e => {
    const openHome = e.target.closest("[data-open-home]");
    if (openHome) { openDrawer(openHome.dataset.openHome); return; }
    const book = e.target.closest("[data-book]");
    if (book) {
      e.preventDefault();
      openBooking({ homeId: book.dataset.bookHome || null, intent: book.dataset.bookIntent || (book.dataset.bookHome ? "viewing" : "call"), trigger: book });
      return;
    }
    if (e.target.closest("[data-open-shortlist]")) { openShortlist(); return; }
    const sideButton = e.target.closest("[data-process-side]");
    if (sideButton) {
      state.side = sideButton.dataset.processSide === "owner" ? "owner" : "buyer";
      state.step = 0;
      renderSteps();
      if (location.hash !== "#how") location.hash = "how";
      window.setTimeout(() => seekProcessStep(0), 170);
    }
  });
}
function openBookingFromQuery() {
  const params = new URLSearchParams(location.search);
  const book = params.get("book");
  if (!book) return;
  const home = allListings().find(h => h.id === book);
  openBooking({ homeId: home ? home.id : null, intent: home ? "viewing" : (book === "assessment" ? "assessment" : "call") });
  params.delete("book");
  const query = params.toString();
  try { history.replaceState(null, "", location.pathname + (query ? `?${query}` : "") + location.hash); } catch {}
}

/* ---------- owner listing form ---------- */
const formTitles = ["Start with the location","Tell us about the home","Add a few photos","Review your listing"];
function loadOwnerListings() {
  saveOwnerListings();
}
function saveOwnerListings() {
  writeStored(KEYS.owner, ownerListings.map(({ photos, ...rest }) => rest));
}
function showFormPage() {
  $$("#ownerForm .form-page").forEach(page => { page.hidden = Number(page.dataset.page) !== state.page; });
  $("#formProgressBar").style.width = `${((state.page + 1) / 4) * 100}%`;
  $("#formCount").textContent = `${state.page + 1} / 4`;
  $("#formTitle").textContent = formTitles[state.page];
  $$("#formSteps li").forEach((item, index) => { item.classList.toggle("is-on", index <= state.page); item.classList.toggle("is-current", index === state.page); });
  $("#formBack").style.visibility = state.page ? "visible" : "hidden";
  $("#formNext").textContent = state.page === 3 ? "Submit listing" : "Next";
  $("#formError").textContent = "";
  if (state.page === 3) renderReview();
  hbEmit("hb:formpage", { page: state.page });
}
function renderReview() {
  const conditions = $$("#oCond input:checked").map(input => input.value);
  const price = $("#oPrice").value;
  $("#review").innerHTML = `<div class="review-card"><span class="form-kicker">Ready for verification</span><h3>${esc($("#oTitle").value || "Untitled home")}</h3><p class="review-meta">${esc($("#oTown").value)}, ${esc($("#oPref").value)} · ${esc($("#oSize").value || "?")} m² · ${esc($("#oRooms").value || "?")} rooms · built ${esc($("#oYear").value || "?")}</p><p class="review-price">${price ? yen(Number(price)) : "Price not set"}</p><p class="review-list">Condition: ${conditions.length ? esc(conditions.join(", ")) : "None given"}<br>${state.photos.length} photo${state.photos.length === 1 ? "" : "s"} attached.</p></div><p class="drawer-note">Listing is free. A coordinator and a licensed local agent verify ownership before buyers can see your home.</p>`;
}
function validateForm() {
  if (state.page === 0 && (!$("#oName").value.trim() || !$("#oTown").value.trim())) return "Enter your name and the town or village.";
  if (state.page === 1 && (!$("#oTitle").value.trim() || !(Number($("#oRooms").value) > 0) || !(Number($("#oSize").value) > 0))) return "Add a title, the number of rooms and the floor area.";
  return "";
}
function submitListing() {
  const conditions = $$("#oCond input:checked").map(input => input.value);
  const home = {
    id: "owner-" + Date.now(),
    title: $("#oTitle").value.trim() || "Untitled home",
    town: $("#oTown").value.trim(),
    pref: $("#oPref").value,
    price: Number($("#oPrice").value) || 0,
    reno: 0,
    size: Number($("#oSize").value) || 0,
    rooms: Number($("#oRooms").value) || 0,
    year: $("#oYear").value || "?",
    move: 0,
    pending: true,
    photos: state.photos.slice(),
    conditions
  };
  ownerListings.unshift(home);
  saveOwnerListings();
  renderGrid();
  $("#ownerForm").hidden = true;
  $("#formSuccess").hidden = false;
  $("#formSuccess").classList.add("form-success");
  $("#formProgressBar").style.width = "100%";
  $("#formTitle").textContent = "Listing submitted";
  $("#formSuccess").innerHTML = `<div class="success-mark">✓</div><h2>Your home is on the board.</h2><p>It is listed as <b>“Pending verification.”</b> A coordinator would now confirm ownership and note the repairs before buyers can see it.</p><p class="drawer-note">Demo only: nothing was sent. This listing is saved in this browser.</p><a class="btn btn-primary" href="#browse">See it in Browse homes <span aria-hidden="true">→</span></a><button class="text-btn" type="button" data-reset-owner>List another home</button>`;
  $(".form-shell")?.scrollIntoView({ behavior: scrollMode(), block: "start" });
}
function resetOwnerForm() {
  $("#ownerForm").reset();
  refreshAllCustomSelects($("#ownerForm"));
  state.photos = [];
  state.page = 0;
  $("#thumbs").innerHTML = "";
  $("#ownerForm").hidden = false;
  $("#formSuccess").hidden = true;
  showFormPage();
}
function addFiles(files) {
  [...files].filter(file => file.type.startsWith("image/")).slice(0, 8 - state.photos.length).forEach(file => state.photos.push(URL.createObjectURL(file)));
  $("#thumbs").innerHTML = state.photos.map((url, index) => `<div class="thumb"><img src="${url}" alt="Uploaded photo ${index + 1}"><button type="button" data-remove-photo="${index}" aria-label="Remove photo ${index + 1}">×</button></div>`).join("");
}
function initOwnerForm() {
  $("#ownerForm").addEventListener("submit", e => e.preventDefault());
  const revealForm = () => $(".form-shell")?.scrollIntoView({ behavior: scrollMode(), block: "start" });
  $("#formNext").addEventListener("click", () => {
    const error = validateForm();
    if (error) { $("#formError").textContent = error; return; }
    if (state.page < 3) { state.page += 1; showFormPage(); revealForm(); return; }
    submitListing();
  });
  $("#formBack").addEventListener("click", () => { if (state.page) { state.page -= 1; showFormPage(); revealForm(); } });
  $("#formSuccess").addEventListener("click", e => {
    if (e.target.closest("[data-reset-owner]")) { resetOwnerForm(); revealForm(); }
  });
  const drop = $("#drop"), fileInput = $("#oPhotos");
  drop.addEventListener("click", () => fileInput.click());
  drop.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); } });
  fileInput.addEventListener("change", () => { addFiles(fileInput.files); fileInput.value = ""; });
  ["dragenter","dragover"].forEach(type => drop.addEventListener(type, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave","drop"].forEach(type => drop.addEventListener(type, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => addFiles(e.dataTransfer.files));
  $("#thumbs").addEventListener("click", e => {
    const button = e.target.closest("[data-remove-photo]");
    if (!button) return;
    state.photos.splice(Number(button.dataset.removePhoto), 1);
    $("#thumbs").innerHTML = state.photos.map((url, index) => `<div class="thumb"><img src="${url}" alt="Uploaded photo ${index + 1}"><button type="button" data-remove-photo="${index}" aria-label="Remove photo ${index + 1}">×</button></div>`).join("");
  });
}
function initReset() {
  $("#resetDemo").addEventListener("click", () => {
    [KEYS.owner, KEYS.saved, KEYS.view, KEYS.demo].forEach(key => { try { localStorage.removeItem(key); } catch {} });
    location.hash = "how";
    location.reload();
  });
}

/* ---------- toast ---------- */
function hideToast() {
  const toast = $("#toast");
  if (!toast) return;
  window.clearTimeout(state.toastTimer);
  toast.hidden = true;
}
function showToast(message, actionLabel, action) {
  const toast = $("#toast");
  if (!toast) return;
  window.clearTimeout(state.toastTimer);
  toast.innerHTML = `<span>${esc(message)}</span>${actionLabel ? `<button type="button">${esc(actionLabel)}</button>` : ""}`;
  toast.hidden = false;
  if (actionLabel) toast.querySelector("button").addEventListener("click", () => { toast.hidden = true; action && action(); });
  state.toastTimer = window.setTimeout(() => { toast.hidden = true; }, 4500);
  hbEmit("hb:toast", { message });
}

/* ---------- custom selects and budget range ---------- */
const HB_SELECT_CHEVRON = '<svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HB_SELECT_CHECK = '<svg class="hb-check" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.4 3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let openSelectWrap = null;
let customControlsReady = false;
function customSelectParts(wrap) {
  return { select: wrap.querySelector(".hb-select-native"), trigger: wrap.querySelector(".hb-select-trigger"), menu: wrap.querySelector(".hb-select-menu"), value: wrap.querySelector(".hb-select-value") };
}
function closeCustomSelect(wrap, refocus) {
  if (!wrap) return;
  const { trigger, menu } = customSelectParts(wrap);
  wrap.classList.remove("is-open", "is-up");
  if (trigger) { trigger.setAttribute("aria-expanded", "false"); trigger.removeAttribute("aria-activedescendant"); }
  if (menu) { menu.hidden = true; menu.style.maxHeight = ""; }
  if (openSelectWrap === wrap) openSelectWrap = null;
  if (refocus && trigger) trigger.focus();
}
function setCustomSelectActive(wrap, index, scroll) {
  const { trigger, menu } = customSelectParts(wrap);
  if (!trigger || !menu) return;
  const opts = [...menu.querySelectorAll(".hb-select-option")];
  if (!opts.length) return;
  const i = Math.max(0, Math.min(opts.length - 1, index));
  wrap._active = i;
  opts.forEach((opt, n) => opt.classList.toggle("is-active", n === i));
  const active = opts[i];
  trigger.setAttribute("aria-activedescendant", active.id);
  if (scroll) {
    const top = active.offsetTop - menu.clientHeight / 2 + active.offsetHeight / 2;
    menu.scrollTop = Math.max(0, Math.min(menu.scrollHeight - menu.clientHeight, top));
  }
}
function refreshCustomSelect(select) {
  if (!select || !select.dataset || !select.dataset.hbSelect) return;
  const wrap = select.closest(".hb-select");
  if (!wrap) return;
  const { trigger, menu, value } = customSelectParts(wrap);
  const options = [...select.options];
  const current = select.selectedIndex >= 0 ? options[select.selectedIndex] : null;
  if (value) value.textContent = current ? current.text : (options[0] ? options[0].text : "");
  if (trigger) trigger.disabled = select.disabled;
  if (!menu) return;
  const baseId = (select.id || "hb-select") + "-opt-";
  menu.innerHTML = options.map((opt, index) => `<div class="hb-select-option" role="option" id="${esc(baseId + index)}" data-value="${esc(opt.value)}" aria-selected="${index === select.selectedIndex}"><span>${esc(opt.text)}</span>${HB_SELECT_CHECK}</div>`).join("");
  if (wrap.classList.contains("is-open")) setCustomSelectActive(wrap, select.selectedIndex >= 0 ? select.selectedIndex : (wrap._active || 0), true);
}
function positionCustomSelect(wrap) {
  const { trigger, menu } = customSelectParts(wrap);
  if (!trigger || !menu) return;
  menu.style.maxHeight = "";
  wrap.classList.remove("is-up");
  const rect = trigger.getBoundingClientRect();
  const header = document.querySelector(".site-header");
  const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
  const topLimit = Math.max(14, headerBottom + 10);
  const below = window.innerHeight - rect.bottom - 14;
  const above = rect.top - topLimit;
  const isUp = below < 200 && above > below;
  wrap.classList.toggle("is-up", isUp);
  const space = (isUp ? above : below) - 8;
  menu.style.maxHeight = `${Math.max(150, Math.min(320, space))}px`;
}
function openCustomSelect(wrap, fromEnd) {
  const { select, trigger, menu } = customSelectParts(wrap);
  if (!select || !trigger || !menu || select.disabled) return;
  if (openSelectWrap && openSelectWrap !== wrap) closeCustomSelect(openSelectWrap, false);
  refreshCustomSelect(select);
  menu.hidden = false;
  wrap.classList.add("is-open");
  trigger.setAttribute("aria-expanded", "true");
  openSelectWrap = wrap;
  const count = menu.querySelectorAll(".hb-select-option").length;
  let start = select.selectedIndex >= 0 ? select.selectedIndex : 0;
  if (fromEnd) start = Math.max(0, count - 1);
  positionCustomSelect(wrap);
  setCustomSelectActive(wrap, start, true);
}
function chooseCustomSelect(wrap, value) {
  const { select, trigger } = customSelectParts(wrap);
  if (!select || !trigger) return;
  if (select.value !== value) {
    select.value = value;
    refreshCustomSelect(select);
    select.dispatchEvent(new Event("change", { bubbles: true }));
    wrap.classList.remove("hb-select-picked");
    void wrap.offsetWidth;
    wrap.classList.add("hb-select-picked");
    window.setTimeout(() => wrap.classList.remove("hb-select-picked"), 520);
  } else {
    refreshCustomSelect(select);
  }
  closeCustomSelect(wrap, true);
}
function enhanceSelect(select) {
  if (!select || select.dataset.hbSelect || select.multiple || Number(select.size) > 1) return;
  select.dataset.hbSelect = "1";
  const wrap = document.createElement("div");
  wrap.className = "hb-select";
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  select.classList.add("hb-select-native");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "hb-select-trigger";
  trigger.id = (select.id || `hb-select-${Math.random().toString(36).slice(2, 8)}`) + "-trigger";
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  const menuId = (select.id || trigger.id) + "-menu";
  trigger.setAttribute("aria-controls", menuId);
  const valueSpan = document.createElement("span");
  valueSpan.className = "hb-select-value";
  valueSpan.id = trigger.id + "-value";
  const chev = document.createElement("span");
  chev.className = "hb-select-chevron";
  chev.setAttribute("aria-hidden", "true");
  chev.innerHTML = HB_SELECT_CHEVRON;
  trigger.appendChild(valueSpan);
  trigger.appendChild(chev);
  const menu = document.createElement("div");
  menu.className = "hb-select-menu";
  menu.id = menuId;
  menu.setAttribute("role", "listbox");
  menu.hidden = true;
  wrap.appendChild(trigger);
  wrap.appendChild(menu);
  if (select.id) {
    const label = document.querySelector(`label[for="${select.id}"]`);
    if (label) {
      if (!label.id) label.id = select.id + "-label";
      trigger.setAttribute("aria-labelledby", `${label.id} ${valueSpan.id}`);
      menu.setAttribute("aria-labelledby", label.id);
      label.htmlFor = trigger.id;
    }
  }
  trigger.addEventListener("click", () => {
    if (wrap.classList.contains("is-open")) closeCustomSelect(wrap, false);
    else openCustomSelect(wrap);
  });
  trigger.addEventListener("keydown", e => {
    const key = e.key;
    const isOpen = wrap.classList.contains("is-open");
    if (!isOpen) {
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ") { e.preventDefault(); openCustomSelect(wrap, key === "ArrowUp"); }
      else if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) openCustomSelect(wrap);
      return;
    }
    const opts = [...menu.querySelectorAll(".hb-select-option")];
    let active = wrap._active || 0;
    if (key === "ArrowDown") { e.preventDefault(); setCustomSelectActive(wrap, active + 1, true); }
    else if (key === "ArrowUp") { e.preventDefault(); setCustomSelectActive(wrap, active - 1, true); }
    else if (key === "Home") { e.preventDefault(); setCustomSelectActive(wrap, 0, true); }
    else if (key === "End") { e.preventDefault(); setCustomSelectActive(wrap, opts.length - 1, true); }
    else if (key === "Enter" || key === " ") { e.preventDefault(); if (opts[active]) chooseCustomSelect(wrap, opts[active].dataset.value); }
    else if (key === "Escape") { e.preventDefault(); closeCustomSelect(wrap, true); }
    else if (key === "Tab") closeCustomSelect(wrap, false);
    else if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = Date.now();
      wrap._typeBuffer = (now - (wrap._typeAt || 0) < 600 ? (wrap._typeBuffer || "") : "") + key.toLowerCase();
      wrap._typeAt = now;
      let found = opts.findIndex(opt => opt.textContent.trim().toLowerCase().startsWith(wrap._typeBuffer));
      if (found < 0) found = opts.findIndex(opt => opt.textContent.trim().toLowerCase().includes(wrap._typeBuffer));
      if (found >= 0) { e.preventDefault(); setCustomSelectActive(wrap, found, true); }
    }
  });
  menu.addEventListener("mousedown", e => { if (e.target.closest(".hb-select-option")) e.preventDefault(); });
  menu.addEventListener("click", e => {
    const opt = e.target.closest(".hb-select-option");
    if (opt) chooseCustomSelect(wrap, opt.dataset.value);
  });
  menu.addEventListener("mousemove", e => {
    const opt = e.target.closest(".hb-select-option");
    if (!opt) return;
    const i = [...menu.querySelectorAll(".hb-select-option")].indexOf(opt);
    if (i >= 0 && wrap._active !== i) setCustomSelectActive(wrap, i, false);
  });
  wrap.addEventListener("focusout", e => {
    if (wrap.contains(e.relatedTarget)) return;
    setTimeout(() => { if (wrap.classList.contains("is-open") && !wrap.contains(document.activeElement)) closeCustomSelect(wrap, false); }, 0);
  });
  select.addEventListener("change", () => refreshCustomSelect(select));
  refreshCustomSelect(select);
}
function enhanceSelects(root = document) {
  const scope = root && root.querySelectorAll ? root : document;
  const list = [];
  if (scope.matches && scope.matches("select")) list.push(scope);
  scope.querySelectorAll("select").forEach(s => list.push(s));
  list.forEach(enhanceSelect);
}
function refreshAllCustomSelects(root = document) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll("select[data-hb-select]").forEach(refreshCustomSelect);
}
function refreshRange(input) {
  if (!input || !input.dataset || !input.dataset.hbRange) return;
  const wrap = input.closest(".hb-range");
  if (!wrap) return;
  const min = Number(input.min || 0), max = Number(input.max || 100);
  const p = max > min ? (Number(input.value) - min) / (max - min) : 0;
  wrap.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
}
function enhanceRange(input) {
  if (!input || input.dataset.hbRange) return;
  input.dataset.hbRange = "1";
  const min = Number(input.min || 0), max = Number(input.max || 100);
  const wrap = document.createElement("div");
  wrap.className = "hb-range";
  input.parentNode.insertBefore(wrap, input);
  const rail = document.createElement("span");
  rail.className = "hb-range-rail";
  rail.setAttribute("aria-hidden", "true");
  const ticks = [5000000, 6000000].filter(v => v > min && v < max).map(v => `<i class="hb-range-tick" style="left:calc(11px + (100% - 22px) * ${((v - min) / (max - min)).toFixed(4)})"></i>`).join("");
  rail.innerHTML = `<span class="hb-range-fill"></span>${ticks}`;
  wrap.appendChild(rail);
  wrap.appendChild(input);
  input.addEventListener("input", () => refreshRange(input), { passive: true });
  input.addEventListener("change", () => refreshRange(input), { passive: true });
  refreshRange(input);
}
function enhanceRanges(root = document) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll('input[type="range"]').forEach(enhanceRange);
}
function initCustomControls() {
  enhanceSelects(document);
  enhanceRanges(document);
  if (customControlsReady) return;
  customControlsReady = true;
  document.addEventListener("pointerdown", e => {
    if (openSelectWrap && !openSelectWrap.contains(e.target)) closeCustomSelect(openSelectWrap, false);
  }, true);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && openSelectWrap) closeCustomSelect(openSelectWrap, true);
  });
  window.addEventListener("resize", () => { if (openSelectWrap) closeCustomSelect(openSelectWrap, false); });
  window.addEventListener("scroll", e => {
    if (openSelectWrap && !(e.target && e.target.closest && e.target.closest(".hb-select-menu"))) closeCustomSelect(openSelectWrap, false);
  }, true);
}

/* ---------- start ---------- */
function init() {
  initTheme();
  initHeader();
  initRouting();
  initSteps();
  initCustomControls();
  initBrowse();
  initShortlist();
  initMatcher();
  initDrawer();
  initBooking();
  initOwnerForm();
  initReset();
  const validIds = new Set(allListings().map(h => h.id));
  saved = new Set([...saved].filter(id => validIds.has(id)));
  persistSaved();
  renderSteps();
  renderMatcher();
  renderSavedCount();
  syncSaveControls();
  showFormPage();
  initScenes();
  initTourWarm();
  route();
  openBookingFromQuery();
}
init();

;
/* Shared HomeBridge motion core.
   API: window.HBMotion = { reduce, finePointer, ready, observe, refresh, pulse }.
   Reveals [data-anim] and .hb-stagger groups without touching pinned
   scroll-jacked regions. Every effect is opt-in via classes/data attributes. */
(function () {
  "use strict";
  if (window.HBMotion) return;

  var rootEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;

  // Never move or hide anything inside these: their geometry drives scroll-jacking.
  var PINNED_SEL = ".process-jack, .proof-jack, #processStage, #proofStage, .proof-track, .process-body";
  var RIPPLE_SEL = "button:not(:disabled):not(.nav-toggle), .btn, [role='button'], .st-card, .st-preset, summary";
  var MAGNET_SEL = "[data-magnetic], .btn-primary, .header-book, .footer-cta, .st-btn-accent, .tour-book, .play-btn";
  var MAG_MAX = 5;
  // Use the individual `translate` property so magnetic pull composes with
  // existing CSS/WAAPI transforms instead of overwriting them.
  var supportsTranslate = !!(rootEl && rootEl.style && ("translate" in rootEl.style));

  var io = null;
  var mutationObserver = null;
  var queued = new Set();
  var queueRaf = 0;

  function reduceNow() {
    return !!(mqReduce && mqReduce.matches);
  }
  function fineNow() {
    return !!(mqFine && mqFine.matches);
  }
  function ready(fn) {
    if (typeof fn !== "function") return;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function isPinned(el) {
    try {
      return !!(el && el.closest && el.closest(PINNED_SEL));
    } catch (e) {
      return false;
    }
  }
  function isSvgEl(el) {
    return !!(el && (el.ownerSVGElement || (window.SVGElement && el instanceof SVGElement)));
  }

  /* ---------------- reveal ---------------- */
  function readMs(el, name, fallback, min, max) {
    var raw = el.getAttribute(name);
    if (raw == null || raw === "") return fallback;
    var n = Number(raw);
    if (!isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function markIn(el) {
    el.classList.add("hb-in");
  }

  function armReveal(el, instant) {
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute("data-hb-armed") === "1") return;
    if (isPinned(el)) return;
    el.setAttribute("data-hb-armed", "1");
    el.classList.add("hb-armed");

    var delay = readMs(el, "data-anim-delay", 0, 0, 4000);
    var dur = readMs(el, "data-anim-duration", 720, 120, 2400);
    if (delay) el.style.setProperty("--hb-delay", delay + "ms");
    if (el.hasAttribute("data-anim-duration")) el.style.setProperty("--hb-dur", dur + "ms");

    if (instant || reduceNow() || !io) {
      markIn(el);
      return;
    }
    io.observe(el);
  }

  function armStagger(el, instant) {
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute("data-hb-stagger") === "1") return;
    if (isPinned(el)) return;
    el.setAttribute("data-hb-stagger", "1");
    el.classList.add("hb-stagger-on");

    var children = el.children;
    for (var i = 0, k = 0; i < children.length; i++) {
      var child = children[i];
      var tag = child.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "TEMPLATE") continue;
      child.style.setProperty("--hb-i", String(k));
      k++;
    }
    var delay = readMs(el, "data-anim-delay", 0, 0, 4000);
    if (delay) el.style.setProperty("--hb-delay", delay + "ms");

    if (instant || reduceNow() || !io) {
      markIn(el);
      return;
    }
    io.observe(el);
  }

  function refresh(root) {
    var scope = root || document;
    if (!scope) return;
    if (scope.nodeType === 1 && scope.getAttribute) {
      if (isPinned(scope)) return;
      var tagName = scope.tagName;
      if (tagName !== "SCRIPT" && tagName !== "STYLE" && tagName !== "LINK") {
        if (scope.classList && scope.classList.contains("hb-stagger")) armStagger(scope);
        else if (scope.hasAttribute("data-anim")) armReveal(scope);
      }
    }
    if (!scope.querySelectorAll) return;

    var staggers = scope.querySelectorAll(".hb-stagger");
    for (var i = 0; i < staggers.length; i++) armStagger(staggers[i]);

    var reveals = scope.querySelectorAll("[data-anim]");
    for (var j = 0; j < reveals.length; j++) {
      if (reveals[j].classList && reveals[j].classList.contains("hb-stagger")) continue;
      armReveal(reveals[j]);
    }
  }

  function revealAllPending() {
    var pending = document.querySelectorAll("[data-hb-armed='1']:not(.hb-in), [data-hb-stagger='1']:not(.hb-in)");
    for (var i = 0; i < pending.length; i++) markIn(pending[i]);
    if (io) {
      try { io.disconnect(); } catch (e) {}
      io = null;
    }
  }

  function revealInView() {
    if (!document.querySelectorAll) return;
    var pending = document.querySelectorAll("[data-hb-armed='1']:not(.hb-in), [data-hb-stagger='1']:not(.hb-in)");
    var vh = window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 0;
    for (var i = 0; i < pending.length; i++) {
      var el = pending[i];
      if (!el.getBoundingClientRect) { markIn(el); continue; }
      var r = el.getBoundingClientRect();
      if (r.width < 1 && r.height < 1) continue;
      if (r.top < vh * 0.98 && r.bottom > 0) markIn(el);
    }
  }

  function setupObserver() {
    if (!("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (!entry.isIntersecting) continue;
        markIn(entry.target);
        try { io.unobserve(entry.target); } catch (e) {}
      }
    }, { root: null, rootMargin: "0px 0px -4% 0px", threshold: 0.01 });
  }

  /* ---------------- mutation refresh ---------------- */
  function queueNode(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.classList && (node.classList.contains("hb-ripple") || node.classList.contains("hb-armed"))) return;
    queued.add(node);
    if (queueRaf) return;
    queueRaf = requestAnimationFrame(function () {
      queueRaf = 0;
      var nodes = Array.from(queued);
      queued.clear();
      for (var i = 0; i < nodes.length; i++) {
        try { refresh(nodes[i]); } catch (e) { /* never break the page for motion */ }
      }
    });
  }
  function startMutationObserver() {
    if (!("MutationObserver" in window) || !document.body) return;
    mutationObserver = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (!node || node.nodeType !== 1) continue;
          if (node.classList && node.classList.contains("hb-ripple")) continue;
          if (node.hasAttribute("data-anim") || (node.classList && node.classList.contains("hb-stagger")) ||
              (node.querySelector && node.querySelector("[data-anim], .hb-stagger"))) {
            queueNode(node);
          }
        }
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------------- ripple ---------------- */
  function spawnRipple(host, clientX, clientY) {
    if (!host || !host.getBoundingClientRect) return;
    var rect = host.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    // Add positioning/clipping classes only for the life of the ripple so
    // focus rings, shadows and dropdowns are not clipped permanently.
    var addedPos = false, addedClip = false;
    var pos = window.getComputedStyle ? window.getComputedStyle(host).position : "static";
    if (pos === "static" && !host.classList.contains("hb-ripple-host")) {
      host.classList.add("hb-ripple-host");
      addedPos = true;
    }
    if (!host.classList.contains("hb-ripple-clip")) {
      host.classList.add("hb-ripple-clip");
      addedClip = true;
    }
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      x = rect.width / 2;
      y = rect.height / 2;
    }
    var radius = Math.ceil(Math.sqrt(Math.pow(Math.max(x, rect.width - x), 2) + Math.pow(Math.max(y, rect.height - y), 2)));
    if (!isFinite(radius) || radius < 1) radius = 40;
    radius = Math.min(radius, 900);

    var span = document.createElement("span");
    span.className = "hb-ripple";
    span.setAttribute("aria-hidden", "true");
    span.style.setProperty("--hb-x", x.toFixed(1) + "px");
    span.style.setProperty("--hb-y", y.toFixed(1) + "px");
    span.style.setProperty("--hb-r", radius + "px");

    var removed = false;
    function remove() {
      if (removed) return;
      removed = true;
      if (span.parentNode) span.parentNode.removeChild(span);
      var stillActive = false;
      for (var i = 0; i < host.children.length; i++) {
        var child = host.children[i];
        if (child.classList && child.classList.contains("hb-ripple")) { stillActive = true; break; }
      }
      if (!stillActive) {
        if (addedClip) host.classList.remove("hb-ripple-clip");
        if (addedPos) host.classList.remove("hb-ripple-host");
      }
    }
    span.addEventListener("animationend", remove, { once: true });
    setTimeout(remove, 900);
    host.appendChild(span);
  }

  function onPointerDown(e) {
    if (reduceNow()) return;
    if (e.pointerType === "mouse" && typeof e.button === "number" && e.button !== 0) return;
    var target = e.target;
    if (!target || !target.closest) return;
    var host = target.closest(RIPPLE_SEL);
    if (!host || isSvgEl(host) || host.closest("svg") && !host.closest("button")) return;
    if (host.closest(".nav-toggle")) return;
    if (host.disabled) return;
    if (host.getAttribute("aria-disabled") === "true") return;
    try { if (host.matches(":disabled")) return; } catch (err) {}
    spawnRipple(host, e.clientX, e.clientY);
  }

  /* ---------------- magnetic hover ---------------- */
  var magEl = null;
  var magHover = false;
  var magCur = { x: 0, y: 0 };
  var magTarget = { x: 0, y: 0 };
  var magRaf = 0;

  function clearMag() {
    if (magEl && magEl.style) {
      if (supportsTranslate) magEl.style.translate = "";
    }
    magEl = null;
    magHover = false;
    magCur.x = magCur.y = 0;
    magTarget.x = magTarget.y = 0;
    if (magRaf) { cancelAnimationFrame(magRaf); magRaf = 0; }
  }
  function startMag() {
    if (!magRaf) magRaf = requestAnimationFrame(magTick);
  }
  function magTick() {
    magRaf = 0;
    if (!magEl) return;
    magCur.x += (magTarget.x - magCur.x) * 0.2;
    magCur.y += (magTarget.y - magCur.y) * 0.2;
    var dx = magTarget.x - magCur.x;
    var dy = magTarget.y - magCur.y;
    var done = Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05;
    if (done && !magHover) {
      clearMag();
      return;
    }
    magEl.style.translate = magCur.x.toFixed(2) + "px " + magCur.y.toFixed(2) + "px";
    if (!done) startMag();
  }
  function onPointerMove(e) {
    if (!supportsTranslate || !fineNow() || reduceNow() || e.pointerType === "touch") {
      if (magEl) clearMag();
      return;
    }
    var target = e.target;
    var el = target && target.closest ? target.closest(MAGNET_SEL) : null;
    if (el && (isPinned(el) || el.disabled || el.getAttribute("aria-disabled") === "true" || (el.closest && el.closest("svg")))) {
      el = null;
    }
    if (el !== magEl) {
      if (magEl) clearMag();
      if (!el) return;
      magEl = el;
      magHover = true;
      magCur.x = 0;
      magCur.y = 0;
      magTarget.x = 0;
      magTarget.y = 0;
    }
    if (!magEl) return;
    magHover = true;
    var r = magEl.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    var nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    var ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    nx = Math.max(-1, Math.min(1, nx));
    ny = Math.max(-1, Math.min(1, ny));
    magTarget.x = nx * MAG_MAX;
    magTarget.y = ny * MAG_MAX;
    startMag();
  }
  function onPointerGone() {
    if (!magEl) return;
    magHover = false;
    magTarget.x = 0;
    magTarget.y = 0;
    if (reduceNow() || !fineNow()) clearMag();
    else startMag();
  }

  /* ---------------- pulse helper ---------------- */
  function pulse(el) {
    if (!el || !el.classList || reduceNow()) return;
    if (typeof el.animate === "function") {
      try {
        el.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
          { duration: 360, easing: "cubic-bezier(.2,.7,.2,1)" }
        );
        return;
      } catch (e) {}
    }
    el.classList.remove("hb-pulse");
    void el.offsetWidth;
    el.classList.add("hb-pulse");
    setTimeout(function () { el.classList.remove("hb-pulse"); }, 500);
  }

  /* ---------------- lifecycle ---------------- */
  var HBMotion = {
    reduce: reduceNow(),
    finePointer: fineNow(),
    ready: ready,
    observe: refresh,
    refresh: refresh,
    pulse: pulse
  };
  window.HBMotion = HBMotion;

  function onPrefChange() {
    HBMotion.reduce = reduceNow();
    HBMotion.finePointer = fineNow();
    if (HBMotion.reduce) {
      rootEl.classList.add("hb-reduce");
      revealAllPending();
    } else {
      rootEl.classList.remove("hb-reduce");
    }
    if (!HBMotion.finePointer && magEl) clearMag();
    if (!HBMotion.reduce && !io) setupObserver();
  }

  function init() {
    rootEl.classList.add("hb-motion");
    if (reduceNow()) {
      rootEl.classList.add("hb-reduce");
    } else {
      setupObserver();
    }
    try { refresh(document); } catch (e) { revealAllPending(); }
    startMutationObserver();

    // Safety net: if an observer callback is delayed or missed, never leave
    // elements in the viewport hidden. Off-screen elements still reveal on scroll.
    if (window.setTimeout) {
      window.setTimeout(revealInView, 1200);
      window.setTimeout(revealInView, 2800);
    }
    window.addEventListener("load", revealInView, { once: true });

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerGone, { passive: true });
    document.addEventListener("pointerout", function (e) {
      if (!e.relatedTarget) onPointerGone();
    }, { passive: true });
    window.addEventListener("blur", onPointerGone);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && magEl) clearMag();
    });

    if (mqReduce) {
      if (mqReduce.addEventListener) mqReduce.addEventListener("change", onPrefChange);
      else if (mqReduce.addListener) mqReduce.addListener(onPrefChange);
    }
    if (mqFine) {
      if (mqFine.addEventListener) mqFine.addEventListener("change", onPrefChange);
      else if (mqFine.addListener) mqFine.addListener(onPrefChange);
    }
  }

  ready(init);
})();

;
/* HomeBridge page + in-page view transitions.
   Plain IIFE. Injects #hbCurtain and #hbNavBar, intercepts cross-page links,
   reveals bfcache restores safely, and animates portal view intros. */
(function () {
  "use strict";

  var doc = document;
  var REDUCE_MQ = "(prefers-reduced-motion: reduce)";
  var NAV_KEY = "hb-nav-leaving";
  var NAV_FRESH_MS = 15000;
  var LEAVE_MS = 370;
  var ENTER_CLEANUP_MS = 600;
  var MARKUP = '<div class="hb-curtain-panel hb-curtain-panel--sky" data-panel="sky"></div>' +
    '<div class="hb-curtain-panel hb-curtain-panel--cobalt" data-panel="cobalt"></div>' +
    '<div class="hb-curtain-panel hb-curtain-panel--navy" data-panel="navy"></div>' +
    '<div class="hb-curtain-center" aria-hidden="true">' +
    '<span class="hb-curtain-mark"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M2.8 11.7 12 4.2l9.2 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M5.6 10.5V20h12.8v-9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M9.4 20c.6-3 4.6-3 5.2 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '</svg></span><span class="hb-curtain-word">HomeBridge</span>' +
    '<span class="hb-curtain-line" aria-hidden="true"></span></div>';

  var curtain = null, navBar = null;
  var leaving = false, navigated = false, booted = false;
  var entranceTimer = 0, navTimer = 0, safetyTimer = 0, navBarTimer = 0;
  var entranceFallback = 0, abortTimer = 0;
  var enterRafA = 0, enterRafB = 0, lastView = "", lastViewAt = 0;

  function prefersReduced() {
    try {
      return !!(window.matchMedia && window.matchMedia(REDUCE_MQ).matches);
    } catch (err) {
      return false;
    }
  }

  /* Only play the full entrance curtain when we arrived from an internal
     transition. Direct loads and deep links must show content immediately. */
  function markLeavingNav() {
    try {
      window.sessionStorage.setItem(NAV_KEY, String(Date.now()));
    } catch (err) { /* storage can be blocked; entrance is skipped then */ }
  }
  function clearLeavingNav() {
    try { window.sessionStorage.removeItem(NAV_KEY); } catch (err) {}
  }
  function consumeLeavingNav() {
    try {
      var raw = window.sessionStorage.getItem(NAV_KEY);
      window.sessionStorage.removeItem(NAV_KEY);
      if (!raw) return false;
      var stamp = Number(raw);
      if (!isFinite(stamp)) return false;
      var age = Date.now() - stamp;
      return age >= 0 && age < NAV_FRESH_MS;
    } catch (err) {
      return false;
    }
  }

  function now() {
    return (window.performance && typeof window.performance.now === "function")
      ? window.performance.now()
      : Date.now();
  }

  function inject() {
    if (curtain && navBar) return;
    if (!doc.body) return;
    curtain = doc.getElementById("hbCurtain");
    if (!curtain) {
      curtain = doc.createElement("div");
      curtain.id = "hbCurtain";
      curtain.className = "hb-curtain";
      curtain.setAttribute("aria-hidden", "true");
      curtain.innerHTML = MARKUP;
      doc.body.appendChild(curtain);
    }

    navBar = doc.getElementById("hbNavBar");
    if (!navBar) {
      navBar = doc.createElement("div");
      navBar.id = "hbNavBar";
      navBar.className = "hb-navbar";
      navBar.setAttribute("aria-hidden", "true");
      doc.body.appendChild(navBar);
    }
  }
  function showNavBar(duration) {
    if (!navBar) return;
    window.clearTimeout(navBarTimer);
    navBar.classList.remove("is-on");
    // Restart the CSS animation cleanly.
    void navBar.offsetWidth;
    navBar.classList.add("is-on");
    navBarTimer = window.setTimeout(function () {
      navBar.classList.remove("is-on");
    }, duration || 1050);
  }

  function clearEntranceTimers() {
    window.clearTimeout(entranceTimer);
    window.clearTimeout(entranceFallback);
    entranceFallback = 0;
    if (enterRafA) window.cancelAnimationFrame(enterRafA);
    if (enterRafB) window.cancelAnimationFrame(enterRafB);
    enterRafA = 0;
    enterRafB = 0;
  }

  function finishEntrance() {
    clearEntranceTimers();
    if (!curtain || leaving) return;
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
  }

  function beginEntrance() {
    if (!curtain || leaving || prefersReduced()) return;
    clearEntranceTimers();

    // Start fully covered with no transition, then play the reveal.
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
    void curtain.offsetWidth;
    curtain.classList.add("is-active", "is-entering");
    void curtain.offsetWidth;

    // Even if rAF is suspended (background tab, headless), never stay covered.
    entranceFallback = window.setTimeout(finishEntrance, 950);

    enterRafA = window.requestAnimationFrame(function () {
      enterRafA = 0;
      enterRafB = window.requestAnimationFrame(function () {
        enterRafB = 0;
        if (!curtain || leaving || !curtain.classList.contains("is-entering")) return;
        curtain.classList.remove("is-entering");
        curtain.classList.add("is-leaving");
        showNavBar();
        entranceTimer = window.setTimeout(finishEntrance, ENTER_CLEANUP_MS);
      });
    });
  }

  function resetCurtain() {
    clearEntranceTimers();
    window.clearTimeout(entranceTimer);
    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    window.clearTimeout(navBarTimer);
    window.clearTimeout(abortTimer);
    abortTimer = 0;
    entranceFallback = 0;
    leaving = false;
    navigated = false;
    clearLeavingNav();
    if (curtain) curtain.classList.remove("is-active", "is-leaving", "is-entering");
    if (navBar) navBar.classList.remove("is-on");
  }

  function beginLeave(url) {
    if (!curtain || leaving) return;
    leaving = true;
    navigated = false;
    markLeavingNav();
    clearEntranceTimers();
    exitCleanup();

    // Normalise to the hidden default (no transition), then animate in.
    curtain.classList.remove("is-active", "is-leaving", "is-entering");
    void curtain.offsetWidth;
    curtain.classList.add("is-active");
    void curtain.offsetWidth;
    showNavBar(1250);

    function go() {
      if (navigated) return;
      navigated = true;
      try {
        window.location.assign(url);
      } catch (err) {
        window.location.href = url;
      }
    }

    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    navTimer = window.setTimeout(go, LEAVE_MS);
    // Safety nets: retry navigation, then lift the curtain if the browser
    // blocked or cancelled the navigation so the page is never trapped.
    safetyTimer = window.setTimeout(go, LEAVE_MS + 900);
    window.clearTimeout(abortTimer);
    abortTimer = window.setTimeout(function () {
      abortTimer = 0;
      resetCurtain();
    }, LEAVE_MS + 1800);
  }

  // Separate helper keeps timer cleanup explicit when leaving starts.
  function exitCleanup() {
    window.clearTimeout(entranceTimer);
    window.clearTimeout(entranceFallback);
    window.clearTimeout(navTimer);
    window.clearTimeout(safetyTimer);
    window.clearTimeout(abortTimer);
    entranceFallback = 0;
    abortTimer = 0;
  }

  function isTransitionableLink(link) {
    if (!link || link.nodeType !== 1) return null;
    if (link.target && link.target !== "_self") return null;
    if (link.hasAttribute("download")) return null;
    if (link.hasAttribute("data-no-transition") || link.closest("[data-no-transition]")) return null;
    var raw = (link.getAttribute("href") || "").trim();
    if (!raw || raw.charAt(0) === "#") return null;
    if (/^(mailto|tel|javascript|blob|data):/i.test(raw)) return null;
    var url;
    try {
      url = new URL(raw, window.location.href);
    } catch (err) {
      return null;
    }
    if (url.origin !== window.location.origin) return null;
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.pathname === window.location.pathname) return null;
    if (curtain && curtain.contains(link)) return null;
    return url;
  }

  function onClick(e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target;
    if (!target || typeof target.closest !== "function") return;
    var link = target.closest("a[href]");
    if (!link) return;

    var url = isTransitionableLink(link);
    if (!url) return;

    if (leaving) {
      // A second click while the curtain is down must not trigger a second navigation.
      e.preventDefault();
      return;
    }
    if (prefersReduced()) return;

    e.preventDefault();
    beginLeave(url.href);
  }

  function findSection(view, section) {
    if (section) return section;
    var sections = doc.querySelectorAll("section[data-section]");
    var visible = null;
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (s.hidden) continue;
      if (!visible) visible = s;
      if (view && s.dataset.section === view) return s;
    }
    return visible;
  }

  function revealView(view, section) {
    if (prefersReduced()) return;
    var sec = findSection(view, section);
    if (!sec || sec.hidden) return;
    if (sec.closest(".process-jack, .proof-jack")) return;

    var key = view || sec.dataset.section || "";
    var stamp = now();
    if (key === lastView && Math.abs(stamp - lastViewAt) < 450) return;
    lastView = key;
    lastViewAt = stamp;

    var candidates = sec.querySelectorAll(".browse-head, .list-hero-grid > *, .hero-copy > *");
    var targets = [];
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el || el.hidden) continue;
      if (el.closest(".process-jack, .proof-jack, #processStage, #proofStage")) continue;
      if (targets.indexOf(el) !== -1) continue;
      if (!el.getClientRects || !el.getClientRects().length) continue;
      if (typeof el.animate !== "function") continue;
      targets.push(el);
      if (targets.length >= 8) break;
    }
    if (!targets.length) return;

    for (var j = 0; j < targets.length; j++) {
      try {
        targets[j].animate(
          [
            { opacity: 0, transform: "translate3d(0, 12px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 420,
            delay: Math.min(j, 6) * 45,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards"
          }
        );
      } catch (err) { /* animation is an enhancement */ }
    }
  }

  function setupViewObserver() {
    if (!("MutationObserver" in window)) return;
    var sections = doc.querySelectorAll("section[data-section]");
    if (!sections.length) return;
    var hiddenState = new WeakMap();
    for (var i = 0; i < sections.length; i++) {
      hiddenState.set(sections[i], !!sections[i].hidden);
    }
    var mo = new MutationObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        var sec = entries[k].target;
        var wasHidden = hiddenState.get(sec);
        var isHidden = !!sec.hidden;
        hiddenState.set(sec, isHidden);
        if (wasHidden && !isHidden) revealView(sec.dataset.section || "", sec);
      }
    });
    for (var n = 0; n < sections.length; n++) {
      mo.observe(sections[n], { attributes: true, attributeFilter: ["hidden"] });
    }
  }

  function init() {
    if (booted) return;
    booted = true;
    var arrivedFromNav = consumeLeavingNav();
    if (prefersReduced() || !doc.body) return;

    inject();
    if (!curtain) return;

    // Seed the current view so the initial page reveal (curtain + page CSS)
    // is not doubled by an immediate hb:viewchange intro.
    var hashView = (window.location.hash || "").replace(/^#/, "");
    lastView = (hashView === "browse" || hashView === "list") ? hashView : "how";
    lastViewAt = now();

    window.addEventListener("click", onClick, false);
    doc.addEventListener("hb:viewchange", function (e) {
      revealView(e && e.detail && e.detail.view ? e.detail.view : "", null);
    });
    setupViewObserver();

    window.addEventListener("pageshow", function (e) {
      if (e.persisted) {
        // Restored from bfcache: no overlay, no leave guards, page fully interactive.
        resetCurtain();
      }
    });

    if (arrivedFromNav) {
      beginEntrance();
    } else {
      // Direct load or deep link: keep the page visible immediately.
      finishEntrance();
    }
  }

  // Expose a small API for integrations/tests without leaking internals.
  window.HBTransition = {
    revealView: revealView,
    reset: resetCurtain
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

;
/*
  HomeBridge — ambient particle + atmosphere mount.
  Mounts one pointer-events:none layer per page based on data-motion-ambient
  (leaves | snow | dust | spa | off) or page-name inference.
*/
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined" || !window.requestAnimationFrame) return;
  var doc = document, TAU = Math.PI * 2, TYPES = { leaves: 1, snow: 1, dust: 1, spa: 1 };
  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var coarseMq = window.matchMedia ? window.matchMedia("(pointer: coarse)") : null;
  var mounted = false, running = false, visible = true, rafId = 0, lastTs = 0;
  var wrap = null, canvas = null, ctx = null, type = "", W = 0, H = 0, DPR = 1, particles = [], puffSprite = null;
  var resizeObs = null, io = null, resizeTimer = 0;
  function prefersReduce() { return !!(reduceMq && reduceMq.matches); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function mobileMode() { return window.innerWidth < 720 || !!(coarseMq && coarseMq.matches); }
  function particleTarget() { var cap = mobileMode() ? 12 : 28, ratio = type === "spa" ? 0.5 : type === "dust" ? 0.85 : 1; return Math.max(mobileMode() ? 6 : 10, Math.round(cap * ratio)); }
  function detectAmbient() {
    var rootEl = doc.documentElement, body = doc.body;
    var raw = ((rootEl && rootEl.getAttribute("data-motion-ambient")) || (body && body.getAttribute("data-motion-ambient")) || "").trim().toLowerCase();
    if (raw === "off" || raw === "none" || raw === "false") return "";
    if (TYPES[raw]) return raw;
    var page = (location.pathname.split("/").pop() || "").toLowerCase(), home = "";
    try { home = (new URLSearchParams(location.search).get("home") || "").toLowerCase(); } catch (e) {}
    if (page === "design.html") return "dust";
    if (page.indexOf("tour") === 0) return (home === "hokuto" || home === "iiyama") ? "snow" : "dust";
    if (page === "portal.html" || page === "index.html" || page === "") return "leaves";
    return "";
  }
  function pickHost() {
    var page = (location.pathname.split("/").pop() || "").toLowerCase(), isTourPage = page.indexOf("tour") === 0;
    var stage = doc.querySelector(".st-stage");
    if (stage) return { el: stage, cls: "hb-ambient--stage", prepend: false };
    if (isTourPage && doc.getElementById("scene")) return { el: doc.body, cls: "hb-ambient--tour", prepend: true };
    var hero = doc.querySelector(".hero");
    if (!isTourPage && hero) return { el: hero, cls: "hb-ambient--hero", prepend: true };
    if (isTourPage) return { el: doc.body, cls: "hb-ambient--tour", prepend: true };
    return { el: doc.body, cls: "hb-ambient--page", prepend: true };
  }
  function buildLayer(host) {
    var is3d = host.cls === "hb-ambient--stage" || host.cls === "hb-ambient--tour";
    wrap = doc.createElement("div"); wrap.className = "hb-ambient " + host.cls + (is3d ? " hb-ambient--particles" : "");
    wrap.setAttribute("data-hb-ambient", type); wrap.setAttribute("aria-hidden", "true");
    /* 3D pages already carry their own grain, sheen and glow in motion-3d.css.
       Keep only the drifting particle canvas there to avoid stacked overlays and
       heavy blurred paint over the WebGL scene. */
    if (!is3d) {
      var aurora = doc.createElement("div"); aurora.className = "hb-aurora";
      for (var i = 0; i < 3; i++) aurora.appendChild(doc.createElement("span"));
      wrap.appendChild(aurora);
      var sweep = doc.createElement("div"); sweep.className = "hb-light-sweep"; wrap.appendChild(sweep);
      var grain = doc.createElement("div"); grain.className = "hb-grain-drift"; wrap.appendChild(grain);
    }
    canvas = doc.createElement("canvas"); canvas.className = "hb-petal-canvas"; canvas.setAttribute("aria-hidden", "true");
    wrap.appendChild(canvas);
    if (host.prepend) host.el.insertBefore(wrap, host.el.firstChild); else host.el.appendChild(wrap);
  }
  function makePuffSprite() {
    var c = doc.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext && c.getContext("2d"); if (!g) return null;
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(.45, "rgba(255,255,255,.2)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
  }
  function makeParticle() {
    var x = rand(0, W || 1), y = rand(0, H || 1);
    if (type === "leaves") {
      var c = pick([[208,132,64],[184,94,54],[222,171,96],[92,127,196],[156,186,226]]);
      return { shape: Math.random() < 0.42 ? "petal" : "leaf", x: x, y: y, size: rand(3.6, 8.6), vy: rand(8, 20), vx: rand(5, 15),
        sway: rand(7, 24), phase: rand(0, TAU), phaseSpd: rand(.45, 1.05), rot: rand(0, TAU), spin: rand(-.9, .9),
        alpha: rand(.34, .64), fill: "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")" };
    }
    if (type === "snow") {
      return { shape: "dot", x: x, y: y, size: rand(1.2, 3.4), vy: rand(14, 34), vx: rand(-6, 6), sway: rand(8, 20),
        phase: rand(0, TAU), phaseSpd: rand(.5, 1.05), alpha: rand(.28, .68), fill: "rgb(232,242,255)" };
    }
    if (type === "spa") {
      return { shape: "puff", x: x, y: y, size: rand(18, 44), vy: rand(-20, -8), vx: rand(-4, 4), sway: rand(6, 18),
        phase: rand(0, TAU), phaseSpd: rand(.3, .7), alpha: rand(.05, .11), fill: "rgb(238,244,252)" };
    }
    var dc = pick([[255,224,176],[226,236,255],[255,206,150]]);
    return { shape: "dot", x: x, y: y, size: rand(1.1, 3.0), vy: rand(5, 14) * (Math.random() < .5 ? -1 : 1),
      vx: rand(2, 8) * (Math.random() < .5 ? -1 : 1), sway: rand(4, 14), phase: rand(0, TAU), phaseSpd: rand(.35, .9),
      pulseSpd: rand(.5, 1.4), alpha: rand(.18, .46), fill: "rgb(" + dc[0] + "," + dc[1] + "," + dc[2] + ")" };
  }
  function seedParticles(n) { particles = []; for (var i = 0; i < n; i++) particles.push(makeParticle()); }
  function edgeFade(x, y, f) { var m = Math.min(f, Math.max(10, Math.min(W, H) * 0.22)), a = Math.min(x, W - x, y, H - y) / m; return a <= 0 ? 0 : a >= 1 ? 1 : a; }
  function drawLeaf(p, fade) {
    var s = p.size;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha * fade; ctx.fillStyle = p.fill; ctx.beginPath();
    if (p.shape === "petal") { ctx.ellipse(0, 0, s * 0.62, s * 0.95, 0, 0, TAU); ctx.fill(); }
    else {
      ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .78, -s * .56, s * .86, s * .34, 0, s);
      ctx.bezierCurveTo(-s * .86, s * .34, -s * .78, -s * .56, 0, -s); ctx.fill();
      ctx.globalAlpha = p.alpha * fade * 0.42; ctx.strokeStyle = "rgba(255,246,232,1)"; ctx.lineWidth = Math.max(0.6, s * 0.085);
      ctx.beginPath(); ctx.moveTo(0, -s * .72); ctx.lineTo(0, s * .72); ctx.stroke();
    }
    ctx.restore();
  }
  function drawDust(p, fade, time) {
    var a = p.alpha * fade * (0.62 + 0.38 * Math.sin(time * p.pulseSpd + p.phase)); ctx.fillStyle = p.fill;
    ctx.globalAlpha = a * 0.28; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.7, 0, TAU); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
  }
  function drawSnow(p, fade) {
    var a = p.alpha * fade; ctx.fillStyle = p.fill;
    ctx.globalAlpha = a * 0.25; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.2, 0, TAU); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, TAU); ctx.fill();
  }
  function drawPuff(p, fade) {
    if (!puffSprite) return;
    var s = p.size * 2.4; ctx.globalAlpha = p.alpha * fade * (0.72 + 0.28 * Math.sin(p.phase));
    ctx.drawImage(puffSprite, p.x - s / 2, p.y - s / 2, s, s);
  }
  function drawFrame(dt, time) {
    if (!ctx || !W || !H) return;
    ctx.clearRect(0, 0, W, H);
    var falling = type === "leaves" || type === "snow";
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.phase += p.phaseSpd * dt;
      p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.6) * dt;
      p.y += p.vy * dt;
      if (p.rot !== undefined) p.rot += p.spin * dt;
      if (falling) {
        if (p.y > H + 22) { p.y = -22; p.x = rand(0, W); }
        if (p.x < -36) p.x = W + 36; else if (p.x > W + 36) p.x = -36;
      } else {
        if (p.y < -36) p.y = H + 36; else if (p.y > H + 36) p.y = -36;
        if (p.x < -36) p.x = W + 36; else if (p.x > W + 36) p.x = -36;
      }
      var fade = edgeFade(p.x, p.y, falling ? 24 : 34);
      if (fade <= 0.01) continue;
      if (type === "leaves") drawLeaf(p, fade);
      else if (type === "spa") drawPuff(p, fade);
      else if (type === "snow") drawSnow(p, fade);
      else drawDust(p, fade, time);
    }
    ctx.globalAlpha = 1;
  }
  function resize() {
    if (!wrap || !canvas) return;
    var rect = wrap.getBoundingClientRect();
    var w = Math.round(rect.width || wrap.clientWidth || window.innerWidth || 1), h = Math.round(rect.height || wrap.clientHeight || window.innerHeight || 1);
    if (w < 2 || h < 2) return;
    var nextDpr = Math.min(window.devicePixelRatio || 1, mobileMode() ? 1 : 1.5);
    if (w === W && h === H && nextDpr === DPR) return;
    W = w; H = h; DPR = nextDpr;
    canvas.width = Math.max(1, Math.round(W * DPR)); canvas.height = Math.max(1, Math.round(H * DPR));
    if (ctx) ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var max = particleTarget();
    if (!particles.length) seedParticles(max);
    else {
      if (particles.length > max) particles.length = max;
      else while (particles.length < max) particles.push(makeParticle());
      for (var i = 0; i < particles.length; i++) {
        particles[i].x = Math.min(Math.max(particles[i].x, -36), W + 36);
        particles[i].y = Math.min(Math.max(particles[i].y, -36), H + 36);
      }
    }
    if (ctx && particles.length) drawFrame(0, performance.now() / 1000);
  }
  function tick(ts) {
    if (!running) return;
    rafId = requestAnimationFrame(tick);
    if (prefersReduce() || doc.hidden || !visible) return;
    if (!lastTs) lastTs = ts;
    var dt = (ts - lastTs) / 1000; lastTs = ts;
    if (dt < 0) dt = 0; if (dt > 0.06) dt = 0.06;
    drawFrame(dt, ts / 1000);
  }
  function syncRun() {
    var should = mounted && !!ctx && !prefersReduce() && !doc.hidden && visible;
    if (should && !running) {
      if (!W || !H) resize();
      running = true; lastTs = 0; rafId = requestAnimationFrame(tick);
    } else if (!should && running) {
      running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0;
    }
  }
  function onWinResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 100); }
  function init() {
    if (mounted || prefersReduce() || !doc.body) return;
    type = detectAmbient();
    if (!type || doc.querySelector(".hb-ambient[data-hb-ambient]")) return;
    var page = (location.pathname.split("/").pop() || "").toLowerCase();
    if (page.indexOf("tour") === 0 && (window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4)) return;
    var host = pickHost(); if (!host || !host.el) return;
    buildLayer(host); mounted = true;
    ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) { canvas.style.display = "none"; return; }
    if (type === "spa") puffSprite = makePuffSprite();
    resize(); requestAnimationFrame(resize);
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) if (entries[i].target === wrap) visible = entries[i].isIntersecting;
        syncRun();
      }, { threshold: 0.01 });
      io.observe(wrap);
    }
    if (window.ResizeObserver) { resizeObs = new ResizeObserver(function () { resize(); }); resizeObs.observe(wrap); }
    window.addEventListener("resize", onWinResize, { passive: true });
    window.addEventListener("orientationchange", onWinResize, { passive: true });
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden) { lastTs = 0; resize(); } syncRun(); });
    setTimeout(resize, 180); syncRun();
  }
  function onReduceChange() {
    if (prefersReduce()) { syncRun(); return; }
    if (!mounted) { init(); return; }
    resize(); syncRun();
  }
  if (reduceMq) {
    if (reduceMq.addEventListener) reduceMq.addEventListener("change", onReduceChange);
    else if (reduceMq.addListener) reduceMq.addListener(onReduceChange);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();

;
/* Universal HomeBridge micro-interaction hooks.
   Adds focus/press/change feedback, smooth non-FAQ accordions and subtle block reveals.
   Plain IIFE, defensive, no preventDefault outside the accordion summary itself. */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__hbUI) return;
  window.__hbUI = true;

  var docEl = document.documentElement;
  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce = !!(reduceMq && reduceMq.matches);
  function onReduceChange(e) {
    reduce = e.matches;
    if (reduce) {
      var bodies = document.querySelectorAll(".hb-details-body");
      for (var i = 0; i < bodies.length; i++) {
        try { if (bodies[i].getAnimations) bodies[i].getAnimations().forEach(function (a) { a.cancel(); }); } catch (err) {}
        bodies[i].style.height = "";
        bodies[i].style.opacity = "";
        bodies[i].style.overflow = "";
      }
    }
  }
  if (reduceMq && reduceMq.addEventListener) {
    reduceMq.addEventListener("change", onReduceChange);
  } else if (reduceMq && reduceMq.addListener) {
    reduceMq.addListener(onReduceChange);
  }
  function isReduced() { return reduce; }
  function canAnimate() {
    return !isReduced() && typeof Element !== "undefined" && typeof Element.prototype.animate === "function";
  }

  if (docEl) docEl.classList.add("hb-ui-on");

  /* ---------- focus state on fields ---------- */
  function fieldHost(el) {
    if (!el || !el.closest) return null;
    return el.closest(".field, .search-wrap");
  }
  document.addEventListener("focusin", function (e) {
    var host = fieldHost(e.target);
    if (host) host.classList.add("hb-field-focus");
  }, true);
  document.addEventListener("focusout", function (e) {
    var host = fieldHost(e.target);
    if (!host) return;
    if (e.relatedTarget && host.contains(e.relatedTarget)) return;
    host.classList.remove("hb-field-focus");
  }, true);

  /* ---------- press feedback ---------- */
  var PRESS_SEL = "button:not(:disabled), .btn, [role=\"button\"], summary, .st-card, .st-preset";
  var pressTimers = new WeakMap();
  document.addEventListener("pointerdown", function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    if (!e.target || !e.target.closest) return;
    var el = e.target.closest(PRESS_SEL);
    if (!el || el.disabled) return;
    if (el instanceof SVGElement) return;
    if (el.id === "scene") return;
    var rect = el.getBoundingClientRect();
    el.style.setProperty("--hb-px", Math.round(e.clientX - rect.left) + "px");
    el.style.setProperty("--hb-py", Math.round(e.clientY - rect.top) + "px");
    if (isReduced()) return;
    var old = pressTimers.get(el);
    if (old) clearTimeout(old);
    el.classList.remove("hb-ui-press");
    /* restart the animation without forcing layout across the whole page */
    void el.offsetWidth;
    el.classList.add("hb-ui-press");
    pressTimers.set(el, setTimeout(function () {
      el.classList.remove("hb-ui-press");
      pressTimers.delete(el);
    }, 230));
  }, { passive: true });

  /* ---------- input / select change glow ---------- */
  var changeTimers = new WeakMap();
  function flashChanged(el) {
    if (!el || !el.classList) return;
    var old = changeTimers.get(el);
    if (old) clearTimeout(old);
    /* Keep one pulse alive while a range slider is dragged: no reflow per input tick. */
    if (!el.classList.contains("hb-ui-changed")) {
      void el.offsetWidth;
      el.classList.add("hb-ui-changed");
    }
    changeTimers.set(el, setTimeout(function () {
      el.classList.remove("hb-ui-changed");
      changeTimers.delete(el);
    }, el.type === "range" ? 420 : 480));
  }
  function isChangedControl(el) {
    if (!el || !el.tagName) return false;
    var tag = el.tagName.toLowerCase();
    if (tag === "select") return true;
    if (tag !== "input") return false;
    var type = (el.type || "text").toLowerCase();
    return type === "range" || type === "checkbox" || type === "radio";
  }
  document.addEventListener("change", function (e) {
    if (isChangedControl(e.target) && !isReduced()) flashChanged(e.target);
  }, true);
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || el.tagName !== "INPUT" || (el.type || "").toLowerCase() !== "range") return;
    if (!isReduced()) flashChanged(el);
  }, true);

  /* ---------- non-FAQ accordions: smooth height via WAAPI ---------- */
  var detailsState = new WeakMap();
  var SKIP_SUMMARY_SEL = ".faq-list details > summary, .faq-list summary";

  function directWrapper(details) {
    if (!details || !details.children) return null;
    for (var i = 0; i < details.children.length; i++) {
      var c = details.children[i];
      if (c.classList && c.classList.contains("hb-details-body")) return c;
    }
    return null;
  }

  function ensureBody(details) {
    var wrapper = directWrapper(details);
    if (wrapper) return wrapper;
    wrapper = document.createElement("div");
    wrapper.className = "hb-details-body";
    var nodes = [];
    for (var i = 0; i < details.childNodes.length; i++) {
      var n = details.childNodes[i];
      if (n.nodeType === 1 && n.tagName === "SUMMARY") continue;
      nodes.push(n);
    }
    for (var j = 0; j < nodes.length; j++) wrapper.appendChild(nodes[j]);
    details.appendChild(wrapper);
    wrapper.style.height = "";
    wrapper.style.opacity = "";
    wrapper.style.overflow = "";
    return wrapper;
  }

  function clearBody(wrapper) {
    if (!wrapper) return;
    wrapper.style.height = "";
    wrapper.style.opacity = "";
    wrapper.style.overflow = "";
  }

  function animateDetails(details, summary, e) {
    if (isReduced() || !canAnimate()) return false; /* let native toggle handle it */
    var state = detailsState.get(details) || {};
    if (state.anim) {
      try { state.anim.cancel(); } catch (err) {}
      if (state.closing) {
        /* finish the interrupted close so the next click opens cleanly */
        details.open = false;
        clearBody(state.wrapper);
        summary.setAttribute("aria-expanded", "false");
      } else {
        clearBody(state.wrapper);
      }
      state.anim = null;
      state.closing = false;
    }
    var wrapper;
    try {
      wrapper = state.wrapper || ensureBody(details);
    } catch (err) {
      return false; /* let native toggle handle it if wrapping fails */
    }
    if (!wrapper || typeof wrapper.animate !== "function") return false;
    state.wrapper = wrapper;
    wrapper.style.overflow = "hidden";
    var curOpen = details.open;
    e.preventDefault();

    if (curOpen) {
      var startH = wrapper.getBoundingClientRect().height;
      wrapper.style.height = startH + "px";
      wrapper.style.opacity = "1";
      var anim;
      try {
        anim = wrapper.animate([
          { height: startH + "px", opacity: 1 },
          { height: "0px", opacity: 0 }
        ], { duration: 210, easing: "cubic-bezier(.3,.1,.3,1)" });
      } catch (err) {
        clearBody(wrapper);
        details.open = false;
        summary.setAttribute("aria-expanded", "false");
        return true;
      }
      state.anim = anim;
      state.closing = true;
      detailsState.set(details, state);
      summary.setAttribute("aria-expanded", "true");
      anim.finished.then(function () {
        if (state.anim !== anim) return;
        details.open = false;
        clearBody(wrapper);
        summary.setAttribute("aria-expanded", "false");
        state.anim = null;
        state.closing = false;
      }).catch(function () {
        if (state.anim === anim) {
          clearBody(wrapper);
          state.anim = null;
          state.closing = false;
        }
      });
      return true;
    }

    details.open = true;
    wrapper.style.height = "0px";
    wrapper.style.opacity = "0";
    var target = wrapper.scrollHeight;
    var openAnim;
    try {
      openAnim = wrapper.animate([
        { height: "0px", opacity: 0 },
        { height: target + "px", opacity: 1 }
      ], { duration: 290, easing: "cubic-bezier(.2,.7,.2,1)" });
    } catch (err) {
      clearBody(wrapper);
      summary.setAttribute("aria-expanded", "true");
      return true;
    }
    state.anim = openAnim;
    state.closing = false;
    detailsState.set(details, state);
    summary.setAttribute("aria-expanded", "true");
    openAnim.finished.then(function () {
      if (state.anim !== openAnim) return;
      clearBody(wrapper);
      state.anim = null;
      state.closing = false;
    }).catch(function () {
      if (state.anim === openAnim) {
        clearBody(wrapper);
        state.anim = null;
        state.closing = false;
      }
    });
    return true;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || (e.button !== undefined && e.button !== 0)) return;
    var summary = e.target && e.target.closest ? e.target.closest("summary") : null;
    if (!summary) return;
    var details = summary.parentElement;
    if (!details || !details.tagName || details.tagName.toLowerCase() !== "details") return;
    if (summary.matches(SKIP_SUMMARY_SEL) || details.closest(".faq-list")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (isReduced() || !canAnimate()) return; /* native toggle */
    var handled = false;
    try { handled = animateDetails(details, summary, e); } catch (err) { handled = false; }
    if (handled) e.stopPropagation();
  }, true);

  /* Keep aria-expanded in sync for native toggles (reduced motion, programmatic) */
  document.addEventListener("toggle", function (e) {
    var d = e.target;
    if (!d || !d.tagName || d.tagName.toLowerCase() !== "details") return;
    if (d.closest && d.closest(".faq-list")) return;
    var summary = null;
    for (var i = 0; i < d.children.length; i++) {
      if (d.children[i].tagName === "SUMMARY") { summary = d.children[i]; break; }
    }
    if (!summary) return;
    summary.setAttribute("aria-expanded", d.open ? "true" : "false");
    if (d.open && !detailsState.get(d)) {
      var w = directWrapper(d);
      if (w) clearBody(w);
    }
  }, true);

  /* initial aria state for accordions that remain native (reduced motion) */
  var initSummaries = document.querySelectorAll("details > summary");
  for (var s = 0; s < initSummaries.length; s++) {
    var d = initSummaries[s].parentElement;
    if (d && d.tagName === "DETAILS" && !d.closest(".faq-list")) {
      if (!directWrapper(d)) {
        initSummaries[s].setAttribute("aria-expanded", d.open ? "true" : "false");
      }
    }
  }

  /* ---------- subtle reveal for filter / control blocks ---------- */
  var REVEAL_SEL = ".filter-panel, .results-bar, .search-form, .panel-controls, .st-finish, .st-light";
  var seen = new WeakSet();
  var revealObserver = null;

  function isPinnedArea(el) {
    return !!(el && el.closest && el.closest(".process-jack, .proof-jack, #processStage, #proofStage"));
  }

  function revealElement(el) {
    if (!el || seen.has(el) || isPinnedArea(el)) return;
    seen.add(el);
    el.classList.add("hb-ui-in");
    if (!canAnimate()) return;
    try {
      el.animate([
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" }
      ], { duration: 360, easing: "cubic-bezier(.2,.7,.2,1)" });
    } catch (err) {}
  }

  if ("IntersectionObserver" in window) {
    revealObserver = new window.IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          revealElement(entries[i].target);
          revealObserver.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  }

  function matchesReveal(el) {
    return !!(el && el.matches && el.matches(REVEAL_SEL));
  }
  function registerTree(root) {
    if (!root || root.nodeType !== 1) return;
    if (matchesReveal(root)) {
      if (revealObserver) revealObserver.observe(root);
      else revealElement(root);
    }
    if (root.querySelectorAll) {
      var nodes = root.querySelectorAll(REVEAL_SEL);
      for (var i = 0; i < nodes.length; i++) {
        if (revealObserver) revealObserver.observe(nodes[i]);
        else revealElement(nodes[i]);
      }
    }
  }
  function scan(root) {
    var nodes = (root || document).querySelectorAll(REVEAL_SEL);
    for (var i = 0; i < nodes.length; i++) {
      if (seen.has(nodes[i])) continue;
      if (revealObserver) revealObserver.observe(nodes[i]);
      else revealElement(nodes[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { scan(document); });
  } else {
    scan(document);
  }

  if ("MutationObserver" in window) {
    var mo = new window.MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1) registerTree(added[j]);
        }
      }
    });
    var startObserver = function () {
      if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) startObserver();
    else document.addEventListener("DOMContentLoaded", startObserver);
  }

  window.HBUI = { refresh: function () { scan(document); } };
})();

;
/*
  HomeBridge — kinetic typography
  Splits static major headings into word spans and plays a staggered WAAPI entrance.
  Skips reduced motion (no DOM changes), WAAPI-less browsers, dynamic text nodes,
  portal-motion-owned headings (.hero-title / .browse-title h1 / .list-hero h1)
  and any heading already processed by another module.
*/
(function () {
  "use strict";
  if (window.__hbTypo) return;
  window.__hbTypo = true;

  var docEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var SELECTOR = [
    ".faq-main h2",
    ".contact-card h3",
    ".matcher-copy h2",
    ".st-ld-main h2",
    ".st-title h1",
    ".st-panel-head h2",
    ".panel h2",
    ".ld-main h2",
    ".top-title h1"
  ].join(",");
  var SKIP_PORTAL = ".hero-title, .browse-title, .list-hero";
  var SKIP_CONTAINERS = "#drawer, #detailModal, #bookModal, #shortlistModal, #toast, #stepDetail, #panelBody, #matchResult, #grid, #bookBody, #shortlistBody, #inspector";
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1, TEXTAREA: 1, CODE: 1, PRE: 1, IMG: 1, VIDEO: 1, AUDIO: 1, IFRAME: 1, OBJECT: 1, EMBED: 1 };
  var DYNAMIC_IDS = {
    capT: 1, capS: 1, stopNow: 1, tourTitle: 1, panelTitle: 1, inspName: 1,
    roomChipText: 1, resultCount: 1, savedCount: 1, pieceCount: 1, formCount: 1,
    stepCounter: 1, proofCounter: 1, budgetOut: 1, ldPct: 1, ldNote: 1
  };

  function prefersReduced() {
    return !!(mqReduce && mqReduce.matches);
  }

  function canAnimate() {
    return !prefersReduced() &&
      typeof Element !== "undefined" &&
      typeof Element.prototype.animate === "function" &&
      typeof window.requestAnimationFrame === "function";
  }

  function all(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }

  function isEligible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id && DYNAMIC_IDS[el.id]) return false;
    if (el.closest && el.closest(SKIP_PORTAL)) return false;
    if (el.closest && el.closest(SKIP_CONTAINERS)) return false;
    if (el.closest && el.closest("[data-no-typo], [contenteditable]")) return false;
    if (el.isContentEditable) return false;
    if (el.dataset.hbTypo === "1" || el.dataset.hbSplit === "1" || el.dataset.hbWordsDone === "1" || el.dataset.hbTypoPlayed === "1") return false;
    if (el.querySelector(".hb-word, .hb-tword, [data-hb-word]")) return false;
    if (!el.textContent || !el.textContent.trim()) return false;
    return true;
  }

  function splitWords(root) {
    var words = [];
    function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (child) {
        if (child.nodeType === 3) {
          var text = child.nodeValue || "";
          if (!text.trim()) return;
          var frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            var outer = document.createElement("span");
            outer.className = "hb-tword";
            var inner = document.createElement("span");
            inner.className = "hb-tword-i";
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            words.push(inner);
          });
          if (child.parentNode === node) node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          if (SKIP_TAGS[child.tagName]) return;
          /* Keep <em> accents as one atomic animated chunk. Gradient-clipped
             italic text stays visible and moves with its own background. */
          if (child.tagName === "EM" && child.textContent && child.textContent.trim()) {
            if (child.parentNode === node && !child.querySelector(".hb-tword, .hb-word")) {
              var emOuter = document.createElement("span");
              emOuter.className = "hb-tword hb-tword--em";
              var emInner = document.createElement("span");
              emInner.className = "hb-tword-i";
              node.insertBefore(emOuter, child);
              emInner.appendChild(child);
              emOuter.appendChild(emInner);
              words.push(emInner);
            }
            return;
          }
          walk(child);
        }
      });
    }
    walk(root);
    return words;
  }

  function boot() {
    if (!canAnimate()) return;
    docEl.classList.add("hb-typo-on");

    var roots = all(SELECTOR).filter(isEligible);
    if (!roots.length) return;

    var width = window.innerWidth || (docEl && docEl.clientWidth) || 1024;
    var lowPower = width <= 640 || (typeof navigator !== "undefined" && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    var blurFrom = lowPower ? "blur(2px)" : "blur(6px)";
    var items = [];

    roots.forEach(function (el) {
      var words = splitWords(el);
      el.dataset.hbTypo = "1";
      if (words.length) items.push({ el: el, words: words });
    });
    if (!items.length) return;

    function play(item) {
      if (item.el.dataset.hbTypoPlayed === "1") return;
      item.el.dataset.hbTypoPlayed = "1";
      item.words.forEach(function (word, i) {
        var anim;
        var delay = Math.min(i * 22, 330);
        var duration = 460;
        var durationTotal = delay + duration + 180;
        var settled = false;
        function settle() {
          if (settled) return;
          settled = true;
          try { anim.cancel(); } catch (err) {}
          try {
            word.style.opacity = "";
            word.style.transform = "";
            word.style.filter = "";
          } catch (err) {}
        }
        try {
          anim = word.animate([
            { opacity: 0, transform: "translateY(0.42em)", filter: blurFrom },
            { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }
          ], {
            duration: duration,
            delay: delay,
            easing: EASE,
            fill: "backwards"
          });
        } catch (err) {
          try {
            word.style.opacity = "";
            word.style.transform = "";
            word.style.filter = "";
          } catch (e2) {}
          return;
        }
        if (anim) {
          anim.onfinish = settle;
          anim.oncancel = settle;
          /* Safety net: never leave a word stuck transparent if finish is missed. */
          window.setTimeout(function () {
            if (settled) return;
            try {
              if (anim.playState !== "finished") anim.finish();
            } catch (err) {}
            settle();
          }, durationTotal);
        }
      });
    }

    function inView(el) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || (docEl && docEl.clientHeight) || 800;
      return r.width > 0 && r.height > 0 && r.top < vh * 0.94 && r.bottom > 0;
    }

    /* Headings in the fixed studio header sit behind the loader. Wait for the
       studio-ready reveal so the entrance is actually seen, with a fallback. */
    function scheduleStudioTopPlay(item) {
      var done = false;
      var obs = null;
      function go() {
        if (done) return;
        done = true;
        if (obs) { try { obs.disconnect(); } catch (err) {} }
        window.setTimeout(function () { play(item); }, 120);
      }
      if (docEl.classList.contains("studio-ready")) { go(); return; }
      if ("MutationObserver" in window) {
        obs = new MutationObserver(function () {
          if (docEl.classList.contains("studio-ready")) go();
        });
        obs.observe(docEl, { attributes: true, attributeFilter: ["class"] });
      }
      window.setTimeout(go, 9000);
    }

    var waiting = [];
    items.forEach(function (item) {
      if (item.el.closest && item.el.closest(".st-top")) { scheduleStudioTopPlay(item); return; }
      if (inView(item.el)) play(item);
      else waiting.push(item);
    });
    if (!waiting.length) return;

    if (!("IntersectionObserver" in window)) {
      waiting.forEach(play);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        for (var i = 0; i < waiting.length; i++) {
          if (waiting[i].el === entry.target) {
            play(waiting[i]);
            break;
          }
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

    waiting.forEach(function (item) { observer.observe(item.el); });
  }

  function scheduleBoot() {
    var run = function () {
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(function () { window.setTimeout(boot, 0); });
      } else {
        window.setTimeout(boot, 0);
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", run, { once: true });
    } else {
      run();
    }
  }

  scheduleBoot();
})();

;
/* HomeBridge — data & visualisation motion hooks.
   Count-ups for static figures, pulse feedback for dynamic values, stepped
   blueprint route, gantt reveal, list staggers and form progress pulse.
   Plain IIFE, defensive, no preventDefault, never rewrites JS-owned values. */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__hbDataVizLoaded) return;
  window.__hbDataVizLoaded = true;

  var rootEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce = !!(mqReduce && mqReduce.matches);
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var activeCounts = new Map();
  var pulseTimers = new WeakMap();
  var boundPulse = new WeakSet();
  var seen = new WeakSet();
  var waiters = new Map();
  var observers = [];
  var io = null;
  var barTimer = 0;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function now() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function canAnimate() {
    return !reduce && typeof Element !== "undefined" && Element.prototype &&
      typeof Element.prototype.animate === "function";
  }
  function raf(fn) {
    if (typeof window.requestAnimationFrame === "function") return window.requestAnimationFrame(fn);
    return window.setTimeout(function () { fn(now()); }, 16);
  }
  function cancelRaf(id) {
    if (typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(id);
    else window.clearTimeout(id);
  }

  /* ---------------- numeric parsing / formatting ---------------- */
  function parseNumeric(str) {
    if (typeof str !== "string") return null;
    var m = /^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(str);
    if (!m) return null;
    var raw = m[2];
    var num = parseFloat(raw.replace(/,/g, ""));
    if (!isFinite(num)) return null;
    var dec = raw.indexOf(".") !== -1 ? raw.split(".")[1].length : 0;
    return { prefix: m[1], num: num, suffix: m[3], dec: dec, group: raw.indexOf(",") !== -1 };
  }

  function formatNumeric(value, dec, group) {
    var s = Number(value).toFixed(dec);
    if (group) {
      var parts = s.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      s = parts.join(".");
    }
    return s;
  }

  function primaryTextNode(el) {
    if (!el) return null;
    if (el.nodeType === 3) return /\d/.test(el.nodeValue || "") ? el : null;
    if (typeof document.createTreeWalker !== "function") return null;
    var walker = document.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && /\d/.test(node.nodeValue)) return node;
    }
    return null;
  }

  /* ---------------- count-up ---------------- */
  function countNode(node, duration, delay) {
    if (!node || reduce || typeof window.requestAnimationFrame !== "function") return;
    if (activeCounts.has(node)) return;
    var original = node.nodeValue;
    var parsed = parseNumeric(original);
    if (!parsed) return;

    /* Hold the element's current width so growing digits cannot shift nearby layout. */
    var host = node.parentElement;
    var prevMinWidth = null;
    if (host && host.style) {
      try {
        var hostW = host.getBoundingClientRect().width;
        if (hostW > 0) {
          prevMinWidth = host.style.minWidth;
          host.style.minWidth = hostW.toFixed(1) + "px";
        }
      } catch (e) { prevMinWidth = null; }
    }
    function releaseHost() {
      if (host && host.style && prevMinWidth !== null) {
        host.style.minWidth = prevMinWidth;
        prevMinWidth = null;
      }
    }

    var startTs = null;
    var rafId = 0;
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      if (rafId) cancelRaf(rafId);
      rafId = 0;
      if (node.nodeValue !== original) node.nodeValue = original;
      releaseHost();
      activeCounts.delete(node);
    }

    function step(ts) {
      if (done) return;
      if (startTs === null) startTs = ts;
      var elapsed = ts - startTs - delay;
      if (elapsed < 0) {
        rafId = raf(step);
        return;
      }
      var p = Math.min(1, elapsed / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = parsed.num * eased;
      node.nodeValue = parsed.prefix + formatNumeric(value, parsed.dec, parsed.group) + parsed.suffix;
      if (p < 1) {
        rafId = raf(step);
      } else {
        done = true;
        rafId = 0;
        node.nodeValue = original;
        releaseHost();
        activeCounts.delete(node);
      }
    }

    activeCounts.set(node, { finish: finish });
    /* Start from zero immediately so delayed rows/totals do not flash the final value first. */
    node.nodeValue = parsed.prefix + formatNumeric(0, parsed.dec, parsed.group) + parsed.suffix;
    rafId = raf(step);
  }

  /* ---------------- visibility helper ---------------- */
  function ensureIO() {
    if (io || !("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var cb = waiters.get(entry.target);
        if (!cb) return;
        waiters.delete(entry.target);
        try { io.unobserve(entry.target); } catch (e) {}
        try { cb(entry.target); } catch (e) {}
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  }

  function onceVisible(el, cb) {
    if (!el || seen.has(el)) return;
    seen.add(el);
    if (!("IntersectionObserver" in window)) {
      try { cb(el); } catch (e) {}
      return;
    }
    ensureIO();
    waiters.set(el, cb);
    io.observe(el);
  }

  /* ---------------- WAAPI list stagger ---------------- */
  function staggerChildren(list, step, duration) {
    if (!list || reduce || !canAnimate()) return;
    var items = [];
    for (var i = 0; i < list.children.length; i++) {
      if (list.children[i].tagName === "LI") items.push(list.children[i]);
    }
    items.forEach(function (el, idx) {
      try {
        el.animate(
          [
            { opacity: 0, transform: "translateY(10px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ],
          { duration: duration || 400, delay: idx * (step || 55), easing: EASE, fill: "backwards" }
        );
      } catch (e) {}
    });
  }

  /* ---------------- static count-ups ---------------- */
  function initCountUps() {
    var stats = $(".browse-stats");
    if (stats) {
      onceVisible(stats, function () {
        if (reduce) return;
        $$("dd", stats).forEach(function (dd, idx) {
          var node = primaryTextNode(dd);
          if (node) countNode(node, 780, idx * 85);
        });
      });
    }

    var heroPrice = $(".hero-price");
    if (heroPrice) {
      onceVisible(heroPrice, function () {
        if (reduce) return;
        var node = primaryTextNode(heroPrice);
        if (node) countNode(node, 820, 180);
      });
    }

    var ledger = $(".ledger-visual");
    if (ledger) {
      onceVisible(ledger, function () {
        if (reduce) return;
        var rows = $$("dl > div", ledger);
        if (canAnimate()) {
          rows.forEach(function (row, idx) {
            try {
              row.animate(
                [
                  { opacity: 0, transform: "translateY(12px)" },
                  { opacity: 1, transform: "translateY(0px)" }
                ],
                { duration: 420, delay: idx * 70, easing: EASE, fill: "backwards" }
              );
            } catch (e) {}
          });
        }
        $$("dl dd", ledger).forEach(function (dd, idx) {
          var node = primaryTextNode(dd);
          if (node) countNode(node, 760, 80 + idx * 90);
        });
        var total = $(".ledger-total b", ledger);
        if (total) {
          var totalNode = primaryTextNode(total);
          if (totalNode) countNode(totalNode, 900, 340);
        }
      });
    }

    var schedule = $(".schedule-visual") || $(".schedule-head");
    if (schedule) {
      onceVisible(schedule, function () {
        if (reduce) return;
        var head = $(".schedule-head b", schedule);
        if (!head) return;
        var node = primaryTextNode(head);
        if (node) countNode(node, 700, 80);
      });
    }
  }

  /* ---------------- gantt reveal ---------------- */
  function initGantt() {
    var gantt = $(".gantt");
    var blocks = $$(".gantt-block");
    if (!gantt || !blocks.length) return;
    blocks.forEach(function (block, idx) {
      block.style.setProperty("--hb-dv-i", String(idx));
      block.style.setProperty("--hb-dv-delay", (idx * 110) + "ms");
    });
    onceVisible(gantt, function () {
      blocks.forEach(function (block) { block.classList.add("is-in"); });
    });
  }

  /* ---------------- blueprint nodes ----------------
     portal.css owns the continuous scroll-driven stroke draw via
     --process-p on .bp-route. Only node state classes are updated here. */
  function initBlueprint() {
    var stage = $("#processStage");
    if (!stage) return;
    var nodes = $$(".bp-node");

    function apply() {
      var raw = parseInt(stage.getAttribute("data-step") || "0", 10);
      if (!isFinite(raw)) raw = 0;
      var count = nodes.length || 5;
      var step = Math.max(0, Math.min(count - 1, raw));
      nodes.forEach(function (node, idx) {
        node.classList.toggle("is-passed", idx <= step);
        node.classList.toggle("is-current", idx === step);
      });
    }

    apply();
    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(apply);
      mo.observe(stage, { attributes: true, attributeFilter: ["data-step"] });
      observers.push(mo);
    }
  }

  /* ---------------- coord list + owner steps stagger ---------------- */
  function initStaggers() {
    var coord = $(".coord-list");
    if (coord) onceVisible(coord, function () { staggerChildren(coord, 55, 400); });
    var ownerSteps = $(".owner-steps");
    if (ownerSteps) onceVisible(ownerSteps, function () { staggerChildren(ownerSteps, 60, 400); });
  }

  /* ---------------- dynamic value pulses ---------------- */
  function pulseDesignCount(el) {
    if (!el || reduce) return;
    if (typeof el.animate === "function") {
      try {
        el.animate(
          [
            { boxShadow: "0 0 0 0 rgba(158,200,255,.55)", borderColor: "rgba(158,200,255,.9)" },
            { boxShadow: "0 0 0 7px rgba(158,200,255,0)", borderColor: "rgba(216,232,250,.16)" }
          ],
          { duration: 440, easing: "ease-out" }
        );
      } catch (e) {}
    }
  }

  function pulseEl(el) {
    if (!el || reduce) return;
    if (el.id === "pieceCount" || (el.closest && el.closest(".st-count"))) {
      pulseDesignCount(el.closest ? (el.closest(".st-count") || el) : el);
      return;
    }
    el.classList.remove("hb-dv-pop");
    /* restart the keyframe */
    void el.offsetWidth;
    el.classList.add("hb-dv-pop");
    var old = pulseTimers.get(el);
    if (old) window.clearTimeout(old);
    pulseTimers.set(el, window.setTimeout(function () {
      el.classList.remove("hb-dv-pop");
    }, 520));
  }

  function bindPulse(el) {
    if (!el || el.nodeType !== 1 || boundPulse.has(el)) return;
    boundPulse.add(el);
    if (typeof MutationObserver === "undefined") return;
    var mo = new MutationObserver(function () { pulseEl(el); });
    mo.observe(el, { childList: true, characterData: true, subtree: true });
    observers.push(mo);
  }

  function scanAdded(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.matches && node.matches(".price")) {
      bindPulse(node);
      if (node.classList.contains("fee")) pulseEl(node);
    }
    if (node.querySelectorAll) {
      $$(".price", node).forEach(function (el) {
        bindPulse(el);
        if (el.classList.contains("fee")) pulseEl(el);
      });
    }
  }

  function initPulses() {
    var ids = ["#budgetOut", "#stepCounter", "#proofCounter", "#formCount", "#savedCount", "#resultCount", "#ldPct", "#pieceCount"];
    ids.forEach(function (sel) {
      var el = $(sel);
      if (el) bindPulse(el);
    });
    $$(".price").forEach(bindPulse);

    var fBudget = $("#fBudget");
    if (fBudget) {
      fBudget.addEventListener("input", function () {
        pulseEl($("#budgetOut"));
      }, { passive: true });
    }

    var bar = $("#formProgressBar");
    if (bar && typeof MutationObserver !== "undefined") {
      var barMo = new MutationObserver(function () {
        if (reduce) return;
        bar.classList.remove("hb-dv-bar-pulse");
        void bar.offsetWidth;
        bar.classList.add("hb-dv-bar-pulse");
        if (barTimer) window.clearTimeout(barTimer);
        barTimer = window.setTimeout(function () {
          bar.classList.remove("hb-dv-bar-pulse");
        }, 620);
      });
      barMo.observe(bar, { attributes: true, attributeFilter: ["style"] });
      observers.push(barMo);
    }

    if (typeof MutationObserver !== "undefined" && document.body) {
      var bodyMo = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          if (!m.addedNodes) return;
          for (var i = 0; i < m.addedNodes.length; i++) scanAdded(m.addedNodes[i]);
        });
      });
      bodyMo.observe(document.body, { childList: true, subtree: true });
      observers.push(bodyMo);
    }
  }

  /* ---------------- reduced-motion changes ---------------- */
  function applyReduce(next) {
    reduce = !!next;
    if (reduce) {
      rootEl.classList.remove("hb-dv-on");
      activeCounts.forEach(function (info) { info.finish(); });
      activeCounts.clear();
      if (barTimer) { window.clearTimeout(barTimer); barTimer = 0; }
      var bar = $("#formProgressBar");
      if (bar) bar.classList.remove("hb-dv-bar-pulse");
    } else {
      rootEl.classList.add("hb-dv-on");
    }
  }

  if (mqReduce) {
    if (typeof mqReduce.addEventListener === "function") {
      mqReduce.addEventListener("change", function (e) { applyReduce(e.matches); });
    } else if (typeof mqReduce.addListener === "function") {
      mqReduce.addListener(function (e) { applyReduce(e.matches); });
    }
  }

  /* ---------------- init ---------------- */
  function init() {
    if (!document.body) return;
    initBlueprint();
    initCountUps();
    initGantt();
    initStaggers();
    initPulses();
    /* Arm gantt hiding only after observers are wired, so bars cannot stick hidden. */
    if (!reduce) rootEl.classList.add("hb-dv-on");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

;
/*
  HomeBridge — scroll effects pack
  Header scrolled state, back-to-top control with progress ring, and
  scroll-revealed heading underlines. Load after portal.js. No pinned
  process/proof elements are touched and no existing scroll handlers are replaced.
*/
(function () {
  "use strict";

  var HEADING_SEL = ".faq-main h2,.browse-title h1,.list-hero h1,.matcher-copy h2,.aside-card h2,.site-footer .footer-col h3";
  var HEADER_AT = 24;
  var TOP_AT = 600;
  var RING_R = 21;
  var RING_C = 2 * Math.PI * RING_R;

  var root = document.documentElement;
  var header = null;
  var btn = null;
  var headingObserver = null;
  var motionMQ = null;
  var bodyObserver = null;
  var ticking = false;
  var mounted = false;
  var lastOn = null;
  var lastScrolled = null;

  function prefersReduced() {
    try { return !!(motionMQ ? motionMQ.matches : (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)); }
    catch (e) { return false; }
  }

  function pageY() {
    return window.pageYOffset || (document.scrollingElement && document.scrollingElement.scrollTop) || root.scrollTop || 0;
  }

  function maxScroll() {
    var se = document.scrollingElement || root;
    return Math.max(0, se.scrollHeight - window.innerHeight);
  }

  function isScrollable() {
    if (document.querySelector(".site-header")) return true;
    var se = document.scrollingElement || root;
    if (!se) return false;
    var overflow = "";
    try { overflow = window.getComputedStyle(document.body).overflowY; } catch (e) {}
    if (overflow === "hidden" || overflow === "clip") return false;
    return se.scrollHeight > window.innerHeight * 1.5;
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    if (window.requestAnimationFrame) window.requestAnimationFrame(update);
    else window.setTimeout(update, 16);
  }

  function onTopClick() {
    var behavior = prefersReduced() ? "auto" : "smooth";
    try {
      window.scrollTo({ top: 0, left: 0, behavior: behavior });
    } catch (e) {
      window.scrollTo(0, 0);
    }
    requestUpdate();
  }

  function makeButton() {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hb-top-btn";
    b.setAttribute("aria-label", "Back to top");
    b.setAttribute("aria-hidden", "true");
    b.tabIndex = -1;
    b.innerHTML =
      '<svg class="hb-top-ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
        '<circle class="hb-top-track" cx="24" cy="24" r="21"></circle>' +
        '<circle class="hb-top-prog" cx="24" cy="24" r="21"></circle>' +
      '</svg>' +
      '<svg class="hb-top-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>' +
      '</svg>';
    b.addEventListener("click", onTopClick);
    return b;
  }

  function markDrawn(el) {
    if (el && !el.classList.contains("hb-drawn")) el.classList.add("hb-drawn");
  }

  function markAllDrawn() {
    var els = document.querySelectorAll(HEADING_SEL);
    for (var i = 0; i < els.length; i++) {
      if (headingObserver) headingObserver.unobserve(els[i]);
      markDrawn(els[i]);
    }
  }

  function observeHeadings() {
    var els = document.querySelectorAll(HEADING_SEL);
    if (!els.length) return;
    if (prefersReduced() || !("IntersectionObserver" in window)) {
      markAllDrawn();
      return;
    }
    if (!headingObserver) {
      headingObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i];
          if (!entry.isIntersecting) continue;
          markDrawn(entry.target);
          headingObserver.unobserve(entry.target);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    for (var j = 0; j < els.length; j++) {
      if (!els[j].classList.contains("hb-drawn")) headingObserver.observe(els[j]);
    }
  }

  function ensureMounted() {
    if (mounted) return true;
    if (!isScrollable()) return false;
    mounted = true;
    root.classList.add("hb-scroll-on");
    header = document.querySelector(".site-header");
    if (!document.querySelector(".hb-top-btn")) {
      btn = makeButton();
      document.body.appendChild(btn);
    } else {
      btn = document.querySelector(".hb-top-btn");
    }
    observeHeadings();
    return true;
  }

  /* Hide the circular control while a pinned process/proof stage fills the view.
     Those stages place their own actions near the lower right corner, so the fixed
     button would otherwise overlap them on tablets and phones. */
  function pinnedStageActive() {
    if (prefersReduced()) return false;
    var ids = ["processStage", "proofStage"];
    var headerH = 0;
    if (header) {
      try { headerH = header.getBoundingClientRect().height || 0; } catch (e) { headerH = 0; }
    }
    for (var i = 0; i < ids.length; i++) {
      var stage = document.getElementById(ids[i]);
      if (!stage) continue;
      var cs = null;
      try { cs = window.getComputedStyle(stage); } catch (e) { cs = null; }
      if (!cs || cs.position !== "sticky") continue;
      var r = stage.getBoundingClientRect();
      if (r.height > window.innerHeight * 0.5 && Math.abs(r.top - headerH) <= 6) return true;
    }
    return false;
  }

  /* Keep the fixed control from covering card buttons on small screens. */
  function coversCardAction() {
    if (!btn) return false;
    var br = btn.getBoundingClientRect();
    if (br.width < 2 || br.height < 2) return false;
    var x1 = br.left - 10, x2 = br.right + 10, y1 = br.top - 10, y2 = br.bottom + 10;
    var links = document.querySelectorAll(".listing-actions .tour-link, .listing-actions .card-more");
    for (var i = 0; i < links.length; i++) {
      var r = links[i].getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.right > x1 && r.left < x2 && r.bottom > y1 && r.top < y2) return true;
    }
    return false;
  }

  function update() {
    ticking = false;
    if (!mounted) return;

    var y = pageY();

    if (header) {
      var scrolled = y > HEADER_AT;
      if (scrolled !== lastScrolled) {
        header.classList.toggle("hb-scrolled", scrolled);
        lastScrolled = scrolled;
      }
    }

    if (btn) {
      var max = maxScroll();
      var modalOpen = !!(document.body && document.body.classList.contains("modal-open"));
      var baseOn = y > TOP_AT && !modalOpen && max > 600;
      var on = baseOn && !pinnedStageActive() && !coversCardAction();
      if (on !== lastOn) {
        lastOn = on;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-hidden", on ? "false" : "true");
        btn.tabIndex = on ? 0 : -1;
        if (!on && document.activeElement === btn) btn.blur();
      }
      var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      btn.style.setProperty("--hb-scroll-p", p.toFixed(4));
      btn.style.setProperty("--hb-ring-offset", (RING_C * (1 - p)).toFixed(2));
    }
  }

  function onMotionChange() {
    if (prefersReduced()) markAllDrawn();
    requestUpdate();
  }

  function bind() {
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("load", requestUpdate);
    window.addEventListener("pageshow", requestUpdate);
    window.addEventListener("hashchange", function () {
      requestUpdate();
      window.setTimeout(requestUpdate, 80);
    }, { passive: true });
    document.addEventListener("hb:viewchange", function () {
      observeHeadings();
      requestUpdate();
      window.setTimeout(requestUpdate, 180);
    });
    document.addEventListener("hb:gridrender", function () {
      requestUpdate();
      window.setTimeout(requestUpdate, 180);
    });

    if (document.body && "MutationObserver" in window) {
      bodyObserver = new MutationObserver(requestUpdate);
      bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    if (window.matchMedia) {
      motionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (motionMQ.addEventListener) motionMQ.addEventListener("change", onMotionChange);
      else if (motionMQ.addListener) motionMQ.addListener(onMotionChange);
    }
  }

  function boot() {
    if (!document.body) return;
    if (!ensureMounted()) return;
    bind();
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

;
/*
  HomeBridge — FAQ + owner form motion
  - Smooth FAQ accordion via WAAPI height animation on .faq-list details (native fallback).
  - Owner form step entrance, step indicator, progress count, photo drop, thumbnails,
    error shake and success reveal.
  - Listen-only on portal.js controls: no preventDefault outside the FAQ summary toggle,
    no changes to form state, timers, focus, or submission.
*/
(function () {
  "use strict";
  if (window.__hbFaqForms) return;
  window.__hbFaqForms = true;

  var docEl = document.documentElement;
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var EASE = "cubic-bezier(.2,.7,.2,1)";

  function reduced() {
    return !!(mqReduce && mqReduce.matches);
  }
  function hasWAAPI() {
    return typeof Element !== "undefined" && Element.prototype && typeof Element.prototype.animate === "function";
  }
  function canAnimate() {
    return !reduced() && hasWAAPI();
  }
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function on(el, type, fn, opts) {
    if (el && el.addEventListener) el.addEventListener(type, fn, opts || false);
  }
  function childWithClass(parent, cls) {
    if (!parent) return null;
    for (var i = 0; i < parent.children.length; i++) {
      var c = parent.children[i];
      if (c.classList && c.classList.contains(cls)) return c;
    }
    return null;
  }
  function directSummary(details) {
    if (!details) return null;
    for (var i = 0; i < details.children.length; i++) {
      if (details.children[i].tagName === "SUMMARY") return details.children[i];
    }
    return null;
  }

  if (docEl) docEl.classList.add("hb-ff-on");

  /* ---------------- shared WAAPI helpers ---------------- */
  var activeAnims = new WeakMap();
  var bumpTimers = new WeakMap();

  function stopAnim(el) {
    var a = activeAnims.get(el);
    if (a) {
      try { a.cancel(); } catch (e) {}
      activeAnims["delete"](el);
    }
  }
  function play(el, keyframes, options) {
    if (!el || !canAnimate()) return null;
    stopAnim(el);
    try {
      var anim = el.animate(keyframes, options);
      activeAnims.set(el, anim);
      anim.addEventListener("finish", function () {
        if (activeAnims.get(el) === anim) activeAnims["delete"](el);
      });
      return anim;
    } catch (e) {
      return null;
    }
  }
  function bumpClass(el, cls, ms) {
    if (!el || reduced()) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    var prev = bumpTimers.get(el);
    if (prev) clearTimeout(prev);
    bumpTimers.set(el, setTimeout(function () { el.classList.remove(cls); }, ms || 440));
  }

  /* ============================================================
     FAQ accordion
     ============================================================ */
  var faqStates = new WeakMap();

  function initFaqAria() {
    $$(".faq-list details").forEach(function (details) {
      var summary = directSummary(details);
      if (summary) summary.setAttribute("aria-expanded", details.open ? "true" : "false");
    });
  }

  function syncFaqAria(e) {
    var d = e && e.target;
    if (!d || !d.tagName || d.tagName !== "DETAILS") return;
    if (!d.closest || !d.closest(".faq-list")) return;
    var summary = directSummary(d);
    if (!summary) return;
    summary.setAttribute("aria-expanded", d.open ? "true" : "false");
  }

  function clearFaqInline(answer) {
    if (!answer || !answer.style) return;
    answer.style.removeProperty("height");
    answer.style.removeProperty("overflow");
    answer.style.removeProperty("padding-bottom");
    answer.style.removeProperty("opacity");
  }

  function padBottomOf(answer) {
    try {
      var v = window.getComputedStyle(answer).paddingBottom;
      return v || "0px";
    } catch (e) {
      return "0px";
    }
  }

  function toggleFaq(details, summary, answer) {
    if (!details || !summary || !answer || !canAnimate()) return;
    var state = faqStates.get(details);
    if (!state) {
      state = { anim: null, phase: "idle", timer: 0 };
      faqStates.set(details, state);
    }

    var curH = 0;
    var hadAnim = false;
    if (state.anim) {
      hadAnim = true;
      try { curH = answer.getBoundingClientRect().height || 0; } catch (e) { curH = 0; }
    }
    var willOpen = state.phase === "closing" ? true : !details.open;

    // Stop any running animation before reversing or starting a new one.
    if (state.anim) {
      var old = state.anim;
      state.anim = null;
      try { old.cancel(); } catch (e) {}
    }
    if (state.timer) {
      clearTimeout(state.timer);
      state.timer = 0;
    }
    clearFaqInline(answer);

    var pb = padBottomOf(answer);
    var pbNum = parseFloat(pb);
    if (!isFinite(pbNum) || pbNum < 0) pbNum = 0;

    function finishOpen(anim) {
      if (state.anim !== anim) return;
      if (state.timer) { clearTimeout(state.timer); state.timer = 0; }
      state.anim = null;
      state.phase = "idle";
      details.open = true;
      clearFaqInline(answer);
      details.classList.remove("hb-ff-acc-busy");
      summary.setAttribute("aria-expanded", "true");
      try { anim.cancel(); } catch (e) {}
    }
    function finishClose(anim) {
      if (state.anim !== anim) return;
      if (state.timer) { clearTimeout(state.timer); state.timer = 0; }
      state.anim = null;
      state.phase = "idle";
      details.open = false;
      clearFaqInline(answer);
      details.classList.remove("hb-ff-acc-busy");
      summary.setAttribute("aria-expanded", "false");
      try { anim.cancel(); } catch (e) {}
    }

    if (willOpen) {
      details.open = true;
      var targetH = answer.scrollHeight || 0;
      if (targetH < 1) {
        try { targetH = answer.getBoundingClientRect().height || 0; } catch (e) {}
      }
      var startH = hadAnim && curH > 0 ? Math.min(curH, targetH) : 0;
      var startPad = Math.max(0, Math.min(pbNum, startH));

      answer.style.overflow = "hidden";
      answer.style.height = startH + "px";
      answer.style.paddingBottom = startPad + "px";
      answer.style.opacity = startH > 0 ? "1" : "0";
      summary.setAttribute("aria-expanded", "true");
      details.classList.add("hb-ff-acc-busy");
      state.phase = "opening";

      var animOpen;
      try {
        animOpen = answer.animate(
          [
            { height: startH + "px", paddingBottom: startPad + "px", opacity: startH > 0 ? 1 : 0 },
            { height: targetH + "px", paddingBottom: pb, opacity: 1 }
          ],
          { duration: 320, easing: EASE, fill: "both" }
        );
      } catch (e) {
        clearFaqInline(answer);
        details.classList.remove("hb-ff-acc-busy");
        state.phase = "idle";
        return;
      }
      state.anim = animOpen;
      animOpen.addEventListener("finish", function () { finishOpen(animOpen); });
      state.timer = setTimeout(function () { finishOpen(animOpen); }, 540);
    } else {
      if (!details.open) {
        clearFaqInline(answer);
        details.classList.remove("hb-ff-acc-busy");
        state.phase = "idle";
        summary.setAttribute("aria-expanded", "false");
        return;
      }
      var naturalH = 0;
      try { naturalH = answer.getBoundingClientRect().height || answer.scrollHeight || 0; } catch (e) { naturalH = answer.scrollHeight || 0; }
      var startH2 = hadAnim ? Math.max(0, curH) : naturalH;
      var startPad2 = Math.max(0, Math.min(pbNum, startH2));

      answer.style.overflow = "hidden";
      answer.style.height = startH2 + "px";
      answer.style.paddingBottom = startPad2 + "px";
      answer.style.opacity = "1";
      summary.setAttribute("aria-expanded", "false");
      details.classList.add("hb-ff-acc-busy");
      state.phase = "closing";

      var animClose;
      try {
        animClose = answer.animate(
          [
            { height: startH2 + "px", paddingBottom: startPad2 + "px", opacity: 1 },
            { height: "0px", paddingBottom: "0px", opacity: 0 }
          ],
          { duration: 270, easing: "cubic-bezier(.4,0,.2,1)", fill: "both" }
        );
      } catch (e) {
        details.open = false;
        clearFaqInline(answer);
        details.classList.remove("hb-ff-acc-busy");
        state.phase = "idle";
        return;
      }
      state.anim = animClose;
      animClose.addEventListener("finish", function () { finishClose(animClose); });
      state.timer = setTimeout(function () { finishClose(animClose); }, 500);
    }
  }

  function onFaqClick(e) {
    if (!canAnimate()) return;
    if (!e || e.defaultPrevented) return;
    if (typeof e.button === "number" && e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target;
    if (!target || !target.closest) return;
    var summary = target.closest("summary");
    if (!summary) return;
    var details = summary.parentElement;
    if (!details || !details.tagName || details.tagName.toLowerCase() !== "details") return;
    if (!details.closest || !details.closest(".faq-list")) return;
    var interactive = target.closest("a, button, input, select, textarea");
    if (interactive && interactive !== summary) return;
    var answer = childWithClass(details, "faq-answer") || details.querySelector(".faq-answer");
    if (!answer) return;
    e.preventDefault();
    toggleFaq(details, summary, answer);
  }

  function initFaq() {
    initFaqAria();
    on(document, "click", onFaqClick, true);
    // Capturing on document catches the non-bubbling toggle event for native/reduced-motion opens.
    on(document, "toggle", syncFaqAria, true);
  }

  /* ============================================================
     Owner form
     ============================================================ */
  function pageNodes(page) {
    var out = [];
    function add(el) {
      if (!el || el.nodeType !== 1) return;
      if (el.tagName === "LEGEND" || el.hidden) return;
      if (el.classList && el.classList.contains("sr-only")) return;
      out.push(el);
    }
    if (!page) return out;
    Array.prototype.forEach.call(page.children, function (child) {
      if (child.tagName === "LEGEND" || child.hidden) return;
      if (child.classList && child.classList.contains("form-grid")) {
        var fields = Array.prototype.filter.call(child.children, function (c) {
          return c.classList && c.classList.contains("field");
        });
        if (fields.length) fields.forEach(add);
        else add(child);
      } else if (child.id === "review") {
        Array.prototype.forEach.call(child.children, add);
      } else if (child.classList && child.classList.contains("thumbs")) {
        if (child.children.length) add(child);
      } else {
        add(child);
      }
    });
    return out;
  }

  function animateFormPage(page) {
    if (!canAnimate() || !page || page.hidden) return;
    var nodes = pageNodes(page);
    nodes.forEach(function (el, i) {
      play(
        el,
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        {
          duration: 340,
          delay: Math.min(i * 34, 240),
          easing: EASE,
          fill: "backwards"
        }
      );
    });
  }

  function initOwnerForm() {
    var form = $("#ownerForm");
    if (!form) return;

    if ("MutationObserver" in window) {
      var pageState = new WeakMap();
      $$(".form-page", form).forEach(function (p) { pageState.set(p, !p.hidden); });
      var mo = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var rec = records[i];
          if (rec.attributeName !== "hidden") continue;
          var page = rec.target;
          if (!page || !page.classList || !page.classList.contains("form-page")) continue;
          var nowVisible = !page.hidden;
          var wasVisible = pageState.get(page);
          pageState.set(page, nowVisible);
          if (nowVisible && wasVisible === false) animateFormPage(page);
        }
      });
      mo.observe(form, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
    }

    // Active step indicator pop
    var steps = $("#formSteps");
    if (steps && "MutationObserver" in window) {
      var stepState = new WeakMap();
      $$("li", steps).forEach(function (li) { stepState.set(li, li.classList.contains("is-current")); });
      var stepMo = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var li = records[i].target;
          if (!li || li.tagName !== "LI") continue;
          var isCur = li.classList.contains("is-current");
          var wasCur = stepState.get(li);
          stepState.set(li, isCur);
          if (isCur && wasCur !== true) {
            play(
              li,
              [
                { opacity: .55, transform: "translateY(3px)" },
                { opacity: 1, transform: "none" }
              ],
              { duration: 300, easing: EASE }
            );
          }
        }
      });
      stepMo.observe(steps, { subtree: true, attributes: true, attributeFilter: ["class"] });
    }

    // Form count bump
    var formCount = $("#formCount");
    if (formCount && "MutationObserver" in window) {
      var countMo = new MutationObserver(function () {
        bumpClass(formCount, "hb-ff-bump", 420);
      });
      countMo.observe(formCount, { childList: true, characterData: true, subtree: true });
    }

    // Photo drop zone + new thumbnails
    var drop = $("#drop");
    function dropBounce() {
      if (drop) bumpClass(drop, "hb-ff-drop-bump", 460);
    }
    if (drop) {
      on(drop, "drop", function () { setTimeout(dropBounce, 0); });
    }
    var photos = $("#oPhotos");
    if (photos) on(photos, "change", function () { dropBounce(); });

    var thumbs = $("#thumbs");
    if (thumbs && "MutationObserver" in window) {
      var thumbMo = new MutationObserver(function (records) {
        if (!canAnimate()) return;
        var added = [];
        for (var i = 0; i < records.length; i++) {
          var nodes = records[i].addedNodes;
          for (var j = 0; j < nodes.length; j++) {
            var n = nodes[j];
            if (n && n.nodeType === 1 && n.classList && n.classList.contains("thumb")) added.push(n);
          }
        }
        added.forEach(function (el, idx) {
          // motion-portal.css already animates .thumbs .thumb; only run WAAPI if CSS does not.
          var cssDriven = false;
          try {
            var an = window.getComputedStyle ? window.getComputedStyle(el).animationName : "none";
            cssDriven = !!an && an !== "none" && an.indexOf("hbPThumbIn") !== -1;
          } catch (e) { cssDriven = false; }
          if (cssDriven) return;
          play(
            el,
            [
              { opacity: 0, transform: "translateY(8px) scale(.86)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ],
            {
              duration: 320,
              delay: Math.min(idx * 38, 160),
              easing: EASE,
              fill: "backwards"
            }
          );
        });
      });
      thumbMo.observe(thumbs, { childList: true });
    }
  }

  /* ---------------- error message shake ---------------- */
  var errorShakeAt = 0;

  function initFormError() {
    var err = $("#formError");
    if (!err) return;

    function shake() {
      if (reduced()) return;
      var text = (err.textContent || "").trim();
      if (!text) return;
      var now = Date.now();
      if (now - errorShakeAt < 90) return;
      errorShakeAt = now;
      err.classList.remove("hb-ff-shake");
      void err.offsetWidth;
      err.classList.add("hb-ff-shake");
      var prev = bumpTimers.get(err);
      if (prev) clearTimeout(prev);
      bumpTimers.set(err, setTimeout(function () { err.classList.remove("hb-ff-shake"); }, 480));
    }

    if ("MutationObserver" in window) {
      var mo = new MutationObserver(function () { shake(); });
      mo.observe(err, { childList: true, characterData: true, subtree: true });
    }

    // Re-shake when the same validation error is triggered again without a DOM change.
    var next = $("#formNext");
    on(next, "click", function () {
      window.setTimeout(function () {
        if ((err.textContent || "").trim() && Date.now() - errorShakeAt >= 90) shake();
      }, 30);
    });
  }

  /* ---------------- success reveal ---------------- */
  function initFormSuccess() {
    var box = $("#formSuccess");
    if (!box) return;
    var lastSuccessAt = 0;
    var successTimer = 0;

    function clearSuccessAnim() {
      box.classList.remove("hb-ff-success-in");
      if (successTimer) { clearTimeout(successTimer); successTimer = 0; }
      Array.prototype.forEach.call(box.children, function (el) {
        if (el.nodeType === 1) stopAnim(el);
      });
    }

    function animateSuccess() {
      if (box.hidden || !box.classList.contains("form-success")) return;
      if (!box.children.length) return;
      var now = Date.now();
      if (now - lastSuccessAt < 140) return;
      lastSuccessAt = now;
      if (!canAnimate()) return;

      box.classList.remove("hb-ff-success-in");
      void box.offsetWidth;
      box.classList.add("hb-ff-success-in");

      var kids = Array.prototype.filter.call(box.children, function (el) {
        return el.nodeType === 1 && !(el.classList && el.classList.contains("success-mark"));
      });
      kids.forEach(function (el, i) {
        play(
          el,
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          {
            duration: 380,
            delay: 70 + Math.min(i * 55, 330),
            easing: EASE,
            fill: "backwards"
          }
        );
      });

      if (successTimer) clearTimeout(successTimer);
      successTimer = window.setTimeout(function () {
        box.classList.remove("hb-ff-success-in");
        successTimer = 0;
      }, 1150);
    }

    if ("MutationObserver" in window) {
      var mo = new MutationObserver(function () {
        if (box.hidden) {
          clearSuccessAnim();
          return;
        }
        animateSuccess();
      });
      // Watch visibility and injected success markup only (never our own class changes).
      mo.observe(box, { attributes: true, attributeFilter: ["hidden"], childList: true });
    }

    // If the form is reset while success is open, clean up any classes/timers.
    on(document, "click", function (e) {
      var reset = e.target && e.target.closest ? e.target.closest("[data-reset-owner]") : null;
      if (reset) window.setTimeout(clearSuccessAnim, 0);
    });
  }

  /* ---------------- field focus states ---------------- */
  function fieldOf(target) {
    if (!target || !target.tagName || !target.closest) return null;
    var tag = target.tagName;
    if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") return null;
    return target.closest(".field");
  }
  function initFieldFocus() {
    on(document, "focusin", function (e) {
      var f = fieldOf(e.target);
      if (f) f.classList.add("hb-ff-field-focus");
    }, true);
    on(document, "focusout", function (e) {
      var f = fieldOf(e.target);
      if (f) f.classList.remove("hb-ff-field-focus");
    }, true);
  }

  /* ---------------- submit press feedback ---------------- */
  var PRESS_SEL = "#formNext, #formBack, #bookSubmit, .book-submit, #ownerForm button[type='submit'], .book-submit-row button[type='submit']";
  function initPress() {
    on(document, "click", function (e) {
      if (!canAnimate()) return;
      var t = e.target && e.target.closest ? e.target.closest(PRESS_SEL) : null;
      if (!t || t.disabled) return;
      play(
        t,
        [
          { transform: "scale(.96)" },
          { transform: "scale(1)" }
        ],
        { duration: 170, easing: EASE }
      );
    });
  }

  /* ---------------- lifecycle ---------------- */
  function init() {
    initFaq();
    initOwnerForm();
    initFormError();
    initFormSuccess();
    initFieldFocus();
    initPress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.HBFaqForms = {
    reduce: reduced,
    refresh: initFaqAria
  };
})();

;
/* Cursor enhancement: soft halo, lagging ring, click burst. Native cursors stay intact. */
(function () {
  "use strict";

  var docEl = document.documentElement;
  if (!docEl || !window.matchMedia || !window.PointerEvent) return;

  var fineMQ = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  var INTERACTIVE = [
    "a",
    "button",
    "summary",
    "[role='button']",
    ".st-card",
    ".st-preset",
    ".listing-card",
    ".stops button",
    ".st-finish",
    ".st-light",
    ".st-color",
    ".check-pill",
    ".checks label",
    "input[type='range']",
    "select",
    ".hero-photo",
    ".drop"
  ].join(",");

  var TEXT_INPUT = [
    "input:not([type='range']):not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):not([type='reset'])",
    "textarea",
    "[contenteditable='true']",
    "[contenteditable='']"
  ].join(",");

  var GLOW_SIZE = 190;
  var RING_SIZE = 26;
  var MAX_BURSTS = 6;

  var active = false;
  var inside = false;
  var down = false;
  var hovering = false;
  var textMode = false;
  var rafId = 0;
  var tx = 0, ty = 0;
  var gx = 0, gy = 0;
  var rx = 0, ry = 0;
  var ringScale = 1;

  var glow = null;
  var ring = null;
  var bursts = [];

  function onMQChange() {
    if (fineMQ.matches && !reduceMQ.matches) activate();
    else deactivate();
  }

  function addMQListener(mq, fn) {
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
  }

  function targetInfo(target) {
    var out = { interactive: null, text: false };
    if (!target || target.nodeType !== 1 || !target.closest) return out;
    try {
      out.text = !!target.closest(TEXT_INPUT);
      if (!out.text) {
        var hit = target.closest(INTERACTIVE);
        if (hit) {
          var disabled = hit.disabled === true || hit.getAttribute("aria-disabled") === "true";
          if (!disabled) out.interactive = hit;
        }
      }
    } catch (e) {
      out.interactive = null;
      out.text = false;
    }
    return out;
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function hideAll() {
    inside = false;
    stopLoop();
    setVisible(false);
    setHover(false);
    setTextMode(false);
    setDown(false);
  }

  function setVisible(on) {
    if (!glow || !ring) return;
    glow.classList.toggle("is-visible", !!on);
    ring.classList.toggle("is-visible", !!on);
  }

  function setHover(on) {
    hovering = !!on;
    if (!glow || !ring) return;
    glow.classList.toggle("is-hover", hovering);
    ring.classList.toggle("is-hover", hovering);
    ensureLoop();
  }

  function setTextMode(on) {
    textMode = !!on;
    if (!glow || !ring) return;
    glow.classList.toggle("is-text", textMode);
    ring.classList.toggle("is-text", textMode);
  }

  function setDown(on) {
    down = !!on;
    if (ring) ring.classList.toggle("is-down", down);
    ensureLoop();
  }

  function render() {
    if (!glow || !ring) return;
    glow.style.transform = "translate3d(" + (gx - GLOW_SIZE / 2).toFixed(2) + "px," + (gy - GLOW_SIZE / 2).toFixed(2) + "px,0)";
    ring.style.transform = "translate3d(" + (rx - RING_SIZE / 2).toFixed(2) + "px," + (ry - RING_SIZE / 2).toFixed(2) + "px,0) scale(" + ringScale.toFixed(3) + ")";
  }

  function loop() {
    rafId = 0;
    if (!active || !glow || !ring || document.hidden) return;

    var dgx = tx - gx, dgy = ty - gy;
    var drx = tx - rx, dry = ty - ry;
    var scaleTarget = down ? 0.82 : (hovering && !textMode ? 1.55 : 1);
    var ds = scaleTarget - ringScale;

    gx += dgx * 0.14;
    gy += dgy * 0.14;
    rx += drx * 0.28;
    ry += dry * 0.28;
    ringScale += ds * 0.22;

    var settled =
      Math.abs(tx - gx) + Math.abs(ty - gy) < 0.08 &&
      Math.abs(tx - rx) + Math.abs(ty - ry) < 0.08 &&
      Math.abs(scaleTarget - ringScale) < 0.004;

    if (settled) {
      gx = tx; gy = ty;
      rx = tx; ry = ty;
      ringScale = scaleTarget;
    }

    render();

    if (!settled) rafId = requestAnimationFrame(loop);
  }

  function ensureLoop() {
    if (!active || rafId || document.hidden || !inside) return;
    rafId = requestAnimationFrame(loop);
  }

  function burst(x, y) {
    if (!active || reduceMQ.matches || bursts.length >= MAX_BURSTS) return;

    var b = document.createElement("span");
    b.className = "hb-cursor-burst";
    b.setAttribute("aria-hidden", "true");
    b.style.left = (x - 14) + "px";
    b.style.top = (y - 14) + "px";
    document.body.appendChild(b);
    bursts.push(b);

    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      var idx = bursts.indexOf(b);
      if (idx > -1) bursts.splice(idx, 1);
      if (b.parentNode) b.parentNode.removeChild(b);
    }

    if (typeof b.animate === "function") {
      var anim = b.animate(
        [
          { transform: "scale(.4)", opacity: 0.82 },
          { transform: "scale(1.75)", opacity: 0 }
        ],
        { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }
      );
      anim.onfinish = cleanup;
      anim.oncancel = cleanup;
      setTimeout(cleanup, 900);
    } else {
      b.classList.add("is-css");
      setTimeout(cleanup, 500);
    }
  }

  var handlers = {
    pointermove: function (e) {
      if (!active || e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;

      if (!inside) {
        inside = true;
        gx = rx = tx;
        gy = ry = ty;
        render();
        setVisible(true);
      }

      var info = targetInfo(e.target);
      setTextMode(info.text);
      setHover(!!info.interactive && !info.text);
      ensureLoop();
    },
    pointerdown: function (e) {
      if (!active || e.pointerType === "touch") return;
      if (e.pointerType === "mouse" && typeof e.button === "number" && e.button !== 0) return;
      setDown(true);
      var info = targetInfo(e.target);
      if (info.interactive && !info.text) burst(e.clientX, e.clientY);
    },
    pointerup: function (e) {
      if (!active || e.pointerType === "touch") return;
      setDown(false);
    },
    pointercancel: function () {
      if (active) setDown(false);
    },
    pointerleave: function (e) {
      if (e && e.pointerType === "touch") return;
      hideAll();
    },
    pointerout: function (e) {
      if (e && e.pointerType === "touch") return;
      /* relatedTarget is null when the pointer leaves the window/document. */
      if (!e.relatedTarget) hideAll();
    },
    blur: function () {
      hideAll();
    },
    visibilitychange: function () {
      if (document.hidden) hideAll();
    }
  };

  function bind() {
    document.addEventListener("pointermove", handlers.pointermove, { passive: true });
    document.addEventListener("pointerdown", handlers.pointerdown, { passive: true });
    document.addEventListener("pointerup", handlers.pointerup, { passive: true });
    document.addEventListener("pointercancel", handlers.pointercancel, { passive: true });
    document.addEventListener("pointerout", handlers.pointerout, { passive: true });
    docEl.addEventListener("pointerleave", handlers.pointerleave, { passive: true });
    window.addEventListener("blur", handlers.blur, { passive: true });
    document.addEventListener("visibilitychange", handlers.visibilitychange, { passive: true });
  }

  function unbind() {
    document.removeEventListener("pointermove", handlers.pointermove);
    document.removeEventListener("pointerdown", handlers.pointerdown);
    document.removeEventListener("pointerup", handlers.pointerup);
    document.removeEventListener("pointercancel", handlers.pointercancel);
    document.removeEventListener("pointerout", handlers.pointerout);
    docEl.removeEventListener("pointerleave", handlers.pointerleave);
    window.removeEventListener("blur", handlers.blur);
    document.removeEventListener("visibilitychange", handlers.visibilitychange);
  }

  function clearBursts() {
    for (var i = 0; i < bursts.length; i++) {
      if (bursts[i].parentNode) bursts[i].parentNode.removeChild(bursts[i]);
    }
    bursts.length = 0;
  }

  function activate() {
    if (active || !document.body || !fineMQ.matches || reduceMQ.matches) return;
    if (!glow) {
      glow = document.createElement("div");
      glow.className = "hb-cursor-glow";
      glow.setAttribute("aria-hidden", "true");
    }
    if (!ring) {
      ring = document.createElement("div");
      ring.className = "hb-cursor-ring";
      ring.setAttribute("aria-hidden", "true");
    }
    /* Clear stale state from an earlier activation before re-attaching. */
    glow.classList.remove("is-visible", "is-hover", "is-text");
    ring.classList.remove("is-visible", "is-hover", "is-text", "is-down");
    glow.style.transform = "";
    ring.style.transform = "";
    if (!glow.parentNode) document.body.appendChild(glow);
    if (!ring.parentNode) document.body.appendChild(ring);
    active = true;
    docEl.classList.add("hb-cursor-on");
    inside = false;
    down = false;
    hovering = false;
    textMode = false;
    ringScale = 1;
    stopLoop();
    bind();
  }

  function deactivate() {
    if (!active) return;
    active = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    unbind();
    clearBursts();
    inside = false;
    down = false;
    hovering = false;
    textMode = false;
    if (glow && glow.parentNode) glow.parentNode.removeChild(glow);
    if (ring && ring.parentNode) ring.parentNode.removeChild(ring);
    docEl.classList.remove("hb-cursor-on");
  }

  function init() {
    addMQListener(fineMQ, onMQChange);
    addMQListener(reduceMQ, onMQChange);
    if (fineMQ.matches && !reduceMQ.matches) activate();
  }

  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init, { once: true });

  window.HBCursor = { activate: activate, deactivate: deactivate };
})();

;
/* HomeBridge portal — runtime motion layer (independent of portal.js) */
(function () {
  "use strict";

  if (window.__hbPortalMotionLoaded) return;
  window.__hbPortalMotionLoaded = true;

  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var lastPlayed = new WeakMap();
  var wordsObserver = null;
  var softObserver = null;
  var accentObserver = null;
  var viewEventBound = false;
  var parallaxBound = false;
  var parallaxRequest = null;
  /* motion-transition.js already reveals .browse-head, .list-hero-grid > * and
     .hero-copy > *; keep these selectors for non-overlapping depth only. */
  var VIEW_SELECTORS = [".browse-stats > div", ".matcher-copy > *"];
  var ACCENT_SELECTOR = ".eyebrow, .contact-card, .matcher";
  function transitionHandlesViews() {
    return !!(window.HBTransition && typeof window.HBTransition.revealView === "function");
  }

  function prefersReduced() { return !!(mqReduce && mqReduce.matches); }
  function isFinePointer() { return !!(mqFine && mqFine.matches); }
  function canAnimate() {
    return !prefersReduced() && typeof Element !== "undefined" &&
      Element.prototype && typeof Element.prototype.animate === "function";
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function nowMs() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function safeAnimate(el, frames, opts) {
    if (!el || !canAnimate()) return null;
    try { return el.animate(frames, opts); } catch (err) { return null; }
  }
  function isPinned(el) {
    return !!(el && el.closest && el.closest(".process-jack, .proof-jack"));
  }
  function playEnter(el, distance, duration, delay) {
    if (!el || !canAnimate() || isPinned(el)) return;
    var t = nowMs();
    var prev = lastPlayed.get(el);
    if (prev !== undefined && t - prev < 260) return;
    lastPlayed.set(el, t);
    var dur = duration;
    if (el.hasAttribute("data-reveal") && !el.classList.contains("is-in")) dur = Math.max(dur, 760);
    safeAnimate(el, [
      { opacity: 0, transform: "translateY(" + distance + "px)" },
      { opacity: 1, transform: "translateY(0px)" }
    ], { duration: dur, delay: delay, easing: EASE, fill: "backwards" });
  }

  /* 1. Pointer-driven CSS variables for card / panel tilt and spotlight */
  function initPointerVars() {
    if (!isFinePointer()) return;
    $$(".hero-plate, .hero-photo, .contact-card, .form-shell, .matcher-copy, .search-form").forEach(function (el) {
      if (el.dataset.hbPointer === "1") return;
      el.dataset.hbPointer = "1";
      var raf = 0;
      var last = null;
      function apply() {
        raf = 0;
        if (!last || !isFinePointer() || prefersReduced()) return;
        var rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = Math.max(0, Math.min(1, (last.clientX - rect.left) / rect.width));
        var y = Math.max(0, Math.min(1, (last.clientY - rect.top) / rect.height));
        el.style.setProperty("--hb-mx", (x * 2 - 1).toFixed(3));
        el.style.setProperty("--hb-my", (y * 2 - 1).toFixed(3));
        el.style.setProperty("--hb-px", (x * 100).toFixed(2) + "%");
        el.style.setProperty("--hb-py", (y * 100).toFixed(2) + "%");
      }
      el.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch" || !isFinePointer() || prefersReduced()) return;
        last = e;
        if (!raf) raf = window.requestAnimationFrame(apply);
      }, { passive: true });
      function reset() {
        last = null;
        if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
        el.style.setProperty("--hb-mx", "0");
        el.style.setProperty("--hb-my", "0");
        el.style.setProperty("--hb-px", "50%");
        el.style.setProperty("--hb-py", "50%");
      }
      el.addEventListener("pointerleave", reset, { passive: true });
      el.addEventListener("pointercancel", reset, { passive: true });
    });
  }

  /* 2. Heading word split + staggered WAAPI entrance (skipped in reduced motion) */
  function splitWords(root) {
    if (root.dataset.hbSplit === "1") return $$(".hb-word", root);
    if (root.querySelector && root.querySelector(".hb-word")) {
      root.dataset.hbSplit = "1";
      return $$(".hb-word", root);
    }
    var words = [];
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var text = child.nodeValue || "";
          if (!text.trim()) return;
          var frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var span = document.createElement("span");
            span.className = "hb-word";
            span.textContent = part;
            span.style.display = "inline-block";
            frag.appendChild(span);
            words.push(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          var tag = child.tagName;
          if (tag === "BR" || tag === "SCRIPT" || tag === "STYLE" || tag === "SVG") return;
          /* Keep <em> atomic: its gradient uses background-clip:text, which can
             disappear if its text is split into inline-block children. */
          if (tag === "EM") {
            if (!child.classList.contains("hb-word")) {
              child.classList.add("hb-word", "hb-word--em");
              child.style.display = "inline-block";
              words.push(child);
            }
            return;
          }
          walk(child);
        }
      });
    }
    walk(root);
    root.dataset.hbSplit = "1";
    return words;
  }
  function playWords(root) {
    if (!root || root.dataset.hbWordsDone === "1" || !canAnimate()) return;
    var words = splitWords(root);
    root.dataset.hbWordsDone = "1";
    words.forEach(function (word, i) {
      safeAnimate(word, [
        { opacity: 0, transform: "translateY(0.35em)", filter: "blur(6px)" },
        { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }
      ], { duration: 480, delay: Math.min(i * 26, 320), easing: EASE, fill: "backwards" });
    });
  }
  function initWords() {
    if (!canAnimate()) return;
    var roots = $$(".hero-title, .browse-title h1, .list-hero h1").filter(function (el) {
      return el.dataset.hbWordsDone !== "1";
    });
    if (!roots.length) return;
    if (!("IntersectionObserver" in window)) { roots.forEach(playWords); return; }
    if (!wordsObserver) wordsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        wordsObserver.unobserve(entry.target);
        playWords(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    roots.forEach(function (el) { wordsObserver.observe(el); });
  }

  /* 3. Subtle child entrance for hero actions, promises and quick searches */
  function animateSoftGroup(group) {
    if (!group || group.dataset.hbSoftDone === "1" || !canAnimate()) return;
    group.dataset.hbSoftDone = "1";
    var kids = Array.prototype.filter.call(group.children, function (c) { return c.nodeType === 1; }).slice(0, 8);
    kids.forEach(function (child, i) {
      safeAnimate(child, [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0px)" }
      ], { duration: 420, delay: Math.min(i * 40, 280), easing: EASE, fill: "backwards" });
    });
  }
  function initSoftReveals() {
    if (!canAnimate()) return;
    var groups = $$(".hero-caption-actions, .hero-promises, .search-quick").filter(function (g) {
      return g.dataset.hbSoftDone !== "1";
    });
    if (!groups.length) return;
    if (!("IntersectionObserver" in window)) { groups.forEach(animateSoftGroup); return; }
    if (!softObserver) softObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        softObserver.unobserve(entry.target);
        animateSoftGroup(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    groups.forEach(function (g) { softObserver.observe(g); });
  }

  /* 4. Mobile nav stagger when .is-open is added */
  function initNavAnim() {
    var nav = $("#siteNav");
    if (!nav || nav.dataset.hbNavObs === "1" || !("MutationObserver" in window)) return;
    nav.dataset.hbNavObs = "1";
    var wasOpen = nav.classList.contains("is-open");
    new MutationObserver(function () {
      var open = nav.classList.contains("is-open");
      if (open && !wasOpen && canAnimate()) {
        Array.prototype.forEach.call(nav.children, function (child, i) {
          if (child.nodeType !== 1) return;
          safeAnimate(child, [
            { opacity: 0, transform: "translateY(-8px)" },
            { opacity: 1, transform: "translateY(0px)" }
          ], { duration: 260, delay: Math.min(i * 38, 220), easing: EASE, fill: "backwards" });
        });
      }
      wasOpen = open;
    }).observe(nav, { attributes: true, attributeFilter: ["class"] });
  }

  /* 5. View change motion (section hidden observer + hb:viewchange event) */
  function animateView(section) {
    if (!section || section.hidden || !canAnimate()) return;
    var found = [];
    var selectors = VIEW_SELECTORS.slice();
    if (!transitionHandlesViews()) selectors.push(".list-hero-grid > *");
    selectors.forEach(function (sel) {
      Array.prototype.forEach.call(section.querySelectorAll(sel), function (el) {
        if (isPinned(el) || found.indexOf(el) !== -1) return;
        /* Skip elements already owned by portal.js reveal CSS or other motion modules. */
        if (el.closest && el.closest("[data-reveal]")) return;
        found.push(el);
      });
    });
    found.slice(0, 14).forEach(function (el, i) {
      playEnter(el, 10, 420, Math.min(i * 30, 210));
    });
  }
  function observeSections() {
    if (!("MutationObserver" in window)) return;
    $$("section[data-section]").forEach(function (section) {
      if (section.dataset.hbViewObs === "1") return;
      section.dataset.hbViewObs = "1";
      new MutationObserver(function () {
        if (!section.hidden) animateView(section);
      }).observe(section, { attributes: true, attributeFilter: ["hidden"] });
    });
  }
  function headerTargets(section) {
    /* motion-transition.js handles the top-level view intros when present. */
    if (transitionHandlesViews()) return [];
    var view = section.dataset.section;
    var sel = view === "how" ? ".hero-copy" : view === "browse" ? ".browse-head > *" : view === "list" ? ".list-hero-grid > *" : "";
    if (!sel) return [];
    return Array.prototype.filter.call(section.querySelectorAll(sel), function (el) {
      return !isPinned(el) && !(el.closest && el.closest("[data-reveal]"));
    });
  }
  function initViewEvents() {
    if (viewEventBound) return;
    viewEventBound = true;
    document.addEventListener("hb:viewchange", function (event) {
      if (!canAnimate()) return;
      var detail = (event && event.detail) || {};
      var view = detail.view || detail.section || "";
      var section = null;
      if (view) {
        var safeView = String(view).replace(/[^a-z0-9_-]/gi, "");
        if (safeView) section = document.querySelector('section[data-section="' + safeView + '"]');
      }
      if (!section) section = document.querySelector("section[data-section]:not([hidden])");
      if (!section || section.hidden) return;
      headerTargets(section).slice(0, 8).forEach(function (el, i) {
        playEnter(el, 10, 380, Math.min(i * 40, 160));
      });
    });
  }

  /* 6. Theme toggle icon spin + short theme-swap hook class */
  function initThemeFx() {
    var btn = $("#themeToggle");
    if (!btn || btn.dataset.hbThemeFx === "1") return;
    btn.dataset.hbThemeFx = "1";
    var timer = 0;
    btn.addEventListener("click", function () {
      if (prefersReduced()) return;
      document.documentElement.classList.add("hb-theme-swap");
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        document.documentElement.classList.remove("hb-theme-swap");
      }, 580);
      $$("svg", btn).forEach(function (icon, i) {
        safeAnimate(icon, [
          { transform: "rotate(-90deg) scale(.65)", opacity: 0.35 },
          { transform: "rotate(0deg) scale(1)", opacity: 1 }
        ], { duration: 420, delay: i * 35, easing: EASE, fill: "backwards" });
      });
    }, { passive: true });
  }

  /* 7. Eyebrow / heading / dark panel accent line draw on first reveal */
  function addAccentLine(host) {
    if (!host || host.dataset.hbAccent === "1" || isPinned(host) || !canAnimate()) return;
    host.dataset.hbAccent = "1";
    var pos = window.getComputedStyle ? window.getComputedStyle(host).position : "static";
    if (pos === "static") host.style.position = "relative";
    /* Use <i>, not <span>: .eyebrow > span + span::before injects a slash glyph. */
    var line = document.createElement("i");
    line.className = "hb-accent-line";
    line.setAttribute("aria-hidden", "true");
    var isEyebrow = host.classList.contains("eyebrow");
    var isDark = host.classList.contains("contact-card") || host.classList.contains("matcher");
    line.style.position = "absolute";
    line.style.left = "0";
    line.style.bottom = isEyebrow ? "-6px" : "0px";
    line.style.width = isEyebrow ? "52px" : "76px";
    line.style.maxWidth = "38%";
    line.style.height = "2px";
    line.style.borderRadius = "2px";
    line.style.background = isDark ? "var(--sky, #9ec8ff)" : isEyebrow ? "currentColor" : "var(--blue, currentColor)";
    line.style.transformOrigin = "left center";
    line.style.transform = "scaleX(0)";
    line.style.opacity = "0";
    line.style.pointerEvents = "none";
    line.style.zIndex = "1";
    host.appendChild(line);
    var anim = safeAnimate(line, [
      { transform: "scaleX(0)", opacity: 0 },
      { transform: "scaleX(1)", opacity: 0.85 }
    ], { duration: 700, delay: 80, easing: EASE, fill: "both" });
    if (!anim) {
      line.style.transform = "scaleX(1)";
      line.style.opacity = "0.85";
    }
  }
  function initAccents() {
    if (!canAnimate()) return;
    var hosts = $$(ACCENT_SELECTOR).filter(function (el) {
      return !isPinned(el) && el.dataset.hbAccent !== "1" && el.dataset.hbAccentObs !== "1";
    });
    if (!hosts.length) return;
    if (!("IntersectionObserver" in window)) { hosts.forEach(addAccentLine); return; }
    if (!accentObserver) accentObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        accentObserver.unobserve(entry.target);
        addAccentLine(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -4% 0px" });
    hosts.forEach(function (el) {
      el.dataset.hbAccentObs = "1";
      accentObserver.observe(el);
    });
  }

  /* 9. Subtle scroll parallax on the hero caption + index tag only */
  function initHeroParallax() {
    if (parallaxBound) return;
    var caption = $(".hero-caption");
    /* .hero-plate-index is owned by motion-portal.css (hbPBadgeFloat infinite
       transform animation), so inline parallax there would be ignored/conflict. */
    if (!caption) return;
    if (prefersReduced() || !isFinePointer()) return;
    parallaxBound = true;
    var how = $("#view-how");
    var ticking = false;
    function frame() {
      ticking = false;
      if (prefersReduced() || !isFinePointer() || (how && how.hidden)) {
        caption.style.transform = "";
        return;
      }
      var top = window.pageYOffset || document.documentElement.scrollTop || 0;
      var p = Math.max(0, Math.min(1, top / Math.max(1, window.innerHeight * 0.78)));
      caption.style.transform = p > 0.002 ? "translate3d(0," + (p * 10).toFixed(2) + "px,0)" : "";
    }
    function request() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(frame);
    }
    parallaxRequest = request;
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    window.addEventListener("hashchange", request, { passive: true });
    request();
  }

  function initAll() {
    initPointerVars();
    initWords();
    initSoftReveals();
    initNavAnim();
    observeSections();
    initViewEvents();
    initThemeFx();
    initAccents();
    initHeroParallax();
  }
  function boot() {
    initAll();
    window.HBPortalMotion = { refresh: initAll };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

;
/* HomeBridge portal — WAAPI motion for dynamically rendered UI (cards, modals, forms, toast).
   Add-on only: observes DOM rendered by portal.js. No app logic, timers, focus or default actions change. */
(function () {
  "use strict";
  if (window.__hbPortalCards) return;
  window.__hbPortalCards = true;

  var EASE = "cubic-bezier(.2,.7,.2,1)", EASE_OUT = "cubic-bezier(.22,.61,.36,1)";
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var hasWAAPI = typeof Element !== "undefined" && typeof Element.prototype.animate === "function";
  var hasIndiv = typeof CSS !== "undefined" && typeof CSS.supports === "function" &&
    CSS.supports("translate", "0 1px") && CSS.supports("scale", "1.01") && CSS.supports("rotate", "1deg");
  var hasMO = typeof MutationObserver !== "undefined";
  function reduced() { return !!(mqReduce && mqReduce.matches); }
  function finePointer() { return !!(mqFine && mqFine.matches); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function arr(l) { return Array.prototype.slice.call(l || []); }
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  /* Safe animation entry point: no-op on reduced motion, missing WAAPI, or detached nodes. */
  function anim(el, frames, opts) {
    if (!el || !hasWAAPI || reduced() || !el.animate) return null;
    if ("isConnected" in el && !el.isConnected) return null;
    try { return el.animate(frames, Object.assign({ duration: 380, easing: EASE, fill: "backwards" }, opts || {})); }
    catch (err) { return null; }
  }
  /* motion-portal.css already animates many modal/card/toast children. Skip our
     WAAPI duplicate on those nodes so opacity/translate are not animated twice. */
  function cssDrives(el) {
    if (!el || !window.getComputedStyle) return false;
    try {
      var cs = window.getComputedStyle(el);
      if (!cs || !cs.animationName || cs.animationName === "none") return false;
      var dur = parseFloat(cs.animationDuration) || 0;
      return dur > 0.02;
    } catch (err) { return false; }
  }
  function animUnlessCss(el, frames, opts) {
    if (cssDrives(el)) return null;
    return anim(el, frames, opts);
  }
  /* Individual transform properties compose with existing CSS transforms; fallback is opacity only. */
  function rise(y, scaleFrom, opacityFrom) {
    var o = opacityFrom == null ? 0 : opacityFrom;
    if (!hasIndiv) return [{ opacity: o }, { opacity: 1 }];
    var a = { opacity: o }, b = { opacity: 1 };
    scaleFrom = scaleFrom == null ? 1 : scaleFrom;
    if (y) { a.translate = "0 " + y + "px"; b.translate = "0 0"; }
    if (scaleFrom !== 1) { a.scale = String(scaleFrom); b.scale = "1"; }
    return [a, b];
  }
  function popFrames(high) {
    high = high || 1.08;
    if (hasIndiv) return [{ scale: "1", opacity: 1 }, { scale: String(high), opacity: 0.88, offset: 0.36 }, { scale: "1", opacity: 1 }];
    return [{ opacity: 1 }, { opacity: 0.68, offset: 0.36 }, { opacity: 1 }];
  }
  function pop(el, high, duration) { return anim(el, popFrames(high), { duration: duration || 280, easing: EASE }); }
  function flash(el, high, duration) {
    if (!el) return null;
    var frames = hasIndiv
      ? [{ opacity: 0.35, scale: "0.55" }, { opacity: 1, scale: String(high || 1.2), offset: 0.58 }, { opacity: 1, scale: "1" }]
      : [{ opacity: 0.35 }, { opacity: 1 }];
    return anim(el, frames, { duration: duration || 340, easing: EASE, fill: "backwards" });
  }

  /* Ring-and-dots burst at a clicked save button. */
  function burst(x, y, strong) {
    if (reduced() || !hasWAAPI || !document.body) return;
    var wrap = document.createElement("span");
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.cssText = "position:fixed;left:" + Math.round(x) + "px;top:" + Math.round(y) + "px;width:0;height:0;pointer-events:none;z-index:300;";
    var ring = document.createElement("i");
    ring.style.cssText = "position:absolute;left:-14px;top:-14px;width:28px;height:28px;border:2px solid var(--cobalt,#1747d1);border-radius:50%;opacity:.85;";
    wrap.appendChild(ring);
    var dots = [];
    if (strong) for (var i = 0; i < 6; i++) {
      var dot = document.createElement("i");
      dot.style.cssText = "position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:var(--cobalt,#1747d1);";
      wrap.appendChild(dot); dots.push(dot);
    }
    document.body.appendChild(wrap);
    var any = false, last = anim(ring, hasIndiv
      ? [{ opacity: 0.8, scale: "0.45" }, { opacity: 0, scale: "1.75" }]
      : [{ opacity: 0.8 }, { opacity: 0 }], { duration: 440, easing: EASE_OUT, fill: "forwards" });
    if (last) any = true;
    for (var j = 0; j < dots.length; j++) {
      var ang = (Math.PI * 2 * j) / dots.length - Math.PI / 2, dist = 24 + (j % 2) * 10;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      var a = anim(dots[j], hasIndiv
        ? [{ opacity: 1, translate: "0 0", scale: "1" }, { opacity: 0, translate: dx.toFixed(1) + "px " + dy.toFixed(1) + "px", scale: "0.4" }]
        : [{ opacity: 1 }, { opacity: 0 }], { duration: 430, easing: EASE_OUT, fill: "forwards" });
      if (a) { any = true; last = a; }
    }
    var remove = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    if (!any) { remove(); return; }
    if (last && last.finished && typeof last.finished.then === "function") last.finished.then(remove, remove);
    window.setTimeout(remove, 700);
  }

  function celebrateSave(btn, savedNow) {
    if (!btn) return;
    var r = btn.getBoundingClientRect ? btn.getBoundingClientRect() : null;
    if (r && r.width && r.height) burst(r.left + r.width / 2, r.top + r.height / 2, savedNow);
    if (hasIndiv) {
      anim(btn, savedNow
        ? [{ scale: "1" }, { scale: "0.86", offset: 0.28 }, { scale: "1.16", offset: 0.62 }, { scale: "1" }]
        : [{ scale: "1" }, { scale: "0.9", offset: 0.4 }, { scale: "1" }],
        { duration: savedNow ? 380 : 250, easing: EASE });
    } else anim(btn, [{ opacity: 1 }, { opacity: 0.62, offset: 0.35 }, { opacity: 1 }], { duration: 250, easing: EASE });
    var svg = btn.querySelector("svg");
    if (svg && hasIndiv) {
      anim(svg, savedNow
        ? [{ scale: "1", rotate: "0deg" }, { scale: "1.35", rotate: "-12deg", offset: 0.45 }, { scale: "1", rotate: "0deg" }]
        : [{ scale: "1" }, { scale: "0.82", offset: 0.4 }, { scale: "1" }],
        { duration: savedNow ? 420 : 250, easing: EASE });
    }
  }

  /* ---- 1. Listing grid cards, view swap, hover tilt variables ---- */
  var seenCards = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  var swapNext = false, swapTimer = 0, swapClassTimer = 0;

  function resetTilt(card) {
    if (!card || !card.style) return;
    card.style.setProperty("--hb-rx", "0deg"); card.style.setProperty("--hb-ry", "0deg");
    card.style.setProperty("--hb-mx", "50%"); card.style.setProperty("--hb-my", "50%");
  }

  function runCardEntrance(cards, swap, force) {
    if (!cards || !cards.length) return;
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card || !card.classList || !card.classList.contains("listing-card")) continue;
      if (seenCards && !force && seenCards.has(card)) continue;
      if (seenCards) seenCards.add(card);
      card.classList.add("hb-pc-card");
      var idx = Math.min(shown, 9); // stagger capped at 10 cards
      var delay = (swap ? 10 : 24) + idx * 24;
      /* portal.css runs cardIn on every new .listing-card; use WAAPI only as a fallback. */
      animUnlessCss(card, rise(14, swap ? 0.97 : 0.985, 0), { duration: 380, delay: delay, easing: EASE });
      var media = card.querySelector(".listing-media");
      if (media) anim(media, [{ opacity: 0.55 }, { opacity: 1 }], { duration: 420, delay: delay + 20, easing: EASE_OUT, fill: "backwards" });
      shown++;
    }
  }

  function onGridMutations(muts) {
    var grid = $("#grid");
    if (!grid) return;
    var added = [];
    muts.forEach(function (m) {
      arr(m.addedNodes).forEach(function (n) {
        if (!n || n.nodeType !== 1) return;
        if (n.classList && n.classList.contains("listing-card")) added.push(n);
        else if (n.querySelectorAll) added = added.concat($$(".listing-card", n));
        if (n.classList && n.classList.contains("empty-grid")) animUnlessCss(n, rise(10, 0.98, 0), { duration: 320, easing: EASE });
      });
    });
    var swap = swapNext;
    swapNext = false;
    if (swap) {
      grid.classList.add("hb-layout-swap");
      window.clearTimeout(swapClassTimer);
      swapClassTimer = window.setTimeout(function () { grid.classList.remove("hb-layout-swap"); }, 900);
    }
    if (added.length) runCardEntrance(added, swap, false);
    else if (swap) runCardEntrance($$(".listing-card", grid), true, true);
  }

  function initGrid() {
    var grid = $("#grid");
    if (!grid) return;
    var tiltedCard = null;
    grid.addEventListener("pointermove", function (e) {
      if (!finePointer() || reduced() || e.pointerType === "touch") return;
      var card = e.target && e.target.closest ? e.target.closest(".listing-card") : null;
      if (!card || !grid.contains(card)) return;
      if (tiltedCard && tiltedCard !== card) resetTilt(tiltedCard);
      tiltedCard = card;
      var r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--hb-mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--hb-my", (py * 100).toFixed(1) + "%");
      card.style.setProperty("--hb-ry", ((px - 0.5) * 6).toFixed(2) + "deg");
      card.style.setProperty("--hb-rx", ((0.5 - py) * 6).toFixed(2) + "deg");
    }, { passive: true });
    grid.addEventListener("pointerleave", function () {
      if (tiltedCard) { resetTilt(tiltedCard); tiltedCard = null; }
      $$(".hb-pc-card", grid).forEach(resetTilt);
    }, { passive: true });
    if (hasMO) new MutationObserver(onGridMutations).observe(grid, { childList: true });
    // portal.js renders the first grid before this module loads, so animate existing cards now.
    var initial = $$(".listing-card", grid);
    if (initial.length) runCardEntrance(initial, false, false);
  }

  /* ---- 2. Compare button (saved/result count pulses are owned by motion-data-viz.js and motion-portal.js) ---- */
  function watchCounts() {
    if (!hasMO) return;
    var compareBtn = $("#compareBtn");
    if (compareBtn) new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !compareBtn.hidden) {
          pop(compareBtn, 1.06, 320);
          flash(compareBtn.querySelector("span"), 1.25, 360);
        }
      }
    }).observe(compareBtn, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
  }

  /* ---- 3. Shortlist modal + compare table ---- */
  var shortlistRaf = 0;
  function animateShortlist() {
    var modal = $("#shortlistModal");
    if (!modal || modal.hidden || reduced()) return;
    animUnlessCss(modal.querySelector(".modal-backdrop"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    var body = $("#shortlistBody");
    if (!body) return;
    arr(body.children).forEach(function (el, i) {
      animUnlessCss(el, rise(14, 0.99, 0), { duration: 420, delay: 30 + Math.min(i, 10) * 26, easing: EASE, fill: "backwards" });
    });
    $$(".compare-table tbody tr", body).slice(0, 10).forEach(function (row, i) {
      anim(row, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 120 + i * 22, easing: "ease-out" });
    });
    $$(".best-tag", body).forEach(function (tag) {
      anim(tag, hasIndiv
        ? [{ opacity: 0, scale: "0.6" }, { opacity: 1, scale: "1.12", offset: 0.6 }, { opacity: 1, scale: "1" }]
        : [{ opacity: 0 }, { opacity: 1 }], { duration: 340, delay: 420, easing: EASE });
    });
  }
  function scheduleShortlistAnim() {
    if (shortlistRaf) return;
    shortlistRaf = window.requestAnimationFrame(function () { shortlistRaf = 0; animateShortlist(); });
  }
  function initShortlistMotion() {
    var modal = $("#shortlistModal");
    if (!modal) return;
    if (!hasMO) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !modal.hidden) scheduleShortlistAnim();
      }
    }).observe(modal, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
    var body = $("#shortlistBody");
    if (body) new MutationObserver(function () { if (!modal.hidden) scheduleShortlistAnim(); }).observe(body, { childList: true });
  }

  /* ---- 4. Detail drawer (opens, or swaps content while open) ---- */
  var drawerRaf = 0, drawerMutationAt = 0;
  function animateDrawer() {
    var modal = $("#detailModal"), drawer = $("#drawer");
    if (!modal || modal.hidden || !drawer || reduced()) return;
    animUnlessCss(modal.querySelector(".modal-backdrop"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    var hero = drawer.querySelector(".drawer-hero");
    if (hero) {
      anim(hero, [{ opacity: 0.65 }, { opacity: 1 }], { duration: 340, easing: EASE });
      var heroImg = hero.querySelector("img");
      if (heroImg) anim(heroImg, rise(0, 1.045, 0.82), { duration: 640, easing: EASE_OUT });
      $$(".drawer-hero-top > *", hero).forEach(function (el, i) {
        anim(el, rise(8, 1, 0), { duration: 320, delay: 30 + i * 40, easing: EASE });
      });
    }
    var content = drawer.querySelector(".drawer-content");
    if (!content) return;
    arr(content.children).forEach(function (el, i) {
      animUnlessCss(el, rise(14, 0.992, 0), { duration: 420, delay: 30 + Math.min(i, 10) * 22, easing: EASE, fill: "backwards" });
    });
    $$(".drawer-specs > div", drawer).slice(0, 4).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 320, delay: 100 + i * 45, easing: EASE });
    });
    $$(".drawer-actions > *", drawer).slice(0, 4).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 320, delay: 130 + i * 40, easing: EASE });
    });
    $$(".works-list li, .similar-card", drawer).slice(0, 8).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 300, delay: 160 + i * 28, easing: EASE });
    });
  }
  function scheduleDrawerAnim() {
    if (drawerRaf) return;
    drawerRaf = window.requestAnimationFrame(function () { drawerRaf = 0; animateDrawer(); });
  }
  function initDrawerMotion() {
    var modal = $("#detailModal"), drawer = $("#drawer");
    if (!modal || !drawer) return;
    if (hasMO) {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.attributeName === "hidden" && m.oldValue !== null && !modal.hidden) scheduleDrawerAnim();
        }
      }).observe(modal, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
      // Watch full replacements of #drawer or .drawer-content, but ignore small button text swaps.
      new MutationObserver(function (muts) {
        var hit = false;
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          if (t === drawer || (t.classList && (t.classList.contains("drawer-content") || t.classList.contains("drawer-tabs")))) hit = true;
        }
        if (!hit) return;
        drawerMutationAt = nowMs();
        if (!modal.hidden) scheduleDrawerAnim();
      }).observe(drawer, { childList: true, subtree: true });
    }
    // Tab-like controls that swap inner panels: replay content animation if no DOM mutation already handled it.
    drawer.addEventListener("click", function (e) {
      var tab = e.target && e.target.closest ? e.target.closest('[role="tab"], [data-drawer-tab], .drawer-tab') : null;
      if (!tab) return;
      window.setTimeout(function () { if (!modal.hidden && nowMs() - drawerMutationAt > 140) scheduleDrawerAnim(); }, 70);
    });
  }

  /* ---- 5. Booking modal, form fields, success state ---- */
  var bookRaf = 0;
  function animateBook() {
    var modal = $("#bookModal"), panel = modal && modal.querySelector(".book-panel"), body = $("#bookBody");
    if (!modal || modal.hidden || !panel || !body || reduced()) return;
    animUnlessCss(modal.querySelector(".modal-backdrop"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    var success = body.querySelector(".book-success");
    if (success) {
      var mark = success.querySelector(".success-mark");
      if (mark) {
        animUnlessCss(mark, hasIndiv
          ? [{ opacity: 0, scale: "0.3", rotate: "-22deg" }, { opacity: 1, scale: "1.14", rotate: "4deg", offset: 0.62 }, { opacity: 1, scale: "1", rotate: "0deg" }]
          : [{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: EASE, fill: "backwards" });
      }
      arr(success.children).forEach(function (el, i) {
        if (el === mark || el.classList.contains("success-mark")) return;
        animUnlessCss(el, rise(12, 0.99, 0), { duration: 380, delay: 60 + Math.min(i, 8) * 30, easing: EASE, fill: "backwards" });
      });
      $$(".book-summary > div", success).slice(0, 10).forEach(function (el, i) {
        anim(el, rise(8, 1, 0), { duration: 300, delay: 200 + i * 28, easing: EASE });
      });
      return;
    }
    var head = arr(body.children), headCount = 0;
    head.forEach(function (el) {
      if (el.tagName === "FORM") return;
      animUnlessCss(el, rise(12, 0.992, 0), { duration: 380, delay: 20 + Math.min(headCount, 4) * 28, easing: EASE, fill: "backwards" });
      headCount++;
    });
    var form = body.querySelector("#bookForm");
    if (!form) return;
    var base = 80 + Math.min(headCount, 4) * 24;
    anim(form, rise(14, 1, 0), { duration: 400, delay: base, easing: EASE });
    var fields = $$(".field", form).slice(0, 10);
    fields.forEach(function (el, i) {
      animUnlessCss(el, rise(10, 1, 0), { duration: 320, delay: base + 40 + Math.min(i, 7) * 20, easing: EASE });
    });
    var row = form.querySelector(".book-submit-row");
    if (row) animUnlessCss(row, rise(8, 1, 0), { duration: 320, delay: base + 90 + Math.min(fields.length, 7) * 20, easing: EASE });
  }
  function scheduleBookAnim() {
    if (bookRaf) return;
    bookRaf = window.requestAnimationFrame(function () { bookRaf = 0; animateBook(); });
  }
  function initBookMotion() {
    var modal = $("#bookModal");
    if (!modal || !hasMO) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !modal.hidden) scheduleBookAnim();
      }
    }).observe(modal, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
    var body = $("#bookBody");
    if (body) new MutationObserver(function () { if (!modal.hidden) scheduleBookAnim(); }).observe(body, { childList: true });
  }

  /* ---- 6. Match finder result ---- */
  var matchRaf = 0;
  function animateMatch() {
    var root = $("#matchResult");
    if (!root || !root.firstElementChild || reduced()) return;
    if (hasIndiv) anim(root, [{ scale: "0.985" }, { scale: "1" }], { duration: 340, easing: EASE });
    arr(root.children).forEach(function (el, i) {
      animUnlessCss(el, rise(14, 0.985, 0), { duration: 420, delay: i * 55, easing: EASE });
    });
    var body = root.querySelector(".match-result-body");
    if (body) arr(body.children).forEach(function (el, i) {
      anim(el, rise(12, 1, 0), { duration: 360, delay: 100 + i * 32, easing: EASE });
    });
    var empty = root.querySelector(".match-empty");
    if (empty) arr(empty.children).forEach(function (el, i) {
      anim(el, rise(10, 1, 0), { duration: 320, delay: 40 + i * 32, easing: EASE });
    });
  }
  function scheduleMatchAnim() {
    if (matchRaf) return;
    matchRaf = window.requestAnimationFrame(function () { matchRaf = 0; animateMatch(); });
  }
  function initMatchMotion() {
    var root = $("#matchResult");
    if (!root) return;
    if (hasMO) new MutationObserver(scheduleMatchAnim).observe(root, { childList: true });
    if (root.firstElementChild) scheduleMatchAnim();
  }

  /* ---- 7. Toast ---- */
  var toastRaf = 0;
  function animateToast() {
    var toast = $("#toast");
    if (!toast || toast.hidden || reduced()) return;
    animUnlessCss(toast, hasIndiv
      ? [{ opacity: 0, translate: "0 16px", scale: "0.96" }, { opacity: 1, translate: "0 0", scale: "1" }]
      : [{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: EASE });
    arr(toast.children).forEach(function (el, i) {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 40 + i * 40, easing: "ease-out" });
    });
  }
  function scheduleToastAnim() {
    if (toastRaf) return;
    toastRaf = window.requestAnimationFrame(function () { toastRaf = 0; animateToast(); });
  }
  function initToastMotion() {
    var toast = $("#toast");
    if (!toast || !hasMO) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.attributeName === "hidden" && m.oldValue !== null && !toast.hidden) scheduleToastAnim();
      }
    }).observe(toast, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true });
    new MutationObserver(function () { if (!toast.hidden) scheduleToastAnim(); }).observe(toast, { childList: true });
  }

  /* ---- 8. Delegated click feedback ---- */
  function initClicks() {
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement);
      if (!t || !t.closest) return;
      // View-mode switch: portal.js replaces #grid during this click; flag it for the observer.
      if (t.closest("[data-view-mode]")) {
        swapNext = true;
        window.clearTimeout(swapTimer);
        swapTimer = window.setTimeout(function () { swapNext = false; }, 220);
        return;
      }
      var heart = t.closest(".save-btn, [data-save], [data-drawer-save], #savedBtn");
      if (heart) {
        if (heart.id === "savedBtn") pop(heart, 1.05, 260);
        else celebrateSave(heart, heart.getAttribute("aria-pressed") === "true");
        return;
      }
      var btn = t.closest(".hero-caption-btn, [data-open-shortlist], #compareBtn");
      if (btn) { pop(btn, 1.06, 280); return; }
      /* Match chips already get motion-portal.css hbPChipPop on aria-pressed=true. */
      var reset = t.closest("#matchReset, [data-match-reset], #surpriseBtn");
      if (reset) { pop(reset, 1.06, 280); }
    });
  }

  function init() {
    if (window.__hbPortalCardsInit) return;
    window.__hbPortalCardsInit = true;
    initGrid();
    watchCounts();
    initShortlistMotion();
    initDrawerMotion();
    initBookMotion();
    initMatchMotion();
    initToastMotion();
    initClicks();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

;
