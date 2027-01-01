# KCD2 Türkçe Kontrol Rehberi

Canlı site: **https://arneasplus.github.io/kcd2-turkce--rehber/**

## Depo kapsamı (yalnızca yayın dosyaları)

| Yol | Açıklama |
|---|---|
| `index.html` | Tek sayfalık rehber (13 bölüm), gömülü yerel Lucide ikon seti, tam çözünürlüklü harita ve pin katmanları, filtresiz global arama |
| `sw.js` | Service Worker `3.2.47` — `index.html` network-first, `data/*.json` stale-while-revalidate, `icons/` ve `maps/` cache-first |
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

## Sürüm notu (3.2.47)
- `data/quests.json`: **Süre Riski** alanı (`tm_sure` + `tm_note`) filtresiz orijinal tarama (`Scripts1.zip` 25.982 XML) ile yeniden doğrulandı: **43 görev** yalnızca *iptal / kaçırma / başarısızlık / oyun sonu* veren timer’larla sınırlı (11 oyun sonu + 32 iptal/başarısızlık), her birinde `timer → sonuç` zinciri kanıtlı; yalnızca dünya/NPC/dal değiştiren süreler karttan çıkarıldı. M06 12 çan, M32 2 saat, M01 çapraz klasör sızıntısı (A202c `prepadeni`) temizliği, M35 alarm, U32 5 gün, S39 3 gün, M07 2 saat, A201b/A209c/S25/S32 ekleri yapıldı. Tüm süre birimleri Türkçe imlayla (`saat/gün/dakika/saniye`), oyuncu kartında kod adı ve İngilizce kısaltma 0; `Süreli` etiketi ile 43 kart birebir tutarlı. Görev adı üstündeki çip yalnızca **„Süreli"** gösterir; süre ve sonuç metni yalnızca kart detayındaki **Süre Riski** alanında yer alır.

## Güncelleme sonrası önbellek

Tarayıcıda eski görünüm kalırsa sayfayı **Ctrl+F5** ile yenileyin veya Site Ayarları → Service Worker / site verisini temizleyin.
- Görev kartındaki **Erişim Kapısı** kutusu kaldırıldı: `gate` kanıtı yalnızca `data/quests.json` içinde kalır, karta ham metin/kod basılmaz. Yerine kapıyı açan **3 ana görevde** (M03 Laboratores → Trosky/Açık Dünya, M31 Kılıç ve Tüy Kalem → Kuttenberg/DLC1–2, M46 İtalyan İşi → Manastır/DLC3) üst çipte **„Bölge Açılışı"** rozeti ve detayda tek satırlık **„Açtığı bölge"** bilgisi gösterilir; „önce bitir" zinciri tekrar edilmez.
- Kullanıcıya görünen başlıklardan (`<title>`, üst alt başlık) ve `sw.js` yorum satırından eski `v3.*` sürüm etiketleri kaldırıldı; başlık artık yalnızca **KCD2 Türkçe Kontrol Rehberi**.
- **Açtığı Bölge** alanı düz metin şeridi yerine diğer kart alanlarıyla aynı 2×2 ızgara hücresi stiline alındı (yalnızca M03/M31/M46).
- **Açtığı Bölge** hücresinin zemin/kenarlık stili diğer nötr alanlarla birebir eşitlendi (`bg-slate-900/45 border-slate-800/50`); parlak mavi çerçeve kaldırıldı.
- Görev adının yanındaki **kalkan simgesi** `items-start` ile görev adı satırının üstüne hizalandı (alt metin/açıklama bloğuna göre ortalanıp boşluk bırakması giderildi); pin ve açılır ok simgeleri üst meta satırındaki yerinde korundu.
- Kalkan + görev ismi (ve İngilizcesi) aynı satırda **sol/üst hizalı** (`items-start`); `qdesc_tr` açıklaması o satırın altına, konum/zincir şeritleriyle aynı **0-0 tam genişlikli şeride** taşındı (kalkan altındaki boşluk giderildi).
- Kalkan ve görev ismi dikey ortalamadan **sol/üst hizalamaya** alındı; açıklama alttaki 0-0 şeritte kalıyor.
