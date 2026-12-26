# KCD2 Türkçe Çeviri Rehberi — v2.0.0 (Tek Kaynak Paket)

Kingdom Come: Deliverance II için **filtresiz ham kaynak taramasından** üretilmiş Türkçe görev, rota, bağlantı, eşya ve harita verisi + tek dosyalık çevrimdışı arşiv arayüzü.

- **Canlı site:** https://arneasplus.github.io/kcd2-turkce--rehber/
- **Yol haritası (ayrıntılı pencere tablosu):** [`YOL_HARITASI.md`](YOL_HARITASI.md)
- **Sürüm:** `2.0.0` · **Doğrulama:** `manifest.json` (her dosya için SHA-256 + bayt)

---

## 1. Paket yapısı (25 dosya)

`manifest.json` içinde mühürlü **20 ana + 4 `_denetim`** dosyası vardır; ZIP ayrıca `manifest.json` içerir → **25 girdi**, disk kökü ile birebir senkron.

| Rol | Dosya | İçerik |
|---|---|---|
| Tek kaynak | `kcd2_gorevler_tr.json` | 242 görev (227 kodlu + 15 kodsuz), veren/aktifleştiren, risk, `medya` (76 görsel referansı) |
| Tek kaynak | `kcd2_rota_tr.json` | 242 satır canonik sıra + `order`, `kullanicinin_isaretledigi_duzeltmeler` (16), `mekan_komsulugu` (20 grup), `derin_port_kanitlari` (7), `kodsuz_rehber_adlari` |
| Tek kaynak | `kcd2_baglantilar_tr.json` | Görev↔harita/NPC/POI/başarım bağları, `sureli_gorevler` (P0 + 15 kanıt), `ek_katmanlar` (`gorev_ici_gorev_diyaloglari_tr` 15, `gorev_ezen_iptal_akisi_tr` 16, `modul_alan_eklemeleri` 10) |
| Adımlar | `kcd2_quest_adimlari_tr.json` | 242 kayıt, **2.170 Türkçe adım**; 205 görevde adım var, **37 görevde ham kaynakta objective yok** |
| Harita | `kcd2_harita_katmani.json`, `kcd2_harita_kalibrasyon.json` | 4 harita, `level.xml` ile kalibreli 23 yerleşim pini, `ui_map_label.xml` / `ui_local_maps.xml` |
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

## 3. Koordinat sınırı (dürüst not)

`Tables.pak` içindeki 1.738 XML taranmıştır: NPC/görev-veren için doğrudan `(x, y, z)` **yoktur**.

- `ui_map_label.xml` (23), `ui_local_maps.xml` (25), `level.xml` (15): yerleşim merkezi/sınır ve harita kalibrasyonu → **23 kalibreli yerleşim pini** üretildi.
- `skald_location.xml` (382): `skald_position="x;y"` var ama `skald_location_id` başka hiçbir tabloda geçmiyor → **sahte pin üretilmedi**.
- `soul*.xml` (167), `skald_character.xml` (1.162): yalnızca kimlik/rol/fraksiyon.
- Gerçek NPC sokak/ev konumu CryEngine seviye/katman (entity) dosyalarındadır; bu depoda o dosyalar yoktur.

Bu yüzden harita, görevi verenin bağlı olduğu **yerleşim pini** üzerinden çalışır.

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

Bilinen veri sınırları: 37 görevde ham kaynakta objective/adım yok; 197 görevde açık `questgiver` alias'ı yok (45 alias'lı görevin 13'ü kanıtla düzeltildi, 5 şüpheli kasıtlı bırakıldı); 3 kodsuz ad için uydurma resmî ad üretilmedi (`resmi_ad: false`, `oyuncu_gosteriminde: false`).

---

## 5. Telif

Bu proje bağımsız bir Türkçe veri derlemesi/rehberidir; Kingdom Come: Deliverance II ve ilgili ad, metin ve görsellerin tüm hakları sahiplerine (Warhorse Studios a.s. / Plaion) aittir. Oyun dosyalarından türetilen içerik yalnızca kişisel, ticari olmayan başvuru/arşiv amacıyla sunulur; resmî bir bağlantı veya onay iddiası değildir. Kod ve derleme katmanı için [`LICENSE`](LICENSE) dosyasına bak.
