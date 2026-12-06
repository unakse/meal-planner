# Meal Planner 2.1 — Doğrulama Raporu

## Kapsam

Bu rapor; tarif verisi, görsel eşleşmesi, porsiyon miktarları, kişi başı besin değerleri, haftalık alışveriş birleştirmesi, JavaScript sözdizimi ve GitHub Pages dağıtım dosyalarını kapsar.

## Sonuçlar

| Kontrol | Sonuç |
|---|---:|
| Toplam tarif | 216 |
| Benzersiz tarif adı / kimliği | 216 / 216 |
| Kategori | 13 |
| Yerel tarif fotoğrafı | 216 |
| Benzersiz fotoğraf SHA-256 özeti | 216 |
| Fotoğraf biçimi / boyutu | WebP / 800 × 520 |
| Eksik fotoğraf yolu | 0 |
| Temel porsiyon | Tüm tariflerde 4 kişi |
| Besin değeri kapsamı | Ana yemek + önerilen yan lezzet, kişi başı |
| Kalori aralığı | 233–1002 kcal / kişi |
| Protein aralığı | 8,2–62,6 g / kişi |
| Ana et/tavuk/balık miktarı doğrulaması | Protein içeren tariflerde toplam 350 g altı yok; çoğu 600–750 g |
| JavaScript sözdizimi | Geçerli (`app.js`, `data/meals.js`, `sw.js`) |
| Yerel HTTP testi | `index.html`, tarif verisi ve son fotoğraf için HTTP 200 |
| Alışveriş toplamı testi | Aynı kimlikteki malzemeler birleştirildi; 7 tavuk tarifinde 4.550 g tavuk doğru toplandı |
| Sıfır miktarlı kalem | Listeye eklenmiyor |

## Alışveriş listesi mantığı

- Sadece haftalık planda seçilmiş tarifler hesaba katılır.
- Yan lezzetler varsayılan olarak dahil edilir; kullanıcı kapatabilir.
- Gramlar 1.000 g üzerinde kilograma, mililitreler 1.000 ml üzerinde litreye çevrilir.
- Yumurta, limon ve sarımsak adet/diş olarak korunur.
- Zeytinyağı yemek kaşığından mililitreye dönüştürülür.
- Aynı görünen fakat farklı ürün olan malzemeler (ör. nohut, kuru fasulye, barbunya; pirinç, bulgur, şehriye) ayrı kimliklerle tutulur.
- Yoğurt, makarna, et, peynir ve benzeri ürünlerde paket satın alma önerisi gösterilir.

## Besin değeri yöntemi

Tariflerdeki yapılandırılmış malzeme gramajları; standart 100 g gıda bileşimi katsayılarıyla hesaplanır. Ana yemek ve önerilen yan lezzet toplamı dörde bölünerek kişi başı kalori, protein, karbonhidrat, yağ ve lif verilir. Bunlar yaklaşık planlama değerleridir; marka, yağ oranı, pişirme kaybı ve gerçek porsiyonlamaya göre değişebilir.

## Görsel yöntemi

Her tarif için ayrı bir yapay zekâ destekli yemek fotoğrafı üretildi ve yerel WebP dosyasına dönüştürüldü. Fotoğraflar tarif sırasına göre birebir adlandırıldı; aynı dosyanın farklı tariflerde tekrar kullanılması engellendi. Görsellerde ana yemeğin yanında önerilen cacık, salata, ayran, pilav veya yoğurtlu eşlikçi de ayrı servis olarak gösterilir.
