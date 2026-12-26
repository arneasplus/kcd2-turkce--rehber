# KCD2 Türkçe Çeviri Rehberi — v2.1.1 (Tek Kaynak Paket)

Kingdom Come: Deliverance II için **filtresiz ham kaynak taramasından** üretilmiş Türkçe görev, rota, bağlantı, eşya ve harita verisi + tek dosyalık çevrimdışı arşiv arayüzü.

- **Canlı site:** https://arneasplus.github.io/kcd2-turkce--rehber/
- **Yol haritası (ayrıntılı pencere tablosu):** [`YOL_HARITASI.md`](YOL_HARITASI.md)
- **Sürüm:** `2.1.1` · **Doğrulama:** `manifest.json` (her dosya için SHA-256 + bayt)

---

## 1. Paket yapısı (26 dosya)

`manifest.json` içinde mühürlü **21 ana + 4 `_denetim`** dosyası vardır; ZIP ayrıca `manifest.json` içerir → **26 girdi**, disk kökü ile birebir senkron.

| Rol | Dosya | İçerik |
|---|---|---|
| Tek kaynak | `kcd2_gorevler_tr.json` | 242 görev (227 kodlu + 15 kodsuz), veren/aktifleştiren, risk, `medya` (76 görsel referansı), `harita_pin` (215/242 görev, `harita_dosyalari` 4 harita) |
| Tek kaynak | `kcd2_rota_tr.json` | 242 satır canonik sıra + `order`, `kullanicinin_isaretledigi_duzeltmeler` (16), `mekan_komsulugu` (20 grup), `derin_port_kanitlari` (7), `kodsuz_rehber_adlari` |
| Tek kaynak | `kcd2_baglantilar_tr.json` | Görev↔harita/NPC/POI/başarım bağları, `sureli_gorevler` (P0 + 15 kanıt), `ek_katmanlar`, `level_gorev_pinleri` (242 satır, 92 gerçek görev / 3.571 bağlı entity pini) |
| Adımlar | `kcd2_quest_adimlari_tr.json` | 242 kayıt, **2.170 Türkçe adım**; 205 görevde adım var, **37 görevde ham kaynakta objective yok** |
| Harita | `kcd2_harita_katmani.json`, `kcd2_harita_kalibrasyon.json`, `moduller/kcd2_level_koordinat_tam_filtresiz.json` | 4 harita, 23 kalibreli yerleşim pini, 116 Klášter + 26 dükkân pini, 28 eğitmen koordinatı, **14.924 resmi CryEngine level entity** |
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
- **v2.1.1:** oyunun ham CryEngine seviye katmanları (`trose.7z` 1.406, `kutno.7z` 2.771, `klast.7z` 166 XML) filtresiz taranarak **14.924 resmi entity** çıkarıldı; `world_xyz → norm_xy` kalibrasyonuyla 242 görevin tamamı için `harita_pin` üretildi: **92 görev gerçek level entity** (3.571 bağlı pin), **123 görev yerleşim/bölge yedeği**, **27 görevde harita yok** (Prolog/ara sahne/bölge bağımsız). Ek olarak **116 Klášter**, **26 dükkân** ve **28/78 eğitmen** koordinatı bağlandı.
- Örnek ham teyit: `S00` → `trose/layers/kovar_4158a7b9-….xml` `<Entity Name="ttro_kovar" Pos="2407.865,2596.311,209.8705" EntityClass="NPC">`; Klášter `BedTrigger9[…]` → `klast/layers/_common_396789ce-….xml` `Pos="1385.994,991.6946,26.70533"`.
- `klaster_ic.webp` için kaynakta ayrı pin çapası yoktur (**0 pin**); uydurma koordinat eklenmedi.

Arayüzde her görev kartındaki **📍 Konum İğnesi** butonu `harita_pin` koordinatına 220% yakınlaştırarak odaklanır; iğne olarak oyunun **Kontrol Noktası ekle/sil** işaretindeki 3’lü kırmızı toplu pini (`icons/map/checkpoint_icon.png`, 64×64) kullanılır; +/− düğmeleri haritayı gerçekten büyütüp küçültür, **tek ana iğne** + küçük kırmızı ikincil entity noktaları gösterilir; **Haritalar (Pinli)** sekmesinde katmanlar ayrı ayrı açılıp kapatılabilir.

---

## 4. Doğrulama

```bash
python3 - <<'PY'
import json, hashlib, zipfile
m = json.load(open('manifest.json', encoding='utf-8'))
ents = m['ana_dosyalar'] + m['denetim_dosyalari']
for e in ents:
    b = open(e['yol'], 'rb').read()
    assert len(b) == e['bayt'] and hashlib.sha256(b).hexdigest() == e['sha256'], e['yol']
z = zipfile.ZipFile('kcd2_proje_tum_jsonlar.zip')
assert set(z.namelist()) == {e['yol'] for e in ents} | {'manifest.json'}
print('OK:', len(ents), 'mühürlü dosya + manifest, ZIP senkron')
PY
```

Bilinen veri sınırları: 37 görevde ham kaynakta objective/adım yok; 197 görevde açık `questgiver` alias'ı yok (45 alias'lı görevin 13'ü kanıtla düzeltildi, 5 şüpheli kasıtlı bırakıldı); 3 kodsuz ad için uydurma resmî ad üretilmedi (`resmi_ad: false`, `oyuncu_gosteriminde: false`); 27/242 görevde harita pini yok; 50/78 eğitmen ve 145/171 dükkân için doğrudan entity adı eşleşmedi (NPC/meslek köprüsü kurulmadı); `klaster_ic` 0 pin; 382 `skald_location` POI'si çapraz anahtar olmadığı için bağlanamadı.

---

## 5. Telif

Bu proje bağımsız bir Türkçe veri derlemesi/rehberidir; Kingdom Come: Deliverance II ve ilgili ad, metin ve görsellerin tüm hakları sahiplerine (Warhorse Studios a.s. / Plaion) aittir. Oyun dosyalarından türetilen içerik yalnızca kişisel, ticari olmayan başvuru/arşiv amacıyla sunulur; resmî bir bağlantı veya onay iddiası değildir. Kod ve derleme katmanı için [`LICENSE`](LICENSE) dosyasına bak.
