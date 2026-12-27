# KCD2 Türkçe Çeviri Rehberi — v2.7.2 (Tek Kaynak Paket)

Kingdom Come: Deliverance II için **filtresiz ham kaynak taramasından** üretilmiş Türkçe görev, rota, bağlantı, eşya ve harita verisi + tek dosyalık çevrimdışı arşiv arayüzü.

- **Canlı site:** https://arneasplus.github.io/kcd2-turkce--rehber/
- **Yol haritası (ayrıntılı pencere tablosu):** [`YOL_HARITASI.md`](YOL_HARITASI.md)
- **Sürüm:** `2.7.2` · **Doğrulama:** `manifest.json` (her dosya için SHA-256 + bayt)

---

## 1. Paket yapısı (26 dosya)

`manifest.json` içinde mühürlü **21 ana + 4 `_denetim`** dosyası vardır; ZIP ayrıca `manifest.json` içerir → **26 girdi**, disk kökü ile birebir senkron.

| Rol | Dosya | İçerik |
|---|---|---|
| Tek kaynak | `kcd2_gorevler_tr.json` | 242 görev (227 kodlu + 15 kodsuz), veren/aktifleştiren, risk, `medya` (76 görsel referansı), `harita_pin` (215/242 görev, `harita_dosyalari` 4 harita) |
| Tek kaynak | `kcd2_rota_tr.json` | 242 satır canonik sıra + `order`, `kullanicinin_isaretledigi_duzeltmeler` (16), `mekan_komsulugu` (20 grup), `derin_port_kanitlari` (7), `kodsuz_rehber_adlari` |
| Tek kaynak | `kcd2_baglantilar_tr.json` | Görev↔harita/NPC/POI/başarım bağları, `sureli_gorevler` (P0 + 15 kanıt), `ek_katmanlar`, `level_gorev_pinleri` (242 satır) + `level_gorev_pin_ozeti` (v2.7.2: 181 gerçek / 60 yedek / 1 haritasız, 30.463 bağlı entity pini) |
| Adımlar | `kcd2_quest_adimlari_tr.json` | 242 kayıt, **2.170 Türkçe adım**; 205 görevde adım var, **37 görevde ham kaynakta objective yok** |
| Harita | `kcd2_harita_katmani.json`, `kcd2_harita_kalibrasyon.json`, `moduller/kcd2_level_koordinat_tam_filtresiz.json` | 4 harita, 23 kalibreli yerleşim pini, 1.156 Klášter + 993 dükkân pini, 67 eğitmen koordinatı, **208.894 filtresiz `Pos`’lu CryEngine level entity** |
| Arayüz | `index.html` | Tüm veriyi tek sayfada filtresiz sunar (Tailwind/fonts CDN) |
| Denetim | `_denetim/*.json` (4) | `kcd2_v31_tam_denetim_tr.json`, `kcd2_5_kategori_resmi_denetim.json`, `moduller/manifest.json`, `moduller/kcd2_audit_meta.json` |
| Modüller | `moduller/` | Eşya, tarif, NPC, başarım vb. ayrı ham modüller |
| Görseller | `maps/`, `icons/` | Harita katmanları ve ikonlar (`KCD2_Resimler/` 1.271 görsel repoya yüklenmez) |

Eski mühürlü `v1.3.0` / `v3.1` paketleri ve gereksiz kalıntılar `arsiv/` altında tutulur, yayına girmez.

---

## 2. Oyunun kendi kilidi ve yol haritası

Ham XML teyidiyle açılış zinciri **M30 Son Dua → M01 Sakin Biniciler → M02 Talih → M03 Laboratores** şeklindedir (`posledniPomazani.xml:start_hry`, `zachrana/hastes.xml`, `socky/haste.xml`); M03 sonunda `socky.xml → odemceni_openworldu` ile açık dünya açılır. 32 ana görev tamamlandıkça sırayla açılır.

Arayüzdeki **“Yol Haritası: Kilit + Bağımlılık + Zorluk (Kaçırmasız)”** seçeneği:
- 32 ana çapayı ve 4 açılış görevini dondurur,
- 163 kesin bağımlılık/ezilme kenarını (**0 ihlal**), 23 atomik bloğu ve 6 konu kümesini korur,
- yalnızca açılmış pencere içinde kolay→zor sıralar,
- zorluğu olmayan 35 satırı grubuna bağlar (`S02 Münzevi → Hac → U02 Günahkâr Bir Ruh`, `#15–#17`),
- `süreli` etiketini başa çekmez (süre görev kabulünden sonra işler).

