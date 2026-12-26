# M03 Sonrası Açık Dünya · Uğrak ve Seçim Rehberi

Bu rehber, **242 satırlık sıralı JSON katmanına satır eklemez**. JSON yalnızca `ProductionCode` taşıyan görevlerden oluşur ve sıralama doğrudan o JSON'dan yapılır. Aşağıdaki Bara sahnesi ve Çakıl Taşı uğrağı, oyuncuya yol gösteren **rehber metnidir**; görev değildir, sıra numarası yoktur.

## 1 · Boyunduruktan sonra: Bara (rehber uğrağı)

M03 bitip açık dünya açıldığında dilenci **Bara** seslenir. Yaklaşınca «**Bak**» istemi belirir; konuşma açılır.

Bara sana üç şey verir:
- **50 groşen** (yol parası),
- **maymuncuk** (yetenek kontrolüne bağlı dal),
- **Dilenci** kodeksi ve iki yön: **Semine'deki hara** ile **Taşkule Göleti'ndeki göçebe kampı**.

Bara sana doğrudan «Radovan'a git» ya da «Kreyzl'e git» demez; verdiği iki ipucu, düğüne giden iki görev dalıyla birebir örtüşür. O yüzden burada bir **seçim** başlar.

Henry'nin «Keşke bir at olsaydı. Trosky'ye yürüyerek gitmek yıllar sürecek» sözü de bu sahnededir: **atı almadan uzak uğraklara yayan çıkmayın.** Rehberin geri kalanı bu yüzden önce Semine'ye, sonra at sırtına dayanır.

## 2 · Düğüne giden iki dal (seçimli)

Seçtiğin dal, M05 *Düğünün Davetsiz Misafirleri*'ne **hangi yolla varacağını** belirler. İki dal birbirinin sırası değil, **eş alternatiftir**; ikisini de yapmak gerekmez. Tek sıralı JSON'da **2A (dürüst dal) başta** listelenir, **2B** hemen ardından gelir; aralarında sert sıra kenarı yoktur.

> **2B'yi seçsen de Toraman dövüş eğitimleri (S27 → S28) ve İt (S14 → U08a–d) yapılır.** Bunlar iki dalın **ortak uğrağıdır**, 2A'ya özel değildir.

### 2A · Dürüst dal — Nalbant Radovan (S00 → S01)

- **S00 · Nalbandın Oğlu** — Troskovitz demircisi **Radovan** iş verir; ücret, yatak ve demircinin düğün kolu açılır.
- S00 bitince **S01 · Yolculuk** (Yüzbaşı Budak) doğrudan eline geçer: **seni zaten Semine'e taşıyan görevdir** (Sör Jan Semine, Moravyalı, Semine'de düello ve dönüş).
- JSON'da **S00 → S01 bitişiktir**, çünkü `quest_s00_kovar_splnen` devriyle açılır.
- Düğüne varış kolu: **demirciyle birlikte** (`na_svatbu_s_kovarem`).

### 2B · Gizlilik dalı — Değirmenci Kreyzl (S09)

- **S09 · Materia Prima** — **Kreyzl** maymuncuk/hırsızlık eğitimini ve değirmen alt görevlerini açar; Bara'nın verdiği maymuncuk burada işe yarar.
- Ek kazanç: **at ipucu** (`hint_na_kone_od_mlynare`) → Semine harasında **«Ucuz at»** diyalog kapısını açar.
- Düğüne varış kolu: **değirmen / gizlilik kolu** (`na_svatbu_s_konkubinou`); M05'in kendi hedef Listesinde 2A ile yan yana durur (`dostan_se_na_svatbu_za_pomoci_kovare` / `dostan_se_na_svatbu_za_pomoci_mlynare`).
- S09'un hırsızlık alt dalları, **S26 → M05** (S26 40, M05 41; M08 50 öncesi) düzenini bozmadan ana gövdesiyle birlikte tutulmalıdır.

> Hangi dal seçilirse seçilsin **Semine'ye çıkılır**; iki dal da M05'te birleşir ve 32 ana kapı omurgasına aynı yerden devam eder.

## 3 · Ortak uğrak: Semine harasında Çakıl Taşı (rehber uğrağı)

Semine'de at tüccarına git. M03'te Taşkule Göleti'ndeki pusuda kaybolup «buldu» diyen genç, **Çakıl Taşı** adlı atı (`Pebbles` / Çekçesi `Šedivka`) birkaç groşene Semine at tüccarına satmıştır. Bara'nın «Semine'de bir hara var… para olmadan sadece midillileri izleyebilirsin» sözü tam burayı işaret eder.

- **2A'da:** Radovan/Bara parasıyla veya ikna/edeple atı geri alırsın.
- **2B'de:** Kreyzl'in `hint_na_kone_od_mlynare` ipucu ek olarak «Ucuz at» diyalog dalını açar.

