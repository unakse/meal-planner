# Meal Planner

Çalışan anne babalar için tasarlanmış, tamamen web tabanlı ve mobil uyumlu haftalık yemek planlayıcı.

![Meal Planner](assets/images/spagetti-bolonez.svg)

## Özellikler

- **112 farklı öğün:** burger, pizza, köfte, tavuk, balık, sebze ve 20 farklı makarna seçeneği
- **Hızlı tarifler:** tüm öğünler 15–45 dakikada hazırlanır
- **Her tarifte görsel:** dış servise bağlı olmayan, hızlı yüklenen yerel SVG yemek illüstrasyonları
- **Akıllı arama ve filtreler:** kategori, hazırlama süresi, kalori ve ada göre sıralama
- **Tarif detayları:** 4 kişilik malzeme listesi, adımlar, kalori ve protein bilgisi
- **Haftalık plan:** yedi gün için akşam yemeği seçimi veya tek tıkla dengeli otomatik plan
- **Alışveriş listesi:** planlanan tariflerin malzemelerinden otomatik liste, işaretleme ve kopyalama
- **Favoriler:** sevilen tarifleri tarayıcıda saklama
- **PWA:** destekleyen cihazlarda ana ekrana kurulabilir ve ziyaret edilen içerikler çevrimdışı açılabilir
- **Koyu tema:** kullanıcının tercihi tarayıcıda saklanır
- **Responsive:** telefon, tablet, Mac ve Windows tarayıcılarına uyumlu
- **Bağımlılıksız:** kurulum, npm veya derleme gerekmez

## GitHub Pages ile yayınlama

### Seçenek 1 — GitHub Actions (önerilen)

1. GitHub’da yeni ve boş bir depo oluşturun. Örnek ad: `meal-planner`.
2. Bu paketin **içindeki tüm dosya ve klasörleri** deponun kök dizinine yükleyin. `index.html` doğrudan kökte görünmelidir.
3. Deponuzda **Settings → Pages** sayfasını açın.
4. **Build and deployment → Source** alanında **GitHub Actions** seçin.
5. `main` dalına yükleme tamamlandığında paketteki `.github/workflows/pages.yml` iş akışı siteyi otomatik yayınlar.
6. Yayın adresi genellikle `https://KULLANICI-ADINIZ.github.io/meal-planner/` biçimindedir.

### Seçenek 2 — Daldan doğrudan yayın

1. Tüm dosyaları `main` dalının köküne yükleyin.
2. **Settings → Pages** bölümüne gidin.
3. **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)** seçin.
4. **Save** düğmesine basın.

Tüm yollar göreli olarak tanımlandığı için site, depo adı ne olursa olsun GitHub Pages alt dizininde çalışır.

## Yerelde çalıştırma

Service Worker ve PWA özelliklerini test etmek için bir yerel sunucu kullanın:

```bash
python3 -m http.server 8080
```

Ardından `http://localhost:8080` adresini açın. Yalnızca arayüzü görmek için `index.html` dosyası doğrudan da açılabilir; ancak çevrimdışı önbellek doğrudan dosya protokolünde çalışmaz.

## Veri saklama ve gizlilik

Favoriler, haftalık plan, alışveriş işaretleri ve tema tercihi `localStorage` içinde, yalnızca kullanılan tarayıcıda tutulur. Sunucuya veya üçüncü taraf bir veritabanına gönderilmez. Bu sürümde cihazlar arasında hesap tabanlı eşitleme yoktur. Tarayıcı verileri temizlenirse kişisel plan da silinir.

## Proje yapısı

```text
.
├── index.html                 # Uygulama arayüzü
├── styles.css                 # Responsive ve koyu tema tasarımı
├── app.js                     # Filtre, favori, plan ve alışveriş mantığı
├── data/meals.js              # 112 tariflik veri seti
├── assets/images/             # Her tarif için yerel SVG görsel
├── assets/icon.svg            # Uygulama simgesi
├── manifest.json              # PWA manifesti
├── sw.js                      # Çevrimdışı önbellek
└── .github/workflows/pages.yml# GitHub Pages yayın iş akışı
```

## Tarayıcı desteği

Güncel Chrome, Edge, Firefox ve Safari sürümleri. PWA yükleme davranışı tarayıcı ve işletim sistemine göre değişebilir.

## Lisans

MIT

> **Not:** Kalori ve protein değerleri planlama amaçlı yaklaşık değerlerdir; tıbbi veya profesyonel beslenme önerisi değildir.
