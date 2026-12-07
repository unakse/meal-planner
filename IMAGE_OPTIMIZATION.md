# Görsel sistemi

- Kart kaynakları: `assets/photos/webp/768/` — 768×512 WebP, quality 89
- Detay kaynakları: `assets/photos/` — 1536×1024 WebP, quality 91
- Tüm kaynaklar 3:2 oranında; kart ve detay görünümü aynı fotoğrafı kullanır.
- `srcset` ve `sizes` tarayıcının kartta küçük, modalda büyük kaynağı seçmesini sağlar.
- İlk 16 kart dışında görseller `loading=lazy` davranışıyla yalnızca gerektiğinde indirilir.
- Eski AVIF türevleri bilerek kaldırıldı; kalite farkına ve eski dosya seçimine yol açmaları engellendi.
