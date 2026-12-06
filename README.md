# Meal Planner 2.1

GitHub Pages için bağımlılıksız, Türkçe haftalık yemek planlayıcı.

## Bu sürümde düzeltilenler

- **216 tarifin her biri için ayrı, yerel ve tarif adıyla eşleşen görsel** üretildi. Görselin üzerinde önerilen yan lezzet de bulunur; başka tarife ait ilgisiz fotoğraf tekrarları yoktur.
- Her tarifte **4 kişilik gerçekçi ölçüler** kullanılır. Et/tavuk/balık ana yemeklerinde temel protein miktarı çoğunlukla 600–750 g aralığındadır.
- Kalori, protein, karbonhidrat, yağ ve lif değerleri, yapılandırılmış malzemelerin yaklaşık besin bileşiminden hesaplanıp **kişi başına** verilir. Değer, ana yemek ile önerilen yan lezzetin toplamını kapsar.
- Haftalık alışveriş listesi yalnızca plandaki yemekleri toplar; aynı malzemeleri birleştirir, gramı kilograma ve mililitreyi litreye çevirir. Uygun ürünlerde paket satın alma önerisi gösterilir.
- Yan lezzetlerin alışveriş listesine dahil edilmesi açılıp kapatılabilir.
- 2, 4, 6 veya 8 kişi için malzeme miktarı tarif penceresinde ölçeklenebilir; veri setinin temel ölçüsü 4 kişidir.

## Yayınlama

1. Bu klasörün **içindeki tüm dosyaları** mevcut `meal-planner` depo klasörünün köküne kopyalayın. `.git` klasörünü silmeyin.
2. GitHub Desktop'ta değişiklikleri `Meal Planner 2.1 recipe and nutrition corrections` özetiyle commit edin.
3. `Push origin` düğmesine basın.
4. Depoda **Settings → Pages → Source: GitHub Actions** seçili olmalıdır.

## Yerel test

```bash
python3 -m http.server 8080
```

Ardından `http://localhost:8080` adresini açın.

## Veri notu

Besin değerleri tıbbi öneri değildir; standart gıda bileşimlerinin yaklaşık değerleridir. Marka, pişirme kaybı ve porsiyonlamaya göre farklılık gösterebilir.
