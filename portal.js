/* HomeBridge portal — sample data, navigation and demo interactions */
"use strict";

const DATA = {
  fees: { assessment: 50000, coordination: 350000, renovation: 600000 },
  prefectures: ["Tokushima","Wakayama","Kochi","Nagano","Yamanashi","Kagoshima","Ehime","Oita","Yamaguchi","Kagawa","Shimane","Akita"],
  listings: [
    {
      id:"kamiyama", title:"Hillside kominka with irori hearth", town:"Kamiyama", pref:"Tokushima",
      price:1800000, reno:3200000, size:128, rooms:5, year:1958, move:3, tour:true,
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Gassho-zukuri_farmhouse-01.jpg/1280px-Gassho-zukuri_farmhouse-01.jpg",
      blurb:"A 1950s farmhouse above the Akui River valley, with original cedar beams and a sunken irori hearth in the main room. The renovation covers new tatami, a rebuilt kitchen and bath, insulation and roof work.",
      works:["New tatami in three rooms","Kitchen and bath rebuilt","Insulation and double glazing","Thatch roof repaired"]
    },
    {
      id:"kozagawa", title:"River-view house near the coast", town:"Kozagawa", pref:"Wakayama",
      price:1200000, reno:2600000, size:96, rooms:4, year:1974, move:3,
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Old_Main_House_of_the_Ando_Family_%28%E6%97%A7%E5%AE%89%E8%97%A4%E5%AE%B6%E4%BD%8F%E5%AE%85%E4%B8%BB%E5%B1%8B%29_in_Jidayubori_Park%27s_Old_Farmhouse_Garden_%28%E6%AC%A1%E5%A4%A7%E5%A4%AB%E5%A0%80%E5%85%AC%E5%9C%92%E6%B0%91%E5%AE%B6%E5%9C%92%29_-_panoramio.jpg/1280px-Old_Main_House_of_the_Ando_Family_%28%E6%97%A7%E5%AE%89%E8%97%A4%E5%AE%B6%E4%BD%8F%E5%AE%85%E4%B8%BB%E5%B1%8B%29_in_Jidayubori_Park%27s_Old_Farmhouse_Garden_%28%E6%AC%A1%E5%A4%A7%E5%A4%AB%E5%A0%80%E5%85%AC%E5%9C%92%E6%B0%91%E5%AE%B6%E5%9C%92%29_-_panoramio.jpg",
      blurb:"A tiled-roof family home on the Koza River, about 20 minutes from the Pacific coast. Solid structure with dated interiors and a straightforward renovation.",
      works:["Bathroom replaced","Floors refinished","Exterior walls repainted"]
    },
    {
      id:"shimanto", title:"Farmhouse with its own rice field", town:"Shimanto", pref:"Kochi",
      price:900000, reno:3800000, size:142, rooms:6, year:1962, move:4,
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/71-1221a_Kyoto_Hamasaka%2C_Japan_1971_%2851371250636%29.jpg/1280px-71-1221a_Kyoto_Hamasaka%2C_Japan_1971_%2851371250636%29.jpg",
      blurb:"A large farmhouse on the Shimanto River with a 600 m² rice field included. The biggest renovation in the sample set, and the lowest asking price.",
      works:["Foundation reinforced","Kitchen and bath rebuilt","Septic system installed","Roof repaired"]
    },
    {
      id:"iiyama", title:"Snow-country house near the slopes", town:"Iiyama", pref:"Nagano",
      price:2500000, reno:2900000, size:115, rooms:5, year:1980, move:3,
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Chiiori_House_Winter.jpg/1280px-Chiiori_House_Winter.jpg",
      blurb:"A steep-roofed house built for heavy snow, 15 minutes from two ski areas. Popular with buyers who work remotely and want a base for winter.",
      works:["Heating system replaced","Windows replaced","Interior repainted"]
    },
    {
      id:"hokuto", title:"Cottage with a view of Mount Fuji", town:"Hokuto", pref:"Yamanashi",
      price:3800000, reno:1900000, size:88, rooms:3, year:1991, move:2,
      photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Fujiyoshida_-_Fujiyoshida6763.jpg/1280px-Fujiyoshida_-_Fujiyoshida6763.jpg",
      blurb:"A newer, smaller home with clear views of Mount Fuji. Light renovation, so it has the fastest move-in in the sample set.",
      works:["Kitchen updated","New flooring","Deck repaired"]
    },
    {
      id:"minamikyushu", title:"Tea-field house with a garden", town:"Minamikyushu", pref:"Kagoshima",
      price:600000, reno:3100000, size:104, rooms:4, year:1968, move:3,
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
  toastTimer: null,
  processLockUntil: 0,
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
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", updateThemeButton);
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
  nav?.addEventListener("click", e => { if (e.target.closest("a")) closeNav(); });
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
function currentView() {
  const hash = location.hash.slice(1);
  return views.includes(hash) ? hash : "how";
}
function route() {
  const view = currentView();
  $$("[data-section]").forEach(section => { section.hidden = section.dataset.section !== view; });
  $$(".site-nav a[data-view]").forEach(link => {
    if (link.dataset.view === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  closeNav();
  if (view === "browse") renderGrid();
  state.processLockUntil = 0;
  state.proofIndex = -1;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  requestAnimationFrame(() => { requestSceneUpdate(); observeReveals(); });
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
    if (location.hash !== "#browse") location.hash = "browse";
    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: scrollMode(), block: "start" });
    }, 120);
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
function proofPinned() { return !REDUCE_MOTION && window.matchMedia("(min-width: 921px)").matches; }
function stepTargetTop(index) {
  const jack = $("#process");
  if (!jack) return 0;
  const total = Math.max(0, jack.offsetHeight - window.innerHeight);
  const steps = DATA.steps[state.side];
  return jack.getBoundingClientRect().top + window.scrollY + total * ((index + 0.5) / steps.length);
}
function seekProcessStep(index, focusStep = false) {
  const steps = DATA.steps[state.side];
  const next = Math.max(0, Math.min(steps.length - 1, index));
  state.step = next;
  renderSteps(true);
  if (focusStep) $(`.step[data-i="${next}"]`)?.focus();
  if (!processPinned()) return;
  state.processLockUntil = performance.now() + 1000;
  window.scrollTo({ top: stepTargetTop(next), left: 0, behavior: scrollMode() });
}
function updateProcessScene() {
  const jack = $("#process"), stage = $("#processStage");
  if (!jack || !stage) return;
  if (!processPinned()) { stage.style.setProperty("--process-p", "0"); return; }
  const total = jack.offsetHeight - window.innerHeight;
  if (total <= 0) { stage.style.setProperty("--process-p", "0"); return; }
  const raw = Math.min(1, Math.max(0, -jack.getBoundingClientRect().top / total));
  stage.style.setProperty("--process-p", raw.toFixed(4));
  if (performance.now() < state.processLockUntil) return;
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
}

/* ---------- browse ---------- */
function populatePrefs() {
  const pref = $("#fPref");
  pref.innerHTML = `<option value="">All prefectures</option>` + [...new Set(DATA.listings.map(h => h.pref))].sort().map(p => `<option>${esc(p)}</option>`).join("");
  $("#oPref").innerHTML = DATA.prefectures.map(p => `<option>${esc(p)}</option>`).join("");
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

  return `<article class="listing-card" data-id="${esc(h.id)}" style="--i:${index}">
    <div class="listing-media">
      <button class="listing-image-btn" type="button" data-open="${esc(h.id)}" aria-label="View details for ${esc(h.title)}">${imageHTML(h)}</button>
      <div class="media-scrim"></div>
      <span class="loc-chip">${esc(h.town)}</span>
      ${saveButton(h)}
      ${h.tour ? '<span class="tour-flag"><i aria-hidden="true"></i> 3D tour</span>' : ""}
    </div>
    <div class="listing-body">
      <span class="listing-kicker">${esc(h.pref)} <i aria-hidden="true">/</i> ${h.pending ? "Owner listing" : "True-Cost home"}</span>
      <button class="listing-title-btn" type="button" data-open="${esc(h.id)}">${esc(h.title)}</button>
      <p class="listing-specs">${esc(h.size)} m² <span>·</span> ${esc(h.rooms)} rooms <span>·</span> built ${esc(h.year)}</p>
      <div class="price-row"><div><span class="price-label">${h.pending ? "Owner listing" : "All-in total"}</span><strong class="price-value ${h.pending ? "muted" : ""}">${allIn}</strong></div><span class="move-chip">${h.pending ? "Pending review" : h.move === 2 ? "~2 months" : `~${esc(h.move)} months`}</span></div>
      <div class="listing-actions"><button class="card-more" type="button" data-open="${esc(h.id)}">View full ${h.pending ? "listing" : "costs"} <span aria-hidden="true">→</span></button>${h.tour ? '<a class="tour-link" href="tour.html"><i aria-hidden="true"></i> Play 3D tour</a>' : ""}</div>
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
  const list = sortListings(allListings().filter(matchesFilters));
  $("#budgetOut").textContent = yen(state.filters.budget);
  $("#fBudget").value = String(state.filters.budget);
  $$(".budget-presets button").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.budget) === Number(state.filters.budget))));
  $("#resultCount").innerHTML = `<b>${list.length}</b> home${list.length === 1 ? "" : "s"} match`;
  $("#grid").classList.toggle("is-list", state.view === "list");
  $("#grid").innerHTML = list.length ? list.map((h, index) => listingCard(h, index)).join("") : `<div class="empty-grid"><b>No homes match those filters.</b><p>Try a higher budget, another prefecture or clear one filter.</p><button class="btn btn-primary btn-small" type="button" data-clear-filters>Clear all filters</button></div>`;
  $$(".view-switch button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.viewMode === state.view)));
  updateCompareButton();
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
  state.filters = { query:"", pref:"", budget:7000000, rooms:0, sort:"total", tourOnly:false };
  $("#searchQuery").value = "";
  $("#fPref").value = "";
  $("#fRooms").value = "0";
  $("#fSort").value = "total";
  $("#tourOnly").checked = false;
  $("#fBudget").value = "7000000";
  renderGrid();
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
}
function closeShortlist(restore = true) {
  const modal = $("#shortlistModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if ($("#detailModal").hidden) document.body.classList.remove("modal-open");
  if (restore && state.lastFocus?.focus) state.lastFocus.focus();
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
  result.innerHTML = `<div class="match-result-media">${imageHTML(home)}<span>Best fit</span></div><div class="match-result-body"><span class="match-kicker">${esc(home.pref)} · ${esc(home.town)}</span><h3>${esc(home.title)}</h3><p class="match-meta">${esc(home.size)} m² · ${esc(home.rooms)} rooms · built ${esc(home.year)}</p><p class="match-reason">${reason}</p><div class="match-price"><div><span>All-in total</span><b>${yen(totalOf(home))}</b></div><small>${esc(home.rooms)} rooms · ${home.move === 2 ? "~2 months" : `~${home.move} months`} to move in</small></div><div class="match-actions"><button class="btn btn-primary btn-small" type="button" data-match-view="${esc(home.id)}">View full cost <span aria-hidden="true">→</span></button>${home.tour ? '<a class="btn btn-ghost btn-small" href="tour.html">3D tour</a>' : ""}</div></div>`;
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
  const costMarkup = pending
    ? `<div class="detail-section cost-pending"><h3>Verification in progress</h3><p class="muted small">This owner listing is waiting for ownership and condition checks. It will get a True-Cost Report before a buyer can proceed.</p></div>`
    : `<div class="detail-section cost-card"><div class="cost-total"><span>All-in total</span><b>${yen(total)}</b></div><div class="cost-bar" aria-hidden="true"><span class="b-price" style="width:${pct(h.price)}%"></span><span class="b-reno" style="width:${pct(h.reno)}%"></span><span class="b-fees" style="width:${pct(fees)}%"></span></div><div class="cost-legend"><span><i class="l-price"></i>Purchase ${yen(h.price)}</span><span><i class="l-reno"></i>Renovation ${yen(h.reno)}</span><span><i class="l-fees"></i>Fees ${yen(fees)}</span></div><table class="cost-table"><tbody><tr><td>Purchase price</td><td>${yen(h.price)}</td></tr><tr><td>Fixed renovation quote</td><td>${yen(h.reno)}</td></tr><tr><td>True-Cost Assessment</td><td>${yen(F.assessment)}</td></tr><tr><td>Purchase coordination</td><td>${yen(F.coordination)}</td></tr><tr><td>Renovation management</td><td>${yen(F.renovation)}</td></tr><tr class="total"><td>All-in total</td><td>${yen(total)}</td></tr></tbody></table><p class="drawer-note">Taxes, registration fees and the licensed agent's commission are confirmed in the True-Cost Report. Sample figures.</p></div>`;
  return `<div class="drawer-hero">
      ${imageHTML(h)}
      <div class="drawer-hero-top">
        <span class="drawer-kind">${pending ? "Owner listing" : "True-Cost home"}</span>
        <button class="drawer-close" type="button" data-close-detail aria-label="Close details">×</button>
      </div>
      ${h.tour ? '<a class="drawer-tour-link" href="tour.html"><span class="play-dot" aria-hidden="true">▶</span> Take the 3D tour <span aria-hidden="true">↗</span></a>' : ""}
    </div>
    <div class="drawer-content">
      <div class="detail-kicker">${pending ? "Awaiting verification" : h.tour ? "Walkthrough included" : "Fixed price, fixed scope"}</div>
      <h2 id="drawerTitle">${esc(h.title)}</h2>
      <p class="drawer-location">${esc(h.town)}, ${esc(h.pref)} Prefecture</p>
      <div class="drawer-specs"><div><b>${esc(h.size)}</b><span>m² floor area</span></div><div><b>${esc(h.rooms)}</b><span>rooms</span></div><div><b>${esc(h.year)}</b><span>year built</span></div><div><b>${pending ? "—" : `~${esc(h.move)}`}</b><span>${pending ? "move-in tbc" : "months to move in"}</span></div></div>
      <p class="drawer-blurb">${esc(h.blurb || "Submitted by the owner. A HomeBridge coordinator will verify this listing before it goes live.")}</p>
      ${h.works ? `<div class="detail-section"><h3>Included in the renovation</h3><ul class="works-list">${h.works.map(item => `<li>${esc(item)}</li>`).join("")}</ul></div>` : ""}
      ${costMarkup}
      <div class="drawer-actions"><button class="${pending ? "btn btn-primary" : "btn btn-ghost"} drawer-save" type="button" data-drawer-save="${esc(h.id)}" aria-pressed="${saved.has(h.id)}">${heartIcon}<span>${saved.has(h.id) ? "Saved" : "Save home"}</span></button>${pending ? "" : '<button class="btn btn-primary" type="button" data-request>Request an assessment</button>'}</div>
      <div id="reqArea"></div>
    </div>`;
}
function openDrawer(id) {
  const home = allListings().find(h => h.id === id);
  if (!home) return;
  const fromShortlist = !$("#shortlistModal").hidden;
  const returnFocus = fromShortlist ? $("#savedBtn") : document.activeElement;
  if (fromShortlist) closeShortlist(false);
  hideToast();
  state.lastFocus = returnFocus;
  const drawer = $("#drawer");
  drawer.innerHTML = renderDrawer(home);
  $("#detailModal").hidden = false;
  document.body.classList.add("modal-open");
  drawer.scrollTop = 0;
  $(".drawer-close", drawer)?.focus();
  syncSaveControls();
}
function closeDrawer(restore = true) {
  const modal = $("#detailModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if ($("#shortlistModal").hidden) document.body.classList.remove("modal-open");
  if (restore && state.lastFocus?.focus) state.lastFocus.focus();
}
function initDrawer() {
  $("#detailModal").addEventListener("click", e => {
    if (e.target.closest("[data-close-detail]")) closeDrawer();
  });
  $("#drawer").addEventListener("click", e => {
    const save = e.target.closest("[data-drawer-save]");
    if (save) { toggleSaved(save.dataset.drawerSave); return; }
    if (e.target.closest("[data-request]")) {
      $("#reqArea").innerHTML = `<div class="detail-form"><form id="reqForm" novalidate><div class="field"><label for="rName">Your name</label><input id="rName" autocomplete="name" placeholder="Michelle Carter"></div><div class="field"><label for="rMail">Email</label><input id="rMail" type="email" autocomplete="email" placeholder="you@example.com"></div><p class="form-error" id="reqError" role="alert"></p><button class="btn btn-primary btn-small" type="submit">Book assessment · ¥50,000</button></form></div>`;
      $("#rName").focus();
    }
  });
  $("#drawer").addEventListener("submit", e => {
    if (!e.target.closest("#reqForm")) return;
    e.preventDefault();
    const name = $("#rName").value.trim();
    const email = $("#rMail").value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { $("#reqError").textContent = "Enter your name and a valid email."; return; }
    $("#reqArea").innerHTML = `<div class="detail-success"><b>Demo only: no request was sent.</b><br>In the real service, ${esc(name)} would get a call within 2 business days to schedule the inspection.</div>`;
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!$("#detailModal").hidden) closeDrawer();
      else if (!$("#shortlistModal").hidden) closeShortlist();
      else closeNav();
    }
    if (e.key === "Tab") {
      const dialog = !$("#detailModal").hidden ? $("#drawer") : !$("#shortlistModal").hidden ? $(".shortlist-panel") : null;
      if (dialog) trapTab(e, dialog);
    }
  });
}
function trapTab(event, dialog) {
  const focusable = $$("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])", dialog).filter(el => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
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
}

/* ---------- start ---------- */
function init() {
  initTheme();
  initHeader();
  initRouting();
  initSteps();
  initBrowse();
  initShortlist();
  initMatcher();
  initDrawer();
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
  route();
}
init();
