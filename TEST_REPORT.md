# Meal Planner 2.0 — Doğrulama Raporu

## Sonuç özeti

- Tarif sayısı: **216**
- Kategori sayısı: **14**
- Benzersiz tarif adı: **216**
- Benzersiz görsel yolu: **216**
- Dosya özetiyle benzersiz görsel: **216**
- Algısal özetle benzersiz görsel: **216**
- Eksik görsel: **0**
- Standart porsiyon: **4 kişi**
- Kişi başı kalori aralığı: **300–1042 kcal**
- Kişi başı protein aralığı: **9,6–81,5 g**

## Kontroller

### Tasarım ve görsel

- Meal Planner 2.0'ın koyu yeşil, krem ve turuncu görsel dili korundu.
- Ana kahraman alanı, koleksiyon kartları, filtreler, tarif kartları, plan ve alışveriş bölümleri responsive olarak düzenlendi.
- 14 kategori için yemek odaklı AI fotoğraf sayfaları üretildi ve tariflere ayrı yerel WebP dosyaları olarak uygulandı.
- 216 görselin dosya özeti ve algısal özeti ayrı bulundu; birebir görsel tekrarı tespit edilmedi.
- Her tarif görselinin erişilebilir alternatif metninde yemek ve önerilen yan lezzet bulunuyor.

### Porsiyon ve besin değeri

- Tariflerin tamamı 4 kişilik yapılandırılmış malzemeler içeriyor.
- Et, tavuk ve benzeri ana proteinli tariflerde önceki 100 g/4 kişi sorunu için otomatik denetim uygulandı.
- Örnek kontrol: **Etli Nohut** tarifinde 4 kişi için **450 g dana kuşbaşı + 360 g nohut** bulunuyor.
- Kalori, protein, karbonhidrat, yağ ve lif değerleri ana yemek ve yan lezzet malzemelerinden kişi başına hesaplandı.
- Tarif ekranındaki 2/4/6/8 kişi seçimi malzeme miktarlarını oransal olarak ölçekliyor; kişi başı besin değeri değişmiyor.

### Alışveriş listesi

- Hesaplama yalnızca haftalık plandaki tarifler üzerinden yapılıyor.
- Evdeki kişi sayısı 2/4/6/8 olduğunda bütün miktarlar aynı oranla ölçekleniyor.
- Yan lezzet malzemeleri varsayılan olarak dahil; kullanıcı kapatabiliyor.
- Gramlar kilogram, mililitreler litre biçimine otomatik dönüştürülüyor.
- Nohut, kuru fasulye, barbunya, pirinç, bulgur, şehriye ve makarna ayrı ürün anahtarlarıyla tutuluyor.
- Yedi tariflik örnek plan testinde 25 alışveriş kalemi üretildi; 360 g nohut ve 360 g barbunya ayrı kaldı.

### Teknik

- `app.js`: JavaScript sözdizimi başarılı
- `data/meals.js`: JavaScript sözdizimi başarılı
- HTML içindeki yerel dosya referansları: başarılı
- Uygulama içi tekil DOM kimliği referansları: başarılı
- Yerel HTTP testleri: 7/7 başarılı
- Test edilen yollar: ana sayfa, HTML, CSS, uygulama JavaScript'i, tarif verisi, hero görseli ve son tarif görseli
- GitHub Pages iş akışı ve göreli yollar mevcut

## Sınırlar

Besin değerleri gıda bileşimi ortalamalarından üretilen yaklaşık planlama değerleridir; marka ve pişirme kaybı gibi değişkenler nedeniyle klinik hassasiyet iddiası taşımaz. Yayından sonra gerçek telefon, Edge ve Safari üzerinde son kullanıcı kabul kontrolü önerilir.