Pencere tablosu ve öneriler için [`YOL_HARITASI.md`](YOL_HARITASI.md) dosyasına bak.

---

## 3. Koordinatlar ve kaynak teyidi

`Tables.pak` içindeki 1.738 XML taranmıştır: NPC/görev-veren için doğrudan `(x, y, z)` **yoktur**.

- `ui_map_label.xml` (23), `ui_local_maps.xml` (25), `level.xml` (15): yerleşim merkezi/sınır ve harita kalibrasyonu → **23 kalibreli yerleşim pini**.
- `skald_location.xml` (382): `skald_position="x;y"` var ama `skald_location_id` başka hiçbir tabloda geçmiyor → **sahte pin üretilmedi**, 382 POI görevlere bağlanmadı.
- `soul*.xml` (167), `skald_character.xml` (1.162): yalnızca kimlik/rol/fraksiyon.
- **v2.7.2 (tam filtresiz veren/tetikleyici denetimi — ilk 4 ana görev + S23):** Ham Skald betikleri (`prepadeni.xml`, `zachrana.xml`, `socky.xml`, `svatba.xml`, `konecZabomysichValek.xml`), resmî Türkçe günlük metinleri (`Turkish_xml/text_ui_quest.xml`) ve 208.894 kayıtlı tam level taraması üzerinde **0 `zadavatel` / `acceptQuest` / `quest_prijat`** doğrulandı:
  - **M01 Sakin Biniciler**, **M03 Laboratores**, **M05 Düğünün Davetsiz Misafirleri** önceki görev/anlatı sahnesiyle **otomatik açılır**, görev veren NPC’leri yoktur. M03 için v2.7.1’de yanlış atanan **Vali Thrush** (`ttkc_drozd`; yalnızca Troskowitz dırakı/özür alt olayı) ve M05 için **Sör Jan Semine** (`tsem_seminsr`; düğün ev sahibi) görev vereni değildir; M01’in `prepadeni_teleportToBankPlayer` pusu/teleport TagPoint’i de `ana_pin`’den çıkarıldı. Üçü de artık `bolge_haritasi_yedek` + ham betik kanıtıyla «Otomatik başlayan ana görev» açıklaması taşır; tüm gerçek TagPoint/entity koordinatları `ek_pinler` içinde korunur (**0 koordinat kaybı, 0 uyfurmaca**).
  - **M02 Talih** de otomatik açılır, fakat ilk hedefleri (`ukaz_se_bozene`) Bozhena’dan gelir ve resmî harita noktası da onu gösterdiğinden `tvez_bozena` **anlatısal veren iğnesi** olarak korundu.
  - **S23 Kurbağa ve Fare Savaşı:** `zadani_tachov.xml:162 <Asset Name="zadavatel" Alias="procek" />` ve `zadani_zelejov.xml:163 <Asset Name="zadavatel" Alias="olbram" />` ile iki gerçek görev vereni (**Hancı Prochek / Yaşlı Olbram**) doğrulandı; v2.7.1’de ilk ilgili NPC sanılarak atanan `ttac_henik` kaldırıldı. **Vali Thrush** S23’ü tetiklemez; yalnızca isteğe bağlı barışçıl çözüm (`promluv_si_s_rychtarem_drozdem`, `IsOptional="true"`) ve ödül (`odmena_od_drozda`) NPC’sidir.
  - Sonuç: **181 gerçek / 60 yedek / 1 haritasız** ayrımı, **189 tek veren NPC kaydı**; `kcd2_gorevler_tr.json`, `kcd2_baglantilar_tr.json` ve `moduller/kcd2_konum_rehberi_tam.json` birlikte güncellendi. Kanonik `kcd2_rota_tr.json` + `moduller/kcd2_items_recipes_tr.json`, 435 resmî ikon, 149+155 resmî buff TR metni ve 0 gizli eleme korundu.
