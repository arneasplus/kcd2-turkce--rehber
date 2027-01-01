# KCD2 Türkçe Kontrol Rehberi — v3.0.2

Canlı site: **https://arneasplus.github.io/kcd2-turkce--rehber/**

## Depo kapsamı (yalnızca yayın dosyaları)

| Yol | Açıklama |
|---|---|
| `index.html` | Tek sayfalık rehber (13 bölüm), gömülü yerel Lucide ikon seti, tam çözünürlüklü harita ve pin katmanları, filtresiz global arama |
| `sw.js` | Service Worker `3.2.37` — `index.html` network-first, `data/*.json` stale-while-revalidate, `icons/` ve `maps/` cache-first |
| `data/` | `*.json` (7 çekirdek) + `lazy/*.json` (tembel yüklenen 17 json) — görevler, günlükler, harita/pin/meta, POI, hazine, yatak, eşya/perk/buff, tarif ve i18n |
| `maps/` | 4 tam çözünürlüklü `.webp` harita + 4 `thumb_*.webp` önizleme |
| `icons/` | Resmî oyun `icon_id` ↔ orijinal PNG eşleşmelerinden üretilmiş `.webp` ikonlar ve başarım logoları |
| `.nojekyll` | GitHub Pages Jekyll işlemini kapatır |

Eski sürüm dokümanları, mühürlü tek kaynak JSON'ları ve `moduller/` klasörü depodan kaldırıldı; yerel `arsiv/` altında saklanır ve tarayıcı tarafından yüklenmez.

## Öne çıkan özellikler

- **Görevler:** Açılış kilidi ve bağımlılık sırası (`M30 → M01 → M02 → M03 → …`), 6 adım / 12 günlük birebir M30 kaydı, ham XML ekleri ve M30/M50 ayrımı.
- **Harita:** Trosky / Kuttenberg / Klášter / Klášter İç tam çözünürlüklü görseller, genişlik yüzdesiyle çalışan zoom (`− / % / +`), pin seçiminde kaydırma konumunu koruyan bilgi balonu ve «İlgili Bölüme Git» kartı.
- **Veri ilkeleri:** 0 uydurma, 0 türetilmiş aday; yalnızca ham XML `icon_id` ↔ orijinal PNG birebir eşleşmesi (yoksa tek arayüz sembolü); buff renkleri resmî `buff_ui_type.xml` (`1=Buff`, `2=Debuff`, `3=InjuryDebuff`, `4=Perk`) kaynağıyla belirlenir.
- **NPC & Karakterler:** 147 resmî Türkçe UI karakter adı, 78 beceri eğitmeni (67 kalibre pinle), 171 dükkân tanımı (993 dükkân piniyle) ve 7.306 ham XML/level varlık kaydı (`npcs_7306.json`); Türkçe adı olmayan kayıtlar ham kimliğiyle gösterilir, çeviri uydurulmaz.
- **Arama:** Global arama ana sayfa içinde filtresiz tam listeyi açar; NPC Türkçe adları ve eğitmenler de aranabilir, tek kart/detay otomatik açılmaz, hedef karta kaydırır.

## Sürüm notu (3.2.37)
- `data/quests.json`: 242 görev `gate` (erişim kapısı) alanı orijinal `Scripts1.zip`/görev zinciri kanıtıyla düzeltildi (M30 prolog, M01/M02/M03/M31 zincir etiketleri, A30 OR koşulu→M31, Q042/U07b2 Trosky→M03, POI Arena Q216 klaster yolu→M46; ham `m46_prepadeni_vlasskeho_dvora_` sızıntısı 0). M46 içeren 23 kayıtın dökümü commit mesajında/kanıtta.

## Güncelleme sonrası önbellek

Tarayıcıda eski görünüm kalırsa sayfayı **Ctrl+F5** ile yenileyin veya Site Ayarları → Service Worker / site verisini temizleyin.
