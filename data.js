/* Sample data for the HomeBridge demonstration. All listings are invented. */
window.HB = {
  fees: { assessment: 50000, coordination: 350000, renovation: 600000 },

  prefectures: ["Tokushima","Wakayama","Kochi","Nagano","Yamanashi","Kagoshima","Ehime","Oita","Yamaguchi","Kagawa","Shimane","Akita"],

  listings: [
    { id:"kamiyama", title:"Cedar farmhouse above the Akui River", town:"Kamiyama", pref:"Tokushima", price:1800000, reno:3200000, size:128, rooms:5, year:1958, move:3, tour:true,
      look:{ roof:"thatch", roofA:"#c9a066", roofB:"#8a6236", wall:"#efe4cf", sky:"#7fa3c9", hill:"#4f7a4a" },
      blurb:"A 1950s farmhouse above the Akui River valley. The original cedar frame and sunken irori stay; the renovation adds new tatami, a rebuilt kitchen and bath, insulation and roof repairs.",
      works:["New tatami in three rooms","Kitchen and bath rebuilt","Insulation and double glazing","Thatch roof repaired"] },
    { id:"kozagawa", title:"Tiled-roof house on the Koza River", town:"Kozagawa", pref:"Wakayama", price:1200000, reno:2600000, size:96, rooms:4, year:1974, move:3, tour:true,
      look:{ roof:"tile", roofA:"#44525f", roofB:"#26313b", wall:"#f2ece0", sky:"#9cc3d8", hill:"#3f6b52" },
      blurb:"A solid timber house on the Koza River, about 20 minutes from the Pacific. The interior is dated, so the renovation is mostly cosmetic: bathroom, floors and exterior paint.",
      works:["Bathroom replaced","Floors refinished","Exterior walls repainted"] },
    { id:"shimanto", title:"Shimanto farmhouse with 600 m² of rice field", town:"Shimanto", pref:"Kochi", price:900000, reno:3800000, size:142, rooms:6, year:1962, move:4, tour:true,
      look:{ roof:"thatch", roofA:"#b88d55", roofB:"#7a5430", wall:"#e9dcc3", sky:"#8db6d6", hill:"#5b7a3a" },
      blurb:"A large timber farmhouse on the Shimanto River with 600 m² of rice field. It needs the most work of the six homes and has the lowest asking price.",
      works:["Foundation reinforced","Kitchen and bath rebuilt","Septic system installed","Roof repaired"] },
    { id:"iiyama", title:"Thatched snow-country house near the slopes", town:"Iiyama", pref:"Nagano", price:2500000, reno:2900000, size:115, rooms:5, year:1980, move:3, tour:true,
      look:{ roof:"steep", roofA:"#8c2f2a", roofB:"#5e1f1b", wall:"#f4efe6", sky:"#b8cde0", hill:"#6f8aa6" },
      blurb:"A steep thatched roof built for heavy snow, 15 minutes from two ski areas. The renovation replaces the heating, windows and interior paint.",
      works:["Heating system replaced","Windows replaced","Interior repainted"] },
    { id:"hokuto", title:"Two-story townhouse, 8 minutes from the station", town:"Hokuto", pref:"Yamanashi", price:3800000, reno:1900000, size:88, rooms:3, year:1991, move:2, tour:true,
      look:{ roof:"tile", roofA:"#5b4636", roofB:"#3a2c22", wall:"#f6f1e7", sky:"#a7c4e2", hill:"#4a6f8f", fuji:true },
      blurb:"A compact two-story townhouse on a quiet back street, with Mount Fuji at the end of the road. The renovation is the lightest of the six: kitchen, flooring and front windows. It has the fastest move-in here.",
      works:["Kitchen updated","New flooring","Front windows replaced"] },
    { id:"minamikyushu", title:"Single-story house among the tea fields", town:"Minamikyushu", pref:"Kagoshima", price:600000, reno:3100000, size:104, rooms:4, year:1968, move:3, tour:true,
      look:{ roof:"tile", roofA:"#3f4a3a", roofB:"#262e23", wall:"#ede3d0", sky:"#93c0cf", hill:"#5f8a3e" },
      blurb:"A single-story house among tea fields, with a walled garden and a stone lantern. It has the lowest all-in total of the six, in a part of Kagoshima with mild winters.",
      works:["Roof tiles replaced","Bath rebuilt","Garden wall repaired"] }
  ],

  steps: {
    buyer: [
      { t:"Consultation", s:"Free, online", fee:"Free", what:["Video call about your budget, location and plans","We explain how buying in Japan works for foreigners"], who:"HomeBridge coordinator" },
      { t:"Home shortlist", s:"Listings and video viewing", fee:"Included", what:["We shortlist vacant homes within your budget and region","You get English listings, photos and a live video walkthrough"], who:"HomeBridge coordinator" },
      { t:"True-Cost Report", s:"Fixed quote before you commit", fee:"¥50,000", what:["An architect inspects your chosen home","You get a fixed renovation quote, plus checks on ownership, hazards and rebuilding limits"], who:"Licensed inspector and architect" },
      { t:"Purchase", s:"Contract and payment", fee:"¥350,000", what:["Your coordinator translates and explains the contract papers","We bring in the licensed agent, judicial scrivener and tax professional"], who:"Licensed agent and judicial scrivener" },
      { t:"Move-in", s:"About 3 months", fee:"¥600,000", what:["We manage the build to the fixed quote","The architect signs off, then we help set up utilities and local services"], who:"Licensed contractors and architect" }
    ],
    owner: [
      { t:"List for free", s:"About five minutes", fee:"Free", what:["Tell us where the home is and its condition","Upload a few photos from your phone"], who:"You" },
      { t:"Verification", s:"Ownership and condition", fee:"Free", what:["A coordinator and licensed local agent confirm ownership","We list the repairs the home will need"], who:"HomeBridge and a licensed agent" },
      { t:"Go live", s:"English listing", fee:"Free", what:["Your home goes live to foreign buyers in English","We add photos and a short video walkthrough"], who:"HomeBridge coordinator" },
      { t:"Buyer found", s:"Inspection and quote", fee:"Free", what:["A buyer pays for an inspection and a fixed quote","Your coordinator explains the offer in Japanese"], who:"Buyer, inspector, licensed agent" },
      { t:"Sale closes", s:"Home sold", fee:"Free", what:["The licensed agent and scrivener complete the sale","The keys pass to the new owner and the house is off your hands"], who:"Licensed agent and judicial scrivener" }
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