- **v2.7.1 (görev veren NPC pin önceliği ve yedek etiketi — 3 yanlış veren ataması v2.7.2’de düzeltildi):** `moduller/kcd2_konum_rehberi_tam.json` içindeki **192 resmî görev veren NPC** kaydından, görevin kendi haritasıyla aynı level üzerindeki kesin NPC koordinatı **148 görevde `ana_pin`** yapıldı; `konecZabomysichValek_teleportZelejovJohan`, `combat_tutorial_pro_pokrocile`, `masterstrike_tutorial`, `svatba_danceWithDoubravkaTeleportPointDoubravka` vb. teleport/ara sahne/son savaş noktaları **«Bağlı noktalar»** (`ek_pinler`) altına ikincil taşındı. S21 Fareler → `ttac_procek` (Hancı Prochek), S22 Kurbağalar → `tzel_olbram` (Yaşlı Olbram), S23 → `ttac_henik` (Heniek), S27/S28 → `tvez_kocour` (Usta Toraman); S21/S22/S23 artık üst üste binmiyor. Farklı haritadaki NPC kayıtlarıyla çapraz kalibrasyon yapılmadı (37 kayıt kendi harita entity piniyle korundu, ör. M47 `kutnohorsko`/`prepadeni_kubenkaHorseTeleport`). **56 `bolge_haritasi_yedek`** görevi Görevler sekmesinde ayrı renkli **«🗺️ Bölge yedeği (kesin pin yok)»** ile etiketlenir; yeşil «📍 Konum İğnesi» yalnızca **185 gerçek** entity/NPC pinli görevde görünür. Haritalar (Pinli) açıklamasındaki «190 görev veren NPC» sayısı düğmeyle eşitlenip **192** yapıldı. 185 gerçek / 56 yedek / 1 haritasız (M30) ayrımı, 435 resmî ikon, 149+155 resmî buff TR metni ve kanonik dosyalar değişmedi.
- **v2.7.0 (resmî buff TR metinleri):** `Turkish_xml/*.xml` içindeki 203.221 resmî EN/TR satırı ve `Tables/Libs/Tables/rpg/buff*.xml` `buff_ui_name` alanıyla **yalnızca birebir anahtar eşleşmesi** yapıldı: `<buff.ad>_name` → **149 Türkçe buff adı**, `<buff.ad>_desc` / `buff_<buff.ad>_desc` / `<buff_ui_name>_desc` → **155 açıklama** (birleşim **156 kayıt**); her alanın kaynağı `ad_tr_kanit` / `aciklama_tr_kanit` ile mühürlendi, **0 tahmin / 0 uyfurmaca**. Kalan 488 adsız / 497 açıklamasız buff ile Eğitmen 249, NPC 1.162, Eşya 260 ve Perk 280 için resmî kaynakta TR metin bulunmadığı doğrulandı; bunlar «TR adı yok» etiketiyle korunur (**0 gizli eleme**). 435 resmî `icon_id` / 267 gerçek ikon ve kanonik `kcd2_rota_tr.json` + `moduller/kcd2_items_recipes_tr.json` değişmedi.
- **v2.6.2 (canlı denetim pürüzleri):** Skill Check Kademe’nin 11 kademesi başlık ve açıklamada tam Türkçeleştirildi (`Aşırı kolay` … `Aşırı zor`, `Otomatik başarı/başarısızlık`); Ek Katmanlar kart başlığındaki `#1 once_yapilmalidir` → `#1 Önce yapılmalı`; Demircilik «Şövalye at nalları» malzeme/ürün listesinde aynı adlı «Şüpheli bir çanta» satırları tek satıra indirildi (çelişkili ×5/×2 adetleri yanıltıcı biçimde gösterilmez); oyunun kendi `replaceme_icon.png` yer tutucusu arayüzde bastırıldı (435 resmî `icon_id` eşleşmesinin 168’i yer tutucu → **267 gerçek ikon**; tüm kanıtlar indekste korunur). 26 mühürlü veri dosyasının içeriği değişmedi; **0 gizli eleme**.
- **v2.6.1 (arayüz cila + resmî buff ikon zinciri):** `Tables/Libs/Tables/rpg/buff*.xml` içindeki resmî `icon_id` alanı `icons/buffs/<icon_id>_icon.png` ile birebir doğrulandı (mevcut 87 eşleşmenin tamamıyla %100 uyum); **435/929 buff** resmî ikonla bağlandı, türetilmiş aday eklenmedi (`kcd2_esya_perk_buff_ikon_index.json`, `moduller/kcd2_perks_buffs_tr.json`). Buff çerçevesi koyu temaya uyarlanarak beyaz kare giderildi; Ek Katmanlar, Rota, Rastgele Olaylar ve Suç/İpucu & Sistem sekmelerindeki ham anahtar etiketleri Türkçeleştirildi, boş `Seçim Dalı Detayı ()` ve Demircilik test kaydındaki yinelenen malzeme satırı temizlendi. Kanonik `kcd2_rota_tr.json` ve `moduller/kcd2_items_recipes_tr.json` korunur; **0 gizli eleme**.
- **v2.6.0 (kanıtsız kalanların filtresiz orijinal taraması):** 3 orijinal 7z, `Tables.pak`, `Scripts` ve `Turkish_xml` üzerinde kanıtsız kalanlar tek tek taranarak `ShowMapMarker` bloğundaki `<Asset Alias>` → `<SoulAsset SharedSoulGuids>` → `Tables/rpg/soul__*.xml` → level `NPC`/`AnimChar`/`Horse` zinciri çözüldü:
  - **107 `ShowMapMarker` bloğundan 31’i** kesin harita işaretçisi NPC koordinatıyla çözüldü (`moduller/kcd2_konum_rehberi_tam.json → showmapmarker_cozumleri`); göreli `PositionX/Y` ofsetleri mutlak pine çevrilmedi.
  - **55 resmî açık dünya POI’den 47’si konumlu:** 41’i `Main/_quest/poi/<ad>` level varlığı, **6’sı resmî `PoiTipster` ipucu veren NPC’si** (`banditi_vedle_barnabase`, `podseminsti_drevorubci`, `spaleny_les`, `vypalen_opatovice`, `zemnice_s_dezerterem`, `zly_alchymista`); kalan 8’inde ne level varlığı ne statik GUID bağı bulundu (`null`).
  - **26 POI tetikleyicisinden 17’si**, **90 görev-POI bağından 30’u** tipster NPC koordinatıyla; **2 eksik görev vereni** (Boudica `hladAZmar_boadiceaHorse`, Caballus `kmal_horseCaponKutnohorsko`, `EntityClass="Horse"`) tamamlanarak **188/188 görev / 192 görev veren kaydı** koordinatlı hâle geldi.
  - **Dürüstlük düzeltmesi:** 382 `skald_location` noktasından 47’si artık kesin eşleşme değil **≤30 UI birim mesafe adayı** (`guven: mesafe_adayi_30_ui_birim`); 98’ine 500 UI birim içindeki en yakın yerleşim **bölge ipucu** (kesin koordinat değil) olarak eklendi. Kanonik `kcd2_rota_tr.json` ve `moduller/kcd2_items_recipes_tr.json` korunur.
