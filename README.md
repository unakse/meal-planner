# Meal Planner 2.0 — Hızlı ve yüksek kaliteli görsel sürümü

Meal Planner 2.0'ın beğenilen koyu yeşil ve turuncu vurgulu tasarımı, 216 tarif, porsiyonlar, besin değerleri ve alışveriş hesapları korunmuştur. Görseller artık sabit 4K dosyalar yerine cihazın ekranına göre seçilen yüksek kaliteli AVIF/WebP dosyalarıyla sunulur.

## Bu sürümde neler var?

- **216 benzersiz tarif**, 14 kategori
- Her tarif için yemeğe ve önerilen yan lezzete uygun görsel
- Kartlar için 720 px AVIF, yüksek yoğunluklu ekranlar ve tarif penceresi için 1440 px AVIF
- AVIF desteklemeyen tarayıcılar için 960 px WebP geri dönüşü
- Ana sayfada 960, 1600 ve 2400 px AVIF seçenekleri ile 1600 px WebP geri dönüşü
- Tarayıcının ekranına uygun dosyayı seçmesi için `<picture>`, `srcset` ve `sizes`
- Kart görsellerinde gecikmeli yükleme, asenkron kod çözme ve düşük indirme önceliği
- 216 görseli ilk açılışta indirmeyen, ziyaret edildikçe önbelleğe alan Service Worker
- Bütün tariflerde varsayılan **4 kişilik gerçekçi miktarlar**
- Tarif ekranında 2, 4, 6 veya 8 kişiye otomatik ölçekleme
- Kalori, protein, karbonhidrat, yağ ve lif değerleri **kişi başına**
- Yedi günlük haftalık plan, akıllı alışveriş listesi, favoriler, filtreler ve koyu tema
- Mobil uyumlu PWA ve hazır GitHub Pages iş akışı

## Performans sonucu

- Tarif görselleri: 720 × 405 AVIF ortalama **23,8 KB**
- Yüksek çözünürlüklü tarif görselleri: 1440 × 810 AVIF ortalama **67,2 KB**
- WebP geri dönüşleri: 960 × 540 ortalama **56,0 KB**
- Optimize görsel kütüphanesi: **32,36 MB**
- Önceki sabit 4K görsel kütüphanesi: **116,57 MB**
- Görsel kütüphanesi küçülmesi: **%72,2**
- Yerel kritik ilk ekran yükü: mobilde yaklaşık **420 KB**, masaüstünde yaklaşık **496 KB** (HTTP sıkıştırması hariç)

Ayrıntılar için `IMAGE_OPTIMIZATION.md` dosyasına bakın.

## GitHub'daki mevcut siteyi güncelleme

1. `Meal-Planner-2.0-Optimized` klasörünün **içindeki tüm dosya ve klasörleri** seçin.
2. Bilgisayarınızdaki mevcut `meal-planner` depo klasörünün içine kopyalayın.
3. Windows sorarsa **Hedefteki dosyaları değiştir** seçeneğini kullanın.
4. Mevcut `.git` klasörünü silmeyin.
5. GitHub Desktop'ı açın.
6. Summary alanına şunu yazın: `Optimize Meal Planner images for instant loading`
7. **Commit to main**, ardından **Push origin** düğmesine basın.
8. GitHub Actions, `.github/workflows/pages.yml` ile siteyi otomatik yayımlar.

> Eski 4K pakette bulunup bu pakette kaldırılmış dosyalar GitHub klasörünüzde kalırsa GitHub Desktop'ta silinmiş olarak görünmeleri gerekir. Özellikle eski `4K_UPGRADE.md` dosyasını ve artık kullanılmayan görselleri bırakmayın.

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
│   ├── hero-960.avif
│   ├── hero-1600.avif
│   ├── hero-2400.avif
│   ├── hero.webp
│   ├── icon.svg
│   └── photos/
│       ├── *.webp            # 216 adet 960 px geri dönüş
│       └── avif/
│           ├── 720/          # 216 adet hızlı kart görseli
│           └── 1440/         # 216 adet yüksek çözünürlüklü görsel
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
