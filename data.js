/* Sample data for the HomeBridge demonstration. All listings are invented. */
window.HB = {
  fees: { assessment: 50000, coordination: 350000, renovation: 600000 },

  prefectures: ["Tokushima","Wakayama","Kochi","Nagano","Yamanashi","Kagoshima","Ehime","Oita","Yamaguchi","Kagawa","Shimane","Akita"],

  listings: [
    { id:"kamiyama", title:"Hillside kominka with irori hearth", town:"Kamiyama", pref:"Tokushima", price:1800000, reno:3200000, size:128, rooms:5, year:1958, move:3, tour:true,
      look:{ roof:"thatch", roofA:"#c9a066", roofB:"#8a6236", wall:"#efe4cf", sky:"#7fa3c9", hill:"#4f7a4a" },
      blurb:"A 1950s farmhouse above the Akui River valley. Original cedar beams and a sunken irori hearth in the main room. The renovation quote covers new tatami, a rebuilt kitchen and bath, insulation and roof work.",
      works:["New tatami in 3 rooms","Kitchen and bath rebuilt","Insulation and double glazing","Thatch roof repaired"] },
    { id:"kozagawa", title:"River-view house near the coast", town:"Kozagawa", pref:"Wakayama", price:1200000, reno:2600000, size:96, rooms:4, year:1974, move:3, tour:true,
      look:{ roof:"tile", roofA:"#44525f", roofB:"#26313b", wall:"#f2ece0", sky:"#9cc3d8", hill:"#3f6b52" },
      blurb:"A tiled-roof family home on the Koza River, 20 minutes from the Pacific coast. Solid structure with dated interiors.",
      works:["Bathroom replaced","Floors refinished","Exterior walls repainted"] },
    { id:"shimanto", title:"Farmhouse with its own rice field", town:"Shimanto", pref:"Kochi", price:900000, reno:3800000, size:142, rooms:6, year:1962, move:4, tour:true,
      look:{ roof:"thatch", roofA:"#b88d55", roofB:"#7a5430", wall:"#e9dcc3", sky:"#8db6d6", hill:"#5b7a3a" },
      blurb:"A large farmhouse on the Shimanto River with a 600 m² rice field included. The biggest renovation in our sample set, and the lowest asking price.",
      works:["Foundation reinforced","Kitchen and bath rebuilt","Septic system installed","Roof repaired"] },
    { id:"iiyama", title:"Snow-country house near the slopes", town:"Iiyama", pref:"Nagano", price:2500000, reno:2900000, size:115, rooms:5, year:1980, move:3, tour:true,
      look:{ roof:"steep", roofA:"#8c2f2a", roofB:"#5e1f1b", wall:"#f4efe6", sky:"#b8cde0", hill:"#6f8aa6" },
      blurb:"A traditional snow-country house with a steep thatched roof built for heavy snow, 15 minutes from two ski areas. Popular with buyers who work remotely.",
      works:["Heating system replaced","Windows replaced","Interior repainted"] },
    { id:"hokuto", title:"Fuji-view townhouse near the station", town:"Hokuto", pref:"Yamanashi", price:3800000, reno:1900000, size:88, rooms:3, year:1991, move:2, tour:true,
      look:{ roof:"tile", roofA:"#5b4636", roofB:"#3a2c22", wall:"#f6f1e7", sky:"#a7c4e2", hill:"#4a6f8f", fuji:true },
      blurb:"A compact two-storey town house on a quiet back street, with Mount Fuji closing the view at the end of the road. Light renovation, so it has the fastest move-in in our sample set.",
      works:["Kitchen updated","New flooring","Front windows replaced"] },
    { id:"minamikyushu", title:"Tea-field house with a garden", town:"Minamikyushu", pref:"Kagoshima", price:600000, reno:3100000, size:104, rooms:4, year:1968, move:3, tour:true,
      look:{ roof:"tile", roofA:"#3f4a3a", roofB:"#262e23", wall:"#ede3d0", sky:"#93c0cf", hill:"#5f8a3e" },
      blurb:"A single-story house among green tea fields, with a walled garden and stone lantern. Warm winters.",
      works:["Roof tiles replaced","Bath rebuilt","Garden wall repaired"] }
  ],

  steps: {
    buyer: [
      { t:"Consultation", s:"Free, online", fee:"Free", what:["Video call about your budget, location and plans","We explain how buying in Japan works for foreigners"], who:"HomeBridge coordinator" },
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

/* Draws a small rural house scene as an SVG string. */
window.houseSVG = function (look, label) {
  const L = look, id = "g" + Math.random().toString(36).slice(2, 8);
  const roof = L.roof === "thatch"
    ? `<path d="M40 120 160 52l120 68z" fill="url(#${id})"/><path d="M40 120 160 52l120 68-10 6-110-62-110 62z" fill="#000" opacity=".14"/>`
    : L.roof === "steep"
    ? `<path d="M55 122 160 36l105 86z" fill="url(#${id})"/>`
    : `<path d="M30 122h260l-30-36H60z" fill="url(#${id})"/><path d="M30 122h260v6H30z" fill="#000" opacity=".25"/>`;
  return `<svg viewBox="0 0 320 200" role="img" aria-label="${label}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.roofA}"/><stop offset="1" stop-color="${L.roofB}"/></linearGradient></defs>
  <rect width="320" height="200" fill="${L.sky}"/>
  ${L.fuji ? '<path d="M150 120 230 40l80 80z" fill="#6c86a3"/><path d="M212 58 230 40l18 18-8 4-10-6-10 6z" fill="#fff"/>' : ''}
  <path d="M0 130 70 84l60 34 70-52 120 64v70H0z" fill="${L.hill}" opacity=".75"/>
  <rect y="150" width="320" height="50" fill="${L.hill}"/>
  <ellipse cx="160" cy="166" rx="125" ry="9" fill="#000" opacity=".2"/>
  ${roof}
  <rect x="70" y="120" width="180" height="44" fill="${L.wall}"/>
  <g fill="#faf6ec" stroke="#3a2a1d" stroke-width="2"><rect x="84" y="128" width="36" height="30"/><rect x="142" y="128" width="36" height="30"/><rect x="200" y="128" width="36" height="30"/></g>
  <g stroke="#3a2a1d" stroke-width="1" opacity=".6"><path d="M102 128v30M84 143h36M160 128v30M142 143h36M218 128v30M200 143h36"/></g>
  <rect x="64" y="162" width="192" height="5" fill="#5a3d27"/>
  <g fill="#2f5a34"><circle cx="30" cy="150" r="18"/><circle cx="292" cy="148" r="20"/></g></svg>`;
};
