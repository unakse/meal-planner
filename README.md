# Meal Planner 2.0 — Düzeltilmiş Sürüm

Meal Planner 2.0'ın sıcak, koyu yeşil ve turuncu vurgulu tasarımı korunarak; tarif fotoğrafları, 4 kişilik miktarlar, kişi başı besin değerleri ve haftalık alışveriş hesabı yeniden düzenlendi.

## Bu sürümde neler var?

- **216 benzersiz tarif**, 14 kategori
- **216 benzersiz, yerel WebP yemek görseli**
- Görsellerde yemekle uyumlu cacık, salata, pilav, yoğurt, ekmek veya sebze gibi yan lezzetler
- Bütün tariflerde varsayılan **4 kişilik miktarlar**
- Tarif ekranında 2, 4, 6 veya 8 kişiye otomatik ölçekleme
- Kalori, protein, karbonhidrat, yağ ve lif değerleri **kişi başına**
- Besin değerlerinde ana yemek ile önerilen yan lezzet birlikte değerlendirilir
- Yedi günlük haftalık plan ve dengeli otomatik plan
- Alışveriş listesinde yalnızca haftalık plandaki yemekler
- Evdeki kişi sayısına göre alışveriş miktarlarını ölçekleme
- Aynı ürünü birleştirme ve g/kg, ml/L dönüşümü
- Nohut, kuru fasulye, barbunya, pirinç, bulgur, şehriye ve makarna için ayrı ürün anahtarları
- Yan lezzet malzemelerini listeye dahil etme/kapatma
- Favoriler, arama, kategori/süre filtreleri, sıralama ve koyu tema
- Mobil uyumlu arayüz, PWA ve GitHub Pages iş akışı

## GitHub'daki mevcut siteyi güncelleme

1. `Meal-Planner-2.0-Corrected` klasörünün **içindeki tüm dosya ve klasörleri** seçin.
2. Bilgisayarınızdaki mevcut `meal-planner` depo klasörünün içine kopyalayın.
3. Windows sorarsa **Hedefteki dosyaları değiştir** seçeneğini kullanın.
4. Mevcut `.git` klasörünü silmeyin.
5. GitHub Desktop'ı açın.
6. Summary alanına şunu yazın: `Restore Meal Planner 2.0 and correct recipes`
7. **Commit to main**, ardından **Push origin** düğmesine basın.
8. GitHub Actions, `.github/workflows/pages.yml` ile siteyi otomatik yayımlar.

## Yerelde açma

Service Worker ve göreli yolları doğru test etmek için klasörün içinde bir terminal açın:

```bash
python3 -m http.server 8080
```

Ardından `http://localhost:8080` adresini açın.

## Proje yapısı

```text
.
├── index.html
├── styles.css
├── app.js
├── data/
│   ├── meals.js
│   └── meals.json
├── assets/
│   ├── hero.webp
│   ├── icon.svg
│   └── photos/              # 216 yerel tarif görseli
├── .github/workflows/pages.yml
├── manifest.json
├── sw.js
├── README.md
└── TEST_REPORT.md
```

## Veri ve gizlilik

Favoriler, haftalık plan, alışveriş işaretleri, kişi sayısı ve tema seçimi yalnızca tarayıcının `localStorage` alanında tutulur. Bir sunucuya gönderilmez. Tarayıcı verileri temizlenirse kişisel plan da silinir.

## Besin değeri notu

Değerler, yapılandırılmış malzeme miktarlarından hesaplanan **planlama amaçlı yaklaşık değerlerdir**. Marka, ürün, pişirme yöntemi ve servis miktarı sonucu değiştirebilir. Tıbbi beslenme veya diyetisyen önerisi değildir.
