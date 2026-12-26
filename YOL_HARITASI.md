# KCD2 — Oyunun Kendi Kilidine Göre Yol Haritası (v2.0.0)

Bu belge, **filtresiz ham XML/Tables kaynaklarından** teyit edilen oyun içi bağımlılıkları ve `kcd2_rota_tr.json` (`tek_sira`) ile `index.html` içindeki **“Yol Haritası: Kilit + Bağımlılık + Zorluk (Kaçırmasız)”** sıralamasını açıklar. Hiçbir görev atlanmaz: **242 / 242** satır korunur, **0 sıra ihlali** vardır.

> **Önemli düzeltme:** Yayındaki HTML'in gömülü `gp` sırası, yetkili `kcd2_rota_tr.json` canonik `tek_sira` sırasından kopmuştu (242 satırdan **229'u** farklıydı; S25→S26 sert kenarı ve S00→S01→S27→S28→S14→U08a–d zinciri bozuluyordu). `gp` alanları canonik `tek_sira` ile birebir eşitlendi. Artık **“Önerilen Sıra (Rota)”** ve **“Yol Haritası”** aynı doğrulanmış temeli kullanır.

---

## 1. Oyunun bize verdiği imkân: ilk 4 ana görev kilitli, açık dünya M03 sonunda açılır

| Adım | Görev | Ham dosya kanıtı | Port / kenar |
|---|---|---|---|
| 1 | **M30 Son Dua** (oyun açılışı) | `Scripts/Quests/Final/Barbora/kutnohorsko/posledniPomazani.xml` | `<Port Name="start_hry" Direction="In" Type="trigger">`, `start_hry → Exec`, `storySwitchToTrosecko` |
| 2 | **M01 Sakin Biniciler** | `Scripts/Quests/Final/Barbora/trosecko/prepadeni.xml` | M30 sonrası Trosko'ya geçiş; sahne/sıra serbest değil |
| 3 | **M02 Talih** (iç alt basamaklarla) | `Scripts/Quests/Final/Barbora/trosecko/zachrana/hastes.xml` | `prepadeni.endQuest` → `start_quest` |
| 4 | **M03 Laboratores** | `Scripts/Quests/Final/Barbora/trosecko/socky/haste.xml` | `zachrana.endQuest` → `start_quest` |
| 5 | **Açık dünya açılır** | `Scripts/Quests/Final/Barbora/trosecko/socky.xml` | `triggersequence13712178.B` → `odemceni_openworldu` (`endQuestAndStartOpenWorld.OnTrigger`) |

Aynı `socky.endQuest` / `odemceni_openworldu` portu ilk yan görevleri de açar:

- `Scripts/Quests/Final/Barbora/trosecko/kovar/haste.xml` (S00 Nalbandın Oğlu → S01 Yolculuk, **2A demirci dalı**)
- `Scripts/Quests/Final/Barbora/trosecko/mlynaruvUcen/haste.xml` (S09 Materia Prima, **2B değirmen dalı**)
- `Scripts/Quests/Final/Barbora/trosecko/mysi1/haste.xml`, `zaby/haste.xml`, `crossCountryTrosecko/haste.xml`, `zranenyLovci/haste.xml`

**Sonuç:** İlk 4 ana görev bitmeden yan göreve çıkılamaz; 4. görev (M03 Laboratores) bitince açık dünyaya girilir ve M05 (Düğünün Davetsiz Misafirleri) açılır. Sonrasında **32 ana görev tamamlandıkça sırayla açılır**; ana omurganın sırası zorluğa göre karıştırılamaz. 2A (demirci) ve 2B (değirmen) M03 sonrası eş alternatif dal olup **M05'te birleşir** (`quest_s00_kovar_splnen` / `mlynarske_linie`).

---

## 2. Sıralama mantığı (neden eski “zorluk” sırası eksikti)

Eski karşılaştırıcı yalnızca çift bazlı `ezerList` / `ezilenBy` / `kapisi` bakıyordu; açılış kilidini, bölge kapılarını, 32'lik ana omurgayı, 23 atomik XML bloğunu ve 6 konu kümesini bir bütün olarak korumuyordu; zorluğu olmayan satırları dağıtıyordu.

Yeni **“Yol Haritası: Kilit + Bağımlılık + Zorluk”** sıralaması:

1. **32 ana görev sabit çapa** olarak canonik sırasında donar (`M30 → M01 → M02 → M03 → M05 → … → M51`). İlk 4'ün önüne hiçbir yan görev geçemez.
2. **Atomik birimler** (166 birim): bitişik `kume` / `blok` grupları ve ebeveyn–çocuk kodsuz görevler birlikte taşınır. Ör. **S02 Münzevi + Hac + U02 Günahkâr Bir Ruh** (`#15–#17`) yan yana kalır; `hledaniPsa` (S14 → U08a–d), `strelecke` (U03 → A03a/b), `fightClubTrosky`, `fightClubKH`, `uo7` (U07a–d) bölünmez.
3. **Sert kenarlar (163, 0 ihlal):** `prev` aktivasyon/önkoşul, `ezerList` / `ezilenBy` / `kapisi` ezilme-kapanış, `ugrak_zinciri.sert_kenarlar` ve S25→S26 sert sıra kenadı. Topolojik (Kahn) sıralama + yinelemeli kısıt onarımı ile ihlal sıfırlanır.
4. **Pencere içi zorluk:** Yalnızca iki ana görev çapası arasındaki *açılmış* pencerede, birimin **en düşük zorluğuna** göre kolay→zor sıralanır; eşitlikte canonik rota sırası korunur.
5. **Zorluğu olmayan 35 satır:** Kendi grubuna bağlanır (`Hac` → `S02` hemen altında; 3 kodsuz ad kendi bağlamında; `POI01–POI26` harita ipuçları son pencerede blok hâlinde). Asla alakasız bir kümeye savrulmaz.
6. **Süreli etiketi:** Görev kabul/başlangıcından sonra işleyen oyun içi süredir; **liste başına çekilmez** ve kaçırılabilirlik/kapanış tetikleyicisi değildir.

