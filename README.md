# Meal Planner 2.0 — Crisp görsel sürümü

Meal Planner 2.0'ın beğenilen koyu yeşil ve turuncu vurgulu tasarımı, 216 tarif, porsiyonlar, besin değerleri ve alışveriş hesapları korunmuştur. Yumuşak görünen eski türevler kaldırılmış; bütün yemek görselleri daha güçlü ayrıntı, yerel kontrast ve kontrollü keskinlik için yeniden işlenmiştir. Tarayıcı cihazın ekranına göre yüksek kaliteli AVIF/WebP dosyasını seçer.

## Bu sürümde neler var?

- **216 benzersiz tarif**, 14 kategori
- Her tarif için yemeğe ve önerilen yan lezzete uygun görsel
- Kartlar için 800 px AVIF, yüksek yoğunluklu ekranlar ve tarif penceresi için 1920 px AVIF
- AVIF desteklemeyen tarayıcılar için 1200 px WebP geri dönüşü
- Ana sayfada 1200, 1920 ve 2880 px AVIF seçenekleri ile 1920 px WebP geri dönüşü
- Tarayıcının ekranına uygun dosyayı seçmesi için `<picture>`, `srcset` ve `sizes`
- Kart görsellerinde gecikmeli yükleme, asenkron kod çözme ve düşük indirme önceliği
- 216 görseli ilk açılışta indirmeyen, ziyaret edildikçe önbelleğe alan Service Worker
- Bütün tariflerde varsayılan **4 kişilik gerçekçi miktarlar**
- Tarif ekranında 2, 4, 6 veya 8 kişiye otomatik ölçekleme
- Kalori, protein, karbonhidrat, yağ ve lif değerleri **kişi başına**
- Yedi günlük haftalık plan, akıllı alışveriş listesi, favoriler, filtreler ve koyu tema
- Mobil uyumlu PWA ve hazır GitHub Pages iş akışı

## Kalite ve performans sonucu

- Kart görselleri: 800 × 450 AVIF, ortalama **51,2 KB**
- Yüksek çözünürlüklü tarif görselleri: 1920 × 1080 AVIF, ortalama **175,3 KB**
- WebP geri dönüşleri: 1200 × 675, ortalama **123,6 KB**
- Toplam görsel kütüphanesi: **79.031.016 bayt**
- Aynı 1440 px görünümde bütün 216 görselin ölçülen ortalama kenar netliği önceki pakete göre **3,50 kat** yükseldi.
- Kartlar hâlâ gecikmeli yüklenir; 216 görselin tamamı ilk açılışta indirilmez.

Ayrıntılar için `IMAGE_OPTIMIZATION.md` dosyasına bakın.

## GitHub'daki mevcut siteyi güncelleme

1. `Meal-Planner-2.0-Crisp` klasörünün **içindeki tüm dosya ve klasörleri** seçin.
2. Bilgisayarınızdaki mevcut `meal-planner` depo klasörünün içine kopyalayın.
3. Windows sorarsa **Hedefteki dosyaları değiştir** seçeneğini kullanın.
4. Mevcut `.git` klasörünü silmeyin.
5. GitHub Desktop'ı açın.
6. Summary alanına şunu yazın: `Replace blurry images with crisp responsive assets`
7. **Commit to main**, ardından **Push origin** düğmesine basın.
8. GitHub Actions, `.github/workflows/pages.yml` ile siteyi otomatik yayımlar.

> Eski `assets/photos/avif/720` ve `assets/photos/avif/1440` klasörlerini bırakmayın. Yeni sürüm bunların yerine `800` ve `1920` klasörlerini kullanır. Service Worker sürümü de değiştiği için yayın sonrası bir kez `Ctrl+F5` (macOS: `Cmd+Shift+R`) ile yenileyin.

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
│   ├── hero-1200.avif
│   ├── hero-1920.avif
│   ├── hero-2880.avif
│   ├── hero.webp
│   ├── icon.svg
│   └── photos/
│       ├── *.webp            # 216 adet 1200 px geri dönüş
│       └── avif/
│           ├── 800/          # 216 adet hızlı ve net kart görseli
│           └── 1920/         # 216 adet yüksek çözünürlüklü detay görseli
├── .github/workflows/pages.yml
├── manifest.json
├── sw.js
├── IMAGE_OPTIMIZATION.md
├── IMAGE_CHECKSUMS.sha256
├── README.md
└── TEST_REPORT.md
```

## Veri ve gizlilik

Favoriler, haftalık plan, alışveriş işaretleri, kişi sayısı ve tema seçimi yalnızca tarayıcının `localStorage` alanında tutulur. Bir sunucuya gönderilmez. Tarayıcı verileri temizlenirse kişisel plan da silinir.

## Besin değeri notu

Değerler, yapılandırılmış malzeme miktarlarından hesaplanan **planlama amaçlı yaklaşık değerlerdir**. Marka, ürün, pişirme yöntemi ve servis miktarı sonucu değiştirebilir. Tıbbi beslenme veya diyetisyen önerisi değildir.
