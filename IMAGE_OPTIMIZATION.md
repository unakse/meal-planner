# Görsel performans mimarisi

Bu sürüm, tüm cihazlara tek bir 4K dosya göndermek yerine tarayıcının ekran genişliğine göre doğru dosyayı seçmesini sağlar.

## Tarif görselleri

Her tarif için üç yerel dosya vardır:

- `assets/photos/avif/720/`: kartlar ve küçük ekranlar için 720 × 405 AVIF
- `assets/photos/avif/1440/`: Retina ekranlar ve tarif penceresi için 1440 × 810 AVIF
- `assets/photos/*.webp`: AVIF desteklemeyen tarayıcılar için 960 × 540 WebP

`<picture>`, `srcset` ve `sizes` sayesinde tarayıcı yalnızca ihtiyacı olan dosyayı indirir. Kartlar `loading="lazy"`, `decoding="async"` ve düşük indirme önceliği kullanır. Tarif penceresi açıldığında yüksek çözünürlüklü sürüm yüksek öncelikle yüklenir.

## Ana sayfa görseli

Kahraman görselinin 960, 1600 ve 2400 piksel genişlikte AVIF sürümleri vardır. İlk ekran görseli önceden bildirilir ve tarayıcı ekranına uygun olan tek sürümü seçer. 1600 × 900 WebP dosyası geriye dönük uyumluluk sağlar.

## Önbellek

Service Worker yalnızca çekirdek uygulama dosyalarını kurulum sırasında önbelleğe alır. 216 tarif görselinin tamamı ilk açılışta indirilmez. Görseller ziyaret edildikçe `stale-while-revalidate` yaklaşımıyla önbelleğe eklenir.

## Ölçülen dosya boyutları

- 720 px AVIF tarif görseli ortalaması: **23,8 KB**
- 1440 px AVIF tarif görseli ortalaması: **67,2 KB**
- 960 px WebP geri dönüş ortalaması: **56,0 KB**
- Tüm optimize görsel kütüphanesi: **32,36 MB**
- Önceki sabit 4K görsel kütüphanesi: **116,57 MB**
- Görsel kütüphanesinde azalma: **%72,2**

Ana sayfanın yerel kritik dosyaları, HTTP sıkıştırması hariç, mobilde yaklaşık **420 KB**, masaüstünde yaklaşık **496 KB** düzeyindedir. Tarif görselleri sayfa aşağı kaydırıldıkça yüklenir.