---

## 3. Açılmış pencereler (yol haritası)

`gp` = canonik rota sırası (`tek_sira.yeni_sira`). “Risk” = `missable:true` (148/242); bu bir **risk/kapanabilirlik bayrağıdır**, “kesin kaçırılır” değildir.

| Çapa (ana görev) | gp | Zorluk | Penceredeki yan satır | Risk | Zorluk aralığı |
|---|---:|---:|---:|---:|---|
| M30 Son Dua | 1 | 5 | 0 | 0 | 5–5 |
| M01 Sakin Biniciler | 2 | 5 | 0 | 0 | 5–5 |
| M02 Talih | 3 | 6 | 0 | 1 | 6–6 |
| **M03 Laboratores** (açık dünya) | 4 | 6 | **38** | 28 | 5–15 |
| M05 Düğünün Davetsiz Misafirleri | 43 | 10 | 1 | 2 | 10–13 |
| M06 Çanlar Kimin İçin Çalıyor? | 45 | 12 | 5 | 5 | 10–15 |
| M07–M12 (Trosky sonu ana omurga) | 51–56 | 13–16 | 0 | 6 | 13–16 |
| M31 Kılıç ve Tüy Kalem (Suchdol / Kuttenberg) | 57 | 16 | 3 | 2 | 15–20 |
| M32 Şeytan'ı An | 61 | 16 | 6 | 5 | 16–21 |
| M33 Yeraltı Dünyasına | 68 | 17 | 8 | 7 | 15–22 |
| M34–M37b | 77–80 | 18–20 | 1 | 3 | 18–20 |
| **M38 Şeytan’ın Çetesi** (Kuttenberg açık alan) | 82 | 18 | **49** | 32 | 16–19 |
| M42–M44b | 132–136 | 20–22 | 2 | 4 | 20–21 |
| **M45 Oratores** | 137 | 23 | **39** | 28 | 17–23 |
| M46–M50 (Suchdol kuşatması) | 177–183 | 24–25 | 0 | 5 | 24–25 |
| M51 Kıyamet Günü (son pencere / POI) | 184 | 25 | 58 | 15 | 8–25 |

**M03 sonrası ilk 18 satır (kilit + zincir + kolay→zor):**
`M30(5) → M01(5) → M02(6) → M03(6) → S00(6) → S01(6) → S27(7) → S28(12) → S14(5) → U08a(7) → U08b(7) → U08c(8) → U08d(8) → U03(6) → A03a(6) → A03b(6) → S25(9) → U05(7) …`
ve **S02 Münzevi(7) → Hac(zorluksuz) → U02 Günahkâr Bir Ruh(7)** üçlüsü `#15–#17` olarak bitişik.

---

## 4. Sana özel öneriler

1. **İlk 4 ana görevi bitirmeden yan göreve uğrama:** `M30 → M01 → M02 → M03` zinciri oyunda zaten zorunlu; M03 sonunda `odemceni_openworldu` tetiklenir. Bu 4'ü zorluk sırasına sokmak mümkün değil ve doğru değil.
2. **Açık dünya girişinde (M03 sonrası 38 satır, 28 risk):** `S00 → S01 → S27 → S28 → S14 → U08a–d` zinciri, `U03 → A03a/b`, `S25 → S26` (S25→S26 sert kenar) ve **S02 Münzevi → Hac → U02** üçlüsünü bölmeden, kolaydan zora bitir; sonra M05'e geç. 2A (demirci S00/S01) ve 2B (değirmen S09) eş dal, M05'te birleşir.
3. **Kuttenberg penceresi (M38 sonrası 49 satır, 32 risk):** Oyunun en yoğun “kaçırmadan yan görev” alanlarından biri; M45'e geçmeden önce burayı tüket. M45 sonrası 39 satır da aynı şekilde M46 (İtalyan İşi / Suchdol kuşatması) öncesi yapılmalı.
4. **Zorluğu olmayan görevleri “zorluksuz” diye ayırma:** 35 satırın 1'i (Hac) S02 Münzevi'nin içinde, geri kalanlar kendi bağlamında; sıralama artık onları ebeveyn/kümeyle bitişik tutuyor.
5. **Kapalı kalan noktalar (dürüst sınır):** 197 görevde açık `questgiver` alias'ı yok; 45 alias'lı görevin 13'ü kanıtla düzeltildi, 5 şüpheli kasıtlı bırakıldı (`_denetim/gorev_45_alias_rapor.json`). Oyun içi quest-marker X/Y koordinatı ham XML/Tables içinde bulunamadığı için harita **yerleşim pini** eşleştirmesiyle çalışır; sahte görev pini üretilmedi.

---

## 5. Doğrulama özeti

- 242 / 242 görev, 227 kodlu + 15 kodsuz, `order` 242/242; HTML `gp` ↔ `tek_sira` **242/242 eşit**.
- 32 ana omurga monoton; ilk 4 = `M30, M01, M02, M03`.
- 163 kanonik bağımlılık kenarında **0 ihlal**; 23 atomik blok + 6 küme korunur.
- 35 zorluksuz satır kendi grubuna/pencere sonuna bağlı; 0 `gorunen_ad_tr` sızıntısı; 0 Trosky-not taşması.
- S55'in `dayAfterQuest 24h` zamanlayıcısı `questProgress.OnDone → SetRunning` ile görev bittikten sonra başlar; 16 `sureli:true` görevin süresi görev içindedir, başa çekilmez.
