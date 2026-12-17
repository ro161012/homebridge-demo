/* HomeBridge portal — sample data, navigation and demo interactions */
"use strict";

const tourHref = h => !h.tour ? "#" : h.id === "kamiyama" ? "tour.html" : "tour-house.html?home=" + encodeURIComponent(h.id);
const designHref = h => h && h.id ? "design.html?home=" + encodeURIComponent(h.id) : "design.html";

/* Lightweight animation event hook. Never let a motion listener break app logic. */
function hbEmit(name, detail) {
  try {
    if (typeof CustomEvent === "function") document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  } catch (e) { /* motion hooks are optional */ }
}

/* Warm only the shared 3D library when the browser is idle. Scene files warm on
   hover, focus or touch of a tour link, so the portal stays light on slow links. */
const tourWarmed = new Set();
function connectionSlow() {
  const c = navigator.connection;
  return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")));
}
function warmTourAssets(target, priority) {
  if (connectionSlow()) return;
  const urls = ["assets/vendor/three.min.js", "tour-engine.js?v=20261217r9"];
  if (target === "kamiyama") urls.push("tour-scenes/kamiyama.js?v=20261217r4");
  else if (target && /^[a-z0-9-]+$/.test(target) && DATA.listings.some(h => h.id === target && h.tour)) urls.push(`tour-scenes/${target}.js?v=20261217r8`);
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
  "fees": {
    "assessment": 50000,
    "coordination": 350000,
    "renovation": 600000
  },
  "prefectures": [
    "Hokkaido",
    "Aomori",
    "Iwate",
    "Miyagi",
    "Akita",
    "Yamagata",
    "Fukushima",
    "Ibaraki",
    "Tochigi",
    "Gunma",
    "Saitama",
    "Chiba",
    "Tokyo",
    "Kanagawa",
    "Niigata",
    "Toyama",
    "Ishikawa",
    "Fukui",
    "Yamanashi",
    "Nagano",
    "Gifu",
    "Shizuoka",
    "Aichi",
    "Mie",
    "Shiga",
    "Kyoto",
    "Osaka",
    "Hyogo",
    "Nara",
    "Wakayama",
    "Tottori",
    "Shimane",
    "Okayama",
    "Hiroshima",
    "Yamaguchi",
    "Tokushima",
    "Kagawa",
    "Ehime",
    "Kochi",
    "Fukuoka",
    "Saga",
    "Nagasaki",
    "Kumamoto",
    "Oita",
    "Miyazaki",
    "Kagoshima",
    "Okinawa"
  ],
  "listings": [
    {
      "id": "kamiyama",
      "title": "Cedar farmhouse above the Akui River",
      "town": "Kamiyama",
      "pref": "Tokushima",
      "price": 1800000,
      "reno": 3200000,
      "size": 128,
      "rooms": 5,
      "year": 1958,
      "move": 3,
      "tour": true,
      "land": 620,
      "structure": "Post-and-beam cedar frame",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Irori hearth and new heat pump",
      "access": "10 min to Kamiyama town center; 50 min to Tokushima city",
      "ref": "HB-KM-01",
      "accessList": [
        "Kamiyama town center: 10 min by car",
        "JR Tokushima Station: 50 min by car",
        "Tokushima Airport: 55 min by car",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Gassho-zukuri_farmhouse-01.jpg/1280px-Gassho-zukuri_farmhouse-01.jpg",
      "blurb": "A 1950s farmhouse above the Akui River valley. The original cedar frame and sunken irori stay; the renovation adds new tatami, a rebuilt kitchen and bath, insulation and roof repairs.",
      "works": [
        "New tatami in three rooms",
        "Kitchen and bath rebuilt",
        "Insulation and double glazing",
        "Thatch roof repaired"
      ]
    },
    {
      "id": "kozagawa",
      "title": "Tiled-roof house on the Koza River",
      "town": "Kozagawa",
      "pref": "Wakayama",
      "price": 1200000,
      "reno": 2600000,
      "size": 96,
      "rooms": 4,
      "year": 1974,
      "move": 3,
      "tour": true,
      "land": 380,
      "structure": "Timber frame with tiled roof",
      "parking": "3 cars",
      "water": "Municipal water; septic tank",
      "heating": "Heat pumps",
      "access": "12 min to Koza Station; 20 min to the Pacific coast",
      "ref": "HB-KZ-02",
      "accessList": [
        "Koza Station: 12 min by car",
        "Pacific coast: 20 min by car",
        "Tanabe city center: 35 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Old_Main_House_of_the_Ando_Family_%28%E6%97%A7%E5%AE%89%E8%97%A4%E5%AE%B6%E4%BD%8F%E5%AE%85%E4%B8%BB%E5%B1%8B%29_in_Jidayubori_Park%27s_Old_Farmhouse_Garden_%28%E6%AC%A1%E5%A4%A7%E5%A4%AB%E5%A0%80%E5%85%AC%E5%9C%92%E6%B0%91%E5%AE%B6%E5%9C%92%29_-_panoramio.jpg/1280px-Old_Main_House_of_the_Ando_Family_%28%E6%97%A7%E5%AE%89%E8%97%A4%E5%AE%B6%E4%BD%8F%E5%AE%85%E4%B8%BB%E5%B1%8B%29_in_Jidayubori_Park%27s_Old_Farmhouse_Garden_%28%E6%AC%A1%E5%A4%A7%E5%A4%AB%E5%A0%80%E5%85%AC%E5%9C%92%E6%B0%91%E5%AE%B6%E5%9C%92%29_-_panoramio.jpg",
      "blurb": "A solid timber house on the Koza River, about 20 minutes from the Pacific. The interior is dated, so the renovation is mostly cosmetic: bathroom, floors and exterior paint.",
      "works": [
        "Bathroom replaced",
        "Floors refinished",
        "Exterior walls repainted"
      ]
    },
    {
      "id": "shimanto",
      "title": "Shimanto farmhouse with 600 m² of rice field",
      "town": "Shimanto",
      "pref": "Kochi",
      "price": 900000,
      "reno": 3800000,
      "size": 142,
      "rooms": 6,
      "year": 1962,
      "move": 4,
      "tour": true,
      "land": 1260,
      "structure": "Traditional timber frame",
      "parking": "4 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove and heat pump",
      "access": "18 min to Ekawasaki Station; 35 min to Shimanto city",
      "ref": "HB-SM-03",
      "accessList": [
        "Ekawasaki Station: 18 min by car",
        "Shimanto city center: 35 min by car",
        "Kochi Airport: about 100 min by car",
        "Rice field and river: on site"
      ],
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/71-1221a_Kyoto_Hamasaka%2C_Japan_1971_%2851371250636%29.jpg/1280px-71-1221a_Kyoto_Hamasaka%2C_Japan_1971_%2851371250636%29.jpg",
      "blurb": "A large timber farmhouse on the Shimanto River with 600 m² of rice field. It needs the most work in the catalog and has the lowest asking price.",
      "works": [
        "Foundation reinforced",
        "Kitchen and bath rebuilt",
        "Septic system installed",
        "Roof repaired"
      ]
    },
    {
      "id": "iiyama",
      "title": "Thatched snow-country house near the slopes",
      "town": "Iiyama",
      "pref": "Nagano",
      "price": 2500000,
      "reno": 2900000,
      "size": 115,
      "rooms": 5,
      "year": 1980,
      "move": 3,
      "tour": true,
      "land": 510,
      "structure": "Timber frame with steep thatched roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "New heat pump and floor heating",
      "access": "15 min to Iiyama Station; 25 min to two ski areas",
      "ref": "HB-IY-04",
      "accessList": [
        "Iiyama Station: 15 min by car",
        "Two ski areas: within 25 min by car",
        "Nagano city: about 45 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Chiiori_House_Winter.jpg/1280px-Chiiori_House_Winter.jpg",
      "blurb": "A steep thatched roof built for heavy snow, 15 minutes from two ski areas. The renovation replaces the heating, windows and interior paint.",
      "works": [
        "Heating system replaced",
        "Windows replaced",
        "Interior repainted"
      ]
    },
    {
      "id": "hokuto",
      "title": "Two-story townhouse, 8 minutes from the station",
      "town": "Hokuto",
      "pref": "Yamanashi",
      "price": 3800000,
      "reno": 1900000,
      "size": 88,
      "rooms": 3,
      "year": 1991,
      "move": 2,
      "tour": true,
      "land": 290,
      "structure": "Two-story timber frame",
      "parking": "1 car",
      "water": "Municipal water and sewer",
      "heating": "Heat pump",
      "access": "8 min on foot to the JR station; 90 min to Tokyo by train",
      "ref": "HB-HK-05",
      "accessList": [
        "JR station: 8 min on foot",
        "Kofu city center: about 35 min by train",
        "Tokyo: about 90 min by train",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Fujiyoshida_-_Fujiyoshida6763.jpg/1280px-Fujiyoshida_-_Fujiyoshida6763.jpg",
      "blurb": "A compact two-story townhouse on a quiet back street, with Mount Fuji at the end of the road. The renovation is one of the lightest here: kitchen, flooring and front windows. It also has the fastest move-in.",
      "works": [
        "Kitchen updated",
        "New flooring",
        "Front windows replaced"
      ]
    },
    {
      "id": "minamikyushu",
      "title": "Single-story house among the tea fields",
      "town": "Minamikyushu",
      "pref": "Kagoshima",
      "price": 600000,
      "reno": 3100000,
      "size": 104,
      "rooms": 4,
      "year": 1968,
      "move": 3,
      "tour": true,
      "land": 760,
      "structure": "Single-story timber frame",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Heat pump",
      "access": "15 min to the JR station; 20 min to Chiran town center",
      "ref": "HB-MK-06",
      "accessList": [
        "JR station: 15 min by car",
        "Chiran town center: about 20 min by car",
        "Kagoshima city: about 45 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Shinden_Rest_House_in_tea_fields_-_Korakuen_%28Okayama%29_-_DSC01549.JPG/1280px-Shinden_Rest_House_in_tea_fields_-_Korakuen_%28Okayama%29_-_DSC01549.JPG",
      "blurb": "A single-story house among tea fields, with a walled garden and a stone lantern. It has one of the lowest all-in totals, in a part of Kagoshima with mild winters.",
      "works": [
        "Roof tiles replaced",
        "Bath rebuilt",
        "Garden wall repaired"
      ]
    },
    {
      "id": "otari",
      "title": "Snow-country farmhouse with a sunken hearth",
      "town": "Otari",
      "pref": "Nagano",
      "price": 1500000,
      "reno": 3700000,
      "size": 132,
      "rooms": 6,
      "year": 1931,
      "move": 4,
      "tour": true,
      "land": 860,
      "structure": "Post-and-beam timber frame with steep thatched roof",
      "parking": "3 cars",
      "water": "Spring water; new septic tank",
      "heating": "Sunken irori, wood stove and new heat pump",
      "access": "About 20 minutes by car from Hakuba, in the Otari snow country.",
      "ref": "HB-OT-07",
      "accessList": [
        "Minami-Otari Station: 12 min by car",
        "Hakuba village center: 20 min by car",
        "Otari hot spring: 8 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/otari-720.webp",
      "photoCredit": {
        "author": "Kuroshiononeko",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E6%9C%AC%E6%9C%AC%E9%83%A8%E6%A2%85%E6%9D%BE%E8%8B%91_%E6%9C%A8%E3%81%AE%E8%8A%B1%E5%BA%B5.jpg",
        "title": "File:大本本部梅松苑 木の花庵.jpg"
      },
      "blurb": "A 1930s thatched farmhouse deep in the Otari snow country, with thick beams and a sunken irori hearth at its centre. The renovation adds insulation, new tatami, a rebuilt kitchen and bath and modern heating, while the wide engawa stays open to the snow garden.",
      "works": [
        "Roof thatch repaired and snow guards added",
        "Kitchen rebuilt with new sink and cooktop",
        "Bathroom replaced and insulated",
        "New tatami and double-glazed windows"
      ],
      "short": "Otari snow farmhouse"
    },
    {
      "id": "shirakawa",
      "title": "Gassho-zukuri farmhouse below the ridge",
      "town": "Shirakawa",
      "pref": "Gifu",
      "price": 1400000,
      "reno": 3600000,
      "size": 132,
      "rooms": 5,
      "year": 1928,
      "move": 4,
      "tour": true,
      "land": 680,
      "structure": "Gassho-zukuri timber frame with a steep thatched roof",
      "parking": "2 cars",
      "water": "Spring-fed communal water; septic tank",
      "heating": "Sunken irori hearth and new heat pump",
      "access": "10 min by car to the Shirakawa-go bus terminal; about 50 min to Takayama.",
      "ref": "HB-SH-08",
      "accessList": [
        "Shirakawa-go bus terminal: 10 min by car",
        "Takayama city centre: about 50 min by car",
        "Nearest expressway exit: about 35 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/shirakawa-720.webp",
      "photoCredit": {
        "author": "lumoplank",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Hida_Folk_Village_-_HidaFolkVillage6446.jpg",
        "title": "File:Hida Folk Village - HidaFolkVillage6446.jpg"
      },
      "blurb": "A steep thatched gassho-zukuri farmhouse on the edge of the Shirakawa valley, with mountain views from the engawa. The renovation keeps the timber frame, irori hearth and attic gallery while adding new tatami, a compact kitchen and a rebuilt bath.",
      "works": [
        "New tatami in the guest room",
        "Compact kitchen rebuilt",
        "Bathroom replaced",
        "Insulation added under the thatch"
      ],
      "short": "Shirakawa gassho house"
    },
    {
      "id": "takayama",
      "title": "Merchant townhouse in the old Takayama streets",
      "town": "Takayama",
      "pref": "Gifu",
      "price": 2200000,
      "reno": 3300000,
      "size": 112,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 310,
      "structure": "Two-story timber machiya frame",
      "parking": "1 car",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and floor heating",
      "access": "10 min on foot to JR Takayama Station; old-town lanes and morning market nearby.",
      "ref": "HB-TA-09",
      "accessList": [
        "JR Takayama Station: 10 min on foot",
        "Old-town merchant streets: 2 min on foot",
        "Takayama morning market: 12 min on foot",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/takayama-720.webp",
      "photoCredit": {
        "author": "Kyoww",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:20130812_Takamiya,_Hikone1.JPG",
        "title": "File:20130812 Takamiya, Hikone1.JPG"
      },
      "blurb": "A two-story merchant townhouse on a quiet lane in old Takayama. The dark timber front, lattice windows and long earthen passage stay; inside, the renovation adds a new kitchen, floor heating and a rebuilt bathroom for year-round comfort.",
      "works": [
        "New kitchen with compact counter",
        "Bathroom rebuilt with warm tile floor",
        "Floor heating in the kitchen and passage",
        "Tatami renewed in the back room"
      ],
      "short": "Takayama townhouse"
    },
    {
      "id": "gujo",
      "title": "Riverside minka with a clear-water channel",
      "town": "Gujo",
      "pref": "Gifu",
      "price": 1100000,
      "reno": 3400000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 680,
      "structure": "Post-and-beam timber frame with thatched roof",
      "parking": "3 cars",
      "water": "Spring-fed channel water; septic tank",
      "heating": "Irori hearth and new heat pump",
      "access": "12 min to Gujo Hachiman centre; 55 min to Gifu city by car.",
      "ref": "HB-GU-10",
      "accessList": [
        "Gujo Hachiman town centre: 12 min by car",
        "Gujo-Hachiman Station: 15 min by car",
        "Gifu city centre: about 55 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/gujo-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Ishibe_shukubanosato01s3200.jpg",
        "title": "File:Ishibe shukubanosato01s3200.jpg"
      },
      "blurb": "A quiet thatched minka beside a clear-water channel in Gujo, with hills rising behind the garden. The renovation renews the tatami, kitchen and bath while keeping the dark posts, wide engawa and the sound of running water.",
      "works": [
        "Tatami renewed in the main rooms",
        "Kitchen rebuilt with a new sink and counter",
        "Bathroom replaced with a cedar tub",
        "Roof thatch repaired and ridge re-bound"
      ],
      "short": "Gujo riverside minka"
    },
    {
      "id": "hirosaki",
      "title": "Apple-country farmhouse with a long thatched roof",
      "town": "Hirosaki",
      "pref": "Aomori",
      "price": 1600000,
      "reno": 3100000,
      "size": 132,
      "rooms": 6,
      "year": 1926,
      "move": 3,
      "tour": true,
      "land": 860,
      "structure": "L-shaped magariya timber frame with thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove and new heat pump",
      "access": "About 15 minutes by car to Hirosaki Station, with orchards and shops within 10 minutes.",
      "ref": "HB-HI-11",
      "accessList": [
        "JR Hirosaki Station: about 15 min by car",
        "Hirosaki city centre: about 20 min by car",
        "Aomori Airport: about 40 min by car",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/hirosaki-720.webp",
      "photoCredit": {
        "author": "妖精書士",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Sasaki_Family_Magariya_House.jpg",
        "title": "File:Sasaki Family Magariya House.jpg"
      },
      "blurb": "A long L-shaped thatched farmhouse outside Hirosaki, with apple trees around the garden and a stable bay off the earthen floor. The renovation keeps the magariya frame and irori while adding a warm kitchen, a new bath and insulated tatami rooms.",
      "works": [
        "Thatched roof repaired",
        "Kitchen rebuilt with new sink and counter",
        "Bathroom replaced",
        "Tatami renewed and insulation added"
      ],
      "short": "Hirosaki farmhouse"
    },
    {
      "id": "hachimantai",
      "title": "L-shaped magariya at the foot of the mountain",
      "town": "Hachimantai",
      "pref": "Iwate",
      "price": 1800000,
      "reno": 3200000,
      "size": 132,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 760,
      "structure": "L-shaped timber frame with thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth, wood stove and new heat pump",
      "access": "About 14 min to Hachimantai Station and 35 min to Morioka city center.",
      "ref": "HB-HA-12",
      "accessList": [
        "JR Hachimantai Station: about 14 min by car",
        "Morioka city center: about 35 min by car",
        "Hachimantai mountain overlook: about 25 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/hachimantai-720.webp",
      "photoCredit": {
        "author": "掬茶",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Magariya_(Shizukuishi_municipal_museum_of_history_and_folklore).jpg",
        "title": "File:Magariya (Shizukuishi municipal museum of history and folklore).jpg"
      },
      "blurb": "A traditional L-shaped magariya farmhouse at the foot of the Hachimantai hills, with a long thatched roof and a stable wing under the same roofline. The renovation preserves the stable wing and earthen floor, adds new tatami and heating, and rebuilds the compact kitchen and bath.",
      "works": [
        "Thatched roof repaired",
        "Stable wing and doma floor restored",
        "New tatami and insulation added",
        "Compact kitchen and bath rebuilt"
      ],
      "short": "Hachimantai magariya"
    },
    {
      "id": "tono",
      "title": "Thatched folklore house in the Tono hills",
      "town": "Tono",
      "pref": "Iwate",
      "price": 1000000,
      "reno": 3400000,
      "size": 132,
      "rooms": 6,
      "year": 1923,
      "move": 4,
      "tour": true,
      "land": 860,
      "structure": "Timber frame with thick thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori and new heat pump",
      "access": "About 15 min to Tono city centre; 40 min to Shin-Hanamaki Station",
      "ref": "HB-TO-13",
      "accessList": [
        "Tono city centre: about 15 min by car",
        "Shin-Hanamaki Station: about 40 min by car",
        "Hanamaki Airport: about 45 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/tono-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tono-furusato-mura23s3872.jpg",
        "title": "File:Tono-furusato-mura23s3872.jpg"
      },
      "blurb": "A thick-roofed thatched farmhouse in the Tono hills, with an earth-floor doma, sunken irori and garden path to a storehouse. The sample renovation repairs the roof and adds a modern kitchen, insulation and a clean bath while keeping the old beams.",
      "works": [
        "Thatch roof repaired and re-bound",
        "Modern kitchen with new sink and cooktop",
        "Bathroom rebuilt with compact tub",
        "Insulation added under floors and roof"
      ],
      "short": "Tono thatched house"
    },
    {
      "id": "biei",
      "title": "Hill farmhouse with deep snow in winter",
      "town": "Biei",
      "pref": "Hokkaido",
      "price": 1600000,
      "reno": 3500000,
      "size": 118,
      "rooms": 5,
      "year": 1934,
      "move": 3,
      "tour": true,
      "land": 920,
      "structure": "Timber-frame farmhouse with a steep gabled roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove and new heat pump",
      "access": "12 min by car to Biei Station; about 30 min to Asahikawa city.",
      "ref": "HB-BI-14",
      "accessList": [
        "Biei Station: about 12 min by car",
        "Asahikawa city centre: about 30 min by car",
        "Asahikawa Airport: about 45 min by car",
        "Patchwork Road and local shops: within 10 min by car"
      ],
      "photo": "assets/photos/biei-720.webp",
      "photoCredit": {
        "author": "ja:User:Masanori88",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Saiko-iyashinosato-nenba1.JPG",
        "title": "File:Saiko-iyashinosato-nenba1.JPG"
      },
      "blurb": "A 1930s hill farmhouse above Biei where winter snow lies deep. The steep roof and timber frame stay; the renovation adds a wood stove, double glazing, warm floors, a compact kitchen and a rebuilt bath.",
      "works": [
        "Insulated roof and floors",
        "Wood stove installed",
        "Kitchen and bath rebuilt",
        "Double-glazed windows fitted"
      ],
      "short": "Biei hill farmhouse"
    },
    {
      "id": "zao",
      "title": "Snow-belt farmhouse near the hot springs",
      "town": "Zao",
      "pref": "Miyagi",
      "price": 1600000,
      "reno": 3300000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Thatched post-and-beam farmhouse",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth, wood stove and new heat pump",
      "access": "About 14 minutes by car to the Zao town centre and 40 minutes to Yamagata city.",
      "ref": "HB-ZA-15",
      "accessList": [
        "Zao town centre: about 14 min by car",
        "JR Yamagata Station: about 40 min by car",
        "Zao hot-spring district: about 18 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/zao-720.webp",
      "photoCredit": {
        "author": "そらみみ",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Shirakawa_Kaido_in_Ogimachi_Area_20150121-4.JPG",
        "title": "File:Shirakawa Kaido in Ogimachi Area 20150121-4.JPG"
      },
      "blurb": "A thatched farmhouse in the snowy Zao hills, where deep winter snow and hot-spring steam shape the garden. The renovation keeps the thick roof and irori and adds insulated floors, a new kitchen and a rebuilt bath.",
      "works": [
        "Insulated floors and double glazing",
        "New kitchen with storage",
        "Hot-spring bath rebuilt",
        "Thatched roof repaired"
      ],
      "short": "Zao snow house"
    },
    {
      "id": "shonai",
      "title": "Tiled farmhouse on the Shonai plain",
      "town": "Shonai",
      "pref": "Yamagata",
      "price": 1700000,
      "reno": 3000000,
      "size": 124,
      "rooms": 5,
      "year": 1936,
      "move": 3,
      "tour": true,
      "land": 860,
      "structure": "Single-story timber frame with tiled roof and storehouse",
      "parking": "3 cars",
      "water": "Municipal water; septic tank",
      "heating": "Heat pumps and a wood stove",
      "access": "15 min to Shonai-Aramata Station; 25 min to Tsuruoka city center",
      "ref": "HB-SH-16",
      "accessList": [
        "Shonai-Aramata Station: 15 min by car",
        "Tsuruoka city center: 25 min by car",
        "Shonai Airport: about 30 min by car",
        "Rice fields and supermarket: within 10 min by car"
      ],
      "photo": "assets/photos/shonai-720.webp",
      "photoCredit": {
        "author": "Ishida623",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E8%B0%B7%E5%AE%B6%E4%BD%8F%E5%AE%85.jpg",
        "title": "File:大谷家住宅.jpg"
      },
      "blurb": "A tiled farmhouse on the Shonai plain with a white storehouse and wide rice-field views on two sides. The renovation updates the kitchen, bath and floors while keeping the dark beams, tatami rooms and deep timber engawa.",
      "works": [
        "Kitchen rebuilt with a new counter",
        "Bathroom replaced",
        "Tatami and floors renewed",
        "Insulation added under the roof"
      ],
      "short": "Shonai tiled farmhouse"
    },
    {
      "id": "aizu",
      "title": "Long thatched farmhouse with a garden stream",
      "town": "Aizu-Wakamatsu",
      "pref": "Fukushima",
      "price": 1600000,
      "reno": 3300000,
      "size": 134,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Single-story post-and-beam timber frame with a long thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth and new heat pump",
      "access": "12 min to Aizu-Wakamatsu Station; 15 min to the city centre",
      "ref": "HB-AI-17",
      "accessList": [
        "JR Aizu-Wakamatsu Station: 12 min by car",
        "Aizu-Wakamatsu city centre: 15 min by car",
        "Fukushima Airport: about 55 min by car",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/aizu-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1425_Japan_1971.jpg",
        "title": "File:71-1425 Japan 1971.jpg"
      },
      "blurb": "A long thatched farmhouse in the Aizu hills, with a clear stream running through the garden into a small pond. The renovation adds new tatami, a rebuilt kitchen and bath, and insulation under the old roof.",
      "works": [
        "New tatami in three rooms",
        "Kitchen and bath rebuilt",
        "Insulation added under the roof",
        "Roof repaired and garden stream cleared"
      ],
      "short": "Aizu thatched house"
    },
    {
      "id": "kitakata",
      "title": "Two-story townhouse near the storehouse streets",
      "town": "Kitakata",
      "pref": "Fukushima",
      "price": 1900000,
      "reno": 2900000,
      "size": 118,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 340,
      "structure": "Two-story timber townhouse with tiled roof",
      "parking": "1 car",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and floor heating",
      "access": "A short walk west of Kitakata Station, near the old storehouse streets.",
      "ref": "HB-KI-18",
      "accessList": [
        "Kitakata Station: 9 min by car",
        "Kitakata town centre: 5 min on foot",
        "Aizuwakamatsu: about 35 min by train",
        "Shop and clinic: within 5 min on foot"
      ],
      "photo": "assets/photos/kitakata-720.webp",
      "photoCredit": {
        "author": "こやまひろ",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Fomer_Morimura_Residence.jpg",
        "title": "File:Fomer Morimura Residence.jpg"
      },
      "blurb": "A two-story townhouse on a quiet lane near Kitakata's storehouse streets, with a tiled front and dark timber lattice. The renovation keeps the timber frame and adds new flooring, a modern kitchen, a rebuilt bath and insulation for colder months.",
      "works": [
        "Kitchen rebuilt with new counter and sink",
        "Bathroom replaced",
        "New flooring in the living rooms",
        "Insulation added under the roof"
      ],
      "short": "Kitakata townhouse"
    },
    {
      "id": "daigo",
      "title": "Mountain farmhouse beside a plum orchard",
      "town": "Daigo",
      "pref": "Ibaraki",
      "price": 1100000,
      "reno": 3100000,
      "size": 118,
      "rooms": 5,
      "year": 1926,
      "move": 3,
      "tour": true,
      "land": 940,
      "structure": "Timber frame with thick thatched roof",
      "parking": "2 cars",
      "water": "Private well; septic tank",
      "heating": "Irori hearth and new heat pump",
      "access": "15 min by car to Hitachi-Daigo Station; 45 min to the Joban expressway.",
      "ref": "HB-DA-19",
      "accessList": [
        "Hitachi-Daigo Station: 15 min by car",
        "Daigo town centre: 12 min by car",
        "Fukuroda Falls: 20 min by car",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/daigo-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1423_Japan_1971.jpg",
        "title": "File:71-1423 Japan 1971.jpg"
      },
      "blurb": "A traditional thatched farmhouse above a plum orchard in the Daigo hills. The renovation renews the tatami, rebuilds the kitchen and bath, and repairs the garden wall while keeping the old beams and sunken irori.",
      "works": [
        "Tatami renewed in three rooms",
        "Kitchen and bath rebuilt",
        "Roof thatch repaired and re-ridged",
        "Garden stone wall repaired"
      ],
      "short": "Daigo farmhouse"
    },
    {
      "id": "nasu",
      "title": "Thatched country house with a wild garden",
      "town": "Nasu",
      "pref": "Tochigi",
      "price": 1800000,
      "reno": 3200000,
      "size": 132,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Single-story timber frame with thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth and new heat pump",
      "access": "About 20 min by car to Nasushiobara Station and 25 min to Nasu town centre",
      "ref": "HB-NA-20",
      "accessList": [
        "Nasushiobara Station: about 20 min by car",
        "Nasu town centre: about 25 min by car",
        "Tohoku Expressway Nasu exit: about 20 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/nasu-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1410a_Japan_1971_(51394888899).jpg",
        "title": "File:71-1410a Japan 1971 (51394888899).jpg"
      },
      "blurb": "A 1920s thatched country house outside Nasu with a wild garden and clear mountain air. The renovation adds a new kitchen, a rebuilt bath and insulation while keeping the irori hearth, deep engawa and old timber frame.",
      "works": [
        "Kitchen and sink replaced",
        "Bath and washing area rebuilt",
        "New insulation under the thatch",
        "Tatami and engawa timber renewed"
      ],
      "short": "Nasu country house"
    },
    {
      "id": "nikko",
      "title": "Cedar-valley farmhouse near the old road",
      "town": "Nikko",
      "pref": "Tochigi",
      "price": 1600000,
      "reno": 3100000,
      "size": 132,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Post-and-beam cedar frame with thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove and new heat pump",
      "access": "12 min to Nikko Station; 8 min to the old road shops",
      "ref": "HB-NI-21",
      "accessList": [
        "Nikko Station: 12 min by car",
        "Tobu-Nikko Station: 15 min by car",
        "Nikko town centre: 10 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/nikko-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1423a_Japan_1971.jpg",
        "title": "File:71-1423a Japan 1971.jpg"
      },
      "blurb": "A cedar-framed farmhouse in a quiet valley outside Nikko, with the old road and a wooden gate at the front. The renovation replaces the kitchen and bath, refreshes the tatami and keeps the old thatched roof, sunken irori and forest views.",
      "works": [
        "Kitchen and bath replaced",
        "Tatami renewed in three rooms",
        "Insulation and double glazing added",
        "Thatched roof repaired"
      ],
      "short": "Nikko valley house"
    },
    {
      "id": "minakami",
      "title": "Riverside house with a new roof frame",
      "town": "Minakami",
      "pref": "Gunma",
      "price": 1400000,
      "reno": 3200000,
      "size": 124,
      "rooms": 5,
      "year": 1948,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Timber frame with partly repaired gabled roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Wood stove and new heat pump",
      "access": "12 min by car to JR Minakami Station and 8 min to the town centre.",
      "ref": "HB-MI-22",
      "accessList": [
        "JR Minakami Station: 12 min by car",
        "Minakami town centre: 8 min by car",
        "Takasaki city: about 50 min by car",
        "River path and shop: within 6 min on foot"
      ],
      "photo": "assets/photos/minakami-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1425a_Japan_1971_(51400618419).jpg",
        "title": "File:71-1425a Japan 1971 (51400618419).jpg"
      },
      "blurb": "A riverside timber house in Minakami with part of its gabled roof frame exposed for repair. The renovation completes the roof, adds insulation, a new kitchen and a warm bath, and keeps the old timber frame, engawa and river view.",
      "works": [
        "Roof frame completed and retiled",
        "Insulation added under the roof",
        "Kitchen and bath rebuilt",
        "Tatami and timber floors renewed"
      ],
      "short": "Minakami repair house"
    },
    {
      "id": "chichibu",
      "title": "Mountain merchant house with dark beams",
      "town": "Chichibu",
      "pref": "Saitama",
      "price": 2200000,
      "reno": 2700000,
      "size": 118,
      "rooms": 5,
      "year": 1928,
      "move": 4,
      "tour": true,
      "land": 365,
      "structure": "Two-story timber merchant house with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and wood stove",
      "access": "About 12 minutes by car to Chichibu Station and the town centre.",
      "ref": "HB-CH-23",
      "accessList": [
        "Chichibu Station: about 12 min by car",
        "Chichibu town centre: about 10 min by car",
        "Seibu-Chichibu Station: about 15 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/chichibu-720.webp",
      "photoCredit": {
        "author": "妖精書士",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Aganojuku_Takayama-house.jpg",
        "title": "File:Aganojuku Takayama-house.jpg"
      },
      "blurb": "A dark-beamed merchant house in the Chichibu mountains with a timber lattice shopfront and earthen passage. The renovation keeps the old front and shop floor, renews the tatami living room and adds a modern kitchen and rebuilt bath.",
      "works": [
        "Shopfront lattice repaired and repainted",
        "New tatami in the living room",
        "Kitchen rebuilt with sink and gas hob",
        "Bathroom replaced with pale tile and a deep tub"
      ],
      "short": "Chichibu merchant house"
    },
    {
      "id": "okutama",
      "title": "Two-story forest house at the edge of the city",
      "town": "Okutama",
      "pref": "Tokyo",
      "price": 2800000,
      "reno": 2900000,
      "size": 112,
      "rooms": 4,
      "year": 1988,
      "move": 3,
      "tour": true,
      "land": 480,
      "structure": "Two-story timber frame with cedar siding",
      "parking": "2 cars",
      "water": "Municipal water and septic tank",
      "heating": "Wood stove and heat pump",
      "access": "12 min to Okutama Station; about 95 min to central Tokyo by train",
      "ref": "HB-OK-24",
      "accessList": [
        "JR Okutama Station: 12 min by car",
        "Okutama town centre: 8 min by car",
        "Shinjuku, Tokyo: about 95 min by train",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/okutama-720.webp",
      "photoCredit": {
        "author": "運動会プロテインパワー",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ito%27s_House,_Higashiyukigaya.jpg",
        "title": "File:Ito's House, Higashiyukigaya.jpg"
      },
      "blurb": "A two-story timber house in the Okutama forest, an easy train ride from Tokyo. The renovation adds a new kitchen, bath and windows while keeping the wood siding, open living room and deep garden balcony.",
      "works": [
        "Kitchen replaced with a new counter and sink",
        "Bathroom rebuilt with a soaking tub",
        "New windows and sliding glass doors",
        "Insulation added to walls and roof"
      ],
      "short": "Okutama forest house"
    },
    {
      "id": "isumi",
      "title": "Coastal tiled house with a deep veranda",
      "town": "Isumi",
      "pref": "Chiba",
      "price": 1600000,
      "reno": 3500000,
      "size": 112,
      "rooms": 5,
      "year": 1968,
      "move": 3,
      "tour": true,
      "land": 540,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Heat pumps and floor heating",
      "access": "12 min by car to Isumi town centre, about 15 min to the Pacific coast.",
      "ref": "HB-IS-25",
      "accessList": [
        "JR Isumi Station: about 12 min by car",
        "Isumi town centre: about 10 min by car",
        "Pacific coast: about 15 min by car",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/isumi-720.webp",
      "photoCredit": {
        "author": "大野 一将",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Former_Kitaokada_Family_Residence,_Ono,_2026.jpg",
        "title": "File:Former Kitaokada Family Residence, Ono, 2026.jpg"
      },
      "blurb": "A tiled house near the coast in Isumi with a deep veranda and soft sea light. The renovation refreshes the tatami, kitchen and bath while keeping the old roof, garden wall and calm coastal setting.",
      "works": [
        "Tatami renewed throughout",
        "Kitchen rebuilt with a new counter",
        "Bathroom replaced",
        "Garden wall and engawa repaired"
      ],
      "short": "Isumi coastal house"
    },
    {
      "id": "midori",
      "title": "Satoyama farmhouse with a planted garden",
      "town": "Midori",
      "pref": "Kanagawa",
      "price": 1200000,
      "reno": 3600000,
      "size": 118,
      "rooms": 5,
      "year": 1926,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Timber frame with thatched roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Irori, wood stove and heat pump",
      "access": "About 20 minutes by car to Midori town centre and the nearest JR station.",
      "ref": "HB-MI-26",
      "accessList": [
        "JR Hashimoto Station: about 25 min by car",
        "Midori town office: about 20 min by car",
        "Sagamihara city centre: about 40 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/midori-720.webp",
      "photoCredit": {
        "author": "Asanagi",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Farmhouse_of_Shinozaki_family_2024-12-22.jpg",
        "title": "File:Farmhouse of Shinozaki family 2024-12-22.jpg"
      },
      "blurb": "A thatched farmhouse in the satoyama hills of Midori, Kanagawa, with a planted garden that wraps around the old timber frame. The renovation rebuilds the kitchen and bath, renews the tatami rooms, adds insulation and keeps the sunken irori hearth and wide engawa.",
      "works": [
        "Kitchen and bath rebuilt",
        "Tatami rooms renewed",
        "Insulation added under the thatch",
        "Garden path and engawa repaired"
      ],
      "short": "Midori satoyama house"
    },
    {
      "id": "itoigawa",
      "title": "Sea-of-Japan house on a snow-road corner",
      "town": "Itoigawa",
      "pref": "Niigata",
      "price": 2400000,
      "reno": 3200000,
      "size": 112,
      "rooms": 5,
      "year": 1938,
      "move": 3,
      "tour": true,
      "land": 540,
      "structure": "Timber frame with steep gabled roof",
      "parking": "2 cars",
      "water": "Municipal water and sewer",
      "heating": "Wood stove and new heat pump",
      "access": "12 min by car to Itoigawa Station and 8 min to the Sea of Japan coast",
      "ref": "HB-IT-27",
      "accessList": [
        "Itoigawa Station: 12 min by car",
        "Sea of Japan coast: 8 min by car",
        "Itoigawa city centre: 10 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/itoigawa-720.webp",
      "photoCredit": {
        "author": "誾千代",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%AA%9C%E5%8E%9F%E6%9D%91%E6%95%B0%E9%A6%AC.JPG",
        "title": "File:東京都檜原村数馬.JPG"
      },
      "blurb": "A timber house on a snow-road corner in Itoigawa, between the mountains and the Sea of Japan. The renovation adds insulation, a wood stove, a compact new kitchen and a warm bath, while keeping the steep roof and old beams.",
      "works": [
        "Wood stove and new flue installed",
        "Kitchen rebuilt with compact sink and counter",
        "Bath replaced with a warm tub and sea-facing window",
        "Insulation and double glazing added"
      ],
      "short": "Itoigawa snow house"
    },
    {
      "id": "uonuma",
      "title": "Deep-snow farmhouse with a steep thatched roof",
      "town": "Uonuma",
      "pref": "Niigata",
      "price": 1800000,
      "reno": 3400000,
      "size": 136,
      "rooms": 5,
      "year": 1928,
      "move": 4,
      "tour": true,
      "land": 890,
      "structure": "Steep thatched gassho-zukuri timber frame",
      "parking": "2 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove, irori hearth and new heat pump",
      "access": "15 min to Koide Station and 30 min to Uonuma city center",
      "ref": "HB-UO-28",
      "accessList": [
        "JR Koide Station: about 15 min by car",
        "Uonuma city center: about 30 min by car",
        "Muikamachi interchange: about 20 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/uonuma-720.webp",
      "photoCredit": {
        "author": "そらみみ",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Gassho-zukuri_hotel_near_Akiba_Shrine_in_Shirakawa,_Gifu.JPG",
        "title": "File:Gassho-zukuri hotel near Akiba Shrine in Shirakawa, Gifu.JPG"
      },
      "blurb": "A steep-thatched gassho-zukuri farmhouse standing in the deep snow country of Uonuma, Niigata. The renovation keeps the old roof, exposed beams and sunken irori, and adds insulation, new tatami, a modern kitchen and a rebuilt bath for winter living.",
      "works": [
        "Roof thatch repaired and snow guards added",
        "Kitchen rebuilt with new appliances",
        "Bathroom replaced with a warm hinoki tub",
        "Insulation and double glazing added"
      ],
      "short": "Uonuma snow farmhouse"
    },
    {
      "id": "nanto",
      "title": "Gassho village house with an attic gallery",
      "town": "Nanto",
      "pref": "Toyama",
      "price": 1700000,
      "reno": 3300000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Steep thatched gassho-style timber frame",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Irori hearth and heat pump",
      "access": "15 min to Johana Station; 30 min to Nanto city center",
      "ref": "HB-NA-29",
      "accessList": [
        "JR Johana Station: about 15 min by car",
        "Nanto city center: about 30 min by car",
        "Toyama Station: about 45 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/nanto-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Ishibe_shukubanosato04s3200.jpg",
        "title": "File:Ishibe shukubanosato04s3200.jpg"
      },
      "blurb": "A gassho-style village house in Nanto with an attic gallery under its steep thatched roof. The renovation adds new tatami, a compact kitchen and a rebuilt bath while keeping the sunken irori hearth, storehouse shed and dark timber frame.",
      "works": [
        "New tatami in the living and guest rooms",
        "Compact kitchen with new sink and counter",
        "Bathroom rebuilt with a compact tub",
        "Insulation added under the roof and floors"
      ],
      "short": "Nanto gassho house"
    },
    {
      "id": "wajima",
      "title": "Peninsula farmhouse with a tiled veranda",
      "town": "Wajima",
      "pref": "Ishikawa",
      "price": 1600000,
      "reno": 2800000,
      "size": 118,
      "rooms": 4,
      "year": 1936,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Wood stove and heat pump",
      "access": "About 12 minutes by car to Wajima centre and the coastal road.",
      "ref": "HB-WA-30",
      "accessList": [
        "Wajima centre: 12 min by car",
        "Noto Satoyama Airport: about 20 min by car",
        "Coastal market and harbour: 10 min by car",
        "Clinic and supermarket: within 10 min by car"
      ],
      "photo": "assets/photos/wajima-720.webp",
      "photoCredit": {
        "author": "Yasu (talk)",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kuromaru-ke_Jutaku_in_Suzu,_Ishikawa,_Japan.jpg",
        "title": "File:Kuromaru-ke Jutaku in Suzu, Ishikawa, Japan.jpg"
      },
      "blurb": "A tiled farmhouse on the Wajima peninsula with a bright veranda, a pine garden and sea breeze through the day. The renovation refreshes the tatami, kitchen and bath, adds insulation and fits a small lacquer workroom beside the living room.",
      "works": [
        "Tatami renewed throughout",
        "Kitchen and bath rebuilt",
        "Insulation and new glazing added",
        "Lacquer workroom fitted"
      ],
      "short": "Wajima peninsula house"
    },
    {
      "id": "otsu",
      "title": "Lake-country minka with a long engawa",
      "town": "Otsu",
      "pref": "Shiga",
      "price": 2200000,
      "reno": 3300000,
      "size": 132,
      "rooms": 5,
      "year": 1948,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Tiled timber minka with a long engawa",
      "parking": "3 cars",
      "water": "Municipal water and septic tank",
      "heating": "Heat pump and wood stove",
      "access": "15 min by car to Otsu Station and 10 min to the lake road.",
      "ref": "HB-OT-31",
      "accessList": [
        "JR Otsu Station: about 15 min by car",
        "Lake Biwa shore: about 10 min by car",
        "Otsu city centre: about 15 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/otsu-720.webp",
      "photoCredit": {
        "author": "掬茶",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Former_Ito_House.jpg",
        "title": "File:Former Ito House.jpg"
      },
      "blurb": "A tiled minka in the lake country near Otsu with a long engawa and a quiet garden. The renovation adds a new kitchen and a full bath, and renews the tatami while keeping the old timber beams.",
      "works": [
        "New kitchen with a wide counter",
        "Bathroom rebuilt with a soaking tub",
        "Tatami renewed in the living and formal rooms",
        "Insulation added under the roof"
      ],
      "short": "Otsu lake minka"
    },
    {
      "id": "ayabe",
      "title": "Thatched farmhouse at the foot of the hills",
      "town": "Ayabe",
      "pref": "Kyoto",
      "price": 1100000,
      "reno": 3600000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 4,
      "tour": true,
      "land": 980,
      "structure": "Post-and-beam timber frame with steep thatched roof",
      "parking": "3 cars",
      "water": "Spring water; new septic tank",
      "heating": "Sunken irori and new heat pump",
      "access": "About 25 minutes by car from Ayabe Station, at the foot of the hills.",
      "ref": "HB-AY-32",
      "accessList": [
        "JR Ayabe Station: about 25 min by car",
        "Ayabe town centre: about 20 min by car",
        "Kyoto city: about 80 min by car",
        "Shop and clinic: within 12 min by car"
      ],
      "photo": "assets/photos/ayabe-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1222_Kyoto_Hamasaka,_Japan_1971_(51372255890).jpg",
        "title": "File:71-1222 Kyoto Hamasaka, Japan 1971 (51372255890).jpg"
      },
      "blurb": "A thatched farmhouse below the hills of Ayabe, with a wide timber frame and a sunken irori at its centre. The renovation repairs the roof and renews the kitchen, bath and tatami, while the rice-field edge and storehouse stay part of the garden.",
      "works": [
        "Thatch roof repaired and ridge re-laid",
        "Kitchen rebuilt with new sink and cooktop",
        "Bathroom replaced with a compact tub",
        "Tatami renewed in the back room"
      ],
      "short": "Ayabe thatched house"
    },
    {
      "id": "tamba",
      "title": "Tiled farmhouse in the Tamba hills",
      "town": "Tamba-Sasayama",
      "pref": "Hyogo",
      "price": 1400000,
      "reno": 3600000,
      "size": 118,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Timber frame with tiled roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove and heat pump",
      "access": "12 min to Tamba-Sasayama station; 50 min to Kobe by train",
      "ref": "HB-TA-33",
      "accessList": [
        "JR Sasayamaguchi Station: 10 min by car",
        "Tamba-Sasayama town center: 12 min by car",
        "Kobe city center: about 50 min by train",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/tamba-720.webp",
      "photoCredit": {
        "author": "大野 一将",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Hayakawa_Family_Residence_Main_house,_Kaizu,_2025.jpg",
        "title": "File:Hayakawa Family Residence Main house, Kaizu, 2025.jpg"
      },
      "blurb": "A tiled farmhouse in the Tamba hills with a working pottery kiln shed and a hillside garden. The renovation adds a new kitchen, bath and insulation while keeping the dark posts, wide engawa and old beams.",
      "works": [
        "Kitchen rebuilt with new cabinets",
        "Bathroom replaced with a cedar tub",
        "Insulation added under the tiled roof",
        "Tatami renewed and engawa repaired"
      ],
      "short": "Tamba hill house"
    },
    {
      "id": "yoshino",
      "title": "Cedar-mountain house above the valley",
      "town": "Yoshino",
      "pref": "Nara",
      "price": 1600000,
      "reno": 3200000,
      "size": 132,
      "rooms": 4,
      "year": 1938,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Cedar post-and-beam frame with deep eaves",
      "parking": "2 cars",
      "water": "Spring water; new septic tank",
      "heating": "Wood stove and new heat pump",
      "access": "15 min to Yoshino Station; about 80 min to central Nara by car and train",
      "ref": "HB-YO-34",
      "accessList": [
        "Yoshino Station: 15 min by car",
        "Yoshino town centre: 12 min by car",
        "Nara city centre: about 80 min by car or train",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/yoshino-720.webp",
      "photoCredit": {
        "author": "wilford peloquin",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:71-1424a_Japan_1971.jpg",
        "title": "File:71-1424a Japan 1971.jpg"
      },
      "blurb": "A cedar-framed house on a quiet slope above the Yoshino valley. The renovation replaces the kitchen and bath, renews the tatami and keeps the timber walls, deep eaves and long deck facing the mountain view.",
      "works": [
        "Kitchen rebuilt with a new sink and cooktop",
        "Bathroom replaced with a cedar soaking tub",
        "Tatami renewed in the living room",
        "Insulation added under the roof"
      ],
      "short": "Yoshino cedar house"
    },
    {
      "id": "tenkawa",
      "title": "Mountain thatched house near the shrine path",
      "town": "Tenkawa",
      "pref": "Nara",
      "price": 1300000,
      "reno": 3200000,
      "size": 112,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 680,
      "structure": "Thatched timber-frame farmhouse",
      "parking": "2 cars",
      "water": "Spring-fed well; septic tank",
      "heating": "Irori hearth and wood stove",
      "access": "20 min to Tenkawa village centre; about 80 min to Nara city",
      "ref": "HB-TE-35",
      "accessList": [
        "Tenkawa village centre: 20 min by car",
        "JR Nara Station: about 80 min by car",
        "Nearest bus stop: 10 min by car",
        "Shop and clinic: within 20 min by car"
      ],
      "photo": "assets/photos/tenkawa-720.webp",
      "photoCredit": {
        "author": "Ty19080914",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Yamamoto_House,_Kawachinagano.jpg",
        "title": "File:Yamamoto House, Kawachinagano.jpg"
      },
      "blurb": "A thatched mountain house near the old shrine path in Tenkawa, with a mossy garden and a quiet forest setting. The renovation renews the kitchen, bath and tatami while keeping the thick roof, sunken irori and timber frame.",
      "works": [
        "Thatched roof repaired",
        "Kitchen and bath rebuilt",
        "Tatami renewed",
        "Insulation added under the roof"
      ],
      "short": "Tenkawa mountain house"
    },
    {
      "id": "kumano",
      "title": "Forest-edge house with a moss garden",
      "town": "Kumano",
      "pref": "Mie",
      "price": 1300000,
      "reno": 3300000,
      "size": 108,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Single-story timber frame with thatched roof",
      "parking": "2 cars",
      "water": "Private well; municipal water available",
      "heating": "Wood stove and irori hearth",
      "access": "15 min by car to Kumano city centre; 35 min to Kii-Katsuura Station",
      "ref": "HB-KU-36",
      "accessList": [
        "Kumano city centre: about 15 min by car",
        "Kii-Katsuura Station: about 35 min by car",
        "Shrine trail and forest path: within 10 min by car",
        "Shop and clinic: within 12 min by car"
      ],
      "photo": "assets/photos/kumano-720.webp",
      "photoCredit": {
        "author": "大野 一将",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Houseki-An,_Gifu,_2026.jpg",
        "title": "File:Houseki-An, Gifu, 2026.jpg"
      },
      "blurb": "A 1928 forest-edge house in the Kumano mountains with a moss garden and stone lantern. The renovation adds a new kitchen and bath, renews the tatami and keeps the irori hearth and dark timber frame.",
      "works": [
        "Kitchen and sink replaced",
        "Bathroom rebuilt with soaking tub",
        "Tatami renewed in the main room",
        "Roof thatch repaired and insulation added"
      ],
      "short": "Kumano forest house"
    },
    {
      "id": "iga",
      "title": "Thatched ninja-country farmhouse with a garden",
      "town": "Iga",
      "pref": "Mie",
      "price": 900000,
      "reno": 3600000,
      "size": 112,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 680,
      "structure": "Timber frame with thick thatched roof",
      "parking": "2 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth and new heat pump",
      "access": "15 min to Iga-Ueno Station; about 55 min to Tsu city center.",
      "ref": "HB-IG-37",
      "accessList": [
        "JR Iga-Ueno Station: 15 min by car",
        "Iga town center: within 10 min by car",
        "Tsu city center: about 55 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/iga-720.webp",
      "photoCredit": {
        "author": "Ty19080914",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sakon_House,Kawachinagano.jpg",
        "title": "File:Sakon House,Kawachinagano.jpg"
      },
      "blurb": "A thatched farmhouse in the hills of Iga with a hidden loft above the kitchen and a walled garden. The renovation updates the kitchen and bath, renews the tatami and keeps the roof and irori.",
      "works": [
        "Kitchen rebuilt with a new sink and stove",
        "Bathroom replaced with a compact tub",
        "Tatami renewed in the main room",
        "Thatched roof repaired and loft stairs rebuilt"
      ],
      "short": "Iga farmhouse"
    },
    {
      "id": "oi",
      "title": "Coastal farmhouse with a bright veranda room",
      "town": "Oi",
      "pref": "Fukui",
      "price": 1800000,
      "reno": 3200000,
      "size": 116,
      "rooms": 5,
      "year": 1948,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "New heat pump and insulated floors",
      "access": "About 15 min by car to Wakasa-Hongo Station; 30 min to Obama city center.",
      "ref": "HB-OI-38",
      "accessList": [
        "Wakasa-Hongo Station: 15 min by car",
        "Obama city center: about 30 min by car",
        "Coastal road and beach: within 10 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/oi-720.webp",
      "photoCredit": {
        "author": "Asturio Cantabrio",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kamagaki_no_Komichi_Museum_ac_(2).jpg",
        "title": "File:Kamagaki no Komichi Museum ac (2).jpg"
      },
      "blurb": "A tiled coastal farmhouse in Oi with a bright veranda room facing the sea. The renovation refreshes the tatami, rebuilds the old kitchen and bath and repairs the coastal garden's stone wall and stepping-stone path.",
      "works": [
        "Tatami renewed throughout the living room",
        "Kitchen and bath rebuilt",
        "Garden stone wall and path repaired",
        "Insulated floors and veranda glazing added"
      ],
      "short": "Oi coastal house"
    },
    {
      "id": "hamada",
      "title": "Iwami townhouse on a silver-mine lane",
      "town": "Hamada",
      "pref": "Shimane",
      "price": 1800000,
      "reno": 3200000,
      "size": 112,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 260,
      "structure": "Two-story timber machiya townhouse",
      "parking": "1 car (shared lane)",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and wood stove",
      "access": "10 min by car to Hamada Station; 15 min to the Omori town centre.",
      "ref": "HB-HA-39",
      "accessList": [
        "Hamada Station: about 10 min by car",
        "Omori town centre and silver-mine lane: about 15 min by car",
        "Hamada city centre: about 12 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/hamada-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:180504_Omori_of_Iwami_Ginzan_Silver_Mine_Oda_Shimane_pref_Japan02bs4.jpg",
        "title": "File:180504 Omori of Iwami Ginzan Silver Mine Oda Shimane pref Japan02bs4.jpg"
      },
      "blurb": "A townhouse on an old silver-mine lane in Hamada with a timber lattice front and a small inner courtyard. The renovation adds a modern kitchen and bath and renews the tatami while keeping the dark beams and tiled roof.",
      "works": [
        "Kitchen rebuilt with new counter and sink",
        "Bathroom replaced",
        "Tatami renewed in both rooms",
        "Roof tiles and courtyard wall repaired"
      ],
      "short": "Hamada townhouse"
    },
    {
      "id": "tsuwano",
      "title": "Old-town house beside a carp stream",
      "town": "Tsuwano",
      "pref": "Shimane",
      "price": 1600000,
      "reno": 3100000,
      "size": 118,
      "rooms": 5,
      "year": 1948,
      "move": 3,
      "tour": true,
      "land": 430,
      "structure": "Timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water and sewer",
      "heating": "Heat pumps and a wood stove",
      "access": "12 min on foot to Tsuwano Station; 5 min to the old town centre.",
      "ref": "HB-TS-40",
      "accessList": [
        "Tsuwano Station: 12 min on foot",
        "Old town centre and carp stream: 5 min on foot",
        "Supermarket and clinic: about 10 min by car",
        "Masuda city: about 45 min by car"
      ],
      "photo": "assets/photos/tsuwano-720.webp",
      "photoCredit": {
        "author": "Lombroso",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Aichi_Pref_r-374_Goyu.jpg",
        "title": "File:Aichi Pref r-374 Goyu.jpg"
      },
      "blurb": "An old-town house in Tsuwano, a short walk from the quiet lane beside the carp stream. The renovation renews the kitchen, bath and tatami while keeping the plaster walls, tiled roof, timber front and small garden.",
      "works": [
        "Kitchen and bath rebuilt",
        "Tatami and timber floors renewed",
        "Roof tiles repaired and plaster patched",
        "Insulation added under the roof"
      ],
      "short": "Tsuwano town house"
    },
    {
      "id": "chizu",
      "title": "Thatched mountain house on the old highway",
      "town": "Chizu",
      "pref": "Tottori",
      "price": 900000,
      "reno": 3900000,
      "size": 118,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 680,
      "structure": "Timber frame with steep thatched roof",
      "parking": "2 cars",
      "water": "Spring-fed well and mountain stream; septic tank",
      "heating": "Irori hearth and new heat pump",
      "access": "12 min to Chizu Station; 8 min to the old post-town centre",
      "ref": "HB-CH-41",
      "accessList": [
        "Chizu Station: 12 min by car",
        "Chizu town centre: 8 min by car",
        "Tottori city: about 50 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/chizu-720.webp",
      "photoCredit": {
        "author": "fitm",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kabuton1.jpg",
        "title": "File:Kabuton1.jpg"
      },
      "blurb": "A thatched mountain house on the old highway through Chizu. The renovation repairs the steep roof and renews the kitchen, bath and tatami while keeping the irori, dark timber frame and terraced garden below the road.",
      "works": [
        "Roof thatch repaired and ridge renewed",
        "Kitchen rebuilt with new sink and counter",
        "Bathroom replaced with a compact tub",
        "Tatami renewed in the main rooms"
      ],
      "short": "Chizu thatched house"
    },
    {
      "id": "takahashi",
      "title": "Tiled minka with a wide formal room",
      "town": "Takahashi",
      "pref": "Okayama",
      "price": 2100000,
      "reno": 2900000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "3 cars",
      "water": "Municipal water; septic tank",
      "heating": "Irori-style hearth and new heat pump",
      "access": "12 min to Bitchu-Takahashi Station; 20 min to Takahashi town centre",
      "ref": "HB-TA-42",
      "accessList": [
        "JR Bitchu-Takahashi Station: 12 min by car",
        "Takahashi town centre: 20 min by car",
        "Okayama city: about 55 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/takahashi-720.webp",
      "photoCredit": {
        "author": "Asanagi",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Itabashi_Historical_Museum_traditional_Japanese_house_2025-04-29.jpg",
        "title": "File:Itabashi Historical Museum traditional Japanese house 2025-04-29.jpg"
      },
      "blurb": "A tiled minka in the hills of Takahashi with a wide formal tatami room and a planted garden. The renovation adds a new kitchen and bath, renews the tatami and plaster, and keeps the fine timber frame and tiled roof.",
      "works": [
        "Kitchen and sink rebuilt",
        "Bathroom replaced with a new tub",
        "Tatami and plaster renewed",
        "Roof tiles checked and repaired"
      ],
      "short": "Takahashi minka"
    },
    {
      "id": "miyoshi",
      "title": "Mountain farmhouse with a thatched roof",
      "town": "Miyoshi",
      "pref": "Tokushima",
      "price": 1100000,
      "reno": 3500000,
      "size": 112,
      "rooms": 5,
      "year": 1926,
      "move": 3,
      "tour": true,
      "land": 920,
      "structure": "Single-story timber frame with thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth and new heat pump",
      "access": "20 min by car to Miyoshi city centre; 45 min to Awa-Ikeda Station",
      "ref": "HB-MI-43",
      "accessList": [
        "Miyoshi city centre: about 20 min by car",
        "JR Awa-Ikeda Station: about 45 min by car",
        "Local shop and clinic: within 12 min by car",
        "Rice terrace and valley path: on site"
      ],
      "photo": "assets/photos/miyoshi-720.webp",
      "photoCredit": {
        "author": "Davide Mauro",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Iyashinosato_village_02.jpg",
        "title": "File:Iyashinosato village 02.jpg"
      },
      "blurb": "A 1920s thatched farmhouse in the mountains of Miyoshi, with rice terraces and a garden below the valley. The renovation keeps the roof and irori hearth, adds insulation, renews the tatami and brings a compact kitchen and rebuilt bath.",
      "works": [
        "Roof thatch repaired and insulation added",
        "Kitchen and sink rebuilt",
        "Bathroom replaced with a new tub",
        "Tatami renewed in the living and guest rooms"
      ],
      "short": "Miyoshi farmhouse"
    },
    {
      "id": "mitoyo",
      "title": "Rural house with a red-maple garden",
      "town": "Mitoyo",
      "pref": "Kagawa",
      "price": 1800000,
      "reno": 3400000,
      "size": 118,
      "rooms": 5,
      "year": 1958,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Single-storey timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Heat pump and kerosene heater",
      "access": "20 min to Mitoyo city centre; 45 min to Takamatsu",
      "ref": "HB-MI-44",
      "accessList": [
        "JR station: about 15 min by car",
        "Mitoyo city office: about 20 min by car",
        "Takamatsu city: about 45 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/mitoyo-720.webp",
      "photoCredit": {
        "author": "lumoplank",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Minoh_-_Minoh6687.jpg",
        "title": "File:Minoh - Minoh6687.jpg"
      },
      "blurb": "A tiled rural house in Mitoyo with a red-maple garden and a deep veranda facing the courtyard. The renovation adds a new kitchen, bath and tatami while keeping the tiled roof, plaster walls and garden.",
      "works": [
        "Kitchen rebuilt with a new sink and counter",
        "Bathroom replaced",
        "Tatami renewed in three rooms",
        "Roof tiles and plaster repaired"
      ],
      "short": "Mitoyo garden house"
    },
    {
      "id": "seiyo",
      "title": "Thatched farmhouse with citrus trees",
      "town": "Seiyo",
      "pref": "Ehime",
      "price": 1000000,
      "reno": 3500000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Post-and-beam timber frame with thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Sunken irori hearth and wood stove",
      "access": "About 18 minutes by car from Uwa Station, in the hills of Seiyo.",
      "ref": "HB-SE-45",
      "accessList": [
        "JR Uwa Station: about 18 min by car",
        "Seiyo town centre: about 25 min by car",
        "Matsuyama city: about 80 min by car",
        "Shop and clinic: within 12 min by car"
      ],
      "photo": "assets/photos/seiyo-720.webp",
      "photoCredit": {
        "author": "Davide Mauro",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Iyashinosato_village_05.jpg",
        "title": "File:Iyashinosato village 05.jpg"
      },
      "blurb": "A thatched farmhouse in the hills of Seiyo, with citrus trees around the garden and a stone wall along the lane. The renovation repairs the roof, adds a new kitchen and bath and renews the tatami.",
      "works": [
        "Thatch roof repaired and ridge re-laid",
        "Kitchen rebuilt with a new sink and counter",
        "Bathroom replaced with a compact hinoki tub",
        "Tatami renewed in the living and guest rooms"
      ],
      "short": "Seiyo farmhouse"
    },
    {
      "id": "susaki",
      "title": "Merchant house on a quiet shopping lane",
      "town": "Susaki",
      "pref": "Kochi",
      "price": 1800000,
      "reno": 3200000,
      "size": 118,
      "rooms": 4,
      "year": 1934,
      "move": 3,
      "tour": true,
      "land": 340,
      "structure": "Two-story tiled timber townhouse",
      "parking": "1 car",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and floor heating",
      "access": "8 min by car to Susaki center; 12 min on foot to JR Susaki Station",
      "ref": "HB-SU-46",
      "accessList": [
        "Susaki city center: about 8 min by car",
        "JR Susaki Station: about 12 min on foot",
        "Kochi city: about 45 min by car",
        "Shop and clinic: within 5 min on foot"
      ],
      "photo": "assets/photos/susaki-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Kurayoshi_Utsubuki-Tamagawa03n4592.jpg",
        "title": "File:Kurayoshi Utsubuki-Tamagawa03n4592.jpg"
      },
      "blurb": "A tiled merchant house on a quiet shopping lane in Susaki, Kochi, with a small inner garden and dark timber shopfront. The renovation adds a new kitchen and bath, renews the tatami and keeps the old beams and front lattice.",
      "works": [
        "New kitchen and bath",
        "Tatami renewed throughout",
        "Lattice front and beams repaired",
        "Inner garden drainage rebuilt"
      ],
      "short": "Susaki town house"
    },
    {
      "id": "tomo",
      "title": "Port townhouse with thick plaster walls",
      "town": "Tomo",
      "pref": "Hiroshima",
      "price": 1800000,
      "reno": 3200000,
      "size": 112,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 260,
      "structure": "Two-storey timber townhouse with tiled roof",
      "parking": "None on site; lane parking nearby",
      "water": "Municipal water and sewer",
      "heating": "Heat pumps and underfloor heating",
      "access": "12 minutes on foot to Tomo-no-Ura Station; 25 minutes by car to Fukuyama city centre.",
      "ref": "HB-TO-47",
      "accessList": [
        "Tomo-no-Ura Station: 12 min on foot",
        "Tomo port and ferry: 6 min on foot",
        "Fukuyama city centre: about 25 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/tomo-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Kurayoshi_Utsubuki-Tamagawa05s4592.jpg",
        "title": "File:Kurayoshi Utsubuki-Tamagawa05s4592.jpg"
      },
      "blurb": "A two-storey port townhouse in Tomo with thick plaster walls and a tiled roof. The renovation adds a new kitchen and bath, renews the tatami and keeps the timber frame, lane frontage and upper room's view over the Seto Inland Sea.",
      "works": [
        "New kitchen with counter and sink",
        "Bathroom rebuilt with hinoki tub",
        "Tatami renewed in three rooms",
        "Insulation and glazing added"
      ],
      "short": "Tomo port house"
    },
    {
      "id": "hagi",
      "title": "Samurai-street house with a plaster wall",
      "town": "Hagi",
      "pref": "Yamaguchi",
      "price": 2300000,
      "reno": 2900000,
      "size": 124,
      "rooms": 5,
      "year": 1936,
      "move": 3,
      "tour": true,
      "land": 640,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and kerosene heater",
      "access": "10 min by car to Higashi-Hagi Station; 15 min to Hagi city centre",
      "ref": "HB-HA-48",
      "accessList": [
        "Higashi-Hagi Station: 10 min by car",
        "Hagi city centre: 15 min by car",
        "Hagi-Iwami Airport: about 60 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/hagi-720.webp",
      "photoCredit": {
        "author": "ja:User:Sanjo",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hamasaki_Hagi_01.JPG",
        "title": "File:Hamasaki Hagi 01.JPG"
      },
      "blurb": "A tiled house on a quiet samurai street in Hagi with a long plaster wall and a private walled garden. The renovation refreshes the kitchen, bath and tatami while keeping the old roof and timber frame intact.",
      "works": [
        "Kitchen rebuilt with new sink and counter",
        "Bathroom replaced with a hinoki tub",
        "Tatami renewed in the living and formal rooms",
        "Roof tiles checked and plaster wall repaired"
      ],
      "short": "Hagi street house"
    },
    {
      "id": "ukiha",
      "title": "Orchard farmhouse in the Chikugo hills",
      "town": "Ukiha",
      "pref": "Fukuoka",
      "price": 1800000,
      "reno": 3200000,
      "size": 118,
      "rooms": 5,
      "year": 1948,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "3 cars",
      "water": "Municipal water; septic tank",
      "heating": "Wood stove and new heat pump",
      "access": "12 min by car to Ukiha Station; 45 min to Hakata by limited express.",
      "ref": "HB-UK-49",
      "accessList": [
        "JR Ukiha Station: 12 min by car",
        "Hakata Station: about 45 min by limited express",
        "Fukuoka Airport: about 60 min by car",
        "Orchard, shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/ukiha-720.webp",
      "photoCredit": {
        "author": "Tomofumi Sato",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:%E8%A1%97%E9%81%93%E3%81%AE%E5%8F%A4%E6%B0%91%E5%AE%B6_An_old_farmer%27s_house_on_the_former_post_street_-_panoramio.jpg",
        "title": "File:街道の古民家 An old farmer's house on the former post street - panoramio.jpg"
      },
      "blurb": "A tiled farmhouse in the orchard hills of Ukiha, with a wide doma earth floor and timber frame. The renovation adds a new kitchen and bath, renews the tatami and keeps the irori-style hearth, garden and fruit trees.",
      "works": [
        "Kitchen rebuilt with new sink and counter",
        "Bathroom replaced with a cedar tub",
        "Tatami renewed in both rooms",
        "Roof tiles checked and repointed"
      ],
      "short": "Ukiha orchard house"
    },
    {
      "id": "takeo",
      "title": "Hot-spring townhouse with a timber front",
      "town": "Takeo",
      "pref": "Saga",
      "price": 1600000,
      "reno": 3200000,
      "size": 116,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 310,
      "structure": "Two-story timber machiya",
      "parking": "1 car",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and floor heating",
      "access": "12 min on foot to Takeo-Onsen Station; 5 min to the hot-spring street",
      "ref": "HB-TA-50",
      "accessList": [
        "Takeo-Onsen Station: 12 min on foot",
        "Takeo hot-spring street: 5 min on foot",
        "Takeo city centre: about 10 min by car",
        "Supermarket and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/takeo-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Kurayoshi_Utsubuki-Tamagawa20n4592.jpg",
        "title": "File:Kurayoshi Utsubuki-Tamagawa20n4592.jpg"
      },
      "blurb": "A two-story townhouse in Takeo with a dark timber front and a small garden off the lane. The renovation adds a modern kitchen and bath, renews the tatami and keeps the tiled roof, lattice and upstairs room.",
      "works": [
        "Kitchen rebuilt with new counter and sink",
        "Bathroom replaced with a hinoki tub",
        "Tatami renewed throughout the living room",
        "Insulation and new windows added"
      ],
      "short": "Takeo townhouse"
    },
    {
      "id": "unzen",
      "title": "Fishing-village house under the mountain",
      "town": "Unzen",
      "pref": "Nagasaki",
      "price": 2100000,
      "reno": 2800000,
      "size": 118,
      "rooms": 5,
      "year": 1948,
      "move": 3,
      "tour": true,
      "land": 430,
      "structure": "Two-story timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water and sewer",
      "heating": "Heat pumps",
      "access": "About 12 minutes by car to Unzen town centre and 35 minutes to Shimabara Station.",
      "ref": "HB-UN-51",
      "accessList": [
        "Unzen town centre: about 12 min by car",
        "Obama waterfront and fish market: about 6 min by car",
        "Shimabara Station: about 35 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/unzen-720.webp",
      "photoCredit": {
        "author": "isoyan",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Konoura_hirado_nagasaki_japan.JPG",
        "title": "File:Konoura hirado nagasaki japan.JPG"
      },
      "blurb": "A tile-roofed house in a fishing village below the Unzen mountains, with a sea-facing garden and a narrow lane at the door. The renovation refreshes the kitchen, bath and tatami while keeping the roof, timber frame and sea breeze.",
      "works": [
        "Kitchen and sink rebuilt",
        "Bath and hinoki tub replaced",
        "Tatami renewed in the living room and upstairs",
        "Roof tiles and eaves repaired"
      ],
      "short": "Unzen village house"
    },
    {
      "id": "aso",
      "title": "Thatched farmhouse on the Aso plateau",
      "town": "Aso",
      "pref": "Kumamoto",
      "price": 1900000,
      "reno": 3600000,
      "size": 124,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 860,
      "structure": "Single-story timber frame with a thick thatched roof",
      "parking": "3 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth and new heat pump",
      "access": "12 min by car to Aso town centre; 25 min to JR Aso Station.",
      "ref": "HB-AS-52",
      "accessList": [
        "Aso town centre: 12 min by car",
        "JR Aso Station: 25 min by car",
        "Aso Kumamoto Airport: 40 min by car",
        "Shop and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/aso-720.webp",
      "photoCredit": {
        "author": "Davide Mauro",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Iyashinosato_village_04.jpg",
        "title": "File:Iyashinosato village 04.jpg"
      },
      "blurb": "A 1920s thatched farmhouse on the Aso plateau, with open grass fields and stone walls around the garden. The renovation repairs the roof, adds a new kitchen and bath and renews the tatami while keeping the irori hearth.",
      "works": [
        "Thatched roof repaired",
        "New kitchen fitted",
        "Bathroom rebuilt",
        "Tatami renewed throughout"
      ],
      "short": "Aso thatched house"
    },
    {
      "id": "kitsuki",
      "title": "Castle-town house behind a timber fence",
      "town": "Kitsuki",
      "pref": "Oita",
      "price": 2200000,
      "reno": 2800000,
      "size": 116,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 430,
      "structure": "Single-story timber frame with tiled roof",
      "parking": "2 cars",
      "water": "Municipal water and sewer",
      "heating": "Heat pump and floor heating",
      "access": "12 min to Kitsuki Station; 25 min to Beppu",
      "ref": "HB-KI-53",
      "accessList": [
        "Kitsuki Station: 12 min by car",
        "Kitsuki castle-town centre: 6 min by car",
        "Beppu city centre: about 25 min by car",
        "Shop and clinic: within 8 min by car"
      ],
      "photo": "assets/photos/kitsuki-720.webp",
      "photoCredit": {
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Kurayoshi_Utsubuki-Tamagawa21nt3200.jpg",
        "title": "File:Kurayoshi Utsubuki-Tamagawa21nt3200.jpg"
      },
      "blurb": "A tiled samurai house on a quiet lane in Kitsuki, set behind a long timber fence and a raked gravel garden. The renovation keeps the plaster walls and dark beams, renews the tatami, and adds a new kitchen, bath and insulation for year-round comfort.",
      "works": [
        "Kitchen and bath rebuilt",
        "Tatami renewed in both rooms",
        "Roof tiles repaired and resealed",
        "Insulation added under the floors"
      ],
      "short": "Kitsuki castle house"
    },
    {
      "id": "takachiho",
      "title": "Mountain thatched house by the gorge",
      "town": "Takachiho",
      "pref": "Miyazaki",
      "price": 1800000,
      "reno": 2900000,
      "size": 118,
      "rooms": 5,
      "year": 1928,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Thatched timber farmhouse with a sunken hearth",
      "parking": "2 cars",
      "water": "Private well; municipal water available",
      "heating": "Irori hearth and new heat pump",
      "access": "About 20 minutes by car from Takachiho town centre; 50 minutes to Nobeoka.",
      "ref": "HB-TA-54",
      "accessList": [
        "Takachiho town centre: about 20 min by car",
        "Hinokage: about 30 min by car",
        "Nobeoka Station: about 55 min by car",
        "Miyazaki Airport: about 2 hr by car"
      ],
      "photo": "assets/photos/takachiho-720.webp",
      "photoCredit": {
        "author": "Davide Mauro",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Iyashinosato_village_03.jpg",
        "title": "File:Iyashinosato village 03.jpg"
      },
      "blurb": "A thatched mountain house near the Takachiho gorge in Miyazaki, built in the late 1920s. The renovation keeps the thick roof and sunken irori and adds insulation, new tatami, a compact kitchen and a rebuilt bath.",
      "works": [
        "Thatch roof repaired and re-ridged",
        "New tatami in the living and guest rooms",
        "Compact kitchen rebuilt with a new sink and counter",
        "Bathroom rebuilt with a cedar tub and new tile"
      ],
      "short": "Takachiho mountain house"
    },
    {
      "id": "isa",
      "title": "Mountain farmhouse above the Kagoshima basin",
      "town": "Isa",
      "pref": "Kagoshima",
      "price": 1000000,
      "reno": 3700000,
      "size": 118,
      "rooms": 5,
      "year": 1931,
      "move": 3,
      "tour": true,
      "land": 840,
      "structure": "Post-and-beam cedar frame with a thick thatched roof",
      "parking": "2 cars",
      "water": "Spring water supply; septic tank",
      "heating": "Irori hearth and new heat pump",
      "access": "About 40 min by car to Isa city centre; 45 min to JR Isa Station.",
      "ref": "HB-IS-55",
      "accessList": [
        "Isa city centre: about 40 min by car",
        "JR Isa Station: about 45 min by car",
        "Kagoshima city: about 75 min by car",
        "Shop and clinic: about 15 min by car"
      ],
      "photo": "assets/photos/isa-720.webp",
      "photoCredit": {
        "author": "fitm",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kabuton2.jpg",
        "title": "File:Kabuton2.jpg"
      },
      "blurb": "A mountain farmhouse in Isa above the Kagoshima basin, built in 1931 with a thick thatched roof and cedar frame. The renovation repairs the roof, renews the tatami and adds a new kitchen and bath while keeping the irori hearth and timber beams.",
      "works": [
        "Thatch roof repaired and re-laid",
        "New kitchen with local timber counters",
        "Bath rebuilt with a cedar soaking tub",
        "Tatami renewed in the main rooms"
      ],
      "short": "Isa farmhouse"
    },
    {
      "id": "motobu",
      "title": "Island house with a walled coral garden",
      "town": "Motobu",
      "pref": "Okinawa",
      "price": 1600000,
      "reno": 3300000,
      "size": 102,
      "rooms": 4,
      "year": 1968,
      "move": 3,
      "tour": true,
      "land": 520,
      "structure": "Single-story timber frame with Ryukyu tiled roof",
      "parking": "2 cars",
      "water": "Municipal water; septic tank",
      "heating": "Heat pumps and ceiling fans",
      "access": "15 min to Motobu town centre; 25 min to the aquarium coast",
      "ref": "HB-MO-56",
      "accessList": [
        "Motobu town centre: about 15 min by car",
        "Bise and Nakijin coast: within 20 min by car",
        "Okinawa Churaumi Aquarium: about 25 min by car",
        "Shops and clinic: within 10 min by car"
      ],
      "photo": "assets/photos/motobu-720.webp",
      "photoCredit": {
        "author": "Miyuki Meinaka",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Kanaya-machi_in_Takaoka.jpg",
        "title": "File:Kanaya-machi in Takaoka.jpg"
      },
      "blurb": "An island house in Motobu with a walled coral garden and a shady veranda. The renovation replaces the kitchen and bath, renews the floors and keeps the tiled roof, timber frame and coral garden wall.",
      "works": [
        "Kitchen replaced with a compact island layout",
        "Bathroom rebuilt with a tiled tub room",
        "Floors renewed through the living and dining rooms",
        "Roof tiles and veranda timber repaired"
      ],
      "short": "Motobu island house"
    }
  ],
  "steps": {
    "buyer": [
      {
        "t": "Consultation",
        "s": "Free, online",
        "fee": "Free",
        "what": [
          "Video call about your budget, location and plans",
          "We explain how buying a home in Japan works for foreigners"
        ],
        "who": "HomeBridge coordinator"
      },
      {
        "t": "Home shortlist",
        "s": "Listings and video viewing",
        "fee": "Included",
        "what": [
          "We shortlist vacant homes within your budget and region",
          "You get English listings, photos and a live video walkthrough"
        ],
        "who": "HomeBridge coordinator"
      },
      {
        "t": "True-Cost Report",
        "s": "Fixed quote before you commit",
        "fee": "¥50,000",
        "what": [
          "An architect inspects your chosen home",
          "You get a fixed renovation quote, plus checks on ownership, hazards and rebuilding limits"
        ],
        "who": "Licensed inspector and architect"
      },
      {
        "t": "Purchase",
        "s": "Contract and payment",
        "fee": "¥350,000",
        "what": [
          "Your coordinator translates and explains the contract papers",
          "We bring in the licensed agent, judicial scrivener and tax professional"
        ],
        "who": "Licensed agent and judicial scrivener"
      },
      {
        "t": "Move-in",
        "s": "About 3 months",
        "fee": "¥600,000",
        "what": [
          "We manage the build to the fixed quote",
          "The architect signs off, then we help set up utilities and local services"
        ],
        "who": "Licensed contractors and architect"
      }
    ],
    "owner": [
      {
        "t": "List for free",
        "s": "About five minutes",
        "fee": "Free",
        "what": [
          "Tell us where the home is and its condition",
          "Upload a few photos from your phone"
        ],
        "who": "You"
      },
      {
        "t": "Verification",
        "s": "Ownership and condition",
        "fee": "Free",
        "what": [
          "A coordinator and licensed local agent confirm ownership",
          "We list the repairs the home will need"
        ],
        "who": "HomeBridge and a licensed agent"
      },
      {
        "t": "Go live",
        "s": "English listing",
        "fee": "Free",
        "what": [
          "Your home goes live to foreign buyers in English",
          "We add photos and a short video walkthrough"
        ],
        "who": "HomeBridge coordinator"
      },
      {
        "t": "Buyer found",
        "s": "Inspection and quote",
        "fee": "Free",
        "what": [
          "A buyer pays for an inspection and a fixed quote",
          "Your coordinator explains the offer in Japanese"
        ],
        "who": "Buyer, inspector, licensed agent"
      },
      {
        "t": "Sale closes",
        "s": "Home sold",
        "fee": "Free",
        "what": [
          "The licensed agent and scrivener complete the sale",
          "The keys pass to the new owner and the house is off your hands"
        ],
        "who": "Licensed agent and judicial scrivener"
      }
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
const heartIcon = `<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.75h11v16.5L12 16.2l-5.5 4.05V3.75Z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="miter"/></svg>`;
const arrowIcon = `<svg class="ui-arrow" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"/></svg>`;
const closeIcon = `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square"/></svg>`;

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
  const action = on ? "Remove saved home" : "Save home";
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
  $('meta[name="theme-color"]')?.setAttribute("content", active === "dark" ? "#181815" : "#f3eee4");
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
  routeEl.innerHTML = steps.map((s, index) => `<button type="button" class="step" role="tab" id="step-tab-${index}" aria-selected="${index === state.step}" aria-controls="stepDetail" tabindex="${index === state.step ? "0" : "-1"}" data-i="${index}"><span class="n">${String(index + 1).padStart(2, "0")}</span><b>${esc(s.t)}</b><small>${esc(s.s)}</small></button>`).join("");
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
    detailEl.setAttribute("role", "tabpanel");
    detailEl.setAttribute("aria-labelledby", `step-tab-${state.step}`);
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
      <div class="detail-actions">${state.step > 0 ? '<button type="button" class="btn btn-ghost btn-small" data-go="-1">Back</button>' : ""}${state.step < steps.length - 1 ? `<button type="button" class="btn btn-primary btn-small" data-go="1">Next step ${arrowIcon}</button>` : `<a class="btn btn-primary btn-small" href="${state.side === "buyer" ? "#browse" : "#list"}">${state.side === "buyer" ? "Browse homes" : "List your home"} ${arrowIcon}</a>`}</div>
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
  const n = slides.length;
  const pos = raw * (n - 1);
  const seg = Math.min(Math.max(0, n - 2), Math.floor(pos));
  const frac = Math.min(1, Math.max(0, pos - seg));
  const u = frac <= 0.24 ? 0 : frac >= 0.76 ? 1 : (frac - 0.24) / 0.52;
  const eased = u * u * (3 - 2 * u);
  const moved = n > 1 ? (seg + eased) / (n - 1) : 0;
  track.style.transform = `translate3d(${(-moved * maxShift).toFixed(2)}px,0,0)`;
  stage.style.setProperty("--proof-p", moved.toFixed(4));
  const idx = Math.min(n - 1, Math.round(moved * (n - 1)));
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
function syncFilterDisclosure() {
  const f = state.filters;
  const count = (f.pref ? 1 : 0) + (Number(f.budget) < 7000000 ? 1 : 0) + (Number(f.rooms) > 0 ? 1 : 0) + (f.tourOnly ? 1 : 0);
  const label = $("#filterActiveCount");
  if (label) label.textContent = count ? `${count} applied` : "";
  const panel = $("#filterMore");
  if (!panel) return;
  if (count > 0) {
    panel.open = true;
    panel.dataset.auto = "1";
  } else if (panel.dataset.auto === "1") {
    panel.open = false;
    delete panel.dataset.auto;
  }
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
      <span class="listing-kicker listing-ref">${h.pending ? "Owner submission" : esc(h.ref || "HB")} <i aria-hidden="true">/</i> ${h.pending ? "Awaiting verification" : "Illustrative photo"}</span>
      <button class="listing-title-btn" type="button" data-open="${esc(h.id)}">${esc(h.title)}</button>
      <p class="listing-specs">${specs}</p>
      <div class="price-row"><div><span class="price-label">${h.pending ? "Owner listing" : "All-in total"}</span><strong class="price-value ${h.pending ? "muted" : ""}">${allIn}</strong></div><span class="move-chip">${h.pending ? "Move-in after verification" : `About ${esc(h.move)} months`}</span></div>
      <p class="price-break">${priceNote}</p>
      <div class="listing-actions"><button class="card-more" type="button" data-open="${esc(h.id)}">See full ${h.pending ? "listing" : "costs"} ${arrowIcon}</button><div class="listing-links">${h.pending ? "" : `<a class="design-link" href="${designHref(h)}" title="Customize ${esc(h.title)} in 3D">Customize house</a>`}${h.tour ? `<a class="tour-link" href="${tourHref(h)}"><i aria-hidden="true"></i> Open 3D tour</a>` : ""}</div></div>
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
  syncFilterDisclosure();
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
    const action = on ? "Remove saved home" : "Save home";
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", `${action}: ${home?.title || "home"}`);
    button.title = action;
    button.closest(".listing-card")?.classList.toggle("is-saved", on);
  });
  $$("[data-drawer-save]").forEach(button => {
    const on = saved.has(button.dataset.drawerSave);
    button.setAttribute("aria-pressed", String(on));
    button.innerHTML = `${heartIcon}<span>${on ? "Saved" : "Save"}</span>`;
  });
  renderSavedCount();
}
function renderSavedCount() {
  const count = $("#savedCount");
  if (count) count.textContent = String(saved.size);
  const savedBtn = $("#savedBtn");
  if (savedBtn) savedBtn.setAttribute("aria-label", `Open saved homes, ${saved.size} saved`);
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
  if (comparable >= 2) showToast(`${comparable} homes saved. Compare them side by side.`, "Compare", openShortlist);
  else if (saved.size === 1) showToast("Saved. Add one more home to compare.", "Open saved homes", openShortlist);
  else if (saved.size > 1) showToast(`${saved.size} homes saved. Add a verified home to compare.`, "Open saved homes", openShortlist);
  else showToast("Removed from saved homes.");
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
  return `<div class="shortlist-empty"><b>No saved homes yet.</b><p>Use Save on any home to keep it here. Save two verified homes to compare their totals side by side.</p><button class="btn btn-primary btn-small" type="button" data-shortlist-browse>Browse homes</button></div>`;
}
function renderShortlistBody() {
  const body = $("#shortlistBody");
  if (!body) return;
  const list = shortlistData();
  const comparable = list.filter(isComparable);
  let html = `<h2 id="shortlistTitle">Saved homes</h2><p class="shortlist-lede">${list.length ? "Homes you saved in this browser." : "Homes you save are kept in this browser."}</p>`;
  if (!list.length) {
    html += shortlistEmpty();
  } else if (comparable.length >= 2) {
    const lowest = Math.min(...comparable.map(totalOf));
    html += `<p class="compare-hint">Scroll the table sideways to see every home.</p><div class="compare-wrap"><table class="compare-table"><thead><tr><th>Home</th>${comparable.map(h => `<th><div class="compare-head">${thumbHTML(h)}<div><b>${esc(h.title)}</b><span>${esc(h.town)}, ${esc(h.pref)}</span></div></div></th>`).join("")}</tr></thead><tbody>
      <tr><th>All-in total</th>${comparable.map(h => `<td class="compare-total ${totalOf(h) === lowest ? "is-best" : ""}"><b>${yen(totalOf(h))}</b>${totalOf(h) === lowest ? '<span class="best-tag">Lowest</span>' : ""}</td>`).join("")}</tr>
      <tr><th>Extra over lowest</th>${comparable.map(h => `<td>${totalOf(h) === lowest ? "Lowest" : `+${yen(totalOf(h) - lowest)}`}</td>`).join("")}</tr>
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
      html += `<p class="shortlist-note">Still being verified</p>` + pendingList.map(h => `<div class="mini-listing" style="margin-top:8px">${thumbHTML(h)}<div class="mini-listing-info"><b>${esc(h.title)}</b><span>${esc(h.town)}, ${esc(h.pref)} · Pending verification</span></div><div class="mini-listing-actions"><button class="card-more" type="button" data-shortlist-view="${esc(h.id)}">View details</button><button class="remove-link" type="button" data-shortlist-remove="${esc(h.id)}">Remove</button></div></div>`).join("");
    }
  } else {
    html += list.map(h => `<div class="mini-listing">${thumbHTML(h)}<div class="mini-listing-info"><b>${esc(h.title)}</b><span>${esc(h.town)}, ${esc(h.pref)}${h.pending ? " · Pending verification" : ` · ${yen(totalOf(h))} all-in`}</span></div><div class="mini-listing-actions"><button class="card-more" type="button" data-shortlist-view="${esc(h.id)}">View details</button><button class="remove-link" type="button" data-shortlist-remove="${esc(h.id)}">Remove</button></div></div>`).join("");
    html += `<div class="shortlist-empty" style="margin-top:12px"><b>${comparable.length ? "Add one more home to compare." : "This home is still being verified."}</b><p>${comparable.length ? "Save one more verified home and the comparison table will appear here." : "It joins the comparison table once verification is complete."}</p><button class="btn btn-primary btn-small" type="button" data-shortlist-browse>Browse homes</button></div>`;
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
    result.innerHTML = `<div class="match-empty"><span class="match-kicker">No match yet</span><b>No home fits all three choices.</b><p>Raise the budget, choose fewer rooms or reset the choices.</p><button class="btn btn-primary btn-small" type="button" data-match-reset>Reset choices</button></div>`;
    return;
  }
  const reason = state.match.priority === "move" ? `Fastest move-in here: about ${home.move} months after closing` : state.match.priority === "tour" ? "Includes a 3D walkthrough" : `Lowest all-in total here: ${yen(totalOf(home))}`;
  result.innerHTML = `<div class="match-result-media">${imageHTML(home)}<span>Closest match</span></div><div class="match-result-body"><span class="match-kicker">${esc(home.pref)} · ${esc(home.town)}</span><h3>${esc(home.title)}</h3><p class="match-meta">${esc(home.size)} m² · ${esc(home.rooms)} rooms · built ${esc(home.year)}</p><p class="match-reason">${reason}</p><div class="match-price"><div><span>All-in total</span><b>${yen(totalOf(home))}</b></div><small>Move-in in about ${esc(home.move)} months</small></div><div class="match-actions"><button class="btn btn-primary btn-small" type="button" data-match-view="${esc(home.id)}">See full costs ${arrowIcon}</button>${home.tour ? `<a class="btn btn-ghost btn-small" href="${tourHref(home)}">Open 3D tour</a>` : ""}</div></div>`;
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
function renderDrawer(h, fromShortlist = false) {
  const pending = Boolean(h.pending);
  const total = pending ? 0 : totalOf(h);
  const fees = F.assessment + F.coordination + F.renovation;
  const fact = (value, fallback = "To be confirmed") => esc(value || fallback);
  const ref = pending ? (h.ref ? `Ref ${esc(h.ref)}` : "Reference assigned after review") : `${esc(h.ref || "HB")} · Checked December 2026`;
  const ownerNotes = pending ? `<div class="detail-section owner-notes">
      <h3>Owner notes</h3>
      <dl class="facts-grid">
        <div><dt>Submission reference</dt><dd>${esc(h.ref || "Assigned after review")}</dd></div>
        <div><dt>Empty since</dt><dd>${esc(h.empty || "Not provided")}</dd></div>
        <div><dt>Reported condition</dt><dd>${Array.isArray(h.conditions) && h.conditions.length ? esc(h.conditions.join(", ")) : "None reported"}</dd></div>
        <div><dt>Verification</dt><dd>Ownership and condition check pending</dd></div>
      </dl>
      ${h.photos && h.photos[0] ? `<figure class="owner-photo"><img src="${esc(h.photos[0])}" alt="Photo supplied by owner" loading="lazy" decoding="async"><figcaption>Photo supplied by owner</figcaption></figure>` : `<p class="muted small owner-no-photo">No owner photos supplied.</p>`}
    </div>` : "";
  const costMarkup = pending
    ? `<div class="detail-section cost-pending"><h3>Awaiting verification</h3><p class="muted small">This owner listing is waiting for ownership and condition checks. It will get a True-Cost Report before a buyer can proceed.</p></div>`
    : `<div class="detail-section cost-card"><div class="cost-total"><span>All-in total</span><b>${yen(total)}</b></div><table class="cost-table"><tbody><tr><td>Purchase price</td><td>${yen(h.price)}</td></tr><tr><td>Fixed renovation quote</td><td>${yen(h.reno)}</td></tr><tr class="cost-group"><td>HomeBridge fees</td><td>${yen(fees)}</td></tr><tr class="cost-sub"><td>True-Cost Assessment</td><td>${yen(F.assessment)}</td></tr><tr class="cost-sub"><td>Purchase coordination</td><td>${yen(F.coordination)}</td></tr><tr class="cost-sub"><td>Renovation management</td><td>${yen(F.renovation)}</td></tr><tr class="total"><td>All-in total</td><td>${yen(total)}</td></tr></tbody></table><button class="cost-report-link" type="button" data-book data-book-home="${esc(h.id)}" data-book-intent="assessment">Request the True-Cost Report · ¥50,000</button></div>`;
  const actions = `<div class="drawer-actions">
      ${pending ? "" : `<button class="btn btn-primary" type="button" data-book data-book-home="${esc(h.id)}" data-book-intent="viewing">Book a video viewing</button><button class="btn btn-ghost" type="button" data-book data-book-home="${esc(h.id)}" data-book-intent="question">Ask about this home</button><a class="btn btn-ghost drawer-design-link" href="${designHref(h)}">Customize this house</a>`}
      <button class="${pending ? "btn btn-primary" : "btn btn-ghost"} drawer-save" type="button" data-drawer-save="${esc(h.id)}" aria-pressed="${saved.has(h.id)}">${heartIcon}<span>${saved.has(h.id) ? "Saved" : "Save"}</span></button>
    </div>${pending ? "" : '<p class="drawer-response">No obligation. In the live service, a bilingual coordinator replies within one business day (Mon–Fri, JST).</p>'}`;
  const target = pending ? 5000000 : total;
  const similar = DATA.listings
    .filter(item => item.id !== h.id)
    .sort((a, b) => Math.abs(totalOf(a) - target) - Math.abs(totalOf(b) - target))
    .slice(0, 2);
  const similarMarkup = similar.length ? `<div class="detail-section"><h3>Similar homes</h3><div class="similar-list">${similar.map(item => `<button class="similar-card" type="button" data-open-home="${esc(item.id)}">${thumbHTML(item)}<span class="similar-info"><small>${esc(item.town)}, ${esc(item.pref)}</small><b>${esc(item.title)}</b><em>${esc(yenShort(totalOf(item)))} all-in · ${esc(item.size)} m²</em></span></button>`).join("")}</div></div>` : "";
  return `<div class="drawer-hero">
      ${imageHTML(h)}
      <div class="drawer-hero-top">
        <span class="drawer-kind">${pending ? "Owner listing" : "Verified sample"}</span>
        <button class="drawer-close" type="button" data-close-detail aria-label="Close details">${closeIcon}</button>
      </div>
      ${h.tour ? `<a class="drawer-tour-link" href="${tourHref(h)}">Take the 3D tour ${arrowIcon}</a>` : ""}
    </div>
    <div class="drawer-content">
      ${fromShortlist ? `<button class="text-btn drawer-back" type="button" data-back-shortlist>Back to shortlist</button>` : ""}
      <div class="detail-kicker">${pending ? "Awaiting verification" : h.tour ? "3D walkthrough · Fixed renovation quote" : "Fixed renovation quote"}</div>
      <h2 id="drawerTitle">${esc(h.title)}</h2>
      <p class="drawer-location">${esc(h.town)}, ${esc(h.pref)}</p>
      <div class="drawer-specs"><div><b>${esc(h.size)}</b><span>m² floor area</span></div><div><b>${esc(h.rooms)}</b><span>rooms</span></div><div><b>${esc(h.year)}</b><span>year built</span></div><div><b>${pending ? "Not set" : `~${esc(h.move)}`}</b><span>${pending ? "move-in after verification" : "months to move in"}</span></div></div>
      <p class="drawer-blurb">${esc(h.blurb || "Sent by the owner. A coordinator checks ownership and condition before this listing goes live.")}</p>
      ${actions}
      ${ownerNotes}
      ${h.works ? `<div class="detail-section"><h3>What the renovation covers</h3><ul class="works-list">${h.works.map(item => `<li>${esc(item)}</li>`).join("")}</ul></div>` : ""}
      ${costMarkup}
      <div class="detail-section">
        <h3>Home details</h3>
        <dl class="facts-grid">
          <div><dt>Land area</dt><dd>${h.land ? `${num(h.land)} m²` : (pending ? "Not provided" : "To be confirmed")}</dd></div>
          <div><dt>Structure</dt><dd>${fact(h.structure)}</dd></div>
          <div><dt>Parking</dt><dd>${fact(h.parking)}</dd></div>
          <div><dt>Water &amp; waste</dt><dd>${fact(h.water)}</dd></div>
          <div><dt>Heating</dt><dd>${fact(h.heating)}</dd></div>
          <div><dt>Access</dt><dd>${fact(h.access)}</dd></div>
          <div><dt>Furniture</dt><dd>${pending ? "Not provided" : fact(h.furniture, "Not included; can be quoted separately")}</dd></div>
          <div><dt>Listing reference</dt><dd>${esc(ref)}</dd></div>
        </dl>
      </div>
      ${Array.isArray(h.accessList) && h.accessList.length ? `<div class="detail-section"><h3>Getting around</h3><ul class="access-list">${h.accessList.map(item => `<li>${esc(item)}</li>`).join("")}</ul></div>` : ""}
      ${pending ? "" : `<div class="coordinator-card"><span class="coordinator-mark" aria-hidden="true">HB</span><div><h3>Your coordinator</h3><p>Your coordinator knows this home and answers questions in English. They arrange the video viewing and explain each document before you commit.</p></div></div>`}
      <div class="detail-section">
        <h3>Common questions</h3>
        <div class="drawer-faq">
          <details><summary>Can I buy this home from outside Japan?</summary><div class="faq-answer"><p>Yes. Start with a free video call. Your coordinator arranges the inspection, quote and contract through licensed local professionals, and explains every document in English. Remote signing needs a notarized power of attorney; your coordinator confirms what your country requires before you commit.</p></div></details>
          <details><summary>What is not included in the all-in total?</summary><div class="faq-answer"><p>Taxes, registration and the licensed agent's commission are not in the figure above, and furniture is not included. These costs are confirmed in the True-Cost Report before you sign the purchase contract.</p></div></details>
          <details><summary>How long does the renovation take?</summary><div class="faq-answer"><p>${pending ? "The schedule is set after verification." : `About ${esc(h.move)} months after closing is the typical schedule for this home. The scope is fixed before contract, and any change after work starts is quoted and agreed in writing first.`}</p></div></details>
        </div>
      </div>
      ${similarMarkup}
      <p class="drawer-provenance">${pending ? `Owner listing${h.ref ? ` · Sample reference ${esc(h.ref)}` : ""} · Awaiting verification. ${h.photos && h.photos.length ? "Photo supplied by the owner." : "No owner photos supplied."} Figures are sample data, not an offer.` : `Sample listing · Ref ${esc(h.ref || "HB")} · Checked December 2026. Photos are illustrative and costs are sample figures, not an offer. Taxes, registration and the licensed agent's commission are confirmed in the True-Cost Report. Travel times are sample details.`}</p>
    </div>`;
}
function openDrawer(id) {
  const home = allListings().find(h => h.id === id);
  if (!home) return;
  const modal = $("#detailModal");
  const drawer = $("#drawer");
  const shortlistOpen = !$("#shortlistModal").hidden;
  const keepFocus = !modal.hidden && !shortlistOpen;
  const fromShortlist = shortlistOpen || (keepFocus && drawer.dataset.fromShortlist === "1");
  const returnFocus = shortlistOpen ? $("#savedBtn") : document.activeElement;
  if (shortlistOpen) closeShortlist(false);
  hideToast();
  if (!keepFocus) state.lastFocus = returnFocus;
  drawer.dataset.fromShortlist = fromShortlist ? "1" : "";
  drawer.innerHTML = renderDrawer(home, fromShortlist);
  modal.hidden = false;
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
    if (e.target.closest("[data-back-shortlist]")) { closeDrawer(); openShortlist(); return; }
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
  call: { label: "Free 30-minute call", title: "Book a free call", lede: "Pick a time for a 30-minute video call in English or Japanese. We will confirm by email.", submit: "Request a call" },
  viewing: { label: "Video viewing of this home", title: "Book a video viewing", lede: "A live video walkthrough of this home. Ask questions as we go.", submit: "Request a viewing" },
  question: { label: "Question about a home", title: "Ask about this home", lede: "Write your question below. In the live service, a coordinator replies by email.", submit: "Send question" },
  assessment: { label: "Request the True-Cost Report (¥50,000)", title: "Request the True-Cost Report", lede: "An architect inspects the home and sends a fixed renovation quote, an ownership check and a list of known costs. Fee: ¥50,000.", submit: "Request the assessment" }
};
function bookMeta(intent) { return BOOK_INTENTS[intent] || BOOK_INTENTS.call; }
function bookHomeCard(home) {
  if (!home) return "";
  return `<div class="book-home">${thumbHTML(home)}<div><small>${home.pending ? "Owner listing" : "Verified sample"}</small><b>${esc(home.title)}</b><span>${esc(home.town)}, ${esc(home.pref)}${home.pending ? " · Pending verification" : ` · ${yen(totalOf(home))} all-in`}</span></div></div>`;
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
      <div class="field"><label for="bkIntent">Reason for getting in touch</label><select id="bkIntent" name="intent">${intentKeys.map(key => `<option value="${key}" ${key === safeIntent ? "selected" : ""}>${esc(BOOK_INTENTS[key].label)}</option>`).join("")}</select></div>
      <div class="book-grid">
        <div class="field"><label for="bkName">Your name</label><input id="bkName" name="name" autocomplete="name" placeholder="Jordan Lee" aria-describedby="bkNameErr"><span class="field-error" id="bkNameErr"></span></div>
        <div class="field"><label for="bkEmail">Email</label><input id="bkEmail" name="email" type="email" inputmode="email" autocomplete="email" spellcheck="false" placeholder="you@example.com" aria-describedby="bkEmailErr"><span class="field-error" id="bkEmailErr"></span></div>
      </div>
      <div class="book-grid">
        <div class="field"><label for="bkCountry">Country or time zone <span class="optional">(optional)</span></label><input id="bkCountry" name="country" autocomplete="country-name" placeholder="United Kingdom · GMT"></div>
        <div class="field"><label for="bkTime">Best time to talk</label><select id="bkTime" name="time"><option>Any weekday (JST)</option><option>Weekday morning (JST)</option><option>Weekday afternoon (JST)</option><option>Weekday evening (JST)</option><option>Weekend (JST)</option><option>I'm flexible</option></select></div>
      </div>
      <div class="field"><label for="bkMsg">Anything else we should know? <span class="optional">(optional)</span></label><textarea id="bkMsg" name="message" rows="3" placeholder="Your budget, timing or questions"></textarea></div>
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
    if (!name) { nameErr.textContent = "Enter your name."; nameEl.setAttribute("aria-invalid", "true"); firstBad = nameEl; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailErr.textContent = "Enter an email address, like you@example.com."; emailEl.setAttribute("aria-invalid", "true"); firstBad = firstBad || emailEl; }
    if (firstBad) { firstBad.focus(); return; }
    const metaNow = bookMeta($("#bkIntent").value);
    const time = $("#bkTime").value;
    const country = $("#bkCountry").value.trim();
    const message = $("#bkMsg").value.trim();
    $("#bookBody").innerHTML = `<div class="book-success" role="status">
      <p class="book-kicker">Demo only. Nothing was sent.</p>
      <h2 id="bookTitle">This is what your request would look like.</h2>
      <p class="book-success-lede" id="bookLede">In the live service, a coordinator would reply within one business day (Mon–Fri, JST) to confirm a time.</p>
      <dl class="book-summary">
        <div><dt>Request</dt><dd>${esc(metaNow.label)}</dd></div>
        ${home ? `<div><dt>Home</dt><dd>${esc(home.title)} · ${esc(home.town)}, ${esc(home.pref)}</dd></div>` : ""}
        <div><dt>Name</dt><dd>${esc(name)}</dd></div>
        <div><dt>Email</dt><dd>${esc(email)}</dd></div>
        <div><dt>Best time</dt><dd>${esc(time)}</dd></div>
        ${country ? `<div><dt>Country / time zone</dt><dd>${esc(country)}</dd></div>` : ""}
        ${message ? `<div><dt>Message</dt><dd>${esc(message)}</dd></div>` : ""}
      </dl>
      <div class="book-success-actions">
        <button class="btn btn-primary" type="button" data-close-book>Close</button>
        ${home ? `<button class="text-btn" type="button" data-book data-book-home="${esc(home.id)}" data-book-intent="question">Ask about this home</button>` : ""}
      </div>
      <p class="book-demo-note"><b>Demo only.</b> This summary is on screen only. It disappears when you close the window.</p>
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
const formTitles = ["Where is the home?","About the home","Add photos","Check your listing"];
function loadOwnerListings() {
  saveOwnerListings();
}
function saveOwnerListings() {
  writeStored(KEYS.owner, ownerListings.map(({ photos, ...rest }) => rest));
}
function showFormPage() {
  $$("#ownerForm .form-page").forEach(page => { page.hidden = Number(page.dataset.page) !== state.page; });
  $("#formProgressBar").style.width = `${((state.page + 1) / 4) * 100}%`;
  $("#formCount").textContent = `Step ${state.page + 1} of 4`;
  $("#formTitle").textContent = formTitles[state.page];
  $$("#formSteps li").forEach((item, index) => { item.classList.toggle("is-on", index <= state.page); item.classList.toggle("is-current", index === state.page); });
  $("#formBack").style.visibility = state.page ? "visible" : "hidden";
  $("#formNext").textContent = state.page === 3 ? "Save listing for review" : "Continue";
  $("#formError").textContent = "";
  if (state.page === 3) renderReview();
  hbEmit("hb:formpage", { page: state.page });
}
function renderReview() {
  const conditions = $$("#oCond input:checked").map(input => input.value);
  const price = $("#oPrice").value;
  const empty = $("#oEmpty").value.trim();
  $("#review").innerHTML = `<div class="review-card"><span class="form-kicker">Check before saving</span><h3>${esc($("#oTitle").value || "Title not provided")}</h3><p class="review-meta">${esc($("#oTown").value)}, ${esc($("#oPref").value)} · ${esc($("#oSize").value || "Not provided")} m² · ${esc($("#oRooms").value || "Not provided")} rooms · built ${esc($("#oYear").value || "Not provided")}</p><p class="review-price">${price ? yen(Number(price)) : "Price not provided"}</p><p class="review-list">Owner-reported condition: ${conditions.length ? esc(conditions.join(", ")) : "None reported"}<br>Empty since: ${esc(empty || "Not provided")}<br>${state.photos.length} photo${state.photos.length === 1 ? "" : "s"} added (not saved after reload).</p></div><p class="drawer-note">Listing is free. Before buyers see it, a coordinator and a licensed local agent would confirm ownership and condition.</p>`;
}
function validateForm() {
  if (state.page === 0 && (!$("#oName").value.trim() || !$("#oTown").value.trim())) return "Enter your name and the town or village.";
  if (state.page === 1 && (!$("#oTitle").value.trim() || !(Number($("#oRooms").value) > 0) || !(Number($("#oSize").value) > 0))) return "Add a title, the number of rooms and the floor area.";
  return "";
}
function submitListing() {
  const conditions = $$("#oCond input:checked").map(input => input.value);
  const ref = "OWN-" + Date.now().toString(36).toUpperCase().slice(-5);
  const home = {
    id: "owner-" + Date.now(),
    ref,
    title: $("#oTitle").value.trim() || "Title not provided",
    town: $("#oTown").value.trim(),
    pref: $("#oPref").value,
    price: Number($("#oPrice").value) || 0,
    reno: 0,
    size: Number($("#oSize").value) || 0,
    rooms: Number($("#oRooms").value) || 0,
    year: $("#oYear").value.trim() || "Not provided",
    empty: $("#oEmpty").value.trim() || "",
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
  $("#formTitle").textContent = "Listing saved for review";
  $("#formSuccess").innerHTML = `<div class="form-success-head"><span class="form-kicker">Saved in this browser</span><h2>Listing saved for review.</h2></div><p>Reference <b>${esc(ref)}</b>. It appears in Homes for sale as “Pending verification.” Before buyers could see it, a coordinator would confirm ownership and check the home's condition.</p><p class="drawer-note">Demo only. Nothing was sent. The listing text is saved in this browser; photos stay only until you reload.</p><a class="btn btn-primary" href="#browse">View it in Homes for sale ${arrowIcon}</a><button class="text-btn" type="button" data-reset-owner>List another home</button>`;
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
  $("#thumbs").innerHTML = state.photos.map((url, index) => `<div class="thumb"><img src="${url}" alt="Uploaded photo ${index + 1}"><button type="button" data-remove-photo="${index}" aria-label="Remove photo ${index + 1}">${closeIcon}</button></div>`).join("");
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
    $("#thumbs").innerHTML = state.photos.map((url, index) => `<div class="thumb"><img src="${url}" alt="Uploaded photo ${index + 1}"><button type="button" data-remove-photo="${index}" aria-label="Remove photo ${index + 1}">${closeIcon}</button></div>`).join("");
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
const HB_SELECT_CHEVRON = '<svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"/></svg>';
const HB_SELECT_CHECK = '<svg class="hb-check" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.2 11.7 13 4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"/></svg>';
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
    else if (key === "Escape") { e.preventDefault(); e.stopPropagation(); closeCustomSelect(wrap, true); }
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
    if (e.key === "Escape" && openSelectWrap) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeCustomSelect(openSelectWrap, true);
    }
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