- **v2.5.0 (tam semantik konum birleşimi):** Yeni `moduller/kcd2_konum_rehberi_tam.json` tek kaynak olarak tüm konum veren bilgileri birleştirir:
  - **Görev veren / tetikleyen:** `Turkish_xml/text_ui_soul.xml` → `Tables/rpg/soul__*.xml` → 208.894 level varlığındaki `NPC`/`AnimChar` eşleşmesiyle **188 görevden 186’sının** görev veren NPC’si kesin koordinatlı (toplam **190 görev kaydı**); **87 görev** kendi resmî `MapVizLocation` betik noktasıyla; **185 görev** gerçek level entity piniyle eşleşti.
  - **Bölge / belde / kasaba:** 23 `ui_map_label` yerleşim (23/23 resmî `location_icon`), 25 `ui_local_maps` yerel harita, 65 `rpg/location` bölgesi (22’si yerleşim çapasıyla koordinatlı).
  - **Diyalogla / dünyada gezerken keşfedilen ilginç yerler:** `poi_trosecko.xml` + `poi_kutnohorsko.xml` içindeki **55 resmî açık dünya POI tanımı** (141 alt betik) → **41’i** `Main/_quest/poi/<ad>` katmanındaki kesin level varlığıyla kalibre edildi; 26 POI tetikleyicisinden 6’sı, 90 görev-POI bağından 65’i, 382 `skald_location` noktasından 47’si (≤30 UI birim + POI sınıfı kanıtı) koordinatlandı; kanıtsızlar `null` bırakıldı.
  - **Hazine haritaları:** `mapaKPokladu` varlıkları ile resmî `MapVizLocation` arasında 4 kanıtlı eşleşme (en yakın 28,3 world birim).
  - **İkonlar:** 98 resmî harita ikonu (20 görev simi, 7 görev veren/tetikleyici, 17 POI/keşif, 41 yerleşim/hizmet, 13 DLC) + 24 yerleşim ikonu; `mark_type`↔PNG resmî tablosu olmadığı için POI tip ikonları `türetilmiş aday` olarak etiketlendi.
  - **Düzeltme:** v2.4.0’de `MapVizLocation.PositionX/Y` yanlışlıkla UI-world affine ile çevrilmişti; CryEngine level world olduğu (M47 1.0 px, M05 14.1 px) doğrulanarak `level.xml` CompassOffset ile düzeltildi. `kcd2_baglantilar_tr.json.level_gorev_pinleri` eski v2.1.0 verisi yerine yetkili 185 gerçek / 56 yedek / 1 haritasız + 30.463 bağlı entity ile yenilendi. Kanonik `kcd2_rota_tr.json` ve `moduller/kcd2_items_recipes_tr.json` korunur.
