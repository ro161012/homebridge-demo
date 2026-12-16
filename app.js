{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const yen = n => "¥" + Math.round(n).toLocaleString("en-US");
const F = HB.fees;
const totalOf = h => h.price + h.reno + F.assessment + F.coordination + F.renovation;

/* ---------- saved owner listings (this browser only) ---------- */
const KEY = "hb-demo-owner-listings";
let ownerListings = [];
try { ownerListings = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { ownerListings = []; }
const saveOwner = () => { try { localStorage.setItem(KEY, JSON.stringify(ownerListings.map(({ photos, ...rest }) => rest))); } catch (e) {} };
const allListings = () => [...ownerListings, ...HB.listings];

/* ---------- routing ---------- */
const views = ["how", "browse", "list"];
function route() {
  const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : "how";
  $$("[data-section]").forEach(s => s.hidden = s.dataset.section !== v);
  $$(".nav a[data-view]").forEach(a => { if (a.dataset.view === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (v === "browse") renderGrid();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ---------- how it works ---------- */
let side = "buyer", stepIdx = 0;
function renderRoute() {
  const steps = HB.steps[side];
  $("#route").innerHTML = steps.map((s, i) => `<button type="button" class="step" role="tab" aria-selected="${i === stepIdx}" data-i="${i}"><span class="n">${i + 1}</span><b>${esc(s.t)}</b><small>${esc(s.s)}</small></button>`).join("");
  const s = steps[stepIdx];
  $("#stepDetail").innerHTML = `<div><span class="muted small">Step ${stepIdx + 1} of ${steps.length}</span><h3 style="font-size:26px;margin-top:4px">${esc(s.t)}</h3><ul>${s.what.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>
    <div><span class="muted small">${side === "buyer" ? "Your cost at this step" : "Cost to you"}</span><div class="fee price">${esc(s.fee)}</div><p class="muted" style="margin:12px 0 4px">Handled by</p><b>${esc(s.who)}</b>
    <p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">${stepIdx > 0 ? '<button type="button" class="btn ghost" data-go="-1">Previous</button>' : ""}${stepIdx < steps.length - 1 ? '<button type="button" class="btn" data-go="1">Next step</button>' : `<a class="btn red" href="${side === "buyer" ? "#browse" : "#list"}">${side === "buyer" ? "Browse homes" : "List your home"}</a>`}</p></div>`;
}
$("#route").addEventListener("click", e => { const b = e.target.closest(".step"); if (b) { stepIdx = +b.dataset.i; renderRoute(); } });
$("#route").addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { stepIdx = Math.max(0, Math.min(4, stepIdx + (e.key === "ArrowRight" ? 1 : -1))); renderRoute(); $$(".step")[stepIdx].focus(); } });
$("#stepDetail").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) { stepIdx += +b.dataset.go; renderRoute(); } });
$$(".toggle button").forEach(b => b.addEventListener("click", () => { side = b.dataset.side; stepIdx = 0; $$(".toggle button").forEach(x => x.setAttribute("aria-pressed", x === b)); renderRoute(); }));

/* ---------- browse ---------- */
const prefSel = $("#fPref");
prefSel.innerHTML += [...new Set(HB.listings.map(h => h.pref))].sort().map(p => `<option>${esc(p)}</option>`).join("");
$("#oPref").innerHTML = HB.prefectures.map(p => `<option>${esc(p)}</option>`).join("");
const budget = $("#fBudget");
function cardImage(h) {
  if (h.photos && h.photos.length) return `<img src="${h.photos[0]}" alt="Photo of ${esc(h.title)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;display:block">`;
  return houseSVG(h.look || HB.listings[1].look, `Drawing of ${esc(h.title)}`);
}
function renderGrid() {
  $("#fBudgetOut").textContent = yen(+budget.value);
  const pref = prefSel.value, rooms = +$("#fRooms").value, sort = $("#fSort").value;
  let list = allListings().filter(h => (!pref || h.pref === pref) && h.rooms >= rooms && (h.pending || totalOf(h) <= +budget.value));
  list.sort((a, b) => sort === "size" ? b.size - a.size : sort === "move" ? a.move - b.move : totalOf(a) - totalOf(b));
  $("#count").textContent = `${list.length} home${list.length === 1 ? "" : "s"} match`;
  $("#grid").innerHTML = list.length ? list.map(h => `<button type="button" class="card" data-id="${esc(h.id)}">${cardImage(h)}
    <div class="body"><div class="row"><b>${esc(h.title)}</b></div><span class="muted small">${esc(h.town)}, ${esc(h.pref)} · ${esc(h.size)} m² · ${esc(h.rooms)} rooms</span>
    <div class="row"><span class="price" style="font-weight:700;font-size:18px">${h.pending ? "Pending review" : yen(totalOf(h))}</span><span class="muted small">${h.pending ? "" : "all-in total"}</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${h.pending ? '<span class="tag pending">Pending verification</span>' : `<span class="tag">Move in ~${esc(h.move)} months</span>`}${h.tour ? '<span class="tag tour">3D tour</span>' : ""}</div></div></button>`).join("")
    : `<div class="empty"><b>No homes match these filters.</b><p class="muted">Raise the budget or choose another prefecture.</p></div>`;
}
["#fPref", "#fRooms", "#fSort"].forEach(s => $(s).addEventListener("change", renderGrid));
budget.addEventListener("input", renderGrid);
$("#grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openDrawer(c.dataset.id); });

/* ---------- detail drawer ---------- */
const scrim = $("#scrim"), drawer = $("#drawer");
let lastFocus = null;
function openDrawer(id) {
  const h = allListings().find(x => x.id === id); if (!h) return;
  lastFocus = document.activeElement;
  const rows = h.pending ? "" : `<table class="cost"><tbody>
      <tr><td>Purchase price</td><td class="price">${yen(h.price)}</td></tr>
      <tr><td>Fixed renovation quote</td><td class="price">${yen(h.reno)}</td></tr>
      <tr><td>True-Cost Assessment</td><td class="price">${yen(F.assessment)}</td></tr>
      <tr><td>Purchase coordination</td><td class="price">${yen(F.coordination)}</td></tr>
      <tr><td>Renovation management</td><td class="price">${yen(F.renovation)}</td></tr>
      <tr class="total"><td>All-in total</td><td class="price">${yen(totalOf(h))}</td></tr></tbody></table>
      <p class="muted small">Taxes, registration fees and the licensed agent's commission are confirmed in the True-Cost Report. Sample figures.</p>`;
  drawer.innerHTML = `<button type="button" class="close" aria-label="Close">×</button>
    <div style="clear:both"></div>${cardImage(h)}
    <h2 id="dTitle" style="margin-top:16px">${esc(h.title)}</h2>
    <p class="muted" style="margin-top:-4px">${esc(h.town)}, ${esc(h.pref)} Prefecture</p>
    <div class="spec"><div><b>${esc(h.size)} m²</b><span class="small muted">floor area</span></div><div><b>${esc(h.rooms)}</b><span class="small muted">rooms</span></div><div><b>${esc(h.year)}</b><span class="small muted">built</span></div></div>
    <p>${esc(h.blurb || "Submitted by the owner. A HomeBridge coordinator will verify this listing before it goes live.")}</p>
    ${h.works ? `<h3>Included in the renovation</h3><ul>${h.works.map(w => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
    ${rows}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
      ${h.tour ? '<a class="btn red" href="tour.html">Take the 3D tour</a>' : ""}
      ${h.pending ? "" : '<button type="button" class="btn" id="reqBtn">Request a True-Cost Assessment</button>'}
    </div><div id="reqArea" style="margin-top:16px"></div>`;
  scrim.hidden = false; document.body.style.overflow = "hidden";
  $(".close", drawer).focus();
}
function closeDrawer() { scrim.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
scrim.addEventListener("click", e => {
  if (e.target === scrim || e.target.closest(".close")) return closeDrawer();
  if (e.target.id === "reqBtn") {
    $("#reqArea").innerHTML = `<form id="reqForm" novalidate><div class="fld"><label for="rName">Your name</label><input id="rName" autocomplete="name" placeholder="Michelle Carter"></div>
      <div class="fld"><label for="rMail">Email</label><input id="rMail" type="email" autocomplete="email" placeholder="you@example.com"></div>
      <p class="err" id="rErr" role="alert"></p><button class="btn red" type="submit">Book assessment (¥50,000)</button></form>`;
    $("#rName").focus();
  }
});
scrim.addEventListener("submit", e => {
  e.preventDefault();
  const n = $("#rName").value.trim(), m = $("#rMail").value.trim();
  if (!n || !/^\S+@\S+\.\S+$/.test(m)) { $("#rErr").textContent = "Enter your name and a valid email."; return; }
  $("#reqArea").innerHTML = `<div class="ok"><b>Demo only: no request was sent.</b><br>In the real service, ${esc(n)} would get a call within 2 business days to schedule the inspection.</div>`;
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !scrim.hidden) closeDrawer(); });

/* ---------- owner listing form ---------- */
let page = 0, photos = [];
const pages = $$("#ownerForm fieldset");
function showPage() {
  pages.forEach((p, i) => p.hidden = i !== page);
  $$(".steps span").forEach((s, i) => s.classList.toggle("on", i <= page));
  $("#back").style.visibility = page ? "visible" : "hidden";
  $("#next").textContent = page === 3 ? "Submit listing" : "Next";
  $("#err").textContent = "";
  if (page === 3) {
    const cond = $$("#oCond input:checked").map(c => c.value);
    $("#review").innerHTML = `<h3>${esc($("#oTitle").value || "Untitled home")}</h3>
      <p class="muted">${esc($("#oTown").value)}, ${esc($("#oPref").value)} · ${esc($("#oSize").value || "?")} m² · ${esc($("#oRooms").value || "?")} rooms · built ${esc($("#oYear").value || "?")}</p>
      <p>Asking price: <b class="price">${$("#oPrice").value ? yen(+$("#oPrice").value) : "Not set"}</b></p>
      <p>Condition notes: ${cond.length ? esc(cond.join(", ")) : "None given"}</p><p>${photos.length} photo${photos.length === 1 ? "" : "s"} attached.</p>
      <p class="muted small">Listing is free. A coordinator and a licensed local agent verify ownership before buyers can see your home.</p>`;
  }
}
function validate() {
  if (page === 0 && (!$("#oName").value.trim() || !$("#oTown").value.trim())) return "Enter your name and the town or village.";
  if (page === 1 && (!$("#oTitle").value.trim() || !(+$("#oRooms").value > 0) || !(+$("#oSize").value > 0))) return "Add a title, the number of rooms and the floor area.";
  return "";
}
$("#next").addEventListener("click", () => {
  const msg = validate(); if (msg) { $("#err").textContent = msg; return; }
  if (page < 3) { page++; showPage(); return; }
  const h = { id: "owner-" + Date.now(), title: $("#oTitle").value.trim(), town: $("#oTown").value.trim(), pref: $("#oPref").value,
    price: +$("#oPrice").value || 0, reno: 0, size: +$("#oSize").value, rooms: +$("#oRooms").value, year: $("#oYear").value || "?", move: 0,
    pending: true, photos: photos.slice(), look: HB.listings[0].look };
  ownerListings.unshift(h); saveOwner();
  $("#ownerForm").innerHTML = `<div class="ok"><b>Thank you. Your home is listed as "Pending verification."</b><br>Demo only: nothing was sent. You can see your listing at the top of Browse homes.</div>
    <p style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn red" href="#browse">See it in Browse homes</a></p>`;
});
$("#back").addEventListener("click", () => { if (page) { page--; showPage(); } });
const drop = $("#drop"), fileIn = $("#oPhotos");
function addFiles(files) {
  [...files].filter(f => f.type.startsWith("image/")).slice(0, 8 - photos.length).forEach(f => photos.push(URL.createObjectURL(f)));
  $("#thumbs").innerHTML = photos.map((u, i) => `<img src="${u}" alt="Uploaded photo ${i + 1}">`).join("");
}
drop.addEventListener("click", () => fileIn.click());
drop.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileIn.click(); } });
fileIn.addEventListener("change", () => addFiles(fileIn.files));
["dragenter", "dragover"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", e => addFiles(e.dataTransfer.files));

renderRoute(); showPage(); route();

/* ---------- legacy motion hooks (guarded, additive; modern pages untouched) ---------- */
(function initLegacyMotion() {
  const docEl = document.documentElement;
  const isLegacy = $(".toggle button[data-side]") && $(".steps") && $("#fBudgetOut") && !$("#studioApp");
  if (!isLegacy) return;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const canAnimate = typeof Element !== "undefined" && Element.prototype && typeof Element.prototype.animate === "function";
  docEl.classList.add("hb-legacy-on", "hb-legacy-main");

  const replay = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const stagger = (nodes, cls, cap = 12) => {
    [...nodes].forEach((el, i) => {
      if (!el || el.nodeType !== 1) return;
      el.style.setProperty("--hb-leg-i", String(Math.min(i, cap)));
      replay(el, cls);
    });
  };
  const pop = (el, scale, ms = 230) => {
    if (reduce || !canAnimate || !el) return;
    try { el.animate([{ transform: "scale(1)" }, { transform: "scale(" + scale + ")" }, { transform: "scale(1)" }], { duration: ms, easing: "cubic-bezier(.2,.7,.2,1)" }); } catch (e) {}
  };

  /* reveal legacy bands/cards when they enter the viewport */
  let io = null;
  if (!reduce && "IntersectionObserver" in window) {
    io = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("hb-leg-in"); io.unobserve(entry.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
  }
  const arm = root => {
    if (!io || !root) return;
    root.querySelectorAll(".band > *, .detail-grid > *").forEach((el, i) => {
      if (el.classList.contains("hb-leg-arm")) return;
      el.style.setProperty("--hb-leg-i", String(Math.min(i, 8)));
      el.classList.add("hb-leg-arm");
      io.observe(el);
    });
  };
  arm(document);
  if (io) window.setTimeout(() => {
    document.querySelectorAll(".hb-leg-arm:not(.hb-leg-in)").forEach(el => {
      if (el.closest("[hidden]")) return;
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add("hb-leg-in");
    });
  }, 1200);

  /* observe dynamic legacy regions without changing app logic */
  const observeChildren = (sel, fn) => {
    const el = $(sel);
    if (!el || typeof MutationObserver !== "function") return;
    new MutationObserver(() => fn(el)).observe(el, { childList: true });
  };
  observeChildren("#grid", el => {
    const cards = [...el.children].filter(c => c.matches && c.matches(".card, .listing-card"));
    stagger(cards, "hb-leg-new", 10);
  });
  observeChildren("#stepDetail", el => replay(el, "hb-leg-swap"));
  observeChildren("#review", el => replay(el, "hb-leg-swap"));
  observeChildren("#drawer", el => {
    [...el.children].forEach((c, i) => c.style.setProperty("--hb-leg-i", String(Math.min(i, 12))));
    replay(el, "hb-leg-anim-in");
    replay($("#scrim"), "hb-leg-anim-in");
  });
  const browseSection = $('[data-section="browse"]');
  if (browseSection && typeof MutationObserver === "function") {
    new MutationObserver(() => {
      if (browseSection.hidden) return;
      const cards = [...($("#grid")?.children || [])].filter(c => c.matches && c.matches(".card, .listing-card"));
      if (cards.length) stagger(cards, "hb-leg-new", 10);
    }).observe(browseSection, { attributes: true, attributeFilter: ["hidden"] });
    if (!browseSection.hidden) {
      const cards = [...($("#grid")?.children || [])].filter(c => c.matches && c.matches(".card, .listing-card"));
      if (cards.length) stagger(cards, "hb-leg-new", 10);
    }
  }

  /* owner form page changes (fieldsets hidden attribute is toggled by showPage) */
  const animateFieldset = fs => {
    if (!fs || fs.hidden) return;
    stagger(fs.children, "hb-leg-rise", 8);
  };
  $$("#ownerForm fieldset").forEach(fs => {
    if (typeof MutationObserver === "function") {
      new MutationObserver(() => { if (!fs.hidden) animateFieldset(fs); }).observe(fs, { attributes: true, attributeFilter: ["hidden"] });
    }
    if (!fs.hidden) animateFieldset(fs);
  });

  /* pointer press feedback: class + WAAPI pop + click ping (non-blocking) */
  document.addEventListener("pointerdown", e => {
    if (e.button != null && e.button !== 0) return;
    const t = e.target && e.target.closest ? e.target.closest(".btn, .card, .listing-card, .step, .toggle button, .nav button, summary, .close") : null;
    if (!t || t.disabled) return;
    t.classList.add("hb-leg-pressed");
    window.setTimeout(() => t.classList.remove("hb-leg-pressed"), 220);
    pop(t, 0.965, 220);
    if (reduce) return;
    const ping = document.createElement("span");
    ping.className = "hb-leg-ping";
    ping.style.left = e.clientX + "px";
    ping.style.top = e.clientY + "px";
    ping.setAttribute("aria-hidden", "true");
    document.body.appendChild(ping);
    window.setTimeout(() => { if (ping.parentNode) ping.parentNode.removeChild(ping); }, 560);
  }, { passive: true });
})();
}
