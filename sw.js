/* KCD2 Türkçe Kontrol Rehberi — çevrimdışı önbellek */
const VER = '3.2.55';
const CORE = `kcd2-core-${VER}`;
const DATA = `kcd2-data-${VER}`;
const ASSETS = `kcd2-assets-${VER}`;
const CORE_URLS = [
  './', './index.html', './sw.js',
  'data/quests.json', 'data/achievements.json', 'data/recipes_books.json',
  'data/poi_122.json', 'data/treasures.json', 'data/treasure_maps.json', 'data/treasure_chests.json',
];

// İlk ekran ve ana görünümlerde kullanılan 116 WebP ikon (213 KB): tekrar ziyarette 0 ikon gecikmesi
const ICON_PRE = [
  "icons/buffs/alcoholism_icon.webp",
  "icons/buffs/bleeding_icon.webp",
  "icons/buffs/deadly_poison_icon.webp",
  "icons/buffs/replaceme_icon.webp",
  "icons/buffs/sex_time_well_spent_icon.webp",
  "icons/buffs/vezniNaTroskach_afterTorture_icon.webp",
  "icons/items/artefakt_shortswordBavor_broken_icon.webp",
  "icons/items/artefakt_shortswordBavor_reforged_icon.webp",
  "icons/items/axeBattle01_icon.webp",
  "icons/items/axeBattle02_icon.webp",
  "icons/items/axeBattle03_icon.webp",
  "icons/items/axeBattle04_icon.webp",
  "icons/items/axeCalvaria_icon.webp",
  "icons/items/axeCuman_icon.webp",
  "icons/items/axeFancy_icon.webp",
  "icons/items/axeWork01_icon.webp",
  "icons/items/axeWork02_icon.webp",
  "icons/items/bane_poison_icon.webp",
  "icons/items/bsmt_copper_icon.webp",
  "icons/items/bsmt_hardware_icon.webp",
  "icons/items/bsmt_ironBad_icon.webp",
  "icons/items/bsmt_ironGood_icon.webp",
  "icons/items/bsmt_pommelCoin_icon.webp",
  "icons/items/bsmt_redGold_icon.webp",
  "icons/items/bsmt_sharkSkin_icon.webp",
  "icons/items/bsmt_steelBad_icon.webp",
  "icons/items/bsmt_steelGood_icon.webp",
  "icons/items/bsmt_steelNormal_icon.webp",
  "icons/items/bsmt_steelSpecial_icon.webp",
  "icons/items/bsmt_tinkal_icon.webp",
  "icons/items/bsmt_woodExotic_icon.webp",
  "icons/items/dlc2_brokenIronRod_icon.webp",
  "icons/items/dlc2_transmise_repairIronRod_icon.webp",
  "icons/items/herb_belladona_icon.webp",
  "icons/items/herb_chamomile_icon.webp",
  "icons/items/herb_comfrey_icon.webp",
  "icons/items/herb_dandelion_icon.webp",
  "icons/items/herb_elderberry_icon.webp",
  "icons/items/herb_eyewort_icon.webp",
  "icons/items/herb_feverfew_icon.webp",
  "icons/items/herb_ginger_icon.webp",
  "icons/items/herb_hypericum_icon.webp",
  "icons/items/herb_marigold_icon.webp",
  "icons/items/herb_mint_icon.webp",
  "icons/items/herb_nightshade_icon.webp",
  "icons/items/herb_paris_icon.webp",
  "icons/items/herb_poppy_icon.webp",
  "icons/items/herb_salvia_icon.webp",
  "icons/items/herb_thistle_icon.webp",
  "icons/items/herb_urticaria_icon.webp",
  "icons/items/herb_valerian_icon.webp",
  "icons/items/herb_wormwood_icon.webp",
  "icons/items/hooch_icon.webp",
  "icons/items/horseshoeFarmer_icon.webp",
  "icons/items/horseshoeMilitary_icon.webp",
  "icons/items/horseshoeNoble_icon.webp",
  "icons/items/horseshoeNomad_icon.webp",
  "icons/items/horseshoeRacing_icon.webp",
  "icons/items/horseshoe_icon.webp",
  "icons/items/huntingSwordBasic_icon.webp",
  "icons/items/huntingSwordFalchion_icon.webp",
  "icons/items/huntingSwordMussle_icon.webp",
  "icons/items/huntingSwordSashka_icon.webp",
  "icons/items/huntingSwordSword_icon.webp",
  "icons/items/kovaniAsiDoVezi_commemorativeCoin_icon.webp",
  "icons/items/kovaniAsiDoVezi_holyNail_icon.webp",
  "icons/items/kovaniKatuvSleh_fakeGamblerNoose_icon.webp",
  "icons/items/kovaniKatuvSleh_longSwordExecutioner_icon.webp",
  "icons/items/paralysis_poison_icon.webp",
  "icons/items/perfume_longWeak_icon.webp",
  "icons/items/perfume_shortStrong_icon.webp",
  "icons/items/potion_aesop_icon.webp",
  "icons/items/potion_antidote_icon.webp",
  "icons/items/potion_aquaVitalis_icon.webp",
  "icons/items/potion_artemisia_icon.webp",
  "icons/items/potion_bard_icon.webp",
  "icons/items/potion_bowmans_Brew_icon.webp",
  "icons/items/potion_camomile_decoction_icon.webp",
  "icons/items/potion_embrocation_icon.webp",
  "icons/items/potion_feverTonic_icon.webp",
  "icons/items/potion_hair_o_dog_icon.webp",
  "icons/items/potion_insomnia_icon.webp",
  "icons/items/potion_marigold_icon.webp",
  "icons/items/potion_nighthawk_icon.webp",
  "icons/items/potion_padfoot_icon.webp",
  "icons/items/potion_painkiller_icon.webp",
  "icons/items/potion_respec_icon.webp",
  "icons/items/potion_saviourSchnapps_icon.webp",
  "icons/items/potion_stamina_icon.webp",
  "icons/items/shot_ball_icon.webp",
  "icons/items/skillbook_alchemy_icon.webp",
  "icons/items/skillbook_craftsmanship_icon.webp",
  "icons/items/skillbook_heavyWeapons_icon.webp",
  "icons/items/skillbook_horseriding_icon.webp",
  "icons/items/skillbook_marksmanship_icon.webp",
  "icons/items/skillbook_polearms_icon.webp",
  "icons/items/skillbook_scholarship_icon.webp",
  "icons/items/skillbook_swords_icon.webp",
  "icons/items/skillbook_thievery_icon.webp",
  "icons/items/skillbook_unarmed_icon.webp",
  "icons/items/skin_hare_icon.webp",
  "icons/items/sleeping_poison_icon.webp",
  "icons/items/special_attire_icon.webp",
  "icons/items/special_bezoar_icon.webp",
  "icons/items/special_charcoal_icon.webp",
  "icons/items/special_cobweb_icon.webp",
  "icons/items/special_mushroomAmanita_icon.webp",
  "icons/items/special_saltpeter_icon.webp",
  "icons/items/special_sulfur_icon.webp",
  "icons/items/special_teethBoar_icon.webp",
  "icons/map/checkpoint_icon.webp",
  "icons/map/generalPoi_icon.webp",
  "icons/map/quest_activity_blue_icon.webp",
  "icons/map/quest_main_red_icon.webp",
  "icons/map/quest_side_blue_icon.webp",
  "icons/map/quest_side_red_icon.webp"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(CORE_URLS.concat(ICON_PRE))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => ![CORE, DATA, ASSETS].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const trim = async (cacheName, max = 1800) => {
  const c = await caches.open(cacheName);
  const keys = await c.keys();
  if (keys.length > max) await Promise.all(keys.slice(0, keys.length - max).map(k => c.delete(k)));
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  const scope = self.registration.scope || self.location.href;
  const basePath = new URL('.', scope).pathname;
  if (!u.pathname.startsWith(basePath)) return;
  const path = u.pathname.slice(basePath.length);
  // ?v= / ?cb= yalnızca ağ tazeliği içindir; önbellek anahtarında yoksayılır → precache ile birebir eşleşir
  const cacheKey = new Request(path, { method: 'GET' });

  // Sayfa: ağ öncelikli, çevrimdışında önbellek
  if (path === '' || path === 'index.html') {
    e.respondWith(
      fetch(req).then(r => {
        if (r.ok) caches.open(CORE).then(c => c.put(cacheKey, r.clone()));
        return r;
      }).catch(() => caches.match(cacheKey).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Görev verisi: ağ öncelikli (yeni sürüm ilk açılışta eski önbelleği göstermesin)
  if (path === 'data/quests.json') {
    e.respondWith(
      fetch(req).then(r => {
        if (r.ok) caches.open(DATA).then(c => c.put(cacheKey, r.clone()));
        return r;
      }).catch(() => caches.match(cacheKey))
    );
    return;
  }

  // Diğer JSON: eski-önbellekle hemen yanıt, arka planda yenile (stale-while-revalidate)
  if (path.startsWith('data/')) {
    e.respondWith(
      caches.match(cacheKey).then(hit => {
        const net = fetch(req).then(r => {
          if (r.ok) caches.open(DATA).then(c => c.put(cacheKey, r.clone()));
          return r;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // İkon ve haritalar: değişmez dosyalar, önbellek öncelikli
  if (path.startsWith('icons/') || path.startsWith('maps/')) {
    e.respondWith(
      caches.match(cacheKey).then(hit => hit || fetch(req).then(r => {
        if (r.ok) {
          caches.open(ASSETS).then(c => c.put(cacheKey, r.clone())).then(() => trim(ASSETS));
        }
        return r;
      }))
    );
  }
});
