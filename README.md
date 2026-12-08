# Meal Planner 2.0 — Complete Visual Edition

Bu paket, **216 tarifin tamamını**, her tarife özel yüksek kaliteli yemek fotoğrafını, haftalık planı ve alışveriş listesi hesaplamasını içerir.

## Hızlı önizleme

1. Klasörü bilgisayarınıza çıkarın.
2. `ONIZLEMEYI_AC.html` dosyasına çift tıklayın.
3. Tarif kartlarını, fotoğrafları, favorileri ve haftalık planı doğrudan inceleyin.

> Dosya protokolünde tüm temel işlevler çalışır. PWA/çevrimdışı önbelleği test etmek için yerel sunucu veya GitHub Pages gerekir.

## GitHub Pages’e yükleme

1. Bu klasörün **içindeki tüm dosya ve klasörleri** mevcut `meal-planner` deponuzun köküne kopyalayın.
2. Var olan `.git` klasörünü silmeyin.
3. GitHub Desktop’ta özet alanına şunu yazın:

```text
Complete all 216 recipes with crisp dish-specific visuals
```

4. **Commit to main** ve ardından **Push origin** yapın.
5. GitHub’da **Settings → Pages → Source → GitHub Actions** seçili olsun.
6. Hazır `.github/workflows/pages.yml` iş akışı siteyi yayınlar.

## İçerik

- 216 benzersiz tarif ve 13 kategori
- 216 ayrı, yemeğe özel AI yemek fotoğrafı
- Her görsel 768 × 512 WebP; ortalama yaklaşık 94 KB
- Toplam görsel kütüphanesi yaklaşık 19,8 MB
- Görseller yalnızca ihtiyaç oldukça yüklenir (`loading="lazy"`)
- Türkçe, responsive arayüz; açık/koyu tema
- Arama, kategori filtreleri, sıralama ve favoriler
- Yedi günlük otomatik veya elle planlama
- Seçilen 2/4/6/8 kişiye göre birleşen alışveriş listesi
- Kişi başı kalori, protein, karbonhidrat, yağ ve lif tahminleri
- PWA manifesti, Service Worker ve GitHub Pages iş akışı

## Görsel kalite kontrolü

`ALL_216_IMAGES_CONTACT_SHEET.jpg`, 216 görseli tek sayfada hızlıca incelemek için eklenmiştir. Uygulamanın kendisi de aynı `assets/photos/` dosyalarını kullanır; önizleme ile yayın paketi arasında farklı görsel kaynağı yoktur.

## Beslenme notu

Besin değerleri ve porsiyonlar planlama amaçlı yaklaşık değerlerdir; marka, pişirme yöntemi ve gerçek porsiyona göre değişir. Tıbbi beslenme önerisi değildir.