- **v2.4.0 (tam filtresiz ham tarama):** 3 orijinal 7z arşivindeki **4.343 XML** dosyasının tamamı taranarak **222.413 `<Entity>`** bulundu; **208.894’ü `Pos` koordinatlı** ve **hiçbir sınıf/ad/katman elenmeden** `moduller/kcd2_level_koordinat_tam_filtresiz.json` içine alındı (155 sınıf; v2.3.0 yalnızca 64.824’ünü içeriyordu). Ayrıca `Scripts/` içindeki **689 resmî `MapVizLocation`** (`MapName` + `PositionX/Y`, oyunun kendi görev harita işaretleri) ve **264.698 `PositionX/Y`** etiketi ham envanter olarak tarandı. Resmi `level.xml` kalibrasyonuyla **4.835 NPC**, **398 POI varlığı**, **5.662 hazine/sandık**, **9.244 han/yatak tetikleyicisi** ve **689 resmî harita noktası** ek katman olarak yayınlandı; `ShowMapMarker` (207) göreli ofset olduğu için mutlak pine çevrilmedi. Kanonik `kcd2_rota_tr.json` ve `moduller/kcd2_items_recipes_tr.json` korunur.
- **v2.3.0:** `objects_mission0.xml` (statik asıl dünya dosyaları) + `layers/*.xml` + `tables/ai/scheduler.xml` birlikte filtresiz taranarak **64.824 resmi CryEngine level entity** çıkarıldı; resmi `Tables.pak → Libs/Tables/level.xml` `CompassOffset` açılarıyla (`trosecko 0°`, `kutnohorsko 45°`, `klaster 45°`) yeniden kalibre edildi (23/23 yerleşim çapası, 0 px sapma). Görev pinleri bölge + görev veren önceliğiyle eşleştirildi: **185/242 gerçek level entity pini**, **56 yerleşim/bölge yedeği**, **1 haritasız** (Prolog); `S21/S22/S23`, `S27/S28`, `M05`, `M09`, `M47` gibi önceki hatalı/eksik pinler düzeltildi. Ek olarak **1.156 Klášter**, **993 dükkân** ve **67/78 eğitmen** gerçek koordinatı bağlandı. Kanonik `kcd2_rota_tr.json` ve `moduller/kcd2_items_recipes_tr.json` korundu.
- **v2.1.1:** oyunun ham CryEngine seviye katmanları (`trose.7z` 1.406, `kutno.7z` 2.771, `klast.7z` 166 XML) filtresiz taranarak **14.924 resmi entity** çıkarıldı; `world_xyz → norm_xy` kalibrasyonuyla 242 görevin tamamı için `harita_pin` üretildi: **92 görev gerçek level entity** (3.571 bağlı pin), **123 görev yerleşim/bölge yedeği**, **27 görevde harita yok** (Prolog/ara sahne/bölge bağımsız). Ek olarak **116 Klášter**, **26 dükkân** ve **28/78 eğitmen** koordinatı bağlandı.
- Örnek ham teyit: `S00` → `trose/layers/kovar_4158a7b9-….xml` `<Entity Name="ttro_kovar" Pos="2407.865,2596.311,209.8705" EntityClass="NPC">`; Klášter `BedTrigger9[…]` → `klast/layers/_common_396789ce-….xml` `Pos="1385.994,991.6946,26.70533"`.
- `klaster_ic.webp` için kaynakta ayrı pin çapası yoktur (**0 pin**); uydurma koordinat eklenmedi.

Arayüzde her görev kartındaki **📍 Konum İğnesi** butonu `harita_pin` koordinatına 220% yakınlaştırarak odaklanır; iğne olarak oyunun **Kontrol Noktası ekle/sil** işaretindeki 3’lü kırmızı toplu pini (`icons/map/checkpoint_icon.png`, 64×64) kullanılır; +/− düğmeleri haritayı gerçekten büyütüp küçültür. Satır içi haritada varsayılan olarak **yalnız tek odak iğnesi** gösterilir (bağlı entity noktaları isteğe bağlı **Bağlı noktalar** düğmesiyle açılır). Haritalar sekmesinde varsayılan olarak **Yerleşim + Görev** katmanları açıktır; Klášter / dükkân / eğitmen katmanları düğmeyle açılır ve aynı noktaya binen pinler tek iğnede birleştirilir.
