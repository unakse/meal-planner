# Crisp görsel mimarisi

Bu sürüm, önceki paketteki yumuşak 720/1440 px türevleri kaldırır. Bütün yemek kompozisyonları yeniden örneklenmiş, yerel kontrastı artırılmış ve kontrollü keskinleştirme uygulanmış yeni 800/1920 px çıktılarla sunulur. Tarayıcı cihazın ekran genişliğine göre doğru dosyayı seçer.

## Tarif görselleri

Her tarif için üç yerel dosya vardır:

- `assets/photos/avif/800/`: kartlar ve küçük ekranlar için 800 × 450 AVIF
- `assets/photos/avif/1920/`: Retina ekranlar ve tarif penceresi için 1920 × 1080 AVIF
- `assets/photos/*.webp`: AVIF desteklemeyen tarayıcılar için 1200 × 675 WebP

`<picture>`, `srcset` ve `sizes` sayesinde tarayıcı yalnızca ihtiyacı olan dosyayı indirir. Kartlar `loading="lazy"`, `decoding="async"` ve düşük indirme önceliği kullanır. Tarif penceresi açıldığında yüksek çözünürlüklü sürüm yüksek öncelikle yüklenir.

## Ana sayfa görseli

Kahraman görselinin 1200, 1920 ve 2880 piksel genişlikte AVIF sürümleri vardır. İlk ekran görseli önceden bildirilir ve tarayıcı ekranına uygun olan tek sürümü seçer. 1920 × 1080 WebP dosyası geriye dönük uyumluluk sağlar.

## Önbellek

Service Worker yalnızca çekirdek uygulama dosyalarını kurulum sırasında önbelleğe alır. 216 tarif görselinin tamamı ilk açılışta indirilmez. Görseller ziyaret edildikçe `stale-while-revalidate` yaklaşımıyla önbelleğe eklenir.

## Ölçülen dosya boyutları

- 800 px AVIF tarif görseli ortalaması: **51,2 KB**
- 1920 px AVIF tarif görseli ortalaması: **175,3 KB**
- 1200 px WebP geri dönüş ortalaması: **123,6 KB**
- Tüm görsel kütüphanesi: **79.031.016 bayt**
- 216 görselde aynı 1440 px görünüm için ortalama netlik artışı: **3,50 kat**

Görsel kalite önceki sürüme göre bilinçli olarak yükseltilmiştir; buna rağmen tarif görselleri sayfa aşağı kaydırıldıkça yüklenir ve 216 dosyanın tamamı ilk açılışta indirilmez.
