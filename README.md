# Meal Planner 2.0

Çalışan aileler için tasarlanmış, tamamen web tabanlı, Türkçe ve mobil uyumlu haftalık yemek planlayıcı.

![Meal Planner](assets/photos/hero-wide.webp)

## Bu sürümde neler yenilendi?

- **216 farklı öğün:** önceki 112 tarife Türk mutfağından **104 yeni tarif** eklendi.
- **Gerçekçi yemek fotoğrafları:** AI ile üretilen ultra gerçekçi yemek çekimleri, web için optimize edilmiş yerel WebP varlıkları olarak pakete eklendi.
- **Yeni Türk mutfağı kategorileri:** ev yemekleri, kebap ve ızgara, börek ve hamur işi, zeytinyağlılar, çorbalar, kahvaltılıklar, pilav ve mantı, tatlılar.
- **Tamamen yenilenmiş arayüz:** premium ana sayfa, görsel koleksiyon kartları, modern tarif kartları, iyileştirilmiş modal ve mobil alt menü.
- **Sağlam buton/metin ölçüleri:** uzun Türkçe tarif adları, açıklamalar ve aksiyon butonları masaüstü ile mobilde taşmadan hizalanır.
- **Daha güçlü arama:** tarif adı, kategori, ana malzeme, etiket ve malzeme listesinde arama.
- **Hazır koleksiyonlar:** Türk Mutfağı, 30 Dakikada ve Hafif Sofralar.
- **Akıllı haftalık plan:** yedi gün için dengeli, kategori çeşitliliği olan otomatik plan.
- **Alışveriş listesi:** planlanan tariflerin malzemelerini birleştirme, işaretleme ve kopyalama.
- **Favoriler, koyu tema, PWA ve çevrimdışı kullanım.**
- **Bağımlılıksız dağıtım:** npm kurulumu veya derleme gerekmez.

## GitHub Pages ile yayınlama

### GitHub Actions (önerilen)

1. Bu paketin **içindeki tüm dosya ve klasörleri** GitHub deponuzun köküne kopyalayın. `index.html` doğrudan kökte görünmelidir.
2. GitHub Desktop'ta değişiklikleri commit edin ve `Push origin` düğmesine basın.
3. Depoda **Settings → Pages → Source → GitHub Actions** seçeneğini kullanın.
4. `.github/workflows/pages.yml` dosyası siteyi otomatik yayınlar.
5. Yayın adresi genellikle `https://KULLANICI-ADINIZ.github.io/meal-planner/` biçimindedir.

Tüm dosya yolları göreli olduğu için proje GitHub Pages alt dizininde çalışır.

## Yerelde çalıştırma

```bash
python3 -m http.server 8080
```

Ardından `http://localhost:8080` adresini açın.

## Veri saklama ve gizlilik

Favoriler, haftalık plan, alışveriş işaretleri ve tema tercihi `localStorage` içinde yalnızca kullanılan tarayıcıda tutulur. Sunucuya veya üçüncü taraf bir veritabanına gönderilmez. Bu sürümde cihazlar arasında hesap tabanlı eşitleme yoktur.

## Proje yapısı

```text
.
├── index.html                  # Yenilenen uygulama arayüzü
├── styles.css                 # Responsive tasarım ve koyu tema
├── app.js                     # Filtre, favori, plan ve alışveriş mantığı
├── data/meals.js              # 216 tariflik veri seti
├── assets/photos/             # AI üretimli, optimize WebP yemek görselleri
├── assets/icon.*              # PWA uygulama simgeleri
├── manifest.json              # PWA manifesti
├── sw.js                      # Çevrimdışı önbellek
└── .github/workflows/pages.yml# GitHub Pages yayın iş akışı
```

## Görsel notu

Yemek fotoğrafları bu sürüm için yapay zekâ ile özgün olarak oluşturuldu, farklı kart düzenleri için güvenli biçimde kırpıldı ve performans amacıyla WebP formatına dönüştürüldü. Görseller uygulama içinde yerel olarak sunulur; haricî görsel servisine bağlı değildir.

## Tarayıcı desteği

Güncel Chrome, Edge, Firefox ve Safari. PWA yükleme davranışı tarayıcı ve işletim sistemine göre değişebilir.

## Lisans

MIT

> Kalori ve protein değerleri planlama amaçlı yaklaşık değerlerdir; tıbbi veya profesyonel beslenme önerisi değildir.
