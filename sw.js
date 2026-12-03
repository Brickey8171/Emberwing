// Emberwing service worker: cache the game for instant starts and offline play.
// Bump VERSION whenever you upload changed files, so players get the new version.
const VERSION='emberwing-v47';
const CORE=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "icons/apple-touch-icon.png",
 "icons/favicon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/maskable-192.png",
 "icons/maskable-512.png",
 "favicon.ico",
 "assets/tut_hand2.webp",
 "assets/tut_ring2.webp",
 "assets/trophy2.webp",
 "assets/star_on2.webp",
 "assets/star_off2.webp",
 "assets/bg_aurora_night.webp",
 "assets/bg_canyon_day.webp",
 "assets/bg_canyon_night.webp",
 "assets/bg_frost_day.webp",
 "assets/bg_meadow_day.webp",
 "assets/bg_meadow_night.webp",
 "assets/dragon_dusk.webp",
 "assets/dragon_ember.webp",
 "assets/dragon_frost.webp",
 "assets/dragon_gold.webp",
 "assets/dragon_moss.webp",
 "assets/gem.webp",
 "assets/ground_soil.webp",
 "assets/ground_top.webp",
 "assets/nl_ground_soil3.webp",
 "assets/logo_nl.webp",
 "assets/nl_flag.webp",
 "assets/nldragon2_moss.webp",
 "assets/nldragon2_ember.webp",
 "assets/nldragon2_frost.webp",
 "assets/nldragon2_dusk.webp",
 "assets/nldragon2_gold.webp",
 "assets/sunlight_frame.webp",
 "assets/sunlight_fill.webp",
 "assets/sunlight_cursor.webp",
 "assets/nl_ground_top2.webp",
 "assets/icon_sun.webp",
 "assets/logo.webp",
 "assets/logo_v2.webp",
 "assets/moon.webp",
 "assets/potion.webp",
 "assets/sparkle.webp",
 "assets/sun.webp",
 "assets/upgrade_dive.webp",
 "assets/upgrade_fire.webp",
 "assets/upgrade_magnet.webp",
 "assets/upgrade_sun.webp",
 "assets/upgrade_wings.webp",
 "assets/wind.webp"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  // background videos stream straight from the network (range requests); the game falls back to still images offline
  if(url.pathname.endsWith('.mp4'))return;
  // the page itself: network first so updates arrive, cache when offline
  if(req.mode==='navigate'){e.respondWith(fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{const copy=r.clone();caches.open(VERSION).then(c=>c.put('index.html',copy));return r}).catch(()=>caches.match('index.html')));return}
  // everything else (same-origin files and Google Fonts): cache first, then network, and remember it
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok&&(url.origin===location.origin||url.hostname.endsWith('gstatic.com')||url.hostname.endsWith('googleapis.com'))){const copy=r.clone();caches.open(VERSION).then(c=>c.put(req,copy))}return r})))});