`ziskana_sedivka` ile at senin olur. **Bundan sonraki tüm uzak uğraklar at sırtında yapılır.**

## 4 · Atla geçilecek uğraklar

| Uğrak | Görev(ler) | Atla ilgili not |
|---|---|---|
| **Taşkule Göleti · göçebe kampı** | **S27 Dövüş Eğitimi I → S28 Dövüş Eğitimi II** (Usta Toraman) | **2B başladıysan burayı unutma — 2B rotasında da yapılır (ortak uğrak).** Bara'nın ikinci ipucu; `QuestTipster` işaretçisi. S27 → S28 sert zincir. S28'de **2 saat** kanıtlı süre vardır; sayaç **kabul anında** işler, kapanış/no-miss değildir ve başa çekilmez. Atı aldıktan sonra başlatmak rahattır. |
| **Çobanlar · kurt inı** | **S14 İt → U08a → U08b → U08c → U08d** | **2B başladıysan burayı unutma — 2B rotasında da yapılır (ortak uğrak).** S14'ün günlüğü açık dünya açılır açılmaz düşer, **ama bitirme zamanı serbesttir**; kurt inına atla gitmek için önce Çakıl Taşı'nı al. S14 → U08a–d **kesintisiz konu zinciri** olarak kalmalıdır. |
| **Semine · düğün** | **M05 Düğünün Davetsiz Misafirleri** | Seçtiğin 2A veya 2B kolundan buraya varılır. Öncesinde S02/S15/U01/U07 no-miss kapıları ve S01 tamamlanmış olur. |

## 5 · Sonrası

M05'ten sonra sıra, **242 satırlık JSON katmanındaki 32 ana kapı omurgası** ile devam eder: tür blokları hâlinde değil; kapı penceresi, aktivasyon kanıtı, no-miss kapanışları ve **23 atomik bağımlılık bloğunun bitişikliğiyle** (ör. `S22→S21→S23`, `A08→A09→A10`, `S26 → M05`, `S09→S10→S11` değirmen, `S101→S102→S104→S103` DLC1, Kuttenberg/DLC1/DLC2 M31 sonrası, DLC3 M46 sonrası, A30 M51 sonrası). Blok yerleşiminde **yerleşim/han/ortak NPC komşuluğu** blok zorluk ortalamasından üstün tutulur (ör. `S09→S10→S11` Podsemini değirmeni → `A08→A09→A10` dövüş kulübü → `S19` Želejov hanı).

## 6 · Zorluk akışı (ham XML `Difficulty`)

