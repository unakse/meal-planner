# Test Raporu — Onaylı Görsel Sürüm

## Otomatik doğrulamalar

- `data/meals.json`: 216 tarif doğrulandı.
- Büyük tarif görselleri: 216 dosya, her biri 1536×1024 WebP.
- Kart görselleri: 216 dosya, her biri 768×512 WebP.
- Büyük görseller: 216 benzersiz SHA-256 özeti.
- Her tarifin hem kart hem detay dosya yolu fiziksel olarak doğrulandı.
- `app.js`, `data/meals.js` ve `sw.js` Node sözdizimi kontrolünden geçti.
- Eski `avif/800` ve `avif/1920` seçim yolları uygulama kodundan kaldırıldı.
- Önizleme dosyası ile üretim `index.html` içeriği birebir aynı.
- Hızlı HTML önizlemesinde onaylanan sekiz kaynak görselin baytları karşılık gelen gerçek tariflerde aynen korundu.
- Service Worker önbelleği `meal-planner-approved-visuals-v1` olarak yenilendi.

## Görsel eşleşme

Onaylı kaynak fotoğraflar şu gerçek tariflere taşındı: Klasik Burger, Penne Arrabbiata, Izgara Köfte, Sebzeli Pizza, Limonlu Tavuk, Izgara Tavuk Göğsü, Domates Çorbası ve Mercimek Çorbası.

Kalan 208 tarifin kendine özgü yemek eşleşmesi korunmuş; kadraj 3:2 oranına, aydınlık editoryal tona ve yüksek kaliteli WebP çıktısına dönüştürülmüştür.