**Sıralama modeli (v3.1-mekân-blok — konu paketi ≠ bağımlılık zinciri):** Açılıştaki 2A sırası sabittir. Konu paketleri yalnızca bilgi etiketidir, sırayı zorlamaz; buna karşılık **ham XML kanıtlı yan→yan bağımlılık zincirleri 23 atomik bloktur ve hiç bölünmez** (`S00→S01→…→U08d`, `S16→A04`, `S09→S10→S11`, `S02→U02`, `S22→S21→S23`, `U07a→b→c→d`, `A08→A09→A10`, DLC1 `S101→S102→S104→S103`, Kuttenberg dövüş kulübü `A35→A36→U56→A37→A38` …). Blok içinde zorluk artan sıralanır (iç sert kenar üstün); bloklar ana rotada **erişim penceresi → no-miss aciliyeti → yerleşim/han/ortak NPC komşuluğu → blok zorluk ortalaması → bölge** sırasıyla yerleştirilir; mekân komşuluğu blok ortalamasından üstün, sert kenarlardan altındadır. Sert kenarlar: 32 ana omurga, 22 no-miss «önce bitir», M03/M31/M46/M51/A30 bölge kapıları ve 25.982 XML aktivasyon/start kapısı; yumuşak tercih: zorluk ve mekân/veren yakınlığı (bölge 226 komşu çiftin **204'ünde** korundu; aynı veren **59/226**). Konu paketi bitişikliği **14/32**; kalan **7 paket içi sıra farkı** ham XML aktivasyon zincirlerinden gelir (ayrıntı: JSON `dogrulama.paket_ici_istisna`).

`kcd2_quests_master.json` içindeki **199 kodlu görevde** sayısal zorluk kayıtlı (`5–25`), 28'inde tanımsız. Azalan zorluk maliyeti **142 → 104**, yerel düşüş **47 → 36**:

| Kesit | Ortalama zorluk |
|---|---:|
| İlk 50 görev | **8.50** |
| Orta 50 görev | **17.14** |
| Son 50 görev | **19.12** |
| Sıra–zorluk korelasyonu | **0.786** |

227 kodlu sıra üzerinde kalan **36 yerel düşüşün tamamı kısıtlarla zorunludur** (10 sert bağımlılık kenarı, 14 atomik bağımlılık bloğu, 12 maliyet dengesi / başka yere kayar); serbest bırakılabilecek düşüş **0**'dır. **23/23 atomik blok bitişik**, **22 no-miss «önce bitir» çiftinin tamamı 0 ihlalle yerinde**; örneğin `S15 Husumet` (41) `M06 Çanlar Kimin İçin Çalıyor?` (45), `M09` (53) ve `M12` (56) öncesinde; `U07c Çene Johnny` (39) `M05` (43) ve `M08` (52) öncesinde; `S26 İstilacılar` (42) `M05` (43) öncesinde tamamlanır — M06'nın `endKorenarkaZachranaQuest` tetikleyicisi S15'in kapanışını doğrudan okur. Satır bazlı `zorluk` ve tam düşüş gerekçeleri JSON'daki `zorluk_akisi` alanındadır.

**Ek tam tarama (25.982 XML):** Görev kökündeki `Direction="In"` portlarından `start` / `SetActive` / `expected_zacatek` kenarına bağlanan **gerçek açılış kapıları** tek tek doğrulandı. Tek ihlal **A04 · Yırtıcı Kuş** idi: `pytlakPtacek.xml` `s16_splnen_vostatek_zachranen → expected_zacatek__prvni_lovci, start`, yani **S16 *Yardakçı* bitip Avcı Vostatek kurtarılmadan alınamaz**; veren **Avcı Vostatek** (`huntsman`, `objective__vostatek_mi_chce_dat_ukol.xml`, `goto tvid_huntsman`), Troskovitz'deki avcı kampı. A04 artık **S16'dan hemen sonra (28. satır)**; gerçek açılış kapısı ihlali **0**. (`*_quest_progress`, `fail`, `SetCanceled` gibi portlar yalnızca dal/engelleme durumudur, sıra kenarı değildir.)

**v3.1 ham XML düzeltmeleri:** `S26→M05` (S26 42, M05 43; eski `M05→S26` yönü yanlıştı — gerçek açılış M03, düğün fazı `probiha_svatba_na_semine` ve M08 Semin yakması kapatır), DLC1 `S101→S102→S104→S103` (47–50; `haste_bazilisci_vejce.xml` `svatyne.endQuest`, `haste_vrah.xml` `bazilisci_vejce.endQuest`) ve Trosky görevleri `U04`/`U06`'nın M51 sonrasından Trosky kasabası bloğuna (`U02` sonrası, 18–19. satır) alınması.

---

### Üretim notu (kanıt özeti, oyuncu satırı değil)

- **Bara / OW girişi:** `socky.Done → odemceni_openworldu → owIntroWithBaraState.Active → hibernable.Awake`; `FocusCamWithinDistance` / `actionprompt="zebrackab_podivat_se_OXQA"` («Bak»); 50 groşen `money_given`, maymuncuk `lockpick_given`, `open_codex_zebrak`, `QuestTipster Alias="Bara"` → Toraman.
- **İki dal:** `trosecko.xml` içinde `socky.odemceni_openworldu → start_mlynarske_linie` ve `jindra_muze_jit_do_kovarny`; `svatba.xml` / `pred_svatbou.xml` içinde demirci üçlüsü (`jindra_mluvil_s_kovarem_o_praci`, `jindra_prijal_prvni_kovarsky_quest`, `jindra_dokoncil_prvni_kovarsky_quest`) ile değirmen üçlüsü (`jindra_mluvil_s_mlynarem_o_praci`, `jindra_prijal_mlynarova_ucne`, `jindra_dokoncil_mlynarova_ucne`), iki varış kolu (`na_svatbu_s_kovarem`, `na_svatbu_s_konkubinou`), iki hedef görseli (`dostan_se_na_svatbu_za_pomoci_kovare`, `dostan_se_na_svatbu_za_pomoci_mlynare`), `MillerLine.State → stav_mlynarovy_linie`.
- **S00 → S01 devri:** `quest_s00_kovar_splnen` (`zbranePanaSemina.xml`, `kovar.xml`, `trosecko.xml`); M05 tetikleyicileri `jindra_dokoncil_socky` ve demirci üçlüsü; `S01.endQuest → janTlama_init`.
- **Çakıl Taşı:** `char_KUN_SEDIVKA_uiName` (Pebbles / Çakıl Taşı), `horse.xml` `tsem_sedivka`, `nakup_koni__trosecko.xml` (`odemceni_openworldu`, `hint_na_kone_od_mlynare`, `ziskana_sedivka`), `trosecko.xml` `mlynaruvUcen.hint_na_kone`, `sedivka_s_podkonnim.xml` `seq3`.
- **Toraman / İt:** `combat_tutorial_pro_pokrocile.xml` (`jindra_muze_jit_trenovat_comba`), `masterstrike_tutorial.xml` (`hrac_dokoncil_advanced_combat_tutorial`, `Duration="2h"`), `trosecko.xml` içinde `socky.odemceni_openworldu → start_s14_hledani_psa`, `hledaniPsa.xml` `M03.endQuest`, `hrac_pobil_smecku_z_hledani_psa → U08a`.
